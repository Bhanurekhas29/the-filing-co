<?php
function brand_data(): array
{
    return db()->query('SELECT website_name, slogan, header_logo, footer_logo, favicon, credit_enabled, credit_name, credit_link FROM brand_settings WHERE id = 1')->fetch() ?: [];
}

function header_data(): array
{
    $settings = db()->query('SELECT tagline, button_text, button_page, button_visible FROM header_settings WHERE id = 1')->fetch() ?: [];
    $settings['button_visible'] = (bool) ($settings['button_visible'] ?? false);
    $menu = db()->query('SELECT page_key, label, is_visible FROM header_menu ORDER BY sort_order')->fetchAll();
    foreach ($menu as &$item) {
        $item['is_visible'] = (bool) $item['is_visible'];
    }
    return $settings + ['menu' => $menu];
}
