<?php
require_once __DIR__ . '/../../includes/bootstrap.php';
require_once __DIR__ . '/../../includes/auth.php';
require_method('GET');

json_response(['ok' => true, 'admin' => require_admin()]);
