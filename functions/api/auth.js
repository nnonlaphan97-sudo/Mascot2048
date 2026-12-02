
const encoder = new TextEncoder();

const ITERATIONS = 100000;
const WINDOW = 15 * 60 * 1000;
const MAX_ATTEMPTS = 10;
const SESSION_DAYS = 30;

const reply = (data, status = 200) =>
  Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store" }
  });

function hex(bytes) {
  return Array.from(bytes, x =>
    x.toString(16).padStart(2, "0")
  ).join("");
}

function randomHex(length = 32) {
  return hex(crypto.getRandomValues(new Uint8Array(length)));
}

async function sha256(value) {
  return hex(new Uint8Array(
    await crypto.subtle.digest(
      "SHA-256",
      encoder.encode(value)
    )
  ));
}

async function hashPassword(password, salt) {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );

  const bits = await crypto.subtle.deriveBits({
    name: "PBKDF2",
    hash: "SHA-256",
    salt: encoder.encode(salt),
    iterations: ITERATIONS
  }, key, 256);

  return hex(new Uint8Array(bits));
}

function equal(a, b) {
  if (typeof a !== "string" ||
      typeof b !== "string" ||
      a.length !== b.length) return false;

  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function normalizeUsername(value) {
  return typeof value === "string"
    ? value.normalize("NFKC").trim().toLowerCase()
    : "";
}

function validUsername(value) {
  return /^[a-z0-9_.]{4,30}$/.test(value);
}

function validPassword(value) {
  return typeof value === "string" &&
    value.length >= 8 &&
    value.length <= 128;
}

function validSecret(value) {
  return typeof value === "string" &&
    /^[a-f0-9]{64}$/.test(value);
}

async function allowAttempt(db, key) {
  const now = Date.now();

  const row = await db.prepare(`
    INSERT INTO auth_attempts (
      attempt_key, attempts, window_start
    )
    VALUES (?, 1, ?)
    ON CONFLICT(attempt_key)
    DO UPDATE SET
      attempts = CASE
        WHEN window_start <= ? THEN 1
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

  return !!row && row.attempts <= MAX_ATTEMPTS;
}

async function verifyPlayer(db, id, secret) {
  if (
    typeof id !== "string" ||
    !id ||
    id.length > 100 ||
    !validSecret(secret)
  ) return null;

  const player = await db.prepare(`
    SELECT *
    FROM players
    WHERE id = ?
  `).bind(id).first();

  if (!player) return null;

  const hash = await sha256(secret);

  if (equal(player.secret_hash, hash)) {
    return player;
  }

  const session = await db.prepare(`
    SELECT token_hash
    FROM player_sessions
    WHERE player_id = ?
      AND token_hash = ?
      AND expires_at > ?
  `).bind(id, hash, Date.now()).first();

  return session ? player : null;
}

async function playerData(db, id) {
  const player = await db.prepare(`
    SELECT id, playerName, playerTitle, avatarMascot
    FROM players
    WHERE id = ?
  `).bind(id).first();

  const account = await db.prepare(`
    SELECT username
    FROM player_accounts
    WHERE player_id = ?
  `).bind(id).first();

  const { results } = await db.prepare(`
    SELECT mascotId, score, date
    FROM scores
    WHERE playerId = ?
    ORDER BY score DESC
  `).bind(id).all();

  return {
    player: player ? {
      ...player,
      username: account?.username || null
    } : null,
    scores: results || []
  };
}

async function createSession(db, playerId) {
  const token = randomHex(32);
  const tokenHash = await sha256(token);
  const now = Date.now();
  const expiresAt =
    now + SESSION_DAYS * 24 * 60 * 60 * 1000;

  await db.prepare(`
    INSERT INTO player_sessions (
      token_hash,
      player_id,
      created_at,
      expires_at
    )
    VALUES (?, ?, ?, ?)
  `).bind(
    tokenHash,
    playerId,
    now,
    expiresAt
  ).run();

  return { token, expiresAt };
}

export async function onRequest({ request, env }) {
  try {
    if (request.method !== "POST") {
      return reply({ error: "method" }, 405);
    }

    const origin = request.headers.get("Origin");

    if (origin && origin !== new URL(request.url).origin) {
      return reply({ error: "origin" }, 403);
    }

    const raw = await request.text();

    if (raw.length > 20000) {
      return reply({ error: "payload_too_large" }, 413);
    }

    let body;

    try {
      body = JSON.parse(raw);
    } catch {
      return reply({ error: "invalid_json" }, 400);
    }

    const db = env.DB;

    if (!db) {
      return reply({ error: "database_unavailable" }, 503);
    }

    const action = String(body.action || "");

    // ========================================
    // REGISTER
    // ผูกบัญชีเข้ากับโปรไฟล์เดิม
    // ไม่สร้าง Player ID ใหม่
    // ========================================

    if (action === "register") {
      const username = normalizeUsername(body.username);
      const password = body.password;

      if (!validUsername(username)) {
        return reply({ error: "invalid_username" }, 400);
      }

      if (!validPassword(password)) {
        return reply({ error: "invalid_password" }, 400);
      }

      const ip =
        request.headers.get("CF-Connecting-IP") || "unknown";

      const allowed = await allowAttempt(
        db,
        "register:" + await sha256(ip)
      );

      if (!allowed) {
        return reply({ error: "too_many_attempts" }, 429);
      }

      if (!body.id || !validSecret(body.secret)) {
        return reply({ error: "auth" }, 403);
      }

      // Verify the existing guest profile.
      const player = await verifyPlayer(
        db,
        body.id,
        body.secret
      );

      if (!player) {
        return reply({ error: "auth" }, 403);
      }

      const existing = await db.prepare(`
        SELECT player_id
        FROM player_accounts
        WHERE username = ?
      `).bind(username).first();

      if (existing) {
        return reply({ error: "username_exists" }, 409);
      }

      const existingAccount = await db.prepare(`
        SELECT player_id
        FROM player_accounts
        WHERE player_id = ?
      `).bind(player.id).first();

      if (existingAccount) {
        return reply({ error: "alreadyRegistered" }, 409);
      }

      const salt = randomHex(16);
      const passwordHash = await hashPassword(password, salt);

      try {
        await db.prepare(`
          INSERT INTO player_accounts (
            player_id,
            username,
            password_hash,
            password_salt,
            created_at
          )
          VALUES (?, ?, ?, ?, ?)
        `).bind(
          player.id,
          username,
          passwordHash,
          salt,
          Date.now()
        ).run();
      } catch (error) {
        console.error("REGISTER ERROR:", error);

        if (String(error).includes("UNIQUE")) {
          return reply({ error: "username_exists" }, 409);
        }

        throw error;
      }

      return reply({
        ok: true,
        username,
        player: {
          id: player.id,
          username,
          playerName: player.playerName,
          playerTitle: player.playerTitle,
          avatarMascot: player.avatarMascot
        },
        secret: body.secret
      });
    }

    // ========================================
    // LOGIN
    // ========================================

    if (action === "login") {
      const username = normalizeUsername(body.username);
      const password = body.password;

      if (!validUsername(username) ||
          typeof password !== "string") {
        return reply({ error: "invalid_credentials" }, 400);
      }

      const ip =
        request.headers.get("CF-Connecting-IP") || "unknown";

      const allowed = await allowAttempt(
        db,
        "login:" + await sha256(ip + ":" + username)
      );

      if (!allowed) {
        return reply({ error: "too_many_attempts" }, 429);
      }

      const account = await db.prepare(`
        SELECT
          player_id,
          username,
          password_hash,
          password_salt
        FROM player_accounts
        WHERE username = ?
      `).bind(username).first();

      if (!account) {
        return reply({ error: "wrongCredentials" }, 401);
      }

      const passwordHash = await hashPassword(
        password,
        account.password_salt
      );

      if (!equal(passwordHash, account.password_hash)) {
        return reply({ error: "wrongCredentials" }, 401);
      }

      const player = await db.prepare(`
        SELECT *
        FROM players
        WHERE id = ?
      `).bind(account.player_id).first();

      if (!player) {
        return reply({ error: "player_not_found" }, 404);
      }

      const session = await createSession(db, player.id);

      return reply({
        ok: true,
        username: account.username,
        player: {
          id: player.id,
          username: account.username,
          playerName: player.playerName,
          playerTitle: player.playerTitle,
          avatarMascot: player.avatarMascot
        },
        secret: session.token,
        expiresAt: session.expiresAt
      });
    }

    // ========================================
    // ME
    // ========================================

    if (action === "me") {
      const player = await verifyPlayer(
        db,
        body.id,
        body.secret
      );

      if (!player) {
        return reply({ error: "unauthorized" }, 401);
      }

      return reply({
        ok: true,
        ...(await playerData(db, player.id))
      });
    }

    // ========================================
    // LOGOUT
    // ========================================

    if (action === "logout") {
      const id = String(body.id || "");
      const secret = String(body.secret || "");

      if (!validSecret(secret)) {
        return reply({ error: "unauthorized" }, 401);
      }

      const tokenHash = await sha256(secret);

      // Revoke only this device's session.
      await db.prepare(`
        DELETE FROM player_sessions
        WHERE player_id = ?
          AND token_hash = ?
      `).bind(id, tokenHash).run();

      return reply({ ok: true });
    }

    // ========================================
    // UPDATE PROFILE
    // ========================================

    if (action === "profile") {
      const player = await verifyPlayer(
        db,
        body.id,
        body.secret
      );

      if (!player) {
        return reply({ error: "unauthorized" }, 401);
      }

      const playerName = String(body.playerName || "")
        .trim().slice(0, 100);

      const playerTitle = String(body.playerTitle || "")
        .trim().slice(0, 30);

      const avatarMascot = String(body.avatarMascot || "")
        .trim().slice(0, 50);

      if (!playerName || !playerTitle || !avatarMascot) {
        return reply({ error: "invalid_profile" }, 400);
      }

      await db.prepare(`
        UPDATE players
        SET
          playerName = ?,
          playerTitle = ?,
          avatarMascot = ?
        WHERE id = ?
      `).bind(
        playerName,
        playerTitle,
        avatarMascot,
        player.id
      ).run();

      return reply({
        ok: true,
        player: {
          id: player.id,
          playerName,
          playerTitle,
          avatarMascot
        }
      });
    }

    return reply({ error: "unknown_action" }, 400);

  } catch (error) {
    console.error("AUTH ERROR:", error);

    return reply({
      error: "server_error"
    }, 500);
  }
}
