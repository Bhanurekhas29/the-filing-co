<?php
require_once __DIR__ . '/../../includes/bootstrap.php';
require_method('POST');

const MAX_FAILURES = 5;
const LOCK_MINUTES = 15;

$input = json_input();
$login = trim((string) ($input['username'] ?? ''));
$password = (string) ($input['password'] ?? '');

if ($login === '' || $password === '') {
    json_error('Enter your username and password', 422);
}

$ip = $_SERVER['REMOTE_ADDR'] ?? '';
db()->exec('DELETE FROM login_attempts WHERE attempted_at < NOW() - INTERVAL ' . LOCK_MINUTES . ' MINUTE');

// Record the attempt before checking it, so parallel guesses are counted too.
db()->prepare('INSERT INTO login_attempts (ip) VALUES (?)')->execute([$ip]);
$attemptId = db()->lastInsertId();
$count = db()->prepare('SELECT COUNT(*) FROM login_attempts WHERE ip = ?');
$count->execute([$ip]);
if ($count->fetchColumn() > MAX_FAILURES) {
    db()->prepare('DELETE FROM login_attempts WHERE id = ?')->execute([$attemptId]);
    json_error('Too many failed attempts. Please try again in ' . LOCK_MINUTES . ' minutes.', 429);
}

$stmt = db()->prepare('SELECT id, username, email, password_hash, status FROM admins WHERE username = ? OR email = ?');
$stmt->execute([$login, $login]);
$admin = $stmt->fetch();

// Verify against a dummy hash when there is no such user, so timing does not reveal it.
$hash = $admin['password_hash'] ?? '$2y$10$abcdefghijklmnopqrstuuVGZzQ5uY6vR9t0Kx8Qm1m4eJtq5e2yG';
if (!password_verify($password, $hash) || !$admin) {
    json_error('Invalid username or password', 401);
}

// Said only after the right password, so it cannot be used to discover accounts.
if ($admin['status'] !== 'active') {
    json_error('Your account is inactive. Please contact your Super Admin.', 403);
}

db()->prepare('DELETE FROM login_attempts WHERE ip = ?')->execute([$ip]);
session_regenerate_id(true);
$_SESSION['admin_id'] = $admin['id'];
json_response(['ok' => true]);
