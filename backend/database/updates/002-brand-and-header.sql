CREATE TABLE IF NOT EXISTS brand_settings (
  id TINYINT UNSIGNED NOT NULL DEFAULT 1,
  website_name VARCHAR(100) NOT NULL,
  slogan VARCHAR(150) NULL,
  header_logo VARCHAR(255) NULL,
  footer_logo VARCHAR(255) NULL,
  favicon VARCHAR(255) NULL,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS header_settings (
  id TINYINT UNSIGNED NOT NULL DEFAULT 1,
  tagline VARCHAR(80) NOT NULL DEFAULT '',
  button_text VARCHAR(40) NOT NULL DEFAULT '',
  button_page VARCHAR(40) NOT NULL DEFAULT 'page_contact',
  button_visible TINYINT(1) NOT NULL DEFAULT 1,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS header_menu (
  page_key VARCHAR(40) NOT NULL,
  label VARCHAR(40) NOT NULL,
  is_visible TINYINT(1) NOT NULL DEFAULT 1,
  sort_order TINYINT UNSIGNED NOT NULL,
  PRIMARY KEY (page_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO brand_settings (id, website_name, header_logo, favicon) VALUES (1, 'The Filing Co', 'media/brand/logo.png', 'media/brand/logo.png');

INSERT IGNORE INTO header_settings (id, tagline, button_text, button_page, button_visible) VALUES (1, 'Taxation | Accounts | Finance', 'Get a Consultation', 'page_contact', 1);

INSERT IGNORE INTO header_menu (page_key, label, sort_order) VALUES ('page_home', 'Home', 1), ('page_about', 'About Us', 2), ('page_services', 'Our Services', 3), ('page_pricing', 'Pricing & Packages', 4), ('page_contact', 'Contact Us', 5);
