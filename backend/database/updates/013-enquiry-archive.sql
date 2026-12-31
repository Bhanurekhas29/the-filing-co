ALTER TABLE enquiries
    ADD COLUMN archived_at DATETIME NULL,
    ADD INDEX idx_enquiries_archive (archived_at, status);
