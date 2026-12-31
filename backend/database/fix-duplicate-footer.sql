-- Removes the starter rows (ids 1-6) only where the real ones (43 and up) are there too.
DELETE FROM footer_services WHERE id <= 6 AND (SELECT n FROM (SELECT COUNT(*) AS n FROM footer_services WHERE id >= 43) x) > 0;
DELETE FROM social_links WHERE id <= 6 AND (SELECT n FROM (SELECT COUNT(*) AS n FROM social_links WHERE id >= 43) x) > 0;
