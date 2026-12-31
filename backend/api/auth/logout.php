<?php
require_once __DIR__ . '/../../includes/bootstrap.php';
require_method('POST');
json_input();

$_SESSION = [];
$p = session_get_cookie_params();
setcookie(session_name(), '', ['expires' => time() - 3600] + array_diff_key($p, ['lifetime' => 0]));
session_destroy();

json_response(['ok' => true]);
