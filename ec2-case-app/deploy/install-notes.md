# Despliegue de la aplicación del caso en WEB-08

## Requisitos
- Hostname `web-08`; Ubuntu Server.
- Apache2 activo y habilitado.
- PHP con `PDO` y `pdo_mysql`.
- MariaDB en BD-08 (`10.8.2.10:3306`) por red privada.
- `sg-bd-08` permite TCP/3306 solo desde `sg-web-08`; SSH solo desde WEB-08 según la pauta.

## Copiar la aplicación
```bash
sudo mkdir -p /var/www/sgisi08
sudo cp -a ec2-case-app/. /var/www/sgisi08/
sudo chown -R root:www-data /var/www/sgisi08
sudo find /var/www/sgisi08 -type d -exec chmod 750 {} \;
sudo find /var/www/sgisi08 -type f -exec chmod 640 {} \;
```

Configurar `DocumentRoot` exclusivamente en `/var/www/sgisi08/public`. Los directorios `app/` y `config/` quedan fuera del directorio público.

## Credenciales fuera del código
```bash
sudo install -d -o root -g www-data -m 0750 /etc/sgisi08
sudo install -o root -g www-data -m 0640 /var/www/sgisi08/config/app.ini.example /etc/sgisi08/app.ini
sudo nano /etc/sgisi08/app.ini
```
Completar `DB_PASS` con la contraseña vigente de `app08`. El archivo `/etc/sgisi08/app.ini` no debe copiarse al repositorio.

## Permisos mínimos MariaDB
La aplicación solo registra incidentes y lista los datos. El usuario `app08` necesita `SELECT` en `categorias` y `estados`, y `SELECT, INSERT` en `incidentes`. Ejecutar `database/grant-minimo.sql` en BD-08 como administrador MariaDB si esos permisos no están presentes. No usar `ALL PRIVILEGES` ni host `%`.

## Apache
```bash
sudo cp /var/www/sgisi08/deploy/apache-vhost.conf /etc/apache2/sites-available/sgisi08.conf
sudo nano /etc/apache2/sites-available/sgisi08.conf
```

Configurar `ServerName` con el nombre DNS que resuelve a WEB-08 (o el hostname previsto para el sitio); no dejarlo como un comodín. El archivo incluido usa `web-08` como valor inicial. Habilitar el sitio y comprobar qué VirtualHost atenderá cada nombre:

```bash
sudo a2ensite sgisi08.conf
sudo apache2ctl configtest
sudo apache2ctl -S
```

Si este servidor publica únicamente SGISI-08, deshabilitar el VirtualHost predeterminado para evitar que capture las solicitudes dirigidas al nombre configurado:

```bash
sudo a2dissite 000-default.conf
sudo systemctl enable --now apache2
sudo systemctl reload apache2
```

Si `000-default.conf` sirve otro sitio, no lo deshabilites: asigna a cada sitio un `ServerName` distinto y verifica la selección con `apache2ctl -S`. `DocumentRoot` debe ser `/var/www/sgisi08/public`; no apuntar a la carpeta raíz del paquete.

Configurar certificado TLS válido si se publicará por HTTPS/443. Mantener el acceso SSH limitado a los orígenes permitidos por la pauta.

## Verificación
1. Abrir la aplicación desde Internet por HTTP/HTTPS.
2. Enviar el formulario con un incidente de prueba.
3. Confirmar que aparece en la tabla consultada desde MariaDB.
4. Desde WEB-08 comprobar `CURRENT_USER()` y los permisos de `app08`.
5. Adjuntar capturas reales para P1 y P3.

## Despliegue sin editar PHP desde Ubuntu

Construir y verificar el proyecto en Windows:

```powershell
php -l ec2-case-app\public\index.php
php -l ec2-case-app\app\bootstrap.php
php -l ec2-case-app\config\config.php
php -S 127.0.0.1:8080 -t ec2-case-app/public
```

Crear un paquete sin el repositorio Git ni archivos locales:

```powershell
Compress-Archive -Path .\ec2-case-app\* -DestinationPath .\ec2-case-app.zip -Force
```

El comodín incluye el contenido de `ec2-case-app` en la raíz del ZIP: al extraerlo deben quedar directamente `public/`, `app/`, `config/`, `database/` y `deploy/`, no otra carpeta `ec2-case-app/`. Copiar el ZIP a WEB-08 por el canal administrativo autorizado y extraerlo así:

```bash
sudo mkdir -p /var/www/sgisi08
sudo unzip -q /tmp/ec2-case-app.zip -d /var/www/sgisi08
test -f /var/www/sgisi08/public/index.php
```

Si la última comprobación falla, detener el despliegue y revisar la estructura del ZIP antes de habilitar Apache. No publicar `app.ini.example` como archivo activo. Crear el archivo privado con el contenido siguiente:

```ini
DB_HOST=10.8.2.10
DB_PORT=3306
DB_NAME=ti3062_08
DB_USER=app08
DB_PASS=COLOCAR_CREDENCIAL_PRIVADA_AQUI
DB_CHARSET=utf8mb4
```

Instalarlo fuera de DocumentRoot:

```bash
sudo install -d -o root -g www-data -m 0750 /etc/sgisi08
sudo install -o root -g www-data -m 0640 app.ini /etc/sgisi08/app.ini
sudo chown -R root:www-data /var/www/sgisi08
sudo find /var/www/sgisi08 -type d -exec chmod 750 {} \;
sudo find /var/www/sgisi08 -type f -exec chmod 640 {} \;
sudo apache2ctl configtest
sudo systemctl reload apache2
```
