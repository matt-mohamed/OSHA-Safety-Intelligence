-- Runs once, the first time the Postgres container starts with an empty volume.
-- osha_dev is created by POSTGRES_DB; this adds a separate database for automated tests.
CREATE DATABASE osha_test;
