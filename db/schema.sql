-- Member data is personal information. This repository is public: never commit rows.
CREATE TABLE IF NOT EXISTS members (
  name    TEXT NOT NULL,
  phone   TEXT NOT NULL DEFAULT '',
  address TEXT NOT NULL DEFAULT ''
);
