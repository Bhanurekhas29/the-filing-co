<?php
// Stub: validates the request only. Reset emails come with the email settings part.
require_once __DIR__ . '/../../includes/bootstrap.php';
require_method('POST');

$email = trim((string) (json_input()['email'] ?? ''));
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    json_error('Enter a valid email address', 422);
}

// The same answer for every address, so it cannot be used to discover accounts.
json_response([
    'ok' => true,
    'message' => 'Password reset emails are not switched on yet. Please contact your website administrator.',
]);
