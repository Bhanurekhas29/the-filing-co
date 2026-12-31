<?php
function footer_data(): array
{
    $footer = db()->query('SELECT about, follow_label, links_heading, services_heading, contact_heading, phone, email, email_subject, email_body, address, copyright_text FROM footer_settings WHERE id = 1')->fetch() ?: [];
    $lists = [
        'quick_links' => 'SELECT page_key, label, is_visible FROM footer_quick_links ORDER BY sort_order',
        'services' => 'SELECT label, is_visible FROM footer_services ORDER BY sort_order',
        'social' => 'SELECT title, url FROM social_links ORDER BY sort_order',
    ];
    foreach ($lists as $key => $sql) {
        $footer[$key] = array_map(function ($row) {
            if (array_key_exists('is_visible', $row)) {
                $row['is_visible'] = (bool) $row['is_visible'];
            }
            return $row;
        }, db()->query($sql)->fetchAll());
    }
    return $footer;
}
