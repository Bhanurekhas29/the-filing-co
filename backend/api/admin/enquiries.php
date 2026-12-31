<?php
// Enquiry list or one enquiry (GET), and mark read / unread / archive / restore (POST). Nothing is deleted.
require_once __DIR__ . '/../../includes/bootstrap.php';
require_once __DIR__ . '/../../includes/auth.php';
require_once __DIR__ . '/../../includes/enquiries.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    require_admin();
    $input = json_input();
    $action = $input['action'] ?? '';
    if (!in_array($action, ['read', 'unread', 'archive', 'restore'], true)) {
        json_error('Unknown action', 422);
    }
    require_permission('enquiries', 'edit');
    $id = (int) ($input['id'] ?? 0);
    $sql = [
        'read' => "UPDATE enquiries SET status = 'read', read_at = COALESCE(read_at, NOW()) WHERE id = ?",
        'unread' => "UPDATE enquiries SET status = 'unread', read_at = NULL WHERE id = ?",
        'archive' => 'UPDATE enquiries SET archived_at = NOW() WHERE id = ?',
        'restore' => 'UPDATE enquiries SET archived_at = NULL WHERE id = ?',
    ];
    db()->prepare($sql[$action])->execute([$id]);
    json_response(['ok' => true]);
}

require_method('GET');
require_permission('enquiries', 'view');

$columns = 'SELECT id, name, email, phone, service, subject, message, source, status, created_at, archived_at IS NOT NULL AS archived FROM enquiries';
$present = function (array $row): array {
    $row['received'] = enquiry_time($row['created_at']);
    $row['archived'] = (bool) $row['archived'];
    unset($row['created_at']);
    return $row;
};

// One enquiry, opened from the search box or the bell.
if (isset($_GET['id'])) {
    $one = db()->prepare($columns . ' WHERE id = ?');
    $one->execute([(int) $_GET['id']]);
    $row = $one->fetch() ?: json_error('That enquiry was not found', 404);
    json_response(['ok' => true, 'row' => $present($row)]);
}

$filters = enquiry_filters($_GET);
[$where, $values] = enquiry_where($filters);

$count = db()->prepare('SELECT COUNT(*) FROM enquiries' . $where);
$count->execute($values);
$total = (int) $count->fetchColumn();

$perPage = 10;
$page = max(1, min((int) ($_GET['page'] ?? 1), (int) ceil($total / $perPage)));
$list = db()->prepare($columns . $where . ' ORDER BY created_at DESC, id DESC LIMIT ' . $perPage . ' OFFSET ' . ($page - 1) * $perPage);
$list->execute($values);
$rows = array_map($present, $list->fetchAll());
$counts = db()->query('SELECT COALESCE(SUM(archived_at IS NULL), 0) AS inbox, COALESCE(SUM(archived_at IS NOT NULL), 0) AS archived FROM enquiries')->fetch();

json_response([
    'ok' => true,
    'rows' => $rows,
    'total' => $total,
    'page' => $page,
    'perPage' => $perPage,
    'counts' => array_map('intval', $counts),
    'all' => (int) $counts[$filters['view'] === 'archived' ? 'archived' : 'inbox'],
]);
