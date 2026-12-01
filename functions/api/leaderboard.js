
const ids = [
  "polcasan", "nongnooong", "mrsaturnworld", "permpoon",
  "yuzumumu", "jaidee", "tomafox", "avocean", "jummo",
  "babii", "lookkhunnoo", "samruay", "kingman", "muvmuv",
  "lykyou", "paody", "lunar", "domaii", "neona", "smyle",
  "wesley", "metaa", "any", "guinzly", "momo", "ceri",
  "nilknhake", "rexxa", "vimmy", "jewel", "ponpon",
  "flarey", "renjin"
];

// Must match TB_CFG.teams in V25
const ROOM_MEMBERS = {
  team1: ["lykyou", "paody", "rexxa", "momo"],
  team2: ["avocean", "ponpon", "any", "smyle"],
  team3: ["tomafox", "neona", "muvmuv", "babii"],
  team4: ["polcasan", "samruay", "renjin", "nongnooong"],
  team5: ["kingman", "lunar", "flarey", "wesley"],
  team6: ["jummo", "jewel", "ceri", "metaa"],
  team7: ["domaii", "guinzly", "vimmy", "mrsaturnworld"],
  team8: ["permpoon", "jaidee", "nilknhake", "yuzumumu"]
};

const reply = (data, status = 200) => Response.json(data, {
  status,
  headers: { "Cache-Control": "no-store" }
});

function getPeriods(now = Date.now()) {
  const thai = new Date(now + 7 * 60 * 60 * 1000);
  const year = thai.getUTCFullYear();
  const month = String(thai.getUTCMonth() + 1).padStart(2, "0");
  const monday = new Date(thai);

  monday.setUTCDate(
    thai.getUTCDate() - ((thai.getUTCDay() + 6) % 7)
  );

  return {
    week: monday.toISOString().slice(0, 10),
    month: `${year}-${month}`
  };
}

function getBangkokDateKey(now = Date.now()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Bangkok",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date(now));

  const values = Object.fromEntries(
    parts.map(part => [part.type, part.value])
  );

  return `${values.year}-${values.month}-${values.day}`;
}

function validScore(row) {
  return !!(
    row &&
    ids.includes(row.mascotId) &&
    Number.isSafeInteger(row.score) &&
    row.score > 0 &&
    row.score <= 100000000 &&
    row.score % 4 === 0
  );
}

function validRoomScore(roomId, mascotId, score) {
  const members = ROOM_MEMBERS[roomId];

  return !!(
    members &&
    (mascotId === "lookkhunnoo" || members.includes(mascotId)) &&
    Number.isSafeInteger(score) &&
    score > 0 &&
    score <= 100000000
  );
}

