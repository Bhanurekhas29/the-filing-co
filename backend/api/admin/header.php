<?php
require_once __DIR__ . '/../../includes/bootstrap.php';
require_once __DIR__ . '/../../includes/auth.php';
require_once __DIR__ . '/../../includes/header_data.php';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    require_permission('page_header', 'view');
    json_response(['ok' => true, 'brand' => brand_data(), 'header' => header_data()]);
}

require_method('POST');
require_permission('page_header', 'edit');
$input = json_input();

$text = function ($value, int $max, string $name, bool $required): string {
    $value = is_string($value) ? trim($value) : '';
    if ($required && $value === '') {
        json_error("$name is required", 422);
    }
    if (mb_strlen($value) > $max) {
        json_error("$name must be $max characters or fewer", 422);
    }
    return $value;
};

$pages = array_column(header_data()['menu'], 'page_key');
$menu = is_array($input['menu'] ?? null) ? array_values($input['menu']) : [];
$sent = array_map(fn($item) => is_array($item) && is_string($item['page_key'] ?? null) ? $item['page_key'] : '', $menu);
$expected = $pages;
sort($expected);
sort($sent);
if ($sent !== $expected) {
    json_error('The menu list is not valid. Reload the page and try again.', 422);
}

$buttonVisible = !empty($input['button_visible']);
$tagline = $text($input['tagline'] ?? '', 80, 'Tagline', false);
$buttonText = $text($input['button_text'] ?? '', 40, 'Button text', $buttonVisible);
$buttonPage = $input['button_page'] ?? '';
if (!in_array($buttonPage, $pages, true)) {
    json_error('Choose the page the button opens', 422);
}

$rows = [];
foreach ($menu as $position => $item) {
    $rows[] = [$text($item['label'] ?? '', 40, 'Menu name', true), (int) !empty($item['is_visible']), $position + 1, $item['page_key']];
}

db()->beginTransaction();
db()->prepare('UPDATE header_settings SET tagline = ?, button_text = ?, button_page = ?, button_visible = ? WHERE id = 1')
    ->execute([$tagline, $buttonText, $buttonPage, (int) $buttonVisible]);
$update = db()->prepare('UPDATE header_menu SET label = ?, is_visible = ?, sort_order = ? WHERE page_key = ?');
foreach ($rows as $row) {
    $update->execute($row);
}
db()->commit();

json_response(['ok' => true, 'header' => header_data()]);
