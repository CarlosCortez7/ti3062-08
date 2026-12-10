# SGISI-08

Proyecto Integrador de Gestión de Seguridad de la Información.

**Estudiante:** Carlos Cortez  
**Asignatura:** TI3062 — Gestión de Seguridad de la Información  
**Evaluación:** 4  
**Número de lista:** 08

## Descripción

SGISI-08 integra una infraestructura cloud en AWS con la gestión de controles de seguridad, documentación técnica y validación de configuraciones.

El proyecto incluye:

- Un sistema de gestión publicado en Cloudflare Pages.
- Una aplicación de registro y consulta de incidentes desarrollada en PHP y MariaDB en AWS.

## Enlaces del proyecto

- [Sistema de gestión SGISI-08](https://ti3062-08.pages.dev)
- [Aplicación de incidentes en AWS](http://34.196.144.214/)
- [Repositorio GitHub](https://github.com/CarlosCortez7/ti3062-08)

## Tecnologías utilizadas

- HTML, CSS y JavaScript.
- PHP y PDO MySQL.
- MariaDB.
- Apache y Ubuntu Server.
- AWS EC2, VPC, Security Groups y EBS.
- Git y GitHub.
- Cloudflare Pages.
- IndexedDB y almacenamiento local.

## Arquitectura

- WEB-08: servidor Apache/PHP en la subred pública.
- BD-08: servidor MariaDB en la subred privada.
- Comunicación entre WEB-08 y BD-08 restringida por reglas de red.
- Administración mediante SSH, llaves ED25519 y MFA.
- UFW, auditd, sudoers mínimos y cifrado LUKS en volúmenes adicionales.

## Funcionalidades

- Gestión y planificación del proyecto.
- Requerimientos funcionales y no funcionales.
- Comparación de proveedores y costos cloud.
- Controles NIST SP 800-53 Rev. 5.
- Registro de evidencias.
- Validación mediante pruebas P1-P8.
- Riesgos residuales y acciones de mejora.
- Importación y exportación JSON.
- Generación dinámica del informe técnico PDF.
- Registro y consulta de incidentes en la aplicación AWS.

## Estructura del repositorio

```text
SGISI-08/
├── cloudflare-pages/
├── data/
│   └── proyecto-08.json
├── deploy/
├── ec2-case-app/
├── .gitignore
└── README.md
```

## Ejecución local

Desde el directorio principal:

```text
php -S 127.0.0.1:8000 -t cloudflare-pages
```

Acceso local:

```text
http://127.0.0.1:8000
```

## Datos e informe técnico

- Los datos principales se encuentran en `data/proyecto-08.json`.
- El sistema permite importar y exportar los datos junto con sus evidencias.
- El informe PDF se genera dinámicamente desde la información registrada.

## Despliegue

El sistema se publica mediante Cloudflare Pages desde la rama `main` del repositorio GitHub.

- Framework: None.
- Build command: vacío.
- Build output directory: `cloudflare-pages`.

## Consideraciones

Este proyecto fue desarrollado con fines académicos utilizando AWS Academy. La disponibilidad de la aplicación de incidentes depende de la sesión activa del laboratorio. Actualmente utiliza HTTP y debe emplearse únicamente con datos de prueba. Los resultados técnicos, riesgos y aspectos pendientes se detallan en el informe generado por SGISI-08.

## Autor

Carlos Cortez  
Ingeniería en Informática
