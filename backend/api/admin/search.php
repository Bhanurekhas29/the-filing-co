<?php
// The top bar search. Each module adds its own group here.
require_once __DIR__ . '/../../includes/bootstrap.php';
require_once __DIR__ . '/../../includes/auth.php';
require_once __DIR__ . '/../../includes/enquiries.php';
require_method('GET');
require_permission('enquiries', 'view');

$text = is_string($_GET['q'] ?? null) ? mb_substr(trim($_GET['q']), 0, 100) : '';
$items = [];
if (mb_strlen($text) >= 2) {
    $like = '%' . addcslashes($text, '%_\\') . '%';
    $query = db()->prepare('SELECT id, name, email, subject, created_at, archived_at FROM enquiries
        WHERE name LIKE ? OR email LIKE ? OR phone LIKE ? OR subject LIKE ? ORDER BY created_at DESC, id DESC LIMIT 6');
    $query->execute([$like, $like, $like, $like]);
    foreach ($query->fetchAll() as $row) {
        $items[] = [
            'id' => (int) $row['id'],
            'title' => $row['name'],
            'detail' => ($row['subject'] ?: $row['email']) . ' · ' . enquiry_time($row['created_at']) . ($row['archived_at'] ? ' · Archived' : ''),
            'to' => '/admin/enquiries?open=' . (int) $row['id'],
        ];
    }
}
json_response(['ok' => true, 'groups' => $items ? [['label' => 'Enquiries', 'items' => $items]] : []]);
