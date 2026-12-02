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
    headers: {
      "Cache-Control": "no-store",
      "Pragma": "no-cache"
    }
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
    parts.map(x => [x.type, x.value])
  );

  return `${values.year}-${values.month}-${values.day}`;
}

function validSecret(value) {
  return typeof value === "string" &&
    /^[a-f0-9]{64}$/.test(value);
}

function validScore(r) {
  return !!(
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

async function sha256(value) {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(value)
  );

  return Array.from(
    new Uint8Array(digest),
    x => x.toString(16).padStart(2, "0")
  ).join("");
}

export async function onRequest({ request, env }) {
  try {
    const db = env.DB;
    const now = Date.now();
    const periods = getPeriods(now);

    if (!db) {
      return reply({ error: "database_unavailable" }, 503);
    }

    // ========================================
    // GET LEADERBOARD
    // ========================================

    if (request.method === "GET") {
      const url = new URL(request.url);

      if (url.searchParams.get("scope") === "rooms") {
        const requestedRoom = url.searchParams.get("roomId");

        if (requestedRoom && !ROOM_MEMBERS[requestedRoom]) {
          return reply({ error: "invalid_room" }, 400);
        }

        const mascotQuery = requestedRoom
          ? db.prepare(`
              SELECT room_id, mascot_id, score
              FROM room_mascot_scores
              WHERE room_id = ?
            `).bind(requestedRoom)
          : db.prepare(`
              SELECT room_id, mascot_id, score
              FROM room_mascot_scores
            `);

        const playerQuery = requestedRoom
          ? db.prepare(`
              SELECT room_id, player_id, player_name,
                     best_score, mascot_id, avatar_mascot, updated_at
              FROM room_player_scores
              WHERE room_id = ?
              ORDER BY best_score DESC, updated_at ASC
            `).bind(requestedRoom)
          : db.prepare(`
              SELECT room_id, player_id, player_name,
                     best_score, mascot_id, avatar_mascot, updated_at
              FROM room_player_scores
              ORDER BY best_score DESC, updated_at ASC
            `);

        const todayKey = getBangkokDateKey(now);

        const missionQuery = requestedRoom
          ? db.prepare(`
              SELECT room_id, mascot_id, player_id, mission_name,
                     score, highest, completed_at
              FROM room_joker_missions
              WHERE date_key = ? AND room_id = ?
            `).bind(todayKey, requestedRoom)
          : db.prepare(`
              SELECT room_id, mascot_id, player_id, mission_name,
                     score, highest, completed_at
              FROM room_joker_missions
              WHERE date_key = ?
            `).bind(todayKey);

        const [mascotResult, playerResult, missionResult] =
          await Promise.all([
            mascotQuery.all(),
            playerQuery.all(),
            missionQuery.all()
          ]);

        const teamMascotScores = {};
        const teamScores = {};
        const mvp = {};
        const jokerMissions = {};

        for (const row of mascotResult.results || []) {
          teamMascotScores[row.room_id] ||= {};
          teamMascotScores[row.room_id][row.mascot_id] =
            Number(row.score) || 0;

          teamScores[row.room_id] ||= 0;
          teamScores[row.room_id] += Number(row.score) || 0;
        }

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

        for (const [roomId, daily] of Object.entries(jokerMissions)) {
          daily.unlocked = ROOM_MEMBERS[roomId].every(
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

      const period = url.searchParams.get("period") || "all";

      if (!["all", "week", "month"].includes(period)) {
        return reply({ error: "invalid" }, 400);
      }

      if (period === "all") {
        const { results } = await db.prepare(`
          SELECT
            s.*,
            p.playerName,
            p.playerTitle,
            p.avatarMascot
          FROM scores s
          JOIN players p ON p.id = s.playerId
          ORDER BY s.score DESC, s.date ASC
        `).all();

        return reply({
          records: results,
          period: "all",
          periods
        });
      }

      const periodKey = periods[period];

      const { results } = await db.prepare(`
        SELECT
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
        ORDER BY s.score DESC, s.date ASC
      `).bind(period, periodKey).all();

      return reply({
        records: results,
        period,
        periodKey,
        periods
      });
    }

    // ========================================
    // POST
    // ========================================

    if (request.method !== "POST") {
      return reply({ error: "method" }, 405);
    }

    const raw = await request.text();

    if (raw.length > 50000) {
      return reply({ error: "too_large" }, 413);
    }

    let b;

    try {
      b = JSON.parse(raw);
    } catch {
      return reply({ error: "invalid_json" }, 400);
    }

    // ========================================
    // ROOM BATTLE ADMIN PASSWORD CHECK
    // Cloudflare Secret: ROOM_ADMIN_CODE
    // ========================================

    if (b?.action === "adminVerify") {
      const expected = String(env.ROOM_ADMIN_CODE || "");
      const supplied = String(b.code || "");

      if (!expected) {
        return reply({ error: "admin_not_configured" }, 503);
      }

      if (
        !supplied ||
        supplied.length > 32 ||
        supplied !== expected
      ) {
        return reply({ error: "wrong_code" }, 403);
      }

      return reply({
        ok: true,
        role: "room_admin"
      });
    }

    if (
      !b ||
      typeof b.id !== "string" ||
      !b.id ||
      b.id.length > 100 ||
      !validSecret(b.secret)
    ) {
      return reply({ error: "invalid" }, 400);
    }

    // ========================================

    // ========================================

    // ========================================
    // AUTH + FIRST TIME GUEST PROFILE
    // ========================================

    if (
      !b ||
      typeof b.id !== "string" ||
      !b.id ||
      b.id.length > 100 ||
      !validSecret(b.secret)
    ) {
      return reply({ error: "invalid" }, 400);
    }

    const hash = await sha256(b.secret);

    const p = await db.prepare(`
      SELECT *
      FROM players
      WHERE id = ?
    `).bind(b.id).first();

    // ========================================
    // FIRST PROFILE CREATION
    // ผู้เล่นใหม่ยังไม่มีข้อมูลใน players
    // จึงต้องอนุญาตให้สร้างโปรไฟล์ได้
    // ========================================

    if (b.action === "profile") {
      const name = String(b.name || "").trim();
      const title = String(b.title || "").trim();
      const avatar = String(b.avatar || "").trim();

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
        !ids.includes(avatar)
      ) {
        return reply({ error: "invalid" }, 400);
      }

      try {
        if (p) {
          // Existing player: verify original device secret
          // or a valid login session.

          let authenticated = p.secret_hash === hash;

          if (!authenticated) {
            const session = await db.prepare(`
              SELECT token_hash
              FROM player_sessions
              WHERE player_id = ?
                AND token_hash = ?
                AND expires_at > ?
            `).bind(b.id, hash, now).first();

            authenticated = !!session;
          }

          if (!authenticated) {
            return reply({ error: "auth" }, 403);
          }

          await db.prepare(`
            UPDATE players
            SET
              name_key = ?,
              playerName = ?,
              playerTitle = ?,
              avatarMascot = ?
            WHERE id = ?
          `).bind(
            key, name, title, avatar, b.id
          ).run();

        } else {
          // New guest: create first profile.
          // Keep the existing six-column players schema.

          await db.prepare(`
            INSERT INTO players (
              id,
              secret_hash,
              name_key,
              playerName,
              playerTitle,
              avatarMascot
            )
            VALUES (?, ?, ?, ?, ?, ?)
          `).bind(
            b.id,
            hash,
            key,
            name,
            title,
            avatar
          ).run();
        }

      } catch (e) {
        console.error("FIRST PROFILE ERROR:", e);

        if (String(e).includes("UNIQUE")) {
          return reply({ error: "duplicate" }, 409);
        }

        throw e;
      }

      return reply({
        ok: true,
        player: {
          id: b.id,
          playerName: name,
          playerTitle: title,
          avatarMascot: avatar
        }
      });
    }

    // ========================================
    // EXISTING PLAYER AUTH
    // All other actions require an existing player.
    // ========================================

    if (!p) {
      return reply({ error: "auth" }, 403);
    }

    let authenticated = p.secret_hash === hash;

    if (!authenticated) {
      const session = await db.prepare(`
        SELECT token_hash
        FROM player_sessions
        WHERE player_id = ?
          AND token_hash = ?
          AND expires_at > ?
      `).bind(b.id, hash, now).first();

      authenticated = !!session;
    }

    if (!authenticated) {
      return reply({ error: "auth" }, 403);
    }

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
        await db.prepare(`
          UPDATE players
          SET name_key = ?,
              playerName = ?,
              playerTitle = ?,
              avatarMascot = ?
          WHERE id = ?
        `).bind(key, name, title, b.avatar, b.id).run();

      } catch (e) {
        if (String(e).includes("UNIQUE")) {
          return reply({ error: "duplicate" }, 409);
        }

        throw e;
      }

      return reply({ ok: true });
    }

    // ========================================
    // ROOM BATTLE CLOUD SYNC
    // ========================================

    if (b.action === "roomSync") {
      const mascotScores = Array.isArray(b.mascotScores)
        ? b.mascotScores : [];

      const playerScores = Array.isArray(b.playerScores)
        ? b.playerScores : [];

      const missionCompletions =
        Array.isArray(b.missionCompletions)
          ? b.missionCompletions : [];

      if (
        mascotScores.length > 40 ||
        playerScores.length > 40 ||
        missionCompletions.length > 32
      ) {
        return reply({ error: "too_many_records" }, 400);
      }

      const statements = [];
      const seenMascots = new Set();
      const seenPlayers = new Set();
      const seenMissions = new Set();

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
        [p.playerTitle, p.playerName].filter(Boolean).join("")
      ).trim().slice(0, 100) || "ผู้เล่น";

      const avatarMascot = ids.includes(p.avatarMascot)
        ? p.avatarMascot : "polcasan";

      for (const row of playerScores) {
        const roomId = row?.roomId;
        const mascotId = row?.mascotId;
        const score = Number(row?.score);

        if (!validRoomScore(roomId, mascotId, score)) {
          return reply({ error: "invalid_player_score" }, 400);
        }

        const key = `${roomId}|${mascotId}`;

        if (seenPlayers.has(key)) continue;
        seenPlayers.add(key);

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
          score < 0 || score > 100000000 ||
          !Number.isSafeInteger(highest) ||
          highest < 0 || highest > 100000000 ||
          !missionName || missionName.length > 100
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
    // SOLO ALL-TIME SCORES
    // ========================================

    if (b.action === "score") {
      if (
        !Array.isArray(b.records) ||
        b.records.length === 0 ||
        b.records.length > ids.length ||
        !b.records.every(validScore)
      ) {
        return reply({ error: "invalid_records" }, 400);
      }

      const statements = b.records.map(row =>
        db.prepare(`
          INSERT INTO scores
          VALUES (?,?,?,?)
          ON CONFLICT(playerId, mascotId)
          DO UPDATE SET
            score = excluded.score,
            date = excluded.date
          WHERE excluded.score > scores.score
        `).bind(b.id, row.mascotId, row.score, now)
      );

      await db.batch(statements);

      const saved = await db.prepare(`
        SELECT mascotId, score
        FROM scores
        WHERE playerId = ?
      `).bind(b.id).all();

      const savedMap = new Map(
        (saved.results || []).map(row => [
          row.mascotId,
          Number(row.score)
        ])
      );

      const verified = b.records.every(row =>
        (savedMap.get(row.mascotId) || 0) >= row.score
      );

      if (!verified) {
        console.error("SOLO_SCORE_VERIFY_FAILED", {
          playerId: b.id
        });

        return reply({
          error: "score_not_verified"
        }, 503);
      }

      return reply({
        ok: true,
        verified: true,
        accepted: b.records.length,
        updatedAt: now
      });
    }

    // ========================================
    // SOLO CURRENT GAME SCORE
    // ========================================

    if (b.action === "gameScore") {
      const row = {
        mascotId: b.mascotId,
        score: b.score
      };

      if (!validScore(row)) {
        return reply({ error: "invalid" }, 400);
      }

      const statements = [
        db.prepare(`
          INSERT INTO scores
          VALUES (?,?,?,?)
          ON CONFLICT(playerId, mascotId)
          DO UPDATE SET
            score = excluded.score,
            date = excluded.date
          WHERE excluded.score > scores.score
        `).bind(b.id, row.mascotId, row.score, now)
      ];

      for (const type of ["week", "month"]) {
        statements.push(db.prepare(`
          INSERT INTO period_scores (
            period_type, period_key, playerId,
            mascotId, score, date
          )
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
        updatedAt: now,
        periods
      });
    }

    return reply({ error: "invalid_action" }, 400);

  } catch (e) {
    console.error("LEADERBOARD ERROR:", e);

    return reply({
      error: "server",
      diagnostic: String(e?.message || e)
    }, 503);
  }
}
