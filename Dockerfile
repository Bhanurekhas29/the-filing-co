# One container for the whole site: the built React pages, the PHP API and uploaded images.
FROM node:22-slim AS frontend
WORKDIR /app
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

FROM php:8.2-apache
RUN apt-get update \
 && apt-get install -y --no-install-recommends default-mysql-client unzip libzip-dev libpng-dev libjpeg-dev libwebp-dev libfreetype6-dev \
 && docker-php-ext-configure gd --with-jpeg --with-webp --with-freetype \
 && docker-php-ext-install pdo_mysql zip gd \
 && rm -rf /var/lib/apt/lists/*
RUN a2enmod rewrite remoteip
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer
COPY backend/ /var/www/app/backend/
RUN cd /var/www/app/backend && composer install --no-dev --no-interaction --optimize-autoloader
RUN chown -R www-data:www-data /var/www/app/backend/media
COPY --from=frontend /app/dist/ /var/www/app/public/
COPY deploy/apache.conf /etc/apache2/sites-available/000-default.conf
COPY deploy/start.sh deploy/admin.php /var/www/app/deploy/
ENV PORT=10000
RUN echo 'Listen ${PORT}' > /etc/apache2/ports.conf \
 && printf 'upload_max_filesize=8M\npost_max_size=20M\nexpose_php=Off\n' > /usr/local/etc/php/conf.d/site.ini
CMD ["bash", "/var/www/app/deploy/start.sh"]
