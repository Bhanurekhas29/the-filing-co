CREATE TABLE IF NOT EXISTS email_settings (
    id TINYINT UNSIGNED PRIMARY KEY,
    enabled TINYINT(1) NOT NULL DEFAULT 0,
    provider ENUM('gmail','hostinger') NOT NULL DEFAULT 'gmail',
    host VARCHAR(150) NOT NULL DEFAULT 'smtp.gmail.com',
    port SMALLINT UNSIGNED NOT NULL DEFAULT 587,
    encryption ENUM('tls','ssl') NOT NULL DEFAULT 'tls',
    username VARCHAR(150) NOT NULL DEFAULT '',
    password_enc TEXT NULL,
    from_name VARCHAR(100) NOT NULL DEFAULT '',
    from_email VARCHAR(150) NOT NULL DEFAULT '',
    reply_to VARCHAR(150) NOT NULL DEFAULT '',
    send_to VARCHAR(150) NOT NULL DEFAULT '',
    last_error VARCHAR(500) NOT NULL DEFAULT '',
    last_error_at DATETIME NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
INSERT IGNORE INTO email_settings (id) VALUES (1);
