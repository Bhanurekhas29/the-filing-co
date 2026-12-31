-- MySQL dump 10.13  Distrib 8.0.45, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: thefilingco_db
-- ------------------------------------------------------
-- Server version	8.0.45

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Dumping data for table `brand_settings`
--

REPLACE INTO `brand_settings` (`id`, `website_name`, `slogan`, `header_logo`, `footer_logo`, `favicon`, `credit_enabled`, `credit_name`, `credit_link`, `updated_at`) VALUES (1,'The Filing Co','Taxation | Accounts | Finance','media/brand/logo.png','media/brand/3fd1419056447e928a5208af.png','media/brand/logo.png',1,'Vetri IT Systems','https://vetriitsystems.com/','2026-12-31 13:07:00');

--
-- Dumping data for table `header_settings`
--

REPLACE INTO `header_settings` (`id`, `tagline`, `button_text`, `button_page`, `button_visible`, `updated_at`) VALUES (1,'Taxation | Accounts | Finance','Get a Consultation','page_contact',1,'2026-12-31 10:31:00');

--
-- Dumping data for table `header_menu`
--

REPLACE INTO `header_menu` (`page_key`, `label`, `is_visible`, `sort_order`) VALUES ('page_about','About Us',1,2),('page_contact','Contact Us',1,5),('page_home','Home',1,1),('page_pricing','Pricing & Packages',1,4),('page_services','Our Services',1,3);

--
-- Dumping data for table `footer_settings`
--

REPLACE INTO `footer_settings` (`id`, `about`, `follow_label`, `links_heading`, `services_heading`, `contact_heading`, `phone`, `email`, `email_subject`, `email_body`, `address`, `copyright_text`) VALUES (1,'Simplifying taxation, accounting and business compliance with reliable professional support.','Follow Us,','Quick Links','Our Services','Contact Information','+91 9962999970','thefilingco@gmail.com','','','A P Y COWORKSPACE, NO 4, 3RD FLOOR, METTUKUPPAM MAIN ROAD, MADURAVOYAL, CHENNAI 600095','Copyright © {year} THE FILING CO. All Rights Reserved.');

--
-- Dumping data for table `footer_quick_links`
--

REPLACE INTO `footer_quick_links` (`page_key`, `label`, `is_visible`, `sort_order`) VALUES ('page_about','About Us',1,2),('page_contact','Contact Us',1,5),('page_home','Home',1,1),('page_pricing','Pricing & Packages',1,4),('page_services','Our Services',1,3);

--
-- Dumping data for table `footer_services`
--

DELETE FROM `footer_services`; -- the starter rows from schema.sql
REPLACE INTO `footer_services` (`id`, `label`, `is_visible`, `sort_order`) VALUES (43,'Taxation Services',1,1),(44,'GST Services',1,2),(45,'Accounting & Bookkeeping',1,3),(46,'Business Registration',1,4),(47,'Financial Services',1,5),(48,'Tax & Statutory Compliance',1,6);

--
-- Dumping data for table `social_links`
--

DELETE FROM `social_links`; -- the starter rows from schema.sql
REPLACE INTO `social_links` (`id`, `title`, `url`, `sort_order`) VALUES (43,'YouTube','',1),(44,'Instagram','',2),(45,'LinkedIn','',3),(46,'Facebook','',4),(47,'Twitter','',5),(48,'Google Business Profile','',6);

--
-- Dumping data for table `page_content`
--

