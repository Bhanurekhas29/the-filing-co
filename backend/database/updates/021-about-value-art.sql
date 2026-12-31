-- The design's artworks on the Core Values cards of About Us.
UPDATE page_content SET content = JSON_SET(content,
    '$.values.items[0].icon', 'artintegrity', '$.values.items[1].icon', 'arttransparency',
    '$.values.items[2].icon', 'artaccuracy', '$.values.items[3].icon', 'artcommitment')
WHERE page_key = 'page_about';
