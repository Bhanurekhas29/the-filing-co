<?php
// Public: the visible sections of one page.
require_once __DIR__ . '/../includes/bootstrap.php';
require_once __DIR__ . '/../includes/page_schema.php';
require_method('GET');

$page = is_string($_GET['key'] ?? null) ? $_GET['key'] : '';
if (!page_schema($page)) {
    json_error('Page not found', 404);
}
$content = array_filter(page_content($page), fn($section) => !empty($section['show']));
json_response(['ok' => true, 'content' => (object) $content]);