REPLACE INTO `page_content` (`page_key`, `content`, `updated_at`) VALUES ('page_about','{\"cta\": {\"show\": true, \"text\": \"From taxation and GST to accounting and business compliance, our team is here to help you manage your financial responsibilities with confidence.\", \"image\": \"media/about/cta.webp\", \"eyebrow\": \"LET’S WORK TOGETHER\", \"heading\": \"Need Expert Support\\nfor Your *Business Finances?*\", \"primary_page\": \"page_contact\", \"primary_label\": \"Enquire Now\", \"secondary_page\": \"page_contact\", \"secondary_label\": \"Contact Us\"}, \"faq\": {\"show\": true, \"items\": [], \"eyebrow\": \"FAQ\", \"heading\": \"Frequently Asked *Questions*\"}, \"hero\": {\"show\": true, \"text\": \"We provide professional support in taxation, accounting and business compliance, helping individuals and businesses navigate their financial responsibilities with ease and confidence.\", \"image\": \"media/about/hero.webp\", \"eyebrow\": \"ABOUT THE FILING CO\", \"heading\": \"Behind Every Business,\\nThere’s a Clearer\\n*Financial Path.*\", \"button_page\": \"page_about\", \"button_label\": \"Discover Our Story\"}, \"story\": {\"show\": true, \"text\": \"THE FILING CO was established with a simple purpose: to make taxation, accounting and business compliance easier to understand and manage. Our journey is driven by the commitment to provide dependable professional assistance and simplify essential financial responsibilities.\", \"items\": [{\"text\": \"We started with a clear vision to make financial and compliance processes simpler, clearer and more accessible for businesses and individuals.\", \"title\": \"The Beginning\"}, {\"text\": \"Through continuous learning and practical experience, we strengthen our capabilities to deliver reliable, accurate and client-focused financial solutions.\", \"title\": \"Building Our Expertise\"}, {\"text\": \"We remain committed to innovation, clarity and long-term partnerships as we continue to support businesses in navigating their financial responsibilities with confidence.\", \"title\": \"Moving Forward\"}], \"eyebrow\": \"OUR STORY\", \"heading\": \"A Journey Built on\\n*Financial Clarity.*\"}, \"values\": {\"show\": true, \"text\": \"Our values guide every interaction and shape the way we handle our clients’ financial and compliance responsibilities.\", \"items\": [{\"icon\": \"artintegrity\", \"text\": \"Honest communication and responsible professional practices.\", \"title\": \"Integrity\"}, {\"icon\": \"arttransparency\", \"text\": \"Clear communication about processes and requirements.\", \"title\": \"Transparency\"}, {\"icon\": \"artaccuracy\", \"text\": \"Precision in financial records, tax filings and compliance.\", \"title\": \"Accuracy\"}, {\"icon\": \"artcommitment\", \"text\": \"Consistent and dependable client support.\", \"title\": \"Commitment\"}], \"eyebrow\": \"OUR CORE VALUES\", \"heading\": \"The Principles\\nThat Define Us.\"}, \"purpose\": {\"show\": true, \"text\": \"At THE FILING CO, our purpose drives everything we do. We are committed to creating clarity, building trust and delivering meaningful support at every step of your financial journey.\", \"eyebrow\": \"OUR PURPOSE\", \"heading\": \"Clear Purpose.\\n*Forward-Looking* Vision.\", \"vision_text\": \"To become a trusted partner for individuals and businesses by making financial and compliance processes easier to understand and manage.\", \"mission_text\": \"To simplify taxation, accounting and business compliance through clear guidance, accurate support and dependable professional services.\", \"vision_label\": \"VISION\", \"mission_label\": \"MISSION\"}, \"overview\": {\"show\": true, \"text\": \"THE FILING CO is a professional consultancy specialising in taxation, accounting, finance and business compliance. We provide structured guidance and reliable assistance to help individuals and businesses manage their financial responsibilities with greater clarity.\", \"image\": \"media/about/overview.webp\", \"items\": [{\"icon\": \"purposemark\", \"text\": \"Making financial responsibilities clearer, simpler and easier to manage.\", \"title\": \"OUR PURPOSE\"}, {\"icon\": \"eye\", \"text\": \"We bring clarity, transparency and accuracy to every financial and compliance requirement.\", \"title\": \"OUR FOCUS\"}, {\"icon\": \"shield\", \"text\": \"Dependable professional support that helps you stay compliant and confident.\", \"title\": \"OUR COMMITMENT\"}], \"eyebrow\": \"COMPANY OVERVIEW\", \"heading\": \"Simplifying\\nFinancial Management\\n*for Businesses.*\"}}','2026-12-31 05:47:40'),('page_contact','{\"faq\": {\"show\": true, \"items\": [], \"eyebrow\": \"\", \"heading\": \"Frequently Asked Questions\"}, \"map\": {\"show\": true, \"heading\": \"Find Our Office\", \"map_link\": \"\", \"card_text\": \"Chennai, Tamil Nadu 600095\", \"map_embed\": \"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.6301050861457!2d80.17459699999999!3d13.0592008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526750445f2aed%3A0x2acff6e3707a162a!2sAPY%20COWORKSPACE!5e0!3m2!1sen!2sin!4v1798704050582!5m2!1sen!2sin\", \"map_query\": \"\", \"card_title\": \"Maduravoyal\", \"link_label\": \"View larger map\"}, \"form\": {\"show\": true, \"title\": \"Send Us an Enquiry.\", \"options\": \"Taxation Services\\nGST Registration & Filing\\nAccounting & Bookkeeping\\nBusiness Registration\\nFinancial Services\\nTax & Statutory Compliance\\nBasic Package\\nStandard Package\\nPremium Package\", \"name_label\": \"Full Name\", \"email_label\": \"Email Address\", \"phone_label\": \"Phone Number\", \"button_label\": \"Submit Enquiry\", \"message_label\": \"Your Message\", \"service_label\": \"Service Interested In\", \"subject_label\": \"Subject\", \"success_message\": \"Thank you. Your enquiry has been received.\"}, \"hero\": {\"show\": true, \"text\": \"Have questions about taxation, accounting or business registration? Get in touch with our team for professional guidance and assistance.\", \"image\": \"media/contact/hero.webp\", \"eyebrow\": \"GET IN TOUCH\", \"heading\": \"Let’s Talk About Your\\nFinancial Needs.\"}, \"details\": {\"show\": true, \"hours\": \"Monday – Saturday: 9:30 AM – 6:30 PM IST\", \"heading\": \"We’d Love to\\nHear From You.\", \"email_label\": \"Email\", \"hours_label\": \"Business Hours\", \"phone_label\": \"Phone\", \"address_label\": \"Address\"}}','2026-12-31 08:03:19'),('page_home','{\"cta\": {\"show\": true, \"text\": \"Get professional support for taxation, accounting and business compliance. Let\'s make your next step easier.\", \"image\": \"media/home/cta.webp\", \"eyebrow\": \"LET\'S GET STARTED\", \"heading\": \"Ready to Simplify Your\\n*Business Compliance?*\", \"primary_page\": \"page_contact\", \"primary_label\": \"Get in Touch\", \"secondary_page\": \"page_services\", \"secondary_label\": \"Explore Our Services\"}, \"faq\": {\"show\": true, \"items\": [], \"eyebrow\": \"FAQ\", \"heading\": \"Frequently Asked *Questions*\"}, \"why\": {\"show\": true, \"text\": \"We simplify financial responsibilities with professional guidance, reliable assistance and business-focused solutions.\", \"image\": \"media/home/why.webp\", \"items\": [{\"icon\": \"team\", \"text\": \"Professional assistance for taxation and accounting requirements.\", \"title\": \"Expert Guidance\"}, {\"icon\": \"geartick\", \"text\": \"Making registrations and financial compliance easier.\", \"title\": \"Simplified Processes\"}, {\"icon\": \"shaketick\", \"text\": \"Consistent assistance throughout your business journey.\", \"title\": \"Reliable Support\"}, {\"icon\": \"solidbars\", \"text\": \"Taxation, accounting and business services under one roof.\", \"title\": \"Complete Solutions\"}], \"eyebrow\": \"\", \"heading\": \"Why Businesses Trust The Filing Co.\"}, \"hero\": {\"show\": true, \"text\": \"Expert taxation, accounting, GST and business registration services in Chennai.\", \"image\": \"media/home/home-hero-chennai.webp\", \"eyebrow\": \"TAXATION | ACCOUNTING | BUSINESS COMPLIANCE\", \"heading\": \"Simplifying Finance.\\nStrengthening\\n*Businesses.*\", \"side_note\": \"Your\\nFinancial\\nPartner\\n*in Chennai*\", \"primary_page\": \"page_services\", \"primary_label\": \"Explore Our Services\", \"secondary_page\": \"page_contact\", \"secondary_label\": \"Get in Touch\"}, \"about\": {\"show\": true, \"text\": \"At The Filing Co., we simplify taxation, accounting and business compliance through reliable professional assistance. From individuals and startups to established businesses, we help manage financial responsibilities with greater clarity and confidence.\", \"image\": \"media/home/about.webp\", \"eyebrow\": \"ABOUT THE FILING CO.\", \"heading\": \"Your Business\\nDeserves\\n*Financial Clarity.*\", \"button_page\": \"page_about\", \"button_label\": \"Discover Our Story\"}, \"serve\": {\"show\": true, \"items\": [{\"page\": \"page_services\", \"text\": \"Turn your ideas into a growing business.\", \"image\": \"media/home/serve-1.webp\", \"title\": \"Startups & Entrepreneurs\"}, {\"page\": \"page_services\", \"text\": \"Get the support you need to grow.\", \"image\": \"media/home/serve-2.webp\", \"title\": \"Small Businesses\"}, {\"page\": \"page_services\", \"text\": \"Comprehensive financial solutions for your business.\", \"image\": \"media/home/serve-3.webp\", \"title\": \"Companies & Corporates\"}, {\"page\": \"page_services\", \"text\": \"Simplify your taxes and stay compliant.\", \"image\": \"media/home/serve-4.webp\", \"title\": \"Individuals & Professionals\"}], \"center\": \"THE\\nFILING CO.\", \"eyebrow\": \"WHO WE SERVE\", \"heading\": \"Every Business Has a Different Story.\\n*We\'re Here for All of Them.*\"}, \"process\": {\"show\": true, \"text\": \"From your first enquiry to the completion of your requirements, we make the process clear, organized and straightforward.\", \"items\": [{\"icon\": \"formpen\", \"text\": \"Share your taxation, accounting or business requirements with our team.\", \"title\": \"Tell Us What You Need\"}, {\"icon\": \"advice\", \"text\": \"Understand the suitable process, requirements and necessary documentation.\", \"title\": \"Get Professional Guidance\"}, {\"icon\": \"doctick\", \"text\": \"Our team assists with documentation, preparation and filing procedures.\", \"title\": \"We Handle the Process\"}, {\"icon\": \"laptoptick\", \"text\": \"Receive progress updates and assistance throughout the process.\", \"title\": \"Stay Updated\"}], \"eyebrow\": \"HOW WE WORK\", \"heading\": \"Getting Started Is\\n*Simpler* Than You Think.\"}, \"stories\": {\"show\": true, \"items\": [{\"name\": \"Priya Menon\", \"quote\": \"Professional, reliable and highly responsive. The Filing Co. made our GST filing process smooth and stress-free.\", \"rating\": \"5\", \"company\": \"Bright Minds Learning LLP\"}, {\"name\": \"Arun Prakash\", \"quote\": \"Excellent service and expert guidance. A trustworthy team that truly understands business needs.\", \"rating\": \"5\", \"company\": \"Global Tech Solutions\"}, {\"name\": \"Ravi Kumar\", \"quote\": \"The Filing Co. has been an invaluable partner for our business. Their expertise in taxation and compliance, combined with prompt support, has made our financial management effortless.\", \"rating\": \"5\", \"company\": \"RK Innovations Pvt. Ltd.\"}], \"eyebrow\": \"CLIENT STORIES\", \"heading\": \"Trusted by Businesses. *Valued by People.*\"}, \"services\": {\"show\": true, \"text\": \"Explore our professional solutions designed to simplify taxation, accounting, business registration and financial compliance.\", \"items\": [{\"icon\": \"taxdoc\", \"text\": \"Professional income tax planning, return filing and taxation assistance.\", \"title\": \"Taxation Services\"}, {\"icon\": \"gstdoc\", \"text\": \"GST registration, return filing and compliance assistance.\", \"title\": \"GST Services\"}, {\"icon\": \"calccoins\", \"text\": \"Organized financial records, bookkeeping and accounting solutions.\", \"title\": \"Accounting & Bookkeeping\"}, {\"icon\": \"buildings\", \"text\": \"Company, LLP and partnership registration assistance.\", \"title\": \"Business Registration\"}, {\"icon\": \"growth\", \"text\": \"Financial consulting and business financial management support.\", \"title\": \"Financial Services\"}, {\"icon\": \"shieldtick\", \"text\": \"TDS returns, ROC filings and statutory compliance assistance.\", \"title\": \"Tax & Statutory Compliance\"}], \"eyebrow\": \"OUR EXPERTISE\", \"heading\": \"Financial & Business Services,\\n*All Under One Roof.*\", \"link_label\": \"Learn More\", \"button_page\": \"page_services\", \"button_label\": \"View All Services\"}, \"highlights\": {\"show\": true, \"items\": [{\"icon\": \"taxdoc\", \"text\": \"Professional assistance for tax-related requirements and filings.\", \"title\": \"Taxation Support\"}, {\"icon\": \"gstdoc\", \"text\": \"Support for GST registration, returns and business compliance.\", \"title\": \"GST & Compliance\"}, {\"icon\": \"casebag\", \"text\": \"Guidance for startups and business registration requirements.\", \"title\": \"Business Registration\"}, {\"icon\": \"calccoins\", \"text\": \"Organized accounting and financial management support.\", \"title\": \"Accounting Solutions\"}]}}','2026-12-31 09:00:10'),('page_pricing','{\"cta\": {\"show\": true, \"text\": \"Every business has different financial needs. Connect with THE FILING CO to discuss your requirements and find the right combination of taxation, accounting and compliance services.\", \"image\": \"media/pricing/cta.webp\", \"eyebrow\": \"NEED A CUSTOM SOLUTION?\", \"heading\": \"Let’s Find the *Right Support*\\nfor Your Business.\", \"primary_page\": \"page_contact\", \"primary_label\": \"Get a Custom Quote\", \"secondary_page\": \"page_contact\", \"secondary_label\": \"Contact Us\"}, \"faq\": {\"show\": true, \"items\": [{\"answer\": \"Basic covers essential tax filing, basic GST and accounting support, documentation assistance and enquiry support.\\nStandard covers income tax return filing, GST registration and return filing, bookkeeping, financial statement preparation, tax and compliance assistance and priority enquiry support.\\nPremium covers comprehensive taxation support, GST filing and compliance, complete accounting, financial reporting, business registration assistance, compliance guidance and dedicated client support.\", \"question\": \"What is included in each pricing package?\"}, {\"answer\": \"Yes. You can enquire about a single service, such as taxation, GST, accounting and bookkeeping, business registration, financial services or statutory compliance.\", \"question\": \"Can I choose individual services?\"}, {\"answer\": \"Yes. The Basic package is designed for individuals and small businesses, and the Standard package is suited to growing businesses.\", \"question\": \"Are packages suitable for small businesses?\"}, {\"answer\": \"Yes. Share your requirements with us and we will help you find the right combination of taxation, accounting and compliance services.\", \"question\": \"Can I request a customised package?\"}, {\"answer\": \"Use the Get a Custom Quote button or visit the Contact Us page and tell us what you need.\", \"question\": \"How can I get a service quotation?\"}], \"eyebrow\": \"\", \"heading\": \"Frequently Asked Questions\"}, \"hero\": {\"show\": true, \"text\": \"Choose the right service package for your business and financial requirements. Get dependable assistance with clear service options.\", \"image\": \"media/pricing/hero.webp\", \"eyebrow\": \"PRICING & PACKAGES\", \"heading\": \"Transparent\\nPricing. Reliable\\nProfessional Support.\"}, \"packages\": {\"show\": true, \"items\": [{\"icon\": \"user\", \"name\": \"BASIC\", \"text\": \"Essential support for individuals and small businesses.\", \"price\": \"₹999\", \"features\": [{\"icon\": \"calculator\", \"text\": \"Essential Tax Filing Support\"}, {\"icon\": \"files\", \"text\": \"Basic GST Assistance\"}, {\"icon\": \"trend\", \"text\": \"Basic Accounting Support\"}, {\"icon\": \"folder\", \"text\": \"Documentation Assistance\"}, {\"icon\": \"headset\", \"text\": \"Enquiry Support\"}], \"button_page\": \"page_contact\", \"recommended\": false, \"button_label\": \"Enquire About Basic\"}, {\"icon\": \"trend\", \"name\": \"STANDARD\", \"text\": \"A complete combination of financial and compliance services for growing businesses.\", \"price\": \"₹2,499\", \"features\": [{\"icon\": \"files\", \"text\": \"Income Tax Return Filing\"}, {\"icon\": \"receipt\", \"text\": \"GST Registration & Return Filing\"}, {\"icon\": \"book\", \"text\": \"Regular Bookkeeping Support\"}, {\"icon\": \"pie\", \"text\": \"Financial Statement Preparation\"}, {\"icon\": \"shield\", \"text\": \"Tax & Compliance Assistance\"}, {\"icon\": \"zap\", \"text\": \"Priority Enquiry Support\"}], \"button_page\": \"page_contact\", \"recommended\": true, \"button_label\": \"Enquire About Standard\"}, {\"icon\": \"gem\", \"name\": \"PREMIUM\", \"text\": \"Comprehensive professional assistance for businesses requiring broader financial support.\", \"price\": \"₹4,999\", \"features\": [{\"icon\": \"briefcase\", \"text\": \"Comprehensive Taxation Support\"}, {\"icon\": \"receipt\", \"text\": \"GST Filing & Compliance\"}, {\"icon\": \"calculator\", \"text\": \"Complete Accounting Assistance\"}, {\"icon\": \"trend\", \"text\": \"Financial Reporting Support\"}, {\"icon\": \"bank\", \"text\": \"Business Registration Assistance\"}, {\"icon\": \"shield\", \"text\": \"Ongoing Compliance Guidance\"}, {\"icon\": \"headset\", \"text\": \"Dedicated Client Support\"}], \"button_page\": \"page_contact\", \"recommended\": false, \"button_label\": \"Enquire About Premium\"}], \"heading\": \"Choose the Right Package for Your Needs.\", \"badge_label\": \"RECOMMENDED\", \"includes_label\": \"INCLUDES\"}, \"specific\": {\"show\": true, \"items\": [{\"icon\": \"tax\", \"title\": \"Taxation Services\", \"button_page\": \"page_contact\", \"button_label\": \"Enquire Now\"}, {\"icon\": \"receipt\", \"title\": \"GST Registration & Filing\", \"button_page\": \"page_contact\", \"button_label\": \"Enquire Now\"}, {\"icon\": \"calculator\", \"title\": \"Accounting & Bookkeeping\", \"button_page\": \"page_contact\", \"button_label\": \"Enquire Now\"}, {\"icon\": \"building\", \"title\": \"Business Registration\", \"button_page\": \"page_contact\", \"button_label\": \"Enquire Now\"}, {\"icon\": \"trend\", \"title\": \"Financial Services\", \"button_page\": \"page_contact\", \"button_label\": \"Enquire Now\"}, {\"icon\": \"shield\", \"title\": \"Tax & Statutory Compliance\", \"button_page\": \"page_contact\", \"button_label\": \"Enquire Now\"}], \"heading\": \"Looking for a Specific Service?\"}}','2026-12-31 06:12:42'),('page_services','{\"faq\": {\"show\": true, \"items\": [], \"eyebrow\": \"FAQ\", \"heading\": \"Frequently Asked *Questions*\"}, \"gst\": {\"show\": true, \"text\": \"Get reliable assistance with GST registration, return filing and compliance requirements. We help individuals and businesses manage their GST responsibilities with accuracy and proper documentation.\", \"image\": \"media/services/gst.webp\", \"items\": [{\"icon\": \"gst\", \"page\": \"page_contact\", \"text\": \"Assistance with new GST registration, application preparation and required documentation.\", \"title\": \"GST Registration\"}, {\"icon\": \"files\", \"page\": \"page_contact\", \"text\": \"Preparation and filing support for applicable GST returns, including GSTR-1 and GSTR-3B.\", \"title\": \"GST Return Filing\"}, {\"icon\": \"shield\", \"page\": \"page_contact\", \"text\": \"Guidance on GST regulations, record maintenance and applicable compliance requirements.\", \"title\": \"GST Compliance Support\"}, {\"icon\": \"message\", \"page\": \"page_contact\", \"text\": \"Professional assistance with GST-related queries, notices and general taxation guidance.\", \"title\": \"GST Advisory Services\"}], \"eyebrow\": \"GST REGISTRATION & FILING\", \"heading\": \"GST Registration & Filing\", \"button_page\": \"page_contact\", \"button_label\": \"Enquire About GST\"}, \"hero\": {\"show\": true, \"text\": \"Simplify your taxation, accounting, business registration and compliance requirements with professional support from **THE FILING CO.**\", \"image\": \"media/services/hero.webp\", \"heading\": \"Everything Your Business Needs\\nto Stay *Financially Organised.*\", \"button_page\": \"page_services\", \"button_label\": \"Explore Our Services\"}, \"taxation\": {\"show\": true, \"text\": \"Get professional assistance with income tax filing, tax planning and tax-related documentation. We help individuals and businesses manage their tax responsibilities with clarity.\", \"image\": \"media/services/taxation.webp\", \"items\": [{\"icon\": \"tax\", \"page\": \"page_contact\", \"text\": \"Assistance with preparing and filing income tax returns for individuals and businesses.\", \"title\": \"Income Tax Return Filing\"}, {\"icon\": \"chart\", \"page\": \"page_contact\", \"text\": \"Guidance on tax planning and eligible tax-saving provisions.\", \"title\": \"Tax Planning Assistance\"}, {\"icon\": \"calculator\", \"page\": \"page_contact\", \"text\": \"Support with TDS calculations, documentation and return filing.\", \"title\": \"TDS Return Filing\"}, {\"icon\": \"clipboard\", \"page\": \"page_contact\", \"text\": \"Assistance with maintaining tax records and meeting compliance requirements.\", \"title\": \"Tax Documentation & Compliance\"}], \"eyebrow\": \"TAXATION\", \"heading\": \"Taxation Services\", \"button_page\": \"page_contact\", \"button_label\": \"Enquire About Taxation\"}, \"financial\": {\"show\": true, \"text\": \"Manage your business finances with structured financial guidance and professional assistance. We help businesses understand their financial position and manage essential financial requirements.\", \"image\": \"media/services/financial.webp\", \"items\": [{\"icon\": \"pie\", \"page\": \"page_contact\", \"text\": \"Guidance to organise business finances and plan financial requirements.\", \"title\": \"Financial Planning\"}, {\"icon\": \"folder\", \"page\": \"page_contact\", \"text\": \"Assistance with preparing and organising essential financial documents.\", \"title\": \"Financial Documentation\"}, {\"icon\": \"tax\", \"page\": \"page_contact\", \"text\": \"Help with organising financial records and documents required for loan applications.\", \"title\": \"Loan Documentation\"}, {\"icon\": \"trend\", \"page\": \"page_contact\", \"text\": \"Clear financial information to support business decisions.\", \"title\": \"Financial Reporting\"}], \"eyebrow\": \"FINANCIAL SERVICES\", \"heading\": \"Reliable Financial\\nManagement Support\", \"button_page\": \"page_contact\", \"button_label\": \"Enquire About Financial Services\"}, \"accounting\": {\"show\": true, \"text\": \"Keep your business finances organised with professional accounting and bookkeeping support. We help maintain accurate financial records and provide better clarity over your business transactions.\", \"image\": \"media/services/accounting.webp\", \"items\": [{\"icon\": \"book\", \"page\": \"page_contact\", \"text\": \"Recording and organising daily business transactions and financial activities.\", \"title\": \"Bookkeeping Services\"}, {\"icon\": \"chart\", \"page\": \"page_contact\", \"text\": \"Preparation of balance sheets, profit and loss statements and financial reports.\", \"title\": \"Financial Statement Preparation\"}, {\"icon\": \"card\", \"page\": \"page_contact\", \"text\": \"Maintaining sales, purchase, expense and other business accounts.\", \"title\": \"Accounts Management\"}, {\"icon\": \"bank\", \"page\": \"page_contact\", \"text\": \"Matching bank transactions with accounting records to identify discrepancies.\", \"title\": \"Bank Reconciliation\"}], \"eyebrow\": \"ACCOUNTING & BOOKKEEPING\", \"heading\": \"Complete Accounting &\\nBookkeeping Solutions\", \"button_page\": \"page_contact\", \"button_label\": \"Enquire About Accounting\"}, \"compliance\": {\"show\": true, \"text\": \"Stay informed and organised with essential tax and statutory compliance requirements. Get professional assistance with documentation, filing procedures and applicable regulatory obligations.\", \"image\": \"media/services/compliance.webp\", \"items\": [{\"icon\": \"gst\", \"page\": \"page_contact\", \"text\": \"Assistance with TDS-related requirements, records and applicable compliance procedures.\", \"title\": \"TDS Compliance Support\"}, {\"icon\": \"briefcase\", \"page\": \"page_contact\", \"text\": \"Support with professional tax registration, payment and filing requirements, where applicable.\", \"title\": \"Professional Tax Compliance\"}, {\"icon\": \"calendar\", \"page\": \"page_contact\", \"text\": \"Assistance with maintaining records and completing applicable annual compliance requirements.\", \"title\": \"Annual Compliance Support\"}, {\"icon\": \"clipboard\", \"page\": \"page_contact\", \"text\": \"Help with preparing, organising and maintaining necessary statutory documents.\", \"title\": \"Regulatory Documentation\"}], \"eyebrow\": \"TAX & STATUTORY COMPLIANCE\", \"heading\": \"Complete Tax & Regulatory\\nCompliance Support\", \"button_page\": \"page_contact\", \"button_label\": \"Enquire About Compliance\"}, \"registration\": {\"show\": true, \"text\": \"Start your business with the right registrations and documentation. Get professional assistance in selecting suitable business structures and completing essential registration procedures.\", \"image\": \"media/services/registration.webp\", \"items\": [{\"icon\": \"building\", \"page\": \"page_contact\", \"text\": \"Assistance with private limited company and other eligible company registration processes.\", \"title\": \"Company Registration\"}, {\"icon\": \"users\", \"page\": \"page_contact\", \"text\": \"Support with partnership documentation and registration procedures.\", \"title\": \"Partnership Firm Registration\"}, {\"icon\": \"files\", \"page\": \"page_contact\", \"text\": \"Assistance with Limited Liability Partnership registration and required documentation.\", \"title\": \"LLP Registration\"}, {\"icon\": \"card\", \"page\": \"page_contact\", \"text\": \"Guidance and support for eligible businesses applying for Udyam registration.\", \"title\": \"MSME / Udyam Registration\"}], \"eyebrow\": \"BUSINESS REGISTRATION\", \"heading\": \"Business Setup &\\nRegistration Services\", \"button_page\": \"page_contact\", \"button_label\": \"Enquire About Registration\"}}','2026-12-31 06:03:37');

