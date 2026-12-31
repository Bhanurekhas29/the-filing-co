<?php
require_once __DIR__ . '/../../includes/bootstrap.php';
require_once __DIR__ . '/../../includes/auth.php';
require_once __DIR__ . '/../../includes/footer_data.php';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    require_permission('page_footer', 'view');
    json_response(['ok' => true, 'footer' => footer_data()]);
}
require_method('POST');
require_permission('page_footer', 'edit');
$input = json_input();

function text_value($value, int $max, string $name, bool $required = false): string
{
    $value = is_string($value) ? trim($value) : '';
    if ($required && $value === '') {
        json_error("$name is required", 422);
    }
    if (mb_strlen($value) > $max) {
        json_error("$name must be $max characters or fewer", 422);
    }
    return $value;
}

function rows_value($value): array
{
    if (!is_array($value) || count($value) > 20) {
        json_error('A list can hold up to 20 items', 422);
    }
    return array_values(array_map(fn($row) => is_array($row) ? $row : [], $value));
}

$fields = [
    'about' => [300, 'Description'], 'follow_label' => [40, 'Follow label'], 'links_heading' => [40, 'Quick links heading'],
    'services_heading' => [40, 'Services heading'], 'contact_heading' => [40, 'Contact heading'], 'phone' => [20, 'Phone'],
    'email' => [190, 'Email'], 'email_subject' => [150, 'Email subject'], 'email_body' => [500, 'Email message'],
    'address' => [300, 'Address'], 'copyright_text' => [200, 'Copyright line'],
];
$values = [];
foreach ($fields as $key => [$max, $name]) {
    $values[$key] = text_value($input[$key] ?? '', $max, $name);
}
$digits = preg_match_all('/\d/', $values['phone']);
if ($values['phone'] !== '' && (!preg_match('/^[0-9+\- ]+$/', $values['phone']) || $digits < 10 || $digits > 15)) {
    json_error('Phone needs 10 to 15 digits (spaces, + and - are allowed)', 422);
}
if ($values['email'] !== '' && !filter_var($values['email'], FILTER_VALIDATE_EMAIL)) {
    json_error('Enter a valid email address', 422);
}

$known = array_column(footer_data()['quick_links'], 'page_key');
$quick = [];
foreach (rows_value($input['quick_links'] ?? null) as $i => $row) {
    if (!in_array($row['page_key'] ?? null, $known, true)) {
        json_error('The quick links are not valid. Reload the page and try again.', 422);
    }
    $quick[] = [text_value($row['label'] ?? '', 60, 'Quick link name', true), (int) !empty($row['is_visible']), $i + 1, $row['page_key']];
}
$services = [];
foreach (rows_value($input['services'] ?? null) as $i => $row) {
    $services[] = [text_value($row['label'] ?? '', 60, 'Service name', true), (int) !empty($row['is_visible']), $i + 1];
}
$social = [];
foreach (rows_value($input['social'] ?? null) as $i => $row) {
    $title = text_value($row['title'] ?? '', 60, 'Social link title', true);
    $url = text_value($row['url'] ?? '', 255, "$title link");
    if ($url !== '' && (!filter_var($url, FILTER_VALIDATE_URL) || !preg_match('#^https?://#i', $url))) {
        json_error("$title: enter a full link starting with https://", 422);
    }
    $social[] = [$title, $url, $i + 1];
}

db()->beginTransaction();
$sets = implode(', ', array_map(fn($key) => "$key = ?", array_keys($values)));
db()->prepare("UPDATE footer_settings SET $sets WHERE id = 1")->execute(array_values($values));
$update = db()->prepare('UPDATE footer_quick_links SET label = ?, is_visible = ?, sort_order = ? WHERE page_key = ?');
foreach ($quick as $row) {
    $update->execute($row);
}
db()->exec('DELETE FROM footer_services');
$insert = db()->prepare('INSERT INTO footer_services (label, is_visible, sort_order) VALUES (?, ?, ?)');
foreach ($services as $row) {
    $insert->execute($row);
}
db()->exec('DELETE FROM social_links');
$insert = db()->prepare('INSERT INTO social_links (title, url, sort_order) VALUES (?, ?, ?)');
foreach ($social as $row) {
    $insert->execute($row);
}
db()->commit();

json_response(['ok' => true, 'footer' => footer_data()]);
