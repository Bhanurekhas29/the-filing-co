<?php
// Page title, description and keywords for each website page.
const SEO_PAGES = ['page_home', 'page_about', 'page_services', 'page_pricing', 'page_contact'];
const SEO_FIELDS = ['meta_title' => 70, 'meta_description' => 200, 'primary_keywords' => 500, 'secondary_keywords' => 500];

// Every page is listed, with empty text where nothing has been saved.
function seo_data(): array
{
    $saved = [];
    foreach (db()->query('SELECT * FROM seo_settings')->fetchAll() as $row) {
        $saved[$row['page_key']] = $row;
    }
    $pages = [];
    foreach (SEO_PAGES as $key) {
        foreach (array_keys(SEO_FIELDS) as $field) {
            $pages[$key][$field] = $saved[$key][$field] ?? '';
        }
    }
    return $pages;
}
