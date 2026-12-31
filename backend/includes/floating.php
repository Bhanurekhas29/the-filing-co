<?php
function floating_data(): array
{
    $row = db()->query('SELECT whatsapp_visible, whatsapp_number, whatsapp_message, call_visible, call_number, email_visible, email_address FROM floating_settings WHERE id = 1')->fetch();
    foreach (['whatsapp_visible', 'call_visible', 'email_visible'] as $key) {
        $row[$key] = (bool) $row[$key];
    }
    return $row;
}
