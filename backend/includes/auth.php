<?php
// Auth middleware: call one of the require_* functions at the top of any protected endpoint.
function current_admin(): ?array
{
    if (empty($_SESSION['admin_id'])) {
        return null;
    }
    $stmt = db()->prepare('SELECT id, username, full_name, email, role, status FROM admins WHERE id = ?');
    $stmt->execute([$_SESSION['admin_id']]);
    $admin = $stmt->fetch();
    // Checked on every request, so deactivating someone ends their session at once.
    if (!$admin || $admin['status'] !== 'active') {
        return null;
    }
    // A Super Admin may do everything; others only what is ticked for them on the Users page.
    $access = db()->prepare('SELECT page_key, can_view, can_edit FROM user_permissions WHERE user_id = ?');
    $access->execute([$admin['id']]);
    $pages = [];
    foreach ($access->fetchAll() as $row) {
        $pages[$row['page_key']] = ['view' => (bool) $row['can_view'], 'edit' => (bool) $row['can_edit']];
    }
    $admin['permissions'] = (object) $pages;
    return $admin;
}

function require_admin(): array
{
    return current_admin() ?? json_error('Please log in', 401);
}

function require_super_admin(): array
{
    $admin = require_admin();
    if ($admin['role'] !== 'Super Admin') {
        json_error('You do not have access to this page', 403);
    }
    return $admin;
}

// $action is view, add, edit or delete.
function require_permission(string $pageKey, string $action): array
{
    $admin = require_admin();
    $allowed = $admin['role'] === 'Super Admin'
        || ($pageKey === 'dashboard' && $action === 'view')
        || !empty(((array) $admin['permissions'])[$pageKey][$action]);
    if (!$allowed) {
        json_error('You do not have access to this page', 403);
    }
    return $admin;
}
