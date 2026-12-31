-- New Home hero picture.
UPDATE page_content SET content = JSON_SET(content, '$.hero.image', 'media/home/home-hero-chennai.webp')
WHERE page_key = 'page_home';
