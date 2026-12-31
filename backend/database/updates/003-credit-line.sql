ALTER TABLE brand_settings ADD COLUMN credit_enabled TINYINT(1) NOT NULL DEFAULT 0 AFTER favicon;
ALTER TABLE brand_settings ADD COLUMN credit_name VARCHAR(100) NULL AFTER credit_enabled;
ALTER TABLE brand_settings ADD COLUMN credit_link VARCHAR(255) NULL AFTER credit_name;
UPDATE brand_settings SET slogan = 'Taxation | Accounts | Finance' WHERE id = 1 AND slogan IS NULL;
