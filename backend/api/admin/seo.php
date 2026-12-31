<?php
// SEO Settings (Super Admin only). Every field is optional.
require_once __DIR__ . '/../../includes/bootstrap.php';
require_once __DIR__ . '/../../includes/auth.php';
require_once __DIR__ . '/../../includes/seo.php';
require_super_admin();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    json_response(['ok' => true, 'pages' => seo_data()]);
}
require_method('POST');
$input = json_input()['pages'] ?? null;
if (!is_array($input)) {
    json_error('Nothing to save. Reload the page and try again.', 422);
}
$rows = [];
foreach (SEO_PAGES as $key) {
    $row = [$key];
    foreach (SEO_FIELDS as $field => $max) {
        $value = $input[$key][$field] ?? '';
        $value = is_string($value) ? trim($value) : '';
        if (mb_strlen($value) > $max) {
            json_error('One of the fields is longer than allowed', 422);
        }
        $row[] = $value;
    }
    $rows[] = $row;
}
$save = db()->prepare('REPLACE INTO seo_settings (page_key, meta_title, meta_description, primary_keywords, secondary_keywords) VALUES (?, ?, ?, ?, ?)');
foreach ($rows as $row) {
    $save->execute($row);
}
json_response(['ok' => true, 'pages' => seo_data()]);
