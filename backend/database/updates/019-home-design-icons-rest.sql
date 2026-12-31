-- The rest of the Home icons redrawn from the design.
UPDATE page_content SET content = JSON_SET(content,
  '$.services.items[0].icon', 'taxdoc',
  '$.services.items[1].icon', 'gstdoc',
  '$.services.items[2].icon', 'calccoins',
  '$.services.items[3].icon', 'buildings',
  '$.services.items[4].icon', 'growth',
  '$.services.items[5].icon', 'shieldtick',
  '$.why.items[0].icon', 'team',
  '$.why.items[1].icon', 'geartick',
  '$.why.items[2].icon', 'shaketick',
  '$.why.items[3].icon', 'solidbars',
  '$.process.items[0].icon', 'formpen',
  '$.process.items[1].icon', 'advice',
  '$.process.items[2].icon', 'doctick',
  '$.process.items[3].icon', 'laptoptick')
WHERE page_key = 'page_home';
