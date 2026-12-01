
const ids = [
  "polcasan", "nongnooong", "mrsaturnworld", "permpoon",
  "yuzumumu", "jaidee", "tomafox", "avocean", "jummo",
  "babii", "lookkhunnoo", "samruay", "kingman", "muvmuv",
  "lykyou", "paody", "lunar", "domaii", "neona", "smyle",
  "wesley", "metaa", "any", "guinzly", "momo", "ceri",
  "nilknhake", "rexxa", "vimmy", "jewel", "ponpon",
  "flarey", "renjin"
];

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

const reply = (data, status = 200) =>
  Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store" }
  });

// ========================================
// PERIOD - THAILAND TIME
// ========================================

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

function validScore(r) {
  return (
    r &&
    ids.includes(r.mascotId) &&
    Number.isSafeInteger(r.score) &&
    r.score > 0 &&
    r.score <= 100000000 &&
    r.score % 4 === 0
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

// ========================================
// MAIN API
// ========================================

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

      // ROOM BATTLE LEADERBOARD
      if (url.searchParams.get("scope") === "rooms") {
        const requestedRoom = url.searchParams.get("roomId");

        if (requestedRoom && !ROOM_MEMBERS[requestedRoom]) {
          return reply({ error: "invalid_room" }, 400);
        }

        const mascotQuery = requestedRoom
          ? db.prepare(
              `SELECT room_id, mascot_id, score
               FROM room_mascot_scores
               WHERE room_id = ?`
            ).bind(requestedRoom)
          : db.prepare(
              `SELECT room_id, mascot_id, score
               FROM room_mascot_scores`
            );

        const playerQuery = requestedRoom
          ? db.prepare(
              `SELECT room_id, player_id, player_name, best_score,
                      mascot_id, avatar_mascot, updated_at
               FROM room_player_scores
               WHERE room_id = ?
               ORDER BY best_score DESC, updated_at ASC`
            ).bind(requestedRoom)
          : db.prepare(
              `SELECT room_id, player_id, player_name, best_score,
                      mascot_id, avatar_mascot, updated_at
               FROM room_player_scores
               ORDER BY best_score DESC, updated_at ASC`
            );

        const [mascotResult, playerResult] = await Promise.all([
          mascotQuery.all(),
          playerQuery.all()
        ]);

        const teamMascotScores = {};
        const teamScores = {};
        const mvp = {};

        for (const row of mascotResult.results || []) {
          const roomId = row.room_id;

          teamMascotScores[roomId] ||= {};
          teamMascotScores[roomId][row.mascot_id] =
            Number(row.score) || 0;

          teamScores[roomId] ||= 0;
          teamScores[roomId] += Number(row.score) || 0;
        }

        for (const row of playerResult.results || []) {
          const roomId = row.room_id;
          const playerId = row.player_id;

          mvp[roomId] ||= {};

          mvp[roomId][playerId] = {
            playerId,
            name: row.player_name,
            best: Number(row.best_score) || 0,
            games: 1,
            mascotId: row.mascot_id,
            avatarMascot: row.avatar_mascot
          };
        }

        return reply({
          teamMascotScores,
          teamScores,
          mvp,
          updatedAt: now
        });
      }

      const period = url.searchParams.get("period") || "all";

      if (!["all", "week", "month"].includes(period)) {
        return reply({ error: "invalid" }, 400);
      }

      // ALL TIME

      if (period === "all") {
        const { results } = await db.prepare(
          `SELECT s.*, p.playerName,
           p.playerTitle, p.avatarMascot
           FROM scores s
           JOIN players p ON p.id = s.playerId
           ORDER BY score DESC, date ASC`
        ).all();

        return reply({
          records: results,
          period: "all",
          periods
        });
      }

      // WEEKLY / MONTHLY

      const periodKey = periods[period];

      const { results } = await db.prepare(
        `SELECT
           s.playerId,
           s.mascotId,
           s.score,
           s.date,
           p.playerName,
           p.playerTitle,
           p.avatarMascot
         FROM period_scores s
         JOIN players p ON p.id = s.playerId
         WHERE s.period_type = ?
           AND s.period_key = ?
         ORDER BY s.score DESC, s.date ASC`
      ).bind(
        period,
        periodKey
      ).all();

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

    const p = await db.prepare(
      "SELECT * FROM players WHERE id=?"
    ).bind(b.id).first();

    if (p && p.secret_hash !== hash) {
      return reply({ error: "auth" }, 403);
    }

    // ========================================
    // CREATE OR UPDATE PROFILE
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
        if (p) {
          await db.prepare(
            `UPDATE players
             SET name_key=?,
                 playerName=?,
                 playerTitle=?,
                 avatarMascot=?
             WHERE id=? AND secret_hash=?`
          ).bind(
            key,
            name,
            title,
            b.avatar,
            b.id,
            hash
          ).run();
        } else {
          await db.prepare(
            `INSERT INTO players
             VALUES (?,?,?,?,?,?)`
          ).bind(
            b.id,
            hash,
            key,
            name,
            title,
            b.avatar
          ).run();
        }
      } catch (e) {
        if (String(e).includes("UNIQUE")) {
          return reply({ error: "duplicate" }, 409);
        }
        throw e;
      }

      return reply({ ok: true });
    }

    if (!p) {
      return reply({ error: "auth" }, 403);
    }

    // ========================================
    // ROOM BATTLE SYNC
    // ========================================

    if (b.action === "roomSync") {
      const mascotScores = Array.isArray(b.mascotScores)
        ? b.mascotScores.slice(0, 40)
        : [];

      const playerScores = Array.isArray(b.playerScores)
        ? b.playerScores.slice(0, 8)
        : [];

      if (
        !Array.isArray(b.mascotScores) ||
        !Array.isArray(b.playerScores) ||
        b.mascotScores.length > 40 ||
        b.playerScores.length > 8
      ) {
        return reply({ error: "invalid" }, 400);
      }

      const statements = [];
      const seenMascots = new Set();
      const seenRooms = new Set();

      for (const row of mascotScores) {
        const score = Number(row?.score);
        const roomId = row?.roomId;
        const mascotId = row?.mascotId;

        if (!validRoomScore(roomId, mascotId, score)) {
          return reply({ error: "invalid_room_score" }, 400);
        }

        const key = `${roomId}|${mascotId}`;

        if (seenMascots.has(key)) continue;
        seenMascots.add(key);

        statements.push(
          db.prepare(
            `INSERT INTO room_mascot_scores
               (room_id, mascot_id, score, player_id, updated_at)
             VALUES (?, ?, ?, ?, ?)
             ON CONFLICT(room_id, mascot_id)
             DO UPDATE SET
               score = excluded.score,
               player_id = excluded.player_id,
               updated_at = excluded.updated_at
             WHERE excluded.score > room_mascot_scores.score`
          ).bind(roomId, mascotId, score, b.id, now)
        );
      }

      const playerName = String(
        b.playerName ||
        [p.playerTitle, p.playerName].filter(Boolean).join("")
      ).trim().slice(0, 100);

      const avatarMascot = ids.includes(p.avatarMascot)
        ? p.avatarMascot
        : "polcasan";

      for (const row of playerScores) {
        const score = Number(row?.score);
        const roomId = row?.roomId;
        const mascotId = row?.mascotId;

        if (
          !validRoomScore(roomId, mascotId, score) ||
          seenRooms.has(roomId)
        ) {
          if (!validRoomScore(roomId, mascotId, score)) {
            return reply({ error: "invalid_player_score" }, 400);
          }
          continue;
        }

        seenRooms.add(roomId);

        statements.push(
          db.prepare(
            `INSERT INTO room_mascot_scores
               (room_id, mascot_id, score, player_id, updated_at)
             VALUES (?, ?, ?, ?, ?)
             ON CONFLICT(room_id, mascot_id)
             DO UPDATE SET
               score = excluded.score,
               player_id = excluded.player_id,
               updated_at = excluded.updated_at
             WHERE excluded.score > room_mascot_scores.score`
          ).bind(roomId, mascotId, score, b.id, now)
        );

        statements.push(
          db.prepare(
            `INSERT INTO room_player_scores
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
               )`
          ).bind(
            roomId,
            b.id,
            playerName || "ผู้เล่น",
            score,
            mascotId,
            avatarMascot,
            now
          )
        );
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
    // SAVE ALL-TIME HIGH SCORE
    // ORIGINAL SOLO SYSTEM
    // ========================================

    if (
      b.action === "score" &&
      Array.isArray(b.records)
    ) {
      const statements = b.records
        .slice(0, ids.length)
        .filter(validScore)
        .map(r =>
          db.prepare(
            `INSERT INTO scores VALUES (?,?,?,?)
             ON CONFLICT(playerId, mascotId)
             DO UPDATE SET
               score = excluded.score,
               date = excluded.date
             WHERE excluded.score > scores.score`
          ).bind(
            b.id,
            r.mascotId,
            r.score,
            now
          )
        );

      if (statements.length) {
        await db.batch(statements);
      }

      return reply({ ok: true });
    }

    // ========================================
    // SAVE CURRENT GAME SCORE
    // ALL TIME + WEEKLY + MONTHLY
    // ========================================

    if (b.action === "gameScore") {
      const r = {
        mascotId: b.mascotId,
        score: b.score
      };

      if (!validScore(r)) {
        return reply({ error: "invalid" }, 400);
      }

      const statements = [];

      // ALL TIME

      statements.push(
        db.prepare(
          `INSERT INTO scores
           VALUES (?,?,?,?)
           ON CONFLICT(playerId, mascotId)
           DO UPDATE SET
             score = excluded.score,
             date = excluded.date
           WHERE excluded.score > scores.score`
        ).bind(
          b.id,
          r.mascotId,
          r.score,
          now
        )
      );

      // WEEKLY AND MONTHLY

      for (const type of ["week", "month"]) {
        statements.push(
          db.prepare(
            `INSERT INTO period_scores (
               period_type,
               period_key,
               playerId,
               mascotId,
               score,
               date
             )
             VALUES (?,?,?,?,?,?)
             ON CONFLICT(
               period_type,
               period_key,
               playerId,
               mascotId
             )
             DO UPDATE SET
               score = excluded.score,
               date = excluded.date
             WHERE excluded.score > period_scores.score`
        ).bind(
          type,
          periods[type],
          b.id,
          r.mascotId,
          r.score,
          now
        ));
      }

      await db.batch(statements);

      return reply({
        ok: true,
        periods
      });
    }

    return reply({ error: "invalid" }, 400);

  } catch (e) {
    return reply(
      { error: "server" },
      503
    );
  }
}
