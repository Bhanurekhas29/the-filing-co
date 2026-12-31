<?php
// People who can log in (Super Admin only). Users are deactivated, never deleted.
require_once __DIR__ . '/../../includes/bootstrap.php';
require_once __DIR__ . '/../../includes/auth.php';
require_once __DIR__ . '/../../includes/password.php';
$me = require_super_admin();

// Same keys as the sidebar. Dashboard is open to everyone, so it is not stored.
const PAGE_KEYS = ['enquiries', 'page_home', 'page_about', 'page_services', 'page_pricing', 'page_contact',
    'page_header', 'page_footer', 'page_floating_icons', 'page_legal'];

// The ids in this query string are never trusted; every value goes through a prepared statement.
function taken(string $column, string $value, int $exceptId): bool
{
    $column = $column === 'email' ? 'email' : 'username';
    $query = db()->prepare("SELECT 1 FROM admins WHERE $column = ? AND id <> ?");
    $query->execute([$value, $exceptId]);
    return (bool) $query->fetchColumn();
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $get = fn(string $key) => is_string($_GET[$key] ?? null) ? trim($_GET[$key]) : '';
    if (in_array($get('check'), ['username', 'email'], true)) {
        json_response(['ok' => true, 'available' => !taken($get('check'), $get('value'), (int) $get('id'))]);
    }

    $where = [];
    $values = [];
    $search = mb_substr($get('search'), 0, 100);
    if ($search !== '') {
        $like = '%' . addcslashes($search, '%_\\') . '%';
        $where[] = '(full_name LIKE ? OR username LIKE ? OR email LIKE ? OR mobile LIKE ?)';
        array_push($values, $like, $like, $like, $like);
    }
    if (in_array($get('status'), ['active', 'inactive'], true)) {
        $where[] = 'status = ?';
        $values[] = $get('status');
    }
    $where = $where ? ' WHERE ' . implode(' AND ', $where) : '';

    $count = db()->prepare('SELECT COUNT(*) FROM admins' . $where);
    $count->execute($values);
    $total = (int) $count->fetchColumn();
    $perPage = 10;
    $page = max(1, min((int) $get('page'), (int) ceil($total / $perPage)));
    $list = db()->prepare('SELECT id, full_name, username, email, mobile, role, status FROM admins' . $where
        . ' ORDER BY id LIMIT ' . $perPage . ' OFFSET ' . ($page - 1) * $perPage);
    $list->execute($values);
    $access = db()->prepare('SELECT page_key, can_view, can_edit FROM user_permissions WHERE user_id = ?');
    $rows = [];
    foreach ($list->fetchAll() as $row) {
        $access->execute([$row['id']]);
        $pages = [];
        foreach ($access->fetchAll() as $p) {
            $pages[$p['page_key']] = ['view' => (bool) $p['can_view'], 'edit' => (bool) $p['can_edit']];
        }
        $row['id'] = (int) $row['id'];
        $row['email'] = (string) $row['email'];
        $row['permissions'] = (object) $pages;
        $rows[] = $row;
    }
    json_response(['ok' => true, 'rows' => $rows, 'total' => $total, 'page' => $page, 'perPage' => $perPage]);
}

require_method('POST');
$input = json_input();
$text = fn(string $key) => is_string($input[$key] ?? null) ? trim($input[$key]) : '';
$id = (int) ($input['id'] ?? 0);

$current = null;
if ($id) {
    $query = db()->prepare('SELECT id, role, status FROM admins WHERE id = ?');
    $query->execute([$id]);
    $current = $query->fetch() ?: json_error('That user was not found', 404);
}

// Stops anyone locking themselves, or everyone, out. Call inside a transaction.
function protect_access(?array $current, array $me, string $role, string $status): void
{
    if (!$current) {
        return;
    }
    if ((int) $current['id'] === (int) $me['id'] && $status !== 'active') {
        json_error('You cannot deactivate yourself', 422);
    }
    if ($current['role'] === 'Super Admin' && $current['status'] === 'active' && ($role !== 'Super Admin' || $status !== 'active')) {
        $others = db()->prepare("SELECT id FROM admins WHERE role = 'Super Admin' AND status = 'active' AND id <> ? FOR UPDATE");
        $others->execute([$current['id']]);
        if (!$others->fetch()) {
            json_error('This is the last active Super Admin, so their access cannot be removed', 422);
        }
    }
}

