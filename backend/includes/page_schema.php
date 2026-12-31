<?php
// Editable fields of each page. The admin form is drawn from this, and saving is checked against it.
// Field: [type, label, max length]. Types: text, area, image, page, icon, rating, check (yes/no),
// rows (lines of icon + text; max is the number of lines), url (https link),
// embed (Google Maps "Embed a map" code; only its address is kept).
const PAGE_ICONS = ['tax', 'gst', 'briefcase', 'calculator', 'building', 'chart', 'shield', 'users', 'settings', 'handshake', 'edit', 'message', 'laptop', 'target', 'eye', 'files', 'flag', 'book', 'card', 'bank', 'pie', 'folder', 'calendar', 'clipboard', 'trend', 'user', 'gem', 'headset', 'zap', 'receipt', 'taxdoc', 'gstdoc', 'casebag', 'calccoins', 'buildings', 'growth', 'shieldtick', 'team', 'geartick', 'shaketick', 'solidbars', 'formpen', 'advice', 'doctick', 'laptoptick'];

function page_schema(string $page): ?array
{
    $head = ['eyebrow' => ['text', 'Small heading', 80], 'heading' => ['area', 'Heading', 200]];
    $intro = $head + ['text' => ['area', 'Introduction', 600]];
    $card = ['icon' => ['icon', 'Icon'], 'title' => ['text', 'Title', 60], 'text' => ['area', 'Description', 200]];
    $button = fn(string $key, string $name) => ["{$key}_label" => ['text', "$name text", 40], "{$key}_page" => ['page', "$name opens"]];
    $list = fn(string $name, int $max, array $fields) => ['name' => $name, 'max' => $max, 'fields' => $fields];

    $faq = ['label' => 'FAQs', 'fields' => $head, 'list' => $list('Question', 20, ['question' => ['text', 'Question', 200], 'answer' => ['area', 'Answer', 1000]])];

    $pages = [
        'page_home' => [
            'hero' => ['label' => 'Hero Section', 'fixed' => true, 'fields' => $intro + $button('primary', 'First button') + $button('secondary', 'Second button') + ['side_note' => ['area', 'Note on the image', 80], 'image' => ['image', 'Background image']]],
            'highlights' => ['label' => 'Highlight cards', 'inside' => 'hero', 'fields' => [], 'list' => $list('Card', 4, $card)],
            'about' => ['label' => 'About', 'fields' => $intro + $button('button', 'Button') + ['image' => ['image', 'Image']]],
            'services' => ['label' => 'Services', 'fields' => $intro + ['link_label' => ['text', 'Card link text', 40]] + $button('button', 'Button'), 'list' => $list('Service', 12, $card)],
            'why' => ['label' => 'Why Choose Us', 'fields' => $intro + ['image' => ['image', 'Centre image']], 'list' => $list('Reason', 4, $card)],
            'process' => ['label' => 'How We Work', 'fields' => $intro, 'list' => $list('Step', 4, $card)],
            'serve' => ['label' => 'Who We Serve', 'fields' => $head + ['center' => ['area', 'Centre circle text', 40]], 'list' => $list('Group', 4, ['title' => ['text', 'Title', 60], 'text' => ['area', 'Description', 200], 'image' => ['image', 'Image'], 'page' => ['page', 'Arrow opens']])],
            'stories' => ['label' => 'Client Stories', 'fields' => $head, 'list' => $list('Story', 12, ['name' => ['text', 'Name', 60], 'company' => ['text', 'Company', 80], 'quote' => ['area', 'Review', 300], 'rating' => ['rating', 'Stars']])],
            'cta' => ['label' => 'Call to Action', 'fields' => $intro + $button('primary', 'Button') + $button('secondary', 'Link') + ['image' => ['image', 'Background image']]],
            'faq' => $faq,
        ],
        'page_about' => [
            'hero' => ['label' => 'Hero Section', 'fixed' => true, 'fields' => $intro + $button('button', 'Button') + ['image' => ['image', 'Background image']]],
            'overview' => ['label' => 'Company Overview', 'fields' => $intro + ['image' => ['image', 'Round image']], 'list' => $list('Card', 3, $card)],
            'story' => ['label' => 'Our Story', 'fields' => $intro, 'list' => $list('Step', 4, ['title' => ['text', 'Title', 60], 'text' => ['area', 'Description', 300]])],
            'purpose' => ['label' => 'Our Purpose', 'fields' => $intro + ['mission_label' => ['text', 'Left box title', 30], 'vision_label' => ['text', 'Right box title', 30], 'mission_text' => ['area', 'Left box text', 300], 'vision_text' => ['area', 'Right box text', 300]]],
            'values' => ['label' => 'Core Values', 'fields' => $intro, 'list' => $list('Value', 4, $card)],
            'cta' => ['label' => 'Call to Action', 'fields' => $intro + $button('primary', 'First button') + $button('secondary', 'Second button') + ['image' => ['image', 'Background image']]],
            'faq' => $faq,
        ],
        'page_services' => ['hero' => ['label' => 'Hero Section', 'fixed' => true, 'fields' => ['heading' => ['area', 'Heading', 200], 'text' => ['area', 'Introduction', 600]] + $button('button', 'Button') + ['image' => ['image', 'Background image']]]]
            + array_map(fn($label) => ['label' => $label, 'fixed' => true, 'fields' => $intro + $button('button', 'Button') + ['image' => ['image', 'Image']], 'list' => $list('Card', 4, $card + ['page' => ['page', 'Arrow opens']])], [
                'taxation' => 'Taxation', 'gst' => 'GST Registration & Filing', 'accounting' => 'Accounting & Bookkeeping',
                'registration' => 'Business Registration', 'financial' => 'Financial Services', 'compliance' => 'Tax & Statutory Compliance',
            ])
            + ['faq' => $faq],
        'page_pricing' => [
            'hero' => ['label' => 'Hero Section', 'fixed' => true, 'fields' => $intro + ['image' => ['image', 'Background image']]],
            'packages' => ['label' => 'Packages', 'fixed' => true, 'fields' => ['heading' => ['area', 'Heading', 200], 'includes_label' => ['text', 'List side label', 30], 'badge_label' => ['text', 'Recommended badge text', 30]],
                'list' => $list('Package', 3, ['name' => ['text', 'Name', 40], 'icon' => ['icon', 'Icon'], 'price' => ['text', 'Price', 30], 'recommended' => ['check', 'Mark as recommended'], 'text' => ['area', 'Description', 200], 'features' => ['rows', 'Included items', 12]] + $button('button', 'Button'))],
            'specific' => ['label' => 'Specific Services', 'fixed' => true, 'fields' => ['heading' => ['area', 'Heading', 200]],
                'list' => $list('Service', 6, ['icon' => ['icon', 'Icon'], 'title' => ['text', 'Title', 60]] + $button('button', 'Button'))],
            'cta' => ['label' => 'Need a Custom Solution?', 'fixed' => true, 'fields' => $intro + $button('primary', 'First button') + $button('secondary', 'Second button') + ['image' => ['image', 'Background image']]],
            'faq' => $faq,
        ],
        'page_contact' => [
            'hero' => ['label' => 'Hero Section', 'fixed' => true, 'fields' => $intro + ['image' => ['image', 'Background image']]],
            'details' => ['label' => 'Contact Details', 'fixed' => true, 'fields' => ['heading' => ['area', 'Heading', 200], 'phone_label' => ['text', 'Phone title', 30], 'email_label' => ['text', 'Email title', 30], 'address_label' => ['text', 'Address title', 30], 'hours_label' => ['text', 'Hours title', 30], 'hours' => ['area', 'Business hours', 200]]],
            'form' => ['label' => 'Enquiry Form', 'fixed' => true, 'fields' => ['title' => ['text', 'Form title', 60], 'name_label' => ['text', 'Name field', 40], 'email_label' => ['text', 'Email field', 40], 'phone_label' => ['text', 'Phone field', 40], 'service_label' => ['text', 'Service field', 40], 'subject_label' => ['text', 'Subject field', 40], 'message_label' => ['text', 'Message field', 40], 'options' => ['area', 'Service options (one per line)', 600], 'button_label' => ['text', 'Button text', 40], 'success_message' => ['area', 'Thank-you message', 200]]],
            'map' => ['label' => 'Find Our Office', 'fixed' => true, 'fields' => ['heading' => ['area', 'Heading', 200], 'card_title' => ['text', 'Card title', 60], 'card_text' => ['text', 'Card text', 100], 'link_label' => ['text', 'Map link text', 40], 'map_embed' => ['embed', 'Google map embed code (Share, then Embed a map)', 1500], 'map_query' => ['text', 'Map location (empty = footer address)', 250], 'map_link' => ['url', 'Google Maps link (optional)', 500]]],
            'faq' => $faq,
        ],
    ];
    return $pages[$page] ?? null;
}

function page_content(string $page): array
{
    $query = db()->prepare('SELECT content FROM page_content WHERE page_key = ?');
    $query->execute([$page]);
    return json_decode($query->fetchColumn() ?: '{}', true) ?: [];
}
