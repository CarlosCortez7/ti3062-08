# SGISI-08 · Evaluación 4 TI3062

**Autor:** completar nombre y apellidos antes de publicar.

**Sistema de gestión (Cloudflare Pages):** https://ti3062-08.pages.dev (URL objetivo; confirmar después del despliegue).

**Repositorio público requerido:** https://github.com/usuario/ti3062-08 (crear o completar URL real).

## Alcance exacto

Este proyecto contiene únicamente los dos sistemas que solicita la pauta:

1. `cloudflare-pages/`: sistema web de gestión y planificación del proyecto, con panel resumen, hitos y tareas, problemática y requerimientos, comparación de proveedores cloud, controles NIST SP 800-53 Rev. 5, bitácora de implementación, evidencias, pruebas P1–P8, hallazgos, análisis CIA, riesgos residuales, Gobierno TI, acciones de mejora, persistencia local, importación/exportación JSON y generación dinámica del PDF con las secciones 0–7.
2. `ec2-case-app/`: aplicación del caso para WEB-08 que registra incidentes en MariaDB y lista los registros desde la base de datos en BD-08. Usa el usuario exclusivo `app08` y credenciales externas al código.

No se incluyen laboratorios GNS3, Cisco, pfSense, TACACS+, generador de anexo técnico ni módulos auxiliares de autoevaluación.

## Ejecución local del sistema de gestión

No requiere PHP para Cloudflare Pages. Para comprobarlo localmente en Windows puede usarse PHP o cualquier servidor estático. Desde PowerShell en la raíz:

```powershell
php -S 127.0.0.1:8000 -t cloudflare-pages
```

Abrir `http://127.0.0.1:8000`. Los datos se guardan en el navegador. Exportar un JSON antes de cambiar de equipo o navegador.

## Ejecución local de la aplicación EC2

La aplicación no puede usar datos ficticios como sustituto de MariaDB. Para la interfaz local sin acceso a la BD debe utilizarse un entorno donde exista conectividad a `10.8.2.10:3306` y el archivo `/etc/sgisi08/app.ini` configurado:

```powershell
php -S 127.0.0.1:8080 -t ec2-case-app/public
```

Abrir `http://127.0.0.1:8080`. En Windows la ruta `/etc/sgisi08/app.ini` no existe, por lo que pueden configurarse temporalmente variables de entorno de DB sin agregarlas al repositorio.

```powershell
$env:DB_HOST="10.8.2.10"
$env:DB_PORT="3306"
$env:DB_NAME="ti3062_08"
$env:DB_USER="app08"
$env:DB_PASS="<credencial privada>"
php -S 127.0.0.1:8080 -t ec2-case-app/public
```

## Repositorio y Cloudflare Pages

- Repositorio público: `ti3062-08`.
- El archivo exigido por la pauta está en `/data/proyecto-08.json`.
- La aplicación Pages se publica desde `cloudflare-pages/`, sin build y con salida `.`.
- El sitio debe permanecer operativo durante la defensa.
- Después de exportar desde el sistema, actualizar `/data/proyecto-08.json` y `cloudflare-pages/data/proyecto-08.json`.
- Mantener el historial de commits real y progresivo. Si la carpeta anterior conserva un `.git` válido del mismo repositorio, preservar ese historial al actualizar el contenido; no inventar commits.

## Aplicación EC2

Seguir `ec2-case-app/deploy/install-notes.md`. El `DocumentRoot` debe apuntar únicamente a `ec2-case-app/public`. La configuración sensible se almacena en `/etc/sgisi08/app.ini`, fuera del repositorio. La aplicación requiere SELECT en `categorias` y `estados`, y SELECT/INSERT en `incidentes` para `app08@10.8.1.10`.

## Importante antes de entregar

El proyecto contiene registros iniciales de planificación y datos de referencia. No significa que todos los controles estén implementados. Completar nombre, URLs reales, fechas, responsables, cotizaciones oficiales, justificaciones NIST, configuraciones, evidencias, P1–P8, backups, restauración y snapshots con resultados reales. No declarar como aprobado algo que no se haya probado.

No subir contraseñas, `app.ini`, hashes de contraseñas, llaves privadas, secretos TOTP, QR ni códigos de recuperación.
