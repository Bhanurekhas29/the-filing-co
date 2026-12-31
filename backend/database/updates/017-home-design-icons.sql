-- Home highlight cards use the icons redrawn from the design.
UPDATE page_content SET content = JSON_SET(content,
  '$.highlights.items[0].icon', 'taxdoc', '$.highlights.items[1].icon', 'gstdoc',
  '$.highlights.items[2].icon', 'casebag', '$.highlights.items[3].icon', 'calccoins')
WHERE page_key = 'page_home';
