const reply = (data, status = 200) =>
  Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store" }
  });

const ROOM_MEMBERS = {
  team1: ["lykyou","paody","rexxa","momo"],
  team2: ["avocean","ponpon","any","smyle"],
  team3: ["tomafox","neona","muvmuv","babii"],
  team4: ["polcasan","samruay","renjin","nongnooong"],
  team5: ["kingman","lunar","flarey","wesley"],
  team6: ["jummo","jewel","ceri","metaa"],
  team7: ["domaii","guinzly","vimmy","mrsaturnworld"],
  team8: ["permpoon","jaidee","nilknhake","yuzumumu"]
};

const MASCOT_NAMES = {
  lykyou:"ไลค์ยู", paody:"เปาดี้", rexxa:"เร็กซ่า",
  momo:"โมโม่", avocean:"อะโวเชี่ยน", ponpon:"ป้อนป้อน",
  any:"เอนี่", smyle:"สไมล์", tomafox:"โทมะฟ้อกซ์",
  neona:"นีออนน่า", muvmuv:"เมิฟเมิฟ", babii:"เบบี๋",
  polcasan:"โพก้าซัง", samruay:"สำรวย", renjin:"เร็นจิน",
  nongnooong:"น้องนุ่ง", kingman:"คิงแมน", lunar:"ลูน่า",
  flarey:"แฟลรี่", wesley:"เวสลีย์", jummo:"จัมโม่",
  jewel:"เจเวล", ceri:"เซรี่", metaa:"เมต้า",
  domaii:"โดเมียร์", guinzly:"กวินซ์ลี่", vimmy:"วิมมี่",
  mrsaturnworld:"มิสเตอร์แซตเทิร์นเวิลด์",
  permpoon:"เพิ่มพูน", jaidee:"ใจดี",
  nilknhake:"นิ้ลเน้ค", yuzumumu:"ยูซุมุมุ",
  lookkhunnoo:"ลูกคุณหนู"
};

function bangkokDayStart(now) {
  const d = new Date(now + 7 * 3600000);
  d.setUTCHours(0, 0, 0, 0);
  return d.getTime() - 7 * 3600000;
}

