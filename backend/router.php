<?php
// Used only by PHP's built-in dev server, which ignores .htaccess.
// Serves the API and uploaded media; everything else (.env, database, config) is blocked.
$path = rawurldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH));

if (
    preg_match('#^/(api/[\w/-]+\.php|media/[\w./-]+\.(jpe?g|png|webp|gif))$#i', $path)
    && !str_contains($path, '..')
    && is_file(__DIR__ . $path)
) {
    return false;
}

http_response_code(404);
echo 'Not found';
