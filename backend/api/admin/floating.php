<?php
require_once __DIR__ . '/../../includes/bootstrap.php';
require_once __DIR__ . '/../../includes/auth.php';
require_once __DIR__ . '/../../includes/floating.php';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    require_permission('page_floating_icons', 'view');
    json_response(['ok' => true, 'floating' => floating_data()]);
}
require_method('POST');
require_permission('page_floating_icons', 'edit');
$input = json_input();

// Indian numbers only: 10 digits, with or without +91. Stored with +91.
$number = function (string $key, string $name, bool $required) use ($input): string {
    $value = preg_replace('/[\s-]/', '', is_string($input[$key] ?? null) ? $input[$key] : '');
    if ($value === '' && !$required) {
        return '';
    }
    if (!preg_match('/^(?:\+91)?([0-9]{10})$/', $value, $match)) {
        json_error("$name needs a 10-digit number (+91 is optional)", 422);
    }
    return '+91' . $match[1];
};

$whatsapp = !empty($input['whatsapp_visible']);
$call = !empty($input['call_visible']);
$message = is_string($input['whatsapp_message'] ?? null) ? trim($input['whatsapp_message']) : '';
if (mb_strlen($message) > 300) {
    json_error('The WhatsApp message must be 300 characters or fewer', 422);
}

$mail = !empty($input['email_visible']);
$address = is_string($input['email_address'] ?? null) ? trim($input['email_address']) : '';
if (($mail || $address !== '') && (mb_strlen($address) > 190 || !preg_match('/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/', $address))) {
    json_error('Enter a valid email address, like name@domain.com', 422);
}

db()->prepare('UPDATE floating_settings SET whatsapp_visible = ?, whatsapp_number = ?, whatsapp_message = ?, call_visible = ?, call_number = ?, email_visible = ?, email_address = ? WHERE id = 1')
    ->execute([(int) $whatsapp, $number('whatsapp_number', 'WhatsApp', $whatsapp), $message, (int) $call, $number('call_number', 'Call', $call), (int) $mail, $address]);

json_response(['ok' => true, 'floating' => floating_data()]);
