# SGISI-08 · Evaluación 4 TI3062

## Identificación

- Proyecto: SGISI-08
- Estudiante: Carlos Cortez
- Número de lista: 08
- Asignatura: Gestión de Seguridad de la Información
- Código: TI3062
- Evaluación: 4
- Modalidad: Proyecto individual
- Fecha de entrega: 10-12-2026

## Enlaces públicos

- Sistema SGISI-08: https://ti3062-08.pages.dev
- Repositorio GitHub: https://github.com/CarlosCortez7/ti3062-08
- Aplicación PHP del caso en AWS: http://34.196.144.214/

## Descripción

SGISI-08 es el sistema de gestión del proyecto. Permite planificar tareas e hitos, registrar requerimientos, controles NIST SP 800-53 Rev. 5, evidencias, pruebas P1-P8, hallazgos, riesgos residuales, Gobierno TI y acciones de mejora. También genera dinámicamente el informe técnico.

La aplicación PHP independiente registra y consulta incidentes en MariaDB. Se ejecuta en WEB-08 y mantiene la base de datos en BD-08. La arquitectura separa una subred pública y una subred privada.

El endurecimiento incluye usuarios y grupos por roles, sudoers, llaves ED25519, autenticación administrativa por TOTP, SSH restringido, UFW, auditd y cifrado LUKS2 en los volúmenes adicionales. Los respaldos diarios se ejecutan mediante cron y la restauración de MariaDB fue comprobada.

## Arquitectura confirmada

- VPC-08: 10.8.0.0/16
- Subred pública: 10.8.1.0/24
- WEB-08: 10.8.1.10
- Subred privada: 10.8.2.0/24
- BD-08: 10.8.2.10
- Elastic IP: 34.196.144.214
- Región: us-east-1
- Zona: us-east-1a
- Security Group WEB: sg-0ae51f049d6c680fd
- Security Group BD: sg-00920eecde47e1ff5
- Cuatro snapshots EBS completados

HTTPS efectivo no está instalado en la aplicación PHP de AWS. El puerto 443 permitido por el Security Group no acredita un servicio HTTPS operativo. Tampoco está implementado TLS en MariaDB.

## Estructura del repositorio

- `cloudflare-pages/`: sistema SGISI-08 publicado en Cloudflare Pages.
- `data/`: archivo obligatorio `data/proyecto-08.json`.
- `deploy/`: documentación de despliegue.
- `ec2-case-app/`: aplicación PHP del caso y scripts de la infraestructura.
- `README.md`: documentación general.
- `.gitignore`: exclusiones de archivos privados y temporales.

El archivo definitivo principal es `data/proyecto-08.json`. Debe mantenerse idéntico a `cloudflare-pages/data/proyecto-08.json`.

## Ejecución local

Desde la raíz del proyecto:

```powershell
php -S 127.0.0.1:8000 -t cloudflare-pages
```

Acceso local:

```text
http://127.0.0.1:8000
```

El sistema publicado se puede consultar directamente desde https://ti3062-08.pages.dev.

Desde la interfaz SGISI-08:

1. Usa **Importar JSON** para cargar un respaldo completo.
2. Usa **Exportar JSON** para descargar el proyecto y sus archivos adjuntos.
3. Consulta la sección **Evidencias** para visualizar las imágenes.
4. Usa **Informe técnico PDF** para generar el informe dinámico desde los datos actuales.

## Despliegue

- Servicio: Cloudflare Pages
- Repositorio: CarlosCortez7/ti3062-08
- Rama de producción: main
- Framework preset: None
- Build command: vacío
- Build output directory: `cloudflare-pages`
- Despliegue automático desde GitHub: habilitado
- Proyecto Pages: ti3062-08

El despliegue real se acredita por E32 y el funcionamiento público por E33.

## Limitaciones conocidas

- HTTPS de la aplicación PHP en AWS permanece pendiente.
- TLS de MariaDB permanece pendiente.
- Las cookies Secure dependen de HTTPS efectivo y permanecen pendientes.
- P1 acredita HTTP, no HTTPS.
- Los discos raíz no tienen cifrado EBS nativo.
- LUKS2 protege los volúmenes adicionales.
- La infraestructura está ubicada en una sola zona de disponibilidad.
- AWS Academy impone restricciones operativas.
- Algunos volúmenes LUKS requieren apertura y montaje manual después de reinicios.
- No existe una política automática de retención de respaldos.
- Algunas tarifas adicionales de Azure son provisionales.
- E28, E29 y E30 no se incorporan porque no existen archivos reales verificables en el directorio de evidencias.
- El historial Git mostrado corresponde a la fase de publicación final y no representa todas las etapas originales.

## Seguridad

No publicar contraseñas, credenciales de MariaDB, archivos `app.ini`, tokens de GitHub, credenciales AWS, secretos TOTP, códigos QR MFA, llaves privadas SSH, códigos de recuperación, cookies ni información administrativa personal.