if (($input['action'] ?? '') === 'status') {
    $status = $text('status');
    if (!$current || !in_array($status, ['active', 'inactive'], true)) {
        json_error('Unknown action', 422);
    }
    db()->beginTransaction();
    protect_access($current, $me, $current['role'], $status);
    db()->prepare('UPDATE admins SET status = ? WHERE id = ?')->execute([$status, $id]);
    db()->commit();
    json_response(['ok' => true]);
}

$errors = [];
$name = $text('full_name');
if ($name === '' || mb_strlen($name) > 100) {
    $errors['full_name'] = 'Enter the full name (up to 100 characters)';
}
$username = $text('username');
if (!preg_match('/^[A-Za-z0-9._-]{3,50}$/', $username)) {
    $errors['username'] = 'Use 3 or more letters, numbers, dots, dashes or underscores, with no spaces';
} elseif (taken('username', $username, $id)) {
    $errors['username'] = 'This username is already used';
}
$email = $text('email');
if (strlen($email) > 190 || !filter_var($email, FILTER_VALIDATE_EMAIL) || !preg_match('/@[^@]+\.[A-Za-z]{2,}$/', $email)) {
    $errors['email'] = 'Enter an email like name@domain.com';
} elseif (taken('email', $email, $id)) {
    $errors['email'] = 'This email is already used';
}
$mobile = str_replace(' ', '', $text('mobile'));
if ($mobile !== '' && !preg_match('/^(\+91)?[0-9]{10}$/', $mobile)) {
    $errors['mobile'] = 'Enter a 10-digit mobile number (+91 is optional)';
}
// Not trimmed: a password is used exactly as typed.
$password = is_string($input['password'] ?? null) ? $input['password'] : '';
if ($password !== '' || !$id) {
    if (strlen($password) > 72) {
        $errors['password'] = 'Use 72 characters or fewer';
    } elseif ($problem = password_problem($password)) {
        $errors['password'] = $problem;
    }
    if ($password !== ($input['confirm'] ?? '')) {
        $errors['confirm'] = 'The passwords do not match';
    }
}
$status = $text('status');
if (!in_array($status, ['active', 'inactive'], true)) {
    $errors['status'] = 'Choose a status';
}
$role = $text('role');
if (!in_array($role, ['Super Admin', 'Custom'], true)) {
    $errors['role'] = 'Choose the access';
}
$pages = [];
if ($role === 'Custom') {
    foreach (PAGE_KEYS as $key) {
        $row = $input['permissions'][$key] ?? null;
        $edit = !empty($row['edit']);
        if ($edit || !empty($row['view'])) {
            $pages[$key] = (int) $edit; // Edit always includes View.
        }
    }
    if (!$pages) {
        $errors['permissions'] = 'Tick at least one page';
    }
}
if ($errors) {
    json_response(['ok' => false, 'error' => 'Please correct the highlighted fields', 'fields' => $errors], 422);
}

db()->beginTransaction();
protect_access($current, $me, $role, $status);
try {
    $values = [$name, $username, $email, $mobile, $role, $status];
    if ($id) {
        db()->prepare('UPDATE admins SET full_name = ?, username = ?, email = ?, mobile = ?, role = ?, status = ? WHERE id = ?')->execute([...$values, $id]);
        if ($password !== '') {
            db()->prepare('UPDATE admins SET password_hash = ? WHERE id = ?')->execute([password_hash($password, PASSWORD_DEFAULT), $id]);
        }
    } else {
        db()->prepare('INSERT INTO admins (full_name, username, email, mobile, role, status, password_hash) VALUES (?, ?, ?, ?, ?, ?, ?)')
            ->execute([...$values, password_hash($password, PASSWORD_DEFAULT)]);
        $id = (int) db()->lastInsertId();
    }
} catch (PDOException $e) {
    if ($e->getCode() === '23000') { // someone else saved the same name or email a moment ago
        json_error('That username or email is already used', 422);
    }
    throw $e;
}
db()->prepare('DELETE FROM user_permissions WHERE user_id = ?')->execute([$id]);
$insert = db()->prepare('INSERT INTO user_permissions (user_id, page_key, can_view, can_edit) VALUES (?, ?, 1, ?)');
foreach ($pages as $key => $edit) {
    $insert->execute([$id, $key, $edit]);
}
db()->commit();
json_response(['ok' => true]);
