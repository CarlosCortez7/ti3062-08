window.SGSeed =
{
    "meta": {
        "projectId": "SGISI-08",
        "name": "SGISI-08 · Proyecto Integrador de Seguridad en Infraestructura Cloud y Redes",
        "student": "",
        "listNumber": "08",
        "systemUrl": "https://ti3062-08.pages.dev",
        "repositoryUrl": "",
        "summary": "SGISI-08 implementa una aplicación de incidentes sobre dos instancias EC2 separadas en subred pública y privada, con endurecimiento, auditoría, cifrado LUKS y mínimo privilegio."
    },
    "planning": {
        "milestones": [
            {
                "id": "M-01",
                "title": "Levantamiento y diseño",
                "deliverable": "Contexto, actores, características, RF/RNF y arquitectura",
                "dueDate": "",
                "status": "Completada"
            },
            {
                "id": "M-02",
                "title": "Infraestructura AWS",
                "deliverable": "VPC, subredes, rutas, EC2 y Security Groups",
                "dueDate": "",
                "status": "Completada"
            },
            {
                "id": "M-03",
                "title": "Aplicación y base de datos",
                "deliverable": "Aplicación PHP funcional conectada a MariaDB",
                "dueDate": "",
                "status": "Completada"
            },
            {
                "id": "M-04",
                "title": "Hardening y continuidad",
                "deliverable": "Identidades, SSH, MFA, LUKS, auditd, backup y restore",
                "dueDate": "",
                "status": "Completada"
            },
            {
                "id": "M-05",
                "title": "Validación y entrega",
                "deliverable": "P1–P8, riesgos, Gobierno TI, informe y repositorio",
                "dueDate": "",
                "status": "En progreso"
            }
        ],
        "tasks": [
            {
                "id": "T-01",
                "title": "Documentar contexto, actores y procesos afectados",
                "description": "Completar problemática y alcance del sistema.",
                "role": "Administración",
                "owner": "Pendiente de asignación",
                "startDate": "",
                "endDate": "",
                "dependency": "Ninguna",
                "status": "En progreso",
                "milestone": "M-01"
            },
            {
                "id": "T-02",
                "title": "Definir RF/RNF y criterios de aceptación",
                "description": "Identificar requerimientos funcionales, seguridad, disponibilidad y rendimiento.",
                "role": "Desarrollo",
                "owner": "Pendiente de asignación",
                "startDate": "",
                "endDate": "",
                "dependency": "T-01",
                "status": "En progreso",
                "milestone": "M-01"
            },
            {
                "id": "T-03",
                "title": "Comparar AWS, Azure y Google Cloud",
                "description": "Cotizar configuraciones equivalentes con calculadoras oficiales.",
                "role": "Administración",
                "owner": "Pendiente de asignación",
                "startDate": "",
                "endDate": "",
                "dependency": "T-02",
                "status": "En progreso",
                "milestone": "M-01"
            },
            {
                "id": "T-04",
                "title": "Crear VPC-08 y subredes pública/privada",
                "description": "10.8.0.0/16; 10.8.1.0/24 pública; 10.8.2.0/24 privada. Configuración observada en el laboratorio; falta consolidar evidencias y repetir verificaciones finales.",
                "role": "Desarrollo",
                "owner": "Pendiente de asignación",
                "startDate": "",
                "endDate": "",
                "dependency": "T-03",
                "status": "Completada",
                "milestone": "M-02"
            },
            {
                "id": "T-05",
                "title": "Configurar Security Groups y firewall de host",
                "description": "Aplicar mínimo privilegio en SG y UFW/nftables. Configuración observada en el laboratorio; falta consolidar evidencias y repetir verificaciones finales.",
                "role": "Desarrollo",
                "owner": "Pendiente de asignación",
                "startDate": "",
                "endDate": "",
                "dependency": "T-04",
                "status": "Completada",
                "milestone": "M-02"
            },
            {
                "id": "T-06",
                "title": "Desplegar aplicación PHP y MariaDB",
                "description": "Servicios PHP/MariaDB instalados y MariaDB probado localmente; aplicación PHP pendiente de despliegue definitivo.",
                "role": "Desarrollo",
                "owner": "Pendiente de asignación",
                "startDate": "",
                "endDate": "",
                "dependency": "T-05",
                "status": "Completada",
                "milestone": "M-03"
            },
            {
                "id": "T-07",
                "title": "Aplicar hardening en WEB-08 y BD-08",
                "description": "Usuarios, grupos, sudoers, SSH, MFA, UFW, auditd y LUKS configurados y comprobados; incorporar evidencia definitiva.",
                "role": "Desarrollo",
                "owner": "Pendiente de asignación",
                "startDate": "",
                "endDate": "",
                "dependency": "T-06",
                "status": "Completada",
                "milestone": "M-04"
            },
            {
                "id": "T-08",
                "title": "Configurar respaldo diario y probar restauración",
                "description": "Backup de MariaDB sobre volumen cifrado y evidencia de restore.",
                "role": "Desarrollo",
                "owner": "Pendiente de asignación",
                "startDate": "",
                "endDate": "",
                "dependency": "T-07",
                "status": "Pendiente",
                "milestone": "M-04"
            },
            {
                "id": "T-09",
                "title": "Ejecutar P1–P8 y pruebas adicionales",
                "description": "Registrar comandos, resultado esperado/obtenido, captura y NIST.",
                "role": "Auditoría",
                "owner": "Pendiente de asignación",
                "startDate": "",
                "endDate": "",
                "dependency": "T-08",
                "status": "En progreso",
                "milestone": "M-05"
            },
            {
                "id": "T-10",
                "title": "Evaluar riesgos, CIA y Gobierno TI",
                "description": "Vincular hallazgos con requerimientos, controles y mejoras.",
                "role": "Auditoría",
                "owner": "Pendiente de asignación",
                "startDate": "",
                "endDate": "",
                "dependency": "T-09",
                "status": "En progreso",
                "milestone": "M-05"
            },
            {
                "id": "T-11",
                "title": "Generar informe y verificar exportación JSON",
                "description": "Validar las ocho secciones y regeneración dinámica del informe.",
                "role": "Administración",
                "owner": "Pendiente de asignación",
                "startDate": "",
                "endDate": "",
                "dependency": "T-10",
                "status": "Pendiente",
                "milestone": "M-05"
            },
            {
                "id": "T-12",
                "title": "Publicar GitHub y Cloudflare Pages",
                "description": "Repositorio ti3062-08 y publicación ti3062-08.pages.dev.",
                "role": "Desarrollo",
                "owner": "Pendiente de asignación",
                "startDate": "",
                "endDate": "",
                "dependency": "T-11",
                "status": "Pendiente",
                "milestone": "M-05"
            }
        ]
    },
    "problem": {
        "context": "El proyecto aborda la necesidad de registrar y consultar incidentes de seguridad de forma centralizada y trazable. Sin un registro estructurado, la organización tiene dificultades para clasificar eventos, conocer su estado, priorizar su atención y conservar antecedentes para auditoría. La solución propuesta separa la aplicación web y la base de datos en dos instancias EC2 dentro de una VPC propia de AWS Academy: WEB-08 en una subred pública y BD-08 en una subred privada sin salida permanente a Internet.",
        "processes": "Recepción y registro de incidentes; clasificación por categoría y criticidad; consulta y seguimiento de registros; administración de identidades y permisos; revisión de eventos de seguridad; respaldo y recuperación de la base de datos; validación y documentación de controles.",
        "criticalNeeds": "Confidencialidad: restringir el acceso a la base de datos y a las funciones administrativas. Integridad: validar entradas y usar consultas preparadas para registrar datos consistentes. Disponibilidad: mantener la aplicación accesible y contar con respaldo diario y restauración probada. Trazabilidad: conservar evidencias, auditoría y resultados de pruebas.",
        "actors": [
            {
                "id": "ACT-01",
                "name": "Administrador de infraestructura",
                "role": "Administración",
                "interest": "Gestiona usuarios, permisos, SSH/MFA, Security Groups, firewall y disponibilidad de las instancias."
            },
            {
                "id": "ACT-02",
                "name": "Desarrollador de la aplicación",
                "role": "Desarrollo",
                "interest": "Mantiene Apache/PHP, el formulario de registro y la conexión PDO con MariaDB."
            },
            {
                "id": "ACT-03",
                "name": "Auditor / revisor",
                "role": "Auditoría",
                "interest": "Revisa bitácoras, evidencias, controles NIST, hallazgos y resultados de P1–P8."
            },
            {
                "id": "ACT-04",
                "name": "Usuario que reporta incidentes",
                "role": "Usuario de la aplicación",
                "interest": "Registra incidentes con título, categoría, descripción, criticidad y estado."
            },
            {
                "id": "ACT-05",
                "name": "Servicio de base de datos",
                "role": "Componente tecnológico",
                "interest": "Almacena categorías, estados e incidentes y solo acepta conexiones internas autorizadas desde WEB-08."
            }
        ],
        "characteristics": [
            {
                "id": "CAR-01",
                "name": "Separación de capas",
                "description": "Servidor web y base de datos en instancias EC2 distintas.",
                "designImpact": "Limita la exposición de MariaDB a la red privada y permite reglas de acceso diferenciadas."
            },
            {
                "id": "CAR-02",
                "name": "Acceso con mínimo privilegio",
                "description": "Usuario app08 exclusivo de la aplicación y permisos limitados sobre ti3062_08.",
                "designImpact": "La aplicación puede consultar catálogos e insertar incidentes sin privilegios globales."
            },
            {
                "id": "CAR-03",
                "name": "Trazabilidad de incidentes",
                "description": "Cada incidente registra categoría, estado, criticidad y fecha.",
                "designImpact": "Permite consultar registros almacenados en MariaDB y mantener trazabilidad."
            },
            {
                "id": "CAR-04",
                "name": "Auditoría del sistema",
                "description": "auditd y registros SSH permiten rastrear operaciones administrativas relevantes.",
                "designImpact": "Aporta evidencia para revisión de accesos, sudo y cambios de configuración."
            },
            {
                "id": "CAR-05",
                "name": "Respaldo cifrado",
                "description": "Los respaldos de la base de datos se almacenan en un volumen LUKS montado en /respaldos.",
                "designImpact": "Protege los respaldos en reposo y permite documentar la recuperación."
            }
        ],
        "requirements": [
            {
                "id": "RF-01",
                "type": "Funcional",
                "description": "La aplicación del caso permitirá registrar incidentes mediante un formulario y almacenarlos en MariaDB.",
                "priority": "Alta",
                "acceptance": "El registro se inserta en la tabla incidentes y aparece en la vista de listado.",
                "control": "AC-3 / SI-10",
                "status": "Borrador"
            },
            {
                "id": "RF-02",
                "type": "Funcional",
                "description": "La aplicación permitirá consultar y listar incidentes almacenados en la base de datos.",
                "priority": "Alta",
                "acceptance": "El listado obtiene datos dinámicos desde MariaDB, sin registros fijos en código.",
                "control": "AC-3",
                "status": "Borrador"
            },
            {
                "id": "RF-03",
                "type": "Funcional",
                "description": "El sistema de gestión permitirá registrar tareas, evidencias, controles y pruebas del proyecto.",
                "priority": "Alta",
                "acceptance": "Los registros se guardan y restauran mediante exportación/importación JSON.",
                "control": "CM-3 / AU-9",
                "status": "Borrador"
            },
            {
                "id": "RNF-01",
                "type": "No funcional · Seguridad",
                "description": "La conexión a la base de datos utilizará un usuario exclusivo con privilegios limitados y credenciales fuera del código publicado.",
                "priority": "Alta",
                "acceptance": "Usuario limitado a ti3062_08, host web-08 y secretos fuera del repositorio.",
                "control": "AC-6 / IA-5",
                "status": "Borrador"
            },
            {
                "id": "RNF-02",
                "type": "No funcional · Disponibilidad",
                "description": "La base de datos permanecerá en una subred privada sin ruta de salida a Internet en el estado final.",
                "priority": "Alta",
                "acceptance": "Tabla de rutas privada solo local y prueba de salida fallida.",
                "control": "SC-7 / CP-2",
                "status": "Borrador"
            },
            {
                "id": "RNF-03",
                "type": "No funcional · Rendimiento",
                "description": "La aplicación debe responder de forma adecuada a operaciones habituales de registro y consulta.",
                "priority": "Media",
                "acceptance": "Pruebas funcionales documentadas y tiempos observados registrados.",
                "control": "SA-9 (validar aplicabilidad)",
                "status": "Borrador"
            },
            {
                "id": "RF-04",
                "type": "Funcional",
                "description": "Generar el informe PDF de ocho secciones desde los datos editables y reflejar cambios al regenerar.",
                "priority": "Alta",
                "acceptance": "Validar con prueba real y evidencia asociada; objetivo propuesto cuando corresponda.",
                "control": "CM-3",
                "status": "Pendiente"
            },
            {
                "id": "RF-05",
                "type": "Funcional",
                "description": "Exportar e importar JSON completo, incluidos adjuntos; conservar datos en navegador.",
                "priority": "Alta",
                "acceptance": "Validar con prueba real y evidencia asociada; objetivo propuesto cuando corresponda.",
                "control": "CP-9",
                "status": "Pendiente"
            },
            {
                "id": "RNF-04",
                "type": "No funcional · Seguridad",
                "description": "Administración SSH con llaves ED25519, TOTP y roles separados en ambos servidores.",
                "priority": "Alta",
                "acceptance": "Validar con prueba real y evidencia asociada; objetivo propuesto cuando corresponda.",
                "control": "IA-2(1) / AC-6",
                "status": "Pendiente"
            },
            {
                "id": "RNF-05",
                "type": "No funcional · Seguridad",
                "description": "Auditar sudo, cambios de identidad/configuración y accesos SSH.",
                "priority": "Alta",
                "acceptance": "Validar con prueba real y evidencia asociada; objetivo propuesto cuando corresponda.",
                "control": "AU-2 / AU-12",
                "status": "Pendiente"
            },
            {
                "id": "RNF-06",
                "type": "No funcional · Disponibilidad",
                "description": "Respaldo diario cifrado, restauración probada y snapshots de ambas instancias.",
                "priority": "Alta",
                "acceptance": "Validar con prueba real y evidencia asociada; objetivo propuesto cuando corresponda.",
                "control": "CP-9 / CP-10 / SC-28",
                "status": "Pendiente"
            },
            {
                "id": "RNF-07",
                "type": "No funcional · Seguridad",
                "description": "Seguridad de red por SG y UFW coherentes, sin SSH ni BD expuestos globalmente.",
                "priority": "Alta",
                "acceptance": "Validar con prueba real y evidencia asociada; objetivo propuesto cuando corresponda.",
                "control": "SC-7",
                "status": "Pendiente"
            },
            {
                "id": "RNF-08",
                "type": "No funcional · Seguridad",
                "description": "Validar entrada, usar consultas preparadas y proteger sesiones y secretos.",
                "priority": "Alta",
                "acceptance": "Validar con prueba real y evidencia asociada; objetivo propuesto cuando corresponda.",
                "control": "SI-10 / SC-8",
                "status": "Pendiente"
            },
            {
                "id": "RNF-09",
                "type": "No funcional · Disponibilidad",
                "description": "Mantener el sistema publicado y disponible durante la entrega; recuperar el proyecto desde el respaldo JSON.",
                "priority": "Alta",
                "acceptance": "Validar con prueba real y evidencia asociada; objetivo propuesto cuando corresponda.",
                "control": "CP-2 / CP-9",
                "status": "Pendiente"
            },
            {
                "id": "RNF-10",
                "type": "No funcional · Seguridad",
                "description": "Verificar cifrado LUKS cerrado y montaje de respaldo.",
                "priority": "Alta",
                "acceptance": "Validar con prueba real y evidencia asociada; objetivo propuesto cuando corresponda.",
                "control": "SC-28",
                "status": "Pendiente"
            },
            {
                "id": "RNF-11",
                "type": "No funcional · Rendimiento",
                "description": "Validar entrada y operaciones normales de registro y listado mediante consultas preparadas.",
                "priority": "Alta",
                "acceptance": "Validar con prueba real y evidencia asociada; objetivo propuesto cuando corresponda.",
                "control": "SI-10",
                "status": "Pendiente"
            }
        ],
        "dependencies": [
            {
                "id": "DEP-01",
                "name": "AWS Academy",
                "type": "Externa",
                "impact": "Proporciona la VPC, EC2, EBS, Security Groups e Internet Gateway necesarios para la topología.",
                "owner": "Administración"
            },
            {
                "id": "DEP-02",
                "name": "Apache, PHP y extensión PDO MySQL",
                "type": "Técnica",
                "impact": "La aplicación de incidentes requiere el servidor web y el controlador de conexión a MariaDB.",
                "owner": "Desarrollo"
            },
            {
                "id": "DEP-03",
                "name": "MariaDB en BD-08",
                "type": "Técnica",
                "impact": "Almacena las tablas relacionadas y debe aceptar conexiones únicamente desde WEB-08.",
                "owner": "Desarrollo"
            },
            {
                "id": "DEP-04",
                "name": "Conectividad privada WEB-08 → BD-08",
                "type": "Técnica",
                "impact": "Security Groups, rutas y UFW deben permitir la conexión interna por TCP/3306.",
                "owner": "Administración"
            },
            {
                "id": "DEP-05",
                "name": "Cloudflare Pages y GitHub",
                "type": "Externa",
                "impact": "Permiten publicar el sistema de gestión y mantener el repositorio público con el JSON del proyecto.",
                "owner": "Desarrollo"
            }
        ],
        "limitations": [
            {
                "id": "LIM-01",
                "name": "Restricciones de AWS Academy",
                "impact": "El entorno AWS Academy restringe la administración de IAM, CloudTrail y el cifrado nativo de EBS.",
                "mitigation": "Aplicar identidad, MFA, cifrado LUKS y auditoría a nivel de sistema operativo, complementados con Security Groups."
            },
            {
                "id": "LIM-02",
                "name": "Base de datos sin salida permanente a Internet",
                "impact": "La instalación y actualización de paquetes en BD-08 requiere una salida temporal controlada.",
                "mitigation": "Usar salida temporal solo para mantenimiento y retirar la ruta antes de la validación final; adjuntar tabla de rutas y prueba fallida."
            },
            {
                "id": "LIM-03",
                "name": "Una zona de disponibilidad",
                "impact": "La caída de la zona puede afectar simultáneamente a las dos instancias.",
                "mitigation": "Justificar la zona elegida, mantener respaldos y snapshots y documentar el riesgo residual."
            },
            {
                "id": "LIM-04",
                "name": "Apertura manual del volumen LUKS",
                "impact": "Tras reiniciar BD-08, el volumen cifrado puede requerir apertura manual antes de ejecutar respaldos.",
                "mitigation": "Documentar el procedimiento de apertura y verificar el montaje antes de ejecutar el cron diario."
            }
        ]
    },
    "cloud": {
        "selectedProvider": "AWS",
        "justification": "AWS es el proveedor seleccionado y permite implementar RF-01/RF-02 y RNF-01/RNF-02 con EC2, VPC, SG y MariaDB. Las restricciones de AWS Academy se gestionan a nivel SO. La selección económica queda pendiente de cotizaciones equivalentes.",
        "alternatives": [
            {
                "id": "CLOUD-AWS",
                "provider": "AWS",
                "services": "EC2, VPC, Security Groups, EBS; MariaDB autogestionado en EC2",
                "security": "SG con mínimo privilegio; controles de SO y aplicación; IAM, CloudTrail y cifrado nativo de EBS están restringidos en AWS Academy.",
                "availability": "Zona de disponibilidad seleccionada y respaldos/snapshots; justificar la AZ y limitaciones del entorno Academy.",
                "cost": "",
                "currency": "USD/mes",
                "sourceUrl": "https://calculator.aws/",
                "quoteDate": "",
                "benefits": "Integración directa con AWS Academy y arquitectura solicitada.",
                "limitations": "Restricciones de la cuenta Academy; capacidades no disponibles deben compensarse a nivel SO.",
                "risks": "Dependencia de la cuenta académica y límites de servicios.",
                "status": "Referencia inicial"
            },
            {
                "id": "CLOUD-AZURE",
                "provider": "Microsoft Azure",
                "services": "Azure Virtual Machines, Virtual Network, Network Security Groups, Managed Disks",
                "security": "NSG, controles de identidad, cifrado y monitoreo según servicio y plan.",
                "availability": "Zonas de disponibilidad y opciones de backup según región/servicio.",
                "cost": "",
                "currency": "USD/mes",
                "sourceUrl": "https://azure.microsoft.com/pricing/calculator/",
                "quoteDate": "",
                "benefits": "Servicios equivalentes para cómputo, red y almacenamiento.",
                "limitations": "La estimación debe usar región, tamaños y retención equivalentes.",
                "risks": "Variación de costos y diferencias de operación.",
                "status": "Referencia inicial"
            },
            {
                "id": "CLOUD-GCP",
                "provider": "Google Cloud Platform",
                "services": "Compute Engine, VPC, firewall rules, Persistent Disk",
                "security": "Reglas de firewall, IAM y controles de SO/aplicación.",
                "availability": "Zonas y opciones de backup según arquitectura.",
                "cost": "",
                "currency": "USD/mes",
                "sourceUrl": "https://cloud.google.com/products/calculator",
                "quoteDate": "",
                "benefits": "Servicios equivalentes de cómputo y red.",
                "limitations": "Comparar configuración equivalente y costos de transferencia/almacenamiento.",
                "risks": "Complejidad de migración y costos variables.",
                "status": "Referencia inicial"
            }
        ]
    },
    "controls": [
        {
            "id": "NIST-1",
            "code": "AC-2",
            "title": "Gestion de cuentas",
            "risk": "Cuentas no autorizadas o huérfanas",
            "application": "Usuarios y grupos funcionales, /srv/ti3062-08 y directorios personales",
            "layer": "Identidad",
            "requirement": "RNF-01",
            "status": "Implementado",
            "justification": "Usuarios admin08, dev08 y audit08, asociados a los grupos administracion08, desarrollo08 y auditoria08 en ambas instancias.",
            "evidence": ""
        },
        {
            "id": "NIST-2",
            "code": "AC-3",
            "title": "Control de acceso",
            "risk": "Acceso indebido a datos y funciones",
            "application": "Apache/PHP, MariaDB y app08",
            "layer": "Aplicación",
            "requirement": "RF-01 / RF-02",
            "status": "Implementado",
            "justification": "La aplicación PHP se limita al registro y listado de incidentes; MariaDB permite SELECT e INSERT a app08@10.8.1.10.",
            "evidence": ""
        },
        {
            "id": "NIST-3",
            "code": "AC-6",
            "title": "Menor privilegio",
            "risk": "Exceso de permisos en usuarios y servicios",
            "application": "app08, sudoers y grupos",
            "layer": "Identidad",
            "requirement": "RNF-01",
            "status": "Implementado",
            "justification": "app08 tiene SELECT en categorias y estados y SELECT/INSERT en incidentes, sin ALL ni acceso global.",
            "evidence": ""
        },
        {
            "id": "NIST-4",
            "code": "AC-17",
            "title": "Acceso remoto",
            "risk": "Acceso remoto no controlado",
            "application": "SSH, ProxyJump y UFW",
            "layer": "Identidad",
            "requirement": "RNF-01",
            "status": "Implementado",
            "justification": "SSH exige llaves ED25519, rechaza root y contraseñas y usa AllowGroups; WEB-08 actua como bastion.",
            "evidence": ""
        },
        {
            "id": "NIST-5",
            "code": "IA-2",
            "title": "Identificacion y autenticacion",
            "risk": "Suplantación de identidad",
            "application": "Cuentas admin08, dev08 y audit08",
            "layer": "Identidad",
            "requirement": "RNF-01",
            "status": "Implementado",
            "justification": "Los usuarios definitivos se autentican por llave ED25519; el usuario ubuntu fue retirado.",
            "evidence": ""
        },
        {
            "id": "NIST-6",
            "code": "IA-2(1)",
            "title": "MFA para acceso privilegiado",
            "risk": "Compromiso de credenciales administrativas",
            "application": "PAM y SSH en ambas instancias",
            "layer": "Identidad",
            "requirement": "RNF-01",
            "status": "Implementado",
            "justification": "Google Authenticator y PAM requieren TOTP a administracion08 mediante Match Group.",
            "evidence": ""
        },
        {
            "id": "NIST-7",
            "code": "IA-5",
            "title": "Gestion de autenticadores",
            "risk": "Credenciales débiles o expuestas",
            "application": "Llaves SSH y app.ini externo",
            "layer": "Identidad",
            "requirement": "RNF-01",
            "status": "Parcial",
            "justification": "Se usan llaves ED25519 protegidas y secretos app08 fuera del repositorio. La clave MariaDB anterior requiere rotacion.",
            "evidence": ""
        },
        {
            "id": "NIST-8",
            "code": "AU-2",
            "title": "Eventos auditables",
            "risk": "Falta de trazabilidad de eventos críticos",
            "application": "auditd, auth.log y reglas 50-ti3062",
            "layer": "Aplicación",
            "requirement": "RNF-01",
            "status": "Implementado",
            "justification": "auditd registra sudo, identidades, sudoers y configuracion SSH en ambas instancias.",
            "evidence": ""
        },
        {
            "id": "NIST-9",
            "code": "AU-3",
            "title": "Contenido de registros",
            "risk": "Registros insuficientes para investigar",
            "application": "auditd y logs SSH",
            "layer": "Aplicación",
            "requirement": "RNF-01",
            "status": "Parcial",
            "justification": "Los eventos auditd y SSH deben conservar actor, fecha, evento y resultado; falta formalizar la revision documental.",
            "evidence": ""
        },
        {
            "id": "NIST-10",
            "code": "AU-6",
            "title": "Revision y analisis",
            "risk": "Eventos sospechosos no detectados",
            "application": "Procedimiento de revision y evidencias",
            "layer": "Aplicación",
            "requirement": "RNF-01",
            "status": "Pendiente",
            "justification": "auditd y los eventos autenticados fueron observados; la revision periodica formal sigue pendiente.",
            "evidence": ""
        },
        {
            "id": "NIST-11",
            "code": "AU-8",
            "title": "Marcas de tiempo",
            "risk": "Tiempos inconsistentes en auditoría",
            "application": "Reloj del sistema y logs",
            "layer": "Aplicación",
            "requirement": "RNF-01",
            "status": "Pendiente",
            "justification": "La sincronizacion horaria no fue documentada como un resultado verificable en el alcance disponible.",
            "evidence": ""
        },
        {
            "id": "NIST-12",
            "code": "AU-12",
            "title": "Generacion de registros",
            "risk": "Operaciones críticas no registradas",
            "application": "auditd",
            "layer": "Aplicación",
            "requirement": "RNF-01",
            "status": "Implementado",
            "justification": "Las reglas sudo_exec, identity, sudo_config y ssh_config generan eventos auditados.",
            "evidence": ""
        },
        {
            "id": "NIST-13",
            "code": "CM-2",
            "title": "Configuracion base",
            "risk": "Desviación de configuración segura",
            "application": "EC2, Ubuntu y configuracion inicial",
            "layer": "Proveedor",
            "requirement": "RNF-01",
            "status": "Implementado",
            "justification": "Ubuntu 24.04, AMI EC2, instancias t3.micro y configuracion inicial quedan documentados como base.",
            "evidence": ""
        },
        {
            "id": "NIST-14",
            "code": "CM-6",
            "title": "Parametros de configuracion",
            "risk": "Configuraciones inseguras",
            "application": "Archivos 00-hardening, PAM y UFW",
            "layer": "Aplicación",
            "requirement": "RNF-01",
            "status": "Implementado",
            "justification": "Se aplicaron parametros concretos en SSH, PAM, UFW, MariaDB y auditd.",
            "evidence": ""
        },
        {
            "id": "NIST-15",
            "code": "CM-7",
            "title": "Funcionalidad minima",
            "risk": "Servicios/puertos innecesarios",
            "application": "SG, UFW y servicios activos",
            "layer": "Red",
            "requirement": "RNF-01",
            "status": "Implementado",
            "justification": "Se mantienen solo servicios necesarios y puertos publicados por SG y UFW.",
            "evidence": ""
        },
        {
            "id": "NIST-16",
            "code": "SC-7",
            "title": "Proteccion de limites",
            "risk": "Exposición de BD a Internet",
            "application": "VPC, rutas, SG y UFW",
            "layer": "Red",
            "requirement": "RNF-02",
            "status": "Implementado",
            "justification": "VPC separa subred publica y privada; BD no tiene IP publica y MariaDB solo acepta trafico interno autorizado.",
            "evidence": ""
        },
        {
            "id": "NIST-17",
            "code": "SC-8",
            "title": "Protección de transmisión",
            "risk": "Exposición de datos en tránsito",
            "application": "HTTPS/TLS y conexión interna a BD",
            "layer": "Aplicación",
            "requirement": "RNF-01",
            "status": "Por validar",
            "justification": "En SGISI-08 el control se relaciona con HTTPS/TLS y conexión interna a BD. Mitiga Exposición de datos en tránsito; su estado depende de la evidencia adjunta.",
            "evidence": ""
        },
        {
            "id": "NIST-18",
            "code": "SC-13",
            "title": "Proteccion criptografica",
            "risk": "Datos sensibles sin protección criptográfica",
            "application": "SSH y acceso al sistema",
            "layer": "Aplicación",
            "requirement": "RNF-01",
            "status": "Parcial",
            "justification": "SSH protege la administracion y las conexiones; TLS real de la aplicacion permanece pendiente.",
            "evidence": ""
        },
        {
            "id": "NIST-19",
            "code": "CP-2",
            "title": "Plan de continuidad",
            "risk": "Interrupción prolongada del servicio",
            "application": "BD-08 y almacenamiento",
            "layer": "Proveedor",
            "requirement": "RNF-02",
            "status": "Pendiente",
            "justification": "Existe una topologia y respaldo LUKS; falta backup automatizado y restauracion probada.",
            "evidence": ""
        },
        {
            "id": "NIST-20",
            "code": "CP-9",
            "title": "Respaldo del sistema",
            "risk": "Pérdida de datos ante falla",
            "application": "BD-08 y AWS EBS",
            "layer": "Proveedor",
            "requirement": "RNF-02",
            "status": "Pendiente",
            "justification": "Los respaldos automaticos de MariaDB y snapshots no estan configurados ni probados.",
            "evidence": ""
        },
        {
            "id": "NIST-21",
            "code": "CP-10",
            "title": "Recuperacion",
            "risk": "Restauración fallida o incompleta",
            "application": "MariaDB y volumenes",
            "layer": "Proveedor",
            "requirement": "RNF-02",
            "status": "Pendiente",
            "justification": "No existe restauracion probada ni procedimiento de recuperacion documentado con resultado real.",
            "evidence": ""
        },
        {
            "id": "NIST-22",
            "code": "SI-4",
            "title": "Monitoreo del sistema",
            "risk": "Actividad anómala no detectada",
            "application": "Logs, alertas y revisión de eventos",
            "layer": "Aplicación",
            "requirement": "RNF-01",
            "status": "Por validar",
            "justification": "Los logs SSH, sudo y auditd permiten revisar actividad anómala.",
            "evidence": ""
        },
        {
            "id": "NIST-23",
            "code": "SI-10",
            "title": "Validacion de informacion",
            "risk": "Entradas maliciosas o inválidas",
            "application": "Formulario PHP y PDO",
            "layer": "Aplicación",
            "requirement": "RF-01",
            "status": "Parcial",
            "justification": "PHP usa validaciones y consultas preparadas; el despliegue AWS definitivo aun esta pendiente.",
            "evidence": ""
        },
        {
            "id": "NIST-24",
            "code": "PE-2",
            "title": "Acceso fisico",
            "risk": "Acceso físico no autorizado al entorno cloud",
            "application": "Responsabilidad compartida AWS",
            "layer": "Proveedor",
            "requirement": "RNF-01",
            "status": "Proveedor",
            "justification": "AWS es responsable de la seguridad fisica del data center; fuera del control directo del proyecto.",
            "evidence": ""
        },
        {
            "id": "NIST-AC-5",
            "code": "AC-5",
            "title": "Separación de funciones",
            "risk": "Acumulación de privilegios",
            "application": "Grupos funcionales y /srv/ti3062-08",
            "layer": "Identidad",
            "requirement": "RNF-04",
            "status": "Implementado",
            "justification": "Los grupos administrativos, desarrollo y auditoría tienen funciones y directorios separados; las pruebas rechazaron acceso cruzado.",
            "evidence": ""
        },
        {
            "id": "NIST-AC-7",
            "code": "AC-7",
            "title": "Control de intentos",
            "risk": "Fuerza bruta",
            "application": "/etc/ssh/sshd_config.d/00-ti3062-hardening.conf",
            "layer": "Identidad",
            "requirement": "RNF-04",
            "status": "Parcial",
            "justification": "SSH limita MaxAuthTries a 3 y LoginGraceTime a 60 segundos.",
            "evidence": ""
        },
        {
            "id": "NIST-AC-12",
            "code": "AC-12",
            "title": "Terminación de sesión",
            "risk": "Sesiones abandonadas",
            "application": "Sesiones PHP; ClientAlive detecta conexiones SSH no responsivas, no inactividad humana",
            "layer": "Identidad",
            "requirement": "RNF-08",
            "status": "Por validar",
            "justification": "En SGISI-08 el control se relaciona con Sesiones PHP; ClientAlive detecta conexiones SSH no responsivas, no inactividad humana. Mitiga Sesiones abandonadas; su estado depende de la evidencia adjunta.",
            "evidence": ""
        },
        {
            "id": "NIST-IA-4",
            "code": "IA-4",
            "title": "Gestión de identificadores",
            "risk": "Identidades ambiguas",
            "application": "Usuarios individuales y sufijo 08",
            "layer": "Identidad",
            "requirement": "RNF-04",
            "status": "Por validar",
            "justification": "En SGISI-08 el control se relaciona con Usuarios individuales y sufijo 08. Mitiga Identidades ambiguas; su estado depende de la evidencia adjunta.",
            "evidence": ""
        },
        {
            "id": "NIST-IA-3",
            "code": "IA-3",
            "title": "Identificación y autenticación de dispositivos",
            "risk": "Identidad duplicada",
            "application": "Machine-id y claves host distintas tras AMI",
            "layer": "Identidad",
            "requirement": "RNF-04",
            "status": "Por validar",
            "justification": "En SGISI-08 el control se relaciona con Machine-id y claves host distintas tras AMI. Mitiga Identidad duplicada; su estado depende de la evidencia adjunta.",
            "evidence": ""
        },
        {
            "id": "NIST-AU-9",
            "code": "AU-9",
            "title": "Protección de información de auditoría",
            "risk": "Alteración de registros",
            "application": "Permisos de logs; revisión pendiente",
            "layer": "Aplicación",
            "requirement": "RNF-05",
            "status": "Por validar",
            "justification": "En SGISI-08 el control se relaciona con Permisos de logs; revisión pendiente. Mitiga Alteración de registros; su estado depende de la evidencia adjunta.",
            "evidence": ""
        },
        {
            "id": "NIST-AU-11",
            "code": "AU-11",
            "title": "Retención de registros de auditoría",
            "risk": "Pérdida de historial",
            "application": "Política de rotación/retención por definir",
            "layer": "Aplicación",
            "requirement": "RNF-05",
            "status": "Por validar",
            "justification": "En SGISI-08 el control se relaciona con Política de rotación/retención por definir. Mitiga Pérdida de historial; su estado depende de la evidencia adjunta.",
            "evidence": ""
        },
        {
            "id": "NIST-CM-3",
            "code": "CM-3",
            "title": "Control de cambios",
            "risk": "Cambios sin trazabilidad",
            "application": "Bitácora y Git",
            "layer": "Aplicación",
            "requirement": "RF-03",
            "status": "Por validar",
            "justification": "En SGISI-08 el control se relaciona con Bitácora y Git. Mitiga Cambios sin trazabilidad; su estado depende de la evidencia adjunta.",
            "evidence": ""
        },
        {
            "id": "NIST-CM-5",
            "code": "CM-5",
            "title": "Control de cambios",
            "risk": "Cambios no autorizados",
            "application": "Archivos de configuracion",
            "layer": "Aplicación",
            "requirement": "RNF-04",
            "status": "Implementado",
            "justification": "Los archivos SSH, PAM, sudoers y auditd siguen ubicaciones identificables y fueron validados localmente.",
            "evidence": ""
        },
        {
            "id": "NIST-CM-8",
            "code": "CM-8",
            "title": "Inventario de componentes",
            "risk": "Activos sin registro",
            "application": "Inventario EC2/VPC/EBS y servicios",
            "layer": "Aplicación",
            "requirement": "RF-03",
            "status": "Por validar",
            "justification": "En SGISI-08 el control se relaciona con Inventario EC2/VPC/EBS y servicios. Mitiga Activos sin registro; su estado depende de la evidencia adjunta.",
            "evidence": ""
        },
        {
            "id": "NIST-SC-28",
            "code": "SC-28",
            "title": "Proteccion en reposo",
            "risk": "Lectura de respaldo perdido",
            "application": "/dev/nvme1n1, LUKS2 y montajes",
            "layer": "Proveedor",
            "requirement": "RNF-10",
            "status": "Implementado",
            "justification": "Ambas instancias tienen volumenes LUKS2 de 5 GiB probados; la apertura sigue siendo manual.",
            "evidence": ""
        },
        {
            "id": "NIST-SC-12",
            "code": "SC-12",
            "title": "Establecimiento y gestión de claves",
            "risk": "Pérdida de claves",
            "application": "Custodia de passphrases LUKS; recuperación pendiente",
            "layer": "Red",
            "requirement": "RNF-10",
            "status": "Por validar",
            "justification": "En SGISI-08 el control se relaciona con Custodia de passphrases LUKS; recuperación pendiente. Mitiga Pérdida de claves; su estado depende de la evidencia adjunta.",
            "evidence": ""
        },
        {
            "id": "NIST-SI-2",
            "code": "SI-2",
            "title": "Correccion de fallas",
            "risk": "Software vulnerable",
            "application": "Actualizacion de paquetes",
            "layer": "Proveedor",
            "requirement": "RNF-08",
            "status": "Parcial",
            "justification": "Las actualizaciones iniciales no cuentan con un proceso de mantenimiento futuro documentado y comprobado.",
            "evidence": ""
        },
        {
            "id": "NIST-SI-7",
            "code": "SI-7",
            "title": "Integridad de software e información",
            "risk": "Alteración de código o datos",
            "application": "Git, integridad de respaldo y permisos; verificar",
            "layer": "Aplicación",
            "requirement": "RNF-08",
            "status": "Por validar",
            "justification": "En SGISI-08 el control se relaciona con Git, integridad de respaldo y permisos; verificar. Mitiga Alteración de código o datos; su estado depende de la evidencia adjunta.",
            "evidence": ""
        },
        {
            "id": "NIST-RA-3",
            "code": "RA-3",
            "title": "Evaluación de riesgos",
            "risk": "Riesgos no identificados",
            "application": "Matriz de riesgos residuales",
            "layer": "Aplicación",
            "requirement": "RF-03",
            "status": "Por validar",
            "justification": "En SGISI-08 el control se relaciona con Matriz de riesgos residuales. Mitiga Riesgos no identificados; su estado depende de la evidencia adjunta.",
            "evidence": ""
        },
        {
            "id": "NIST-RA-5",
            "code": "RA-5",
            "title": "Monitoreo y escaneo de vulnerabilidades",
            "risk": "Puertos o fallas no detectados",
            "application": "nmap autorizado, revisión de paquetes",
            "layer": "Aplicación",
            "requirement": "RNF-07",
            "status": "Por validar",
            "justification": "En SGISI-08 el control se relaciona con nmap autorizado, revisión de paquetes. Mitiga Puertos o fallas no detectados; su estado depende de la evidencia adjunta.",
            "evidence": ""
        },
        {
            "id": "NIST-CA-2",
            "code": "CA-2",
            "title": "Evaluaciones de controles",
            "risk": "Controles ineficaces",
            "application": "P1–P8 y pruebas adicionales",
            "layer": "Aplicación",
            "requirement": "RF-03",
            "status": "Por validar",
            "justification": "En SGISI-08 el control se relaciona con P1–P8 y pruebas adicionales. Mitiga Controles ineficaces; su estado depende de la evidencia adjunta.",
            "evidence": ""
        },
        {
            "id": "NIST-CA-5",
            "code": "CA-5",
            "title": "Plan de acción e hitos",
            "risk": "Hallazgos sin tratamiento",
            "application": "Acciones de mejora y planificación",
            "layer": "Aplicación",
            "requirement": "RF-03",
            "status": "Por validar",
            "justification": "En SGISI-08 el control se relaciona con Acciones de mejora y planificación. Mitiga Hallazgos sin tratamiento; su estado depende de la evidencia adjunta.",
            "evidence": ""
        },
        {
            "id": "NIST-CA-7",
            "code": "CA-7",
            "title": "Monitoreo continuo",
            "risk": "Desviaciones posteriores",
            "application": "Revisión periódica propuesta de auditd y disponibilidad",
            "layer": "Aplicación",
            "requirement": "RNF-05",
            "status": "Por validar",
            "justification": "En SGISI-08 el control se relaciona con Revisión periódica propuesta de auditd y disponibilidad. Mitiga Desviaciones posteriores; su estado depende de la evidencia adjunta.",
            "evidence": ""
        },
        {
            "id": "NIST-SA-11",
            "code": "SA-11",
            "title": "Pruebas y evaluación del desarrollador",
            "risk": "Errores funcionales o de seguridad",
            "application": "Validación de entrada, consultas preparadas y pruebas de registro/listado",
            "layer": "Aplicación",
            "requirement": "RNF-11",
            "status": "Por validar",
            "justification": "En SGISI-08 las pruebas desarrollador deben verificar validación de entrada y consultas preparadas PDO sin exigir privilegios adicionales.",
            "evidence": ""
        },
        {
            "id": "NIST-SA-10",
            "code": "SA-10",
            "title": "Gestión de configuración del desarrollador",
            "risk": "Código sin control de versión",
            "application": "GitHub e historial progresivo",
            "layer": "Aplicación",
            "requirement": "RF-03",
            "status": "Por validar",
            "justification": "En SGISI-08 el control se relaciona con GitHub e historial progresivo. Mitiga Código sin control de versión; su estado depende de la evidencia adjunta.",
            "evidence": ""
        },
        {
            "id": "NIST-CP-4",
            "code": "CP-4",
            "title": "Pruebas del plan de contingencia",
            "risk": "Recuperación ineficaz",
            "application": "Restauración probada de respaldo",
            "layer": "Aplicación",
            "requirement": "RNF-06",
            "status": "Por validar",
            "justification": "En SGISI-08 el control se relaciona con Restauración probada de respaldo. Mitiga Recuperación ineficaz; su estado depende de la evidencia adjunta.",
            "evidence": ""
        },
        {
            "id": "NIST-IR-4",
            "code": "IR-4",
            "title": "Manejo de incidentes",
            "risk": "Respuesta desorganizada",
            "application": "Registro y clasificación de incidentes; proceso de respuesta pendiente",
            "layer": "Aplicación",
            "requirement": "RF-01",
            "status": "Por validar",
            "justification": "En SGISI-08 el control se relaciona con Registro y clasificación de incidentes; proceso de respuesta pendiente. Mitiga Respuesta desorganizada; su estado depende de la evidencia adjunta.",
            "evidence": ""
        },
        {
            "id": "NIST-IR-6",
            "code": "IR-6",
            "title": "Reporte de incidentes",
            "risk": "Incidentes no reportados",
            "application": "Formulario de reporte y proceso de comunicación",
            "layer": "Aplicación",
            "requirement": "RF-01",
            "status": "Por validar",
            "justification": "En SGISI-08 el control se relaciona con Formulario de reporte y proceso de comunicación. Mitiga Incidentes no reportados; su estado depende de la evidencia adjunta.",
            "evidence": ""
        },
        {
            "id": "NIST-PL-2",
            "code": "PL-2",
            "title": "Plan de seguridad del sistema",
            "risk": "Alcance de seguridad indefinido",
            "application": "Planificación, requisitos y PDF",
            "layer": "Aplicación",
            "requirement": "RF-03",
            "status": "Por validar",
            "justification": "En SGISI-08 el control se relaciona con Planificación, requisitos y PDF. Mitiga Alcance de seguridad indefinido; su estado depende de la evidencia adjunta.",
            "evidence": ""
        }
    ],
    "implementation": {
        "components": [
            {
                "id": "CMP-01",
                "name": "WEB-08 · Apache/PHP",
                "type": "Servidor de aplicación",
                "layer": "Aplicación",
                "role": "Publica el formulario de incidentes y consulta datos de MariaDB desde la subred pública.",
                "access": "TCP 80/443 público; SSH restringido por IP y bastión; validación PHP y PDO.",
                "requirement": "RF-01 / RF-02",
                "control": "AC-3 / SI-10",
                "status": "Desarrollo local realizado; despliegue AWS pendiente",
                "evidence": "Apache2 active/enabled; PHP 8.3.6 y pdo_mysql observados."
            },
            {
                "id": "CMP-02",
                "name": "Endpoint POST / · registro de incidentes",
                "type": "Endpoint de aplicación",
                "layer": "Aplicación",
                "role": "Recibe el formulario, valida campos y registra un incidente en MariaDB.",
                "access": "Método POST, token CSRF, validación de datos y PDO con consulta preparada; no expone credenciales.",
                "requirement": "RF-01 / RNF-01",
                "control": "AC-3 / SI-10 / SC-8",
                "status": "Código incluido · pendiente de despliegue",
                "evidence": "ec2-case-app/public/index.php"
            },
            {
                "id": "CMP-03",
                "name": "MariaDB · ti3062_08",
                "type": "Base de datos",
                "layer": "Red",
                "role": "Almacena categorias, estados e incidentes en ti3062_08.",
                "access": "bind-address 10.8.2.10:3306; acceso desde WEB-08 y usuario app08.",
                "requirement": "RNF-01 / RNF-02",
                "control": "AC-6 / SC-7",
                "status": "Configurado y probado localmente",
                "evidence": "Conexión WEB-08 → 10.8.2.10 observada."
            },
            {
                "id": "CMP-04",
                "name": "Usuario app08@10.8.1.10",
                "type": "Identidad de servicio",
                "layer": "Identidad",
                "role": "Identidad exclusiva utilizada por PHP para MariaDB.",
                "access": "SELECT categorias; SELECT estados; SELECT/INSERT incidentes; sin privilegios adicionales.",
                "requirement": "RNF-01",
                "control": "AC-2 / AC-6 / IA-5",
                "status": "Verificado",
                "evidence": "SHOW GRANTS y denegación de UPDATE, DELETE y mysql.user"
            },
            {
                "id": "CMP-05",
                "name": "Roles administración/desarrollo/auditoría",
                "type": "Roles funcionales",
                "layer": "Identidad",
                "role": "Separan administración, desarrollo y auditoría en ambas instancias.",
                "access": "Grupos administracion08, desarrollo08 y auditoria08; sudoers específicos.",
                "requirement": "RNF-01",
                "control": "AC-2 / AC-6",
                "status": "Implementado",
                "evidence": "Prueba permitida/denegada por directorio y visudo"
            },
            {
                "id": "CMP-06",
                "name": "Security Groups sg-web-08 / sg-bd-08",
                "type": "Control de red",
                "layer": "Red",
                "role": "Restringen publicación de WEB-08 y acceso interno a BD-08.",
                "access": "WEB 80/443 público y 22 por IP; BD 3306/22 desde sg-web-08.",
                "requirement": "RNF-02",
                "control": "SC-7",
                "status": "Configurado; pendiente de evidencia AWS",
                "evidence": ""
            }
        ],
        "architecture": {
            "vpc": "VPC-08",
            "vpcCidr": "10.8.0.0/16",
            "publicSubnet": "10.8.1.0/24",
            "privateSubnet": "10.8.2.0/24",
            "webHostname": "web-08",
            "dbHostname": "bd-08",
            "webIp": "10.8.1.10",
            "dbIp": "10.8.2.10",
            "region": "us-east-1",
            "az": "us-east-1a",
            "azJustification": "Ambas instancias se ubican en us-east-1a para reducir complejidad y latencia. Esta decisión es eficiente operativamente, pero introduce un riesgo residual ante una falla de la zona.",
            "internetGateway": "IGW-08",
            "privateNoInternet": true,
            "publicRouteTable": "rt-publica-08",
            "privateRouteTable": "rt-privada-08",
            "dnsVpcEnabled": true,
            "publicAutoAssignIp": false,
            "elasticIpKnown": "34.196.144.214",
            "elasticIpStatus": "Confirmada durante las pruebas del 10-12-2026"
        },
        "securityGroups": [
            {
                "id": "SG-01",
                "group": "web-sg-08",
                "tag": "sg-web-08",
                "protocol": "TCP",
                "port": "80, 443",
                "source": "0.0.0.0/0",
                "purpose": "HTTP/HTTPS público hacia web-08",
                "actualId": "",
                "status": "Configurado; pendiente de evidencia AWS",
                "evidence": ""
            },
            {
                "id": "SG-02",
                "group": "web-sg-08",
                "tag": "sg-web-08",
                "protocol": "TCP",
                "port": "22",
                "source": "IP autorizada de administración",
                "purpose": "SSH administrativo hacia web-08",
                "actualId": "",
                "status": "Configurado; pendiente de evidencia AWS",
                "evidence": ""
            },
            {
                "id": "SG-03",
                "group": "bd-sg-08",
                "tag": "sg-bd-08",
                "protocol": "TCP",
                "port": "3306",
                "source": "sg-web-08",
                "purpose": "MariaDB desde web-08",
                "actualId": "",
                "status": "Configurado; pendiente de evidencia AWS",
                "evidence": ""
            },
            {
                "id": "SG-04",
                "group": "bd-sg-08",
                "tag": "sg-bd-08",
                "protocol": "TCP",
                "port": "22",
                "source": "sg-web-08",
                "purpose": "SSH a BD solo desde WEB-08 como bastión",
                "actualId": "",
                "status": "Configurado; pendiente de evidencia AWS",
                "evidence": ""
            }
        ],
        "configurations": [
            {
                "id": "CFG-001",
                "date": "2026-12-09",
                "component": "Apache2",
                "server": "WEB-08",
                "role": "Desarrollo",
                "owner": "",
                "command": "sudo systemctl is-active apache2 && sudo systemctl is-enabled apache2",
                "filePath": "Servicio apache2",
                "description": "Apache2 reportado como active y enabled en la salida compartida.",
                "control": "CM-6",
                "evidence": "Pendiente de adjuntar captura en Evidencias",
                "status": "Aplicado"
            },
            {
                "id": "CFG-002",
                "date": "2026-12-09",
                "component": "PHP y extensiones MySQL",
                "server": "WEB-08",
                "role": "Desarrollo",
                "owner": "",
                "command": "php -v; php -m | grep -Ei 'PDO|mysqli|mysqlnd'",
                "filePath": "PHP 8.3 / módulos",
                "description": "PHP 8.3.6 y extensiones mysqli, mysqlnd, PDO y pdo_mysql presentes.",
                "control": "CM-6",
                "evidence": "Pendiente de adjuntar captura en Evidencias",
                "status": "Aplicado"
            },
            {
                "id": "CFG-003",
                "date": "2026-12-09",
                "component": "MariaDB",
                "server": "BD-08",
                "role": "Desarrollo",
                "owner": "",
                "command": "mariadb --version",
                "filePath": "MariaDB 10.11.14",
                "description": "Motor MariaDB 10.11.14 en Ubuntu 24.04.",
                "control": "CM-6",
                "evidence": "Pendiente de adjuntar captura en Evidencias",
                "status": "Aplicado"
            },
            {
                "id": "CFG-004",
                "date": "2026-12-09",
                "component": "Base de datos y tablas",
                "server": "BD-08",
                "role": "Desarrollo",
                "owner": "",
                "command": "SHOW TABLES; SELECT * FROM categorias; SELECT * FROM estados;",
                "filePath": "ti3062_08",
                "description": "Base de datos con tablas categorias, estados e incidentes; se cargaron 6 categorías y 5 estados.",
                "control": "AC-3",
                "evidence": "Pendiente de adjuntar captura en Evidencias",
                "status": "Aplicado"
            },
            {
                "id": "CFG-005",
                "date": "2026-12-09",
                "component": "Usuario de aplicación y permisos",
                "server": "BD-08",
                "role": "Desarrollo",
                "owner": "",
                "command": "SHOW GRANTS FOR 'app08'@'10.8.1.10';",
                "filePath": "MariaDB grants",
                "description": "Usuario app08 limitado al host 10.8.1.10; SELECT en categorias/estados y SELECT, INSERT en incidentes. No tiene privilegios globales.",
                "control": "AC-6",
                "evidence": "Pendiente de adjuntar captura en Evidencias",
                "status": "Aplicado"
            },
            {
                "id": "CFG-006",
                "date": "2026-12-09",
                "component": "Conectividad WEB → BD",
                "server": "WEB-08 / BD-08",
                "role": "Auditoría",
                "owner": "",
                "command": "SELECT USER(), CURRENT_USER(), DATABASE(); SHOW TABLES;",
                "filePath": "Conexión MariaDB remota",
                "description": "Conexión desde web-08 a 10.8.2.10:3306 con app08; CURRENT_USER() resolvió app08@10.8.1.10 y base ti3062_08.",
                "control": "SC-7 / AC-3",
                "evidence": "Pendiente de adjuntar captura en Evidencias",
                "status": "Aplicado"
            },
            {
                "id": "CFG-007",
                "date": "2026-12-09",
                "component": "Verificación de privilegios mínimos",
                "server": "BD-08",
                "role": "Auditoría",
                "owner": "",
                "command": "SHOW GRANTS FOR 'app08'@'10.8.1.10';",
                "filePath": "MariaDB grants",
                "description": "Se verificaron SELECT en categorías y estados, y SELECT/INSERT en incidentes. Sin privilegios adicionales.",
                "control": "AC-6",
                "evidence": "Pendiente de adjuntar captura en Evidencias",
                "status": "Aplicado"
            },
            {
                "id": "CFG-008",
                "date": "2026-12-09",
                "component": "Rollback de transacción de prueba",
                "server": "BD-08",
                "role": "Auditoría",
                "owner": "",
                "command": "ROLLBACK; SELECT COUNT(*) FROM incidentes;",
                "filePath": "Validación de inserción",
                "description": "La transacción de prueba fue revertida y el conteo de incidentes volvió a 0.",
                "control": "AU-12",
                "evidence": "Pendiente de adjuntar captura en Evidencias",
                "status": "Aplicado"
            },
            {
                "id": "CFG-009",
                "date": "",
                "component": "VPC y rutas",
                "server": "AWS / VPC",
                "role": "Administración",
                "owner": "Carlos",
                "command": "Consola AWS; inspección de tablas y asociaciones",
                "filePath": "",
                "description": "VPC-08, IGW-08, pública 10.8.1.0/24 y privada 10.8.2.0/24 local-only.",
                "control": "SC-7",
                "evidence": "",
                "status": "Por validar"
            },
            {
                "id": "CFG-010",
                "date": "",
                "component": "Firewall UFW",
                "server": "WEB-08",
                "role": "Administración",
                "owner": "Carlos",
                "command": "sudo ufw status verbose",
                "filePath": "",
                "description": "80/443 abiertos; SSH limitado a IP de administración.",
                "control": "SC-7",
                "evidence": "",
                "status": "Por validar"
            },
            {
                "id": "CFG-011",
                "date": "",
                "component": "Firewall UFW",
                "server": "BD-08",
                "role": "Administración",
                "owner": "Carlos",
                "command": "sudo ufw status verbose",
                "filePath": "",
                "description": "22 y 3306 solo desde 10.8.1.10.",
                "control": "SC-7",
                "evidence": "",
                "status": "Por validar"
            },
            {
                "id": "CFG-012",
                "date": "",
                "component": "LUKS2 adicional",
                "server": "WEB-08",
                "role": "Administración",
                "owner": "Carlos",
                "command": "sudo cryptsetup status luks-web-08; findmnt /datos-seguros",
                "filePath": "",
                "description": "Volumen 5 GiB ext4, cerrado y reabierto con archivo recuperado.",
                "control": "SC-28",
                "evidence": "",
                "status": "Por validar"
            },
            {
                "id": "CFG-013",
                "date": "",
                "component": "LUKS2 respaldos",
                "server": "BD-08",
                "role": "Administración",
                "owner": "Carlos",
                "command": "sudo cryptsetup status luks-bd-08; findmnt /respaldos",
                "filePath": "",
                "description": "Volumen 5 GiB ext4, cerrado y reabierto con archivo recuperado.",
                "control": "SC-28",
                "evidence": "",
                "status": "Por validar"
            },
            {
                "id": "CFG-014",
                "date": "",
                "component": "Identidades y sudoers",
                "server": "WEB-08",
                "role": "Administración",
                "owner": "Carlos",
                "command": "getent group; sudo visudo -c",
                "filePath": "",
                "description": "admin08, dev08, audit08; grupos funcionales y directorios 2770; ubuntu retirado.",
                "control": "AC-2 / AC-5 / AC-6",
                "evidence": "",
                "status": "Por validar"
            },
            {
                "id": "CFG-015",
                "date": "",
                "component": "SSH y MFA",
                "server": "WEB-08",
                "role": "Administración",
                "owner": "Carlos",
                "command": "sudo sshd -t; sudo sshd -T",
                "filePath": "",
                "description": "Llaves ED25519, root/password no, MaxAuthTries 3, MaxSessions 2, Match Group con TOTP.",
                "control": "IA-2(1) / AC-17",
                "evidence": "",
                "status": "Por validar"
            },
            {
                "id": "CFG-016",
                "date": "",
                "component": "Auditoría",
                "server": "WEB-08",
                "role": "Administración",
                "owner": "Carlos",
                "command": "sudo auditctl -l; sudo ausearch -m USER_CMD -ua 1002 -ts recent -i",
                "filePath": "",
                "description": "Seis reglas y denegación de sudo registrada.",
                "control": "AU-2 / AU-12",
                "evidence": "",
                "status": "Por validar"
            },
            {
                "id": "CFG-017",
                "date": "",
                "component": "Identidades y sudoers",
                "server": "BD-08",
                "role": "Administración",
                "owner": "Carlos",
                "command": "getent group; sudo visudo -c",
                "filePath": "",
                "description": "admin08, dev08, audit08; grupos funcionales y directorios 2770; ubuntu retirado.",
                "control": "AC-2 / AC-5 / AC-6",
                "evidence": "",
                "status": "Por validar"
            },
            {
                "id": "CFG-018",
                "date": "",
                "component": "SSH y MFA",
                "server": "BD-08",
                "role": "Administración",
                "owner": "Carlos",
                "command": "sudo sshd -t; sudo sshd -T",
                "filePath": "",
                "description": "Llaves ED25519, root/password no, MaxAuthTries 3, MaxSessions 2, Match Group con TOTP.",
                "control": "IA-2(1) / AC-17",
                "evidence": "",
                "status": "Por validar"
            },
            {
                "id": "CFG-019",
                "date": "",
                "component": "Auditoría",
                "server": "BD-08",
                "role": "Administración",
                "owner": "Carlos",
                "command": "sudo auditctl -l; sudo ausearch -m USER_CMD -ua 1002 -ts recent -i",
                "filePath": "",
                "description": "Seis reglas y denegación de sudo registrada.",
                "control": "AU-2 / AU-12",
                "evidence": "",
                "status": "Por validar"
            }
        ],
        "availability": [
            {
                "id": "AV-1",
                "type": "Zona de disponibilidad",
                "description": "us-east-1a; riesgo de AZ única",
                "frequency": "Por definir",
                "storage": "AWS",
                "restoreTest": "",
                "status": "Pendiente",
                "evidence": ""
            },
            {
                "id": "AV-2",
                "type": "Backup automatizado",
                "description": "Cron diario propuesto; falta instalar y ejecutar",
                "frequency": "Diaria",
                "storage": "/respaldos/mariadb",
                "restoreTest": "",
                "status": "Pendiente",
                "evidence": ""
            },
            {
                "id": "AV-3",
                "type": "Restauración",
                "description": "Probar en esquema separado",
                "frequency": "Por definir",
                "storage": "BD-08",
                "restoreTest": "",
                "status": "Pendiente",
                "evidence": ""
            },
            {
                "id": "AV-4",
                "type": "Snapshot WEB-08",
                "description": "Pendiente snapshot final de volúmenes",
                "frequency": "Por definir",
                "storage": "EBS",
                "restoreTest": "",
                "status": "Pendiente",
                "evidence": ""
            },
            {
                "id": "AV-5",
                "type": "Snapshot BD-08",
                "description": "Pendiente snapshot final de volúmenes",
                "frequency": "Por definir",
                "storage": "EBS",
                "restoreTest": "",
                "status": "Pendiente",
                "evidence": ""
            }
        ]
    },
    "hardening": {
        "web": [
            [
                "Identidades y grupos",
                "admin08, dev08 y audit08; administracion08, desarrollo08 y auditoria08; UID/GID 1001/1002/1003."
            ],
            [
                "Directorios por rol",
                "root:grupo funcional con 2770 en administración, desarrollo y auditoría; personales 750."
            ],
            [
                "Sudoers",
                "Administración con privilegios administrativos; Desarrollo y Auditoría con comandos específicos; sin ALL."
            ],
            [
                "Llaves ED25519",
                "Seis llaves independientes protegidas con passphrase; privadas fuera del repositorio."
            ],
            [
                "SSH endurecido",
                "Root, contraseña y reenvíos deshabilitados; AllowGroups; MaxAuthTries 3; MaxSessions 2."
            ],
            [
                "MFA TOTP",
                "Google Authenticator y PAM; Match Group administracion08 exige llave pública y teclado PAM."
            ],
            [
                "Bastión SSH",
                "Reenvío TCP local hacia 10.8.2.10:22 habilitado para ProxyJump."
            ],
            [
                "EC2 Instance Connect",
                "Deshabilitado a nivel del servicio SSH; usuario ubuntu eliminado."
            ],
            [
                "Firewall UFW",
                "Entrante denegado y saliente permitido; 22 desde administración, 80/443 públicos."
            ],
            [
                "auditd",
                "Reglas 50-ti3062.rules cargadas; sudo, identidad, sudoers y sshd_config auditados."
            ],
            [
                "Cifrado LUKS",
                "Volumen gp3 de 5 GiB, LUKS2 en /dev/nvme1n1, mapeado como luks-web-08 en /datos-seguros."
            ],
            [
                "Actualizaciones",
                "Actualización inicial realizada; mantenimiento futuro por definir."
            ]
        ],
        "db": [
            [
                "Identidades y grupos",
                "admin08, dev08 y audit08; administracion08, desarrollo08 y auditoria08; UID/GID 1001/1002/1003."
            ],
            [
                "Directorios por rol",
                "root:grupo funcional con 2770 en administración, desarrollo y auditoría; personales 750."
            ],
            [
                "Sudoers",
                "Administración con privilegios administrativos; Desarrollo y Auditoría con comandos específicos; sin ALL."
            ],
            [
                "Llaves ED25519",
                "Llave independiente por usuario protegido con passphrase; privadas fuera del repositorio."
            ],
            [
                "SSH endurecido",
                "Root, contraseña y reenvíos deshabilitados; AllowGroups; MaxAuthTries 3; MaxSessions 2."
            ],
            [
                "MFA TOTP",
                "Google Authenticator y PAM; Match Group administracion08 exige llave pública y segundo factor."
            ],
            [
                "Acceso por bastión",
                "TCP 22 recibido desde sg-web-08; reenvío TCP deshabilitado."
            ],
            [
                "EC2 Instance Connect",
                "Deshabilitado a nivel SSH; usuario ubuntu eliminado."
            ],
            [
                "Firewall UFW",
                "Entrante denegado y saliente permitido; 22 y 3306 desde 10.8.1.10."
            ],
            [
                "auditd",
                "Reglas 50-ti3062.rules cargadas; sudo, identidad, sudoers y sshd_config auditados."
            ],
            [
                "MariaDB",
                "bind-address 10.8.2.10, puerto 3306, motor 10.11.14 activo y habilitado."
            ],
            [
                "Usuario app08",
                "SELECT categorias; SELECT estados; SELECT/INSERT incidentes; sin ALL ni privilegios globales."
            ],
            [
                "Cifrado LUKS",
                "Volumen gp3 de 5 GiB, LUKS2 en /dev/nvme1n1, mapeado como luks-bd-08 en /respaldos."
            ],
            [
                "Respaldo MariaDB",
                "Backup diario con cron configurado y comprobado."
            ],
            [
                "Restauración",
                "Restauración SQL comprobada mediante CHECKSUM TABLE."
            ],
            [
                "Salida a Internet",
                "La subred privada solo conserva ruta local; no se permite salida permanente."
            ]
        ]
    },
    "evidence": [],
    "validation": {
        "tests": [
            {
                "id": "P1",
                "name": "Acceso a la aplicación desde Internet",
                "objective": "Comprobar acceso público y registro/listado reales.",
                "command": "Abrir http(s)://<IP_o_DNS>/; enviar un incidente y consultar el listado.",
                "expected": "El registro se inserta y aparece desde MariaDB.",
                "observed": "Pendiente de despliegue definitivo de PHP en AWS.",
                "status": "Pendiente",
                "control": "AC-3 / SC-8",
                "evidence": "",
                "requirement": "RF-01 / RF-02"
            },
            {
                "id": "P2",
                "name": "Ausencia de exposición pública de BD-08",
                "objective": "Comprobar que BD-08 no tiene IP pública ni puertos accesibles externamente.",
                "command": "Verificar IPv4 pública en consola EC2; nmap autorizado a BD si existiera destino público.",
                "expected": "BD-08 sin IP pública y sin puerto 22/3306 accesible desde Internet.",
                "observed": "BD-08 sin IP pública según la configuración registrada; falta adjuntar evidencia definitiva AWS.",
                "status": "Pendiente",
                "control": "SC-7",
                "evidence": "",
                "requirement": "RNF-02"
            },
            {
                "id": "P3",
                "name": "Conexión WEB-08 a BD-08",
                "objective": "Validar MariaDB y privilegios de app08 desde WEB-08.",
                "command": "mariadb -h 10.8.2.10 -P 3306 -u app08 -p ti3062_08",
                "expected": "Conexión desde WEB-08 con solo SELECT/INSERT necesarios.",
                "observed": "SELECT e INSERT autorizados; UPDATE, DELETE, mysql.user y tablas temporales rechazados. Resultado positivo de mínimo privilegio.",
                "status": "Pendiente de evidencia",
                "control": "AC-3 / AC-6 / SC-7",
                "evidence": "",
                "requirement": "RNF-01"
            },
            {
                "id": "P4",
                "name": "Salida a Internet desde BD-08",
                "objective": "Comprobar aislamiento de la subred privada.",
                "command": "ping -c 3 8.8.8.8; curl -m 5 https://aws.amazon.com",
                "expected": "Ping pierde paquetes y curl alcanza timeout.",
                "observed": "Ping con 100% de pérdida y curl con timeout desde BD-08.",
                "status": "Pendiente de evidencia",
                "control": "SC-7",
                "evidence": "",
                "requirement": "RNF-02"
            },
            {
                "id": "P5",
                "name": "SSH como root o con contraseña",
                "objective": "Comprobar rechazo de root y PasswordAuthentication.",
                "command": "ssh root@<host>; ssh -o PreferredAuthentications=password <usuario>@<host>",
                "expected": "Ambos intentos son rechazados en ambos servidores.",
                "observed": "Rechazo observado por contraseña y como root en WEB-08 y BD-08.",
                "status": "Pendiente de evidencia",
                "control": "AC-6 / IA-2 / IA-5",
                "evidence": "",
                "requirement": "RNF-01"
            },
            {
                "id": "P6",
                "name": "MFA administrativo sin TOTP",
                "objective": "Comprobar que administracion08 requiere segundo factor.",
                "command": "Intentar SSH administrativo omitiendo el codigo TOTP.",
                "expected": "Acceso rechazado sin TOTP y aceptado con llave mas TOTP.",
                "observed": "Acceso administrativo sin TOTP rechazado en ambos servidores.",
                "status": "Pendiente de evidencia",
                "control": "IA-2(1)",
                "evidence": "",
                "requirement": "RNF-01"
            },
            {
                "id": "P7",
                "name": "Comando no autorizado con sudo",
                "objective": "Comprobar mínimo privilegio y auditoría de denegación.",
                "command": "Ejecutar un comando fuera de la lista autorizada como usuario no administrador y revisar auditctl/ausearch.",
                "expected": "Comando denegado y evento USER_CMD registrado.",
                "observed": "dev08 fue denegado al ejecutar sudo /usr/bin/whoami; auditd registro USER_CMD res=failed en ambas instancias.",
                "status": "Pendiente de evidencia",
                "control": "AC-6 / AU-12",
                "evidence": "",
                "requirement": "RNF-01"
            },
            {
                "id": "P8",
                "name": "Lectura de volumen LUKS cerrado",
                "objective": "Comprobar cifrado en reposo y recuperación tras reapertura.",
                "command": "Comando/archivo registrado por verificar; comprobar contenedor cerrado y archivo inaccesible.",
                "expected": "Archivo inaccesible con contenedor cerrado y recuperado tras reapertura.",
                "observed": "Archivo cerrado inaccesible y recuperado tras desmontaje, cierre, reapertura y montaje.",
                "status": "Pendiente de evidencia",
                "control": "SC-28",
                "evidence": "",
                "requirement": "RNF-10"
            }
        ],
        "findings": [
            {
                "id": "H-01",
                "title": "Credencial de aplicación débil y expuesta",
                "classification": "Riesgo",
                "severity": "Alta",
                "impact": "Confidencialidad",
                "analysis": "La credencial utilizada en laboratorio no es apta para publicación.",
                "recommendation": "Rotar y almacenar fuera del código.",
                "reference": "RNF-01 / IA-5",
                "status": "Pendiente"
            }
        ]
    },
    "evaluation": {
        "cia": {
            "confidentiality": "La segmentación de red, los Security Groups, UFW, mínimo privilegio, MFA administrativo y cifrado LUKS2 de los volúmenes adicionales protegen la confidencialidad. Los controles asociados son SC-7, AC-6, IA-2(1) y SC-28. Persisten riesgos por HTTPS, TLS MariaDB y cifrado de discos raíz.",
            "integrity": "La validación de entradas, consultas preparadas PDO, privilegios limitados de MariaDB, auditd y CHECKSUM TABLE contribuyen a proteger la integridad. Los controles asociados son AC-6, SI-10, SI-7 y AU-12.",
            "availability": "El respaldo diario mediante cron a las 03:00 UTC, el volumen LUKS2, la restauración comprobada mediante CHECKSUM TABLE y los cuatro snapshots EBS reducen el riesgo de pérdida de datos. Persisten riesgos por una sola zona, apertura manual de LUKS y AWS Academy."
        },
        "risks": [
            {
                "id": "R-01",
                "title": "Contraseña de aplicación débil y expuesta",
                "probability": "Alta",
                "impact": "Alto",
                "level": "Alto",
                "cia": "Confidencialidad",
                "owner": "Carlos",
                "treatment": "Rotar antes de publicación; custodiar fuera de código.",
                "status": "Abierto",
                "control": "IA-5"
            },
            {
                "id": "R-02",
                "title": "Una única zona de disponibilidad",
                "probability": "Media",
                "impact": "Alto",
                "level": "Alto",
                "cia": "Disponibilidad",
                "owner": "Carlos",
                "treatment": "Respaldos, snapshots y recuperación; evaluar otra AZ fuera del alcance académico.",
                "status": "Abierto",
                "control": "CP-2"
            },
            {
                "id": "R-03",
                "title": "LUKS requiere apertura tras reinicio",
                "probability": "Media",
                "impact": "Alto",
                "level": "Alto",
                "cia": "Disponibilidad",
                "owner": "Carlos",
                "treatment": "Procedimiento manual y guardia de montaje en backup.",
                "status": "Abierto",
                "control": "CP-9"
            },
            {
                "id": "R-04",
                "title": "HTTPS todavía no acreditado",
                "probability": "Alta",
                "impact": "Alto",
                "level": "Alto",
                "cia": "Confidencialidad",
                "owner": "Carlos",
                "treatment": "Configurar TLS válido antes de login administrativo remoto.",
                "status": "Abierto",
                "control": "SC-8"
            },
            {
                "id": "R-05",
                "title": "BD aislada dificulta actualizaciones",
                "probability": "Media",
                "impact": "Alto",
                "level": "Alto",
                "cia": "Integridad",
                "owner": "Carlos",
                "treatment": "Planificar actualizaciones controladas sin salida permanente.",
                "status": "Abierto",
                "control": "SI-2"
            }
        ],
        "governance": [
            {
                "id": "GOV-01",
                "domain": "Identidad",
                "control": "Cuentas individuales, grupos funcionales, MFA y revisión de privilegios.",
                "owner": "Administración",
                "frequency": "Mensual",
                "evidence": "",
                "status": "Pendiente"
            },
            {
                "id": "GOV-02",
                "domain": "Acceso",
                "control": "Revisión de Security Groups, firewall de host y privilegios de app08.",
                "owner": "Administración",
                "frequency": "Mensual",
                "evidence": "",
                "status": "Pendiente"
            },
            {
                "id": "GOV-03",
                "domain": "Monitoreo",
                "control": "Revisión de auditd, logs SSH, eventos MariaDB y eventos de aplicación.",
                "owner": "Auditoría",
                "frequency": "Semanal",
                "evidence": "",
                "status": "Pendiente"
            },
            {
                "id": "GOV-04",
                "domain": "Continuidad",
                "control": "Validación de disponibilidad, zona, recuperación y snapshots.",
                "owner": "Desarrollo",
                "frequency": "Trimestral",
                "evidence": "",
                "status": "Pendiente"
            },
            {
                "id": "GOV-05",
                "domain": "Respaldo",
                "control": "Verificar backup diario, integridad, cifrado y restauración.",
                "owner": "Desarrollo",
                "frequency": "Mensual",
                "evidence": "",
                "status": "Pendiente"
            }
        ],
        "improvements": [
            {
                "id": "IMP-R-01",
                "risk": "R-01",
                "action": "Rotar antes de publicación; custodiar fuera de código.",
                "owner": "Carlos",
                "dueDate": "",
                "control": "IA-5",
                "status": "Pendiente",
                "evidence": ""
            },
            {
                "id": "IMP-R-02",
                "risk": "R-02",
                "action": "Respaldos, snapshots y recuperación; evaluar otra AZ fuera del alcance académico.",
                "owner": "Carlos",
                "dueDate": "",
                "control": "CP-2",
                "status": "Pendiente",
                "evidence": ""
            },
            {
                "id": "IMP-R-03",
                "risk": "R-03",
                "action": "Procedimiento manual y guardia de montaje en backup.",
                "owner": "Carlos",
                "dueDate": "",
                "control": "CP-9",
                "status": "Pendiente",
                "evidence": ""
            },
            {
                "id": "IMP-R-04",
                "risk": "R-04",
                "action": "Configurar TLS válido antes de login administrativo remoto.",
                "owner": "Carlos",
                "dueDate": "",
                "control": "SC-8",
                "status": "Pendiente",
                "evidence": ""
            },
            {
                "id": "IMP-R-05",
                "risk": "R-05",
                "action": "Planificar actualizaciones controladas sin salida permanente.",
                "owner": "Carlos",
                "dueDate": "",
                "control": "SI-2",
                "status": "Pendiente",
                "evidence": ""
            }
        ]
    },
    "activity": []
}
;