--
-- Dumping data for table `floating_settings`
--

REPLACE INTO `floating_settings` (`id`, `whatsapp_visible`, `whatsapp_number`, `whatsapp_message`, `call_visible`, `call_number`, `email_visible`, `email_address`) VALUES (1,1,'+919962999970','Hello The Filing Co, I would like to know more about your services.',1,'+919962999970',1,'thefilingco@gmail.com');

--
-- Dumping data for table `seo_settings`
--

/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-31 14:39:15

-- The design's own icons on the Our Services cards.
UPDATE page_content SET content = JSON_SET(content,
    '$.taxation.items[0].icon', 'svctaxation1',
    '$.taxation.items[1].icon', 'svctaxation2',
    '$.taxation.items[2].icon', 'svctaxation3',
    '$.taxation.items[3].icon', 'svctaxation4',
    '$.gst.items[0].icon', 'svcgst1',
    '$.gst.items[1].icon', 'svcgst2',
    '$.gst.items[2].icon', 'svcgst3',
    '$.gst.items[3].icon', 'svcgst4',
    '$.accounting.items[0].icon', 'svcaccounting1',
    '$.accounting.items[1].icon', 'svcaccounting2',
    '$.accounting.items[2].icon', 'svcaccounting3',
    '$.accounting.items[3].icon', 'svcaccounting4',
    '$.registration.items[0].icon', 'svcregistration1',
    '$.registration.items[1].icon', 'svcregistration2',
    '$.registration.items[2].icon', 'svcregistration3',
    '$.registration.items[3].icon', 'svcregistration4',
    '$.financial.items[0].icon', 'svcfinancial1',
    '$.financial.items[1].icon', 'svcfinancial2',
    '$.financial.items[2].icon', 'svcfinancial3',
    '$.financial.items[3].icon', 'svcfinancial4',
    '$.compliance.items[0].icon', 'svccompliance1',
    '$.compliance.items[1].icon', 'svccompliance2',
    '$.compliance.items[2].icon', 'svccompliance3',
    '$.compliance.items[3].icon', 'svccompliance4')
