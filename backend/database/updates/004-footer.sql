CREATE TABLE IF NOT EXISTS footer_settings (
  id TINYINT UNSIGNED NOT NULL DEFAULT 1,
  about VARCHAR(300) NOT NULL DEFAULT '',
  follow_label VARCHAR(40) NOT NULL DEFAULT '',
  links_heading VARCHAR(40) NOT NULL DEFAULT '',
  services_heading VARCHAR(40) NOT NULL DEFAULT '',
  contact_heading VARCHAR(40) NOT NULL DEFAULT '',
  phone VARCHAR(20) NOT NULL DEFAULT '',
  email VARCHAR(190) NOT NULL DEFAULT '',
  email_subject VARCHAR(150) NOT NULL DEFAULT '',
  email_body VARCHAR(500) NOT NULL DEFAULT '',
  address VARCHAR(300) NOT NULL DEFAULT '',
  copyright_text VARCHAR(200) NOT NULL DEFAULT '',
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS footer_quick_links (
  page_key VARCHAR(40) NOT NULL,
  label VARCHAR(60) NOT NULL,
  is_visible TINYINT(1) NOT NULL DEFAULT 1,
  sort_order TINYINT UNSIGNED NOT NULL,
  PRIMARY KEY (page_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS footer_services (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  label VARCHAR(60) NOT NULL,
  is_visible TINYINT(1) NOT NULL DEFAULT 1,
  sort_order TINYINT UNSIGNED NOT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS social_links (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  title VARCHAR(60) NOT NULL,
  url VARCHAR(255) NOT NULL DEFAULT '',
  sort_order TINYINT UNSIGNED NOT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO footer_settings VALUES (1, 'Simplifying taxation, accounting and business compliance with reliable professional support.', 'Follow Us,', 'Quick Links', 'Our Services', 'Contact Information', '+91 9962999970', 'thefilingco@gmail.com', '', '', 'A P Y COWORKSPACE, NO 4, 3RD FLOOR, METTUKUPPAM MAIN ROAD, MADURAVOYAL, CHENNAI 600095', 'Copyright © {year} THE FILING CO. All Rights Reserved.');

INSERT IGNORE INTO footer_quick_links (page_key, label, sort_order) VALUES ('page_home', 'Home', 1), ('page_about', 'About Us', 2), ('page_services', 'Our Services', 3), ('page_pricing', 'Pricing & Packages', 4), ('page_contact', 'Contact Us', 5);

INSERT IGNORE INTO footer_services (id, label, sort_order) VALUES (1, 'Taxation Services', 1), (2, 'GST Services', 2), (3, 'Accounting & Bookkeeping', 3), (4, 'Business Registration', 4), (5, 'Financial Services', 5), (6, 'Tax & Statutory Compliance', 6);

INSERT IGNORE INTO social_links (id, title, sort_order) VALUES (1, 'Instagram', 1), (2, 'Facebook', 2), (3, 'YouTube', 3), (4, 'LinkedIn', 4), (5, 'Twitter', 5), (6, 'Google Business', 6);
