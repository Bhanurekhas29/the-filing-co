<?php
// Change the logged-in admin's own password.
require_once __DIR__ . '/../../includes/bootstrap.php';
require_once __DIR__ . '/../../includes/auth.php';
require_once __DIR__ . '/../../includes/password.php';
require_method('POST');
$admin = require_admin();

$input = json_input();
$text = fn(string $key) => is_string($input[$key] ?? null) ? $input[$key] : '';

// Guessing the current password is limited the same way as the login page.
$ip = $_SERVER['REMOTE_ADDR'] ?? '';
db()->exec('DELETE FROM login_attempts WHERE attempted_at < NOW() - INTERVAL 15 MINUTE');
$count = db()->prepare('SELECT COUNT(*) FROM login_attempts WHERE ip = ?');
$count->execute([$ip]);
if ($count->fetchColumn() >= 5) {
    json_error('Too many wrong attempts. Please try again in 15 minutes.', 429);
}

$query = db()->prepare('SELECT password_hash FROM admins WHERE id = ?');
$query->execute([$admin['id']]);
if (!password_verify($text('current'), (string) $query->fetchColumn())) {
    db()->prepare('INSERT INTO login_attempts (ip) VALUES (?)')->execute([$ip]);
    json_error('Your current password is not correct', 422);
}
if ($problem = password_problem($text('password'))) {
    json_error($problem, 422);
}
if ($text('password') !== $text('confirm')) {
    json_error('The new passwords do not match', 422);
}
db()->prepare('UPDATE admins SET password_hash = ? WHERE id = ?')->execute([password_hash($text('password'), PASSWORD_DEFAULT), $admin['id']]);
session_regenerate_id(true);
json_response(['ok' => true]);