WHERE page_key = 'page_services';

-- The design's own icons on the Pricing page.
UPDATE page_content SET content = JSON_SET(content,
    '$.packages.items[0].icon', 'pruser',
    '$.packages.items[0].features[0].icon', 'prcalc',
    '$.packages.items[0].features[1].icon', 'prdoc',
    '$.packages.items[0].features[2].icon', 'prtrend',
    '$.packages.items[0].features[3].icon', 'prfolder',
    '$.packages.items[0].features[4].icon', 'prheadset',
    '$.packages.items[1].icon', 'prtrend',
    '$.packages.items[1].features[0].icon', 'prdoc',
    '$.packages.items[1].features[1].icon', 'prreceipt',
    '$.packages.items[1].features[2].icon', 'prbook',
    '$.packages.items[1].features[3].icon', 'prpie',
    '$.packages.items[1].features[4].icon', 'prshield',
    '$.packages.items[1].features[5].icon', 'prbolt',
    '$.packages.items[2].icon', 'prgem',
    '$.packages.items[2].features[0].icon', 'prbriefcase',
    '$.packages.items[2].features[1].icon', 'prreceipt',
    '$.packages.items[2].features[2].icon', 'prcalc',
    '$.packages.items[2].features[3].icon', 'prtrend',
    '$.packages.items[2].features[4].icon', 'prbank',
    '$.packages.items[2].features[5].icon', 'prshield',
    '$.packages.items[2].features[6].icon', 'prheadset',
    '$.specific.items[0].icon', 'prtaxdoc',
    '$.specific.items[1].icon', 'prreceipt',
    '$.specific.items[2].icon', 'prcalc',
    '$.specific.items[3].icon', 'prbuilding',
    '$.specific.items[4].icon', 'prtrend',
    '$.specific.items[5].icon', 'prshield')
