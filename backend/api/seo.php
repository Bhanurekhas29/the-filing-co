<?php
// Public: the SEO text of one page.
require_once __DIR__ . '/../includes/bootstrap.php';
require_once __DIR__ . '/../includes/seo.php';
require_method('GET');

$key = is_string($_GET['key'] ?? null) ? $_GET['key'] : '';
if (!in_array($key, SEO_PAGES, true)) {
    json_error('Unknown page', 404);
}
json_response(['ok' => true, 'seo' => seo_data()[$key]]);
