# MobileRepair

Full-stack mobile repair shop management application built with a **Laravel 10** REST API (`backend/`) and a **React + Vite** single-page application (`frontend/`).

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
├── backend/          # Laravel 10 API & database migrations/seeders
│   ├── app/
│   ├── config/
│   ├── database/
│   └── routes/api.php
└── frontend/         # React + Vite SPA
    ├── public/
    └── src/components/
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

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=mobilerepair
DB_USERNAME=root
DB_PASSWORD=your_db_password

# For local testing without an SMTP server, you can log emails instead:
MAIL_MAILER=log
```

Create the MySQL database (`mobilerepair`), then run migrations, seed the admin user, and create the public storage symlink:

```bash
php artisan migrate
php artisan db:seed --class=AdminUserSeeder
php artisan storage:link
```

> **Default Admin Credentials** (from `database/seeders/AdminUserSeeder.php`):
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
npm run dev
```

The frontend runs at `http://localhost:5173`. Vite proxies `/api` requests to `http://localhost:8000` (configured in `frontend/vite.config.js`).

---

## API Overview

Defined in `backend/routes/api.php`:

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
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

## Production Deployment

Before deploying to a server (VPS with Nginx/Apache, or separate frontend/backend hosting), review these project-specific configuration items:

### 1. Update Hardcoded Backend URLs in the Frontend

Several components in `frontend/src/components/` call `http://localhost:8000` or `http://127.0.0.1:8000` directly for API requests and `/storage/...` assets (including `Avis.jsx`, `Device.jsx`, `DeviceList.jsx`, `DeviceDetail.jsx`, `DeviceEdit.jsx`, `Login.jsx`, `Signup.jsx`, `Password.jsx`, `ProductList.jsx`, `ProductDetail.jsx`, `ProductForm.jsx`, `EditProduct.jsx`, `Programs.jsx`, `ProfilePictureUpload.jsx`, `ReviewForm.jsx`, `ReviewList.jsx`, `ReviewPage.jsx`, and `TicketForm.jsx`).

Before building for production, replace `http://localhost:8000` and `http://127.0.0.1:8000` with your production API domain (or refactor them to use `import.meta.env.VITE_API_URL`), then build:

```bash
cd frontend
npm ci
npm run build
```

This generates the static bundle in `frontend/dist/`.

### 2. Configure CORS and Sanctum on the Backend

- **`backend/config/cors.php`**: Add your production frontend URL (e.g. `https://yourdomain.com`) to `allowed_origins`.
- **`backend/.env`**: Set production values:

```env
APP_ENV=production
APP_DEBUG=false
APP_URL=https://api.yourdomain.com
SANCTUM_STATEFUL_DOMAINS=yourdomain.com

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=mobilerepair
DB_USERNAME=mobilerepair_user
DB_PASSWORD=strong_password

MAIL_MAILER=smtp
MAIL_HOST=your_smtp_host
MAIL_PORT=587
MAIL_USERNAME=your_smtp_user
MAIL_PASSWORD=your_smtp_password
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS="no-reply@yourdomain.com"
MAIL_FROM_NAME="${APP_NAME}"
```

### 3. Prepare the Backend on the Server

```bash
cd backend
composer install --no-dev --optimize-autoloader
php artisan key:generate
php artisan migrate --force
php artisan db:seed --class=AdminUserSeeder --force
php artisan storage:link
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

Ensure `backend/storage/` and `backend/bootstrap/cache/` are writable by your web server user (e.g., `www-data`).

### 4. Serve with Nginx (Example)

- Point the **frontend** domain (`yourdomain.com`) root to `frontend/dist/` with `try_files $uri $uri/ /index.html;` for React Router.
- Point the **backend** domain (`api.yourdomain.com`) root to `backend/public/` with `try_files $uri $uri/ /index.php?$query_string;` forwarded to PHP-FPM.
- Enable HTTPS with Certbot / Let's Encrypt.

### Known Notes

- **Seeder structure**: Run `php artisan db:seed --class=AdminUserSeeder` rather than `php artisan db:seed` because `backend/database/seeders/DatabaseSeeder.php` does not define a `DatabaseSeeder` class wrapper, and Spatie's permission tables migration is not published in `backend/database/migrations/`.
- **Tickets Excel export**: In `backend/routes/api.php`, `/api/tickets/export` uses `Excel::download(...)`; if you use that endpoint, ensure `use Maatwebsite\Excel\Facades\Excel;` is imported at the top of `backend/routes/api.php`.