WHERE page_key = 'page_pricing';

-- Home page wording, page title and description from the SEO document.
UPDATE page_content SET content = JSON_SET(content,
    '$.hero.eyebrow', 'FINANCIAL AND BUSINESS SERVICES IN CHENNAI',
    '$.hero.text', 'Get professional support for taxation, GST, accounting, bookkeeping and business registration in Chennai. Simplify your financial responsibilities with expert guidance.',
    '$.hero.image_alt', 'Tax consultant reviewing business documents at an office desk in Chennai',
    '$.highlights.items[0].text', 'Income tax filing, tax consultancy and guidance for your tax requirements.',
    '$.highlights.items[1].text', 'GST registration, GST return filing and business compliance assistance.',
    '$.highlights.items[2].text', 'Company, LLP and partnership firm registration support for businesses.',
    '$.highlights.items[3].text', 'Accounting, bookkeeping and financial management support for businesses.',
    '$.about.text', 'The Filing Co. simplifies taxation, accounting and business compliance with professional support. We help individuals, startups and established businesses manage their financial records, GST requirements and tax filing with confidence.',
    '$.about.image_alt', 'Accounting professional checking a financial report beside a laptop',
    '$.services.text', 'Explore taxation, GST, accounting, business registration and financial compliance solutions for your business.',
    '$.services.items[0].text', 'Income tax planning, tax filing and professional tax consultancy for individuals and businesses.',
    '$.services.items[0].link_name', 'Explore taxation services',
    '$.services.items[1].text', 'GST registration, GST return filing and ongoing GST compliance assistance.',
    '$.services.items[1].link_name', 'Explore GST services',
    '$.services.items[2].text', 'Accounting and bookkeeping services to keep your financial records organised.',
    '$.services.items[2].link_name', 'Explore accounting services',
    '$.services.items[3].text', 'Company, LLP and partnership firm registration assistance for businesses.',
    '$.services.items[3].link_name', 'Explore business registration',
    '$.services.items[4].text', 'Financial consulting and management support to help businesses manage their finances.',
    '$.services.items[4].link_name', 'Explore financial services',
    '$.services.items[5].text', 'TDS returns, ROC filings and statutory compliance assistance for businesses.',
    '$.services.items[5].link_name', 'Explore compliance services',
    '$.why.eyebrow', 'WHY CHOOSE US',
    '$.why.text', 'We simplify taxation, accounting and business compliance services through professional guidance, organised processes and dependable support.',
    '$.why.image_alt', 'Finance professional reviewing a client report',
    '$.process.text', 'From your first enquiry to filing completion, we keep every step clear, organised and straightforward.',
    '$.process.items[1].text', 'Get clarity on the process, requirements and documents needed.',
    '$.serve.heading', 'Financial and Tax Support for
*Businesses and Individuals*',
    '$.serve.items[0].text', 'Get business registration and financial support to start your venture.',
    '$.serve.items[0].image_alt', 'Startup founder working on a laptop',
    '$.serve.items[1].text', 'Manage GST, bookkeeping and tax filing with professional support.',
    '$.serve.items[1].image_alt', 'Shop owner checking business documents',
    '$.serve.items[2].text', 'Simplify corporate accounting, taxation and compliance requirements.',
    '$.serve.items[2].image_alt', 'Company team reviewing financial charts',
    '$.serve.items[3].text', 'Get income tax filing assistance and guidance for your tax needs.',
    '$.serve.items[3].image_alt', 'Professional reviewing tax papers at a desk',
    '$.cta.text', 'Get professional assistance with taxation, GST, accounting and business compliance. Connect with our team to discuss your requirements.',
    '$.cta.image_alt', 'Laptop, notebook and pen on an office desk',
    '$.faq.heading', 'Tax, GST and Accounting Questions, *Answered*',
    '$.faq.items', CAST('[{"question": "What services does The Filing Co. offer?", "answer": "The Filing Co. provides taxation, GST, accounting and bookkeeping, business registration, financial management and statutory compliance support for individuals and businesses."}, {"question": "Where is The Filing Co. located?", "answer": "Our office is at A P Y Coworkspace, Mettukuppam Main Road, Maduravoyal, Chennai 600095."}, {"question": "Do you help with GST registration and GST filing?", "answer": "Yes. We assist with GST registration, return filing and compliance. Share your business details and we will explain the documents needed."}, {"question": "Can you file my income tax return?", "answer": "Yes. We assist with income tax return filing and tax planning. The documents needed depend on your sources of income."}, {"question": "Which business registrations do you handle?", "answer": "We assist with company, LLP and partnership firm registration."}, {"question": "How do I get started?", "answer": "Use Get a Consultation, call +91 99629 99970 or email thefilingco@gmail.com with the service you need."}, {"question": "Can The Filing Co. help with accounting and bookkeeping for small businesses?", "answer": "Yes. We provide accounting and bookkeeping support to help small businesses maintain organised financial records and manage their regular accounting requirements."}]' AS JSON))