export async function onRequest({ request, env }) {
  try {
    const db = env.DB;
    const now = Date.now();
    const periods = getPeriods(now);

    // ========================================
    // GET LEADERBOARD
    // ========================================

    if (request.method === "GET") {
      const url = new URL(request.url);

      // ROOM BATTLE
      if (url.searchParams.get("scope") === "rooms") {
        const roomId = url.searchParams.get("roomId");

        if (roomId && !ROOM_MEMBERS[roomId]) {
          return reply({ error: "invalid_room" }, 400);
        }

        const mascotQuery = roomId
          ? db.prepare(`
              SELECT room_id, mascot_id, score
              FROM room_mascot_scores
              WHERE room_id = ?
            `).bind(roomId)
          : db.prepare(`
              SELECT room_id, mascot_id, score
              FROM room_mascot_scores
            `);

        const playerQuery = roomId
          ? db.prepare(`
              SELECT room_id, player_id, player_name,
                     best_score, mascot_id, avatar_mascot, updated_at
              FROM room_player_scores
              WHERE room_id = ?
              ORDER BY best_score DESC, updated_at ASC
            `).bind(roomId)
          : db.prepare(`
              SELECT room_id, player_id, player_name,
                     best_score, mascot_id, avatar_mascot, updated_at
              FROM room_player_scores
              ORDER BY best_score DESC, updated_at ASC
            `);

        // Daily shared Joker missions
        const todayKey = getBangkokDateKey(now);

        const missionQuery = roomId
          ? db.prepare(`
              SELECT room_id, mascot_id, player_id,
                     mission_name, score, highest, completed_at
              FROM room_joker_missions
              WHERE date_key = ? AND room_id = ?
            `).bind(todayKey, roomId)
          : db.prepare(`
              SELECT room_id, mascot_id, player_id,
                     mission_name, score, highest, completed_at
              FROM room_joker_missions
              WHERE date_key = ?
            `).bind(todayKey);

        const [
          mascotResult,
          playerResult,
          missionResult
        ] = await Promise.all([
          mascotQuery.all(),
          playerQuery.all(),
          missionQuery.all()
        ]);

        const teamMascotScores = {};
        const teamScores = {};
        const mvp = {};
        const jokerMissions = {};

        // One best score per mascot
        for (const row of mascotResult.results || []) {
          teamMascotScores[row.room_id] ||= {};

          teamMascotScores[row.room_id][row.mascot_id] =
            Number(row.score) || 0;

          teamScores[row.room_id] ||= 0;

          teamScores[row.room_id] += Number(row.score) || 0;
        }

        // One personal best per player
        for (const row of playerResult.results || []) {
          mvp[row.room_id] ||= {};

          mvp[row.room_id][row.player_id] = {
            playerId: row.player_id,
            name: row.player_name,
            best: Number(row.best_score) || 0,
            games: 1,
            mascotId: row.mascot_id,
            avatarMascot: row.avatar_mascot
          };
        }

        // Shared Joker mission status
        for (const row of missionResult.results || []) {
          jokerMissions[row.room_id] ||= {
            date: todayKey,
            completed: {},
            unlocked: false
          };

          jokerMissions[row.room_id].completed[row.mascot_id] = {
            name: row.mission_name,
            playerId: row.player_id,
            score: Number(row.score) || 0,
            highest: Number(row.highest) || 0,
            completedAt: Number(row.completed_at) || now
          };
        }

        // Unlock when all four mascots have completed missions
        for (const [id, daily] of Object.entries(jokerMissions)) {
          daily.unlocked = ROOM_MEMBERS[id].every(
            mascotId => !!daily.completed[mascotId]
          );
        }

        return reply({
          teamMascotScores,
          teamScores,
          mvp,
          jokerMissions,
          updatedAt: now
        });
      }

      // SOLO LEADERBOARD
      const period = url.searchParams.get("period") || "all";

      if (!["all", "week", "month"].includes(period)) {
        return reply({ error: "invalid" }, 400);
      }

      if (period === "all") {
        const { results } = await db.prepare(`
          SELECT s.*, p.playerName,
                 p.playerTitle, p.avatarMascot
          FROM scores s
          JOIN players p ON p.id = s.playerId
          ORDER BY score DESC, date ASC
        `).all();

        return reply({
          records: results,
          period: "all",
          periods
        });
      }

      const periodKey = periods[period];

      const { results } = await db.prepare(`
        SELECT s.playerId, s.mascotId, s.score, s.date,
               p.playerName, p.playerTitle, p.avatarMascot
        FROM period_scores s
        JOIN players p ON p.id = s.playerId
        WHERE s.period_type = ?
          AND s.period_key = ?
        ORDER BY s.score DESC, s.date ASC
      `).bind(period, periodKey).all();

      return reply({
        records: results,
        period,
        periodKey,
        periods
      });
    }

    if (request.method !== "POST") {
      return reply({ error: "method" }, 405);
    }

    const b = await request.json();

    // ========================================
    // VALIDATE PLAYER
    // ========================================

    if (
      typeof b.id !== "string" ||
      !b.id ||
      b.id.length > 100 ||
      typeof b.secret !== "string" ||
      !/^[a-f0-9]{64}$/.test(b.secret)
    ) {
      return reply({ error: "invalid" }, 400);
    }

    const hash = Array.from(
      new Uint8Array(
        await crypto.subtle.digest(
          "SHA-256",
          new TextEncoder().encode(b.secret)
        )
      ),
      x => x.toString(16).padStart(2, "0")
    ).join("");

    const player = await db.prepare(
      "SELECT * FROM players WHERE id = ?"
    ).bind(b.id).first();

    if (player && player.secret_hash !== hash) {
      return reply({ error: "auth" }, 403);
    }

    // ========================================
    // PROFILE
    // ========================================

    if (b.action === "profile") {
      const name = String(b.name || "").trim();
      const title = String(b.title || "").trim();

      const key = (title + name)
        .normalize("NFKC")
        .toLowerCase()
        .replace(/[\s\p{Cf}]/gu, "");

      if (
        !name ||
        !title ||
        !key ||
        name.length > 60 ||
        title.length > 30 ||
        !ids.includes(b.avatar)
      ) {
        return reply({ error: "invalid" }, 400);
      }

      try {
        if (player) {
          await db.prepare(`
            UPDATE players
            SET name_key = ?,
                playerName = ?,
                playerTitle = ?,
                avatarMascot = ?
            WHERE id = ? AND secret_hash = ?
          `).bind(
            key, name, title, b.avatar, b.id, hash
          ).run();
        } else {
          await db.prepare(`
            INSERT INTO players
            VALUES (?,?,?,?,?,?)
          `).bind(
            b.id, hash, key, name, title, b.avatar
          ).run();
        }
      } catch (error) {
        if (String(error).includes("UNIQUE")) {
          return reply({ error: "duplicate" }, 409);
        }
        throw error;
      }

      return reply({ ok: true });
    }

    if (!player) {
      return reply({ error: "auth" }, 403);
    }

    // ========================================
    // ROOM BATTLE SYNC
    // ========================================

    if (b.action === "roomSync") {
      const mascotScores = Array.isArray(b.mascotScores)
        ? b.mascotScores : [];

      const playerScores = Array.isArray(b.playerScores)
        ? b.playerScores : [];

      const missionCompletions = Array.isArray(b.missionCompletions)
        ? b.missionCompletions : [];

      if (
        mascotScores.length > 40 ||
        playerScores.length > 8 ||
        missionCompletions.length > 32
      ) {
        return reply({ error: "too_many_records" }, 400);
      }

      const statements = [];
      const seenMascots = new Set();
      const seenRooms = new Set();
      const seenMissions = new Set();

      // Highest score per mascot in each room
      for (const row of mascotScores) {
        const roomId = row?.roomId;
        const mascotId = row?.mascotId;
        const score = Number(row?.score);

        if (!validRoomScore(roomId, mascotId, score)) {
          return reply({ error: "invalid_room_score" }, 400);
        }

        const key = `${roomId}|${mascotId}`;

        if (seenMascots.has(key)) continue;
        seenMascots.add(key);

        statements.push(db.prepare(`
          INSERT INTO room_mascot_scores
            (room_id, mascot_id, score, player_id, updated_at)
          VALUES (?, ?, ?, ?, ?)
          ON CONFLICT(room_id, mascot_id)
          DO UPDATE SET
            score = excluded.score,
            player_id = excluded.player_id,
            updated_at = excluded.updated_at
          WHERE excluded.score > room_mascot_scores.score
        `).bind(roomId, mascotId, score, b.id, now));
      }

      const playerName = String(
        b.playerName ||
        [player.playerTitle, player.playerName].filter(Boolean).join("")
      ).trim().slice(0, 100) || "ผู้เล่น";

      const avatarMascot = ids.includes(player.avatarMascot)
        ? player.avatarMascot
        : "polcasan";

      // Highest score per player in each room (MVP ranking)
      for (const row of playerScores) {
        const roomId = row?.roomId;
        const mascotId = row?.mascotId;
        const score = Number(row?.score);

        if (!validRoomScore(roomId, mascotId, score)) {
          return reply({ error: "invalid_player_score" }, 400);
        }

        if (seenRooms.has(roomId)) continue;
        seenRooms.add(roomId);

        statements.push(db.prepare(`
          INSERT INTO room_mascot_scores
            (room_id, mascot_id, score, player_id, updated_at)
          VALUES (?, ?, ?, ?, ?)
          ON CONFLICT(room_id, mascot_id)
          DO UPDATE SET
            score = excluded.score,
            player_id = excluded.player_id,
            updated_at = excluded.updated_at
          WHERE excluded.score > room_mascot_scores.score
        `).bind(roomId, mascotId, score, b.id, now));

        statements.push(db.prepare(`
          INSERT INTO room_player_scores
            (room_id, player_id, player_name, best_score,
             mascot_id, avatar_mascot, updated_at)
          VALUES (?, ?, ?, ?, ?, ?, ?)
          ON CONFLICT(room_id, player_id)
          DO UPDATE SET
            player_name = excluded.player_name,
            avatar_mascot = excluded.avatar_mascot,
            mascot_id = CASE
              WHEN excluded.best_score > room_player_scores.best_score
              THEN excluded.mascot_id
              ELSE room_player_scores.mascot_id
            END,
            best_score = MAX(
              room_player_scores.best_score,
              excluded.best_score
            ),
            updated_at = MAX(
              room_player_scores.updated_at,
              excluded.updated_at
            )
        `).bind(
          roomId, b.id, playerName, score,
          mascotId, avatarMascot, now
        ));
      }

      // Daily shared Joker mission completions
      const todayKey = getBangkokDateKey(now);

      for (const row of missionCompletions) {
        const roomId = row?.roomId;
        const mascotId = row?.mascotId;
        const score = Number(row?.score);
        const highest = Number(row?.highest);
        const missionName = String(
          row?.missionName || "ภารกิจประจำวัน"
        ).trim();

        const key = `${roomId}|${mascotId}`;

        if (
          !ROOM_MEMBERS[roomId]?.includes(mascotId) ||
          !Number.isSafeInteger(score) ||
          score < 0 ||
          score > 100000000 ||
          !Number.isSafeInteger(highest) ||
          highest < 0 ||
          highest > 8192 ||
          !missionName ||
          missionName.length > 100
        ) {
          return reply({ error: "invalid_mission" }, 400);
        }

        if (seenMissions.has(key)) continue;
        seenMissions.add(key);

        statements.push(db.prepare(`
          INSERT INTO room_joker_missions
            (room_id, date_key, mascot_id, player_id,
             mission_name, score, highest, completed_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)
          ON CONFLICT(room_id, date_key, mascot_id)
          DO NOTHING
        `).bind(
          roomId, todayKey, mascotId, b.id,
          missionName, score, highest, now
        ));
      }

      if (statements.length) {
        await db.batch(statements);
      }

      return reply({
        ok: true,
        updated: statements.length,
        updatedAt: now
      });
    }

    // ========================================
    // ORIGINAL SOLO SYSTEM: ALL-TIME SCORE
    // ========================================

    if (b.action === "score" && Array.isArray(b.records)) {
      const statements = b.records
        .slice(0, ids.length)
        .filter(validScore)
        .map(row => db.prepare(`
          INSERT INTO scores
          VALUES (?,?,?,?)
          ON CONFLICT(playerId, mascotId)
          DO UPDATE SET
            score = excluded.score,
            date = excluded.date
          WHERE excluded.score > scores.score
        `).bind(
          b.id, row.mascotId, row.score, now
        ));

      if (statements.length) {
        await db.batch(statements);
      }

      return reply({ ok: true });
    }

    // ========================================
    // ORIGINAL SOLO SYSTEM: GAME SCORE
    // ========================================

    if (b.action === "gameScore") {
      const row = {
        mascotId: b.mascotId,
        score: b.score
      };

      if (!validScore(row)) {
        return reply({ error: "invalid" }, 400);
      }

      const statements = [];

      statements.push(db.prepare(`
        INSERT INTO scores
        VALUES (?,?,?,?)
        ON CONFLICT(playerId, mascotId)
        DO UPDATE SET
          score = excluded.score,
          date = excluded.date
        WHERE excluded.score > scores.score
      `).bind(
        b.id, row.mascotId, row.score, now
      ));

      for (const type of ["week", "month"]) {
        statements.push(db.prepare(`
          INSERT INTO period_scores
            (period_type, period_key, playerId, mascotId, score, date)
          VALUES (?,?,?,?,?,?)
          ON CONFLICT(
            period_type, period_key, playerId, mascotId
          )
          DO UPDATE SET
            score = excluded.score,
            date = excluded.date
          WHERE excluded.score > period_scores.score
        `).bind(
          type, periods[type], b.id,
          row.mascotId, row.score, now
        ));
      }

      await db.batch(statements);

      return reply({
        ok: true,
        periods
      });
    }

    return reply({ error: "invalid" }, 400);

  } catch (error) {
    console.error("Leaderboard API error:", error);
    return reply({ error: "server" }, 503);
  }
}
