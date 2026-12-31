<?php
// Super Admin only. Saved as multipart form data so logos can be uploaded with the fields.
require_once __DIR__ . '/../../includes/bootstrap.php';
require_once __DIR__ . '/../../includes/auth.php';
require_once __DIR__ . '/../../includes/header_data.php';

require_super_admin();
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    json_response(['ok' => true, 'brand' => brand_data()]);
}
require_method('POST');

const IMAGE_SLOTS = ['header_logo' => 'Header logo', 'footer_logo' => 'Footer logo', 'favicon' => 'Favicon'];
const IMAGE_TYPES = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp', 'image/gif' => 'gif'];
const MAX_BYTES = 2 * 1024 * 1024;

if (!$_POST) {
    json_error('Nothing was received. The images may be too large.', 422);
}
$field = fn(string $key) => is_string($_POST[$key] ?? null) ? trim($_POST[$key]) : '';

$name = $field('website_name');
$slogan = $field('slogan');
$creditEnabled = $field('credit_enabled') === '1';
$creditName = $field('credit_name');
$creditLink = $field('credit_link');

if ($name === '' || mb_strlen($name) > 100) {
    json_error('Enter a website name of up to 100 characters', 422);
}
if (mb_strlen($slogan) > 150) {
    json_error('Slogan must be 150 characters or fewer', 422);
}
if ($creditEnabled) {
    if ($creditName === '' || mb_strlen($creditName) > 100) {
        json_error('Enter the company name for the credit line', 422);
    }
    if (mb_strlen($creditLink) > 255 || !filter_var($creditLink, FILTER_VALIDATE_URL) || !preg_match('#^https?://#i', $creditLink)) {
        json_error('Enter a full link starting with http:// or https://', 422);
    }
}

// Check every upload before saving any of them.
$uploads = [];
foreach (IMAGE_SLOTS as $slot => $label) {
    $file = $_FILES[$slot] ?? null;
    if (!$file || $file['error'] === UPLOAD_ERR_NO_FILE) {
        continue;
    }
    if (in_array($file['error'], [UPLOAD_ERR_INI_SIZE, UPLOAD_ERR_FORM_SIZE], true) || $file['size'] > MAX_BYTES) {
        json_error("$label must be 2 MB or smaller", 422);
    }
    if ($file['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($file['tmp_name'])) {
        json_error("$label could not be uploaded. Please try again.", 422);
    }
    $type = (new finfo(FILEINFO_MIME_TYPE))->file($file['tmp_name']);
    if (!isset(IMAGE_TYPES[$type]) || !getimagesize($file['tmp_name'])) {
        json_error("$label must be a JPG, PNG, WEBP or GIF image", 422);
    }
    $uploads[$slot] = [$file['tmp_name'], IMAGE_TYPES[$type]];
}

$old = brand_data();
$paths = [];
$dir = __DIR__ . '/../../media/brand';
if (!is_dir($dir)) {
    mkdir($dir, 0755, true);
}
foreach (IMAGE_SLOTS as $slot => $label) {
    $paths[$slot] = $field("remove_$slot") === '1' ? null : $old[$slot];
    if (isset($uploads[$slot])) {
        [$tmp, $ext] = $uploads[$slot];
        $file = bin2hex(random_bytes(12)) . '.' . $ext;
        if (!move_uploaded_file($tmp, "$dir/$file")) {
            json_error("$label could not be saved. Please try again.", 500);
        }
        $paths[$slot] = "media/brand/$file";
    }
}

db()->prepare('UPDATE brand_settings SET website_name = ?, slogan = ?, header_logo = ?, footer_logo = ?, favicon = ?, credit_enabled = ?, credit_name = ?, credit_link = ? WHERE id = 1')
    ->execute([$name, $slogan ?: null, $paths['header_logo'], $paths['footer_logo'], $paths['favicon'], (int) $creditEnabled, $creditName ?: null, $creditLink ?: null]);

// Delete replaced or removed files, unless another slot still uses the same one.
foreach (array_keys(IMAGE_SLOTS) as $slot) {
    $path = $old[$slot];
    if ($path && !in_array($path, $paths, true) && preg_match('#^media/brand/[\w-]+\.\w+$#', $path)) {
        @unlink(__DIR__ . '/../../' . $path);
    }
}

json_response(['ok' => true, 'brand' => brand_data()]);
