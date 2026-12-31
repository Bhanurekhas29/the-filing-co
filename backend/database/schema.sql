CREATE TABLE IF NOT EXISTS admins (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  username VARCHAR(50) NOT NULL,
  email VARCHAR(190) NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(30) NOT NULL DEFAULT 'Super Admin',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_admins_username (username),
  UNIQUE KEY uq_admins_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Failed admin logins, used to slow down password guessing.
CREATE TABLE IF NOT EXISTS login_attempts (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  ip VARCHAR(45) NOT NULL,
  attempted_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_login_attempts_ip (ip, attempted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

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

ALTER TABLE brand_settings ADD COLUMN credit_enabled TINYINT(1) NOT NULL DEFAULT 0 AFTER favicon;
ALTER TABLE brand_settings ADD COLUMN credit_name VARCHAR(100) NULL AFTER credit_enabled;
ALTER TABLE brand_settings ADD COLUMN credit_link VARCHAR(255) NULL AFTER credit_name;
UPDATE brand_settings SET slogan = 'Taxation | Accounts | Finance' WHERE id = 1 AND slogan IS NULL;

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

CREATE TABLE IF NOT EXISTS page_content (
  page_key VARCHAR(40) NOT NULL,
  content JSON NOT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (page_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO page_content (page_key, content) VALUES ('page_home', '{"hero": {"show": true, "eyebrow": "TAXATION | ACCOUNTING | BUSINESS COMPLIANCE", "heading": "Simplifying Finance.\\nStrengthening\\n*Businesses.*", "text": "Expert taxation, accounting, GST and business registration services in Chennai.", "primary_label": "Explore Our Services", "primary_page": "page_services", "secondary_label": "Get in Touch", "secondary_page": "page_contact", "side_note": "Your\\nFinancial\\nPartner\\n*in Chennai*", "image": "media/home/home-hero-chennai.webp"}, "highlights": {"show": true, "items": [{"icon": "taxdoc", "title": "Taxation Support", "text": "Professional assistance for tax-related requirements and filings."}, {"icon": "gstdoc", "title": "GST & Compliance", "text": "Support for GST registration, returns and business compliance."}, {"icon": "casebag", "title": "Business Registration", "text": "Guidance for startups and business registration requirements."}, {"icon": "calccoins", "title": "Accounting Solutions", "text": "Organized accounting and financial management support."}]}, "about": {"show": true, "eyebrow": "ABOUT THE FILING CO.", "heading": "Your Business\\nDeserves\\n*Financial Clarity.*", "text": "At The Filing Co., we simplify taxation, accounting and business compliance through reliable professional assistance. From individuals and startups to established businesses, we help manage financial responsibilities with greater clarity and confidence.", "button_label": "Discover Our Story", "button_page": "page_about", "image": "media/home/about.webp"}, "services": {"show": true, "eyebrow": "OUR EXPERTISE", "heading": "Financial & Business Services,\\n*All Under One Roof.*", "text": "Explore our professional solutions designed to simplify taxation, accounting, business registration and financial compliance.", "link_label": "Learn More", "button_label": "View All Services", "button_page": "page_services", "items": [{"icon": "taxdoc", "title": "Taxation Services", "text": "Professional income tax planning, return filing and taxation assistance."}, {"icon": "gstdoc", "title": "GST Services", "text": "GST registration, return filing and compliance assistance."}, {"icon": "calccoins", "title": "Accounting & Bookkeeping", "text": "Organized financial records, bookkeeping and accounting solutions."}, {"icon": "buildings", "title": "Business Registration", "text": "Company, LLP and partnership registration assistance."}, {"icon": "growth", "title": "Financial Services", "text": "Financial consulting and business financial management support."}, {"icon": "shieldtick", "title": "Tax & Statutory Compliance", "text": "TDS returns, ROC filings and statutory compliance assistance."}]}, "why": {"show": true, "eyebrow": "", "heading": "Why Businesses Trust The Filing Co.", "text": "We simplify financial responsibilities with professional guidance, reliable assistance and business-focused solutions.", "image": "media/home/why.webp", "items": [{"icon": "team", "title": "Expert Guidance", "text": "Professional assistance for taxation and accounting requirements."}, {"icon": "geartick", "title": "Simplified Processes", "text": "Making registrations and financial compliance easier."}, {"icon": "shaketick", "title": "Reliable Support", "text": "Consistent assistance throughout your business journey."}, {"icon": "solidbars", "title": "Complete Solutions", "text": "Taxation, accounting and business services under one roof."}]}, "process": {"show": true, "eyebrow": "HOW WE WORK", "heading": "Getting Started Is\\n*Simpler* Than You Think.", "text": "From your first enquiry to the completion of your requirements, we make the process clear, organized and straightforward.", "items": [{"icon": "formpen", "title": "Tell Us What You Need", "text": "Share your taxation, accounting or business requirements with our team."}, {"icon": "advice", "title": "Get Professional Guidance", "text": "Understand the suitable process, requirements and necessary documentation."}, {"icon": "doctick", "title": "We Handle the Process", "text": "Our team assists with documentation, preparation and filing procedures."}, {"icon": "laptoptick", "title": "Stay Updated", "text": "Receive progress updates and assistance throughout the process."}]}, "serve": {"show": true, "eyebrow": "WHO WE SERVE", "heading": "Every Business Has a Different Story.\\n*We''re Here for All of Them.*", "center": "THE\\nFILING CO.", "items": [{"title": "Startups & Entrepreneurs", "text": "Turn your ideas into a growing business.", "image": "media/home/serve-1.webp", "page": "page_services"}, {"title": "Small Businesses", "text": "Get the support you need to grow.", "image": "media/home/serve-2.webp", "page": "page_services"}, {"title": "Companies & Corporates", "text": "Comprehensive financial solutions for your business.", "image": "media/home/serve-3.webp", "page": "page_services"}, {"title": "Individuals & Professionals", "text": "Simplify your taxes and stay compliant.", "image": "media/home/serve-4.webp", "page": "page_services"}]}, "stories": {"show": true, "eyebrow": "CLIENT STORIES", "heading": "Trusted by Businesses. *Valued by People.*", "items": [{"name": "Priya Menon", "company": "Bright Minds Learning LLP", "quote": "Professional, reliable and highly responsive. The Filing Co. made our GST filing process smooth and stress-free.", "rating": "5"}, {"name": "Arun Prakash", "company": "Global Tech Solutions", "quote": "Excellent service and expert guidance. A trustworthy team that truly understands business needs.", "rating": "5"}, {"name": "Ravi Kumar", "company": "RK Innovations Pvt. Ltd.", "quote": "The Filing Co. has been an invaluable partner for our business. Their expertise in taxation and compliance, combined with prompt support, has made our financial management effortless.", "rating": "5"}]}, "cta": {"show": true, "eyebrow": "LET''S GET STARTED", "heading": "Ready to Simplify Your\\n*Business Compliance?*", "text": "Get professional support for taxation, accounting and business compliance. Let''s make your next step easier.", "primary_label": "Get in Touch", "primary_page": "page_contact", "secondary_label": "Explore Our Services", "secondary_page": "page_services", "image": "media/home/cta.webp"}, "faq": {"show": true, "eyebrow": "FAQ", "heading": "Frequently Asked *Questions*", "items": []}}');

INSERT IGNORE INTO page_content (page_key, content) VALUES ('page_about', '{"hero": {"show": true, "eyebrow": "ABOUT THE FILING CO", "heading": "Behind Every Business,\\nThere’s a Clearer\\n*Financial Path.*", "text": "We provide professional support in taxation, accounting and business compliance, helping individuals and businesses navigate their financial responsibilities with ease and confidence.", "button_label": "Discover Our Story", "button_page": "page_about", "image": "media/about/hero.webp"}, "overview": {"show": true, "eyebrow": "COMPANY OVERVIEW", "heading": "Simplifying\\nFinancial Management\\n*for Businesses.*", "text": "THE FILING CO is a professional consultancy specialising in taxation, accounting, finance and business compliance. We provide structured guidance and reliable assistance to help individuals and businesses manage their financial responsibilities with greater clarity.", "image": "media/about/overview.webp", "items": [{"icon": "purposemark", "title": "OUR PURPOSE", "text": "Making financial responsibilities clearer, simpler and easier to manage."}, {"icon": "eye", "title": "OUR FOCUS", "text": "We bring clarity, transparency and accuracy to every financial and compliance requirement."}, {"icon": "shield", "title": "OUR COMMITMENT", "text": "Dependable professional support that helps you stay compliant and confident."}]}, "story": {"show": true, "eyebrow": "OUR STORY", "heading": "A Journey Built on\\n*Financial Clarity.*", "text": "THE FILING CO was established with a simple purpose: to make taxation, accounting and business compliance easier to understand and manage. Our journey is driven by the commitment to provide dependable professional assistance and simplify essential financial responsibilities.", "items": [{"title": "The Beginning", "text": "We started with a clear vision to make financial and compliance processes simpler, clearer and more accessible for businesses and individuals."}, {"title": "Building Our Expertise", "text": "Through continuous learning and practical experience, we strengthen our capabilities to deliver reliable, accurate and client-focused financial solutions."}, {"title": "Moving Forward", "text": "We remain committed to innovation, clarity and long-term partnerships as we continue to support businesses in navigating their financial responsibilities with confidence."}]}, "purpose": {"show": true, "eyebrow": "OUR PURPOSE", "heading": "Clear Purpose.\\n*Forward-Looking* Vision.", "text": "At THE FILING CO, our purpose drives everything we do. We are committed to creating clarity, building trust and delivering meaningful support at every step of your financial journey.", "mission_label": "MISSION", "vision_label": "VISION", "mission_text": "To simplify taxation, accounting and business compliance through clear guidance, accurate support and dependable professional services.", "vision_text": "To become a trusted partner for individuals and businesses by making financial and compliance processes easier to understand and manage."}, "values": {"show": true, "eyebrow": "OUR CORE VALUES", "heading": "The Principles\\nThat Define Us.", "text": "Our values guide every interaction and shape the way we handle our clients’ financial and compliance responsibilities.", "items": [{"icon": "artintegrity", "title": "Integrity", "text": "Honest communication and responsible professional practices."}, {"icon": "arttransparency", "title": "Transparency", "text": "Clear communication about processes and requirements."}, {"icon": "artaccuracy", "title": "Accuracy", "text": "Precision in financial records, tax filings and compliance."}, {"icon": "artcommitment", "title": "Commitment", "text": "Consistent and dependable client support."}]}, "cta": {"show": true, "eyebrow": "LET’S WORK TOGETHER", "heading": "Need Expert Support\\nfor Your *Business Finances?*", "text": "From taxation and GST to accounting and business compliance, our team is here to help you manage your financial responsibilities with confidence.", "primary_label": "Enquire Now", "primary_page": "page_contact", "secondary_label": "Contact Us", "secondary_page": "page_contact", "image": "media/about/cta.webp"}, "faq": {"show": true, "eyebrow": "FAQ", "heading": "Frequently Asked *Questions*", "items": []}}');

INSERT IGNORE INTO page_content (page_key, content) VALUES ('page_services', '{"hero": {"show": true, "heading": "Everything Your Business Needs\\nto Stay *Financially Organised.*", "text": "Simplify your taxation, accounting, business registration and compliance requirements with professional support from **THE FILING CO.**", "button_label": "Explore Our Services", "button_page": "page_services", "image": "media/services/hero.webp"}, "taxation": {"show": true, "eyebrow": "TAXATION", "heading": "Taxation Services", "text": "Get professional assistance with income tax filing, tax planning and tax-related documentation. We help individuals and businesses manage their tax responsibilities with clarity.", "button_label": "Enquire About Taxation", "button_page": "page_contact", "image": "media/services/taxation.webp", "items": [{"icon": "tax", "title": "Income Tax Return Filing", "text": "Assistance with preparing and filing income tax returns for individuals and businesses.", "page": "page_contact"}, {"icon": "chart", "title": "Tax Planning Assistance", "text": "Guidance on tax planning and eligible tax-saving provisions.", "page": "page_contact"}, {"icon": "calculator", "title": "TDS Return Filing", "text": "Support with TDS calculations, documentation and return filing.", "page": "page_contact"}, {"icon": "clipboard", "title": "Tax Documentation & Compliance", "text": "Assistance with maintaining tax records and meeting compliance requirements.", "page": "page_contact"}]}, "gst": {"show": true, "eyebrow": "GST REGISTRATION & FILING", "heading": "GST Registration & Filing", "text": "Get reliable assistance with GST registration, return filing and compliance requirements. We help individuals and businesses manage their GST responsibilities with accuracy and proper documentation.", "button_label": "Enquire About GST", "button_page": "page_contact", "image": "media/services/gst.webp", "items": [{"icon": "gst", "title": "GST Registration", "text": "Assistance with new GST registration, application preparation and required documentation.", "page": "page_contact"}, {"icon": "files", "title": "GST Return Filing", "text": "Preparation and filing support for applicable GST returns, including GSTR-1 and GSTR-3B.", "page": "page_contact"}, {"icon": "shield", "title": "GST Compliance Support", "text": "Guidance on GST regulations, record maintenance and applicable compliance requirements.", "page": "page_contact"}, {"icon": "message", "title": "GST Advisory Services", "text": "Professional assistance with GST-related queries, notices and general taxation guidance.", "page": "page_contact"}]}, "accounting": {"show": true, "eyebrow": "ACCOUNTING & BOOKKEEPING", "heading": "Complete Accounting &\\nBookkeeping Solutions", "text": "Keep your business finances organised with professional accounting and bookkeeping support. We help maintain accurate financial records and provide better clarity over your business transactions.", "button_label": "Enquire About Accounting", "button_page": "page_contact", "image": "media/services/accounting.webp", "items": [{"icon": "book", "title": "Bookkeeping Services", "text": "Recording and organising daily business transactions and financial activities.", "page": "page_contact"}, {"icon": "chart", "title": "Financial Statement Preparation", "text": "Preparation of balance sheets, profit and loss statements and financial reports.", "page": "page_contact"}, {"icon": "card", "title": "Accounts Management", "text": "Maintaining sales, purchase, expense and other business accounts.", "page": "page_contact"}, {"icon": "bank", "title": "Bank Reconciliation", "text": "Matching bank transactions with accounting records to identify discrepancies.", "page": "page_contact"}]}, "registration": {"show": true, "eyebrow": "BUSINESS REGISTRATION", "heading": "Business Setup &\\nRegistration Services", "text": "Start your business with the right registrations and documentation. Get professional assistance in selecting suitable business structures and completing essential registration procedures.", "button_label": "Enquire About Registration", "button_page": "page_contact", "image": "media/services/registration.webp", "items": [{"icon": "building", "title": "Company Registration", "text": "Assistance with private limited company and other eligible company registration processes.", "page": "page_contact"}, {"icon": "users", "title": "Partnership Firm Registration", "text": "Support with partnership documentation and registration procedures.", "page": "page_contact"}, {"icon": "files", "title": "LLP Registration", "text": "Assistance with Limited Liability Partnership registration and required documentation.", "page": "page_contact"}, {"icon": "card", "title": "MSME / Udyam Registration", "text": "Guidance and support for eligible businesses applying for Udyam registration.", "page": "page_contact"}]}, "financial": {"show": true, "eyebrow": "FINANCIAL SERVICES", "heading": "Reliable Financial\\nManagement Support", "text": "Manage your business finances with structured financial guidance and professional assistance. We help businesses understand their financial position and manage essential financial requirements.", "button_label": "Enquire About Financial Services", "button_page": "page_contact", "image": "media/services/financial.webp", "items": [{"icon": "pie", "title": "Financial Planning", "text": "Guidance to organise business finances and plan financial requirements.", "page": "page_contact"}, {"icon": "folder", "title": "Financial Documentation", "text": "Assistance with preparing and organising essential financial documents.", "page": "page_contact"}, {"icon": "tax", "title": "Loan Documentation", "text": "Help with organising financial records and documents required for loan applications.", "page": "page_contact"}, {"icon": "trend", "title": "Financial Reporting", "text": "Clear financial information to support business decisions.", "page": "page_contact"}]}, "compliance": {"show": true, "eyebrow": "TAX & STATUTORY COMPLIANCE", "heading": "Complete Tax & Regulatory\\nCompliance Support", "text": "Stay informed and organised with essential tax and statutory compliance requirements. Get professional assistance with documentation, filing procedures and applicable regulatory obligations.", "button_label": "Enquire About Compliance", "button_page": "page_contact", "image": "media/services/compliance.webp", "items": [{"icon": "gst", "title": "TDS Compliance Support", "text": "Assistance with TDS-related requirements, records and applicable compliance procedures.", "page": "page_contact"}, {"icon": "briefcase", "title": "Professional Tax Compliance", "text": "Support with professional tax registration, payment and filing requirements, where applicable.", "page": "page_contact"}, {"icon": "calendar", "title": "Annual Compliance Support", "text": "Assistance with maintaining records and completing applicable annual compliance requirements.", "page": "page_contact"}, {"icon": "clipboard", "title": "Regulatory Documentation", "text": "Help with preparing, organising and maintaining necessary statutory documents.", "page": "page_contact"}]}, "faq": {"show": true, "eyebrow": "FAQ", "heading": "Frequently Asked *Questions*", "items": []}}');

INSERT IGNORE INTO page_content (page_key, content) VALUES ('page_pricing', '{"hero": {"show": true, "eyebrow": "PRICING & PACKAGES", "heading": "Transparent\\nPricing. Reliable\\nProfessional Support.", "text": "Choose the right service package for your business and financial requirements. Get dependable assistance with clear service options.", "image": "media/pricing/hero.webp"}, "packages": {"show": true, "heading": "Choose the Right Package for Your Needs.", "includes_label": "INCLUDES", "badge_label": "RECOMMENDED", "items": [{"name": "BASIC", "icon": "user", "price": "₹999", "recommended": false, "text": "Essential support for individuals and small businesses.", "features": [{"icon": "calculator", "text": "Essential Tax Filing Support"}, {"icon": "files", "text": "Basic GST Assistance"}, {"icon": "trend", "text": "Basic Accounting Support"}, {"icon": "folder", "text": "Documentation Assistance"}, {"icon": "headset", "text": "Enquiry Support"}], "button_label": "Enquire About Basic", "button_page": "page_contact"}, {"name": "STANDARD", "icon": "trend", "price": "₹2,499", "recommended": true, "text": "A complete combination of financial and compliance services for growing businesses.", "features": [{"icon": "files", "text": "Income Tax Return Filing"}, {"icon": "receipt", "text": "GST Registration & Return Filing"}, {"icon": "book", "text": "Regular Bookkeeping Support"}, {"icon": "pie", "text": "Financial Statement Preparation"}, {"icon": "shield", "text": "Tax & Compliance Assistance"}, {"icon": "zap", "text": "Priority Enquiry Support"}], "button_label": "Enquire About Standard", "button_page": "page_contact"}, {"name": "PREMIUM", "icon": "gem", "price": "₹4,999", "recommended": false, "text": "Comprehensive professional assistance for businesses requiring broader financial support.", "features": [{"icon": "briefcase", "text": "Comprehensive Taxation Support"}, {"icon": "receipt", "text": "GST Filing & Compliance"}, {"icon": "calculator", "text": "Complete Accounting Assistance"}, {"icon": "trend", "text": "Financial Reporting Support"}, {"icon": "bank", "text": "Business Registration Assistance"}, {"icon": "shield", "text": "Ongoing Compliance Guidance"}, {"icon": "headset", "text": "Dedicated Client Support"}], "button_label": "Enquire About Premium", "button_page": "page_contact"}]}, "specific": {"show": true, "heading": "Looking for a Specific Service?", "items": [{"icon": "tax", "title": "Taxation Services", "button_label": "Enquire Now", "button_page": "page_contact"}, {"icon": "receipt", "title": "GST Registration & Filing", "button_label": "Enquire Now", "button_page": "page_contact"}, {"icon": "calculator", "title": "Accounting & Bookkeeping", "button_label": "Enquire Now", "button_page": "page_contact"}, {"icon": "building", "title": "Business Registration", "button_label": "Enquire Now", "button_page": "page_contact"}, {"icon": "trend", "title": "Financial Services", "button_label": "Enquire Now", "button_page": "page_contact"}, {"icon": "shield", "title": "Tax & Statutory Compliance", "button_label": "Enquire Now", "button_page": "page_contact"}]}, "cta": {"show": true, "eyebrow": "NEED A CUSTOM SOLUTION?", "heading": "Let’s Find the *Right Support*\\nfor Your Business.", "text": "Every business has different financial needs. Connect with THE FILING CO to discuss your requirements and find the right combination of taxation, accounting and compliance services.", "primary_label": "Get a Custom Quote", "primary_page": "page_contact", "secondary_label": "Contact Us", "secondary_page": "page_contact", "image": "media/pricing/cta.webp"}, "faq": {"show": true, "eyebrow": "", "heading": "Frequently Asked Questions", "items": [{"question": "What is included in each pricing package?", "answer": "Basic covers essential tax filing, basic GST and accounting support, documentation assistance and enquiry support.\\nStandard covers income tax return filing, GST registration and return filing, bookkeeping, financial statement preparation, tax and compliance assistance and priority enquiry support.\\nPremium covers comprehensive taxation support, GST filing and compliance, complete accounting, financial reporting, business registration assistance, compliance guidance and dedicated client support."}, {"question": "Can I choose individual services?", "answer": "Yes. You can enquire about a single service, such as taxation, GST, accounting and bookkeeping, business registration, financial services or statutory compliance."}, {"question": "Are packages suitable for small businesses?", "answer": "Yes. The Basic package is designed for individuals and small businesses, and the Standard package is suited to growing businesses."}, {"question": "Can I request a customised package?", "answer": "Yes. Share your requirements with us and we will help you find the right combination of taxation, accounting and compliance services."}, {"question": "How can I get a service quotation?", "answer": "Use the Get a Custom Quote button or visit the Contact Us page and tell us what you need."}]}}');

CREATE TABLE IF NOT EXISTS enquiries (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    service VARCHAR(100) NOT NULL DEFAULT '',
    subject VARCHAR(150) NOT NULL DEFAULT '',
    message TEXT NOT NULL,
    status ENUM('unread','read') NOT NULL DEFAULT 'unread',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    read_at DATETIME NULL,
    ip_hash CHAR(64) NOT NULL,
    INDEX (created_at),
    INDEX (ip_hash, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT IGNORE INTO page_content (page_key, content) VALUES ('page_contact', '{"hero": {"show": true, "eyebrow": "GET IN TOUCH", "heading": "Let’s Talk About Your\\nFinancial Needs.", "text": "Have questions about taxation, accounting or business registration? Get in touch with our team for professional guidance and assistance.", "image": "media/contact/hero.webp"}, "details": {"show": true, "heading": "We’d Love to\\nHear From You.", "phone_label": "Phone", "email_label": "Email", "address_label": "Address", "hours_label": "Business Hours", "hours": "Monday – Saturday: 9:30 AM – 6:30 PM IST"}, "form": {"show": true, "title": "Send Us an Enquiry.", "name_label": "Full Name", "email_label": "Email Address", "phone_label": "Phone Number", "service_label": "Service Interested In", "subject_label": "Subject", "message_label": "Your Message", "options": "Taxation Services\\nGST Registration & Filing\\nAccounting & Bookkeeping\\nBusiness Registration\\nFinancial Services\\nTax & Statutory Compliance\\nBasic Package\\nStandard Package\\nPremium Package", "button_label": "Submit Enquiry", "success_message": "Thank you. Your enquiry has been received."}, "map": {"show": true, "heading": "Find Our Office", "card_title": "Maduravoyal", "card_text": "Chennai, Tamil Nadu 600095", "link_label": "View larger map", "map_query": "", "map_link": ""}, "faq": {"show": true, "eyebrow": "", "heading": "Frequently Asked Questions", "items": []}}');

-- Which page and button the visitor came from.
ALTER TABLE enquiries ADD COLUMN source VARCHAR(150) NOT NULL DEFAULT '' AFTER message;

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

ALTER TABLE email_settings
    MODIFY provider ENUM('gmail','hostinger','other') NOT NULL DEFAULT 'gmail',
    DROP COLUMN enabled,
    DROP COLUMN reply_to,
    DROP COLUMN send_to;

ALTER TABLE enquiries
    ADD COLUMN archived_at DATETIME NULL;

-- A separate statement: TiDB cannot index a column added in the same one.
ALTER TABLE enquiries
    ADD INDEX idx_enquiries_archive (archived_at, status);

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

CREATE TABLE IF NOT EXISTS seo_settings (
    page_key VARCHAR(50) NOT NULL,
    meta_title VARCHAR(70) NOT NULL DEFAULT '',
    meta_description VARCHAR(200) NOT NULL DEFAULT '',
    primary_keywords VARCHAR(500) NOT NULL DEFAULT '',
    secondary_keywords VARCHAR(500) NOT NULL DEFAULT '',
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (page_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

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
