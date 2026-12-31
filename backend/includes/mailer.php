<?php
// Email settings, password encryption and the new-enquiry alert. Nothing is ever sent to customers.
require_once __DIR__ . '/header_data.php';
require_once __DIR__ . '/footer_data.php';
require_once __DIR__ . '/enquiries.php';
require_once __DIR__ . '/../vendor/autoload.php';

use PHPMailer\PHPMailer\PHPMailer;

const MAIL_PRIMARY = '#073c5e';
const MAIL_ACCENT = '#7fb74c';

function email_settings(): array
{
    return db()->query('SELECT * FROM email_settings WHERE id = 1')->fetch() ?: [];
}

// The key lives in .env, never in the database.
function mail_key(): string
{
    $key = @hex2bin(env('MAIL_KEY'));
    if ($key === false || strlen($key) !== 32) {
        throw new RuntimeException('MAIL_KEY is missing from the .env file');
    }
    return $key;
}

function mail_encrypt(string $plain): string
{
    $iv = random_bytes(12);
    $cipher = openssl_encrypt($plain, 'aes-256-gcm', mail_key(), OPENSSL_RAW_DATA, $iv, $tag);
    return base64_encode($iv . $tag . $cipher);
}

function mail_decrypt(?string $stored): string
{
    $raw = base64_decode((string) $stored);
    if (strlen($raw) < 29) {
        return '';
    }
    return (string) openssl_decrypt(substr($raw, 28), 'aes-256-gcm', mail_key(), OPENSSL_RAW_DATA, substr($raw, 0, 12), substr($raw, 12, 16));
}

function mail_client(array $settings): PHPMailer
{
    $password = mail_decrypt($settings['password_enc']);
    if ($settings['username'] === '' || $password === '' || $settings['host'] === '') {
        throw new RuntimeException('Enter and save the SMTP host, Email ID and password first.');
    }
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = $settings['host'];
    $mail->Port = (int) $settings['port'];
    $mail->SMTPSecure = $settings['encryption'] === 'ssl' ? PHPMailer::ENCRYPTION_SMTPS : PHPMailer::ENCRYPTION_STARTTLS;
    $mail->SMTPAuth = true;
    $mail->Username = $settings['username'];
    $mail->Password = $password;
    // The visitor waits while this is sent, so give up quickly.
    $mail->Timeout = 10;
    $mail->CharSet = PHPMailer::CHARSET_UTF8;
    $mail->setFrom($settings['from_email'] ?: $settings['username'], $settings['from_name'] ?: (brand_data()['website_name'] ?? ''));
    return $mail;
}

// Turns $mail into the alert for one enquiry.
function compose_enquiry_alert(PHPMailer $mail, array $enquiry): void
{
    $brand = brand_data();
    $site = $brand['website_name'] ?? 'Website';
    $esc = fn(string $v) => htmlspecialchars($v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $font = "font-family:Inter,'Segoe UI',Arial,sans-serif;";

    $fields = array_filter([
        'Name' => $enquiry['name'],
        'Email' => $enquiry['email'],
        'Phone' => $enquiry['phone'],
        'Service' => $enquiry['service'],
        'Subject' => $enquiry['subject'],
        'Received' => enquiry_time($enquiry['created_at']),
        'Came from' => $enquiry['source'],
    ], fn($v) => $v !== '');

    // An absolute logo address once the site is online; until then the picture travels with the email.
    $logo = '';
    $path = $brand['header_logo'] ?? '';
    if ($path && is_file(__DIR__ . '/../' . $path)) {
        $base = rtrim(env('SITE_URL'), '/');
        if ($base !== '') {
            $logo = "$base/$path";
        } else {
            $mail->addEmbeddedImage(__DIR__ . '/../' . $path, 'logo');
            $logo = 'cid:logo';
        }
    }

    $rows = '';
    foreach ($fields as $label => $value) {
        $rows .= '<tr><td style="padding:9px 12px 9px 0;width:110px;vertical-align:top;font-weight:bold;color:' . MAIL_PRIMARY . ';border-bottom:1px solid #e3e8ee">' . $label
            . '</td><td style="padding:9px 0;vertical-align:top;border-bottom:1px solid #e3e8ee;word-break:break-word">' . $esc($value) . '</td></tr>';
    }
    $image = $logo ? '<td style="padding-right:14px;width:56px"><img src="' . $esc($logo) . '" alt="" width="56" style="display:block;background:#ffffff;border-radius:8px;padding:4px"></td>' : '';

    $mail->isHTML(true);
    $mail->Subject = "New enquiry from {$enquiry['name']}";
    $mail->Body = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>'
        . '<body style="margin:0;padding:0;background:#f3f6f9">'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f6f9"><tr><td align="center" style="padding:20px 10px">'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;' . $font . 'font-size:15px;line-height:1.5;color:#41474d">'
        . '<tr><td style="padding:18px 24px;background:' . MAIL_PRIMARY . '"><table role="presentation" cellpadding="0" cellspacing="0"><tr>' . $image
        . '<td style="color:#ffffff;font-size:19px;font-weight:bold;text-transform:uppercase">' . $esc($site) . '</td></tr></table></td></tr>'
        . '<tr><td style="height:4px;background:' . MAIL_ACCENT . ';font-size:0;line-height:0">&nbsp;</td></tr>'
        . '<tr><td style="padding:24px"><h1 style="margin:0 0 14px;font-size:20px;color:' . MAIL_PRIMARY . '">New enquiry received</h1>'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0">' . $rows . '</table>'
        . '<p style="margin:20px 0 8px;font-weight:bold;color:' . MAIL_PRIMARY . '">Message</p>'
        . '<div style="padding:14px 16px;background:#f3f6f9;border-left:4px solid ' . MAIL_ACCENT . ';word-break:break-word">' . nl2br($esc($enquiry['message'])) . '</div></td></tr>'
        . '<tr><td style="padding:14px 24px;font-size:12px;color:#6b737b;border-top:1px solid #e3e8ee">Sent by the website of ' . $esc($site) . '. Reply to this email to answer the customer.</td></tr>'
        . '</table></td></tr></table></body></html>';

    $plain = "New enquiry received\n\n";
    foreach ($fields as $label => $value) {
        $plain .= "$label: $value\n";
    }
    $mail->AltBody = $plain . "\nMessage:\n{$enquiry['message']}\n\nSent by the website of $site.";
}

// Called after the enquiry is saved. A failure is recorded, never shown to the visitor.
function send_enquiry_alert(int $id): void
{
    try {
        $settings = email_settings();
        // Nothing is sent until a sending account has been saved.
        if (($settings['username'] ?? '') === '' || (string) $settings['password_enc'] === '') {
            return;
        }
        $query = db()->prepare('SELECT * FROM enquiries WHERE id = ?');
        $query->execute([$id]);
        $enquiry = $query->fetch();

        $mail = mail_client($settings);
        $mail->addAddress($settings['from_email'] ?: $settings['username']);
        $mail->addReplyTo($enquiry['email'], $enquiry['name']);
        compose_enquiry_alert($mail, $enquiry);
        $mail->send();
        db()->exec("UPDATE email_settings SET last_error = '', last_error_at = NULL WHERE id = 1");
    } catch (Throwable $e) {
        error_log("Enquiry $id alert not sent: " . $e->getMessage());
        db()->prepare('UPDATE email_settings SET last_error = ?, last_error_at = NOW() WHERE id = 1')->execute([mb_substr($e->getMessage(), 0, 500)]);
    }
}