WHERE page_key = 'page_home';
INSERT INTO seo_settings (page_key, meta_title, meta_description) VALUES ('page_home', 'Taxation, GST & Accounting Services in Chennai | Filing Co', 'The Filing Co provides taxation, GST, accounting, bookkeeping and business registration services in Chennai. Get clear, reliable support for your business.')
ON DUPLICATE KEY UPDATE meta_title = VALUES(meta_title), meta_description = VALUES(meta_description);
UPDATE footer_settings SET about = 'The Filing Co. provides taxation, GST, accounting and business compliance support for individuals and businesses in Chennai.' WHERE id = 1;

-- The two new Home sections from the SEO document.
UPDATE page_content SET content = JSON_SET(content,
    '$.popular', CAST('{"show": true, "heading": "Popular Tax Filing and\\n*Business Registration Services*", "text": "Find the filing or registration support you need, with guidance on the process and required documents.", "button_label": "Explore Filing Services", "button_page": "page_services", "items": [{"title": "GST Registration", "text": "Get assistance with GST registration and documentation."}, {"title": "GST Return Filing", "text": "Get support with GST return preparation and filing."}, {"title": "Income Tax Return Filing", "text": "Get help with income tax return filing requirements."}, {"title": "Company Registration", "text": "Get guidance on company structure and registration."}, {"title": "Bookkeeping", "text": "Keep business transactions and financial records organised."}, {"title": "TDS and ROC Filing", "text": "Get assistance with TDS returns and ROC filing requirements."}]}' AS JSON),
    '$.visit', CAST('{"show": true, "heading": "Your Tax Consultant in *Maduravoyal, Chennai*", "text": "Visit our Chennai office for taxation, GST, accounting and business registration assistance, or contact our team to discuss your requirements.", "address": "A P Y Coworkspace, No. 4, 3rd Floor, Mettukuppam Main Road, Maduravoyal, Chennai 600095", "hours": "Monday to Saturday, 9:30 AM to 6:30 PM IST", "directions_label": "Get Directions", "call_label": "Call Now"}' AS JSON))
