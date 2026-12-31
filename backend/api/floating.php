<?php
// Public: the floating buttons on the website.
require_once __DIR__ . '/../includes/bootstrap.php';
require_once __DIR__ . '/../includes/floating.php';
require_method('GET');

json_response(['ok' => true, 'floating' => floating_data()]);
