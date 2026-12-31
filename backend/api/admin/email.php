<?php
// Email settings (Super Admin only). The saved password is never sent back.
require_once __DIR__ . '/../../includes/bootstrap.php';
require_once __DIR__ . '/../../includes/auth.php';
require_once __DIR__ . '/../../includes/mailer.php';
$admin = require_super_admin();

function public_settings(): array
{
    $settings = email_settings();
    $settings['port'] = (int) $settings['port'];
    $settings['has_password'] = (string) $settings['password_enc'] !== '';
    $settings['last_error_at'] = $settings['last_error_at'] ? enquiry_time($settings['last_error_at']) : '';
    unset($settings['password_enc'], $settings['id']);
    return $settings;
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    json_response(['ok' => true, 'settings' => public_settings()]);
}
require_method('POST');
$input = json_input();
$text = fn(string $key) => is_string($input[$key] ?? null) ? trim($input[$key]) : '';

if (($input['action'] ?? '') === 'test') {
    $to = $text('to');
    if (!filter_var($to, FILTER_VALIDATE_EMAIL)) {
        json_error('Enter a valid email address to send the test to', 422);
    }
    try {
        $settings = email_settings();
        $mail = mail_client($settings);
        $mail->addAddress($to);
        $mail->Subject = 'Test email from ' . (brand_data()['website_name'] ?? 'your website');
        $mail->Body = 'Your email settings work. This is a test message only.';
        $mail->send();
    } catch (Throwable $e) {
        json_error('The test email was not sent. ' . $e->getMessage(), 422);
    }
    json_response(['ok' => true]);
}

$errors = [];
$provider = $text('provider');
$encryption = $text('encryption');
if (!in_array($provider, ['gmail', 'hostinger', 'other'], true)) {
    $errors['provider'] = 'Choose a provider';
}
if (!in_array($encryption, ['tls', 'ssl'], true)) {
    $errors['encryption'] = 'Choose an encryption';
}
$host = $text('host');
if (!preg_match('/^[A-Za-z0-9.-]{1,150}$/', $host)) {
    $errors['host'] = 'Enter a server name such as smtp.gmail.com';
}
$port = (int) ($input['port'] ?? 0);
if ($port < 1 || $port > 65535) {
    $errors['port'] = 'Enter a port such as 587';
}
foreach (['username', 'from_email'] as $key) {
    if ($text($key) !== '' && (mb_strlen($text($key)) > 150 || !filter_var($text($key), FILTER_VALIDATE_EMAIL))) {
        $errors[$key] = 'Enter a valid email address';
    }
}
if (mb_strlen($text('from_name')) > 100) {
    $errors['from_name'] = 'Use 100 characters or fewer';
}
$password = is_string($input['password'] ?? null) ? $input['password'] : '';
if ($provider === 'gmail') {
    $password = str_replace(' ', '', $password); // Google shows app passwords in groups of four.
}
if (strlen($password) > 200) {
    $errors['password'] = 'That password is too long';
}
if ($text('username') !== '' && $password === '' && (string) email_settings()['password_enc'] === '') {
    $errors['password'] = 'Enter the password for this Email ID';
}
if ($errors) {
    json_response(['ok' => false, 'error' => 'Please correct the highlighted fields', 'fields' => $errors], 422);
}

db()->prepare('UPDATE email_settings SET provider = ?, host = ?, port = ?, encryption = ?, username = ?, from_name = ?, from_email = ? WHERE id = 1')
    ->execute([$provider, $host, $port, $encryption, $text('username'), $text('from_name'), $text('from_email')]);
if ($password !== '') {
    db()->prepare('UPDATE email_settings SET password_enc = ? WHERE id = 1')->execute([mail_encrypt($password)]);
}
// Clearing the Email ID removes the saved password with it.
if ($text('username') === '') {
    db()->exec("UPDATE email_settings SET password_enc = NULL, last_error = '', last_error_at = NULL WHERE id = 1");
}
json_response(['ok' => true, 'settings' => public_settings()]);
