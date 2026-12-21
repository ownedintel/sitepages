-- Metadata log: every request, kept 90 days
CREATE TABLE IF NOT EXISTS request_log (
  request_id    TEXT PRIMARY KEY,
  ts            TEXT NOT NULL,              -- ISO 8601
  visitor_hash  TEXT NOT NULL,              -- HMAC(ip, salt)
  cookie_hash   TEXT,                       -- HMAC(cookie, salt)
  country       TEXT,                       -- CF-IPCountry header
  model         TEXT NOT NULL,
  input_tokens  INTEGER,
  questions     INTEGER NOT NULL,
  has_images    INTEGER NOT NULL DEFAULT 0, -- boolean
  captcha_used  INTEGER NOT NULL DEFAULT 0, -- boolean
  status        INTEGER NOT NULL,
  latency_ms    INTEGER,
  cost_usd      REAL,
  log_consent   INTEGER NOT NULL DEFAULT 0  -- boolean
);

CREATE INDEX IF NOT EXISTS idx_request_log_ts ON request_log(ts);
CREATE INDEX IF NOT EXISTS idx_request_log_visitor ON request_log(visitor_hash);

-- Content log: only when visitor opts in, kept 30 days
CREATE TABLE IF NOT EXISTS content_log (
  request_id           TEXT PRIMARY KEY,
  consent_text_version TEXT NOT NULL,
  state_redacted       TEXT,
  questions_json       TEXT,
  answers_json         TEXT,
  FOREIGN KEY (request_id) REFERENCES request_log(request_id) ON DELETE CASCADE
);
