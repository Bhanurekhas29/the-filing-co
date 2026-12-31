-- The design's own icon on the "Our Purpose" box of About Us.
UPDATE page_content SET content = JSON_SET(content, '$.overview.items[0].icon', 'purposemark') WHERE page_key = 'page_about';
