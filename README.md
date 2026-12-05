# MobileRepair

Full-stack mobile repair shop management application built with a **Laravel 10** REST API (`backend/`) and a **React + Vite** single-page application (`frontend/`).

## Live Deployment

- **Frontend (Web App)**: https://frontend-production-4f7fb1b4.up.railway.app
- **Backend (Laravel API)**: https://backend-production-9c639796.up.railway.app
- **API Healthcheck**: https://backend-production-9c639796.up.railway.app/api/health

## Features

- **Authentication & Role-Based Access**: Token authentication via Laravel Sanctum supporting `admin`, `employe`, and `client` roles, password change, and profile picture uploads.
- **Device & Repair Tracking**: Create, view, update, and delete repaired devices with client assignment, status (`in_progress`, `fixable`, `unfixable`), warranty/payment flags, drop-off/delivery dates, cost, and device photos.
- **Product Catalog**: Manage repair accessories/products with images, pricing, stock, and categories.
- **Repair Tickets & Exports**: Submit repair tickets with automatic PDF generation (`barryvdh/laravel-dompdf`) and Excel export (`maatwebsite/excel`).
- **Customer Reviews**: Authenticated users can post, edit, and delete reviews with star ratings.
- **Email Notifications**: Automatic welcome email with generated password when registering a user (`UserRegistered`).

## Tech Stack

- **Backend (`backend/`)**: PHP `^8.1`, Laravel `^10.10`, Laravel Sanctum `^3.3`, Spatie Laravel Permission `^6.21`, Barryvdh DomPDF `^3.1`, Maatwebsite Excel `^3.1`, MySQL
- **Frontend (`frontend/`)**: React `^19.1.0`, Vite `^7.0.4`, React Router `^7.7.1`, Axios `^1.11.0`, React Toastify, Moment.js

## Project Structure

```text
MobileRepair/
├── backend/                  # Laravel 10 API, migrations, seeders, Dockerfile & railway.toml
│   ├── app/
│   ├── config/
│   ├── database/
│   ├── docker/entrypoint.sh
│   ├── routes/api.php
│   ├── Dockerfile
│   └── railway.toml
└── frontend/                 # React + Vite SPA, Dockerfile & railway.toml
    ├── public/
    ├── src/config/api.js     # Reads VITE_API_URL (defaults to http://localhost:8000)
    ├── src/components/
    ├── Dockerfile
    ├── nginx.conf.template
    └── railway.toml
```

## Prerequisites

- **PHP** >= 8.1 (with `pdo_mysql`, `mbstring`, `xml`, `gd`, `zip`, `fileinfo` extensions)
- **Composer**
- **MySQL** (or MariaDB)
- **Node.js** >= 18 and **npm**

---

## Local Development Setup

### 1. Clone the repository

```bash
git clone https://github.com/mohamedbelkhouja/MobileRepair.git
cd MobileRepair
```

### 2. Backend Setup (`backend/`)

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```

Edit `backend/.env` with your MySQL and mail settings:

```env
APP_NAME=MobileRepair
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000
CORS_ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
SANCTUM_STATEFUL_DOMAINS=localhost:5173

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=mobilerepair
DB_USERNAME=root
DB_PASSWORD=your_db_password

# For local testing without an SMTP server, you can log emails instead:
MAIL_MAILER=log
```

Create the MySQL database (`mobilerepair`), then run migrations, seed the database, and create the public storage symlink:

```bash
php artisan migrate
php artisan db:seed
php artisan storage:link
```

> **Default Admin Credentials** (seeded by `AdminUserSeeder` via `DatabaseSeeder`):
> - **Email**: `admin@mobileexpress.com`
> - **Password**: `admin123`
>
> Change this password immediately in production.

Start the Laravel API server:

```bash
php artisan serve
```

The backend runs at `http://localhost:8000`.

### 3. Frontend Setup (`frontend/`)

Open a new terminal in `frontend/`:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

`frontend/.env` uses:

```env
VITE_API_URL=http://localhost:8000
```

The frontend runs at `http://localhost:5173`.

---

## API Overview

Defined in `backend/routes/api.php`:

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | Healthcheck (`{ "status": "ok" }`) |
| `GET` | `/api/test-cors` | Public | CORS health check |
| `POST` | `/api/login` | Public | Authenticate and receive Sanctum token |
| `POST` | `/api/register` | Public | Register a user (sends generated password via email) |
| `GET` | `/api/clients` | Public | List users with `client` role |
| `GET` | `/api/products`, `/api/products/{id}` | Public | List / view products |
| `POST/PUT/DELETE` | `/api/products` | Sanctum | Create / update / delete products |
| `GET` | `/api/me` | Sanctum | Get authenticated user |
| `POST` | `/api/change-password` | Sanctum | Change password |
| `POST` | `/api/upload-profile-picture` | Sanctum | Upload profile picture |
| `GET/POST/PUT/DELETE` | `/api/devices` | Sanctum | Manage repair devices |
| `GET/POST/PUT/DELETE` | `/api/reviews` | Sanctum | Manage customer reviews |
| `POST` | `/api/tickets` | Sanctum | Create repair ticket & generate PDF |
| `GET` | `/api/tickets/export` | Sanctum | Export tickets to `tickets.xlsx` |

---

## Cloud Deployment (Railway / Render / Docker)

Both `backend/` and `frontend/` include production `Dockerfile` and `railway.toml` configurations:

### Option A: Railway (Recommended)

Create a Railway project with **3 services** from this GitHub repository:

1. **MySQL** (Railway managed MySQL database).
2. **Backend service** (Root Directory: `backend`):
   - Built automatically with `backend/Dockerfile` (`php:8.2-apache`, runs `migrate --force`, `db:seed --force`, and `storage:link` on boot via `backend/docker/entrypoint.sh`).
   - Set environment variables:
     - `APP_NAME=MobileRepair`
     - `APP_ENV=production`
     - `APP_DEBUG=false`
     - `APP_KEY=` *(generate with `php artisan key:generate --show`)*
     - `APP_URL=https://<your-backend-domain>`
     - `DATABASE_URL=${{MySQL.MYSQL_URL}}` *(or `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`)*
     - `DB_CONNECTION=mysql`
     - `CORS_ALLOWED_ORIGINS=https://<your-frontend-domain>`
     - `SANCTUM_STATEFUL_DOMAINS=<your-frontend-domain>`
     - `MAIL_MAILER=smtp` *(or `log` if testing)* + `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME`, `MAIL_PASSWORD`, `MAIL_FROM_ADDRESS`
   - Optional: attach a persistent Volume mounted at `/var/www/html/storage/app/public` if you want uploaded images and ticket PDFs to persist across redeploys.
3. **Frontend service** (Root Directory: `frontend`):
   - Built automatically with `frontend/Dockerfile` (multi-stage Node build -> Nginx SPA).
   - Set build/runtime variable:
     - `VITE_API_URL=https://<your-backend-domain>`

### Option B: Manual VPS (Nginx + PHP-FPM)

1. Build `frontend/` with `VITE_API_URL=https://api.yourdomain.com npm run build` and point Nginx root to `frontend/dist/` (`try_files $uri $uri/ /index.html;`).
2. Point `api.yourdomain.com` Nginx root to `backend/public/`, configure `backend/.env`, and run `composer install --no-dev --optimize-autoloader`, `php artisan migrate --force`, `php artisan db:seed --force`, `php artisan storage:link`, and `php artisan config:cache`.
