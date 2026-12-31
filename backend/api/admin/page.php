<?php
// Page content editor. Saved as multipart: "data" holds the JSON, images are referenced as "upload:<field name>".
require_once __DIR__ . '/../../includes/bootstrap.php';
require_once __DIR__ . '/../../includes/auth.php';
require_once __DIR__ . '/../../includes/page_schema.php';

$page = is_string($_GET['key'] ?? null) ? $_GET['key'] : '';
$schema = page_schema($page);
if (!$schema) {
    require_admin();
    json_error('Page not found', 404);
}
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    require_permission($page, 'view');
    json_response(['ok' => true, 'schema' => $schema, 'icons' => PAGE_ICONS, 'content' => (object) page_content($page)]);
}
require_method('POST');
require_permission($page, 'edit');

$input = is_string($_POST['data'] ?? null) ? json_decode($_POST['data'], true) : null;
if (!is_array($input)) {
    json_error('Nothing was received. The images may be too large.', 422);
}

function image_paths(array $data): array
{
    $found = [];
    array_walk_recursive($data, function ($value) use (&$found) {
        if (is_string($value) && preg_match('#^media/(home|about|services|pricing|contact)/[\w-]+\.\w+$#', $value)) {
            $found[] = $value;
        }
    });
    return $found;
}

$old = page_content($page);
$oldImages = image_paths($old);
$uploads = []; // field name => [temp file, new path]

function clean_value(array $field, $value, string $name)
{
    global $oldImages, $uploads;
    [$type, $label] = $field;
    if ($type === 'check') {
        return !empty($value);
    }
    if ($type === 'rows') {
        $rows = is_array($value) ? array_values($value) : [];
        if (count($rows) > $field[2]) {
            json_error("$name: up to {$field[2]} lines are allowed in $label", 422);
        }
        $clean = [];
        foreach ($rows as $row) {
            $text = is_array($row) && is_string($row['text'] ?? null) ? trim($row['text']) : '';
            if ($text === '') {
                continue;
            }
            if (mb_strlen($text) > 80) {
                json_error("$name: each line in $label must be 80 characters or fewer", 422);
            }
            $clean[] = ['icon' => in_array($row['icon'] ?? null, PAGE_ICONS, true) ? $row['icon'] : PAGE_ICONS[0], 'text' => $text];
        }
        return $clean;
    }
    $value = is_string($value) || is_int($value) ? trim(str_replace("\r", '', (string) $value)) : '';
    if ($type === 'text' || $type === 'area') {
        if (mb_strlen($value) > $field[2]) {
            json_error("$name: $label must be {$field[2]} characters or fewer", 422);
        }
        return $value;
    }
    if ($type === 'embed') {
        // Accepts the whole <iframe> code or just its address. Pasted HTML is never stored.
        if (preg_match('/\bsrc\s*=\s*"([^"]*)"/i', $value, $match)) {
            $value = html_entity_decode($match[1]);
        }
        if ($value !== '' && (mb_strlen($value) > $field[2] || !preg_match('#^https://www\.google\.com/maps/embed\?pb=[^\s"\'<>]+$#', $value))) {
            json_error("$name: paste the code from Google Maps, Share, then Embed a map", 422);
        }
        return $value;
    }
    if ($type === 'url') {
        if ($value !== '' && (mb_strlen($value) > $field[2] || !preg_match('#^https://#i', $value) || !filter_var($value, FILTER_VALIDATE_URL))) {
            json_error("$name: $label must be a full link starting with https://", 422);
        }
        return $value;
    }
    if ($type === 'icon') {
        return in_array($value, PAGE_ICONS, true) ? $value : PAGE_ICONS[0];
    }
    if ($type === 'rating') {
        return (string) max(1, min(5, (int) $value));
    }
    if ($type === 'page') {
        return preg_match('/^page_(home|about|services|pricing|contact)$/', $value) ? $value : 'page_home';
    }
    if ($value === '' || in_array($value, $oldImages, true)) {
        return $value;
    }
    $key = str_starts_with($value, 'upload:') ? substr($value, 7) : '';
    $file = $_FILES[$key] ?? null;
    if (!$file || $file['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($file['tmp_name']) || $file['size'] > 2 * 1024 * 1024) {
        json_error("$name: $label must be an image of 2 MB or smaller", 422);
    }
    $types = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp', 'image/gif' => 'gif'];
    $mime = (new finfo(FILEINFO_MIME_TYPE))->file($file['tmp_name']);
    if (!isset($types[$mime]) || !getimagesize($file['tmp_name'])) {
        json_error("$name: $label must be a JPG, PNG, WEBP or GIF image", 422);
    }
    $path = 'media/' . substr($GLOBALS['page'], 5) . '/' . bin2hex(random_bytes(12)) . '.' . $types[$mime];
    $uploads[$key] = [$file['tmp_name'], $path];
    return $path;
}

$content = [];
foreach ($schema as $key => $section) {
    $given = is_array($input[$key] ?? null) ? $input[$key] : [];
    $clean = ['show' => !empty($given['show'])];
    foreach ($section['fields'] as $name => $field) {
        $clean[$name] = clean_value($field, $given[$name] ?? '', $section['label']);
    }
    if (isset($section['list'])) {
        $items = is_array($given['items'] ?? null) ? array_values($given['items']) : [];
        if (count($items) > $section['list']['max']) {
            json_error("{$section['label']}: up to {$section['list']['max']} items are allowed", 422);
        }
        $clean['items'] = [];
        foreach ($items as $i => $item) {
            $row = [];
            foreach ($section['list']['fields'] as $name => $field) {
                $row[$name] = clean_value($field, is_array($item) ? ($item[$name] ?? '') : '', $section['label'] . ' ' . ($i + 1));
            }
            $clean['items'][] = $row;
        }
    }
    $content[$key] = $clean;
}

// Everything is valid: store the new files, then the content.
$folder = __DIR__ . '/../../media/' . substr($page, 5);
if (!is_dir($folder)) {
    mkdir($folder, 0755, true);
}
foreach ($uploads as [$tmp, $path]) {
    if (!move_uploaded_file($tmp, __DIR__ . '/../../' . $path)) {
        json_error('An image could not be saved. Please try again.', 500);
    }
}
db()->prepare('INSERT INTO page_content (page_key, content) VALUES (?, ?) ON DUPLICATE KEY UPDATE content = VALUES(content)')
    ->execute([$page, json_encode($content, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)]);
foreach (array_diff($oldImages, image_paths($content)) as $path) {
    @unlink(__DIR__ . '/../../' . $path);
}

json_response(['ok' => true, 'content' => (object) $content]);
