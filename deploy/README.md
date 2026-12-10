# Despliegue SGISI-08 · Evaluación 4

- Sistema de gestión: publicar `cloudflare-pages/` en Cloudflare Pages, sin build y con directorio de salida `.`. URL exigida: `https://ti3062-08.pages.dev`.
- Repositorio: GitHub público `ti3062-08`. Mantener `/data/proyecto-08.json`, `README.md` e historial real de commits.
- Aplicación del caso: desplegar `ec2-case-app/` en WEB-08; DocumentRoot solo `public/`. Seguir `ec2-case-app/deploy/install-notes.md`.
- BD-08: base `ti3062_08`, usuario de aplicación `app08` limitado a `10.8.1.10`; solo SELECT en catálogos y SELECT/INSERT en incidentes.

No publicar contraseñas, `app.ini`, llaves privadas, secretos TOTP, QR ni códigos de recuperación. No marcar requisitos como cumplidos sin prueba y evidencia real.

## Publicación desde Windows

1. Exportar el proyecto desde el sistema de gestión.
2. Colocar el JSON exportado en `cloudflare-pages/data/proyecto-08.json` y también en `data/proyecto-08.json` si GitHub exige la copia del repositorio.
3. Publicar `cloudflare-pages/` como directorio de salida de Cloudflare Pages.
4. Empaquetar `ec2-case-app/` desde el repositorio y desplegarlo en WEB-08 sin modificar PHP desde la consola.
5. Crear `/etc/sgisi08/app.ini` en WEB-08 con permisos `root:www-data`, modo `0640`, fuera de `/var/www`.
