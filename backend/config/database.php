<?php
require_once __DIR__ . '/config.php';

function db(): PDO
{
    static $pdo = null;
    if ($pdo === null) {
        $dsn = sprintf(
            'mysql:host=%s;port=%s;dbname=%s;charset=utf8mb4',
            env('DB_HOST', '127.0.0.1'),
            env('DB_PORT', '3306'),
            env('DB_NAME')
        );
        // Hosted databases (TiDB) accept encrypted connections only.
        $tls = env('DB_SSL') === 'true' ? [PDO::MYSQL_ATTR_SSL_CA => '/etc/ssl/certs/ca-certificates.crt'] : [];
        $pdo = new PDO($dsn, env('DB_USER'), env('DB_PASS'), $tls + [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]);
        // Keep the database on the same time zone as PHP (IST).
        $pdo->exec("SET time_zone = '+05:30'");
    }
    return $pdo;
}
