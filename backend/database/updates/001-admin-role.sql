ALTER TABLE admins ADD COLUMN role VARCHAR(30) NOT NULL DEFAULT 'Super Admin' AFTER password_hash;
