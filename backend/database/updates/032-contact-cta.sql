-- Contact Us: enquiry banner. Skipped if it is already there.
UPDATE page_content SET content = JSON_INSERT(content, '$.cta', CAST('{"show": true, "eyebrow": "PREFER TO TALK?", "heading": "Let''s Discuss Your\\n*Business Requirements*", "text": "Contact our team for guidance on taxation, GST, accounting and business compliance requirements.", "call_label": "Call", "email_label": "Email Us", "image": "media/contact/cta.webp", "image_alt": "Taxation, GST and compliance files beside a laptop and calculator"}' AS JSON))
WHERE page_key = 'page_contact';
