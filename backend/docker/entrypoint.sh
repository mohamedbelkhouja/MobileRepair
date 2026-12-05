#!/usr/bin/env bash
set -e

PORT_TO_USE="${PORT:-8080}"
sed -ri "s/Listen 80/Listen ${PORT_TO_USE}/g" /etc/apache2/ports.conf
sed -ri "s/:80/:${PORT_TO_USE}/g" /etc/apache2/sites-available/*.conf

mkdir -p storage/app/public storage/framework/cache storage/framework/sessions storage/framework/views storage/logs bootstrap/cache
chown -R www-data:www-data storage bootstrap/cache

php artisan storage:link --force 2>/dev/null || php artisan storage:link || true

if [ -n "${DB_HOST}" ] || [ -n "${DATABASE_URL}" ]; then
  php artisan migrate --force
  php artisan db:seed --force
fi

php artisan config:clear || true
php artisan route:clear || true

exec apache2-foreground
