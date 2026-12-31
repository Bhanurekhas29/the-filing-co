<?php
// The filters shared by the enquiry list and the Excel export.
function enquiry_filters(array $query): array
{
    $get = fn(string $key) => is_string($query[$key] ?? null) ? trim($query[$key]) : '';
    $filters = ['search' => mb_substr($get('search'), 0, 100), 'status' => '', 'from' => '', 'to' => '', 'view' => $get('view') === 'archived' ? 'archived' : ''];
    if (in_array($get('status'), ['unread', 'read'], true)) {
        $filters['status'] = $get('status');
    }
    foreach (['from', 'to'] as $key) {
        $date = DateTime::createFromFormat('!Y-m-d', $get($key));
        if ($date && $date->format('Y-m-d') === $get($key)) {
            $filters[$key] = $get($key);
        }
    }
    return $filters;
}

// [WHERE clause, values] for those filters.
function enquiry_where(array $filters): array
{
    // Archived enquiries are kept, and listed only on their own tab.
    // 'all' is used by the Excel export, which carries both lists.
    $where = match ($filters['view']) { 'all' => [], 'archived' => ['archived_at IS NOT NULL'], default => ['archived_at IS NULL'] };
    $values = [];
    if ($filters['search'] !== '') {
        $like = '%' . addcslashes($filters['search'], '%_\\') . '%';
        $where[] = '(name LIKE ? OR email LIKE ? OR phone LIKE ? OR subject LIKE ?)';
        array_push($values, $like, $like, $like, $like);
    }
    if ($filters['status'] !== '') {
        $where[] = 'status = ?';
        $values[] = $filters['status'];
    }
    if ($filters['from'] !== '') {
        $where[] = 'created_at >= ?';
        $values[] = $filters['from'] . ' 00:00:00';
    }
    if ($filters['to'] !== '') {
        $where[] = 'created_at <= ?';
        $values[] = $filters['to'] . ' 23:59:59';
    }
    return [$where ? ' WHERE ' . implode(' AND ', $where) : '', $values];
}

// DD/MM/YYYY, 12-hour. Both PHP and the database run on Asia/Kolkata.
function enquiry_time(string $value): string
{
    return date('d/m/Y, h:i A', strtotime($value));
}
