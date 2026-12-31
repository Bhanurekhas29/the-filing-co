<?php
// Site-wide settings. Secrets live in backend/.env, never in this file.

function env_values(): array
{
    static $values = null;
    if ($values === null) {
        $file = dirname(__DIR__) . '/.env';
        $values = is_file($file) ? parse_ini_file($file, false, INI_SCANNER_RAW) : [];
        $values = array_map(fn($v) => trim($v, "\"'"), $values ?: []);
    }
    return $values;
}

function env(string $key, string $default = ''): string
{
    // .env on a local computer; the host's environment variables when deployed.
    $hosted = getenv($key);
    return env_values()[$key] ?? ($hosted !== false ? $hosted : $default);
}

define('SITE_NAME', 'The Filing Co');

// Extra origins allowed to call the API directly (comma separated in .env: CORS_ORIGINS).
define('CORS_ORIGINS', array_map('trim', explode(',', env('CORS_ORIGINS', 'http://localhost:5173,http://127.0.0.1:5173'))));

date_default_timezone_set('Asia/Kolkata');