export async function onRequest({ request, env }) {
  if (request.method !== "POST") {
    return reply({ error: "method" }, 405);
  }

  try {
    const body = await request.json();

    // ADMIN AUTH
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
    const todayStart = bangkokDayStart(now);
    const onlineSince = now - 6 * 60 * 1000;

    const warnings = [];

    // DATABASE HELPERS
    async function all(label, sql, ...args) {
      try {
        const stmt = args.length
          ? db.prepare(sql).bind(...args)
          : db.prepare(sql);

        const result = await stmt.all();
        return result.results || [];

      } catch (e) {
        console.error("ADMIN QUERY", label, e);

        warnings.push({
          section: label,
          message: String(e?.message || e)
        });

        return [];
      }
    }

    async function first(label, sql, ...args) {
      try {
        const stmt = args.length
          ? db.prepare(sql).bind(...args)
          : db.prepare(sql);

        return await stmt.first();

      } catch (e) {
        console.error("ADMIN QUERY", label, e);

        warnings.push({
          section: label,
          message: String(e?.message || e)
        });

        return null;
      }
    }

    // LOAD ALL DASHBOARD DATA
    const [
      activityStats,
      profileCount,
      newToday,
      soloPlayers,
      teamPlayers,
      playerList,
      recent,
      mascotPopularity,
      soloRanking,
      teamMascotRows,
      teamPlayerRanking,
      missionRows,
      orphanScores,
      orphanActivity,
      invalidRooms,
      accountStats
    ] = await Promise.all([

      // ONLINE / VISIT / GAMES
      first("activityStats", `
        SELECT
          COUNT(*) AS visitors,

          COALESCE(
            SUM(visit_count), 0
          ) AS visits,

          COALESCE(
            SUM(games_played), 0
          ) AS games,

          COUNT(
            DISTINCT CASE
              WHEN last_seen >= ?
              THEN COALESCE(player_id, visitor_id)
            END
          ) AS online

        FROM player_activity
      `, onlineSince),

      // TOTAL PROFILES
      first("profileCount", `
        SELECT COUNT(*) AS total
        FROM players
      `),

      // NEW ACTIVE VISITORS TODAY
      first("newToday", `
        SELECT COUNT(
          DISTINCT COALESCE(player_id, visitor_id)
        ) AS total

        FROM player_activity
        WHERE first_seen >= ?
      `, todayStart),

      // SOLO PLAYERS
      first("soloPlayers", `
        SELECT COUNT(DISTINCT playerId) AS total
        FROM scores
      `),

      // TEAM PLAYERS
      first("teamPlayers", `
        SELECT COUNT(DISTINCT player_id) AS total
        FROM room_player_scores
      `),

      // PLAYER LIST
      all("playerList", `
        WITH ss AS (
          SELECT
            playerId,
            MAX(score) AS bestScore
          FROM scores
          GROUP BY playerId
        ),

        aa AS (
          SELECT
            player_id,
            MAX(last_seen) AS lastSeen,
            COALESCE(SUM(games_played), 0) AS gamesPlayed
          FROM player_activity
          WHERE player_id IS NOT NULL
          GROUP BY player_id
        ),

        ts AS (
          SELECT
            player_id,
            MAX(best_score) AS teamBest
          FROM room_player_scores
          GROUP BY player_id
        )

        SELECT
          p.id,
          p.playerName,
          p.playerTitle,
          p.avatarMascot,

          COALESCE(ss.bestScore, 0) AS bestScore,
          COALESCE(ts.teamBest, 0) AS teamBest,
          aa.lastSeen,

          COALESCE(
            aa.gamesPlayed, 0
          ) AS gamesPlayed,

          CASE WHEN EXISTS (
            SELECT 1
            FROM player_accounts pa
            WHERE pa.player_id = p.id
          ) THEN 1 ELSE 0 END AS hasAccount

        FROM players p

        LEFT JOIN ss ON ss.playerId = p.id
        LEFT JOIN aa ON aa.player_id = p.id
        LEFT JOIN ts ON ts.player_id = p.id

        ORDER BY
          COALESCE(aa.lastSeen, 0) DESC,
          p.playerName COLLATE NOCASE

        LIMIT 500
      `),

      // RECENT ACTIVITY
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
        LIMIT 30
      `),

      // MASCOT POPULARITY
      // นับผู้เล่นไม่ซ้ำจาก player_activity
      all("mascotPopularity", `
        SELECT
          mascot_id AS mascotId,

          COALESCE(
            SUM(games_played), 0
          ) AS games,

          COUNT(
            DISTINCT COALESCE(player_id, visitor_id)
          ) AS players,

          MAX(last_seen) AS lastPlayed

        FROM player_activity

        WHERE
          mascot_id IS NOT NULL
          AND mascot_id != ''

        GROUP BY mascot_id

        ORDER BY
          games DESC,
          players DESC
      `),

      // SOLO RANKING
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
                s.date ASC,
                s.mascotId ASC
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

      // TEAM MASCOT SCORES
      all("teamMascotScores", `
        SELECT
          room_id,
          mascot_id,
          score,
          player_id,
          updated_at

        FROM room_mascot_scores
      `),

      // TEAM PLAYER RANKING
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

        LIMIT 150
      `),

      // TODAY'S JOKER MISSIONS
      all("missionsToday", `
        SELECT
          room_id,
          date_key,
          mascot_id,
          player_id,
          mission_name,
          score,
          highest,
          completed_at

        FROM room_joker_missions

        WHERE date_key = ?

        ORDER BY room_id, completed_at
      `,
      new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Bangkok",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      }).format(new Date(now))),

      // ORPHAN SCORES
      first("orphanScores", `
        SELECT COUNT(*) AS total

        FROM scores s

        LEFT JOIN players p
          ON p.id = s.playerId

        WHERE p.id IS NULL
      `),

      // ORPHAN ACTIVITY
      first("orphanActivity", `
        SELECT COUNT(*) AS total

        FROM player_activity a

        LEFT JOIN players p
          ON p.id = a.player_id

        WHERE
          a.player_id IS NOT NULL
          AND p.id IS NULL
      `),

      // UNKNOWN ROOMS
      all("invalidRooms", `
        SELECT
          room_id,
          COUNT(*) AS rowsCount

        FROM room_mascot_scores

        WHERE room_id NOT IN (
          'team1','team2','team3','team4',
          'team5','team6','team7','team8'
        )

        GROUP BY room_id
      `),

      // REGISTERED ACCOUNTS
      first("accountStats", `
        SELECT COUNT(*) AS total
        FROM player_accounts
      `)
    ]);

    // ========================================
    // TEAM CALCULATIONS
    // ========================================

    const roomMap = {};

    for (const roomId of Object.keys(ROOM_MEMBERS)) {
      const scores = teamMascotRows.filter(
        x => x.room_id === roomId
      );

      const totalScore = scores.reduce(
        (n, x) => n + (Number(x.score) || 0),
        0
      );

      const roomPlayers = teamPlayerRanking.filter(
        x => x.room_id === roomId
      );

      const mvp = roomPlayers[0] || null;

      // นับจำนวนผู้เล่นจริงแบบไม่ซ้ำ
      const uniqueTeamPlayers = new Set(
        roomPlayers
          .map(x => String(x.player_id || "").trim())
          .filter(Boolean)
      );

      roomMap[roomId] = {
        roomId,
        roomName: `ห้อง ${roomId.replace("team", "")}`,
        totalScore,
        memberCount: uniqueTeamPlayers.size,
        mvp,
        mascotScores: scores
      };
    }

    // เรียงอันดับห้องตามคะแนนรวมเหมือนเดิม
    const teamRanking = Object.values(roomMap)
      .sort((a, b) => b.totalScore - a.totalScore);

    // ========================================
    // MISSION STATISTICS
    // ========================================

    const todayMissions = {};

    for (const roomId of Object.keys(ROOM_MEMBERS)) {
      const done = missionRows.filter(
        x => x.room_id === roomId
      );

      const completedMascots = new Set(
        done.map(x => x.mascot_id)
      );

      todayMissions[roomId] = {
        roomId,
        completed: completedMascots.size,
        required: ROOM_MEMBERS[roomId].length,

        unlocked: ROOM_MEMBERS[roomId].every(
          id => completedMascots.has(id)
        ),

        records: done
      };
    }

    const totalMissionDone = missionRows.length;

    const missionRequired = Object.values(ROOM_MEMBERS)
      .reduce((n, members) => n + members.length, 0);

    // ========================================
    // ANOMALY DETECTION
    // ========================================

    const anomalies = [];

    if (warnings.length) {
      anomalies.push({
        level: "warning",
        code: "query_warning",
        title: "มีบางส่วนของข้อมูลที่อ่านไม่ได้",
        detail: warnings.map(x => x.section).join(", ")
      });
    }

    if ((orphanScores?.total || 0) > 0) {
      anomalies.push({
        level: "warning",
        code: "orphan_scores",
        title: "พบคะแนนที่ไม่มีโปรไฟล์ผู้เล่น",
        detail: `${orphanScores.total} รายการ`
      });
    }

    if ((orphanActivity?.total || 0) > 0) {
      anomalies.push({
        level: "info",
        code: "orphan_activity",
        title: "พบกิจกรรมที่ผูกกับ Player ID ที่ไม่พบ",
        detail: `${orphanActivity.total} รายการ`
      });
    }

    if (invalidRooms.length) {
      anomalies.push({
        level: "warning",
        code: "unknown_rooms",
        title: "พบข้อมูลห้องที่ไม่อยู่ในรายการ 8 ห้อง",
        detail: invalidRooms.map(x => x.room_id).join(", ")
      });
    }

    if (!missionRows.length) {
      anomalies.push({
        level: "info",
        code: "no_missions_today",
        title: "ยังไม่มีบันทึกภารกิจสำเร็จของวันนี้",
        detail: "อาจยังไม่มีผู้เล่นทำภารกิจสำเร็จ"
      });
    }

    // ========================================
    // RESPONSE
    // ========================================

    return reply({
      ok: true,
      updatedAt: now,

      stats: {
        online: activityStats?.online || 0,
        visitors: activityStats?.visitors || 0,
        visits: activityStats?.visits || 0,
        games: activityStats?.games || 0,
        players: profileCount?.total || 0,
        newToday: newToday?.total || 0,
        soloPlayers: soloPlayers?.total || 0,
        teamPlayers: teamPlayers?.total || 0,
        accounts: accountStats?.total || 0
      },

      mascotPopularity: mascotPopularity.map(x => ({
        ...x,
        mascotName:
          MASCOT_NAMES[x.mascotId] || x.mascotId
      })),

      soloRanking,
      teamRanking,
      teamPlayerRanking,

      missions: {
        dateKey: new Intl.DateTimeFormat("en-CA", {
          timeZone: "Asia/Bangkok",
          year: "numeric",
          month: "2-digit",
          day: "2-digit"
        }).format(new Date(now)),

        completed: totalMissionDone,
        required: missionRequired,
        rooms: todayMissions
      },

      playerList,
      recent,
      anomalies,
      warnings
    });

  } catch (e) {
    console.error("ADMIN API ERROR", e);

    return reply({
      error: "server_error",
      message: String(e?.message || e)
    }, 503);
  }
}
