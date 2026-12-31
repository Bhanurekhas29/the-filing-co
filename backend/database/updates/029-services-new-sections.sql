-- Our Services: quick menu and enquiry banner. Skipped where already there.
UPDATE page_content SET content = JSON_INSERT(content,
    '$.quickmenu', CAST('{"show": true, "items": [{"title": "Taxation"}, {"title": "GST"}, {"title": "Accounting & Bookkeeping"}, {"title": "Business Registration"}, {"title": "Financial Services"}, {"title": "Compliance"}]}' AS JSON),
    '$.cta', CAST('{"show": true, "eyebrow": "LET''S GET STARTED", "heading": "Not Sure Which\\n*Service You Need?*", "text": "Tell us about your taxation, GST, accounting, registration or compliance needs. Our team will help you understand the available services and guide you towards the right solution.", "primary_label": "Get a Consultation", "primary_page": "page_contact", "call_label": "Call", "image": "media/services/cta.webp", "image_alt": "Laptop, notebook and pen on an office desk"}' AS JSON))
WHERE page_key = 'page_services';
