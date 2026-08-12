# Alhakeem Book Store

Alhakeem Book Store is an online bookstore and stationery e-commerce platform, inspired by the Alhakeem Bookstore in Maiduguri, Nigeria. It sells Islamic literature, fiction & non-fiction, children's books, and school/office stationery.

Built with Laravel, Inertia.js, and React (TypeScript), with Paystack for payments (NGN).

## Tech Stack

- **Backend:** Laravel 11 (PHP 8.3)
- **Frontend:** React + TypeScript via Inertia.js
- **Styling:** Tailwind CSS
- **Payments:** Paystack
- **Database:** MySQL/SQLite (see `config/database.php`)

## Getting Started

1. Install PHP dependencies:
   ```bash
   composer install
   ```
2. Install JS dependencies:
   ```bash
   npm install
   ```
3. Copy the environment file and generate an app key:
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```
4. Configure your database and Paystack credentials in `.env`.
5. Run migrations and seed sample data:
   ```bash
   php artisan migrate --seed
   php artisan db:seed --class=Database\\Seeders\\BooksAndStationerySeeder
   ```
6. Start the dev servers:
   ```bash
   php artisan serve
   npm run dev
   ```

## Project Structure

- `app/` — Laravel application code (models, controllers, mail).
- `resources/js/` — Inertia/React frontend (Pages, Components, Layouts).
- `database/seeders/` — Sample category/product data, including `BooksAndStationerySeeder`.
