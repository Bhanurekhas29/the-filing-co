# The Filing Co

React (Vite) frontend, core PHP backend, MySQL database.

## Folders

- `frontend/` React app. Public site in `src/`, admin panel in `src/admin/`.
- `backend/` PHP API (`api/`), config, uploads (`media/`) and SQL scripts (`database/`).

Brand colours and fonts are in `frontend/src/styles/theme.css`; name and logo in `frontend/src/config/brand.js`.

## Setup

Needs PHP 8.1+ (with `pdo_mysql`), MySQL 8 and Node 20+.

1. In MySQL Workbench, create the database `thefilingco_db` (utf8mb4), then run `backend/database/schema.sql` and `backend/database/seed.sql` on it.
2. Copy `backend/.env.example` to `backend/.env` and fill in the database user and password.
3. Install the frontend packages: `npm install --prefix frontend`

## Run (two terminals, from the project folder)

    php -S 127.0.0.1:8000 -t backend backend/router.php
    npm run dev --prefix frontend

- Website: http://localhost:5173
- Admin: http://localhost:5173/admin/login

The admin username and password are the ones given in the project brief (`seed.sql` holds only the hash). Change the password before going live.

## Open on a phone

Phone and computer on the same Wi-Fi: add `-- --host` to the frontend command and open the "Network" address it prints.

Note: `backend/database/seed.sql` (the first admin account) is kept out of this repository. Copy it across separately when setting up.

## Hosting (Render + TiDB)

Render builds the `Dockerfile`. Set these environment variables on the service: `DB_HOST`, `DB_PORT` (4000), `DB_NAME`, `DB_USER`, `DB_PASS`, `DB_SSL` (true), `MAIL_KEY`, `ADMIN_PASSWORD` (used once, to create the first admin). The first start fills an empty database from `schema.sql` and `content.sql`.