WHERE page_key = 'page_home';

UPDATE page_content SET content = JSON_SET(content, '$.popular.eyebrow', 'POPULAR SERVICES') WHERE page_key = 'page_home';

-- About Us wording, FAQs, page title and description from the SEO document.
UPDATE page_content SET content = JSON_SET(content,
    '$.hero.text', 'The Filing Co is a financial consultancy in Chennai, supporting individuals and businesses with taxation, accounting, financial management and business compliance. We focus on making financial responsibilities simpler through clear guidance and dependable support.',
    '$.hero.image_alt', 'Modern office with plants and a city view at The Filing Co financial consultancy',
    '$.overview.text', 'The Filing Co brings together expertise in taxation, accounting and business compliance to support individuals and businesses with their financial responsibilities. Our financial consulting services focus on clear guidance, organised processes and practical financial management support.',
    '$.overview.image_alt', 'Finance professional reviewing charts and records at an office desk',
    '$.story.text', 'The Filing Co was founded to make financial and compliance processes easier for individuals and businesses. Our approach centres on clear communication, professional guidance and dependable support for everyday financial responsibilities.',
    '$.story.items[2].text', 'We continue to strengthen our approach through learning, practical solutions and a commitment to supporting clients with their financial responsibilities.',
    '$.purpose.eyebrow', 'MISSION & VISION',
    '$.purpose.text', 'Our purpose guides how we work with individuals and businesses. We focus on building trust, simplifying financial responsibilities and providing dependable support at every stage.',
    '$.faq.heading', 'About Our *Financial Consultancy*',
    '$.cta.text', 'From taxation and accounting to GST and business compliance, The Filing Co provides professional guidance to help manage your financial responsibilities with confidence.',
    '$.cta.image_alt', 'Taxation, GST and compliance files beside a laptop and calculator',
    '$.faq.items', CAST('[{"question": "What does a financial consultancy do?", "answer": "A financial consultancy helps individuals and businesses manage financial responsibilities through professional guidance. At The Filing Co, our expertise covers taxation, accounting, GST and business compliance support."}, {"question": "How does financial management help a business?", "answer": "Financial management helps businesses organise records, monitor income and expenses, understand their financial position and plan for tax and compliance requirements."}, {"question": "Who do you work with?", "answer": "We support startups, small businesses, companies, individuals and professionals."}, {"question": "Why choose The Filing Co?", "answer": "The Filing Co brings taxation, accounting and business compliance support together, with clear communication and dependable assistance to help manage your financial responsibilities."}, {"question": "Where is your office?", "answer": "Our office is at A P Y Coworkspace, No. 4, 3rd Floor, Mettukuppam Main Road, Maduravoyal, Chennai 600095."}]' AS JSON))
