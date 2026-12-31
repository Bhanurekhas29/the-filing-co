
-- Floating WhatsApp, Call and Email buttons.
CREATE TABLE IF NOT EXISTS floating_settings (
    id TINYINT UNSIGNED NOT NULL PRIMARY KEY,
    whatsapp_visible TINYINT(1) NOT NULL DEFAULT 1,
    whatsapp_number VARCHAR(20) NOT NULL DEFAULT '',
    whatsapp_message VARCHAR(300) NOT NULL DEFAULT '',
    call_visible TINYINT(1) NOT NULL DEFAULT 1,
    call_number VARCHAR(20) NOT NULL DEFAULT '',
    email_visible TINYINT(1) NOT NULL DEFAULT 1,
    email_address VARCHAR(190) NOT NULL DEFAULT ''
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
INSERT IGNORE INTO floating_settings (id, whatsapp_number, whatsapp_message, call_number, email_address)
VALUES (1, '+919962999970', 'Hello The Filing Co, I would like to know more about your services.', '+919962999970', 'thefilingco@gmail.com');
