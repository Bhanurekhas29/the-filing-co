-- Which page and button the visitor came from.
ALTER TABLE enquiries ADD COLUMN source VARCHAR(150) NOT NULL DEFAULT '' AFTER message;
