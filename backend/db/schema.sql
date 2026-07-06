-- Canonical schema, applied by CI and manual provisioning.
-- Keep in sync with the CREATE TABLE in db/quote-store-pg.js (runtime self-provisioning).
CREATE TABLE quotes (
  id         SERIAL PRIMARY KEY,
  quote      TEXT NOT NULL,
  author     VARCHAR(255) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
