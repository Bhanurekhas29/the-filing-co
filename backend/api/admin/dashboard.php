<?php
// Dashboard figures. People without access to Enquiries get none of them.
require_once __DIR__ . '/../../includes/bootstrap.php';
require_once __DIR__ . '/../../includes/auth.php';
require_once __DIR__ . '/../../includes/enquiries.php';
require_method('GET');
$admin = require_admin();

if ($admin['role'] !== 'Super Admin' && empty(((array) $admin['permissions'])['enquiries']['view'])) {
    json_response(['ok' => true, 'enquiries' => null]);
}

// New and the recent list are Inbox only; the other figures include archived enquiries.
$count = fn(string $where) => (int) db()->query("SELECT COUNT(*) FROM enquiries WHERE $where")->fetchColumn();
$cards = [
    'new' => $count("status = 'unread' AND archived_at IS NULL"),
    'today' => $count('created_at >= CURDATE()'),
    'month' => $count("created_at >= DATE_FORMAT(CURDATE(), '%Y-%m-01')"),
    'total' => $count('1'),
];

$byMonth = db()->query("SELECT DATE_FORMAT(created_at, '%Y-%m') AS month, COUNT(*) AS total FROM enquiries
    WHERE created_at >= DATE_SUB(DATE_FORMAT(CURDATE(), '%Y-%m-01'), INTERVAL 5 MONTH) GROUP BY month")->fetchAll(PDO::FETCH_KEY_PAIR);
$months = [];
for ($back = 5; $back >= 0; $back--) {
    $time = strtotime(date('Y-m-01') . " -$back months");
    $months[] = ['label' => date('M', $time), 'total' => (int) ($byMonth[date('Y-m', $time)] ?? 0)];
}

$services = db()->query("SELECT service AS name, COUNT(*) AS total FROM enquiries WHERE service <> '' GROUP BY service ORDER BY total DESC, service LIMIT 5")->fetchAll();
$recent = array_map(fn($row) => [
    'id' => (int) $row['id'],
    'name' => $row['name'],
    'service' => $row['service'],
    'unread' => $row['status'] === 'unread',
    'received' => enquiry_time($row['created_at']),
], db()->query('SELECT id, name, service, status, created_at FROM enquiries WHERE archived_at IS NULL ORDER BY created_at DESC, id DESC LIMIT 5')->fetchAll());

json_response(['ok' => true, 'enquiries' => compact('cards', 'months', 'services', 'recent')]);
