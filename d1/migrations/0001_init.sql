-- Perfume Passport, Cloudflare D1. The catalogue itself is built from the YAML into the site;
-- D1 holds only what readers create: their account, passkeys, sessions and collection.
-- Every collection query in src/server/api.ts is scoped by the user id from the session,
-- never by an id the browser sends (the D1 stand-in for the Postgres row-level security).

CREATE TABLE users (
  id          TEXT PRIMARY KEY,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE passkeys (
  id            TEXT PRIMARY KEY,               -- credential id, base64url
  user_id       TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  public_key    BLOB NOT NULL,
  counter       INTEGER NOT NULL DEFAULT 0,
  transports    TEXT,                           -- JSON array
  created_at    TEXT NOT NULL DEFAULT (datetime('now')),
  last_used_at  TEXT
);
CREATE INDEX passkeys_user ON passkeys (user_id);

-- One-use WebAuthn challenges, bound to the browser by an HttpOnly cookie, valid 5 minutes.
CREATE TABLE challenges (
  id          TEXT PRIMARY KEY,
  challenge   TEXT NOT NULL,
  kind        TEXT NOT NULL CHECK (kind IN ('register', 'login')),
  user_id     TEXT,
  expires_at  INTEGER NOT NULL
);

-- Only the SHA-256 of the session token is stored.
CREATE TABLE sessions (
  token_hash  TEXT PRIMARY KEY,
  user_id     TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  expires_at  INTEGER NOT NULL
);
CREATE INDEX sessions_user ON sessions (user_id);

CREATE TABLE library (
  user_id        TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  perfume_id     TEXT NOT NULL,
  favourite      INTEGER NOT NULL DEFAULT 0 CHECK (favourite IN (0, 1)),
  owned          INTEGER NOT NULL DEFAULT 0 CHECK (owned IN (0, 1)),
  wishlist       INTEGER NOT NULL DEFAULT 0 CHECK (wishlist IN (0, 1)),
  rating         INTEGER CHECK (rating BETWEEN 1 AND 5),
  personal_note  TEXT CHECK (length(personal_note) <= 2000),
  updated_at     TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, perfume_id)
);
