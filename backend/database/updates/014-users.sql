ALTER TABLE admins
    ADD COLUMN full_name VARCHAR(100) NOT NULL DEFAULT '' AFTER id,
    ADD COLUMN mobile VARCHAR(16) NOT NULL DEFAULT '' AFTER email,
    ADD COLUMN status ENUM('active','inactive') NOT NULL DEFAULT 'active' AFTER role,
    ADD COLUMN updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;

UPDATE admins SET full_name = 'Administrator' WHERE full_name = '';

CREATE TABLE IF NOT EXISTS user_permissions (
    user_id INT UNSIGNED NOT NULL,
    page_key VARCHAR(50) NOT NULL,
    can_view TINYINT(1) NOT NULL DEFAULT 0,
    can_edit TINYINT(1) NOT NULL DEFAULT 0,
    PRIMARY KEY (user_id, page_key),
    CONSTRAINT fk_user_permissions_user FOREIGN KEY (user_id) REFERENCES admins (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
