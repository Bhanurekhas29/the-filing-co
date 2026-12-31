-- Pricing wording, FAQs, page title and description from the SEO document.
UPDATE page_content SET content = JSON_SET(content,
    '$.hero.text', 'Explore service packages for taxation, GST, accounting and business compliance. Compare package inclusions and choose a suitable plan, or request a customised quotation.',
    '$.hero.image_alt', 'Calculator, coin stacks, pen and financial charts on a desk',
    '$.packages.text', 'Explore business service packages with flexible pricing for individuals, small businesses and growing companies.',
    '$.packages.items[0].text', 'Essential taxation and compliance support for individuals and small businesses.',
    '$.specific.text', 'Explore taxation, GST, accounting and business registration support, with quotations based on your requirements.',
    '$.cta.text', 'Every business has different financial needs. Tell us what support you require and get a customised package covering taxation, GST, accounting and business compliance.',
    '$.cta.image_alt', 'Taxation, GST and compliance files beside a laptop and calculator',
    '$.faq.heading', 'Pricing, Packages & *Service Cost FAQs*',
    '$.specific.items[0].text', 'Income tax return filing and tax planning.',
    '$.specific.items[1].text', 'GST registration and GST return filing.',
    '$.specific.items[2].text', 'Bookkeeping and financial accounting.',
    '$.specific.items[3].text', 'Company, LLP and partnership registration.',
    '$.specific.items[4].text', 'Financial management and reporting support.',
    '$.specific.items[5].text', 'TDS, professional tax and annual compliance.',
    '$.faq.items[0].answer', 'Each package includes different levels of taxation, GST, accounting and compliance support. Compare the Basic, Standard and Premium plans to understand their inclusions and choose the one that suits your requirements.',
    '$.faq.items[2].answer', 'Yes. The Basic package is designed for individuals and small businesses, while Standard and Premium offer broader support for growing businesses.',
    '$.faq.items[3].answer', 'Yes. You can share your business requirements, and we will suggest a suitable combination of services based on your needs.',
    '$.faq.items[4].answer', 'Use the Get a Custom Quote option, call +91 99629 99970 or email thefilingco@gmail.com with details of the services you require.')
WHERE page_key = 'page_pricing';
UPDATE page_content SET content = JSON_ARRAY_APPEND(content,
    '$.faq.items', CAST('{"question": "How much are GST filing charges?", "answer": "GST filing charges depend on the type of returns, filing frequency and number of transactions. Contact us to receive a quotation based on your business requirements."}' AS JSON),
    '$.faq.items', CAST('{"question": "What are the company registration fees?", "answer": "Company registration costs depend on the business structure, applicable government fees and professional service charges. Contact us for an estimate based on your registration requirements."}' AS JSON))
WHERE page_key = 'page_pricing' AND JSON_SEARCH(content, 'one', 'How much are GST filing charges?') IS NULL;
INSERT INTO seo_settings (page_key, meta_title, meta_description) VALUES ('page_pricing', 'Pricing Packages for Tax, GST & Accounting | The Filing Co', 'Compare The Filing Co pricing packages for tax filing, GST, accounting and bookkeeping. Review package inclusions and request a custom quote for your business.')
ON DUPLICATE KEY UPDATE meta_title = VALUES(meta_title), meta_description = VALUES(meta_description);