WHERE page_key = 'page_about';
INSERT INTO seo_settings (page_key, meta_title, meta_description) VALUES ('page_about', 'About Us | Financial Consultancy in Chennai | The Filing Co', 'About The Filing Co, a Chennai financial consultancy for accounting, taxation, GST and business compliance. Explore expertise, purpose, values and approach.')
ON DUPLICATE KEY UPDATE meta_title = VALUES(meta_title), meta_description = VALUES(meta_description);

-- About Us: Our Expertise section. Skipped if it is already there.
UPDATE page_content SET content = JSON_INSERT(content, '$.expertise', CAST('{"show": true, "eyebrow": "OUR EXPERTISE", "heading": "Our Expertise Across\\n*Finance, Tax and Compliance*", "text": "We bring together financial and business expertise to support individuals and businesses with their accounting, taxation and compliance needs.", "items": [{"icon": "calculator", "title": "Accounting & Bookkeeping", "text": "Accounting services, bookkeeping and organised financial records.", "link_label": "Explore accounting services"}, {"icon": "tax", "title": "Taxation", "text": "Taxation support, tax planning and income tax requirements.", "link_label": "Explore taxation services"}, {"icon": "gst", "title": "GST", "text": "GST registration, GST filing and return support.", "link_label": "Explore GST services"}, {"icon": "building", "title": "Registration & Compliance", "text": "Company registration and business compliance support.", "link_label": "Explore business compliance services"}]}' AS JSON))
WHERE page_key = 'page_about';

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

-- Our Services: quick menu and enquiry banner. Skipped where already there.
UPDATE page_content SET content = JSON_INSERT(content,
    '$.quickmenu', CAST('{"show": true, "items": [{"title": "Taxation"}, {"title": "GST"}, {"title": "Accounting & Bookkeeping"}, {"title": "Business Registration"}, {"title": "Financial Services"}, {"title": "Compliance"}]}' AS JSON),
    '$.cta', CAST('{"show": true, "eyebrow": "LET''S GET STARTED", "heading": "Not Sure Which\\n*Service You Need?*", "text": "Tell us about your taxation, GST, accounting, registration or compliance needs. Our team will help you understand the available services and guide you towards the right solution.", "primary_label": "Get a Consultation", "primary_page": "page_contact", "call_label": "Call", "image": "media/services/cta.webp", "image_alt": "Laptop, notebook and pen on an office desk"}' AS JSON))
WHERE page_key = 'page_services';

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

-- Contact Us: enquiry banner. Skipped if it is already there.
UPDATE page_content SET content = JSON_INSERT(content, '$.cta', CAST('{"show": true, "eyebrow": "PREFER TO TALK?", "heading": "Let''s Discuss Your\\n*Business Requirements*", "text": "Contact our team for guidance on taxation, GST, accounting and business compliance requirements.", "call_label": "Call", "email_label": "Email Us", "image": "media/contact/cta.webp", "image_alt": "Taxation, GST and compliance files beside a laptop and calculator"}' AS JSON))
WHERE page_key = 'page_contact';
