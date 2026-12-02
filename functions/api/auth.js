const encoder = new TextEncoder();

const ITERATIONS = 100000;
const WINDOW = 15 * 60 * 1000;
const MAX_ATTEMPTS = 10;

const reply = (data, status = 200) =>
  Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store"
    }
  });

// ========================================
// SECURITY
// ========================================

function hex(bytes) {
  return Array.from(
    bytes,
    x => x.toString(16).padStart(2, "0")
  ).join("");
}

function randomHex(length = 32) {
  return hex(
    crypto.getRandomValues(
      new Uint8Array(length)
    )
  );
}

async function sha256(value) {
  return hex(
    new Uint8Array(
      await crypto.subtle.digest(
        "SHA-256",
        encoder.encode(value)
      )
    )
  );
}

async function hashPassword(password, salt) {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );

  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      hash: "SHA-256",
      salt: encoder.encode(salt),
      iterations: ITERATIONS
    },
    key,
    256
  );

  return hex(new Uint8Array(bits));
}

function equal(a, b) {
  if (
    typeof a !== "string" ||
    typeof b !== "string" ||
    a.length !== b.length
  ) {
    return false;
  }

  let diff = 0;

  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }

  return diff === 0;
}

function normalizeUsername(value) {
  if (typeof value !== "string") {
    return "";
  }

  return value
    .normalize("NFKC")
    .trim()
    .toLowerCase();
}

function validUsername(value) {
  return /^[a-z0-9_.]{4,30}$/.test(value);
}

function validPassword(value) {
  return (
    typeof value === "string" &&
    value.length >= 8 &&
    value.length <= 128
  );
}

function validSecret(value) {
  return (
    typeof value === "string" &&
    /^[a-f0-9]{64}$/.test(value)
  );
}

// ========================================
// RATE LIMIT
// ========================================

async function allowAttempt(db, key) {
  const now = Date.now();

  const row = await db.prepare(`
    INSERT INTO auth_attempts (
      attempt_key,
      attempts,
      window_start
    )
    VALUES (?, 1, ?)

    ON CONFLICT(attempt_key)
    DO UPDATE SET

      attempts = CASE
        WHEN window_start <= ?
        THEN 1
        ELSE attempts + 1
      END,

      window_start = CASE
        WHEN window_start <= ?
        THEN excluded.window_start
        ELSE window_start
      END

    RETURNING attempts
  `).bind(
    key,
    now,
    now - WINDOW,
    now - WINDOW
  ).first();

  return row &&
    row.attempts <= MAX_ATTEMPTS;
}

// ========================================
// VERIFY EXISTING PLAYER
// ========================================

async function verifyPlayer(db, id, secret) {
  if (
    typeof id !== "string" ||
    !id ||
    id.length > 100 ||
    !validSecret(secret)
  ) {
    return null;
  }

  const player = await db.prepare(`
    SELECT * FROM players WHERE id = ?
  `).bind(id).first();

  if (!player) return null;

  const hash = await sha256(secret);

  // รองรับ Secret โปรไฟล์เดิม
  if (equal(player.secret_hash, hash)) {
    return player;
  }

  // รองรับ Session แยกแต่ละเครื่อง
  const session = await db.prepare(`
    SELECT secret_hash
    FROM player_sessions
    WHERE player_id = ? AND secret_hash = ?
  `).bind(id, hash).first();

  if (!session) return null;

  await db.prepare(`
    UPDATE player_sessions
    SET last_seen = ?
    WHERE player_id = ? AND secret_hash = ?
  `).bind(
    Date.now(),
    id,
    hash
  ).run();

  return player;
}

// ========================================
// GET PLAYER DATA
// ========================================

async function playerData(db, id) {
  const player = await db.prepare(`
    SELECT
      id,
      playerName,
      playerTitle,
      avatarMascot
    FROM players
    WHERE id = ?
  `).bind(id).first();

  const { results } = await db.prepare(`
    SELECT mascotId, score, date
    FROM scores
    WHERE playerId = ?
    ORDER BY score DESC
  `).bind(id).all();

  return {
    player,
    scores: results
  };
}

// ========================================
// MAIN AUTH API
// ========================================

