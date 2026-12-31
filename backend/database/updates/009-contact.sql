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
