<?php
// The bell: unread new enquiries (GET), and mark all as read (POST).
require_once __DIR__ . '/../../includes/bootstrap.php';
require_once __DIR__ . '/../../includes/auth.php';
require_once __DIR__ . '/../../includes/enquiries.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    require_permission('enquiries', 'edit');
    if ((json_input()['action'] ?? '') !== 'read_all') {
        json_error('Unknown action', 422);
    }
    db()->exec("UPDATE enquiries SET status = 'read', read_at = NOW() WHERE status = 'unread' AND archived_at IS NULL");
    json_response(['ok' => true]);
}
require_method('GET');
require_permission('enquiries', 'view');

$unread = " FROM enquiries WHERE status = 'unread' AND archived_at IS NULL";
$items = array_map(fn($row) => [
    'id' => (int) $row['id'],
    'name' => $row['name'],
    'message' => mb_strimwidth($row['message'], 0, 80, '…'),
    'time' => enquiry_time($row['created_at']),
], db()->query('SELECT id, name, message, created_at' . $unread . ' ORDER BY id DESC LIMIT 6')->fetchAll());
json_response(['ok' => true, 'count' => (int) db()->query('SELECT COUNT(*)' . $unread)->fetchColumn(), 'items' => $items]);
