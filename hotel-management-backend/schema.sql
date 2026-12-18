-- Stayora Hotel Management System
-- Run this file in pgAdmin Query Tool or with: psql -U postgres -d hotel_management -f schema.sql

CREATE TABLE IF NOT EXISTS hotels (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  description TEXT,
  image TEXT,
  latitude NUMERIC(10, 7),
  longitude NUMERIC(10, 7),
  price NUMERIC(12, 2) NOT NULL CHECK (price >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT valid_latitude CHECK (latitude IS NULL OR latitude BETWEEN -90 AND 90),
  CONSTRAINT valid_longitude CHECK (longitude IS NULL OR longitude BETWEEN -180 AND 180)
);

CREATE INDEX IF NOT EXISTS idx_hotels_title ON hotels USING GIN (to_tsvector('simple', title));
CREATE INDEX IF NOT EXISTS idx_hotels_price ON hotels (price);
CREATE INDEX IF NOT EXISTS idx_hotels_created_at ON hotels (created_at DESC);
