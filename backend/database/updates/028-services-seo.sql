-- Our Services wording, FAQs, page title and description from the SEO document.
UPDATE page_content SET content = JSON_SET(content,
    '$.hero.text', 'Explore professional taxation, GST, accounting, bookkeeping, business registration and compliance support from The Filing Co. in Chennai.',
    '$.hero.image_alt', 'Taxation, GST and accounts files with a calculator on an office desk',
    '$.taxation.image_alt', 'Laptop with a tax checklist, calculator, coins and balance scale',
    '$.taxation.text', 'Get professional taxation support for income tax return filing, tax planning and TDS requirements. We help individuals and businesses manage their tax responsibilities with clear guidance and organised documentation.',
    '$.taxation.heading', 'Taxation and Income Tax
Filing Services',
    '$.taxation.items[0].text', 'Assistance with preparing and filing income tax returns (ITR) for individuals and businesses.',
    '$.taxation.items[2].text', 'Support with TDS calculations, documentation and TDS return filing.',
    '$.taxation.items[3].text', 'Assistance with maintaining tax records and meeting applicable tax compliance requirements.',
    '$.gst.image_alt', 'Laptop showing a GST checklist beside a calendar, stamp and coins',
    '$.gst.text', 'Get professional assistance with GST registration, GST return filing and compliance. We help businesses manage GST requirements, prepare documentation and complete applicable filing procedures.',
    '$.gst.heading', 'GST Registration &
Return Filing Services',
    '$.gst.items[0].text', 'Assistance with new GST registration, application preparation and the documents required to obtain your GST number.',
    '$.gst.items[3].text', 'Assistance with GST-related queries, notices and general taxation guidance.',
    '$.accounting.image_alt', 'Laptop with accounting charts, ledgers, coins and balance scale',
    '$.accounting.text', 'Manage your business finances with professional accounting and bookkeeping services. We help maintain accurate financial records, organise business transactions and provide clear financial information.',
    '$.accounting.items[0].text', 'Recording and organising daily business transactions and financial activities.',
    '$.accounting.items[3].text', 'Matching bank transactions with accounting records to identify differences.',
    '$.registration.image_alt', 'Laptop showing business registration icons with a rubber stamp',
    '$.registration.text', 'Start your business with the right registrations and documentation. Get professional assistance with company formation, suitable business structures and registration procedures in Chennai.',
    '$.registration.heading', 'Company Registration and
Business Setup Services',
    '$.registration.items[0].text', 'Assistance with private limited company registration and other eligible company incorporation processes.',
    '$.registration.items[1].text', 'Support with partnership deed preparation and partnership firm registration procedures.',
    '$.registration.items[2].text', 'Assistance with Limited Liability Partnership (LLP) registration and required documentation.',
    '$.financial.image_alt', 'Laptop with financial charts, a coin jar with a plant and a model house',
    '$.financial.text', 'Organise your business finances with financial management support, documentation and reporting assistance. We help businesses maintain financial records and prepare information needed for day-to-day financial decisions.',
    '$.financial.items[3].text', 'Preparation and review of financial information to support business decisions.',
    '$.financial.items[2].title', 'Loan Documentation Support',
    '$.compliance.image_alt', 'Laptop with a compliance checklist, balance scale, shield and calendar',
    '$.compliance.text', 'Manage your business tax and statutory compliance requirements with professional assistance. We support documentation, applicable tax procedures and ongoing corporate compliance responsibilities.',
    '$.compliance.items[2].text', 'Assistance with maintaining records and completing applicable annual and corporate compliance requirements.',
    '$.faq.heading', 'Tax & Business Services – *FAQs*',
    '$.faq.items', CAST('[{"question": "How can I apply for GST registration?", "answer": "You can apply for GST registration through the GST portal. The Filing Co helps prepare the application and organise the required business documents."}, {"question": "Which GST returns do you file?", "answer": "We assist with applicable GST returns, including GSTR-1 and GSTR-3B. The returns required depend on your business activities and GST registration type."}, {"question": "Do you help with ITR filing?", "answer": "Yes. We assist individuals and businesses with income tax return filing. The documents required depend on your income sources and applicable tax requirements."}, {"question": "Which business structure should I register?", "answer": "The right business structure depends on ownership, liability, funding plans and compliance requirements. We help you understand options such as private limited companies, LLPs and partnership firms."}, {"question": "What do your services cost?", "answer": "The cost depends on the service and the size of the work. See our Pricing & Packages page or contact us for a quote."}]' AS JSON))
WHERE page_key = 'page_services';
INSERT INTO seo_settings (page_key, meta_title, meta_description) VALUES ('page_services', 'GST, ITR Filing & Company Registration Services in Chennai', 'Explore taxation, GST registration, ITR filing, accounting, bookkeeping and business registration services in Chennai. Get professional support from The Filing Co.')
ON DUPLICATE KEY UPDATE meta_title = VALUES(meta_title), meta_description = VALUES(meta_description);
