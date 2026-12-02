
const reply = (data, status = 200) =>
  Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store" }
  });

export async function onRequest({ request, env }) {
  if (request.method !== "POST") {
    return reply({ error: "method" }, 405);
  }

  try {
    const body = await request.json();

    // ตรวจสอบรหัสผ่านผู้ดูแล
    if (
      !env.ADMIN_PASSWORD ||
      typeof body?.password !== "string" ||
      body.password !== env.ADMIN_PASSWORD
    ) {
      return reply({ error: "auth" }, 401);
    }

    const db = env.DB;

    if (!db) {
      return reply({ error: "database_unavailable" }, 503);
    }

    const now = Date.now();
    const onlineSince = now - 6 * 60 * 1000;
    const warnings = [];

    // ========================================
    // DATABASE HELPERS
    // ========================================

    async function first(label, sql, ...args) {
      try {
        let q = db.prepare(sql);

        if (args.length) {
          q = q.bind(...args);
        }

        return await q.first();

      } catch (e) {
        console.error("ADMIN QUERY:", label, e);
        warnings.push(label);
        return null;
      }
    }

    async function all(label, sql, ...args) {
      try {
        let q = db.prepare(sql);

        if (args.length) {
          q = q.bind(...args);
        }

        const result = await q.all();

        return result.results || [];

      } catch (e) {
        console.error("ADMIN QUERY:", label, e);
        warnings.push(label);
        return [];
      }
    }

    // ========================================
    // LOAD DASHBOARD DATA
    // ========================================

    const [
      activity,
      playerCount,
      soloPlayerCount,
      teamPlayerCount,
      soloGames,
      playerList,
      recent,
      mascotRanking,
      soloRanking,
      teamRanking,
      teamPlayerRanking
    ] = await Promise.all([

      // จำนวนผู้เข้าชมและออนไลน์
      first("activity", `
        SELECT
          COUNT(*) AS visitors,

          COALESCE(
            SUM(visit_count), 0
          ) AS visits,

          COALESCE(
            SUM(games_played), 0
          ) AS games,

          COALESCE(
            SUM(
              CASE
                WHEN last_seen >= ?
                THEN 1
                ELSE 0
              END
            ), 0
          ) AS online

        FROM player_activity
      `, onlineSince),

      // จำนวนโปรไฟล์ทั้งหมด
      first("playerCount", `
        SELECT COUNT(*) AS total
        FROM players
      `),

      // จำนวนผู้เล่นเดี่ยว
      first("soloPlayerCount", `
        SELECT COUNT(DISTINCT playerId) AS total
        FROM scores
      `),

      // จำนวนผู้เล่นทีม
      first("teamPlayerCount", `
        SELECT COUNT(DISTINCT player_id) AS total
        FROM room_player_scores
      `),

      // จำนวนรอบเล่นเดี่ยว
      first("soloGames", `
        SELECT
          COALESCE(SUM(games_played), 0) AS total
        FROM player_activity
        WHERE player_id IS NOT NULL
      `),

      // รายชื่อผู้เล่น
      all("playerList", `
        WITH score_stats AS (
          SELECT
            playerId,
            MAX(score) AS bestScore
          FROM scores
          GROUP BY playerId
        ),

        activity_stats AS (
          SELECT
            player_id,
            MAX(last_seen) AS lastSeen,

            COALESCE(
              SUM(games_played), 0
            ) AS gamesPlayed

          FROM player_activity
          WHERE player_id IS NOT NULL
          GROUP BY player_id
        )

        SELECT
          p.id,
          p.playerName,
          p.playerTitle,
          p.avatarMascot,

          COALESCE(
            s.bestScore, 0
          ) AS bestScore,

          a.lastSeen,

          COALESCE(
            a.gamesPlayed, 0
          ) AS gamesPlayed

        FROM players p

        LEFT JOIN score_stats s
          ON s.playerId = p.id

        LEFT JOIN activity_stats a
          ON a.player_id = p.id

        ORDER BY
          lastSeen DESC,
          bestScore DESC
      `),

      // กิจกรรมล่าสุด
      all("recent", `
        SELECT
          a.visitor_id,
          a.player_id,
          a.mascot_id,
          a.first_seen,
          a.last_seen,
          a.visit_count,
          a.games_played,

          p.playerName,
          p.playerTitle,
          p.avatarMascot

        FROM player_activity a

        LEFT JOIN players p
          ON p.id = a.player_id

        ORDER BY a.last_seen DESC

        LIMIT 25
      `),

      // อันดับหลานยอดนิยม
      all("mascotRanking", `
        SELECT
          mascotId,

          COUNT(DISTINCT playerId)
            AS totalPlayers,

          MAX(score)
            AS bestScore

        FROM scores

        GROUP BY mascotId

        ORDER BY
          totalPlayers DESC,
          bestScore DESC
      `),

      // อันดับผู้เล่นเดี่ยว
      // ใช้คะแนนสูงสุดของแต่ละคน
      all("soloRanking", `
        WITH ranked AS (

          SELECT
            s.playerId,
            s.mascotId,
            s.score,
            s.date,

            p.playerName,
            p.playerTitle,
            p.avatarMascot,

            ROW_NUMBER() OVER (
              PARTITION BY s.playerId
              ORDER BY
                s.score DESC,
                s.date ASC
            ) AS rn

          FROM scores s

          JOIN players p
            ON p.id = s.playerId
        )

        SELECT
          playerId,
          mascotId,
          score,
          date,
          playerName,
          playerTitle,
          avatarMascot

        FROM ranked

        WHERE rn = 1

        ORDER BY
          score DESC,
          date ASC

        LIMIT 100
      `),

      // คะแนนรวมแต่ละทีม
      all("teamRanking", `
        SELECT
          room_id,
          SUM(score) AS totalScore,
          COUNT(*) AS memberCount

        FROM room_mascot_scores

        GROUP BY room_id

        ORDER BY totalScore DESC
      `),

      // อันดับสมาชิกภายในทีม
      all("teamPlayerRanking", `
        SELECT
          room_id,
          player_id,
          player_name,
          best_score,
          mascot_id,
          avatar_mascot,
          updated_at

        FROM room_player_scores

        ORDER BY
          best_score DESC,
          updated_at ASC

        LIMIT 100
      `)

    ]);

    // ========================================
    // RESPONSE
    // ========================================

    const teamGames = teamPlayerCount?.total || 0;

    return reply({
      ok: true,

      stats: {
        visitors: activity?.visitors || 0,
        visits: activity?.visits || 0,
        players: playerCount?.total || 0,
        online: activity?.online || 0,

        soloPlayers:
          soloPlayerCount?.total || 0,

        teamPlayers:
          teamPlayerCount?.total || 0,

        soloGames:
          soloGames?.total || 0,

        teamGames
      },

      playerList,
      recent,
      mascotRanking,
      soloRanking,
      teamRanking,
      teamPlayerRanking,

      warnings,

      updatedAt: now
    });

  } catch (error) {
    console.error("Admin API error:", error);

    return reply({
      error: "server_error",
      message: String(error?.message || error)
    }, 503);
  }
}
