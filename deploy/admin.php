<?php
// Creates the first admin from ADMIN_PASSWORD, only while there is no admin yet.
require '/var/www/app/backend/config/database.php';

if (db()->query('SELECT COUNT(*) FROM admins')->fetchColumn() > 0) {
    exit;
}
if (strlen(env('ADMIN_PASSWORD')) < 8) {
    fwrite(STDERR, "No admin yet: set ADMIN_PASSWORD (8 or more characters) and redeploy.\n");
    exit;
}
db()->prepare("INSERT INTO admins (username, email, password_hash, role, status) VALUES ('admin', ?, ?, 'Super Admin', 'active')")
    ->execute([env('ADMIN_EMAIL', 'thefilingco@gmail.com'), password_hash(env('ADMIN_PASSWORD'), PASSWORD_DEFAULT)]);
echo "Admin created.\n";
