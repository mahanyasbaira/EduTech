-- PostgreSQL initialization script for EduTech AI

-- Create extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Create schemas
CREATE SCHEMA IF NOT EXISTS edutech;

-- Set search path
SET search_path TO edutech, public;

-- Grant privileges
GRANT ALL PRIVILEGES ON SCHEMA edutech TO edutech_user;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA edutech TO edutech_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA edutech TO edutech_user;

-- Log success
DO $$
BEGIN
  RAISE NOTICE 'EduTech AI database initialized successfully';
END $$;
