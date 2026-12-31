<?php
// Public: everything the website header shows.
require_once __DIR__ . '/../includes/bootstrap.php';
require_once __DIR__ . '/../includes/header_data.php';
require_method('GET');

$header = header_data();
$header['menu'] = array_values(array_filter($header['menu'], fn($item) => $item['is_visible']));

json_response(['ok' => true, 'brand' => brand_data(), 'header' => $header]);
