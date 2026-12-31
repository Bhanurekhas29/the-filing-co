-- Contact Us wording, FAQs, page title and description from the SEO document.
UPDATE page_content SET content = JSON_SET(content,
    '$.hero.text', 'Looking to connect with a tax consultant or accounting firm? Contact The Filing Co for assistance with taxation, GST, accounting and business registration enquiries. Our team is here to guide you.',
    '$.hero.image_alt', 'Stacked coins, calculator and financial charts on a desk',
    '$.hero.call_label', 'Call Now',
    '$.hero.form_label', 'Send an Enquiry',
    '$.details.text', 'Have questions about taxation, GST, accounting or business compliance? Reach out to our team by phone, email or through the enquiry form.',
    '$.form.text', 'Share a few details and our team will get back to you.',
    '$.form.message_label', 'Tell us briefly what you need help with.',
    '$.form.options', 'Taxation Services
GST Registration & Filing
Accounting & Bookkeeping
Business Registration
Financial Services
Tax & Statutory Compliance
Basic Package
Standard Package
Premium Package
Not sure yet',
    '$.form.success_message', 'Thank you. Your enquiry has been sent. For anything urgent, call +91 99629 99970 during business hours.',
    '$.form.failure_message', 'Sorry, your enquiry was not sent. Please try again, call us or email thefilingco@gmail.com.',
    '$.map.text', 'Visit The Filing Co at A P Y Coworkspace, No. 4, 3rd Floor, Mettukuppam Main Road, Maduravoyal, Chennai 600095. Please call ahead to confirm availability before visiting.',
    '$.map.directions_label', 'Get Directions',
    '$.map.map_title', 'Map showing The Filing Co office in Maduravoyal, Chennai 600095',
    '$.faq.eyebrow', 'FAQ',
    '$.faq.heading', 'Questions About *Contacting Us*',
    '$.faq.items', CAST('[{"question": "How can I contact a tax consultant at The Filing Co?", "answer": "You can call us at +91 99629 99970, email thefilingco@gmail.com or fill out the enquiry form on this page. Let us know what assistance you need, and our team will guide you on the next steps."}, {"question": "What information should I provide when contacting a tax consultant?", "answer": "You can share your name, phone number, email address, the service you need and a short description of your requirement. Avoid sending PAN, Aadhaar or bank details through the enquiry form. Our team will explain which documents are needed."}, {"question": "Where is The Filing Co office located?", "answer": "Our office is located at A P Y Coworkspace, No. 4, 3rd Floor, Mettukuppam Main Road, Maduravoyal, Chennai 600095. Please contact us before visiting so we can arrange to meet you."}, {"question": "What are your business hours?", "answer": "We are available Monday to Saturday, from 9:30 AM to 6:30 PM IST. You can call or email us during these hours for your enquiries."}, {"question": "Which services can I enquire about?", "answer": "You can enquire about taxation, GST registration and return filing, accounting and bookkeeping, company, LLP and partnership registration, financial services, and TDS and ROC compliance."}, {"question": "Can startups contact The Filing Co for business setup support?", "answer": "Yes. Startups and new businesses can contact The Filing Co for assistance with business registration, accounting, taxation and applicable compliance requirements."}]' AS JSON))
WHERE page_key = 'page_contact';
INSERT INTO seo_settings (page_key, meta_title, meta_description) VALUES ('page_contact', 'Contact The Filing Co | Tax & GST Consultant in Chennai', 'Contact The Filing Co in Maduravoyal, Chennai for tax, GST, accounting and business registration enquiries. Call +91 99629 99970 or send us a message.')
ON DUPLICATE KEY UPDATE meta_title = VALUES(meta_title), meta_description = VALUES(meta_description);
UPDATE footer_settings SET phone = '+91 99629 99970', address = 'A P Y Coworkspace, No. 4, 3rd Floor, Mettukuppam Main Road, Maduravoyal, Chennai 600095' WHERE id = 1;
