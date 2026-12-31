ALTER TABLE email_settings
    MODIFY provider ENUM('gmail','hostinger','other') NOT NULL DEFAULT 'gmail',
    DROP COLUMN enabled,
    DROP COLUMN reply_to,
    DROP COLUMN send_to;
