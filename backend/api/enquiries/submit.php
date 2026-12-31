<?php
// Public: saves one enquiry from the website contact form. Nothing is ever sent to the customer.
require_once __DIR__ . '/../../includes/bootstrap.php';
require_once __DIR__ . '/../../includes/page_schema.php';
require_once __DIR__ . '/../../includes/mailer.php';
require_method('POST');
$input = json_input();

$text = fn(string $key) => is_string($input[$key] ?? null) ? trim(str_replace("\r", '', $input[$key])) : '';

// Honeypot: people never see this field, so anything in it is a bot. Answer as if it worked.
if ($text('website') !== '') {
    json_response(['ok' => true]);
}

$form = page_content('page_contact')['form'] ?? [];
if (empty($form['show'])) {
    json_error('The enquiry form is not available right now.', 404);
}

$values = [];
foreach (['name' => 100, 'email' => 150, 'phone' => 20, 'service' => 100, 'subject' => 150, 'message' => 2000] as $key => $max) {
    $values[$key] = $text($key);
    if (mb_strlen($values[$key]) > $max) {
        json_error("The $key is too long", 422);
    }
}
if ($values['name'] === '' || $values['message'] === '') {
    json_error('Please enter your name and message', 422);
}
// name@domain.com: the part after the last dot must be letters.
if (!filter_var($values['email'], FILTER_VALIDATE_EMAIL) || !preg_match('/@[^@]+\.[A-Za-z]{2,}$/', $values['email'])) {
    json_error('Please enter a valid email address', 422);
}
if (!preg_match('/^(\+91)?[0-9]{10}$/', str_replace(' ', '', $values['phone']))) {
    json_error('Please enter a 10-digit mobile number', 422);
}
$options = array_values(array_filter(array_map('trim', explode("\n", $form['options'] ?? ''))));
if ($values['service'] !== '' && !in_array($values['service'], $options, true)) {
    json_error('Please choose a service from the list', 422);
}

// Where the visitor came from. Only for the admin's information.
$source = mb_substr($text('source'), 0, 150);

// Spam limit: 5 enquiries from one address in 10 minutes. Only a hash of the address is kept.
$ip = hash('sha256', $_SERVER['REMOTE_ADDR'] ?? '');
$recent = db()->prepare('SELECT COUNT(*) FROM enquiries WHERE ip_hash = ? AND created_at > NOW() - INTERVAL 10 MINUTE');
$recent->execute([$ip]);
if ($recent->fetchColumn() >= 5) {
    json_error('Too many enquiries just now. Please try again in a few minutes.', 429);
}

db()->prepare('INSERT INTO enquiries (name, email, phone, service, subject, message, source, ip_hash) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
    ->execute([...array_values($values), $source, $ip]);
// Saved first, then emailed: a mail problem never loses an enquiry.
send_enquiry_alert((int) db()->lastInsertId());

json_response(['ok' => true]);
