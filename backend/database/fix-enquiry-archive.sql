-- TiDB only: for databases set up while the column and its index were added in one statement.
ALTER TABLE enquiries ADD COLUMN IF NOT EXISTS archived_at DATETIME NULL;
ALTER TABLE enquiries ADD INDEX IF NOT EXISTS idx_enquiries_archive (archived_at, status);
