<?php
// Public: name, slogan, logos and credit line used across the website.
require_once __DIR__ . '/../includes/bootstrap.php';
require_once __DIR__ . '/../includes/header_data.php';
require_method('GET');

json_response(['ok' => true, 'brand' => brand_data()]);