export async function onRequest({
  request,
  env
}) {
  try {
    if (request.method !== "POST") {
      return reply({
        error: "method"
      }, 405);
    }

    const origin = request.headers.get("Origin");

    if (
      origin &&
      origin !== new URL(request.url).origin
    ) {
      return reply({
        error: "origin"
      }, 403);
    }

    const raw = await request.text();

    if (raw.length > 8192) {
      return reply({
        error: "invalid"
      }, 400);
    }

    let b;

    try {
      b = JSON.parse(raw);
    } catch {
      return reply({
        error: "invalid"
      }, 400);
    }

    if (!b || typeof b !== "object") {
      return reply({
        error: "invalid"
      }, 400);
    }

    const db = env.DB;

    // ========================================
    // CREATE REQUIRED TABLES
    // ========================================

    await db.prepare(`
      CREATE TABLE IF NOT EXISTS auth_attempts (
        attempt_key TEXT PRIMARY KEY,
        attempts INTEGER NOT NULL DEFAULT 0,
        window_start INTEGER NOT NULL
      )
    `).run();

    await db.prepare(`
      CREATE TABLE IF NOT EXISTS player_sessions (
        secret_hash TEXT PRIMARY KEY,
        player_id TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        last_seen INTEGER NOT NULL
      )
    `).run();

    // ========================================
    // ADMIN PASSWORD RESET
    // ========================================

    if (b.action === "adminReset") {
      const suppliedKey =
        request.headers.get("X-Reset-Key") || "";

      if (
        !env.ACCOUNT_RESET_KEY ||
        !equal(
          suppliedKey,
          env.ACCOUNT_RESET_KEY
        )
      ) {
        return reply({
          error: "unauthorized"
        }, 401);
      }

      const resetUsername =
        normalizeUsername(b.username);

      const newPassword = b.newPassword;

      if (
        !validUsername(resetUsername) ||
        !validPassword(newPassword)
      ) {
        return reply({
          error: "invalid"
        }, 400);
      }

      const target = await db.prepare(`
        SELECT player_id
        FROM player_accounts
        WHERE username = ?
      `).bind(resetUsername).first();

      if (!target) {
        return reply({
          error: "accountNotFound"
        }, 404);
      }

      const salt = randomHex(32);

      const passwordHash = await hashPassword(
        newPassword,
        salt
      );

      const updated = await db.prepare(`
        UPDATE player_accounts
        SET
          password_hash = ?,
          password_salt = ?,
          recovery_hash = ''
        WHERE player_id = ?
          AND username = ?
      `).bind(
        passwordHash,
        salt,
        target.player_id,
        resetUsername
      ).run();

      if (
        !updated.meta ||
        updated.meta.changes !== 1
      ) {
        return reply({
          error: "resetFailed"
        }, 500);
      }

      // ยกเลิก Session เก่าเท่านั้น
      // ไม่ลบ Player ID และคะแนน

      await db.prepare(`
        DELETE FROM player_sessions
        WHERE player_id = ?
      `).bind(target.player_id).run();

      return reply({
        ok: true,
        username: resetUsername,
        id: target.player_id
      });
    }

    // ========================================
    // ACCOUNT STATUS
    // ========================================

    if (b.action === "status") {
      const player = await verifyPlayer(
        db,
        b.id,
        b.secret
      );

      if (!player) {
        return reply({
          error: "auth"
        }, 403);
      }

      const account = await db.prepare(`
        SELECT username
        FROM player_accounts
        WHERE player_id = ?
      `).bind(player.id).first();

      return reply({
        ok: true,
        registered: !!account,
        username: account?.username || null
      });
    }

    // ========================================
    // VALIDATE USERNAME AND PASSWORD
    // ========================================

    const username = normalizeUsername(
      b.username
    );

    if (!validUsername(username)) {
      return reply({
        error: "invalidUsername"
      }, 400);
    }

    if (
      !["register", "login", "recover"]
        .includes(b.action)
    ) {
      return reply({
        error: "invalid"
      }, 400);
    }

    if (!validPassword(b.password)) {
      return reply({
        error: "invalidPassword"
      }, 400);
    }

    // ========================================
    // RATE LIMIT
    // ========================================

    const ip = request.headers.get(
      "CF-Connecting-IP"
    ) || "unknown";

    const ipKey = await sha256(
      "ip:" + ip
    );

    if (!await allowAttempt(db, ipKey)) {
      return reply({
        error: "rateLimit"
      }, 429);
    }

    const userKey = await sha256(
      "user:" + username
    );

    if (!await allowAttempt(db, userKey)) {
      return reply({
        error: "rateLimit"
      }, 429);
    }

    // ========================================
    // REGISTER
    // ========================================

    if (b.action === "register") {
      const player = await verifyPlayer(
        db,
        b.id,
        b.secret
      );

      if (!player) {
        return reply({
          error: "auth"
        }, 403);
      }

      const existing = await db.prepare(`
        SELECT username
        FROM player_accounts
        WHERE player_id = ?
      `).bind(player.id).first();

      if (existing) {
        return reply({
          error: "alreadyRegistered"
        }, 409);
      }

      const salt = randomHex(32);

      const passwordHash = await hashPassword(
        b.password,
        salt
      );

      try {
        const result = await db.prepare(`
          INSERT INTO player_accounts (
            player_id,
            username,
            password_hash,
            password_salt,
            recovery_hash,
            created_at
          )
          SELECT ?, ?, ?, ?, ?, ?
          FROM players
          WHERE id = ?
            AND secret_hash = ?
        `).bind(
          player.id,
          username,
          passwordHash,
          salt,
          "",
          Date.now(),
          player.id,
          player.secret_hash
        ).run();

        if (!result.meta.changes) {
          return reply({
            error: "auth"
          }, 403);
        }

      } catch (e) {
        if (String(e).includes("UNIQUE")) {
          return reply({
            error: "duplicateAccount"
          }, 409);
        }

        throw e;
      }

      return reply({
        ok: true,
        username,
        id: player.id
      });
    }

    // ========================================
    // FIND ACCOUNT
    // ========================================

    const account = await db.prepare(`
      SELECT *
      FROM player_accounts
      WHERE username = ?
    `).bind(username).first();

    // ========================================
    // LOGIN - MULTI DEVICE
    // ========================================

    if (b.action === "login") {
      const passwordHash = await hashPassword(
        b.password,
        account?.password_salt ||
          "00000000000000000000000000000000"
      );

      if (
        !account ||
        !equal(
          passwordHash,
          account.password_hash
        )
      ) {
        return reply({
          error: "wrongCredentials"
        }, 401);
      }

      const data = await playerData(
        db,
        account.player_id
      );

      if (!data.player) {
        return reply({
          error: "auth"
        }, 403);
      }

      const secret = randomHex(32);

      const secretHash = await sha256(secret);

      const loginTime = Date.now();

      // สำคัญ:
      // ไม่เปลี่ยน players.secret_hash อีกต่อไป
      // สร้าง Session แยกของแต่ละเครื่องแทน

      await db.prepare(`
        INSERT INTO player_sessions
          (secret_hash, player_id, created_at, last_seen)
        VALUES (?, ?, ?, ?)
        ON CONFLICT(secret_hash) DO UPDATE SET
          player_id = excluded.player_id,
          last_seen = excluded.last_seen
      `).bind(
        secretHash,
        account.player_id,
        loginTime,
        loginTime
      ).run();

      return reply({
        ok: true,
        username,
        id: account.player_id,
        secret,
        ...data
      });
    }

    // ========================================
    // FORGOT PASSWORD
    // Requires existing profile/session proof.
    // ========================================

    if (b.action === "recover") {
      const player = await verifyPlayer(
        db,
        b.id,
        b.secret
      );

      if (
        !account ||
        !player ||
        account.player_id !== player.id
      ) {
        return reply({
          error: "auth"
        }, 403);
      }

      const salt = randomHex(32);

      const passwordHash = await hashPassword(
        b.password,
        salt
      );

      const result = await db.prepare(`
        UPDATE player_accounts
        SET
          password_hash = ?,
          password_salt = ?,
          recovery_hash = ''
        WHERE player_id = ?
          AND username = ?
          AND EXISTS (
            SELECT 1
            FROM players
            WHERE id = player_accounts.player_id
              AND secret_hash = ?
          )
      `).bind(
        passwordHash,
        salt,
        player.id,
        username,
        player.secret_hash
      ).run();

      if (!result.meta.changes) {
        return reply({
          error: "auth"
        }, 403);
      }

      const data = await playerData(
        db,
        player.id
      );

      return reply({
        ok: true,
        username,
        id: player.id,
        secret: b.secret,
        ...data
      });
    }

    return reply({
      error: "invalid"
    }, 400);

  } catch (e) {
    console.error("AUTH ERROR:", e.message);

    return reply({
      error: "server"
    }, 503);
  }
}
