<?php
// Public: everything the website footer shows.
require_once __DIR__ . '/../includes/bootstrap.php';
require_once __DIR__ . '/../includes/footer_data.php';
require_method('GET');

$footer = footer_data();
foreach (['quick_links', 'services'] as $key) {
    $footer[$key] = array_values(array_filter($footer[$key], fn($row) => $row['is_visible']));
}
// A social link without a URL stays hidden.
$footer['social'] = array_values(array_filter($footer['social'], fn($row) => $row['url'] !== ''));

json_response(['ok' => true, 'footer' => $footer]);
