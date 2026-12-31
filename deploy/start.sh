#!/bin/bash
# First start on an empty database: create the tables, load the site content, add the admin.
set -euo pipefail
cd /var/www/app/backend

export MYSQL_PWD="$DB_PASS"
db() { mysql -h "$DB_HOST" -P "${DB_PORT:-4000}" -u "$DB_USER" --ssl --ssl-ca=/etc/ssl/certs/ca-certificates.crt --default-character-set=utf8mb4 "$DB_NAME" "$@"; }

mysql -h "$DB_HOST" -P "${DB_PORT:-4000}" -u "$DB_USER" --ssl --ssl-ca=/etc/ssl/certs/ca-certificates.crt -e "CREATE DATABASE IF NOT EXISTS \`$DB_NAME\` CHARACTER SET utf8mb4"

if [ -z "$(db -N -e "SHOW TABLES LIKE 'site_ready'")" ]; then
    echo "Setting up the database..."
    # --force: a second run after an interrupted one must not stop at columns that already exist.
    db --force < database/schema.sql
    db < database/content.sql
    db -e "CREATE TABLE site_ready (done TINYINT)"
fi
# Databases set up before this fix hold the starter rows as well as the real ones.
db < database/fix-duplicate-footer.sql
db < database/fix-enquiry-archive.sql
# SEO wording, new page sections and design icons. Runs once, so later edits in the admin are kept.
if [ -z "$(db -N -e "SHOW TABLES LIKE 'content_seo_2026'")" ]; then
    cat database/updates/02*.sql database/updates/03[0-2]*.sql | db
    db -e "CREATE TABLE content_seo_2026 (done TINYINT)"
    echo "Page content updated."
fi

# Report any column the code expects and the database lacks.
missing=$(comm -23 <(tr -d '\r' < database/columns.txt | LC_ALL=C sort) <(db -N -e "SELECT CONCAT(table_name,'.',column_name) FROM information_schema.columns WHERE table_schema=DATABASE()" | LC_ALL=C sort))
echo "Schema check: ${missing:-all columns present}"
unset MYSQL_PWD

php /var/www/app/deploy/admin.php
exec apache2-foreground
