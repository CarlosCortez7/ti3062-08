'use strict';
(() => {
  const KEY = 'sgisi08_eva4_preciso_v1';
  const DATA_REVISION = '2026-12-10-cierre-final-v2';
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const today = () => new Date().toISOString().slice(0,10);
  const uid = () => 'R-' + Date.now().toString(36) + Math.random().toString(36).slice(2,6);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmtDate = v => v ? new Date(`${v}T00:00:00`).toLocaleDateString('es-CL') : '—';
  const statusClass = s => ({'Verificado':'ok','Implementado':'ok','Completado':'ok','Completada':'ok','Aprobada':'ok','Aprobado':'ok','Cumplimiento':'ok','En progreso':'info','Aplicable':'info','En investigación':'info','Parcial':'warn','Proveedor':'info','Pendiente':'neutral','Por validar':'neutral','Pendiente de evidencia':'warn','Bloqueada':'bad','Fallido':'bad','Fallida':'bad','Brecha':'bad','Riesgo':'bad','Desviación':'bad','No aplica':'neutral'}[s] || '');
  const defaultState = () => ({
    meta:{projectId:'SGISI-08',name:'SGISI-08 · Proyecto Integrador de Seguridad en Infraestructura Cloud y Redes',student:'',listNumber:'08',systemUrl:'https://ti3062-08.pages.dev',repositoryUrl:'',summary:'Sistema de gestión y planificación de la Evaluación 4.'},
    planning:{milestones:[
      {id:'M-01',title:'Levantamiento y diseño',deliverable:'Contexto, actores, características, RF/RNF y arquitectura',dueDate:'',status:'Pendiente'},
      {id:'M-02',title:'Infraestructura AWS',deliverable:'VPC, subredes, rutas, EC2 y Security Groups',dueDate:'',status:'Pendiente'},
      {id:'M-03',title:'Aplicación y base de datos',deliverable:'Aplicación PHP funcional conectada a MariaDB',dueDate:'',status:'Pendiente'},
      {id:'M-04',title:'Hardening y continuidad',deliverable:'Identidades, SSH, MFA, LUKS, auditd, backup y restore',dueDate:'',status:'Pendiente'},
      {id:'M-05',title:'Validación y entrega',deliverable:'P1–P8, riesgos, Gobierno TI, informe y repositorio',dueDate:'',status:'Pendiente'}
    ],tasks:[
      {id:'T-01',title:'Documentar contexto, actores y procesos afectados',description:'Completar documentación técnica y alcance final.',role:'Administración',owner:'',startDate:'',endDate:'',dependency:'',status:'En progreso',milestone:'M-01'},
      {id:'T-02',title:'Definir RF/RNF y criterios de aceptación',description:'Identificar requerimientos funcionales, seguridad, disponibilidad y rendimiento.',role:'Desarrollo',owner:'',startDate:'',endDate:'',dependency:'T-01',status:'En progreso',milestone:'M-01'},
      {id:'T-03',title:'Comparar AWS, Azure y Google Cloud',description:'Cotizar configuraciones equivalentes con calculadoras oficiales.',role:'Administración',owner:'',startDate:'',endDate:'',dependency:'T-02',status:'En progreso',milestone:'M-01'},
      {id:'T-04',title:'Crear VPC-08 y subredes pública/privada',description:'10.8.0.0/16; 10.8.1.0/24 pública; 10.8.2.0/24 privada.',role:'Desarrollo',owner:'',startDate:'',endDate:'',dependency:'T-03',status:'Completada',milestone:'M-02'},
      {id:'T-05',title:'Configurar Security Groups y firewall de host',description:'SG y UFW configurados y comprobados; falta adjuntar evidencia AWS definitiva.',role:'Desarrollo',owner:'',startDate:'',endDate:'',dependency:'T-04',status:'Completada',milestone:'M-02'},
      {id:'T-06',title:'Desplegar aplicación PHP y MariaDB',description:'Servicios instalados y MariaDB probado; PHP pendiente de despliegue definitivo en AWS.',role:'Desarrollo',owner:'',startDate:'',endDate:'',dependency:'T-05',status:'Completada',milestone:'M-03'},
      {id:'T-07',title:'Aplicar hardening en WEB-08 y BD-08',description:'Usuarios, grupos, sudoers, SSH, MFA, UFW, auditd y LUKS configurados y comprobados.',role:'Desarrollo',owner:'',startDate:'',endDate:'',dependency:'T-06',status:'Completada',milestone:'M-04'},
      {id:'T-08',title:'Configurar respaldo diario y probar restauración',description:'Backup de MariaDB sobre volumen cifrado y evidencia de restore.',role:'Desarrollo',owner:'',startDate:'',endDate:'',dependency:'T-07',status:'Pendiente',milestone:'M-04'},
      {id:'T-09',title:'Ejecutar P1–P8 y pruebas adicionales',description:'P1-P8 ejecutadas y registradas, con evidencias reales vinculadas a las pruebas.',role:'Auditoría',owner:'',startDate:'',endDate:'',dependency:'T-08',status:'Completada',milestone:'M-05'},
      {id:'T-10',title:'Evaluar riesgos, CIA y Gobierno TI',description:'Vincular hallazgos con requerimientos, controles y mejoras.',role:'Auditoría',owner:'',startDate:'',endDate:'',dependency:'T-09',status:'En progreso',milestone:'M-05'},
      {id:'T-11',title:'Generar informe y verificar exportación JSON',description:'Validar las ocho secciones y la regeneración dinámica del informe.',role:'Administración',owner:'',startDate:'',endDate:'',dependency:'T-10',status:'Pendiente',milestone:'M-05'},
      {id:'T-12',title:'Publicar GitHub y Cloudflare Pages',description:'Repositorio ti3062-08 y publicación ti3062-08.pages.dev.',role:'Desarrollo',owner:'',startDate:'',endDate:'',dependency:'T-11',status:'Pendiente',milestone:'M-05'}
    ]},
    problem:{context:'',processes:'',criticalNeeds:'',actors:[],characteristics:[],requirements:[
      {id:'RF-01',type:'Funcional',description:'La aplicación del caso permitirá registrar incidentes mediante un formulario y almacenarlos en MariaDB.',priority:'Alta',acceptance:'El registro se inserta en la tabla incidentes y aparece en la vista de listado.',control:'AC-3 / SI-10',status:'Borrador'},
      {id:'RF-02',type:'Funcional',description:'La aplicación permitirá consultar y listar incidentes almacenados en la base de datos.',priority:'Alta',acceptance:'El listado obtiene datos dinámicos desde MariaDB, sin registros fijos en código.',control:'AC-3',status:'Borrador'},
      {id:'RF-03',type:'Funcional',description:'El sistema de gestión permitirá registrar tareas, evidencias, controles y pruebas del proyecto.',priority:'Alta',acceptance:'Los registros se guardan y restauran mediante exportación/importación JSON.',control:'CM-3 / AU-9',status:'Borrador'},
      {id:'RNF-01',type:'No funcional · Seguridad',description:'La conexión a la base de datos utilizará un usuario exclusivo con privilegios limitados y credenciales fuera del código publicado.',priority:'Alta',acceptance:'Usuario limitado a ti3062_08, host web-08 y secretos fuera del repositorio.',control:'AC-6 / IA-5',status:'Borrador'},
      {id:'RNF-02',type:'No funcional · Disponibilidad',description:'La base de datos permanecerá en una subred privada sin ruta de salida a Internet en el estado final.',priority:'Alta',acceptance:'Tabla de rutas privada solo local y prueba de salida fallida.',control:'SC-7 / CP-2',status:'Borrador'},
      {id:'RNF-03',type:'No funcional · Rendimiento',description:'La aplicación debe responder de forma adecuada a operaciones habituales de registro y consulta.',priority:'Media',acceptance:'Pruebas funcionales documentadas y tiempos observados registrados.',control:'SA-9 (validar aplicabilidad)',status:'Borrador'}
    ],dependencies:[],limitations:[]},
    cloud:{selectedProvider:'AWS',justification:'',alternatives:[
      {id:'CLOUD-AWS',provider:'AWS',services:'EC2, VPC, Security Groups, EBS; MariaDB autogestionado en EC2',security:'SG con mínimo privilegio; controles de SO y aplicación; IAM, CloudTrail y cifrado nativo de EBS están restringidos en AWS Academy.',availability:'Zona de disponibilidad seleccionada y respaldos/snapshots sujetos a registro.',cost:'',currency:'USD/mes',sourceUrl:'https://calculator.aws/',quoteDate:'',benefits:'Integración directa con AWS Academy y arquitectura solicitada.',limitations:'Restricciones de la cuenta Academy; capacidades no disponibles deben compensarse a nivel SO.',risks:'Dependencia de la cuenta académica y límites de servicios.',status:'Referencia inicial'},
      {id:'CLOUD-AZURE',provider:'Microsoft Azure',services:'Azure Virtual Machines, Virtual Network, Network Security Groups, Managed Disks',security:'NSG, controles de identidad, cifrado y monitoreo según servicio y plan.',availability:'Zonas de disponibilidad y opciones de backup según región/servicio.',cost:'',currency:'USD/mes',sourceUrl:'https://azure.microsoft.com/pricing/calculator/',quoteDate:'',benefits:'Servicios equivalentes para cómputo, red y almacenamiento.',limitations:'La estimación debe usar región, tamaños y retención equivalentes.',risks:'Variación de costos y diferencias de operación.',status:'Referencia inicial'},
      {id:'CLOUD-GCP',provider:'Google Cloud Platform',services:'Compute Engine, VPC, firewall rules, Persistent Disk',security:'Reglas de firewall, IAM y controles de SO/aplicación.',availability:'Zonas y opciones de backup según arquitectura.',cost:'',currency:'USD/mes',sourceUrl:'https://cloud.google.com/products/calculator',quoteDate:'',benefits:'Servicios equivalentes de cómputo y red.',limitations:'Comparar configuración equivalente y costos de transferencia/almacenamiento.',risks:'Complejidad de migración y costos variables.',status:'Referencia inicial'}
    ]},
    controls:[
      ['AC-2','Gestión de cuentas','Cuentas no autorizadas o huérfanas','Usuarios y grupos de WEB-08 / BD-08','Identidad','RNF-01'],
      ['AC-3','Aplicación del control de acceso','Acceso indebido a datos y funciones','Aplicación PHP, MariaDB y SG','Aplicación','RF-01 / RF-02'],
      ['AC-6','Menor privilegio','Exceso de permisos en usuarios y servicios','Usuario app08, sudoers, roles y SG','Identidad','RNF-01'],
      ['AC-17','Acceso remoto','Acceso remoto no controlado','SSH en ambas instancias','Sistema operativo','RNF-01'],
      ['IA-2','Identificación y autenticación','Suplantación de identidad','SSH, cuentas administrativas y aplicación','Identidad','RNF-01'],
      ['IA-2(1)','MFA para acceso privilegiado','Compromiso de credenciales administrativas','TOTP para grupo administrador SSH','Identidad','RNF-01'],
      ['IA-5','Gestión de autenticadores','Credenciales débiles o expuestas','Políticas SSH, secretos de aplicación y rotación','Identidad','RNF-01'],
      ['AU-2','Eventos auditables','Falta de trazabilidad de eventos críticos','auditd, auth.log, MariaDB y aplicación','Sistema operativo','RNF-01'],
      ['AU-3','Contenido de registros','Registros insuficientes para investigar','Logs con actor, fecha, evento y resultado','Sistema operativo','RNF-01'],
      ['AU-6','Revisión y análisis de auditoría','Eventos sospechosos no detectados','Revisión periódica de auditd y logs','Sistema operativo','RNF-01'],
      ['AU-8','Marcas de tiempo','Tiempos inconsistentes en auditoría','NTP / sincronización horaria','Sistema operativo','RNF-01'],
      ['AU-12','Generación de registros','Operaciones críticas no registradas','auditd, SSH, sudo y aplicación','Sistema operativo','RNF-01'],
      ['CM-2','Configuración base','Desviación de configuración segura','AMI, configuración base y documentación','Sistema operativo','RNF-01'],
      ['CM-6','Parámetros de configuración','Configuraciones inseguras','SSH, UFW, Apache, MariaDB y servicios','Sistema operativo','RNF-01'],
      ['CM-7','Funcionalidad mínima','Servicios/puertos innecesarios','Servicios activos y puertos expuestos','Sistema operativo','RNF-01'],
      ['SC-7','Protección de límites','Exposición de BD a Internet','VPC, rutas, Security Groups y UFW','Red','RNF-02'],
      ['SC-8','Protección de transmisión','Exposición de datos en tránsito','HTTPS/TLS y conexión interna a BD','Aplicación','RNF-01'],
      ['SC-13','Protección criptográfica','Datos sensibles sin protección criptográfica','TLS y mecanismos criptográficos aplicables','Aplicación','RNF-01'],
      ['CP-2','Plan de contingencia','Interrupción prolongada del servicio','Procedimientos de continuidad y recuperación','Continuidad','RNF-02'],
      ['CP-9','Respaldo del sistema','Pérdida de datos ante falla','Backup diario de MariaDB en volumen cifrado','Continuidad','RNF-02'],
      ['CP-10','Recuperación del sistema','Restauración fallida o incompleta','Prueba documentada de restauración','Continuidad','RNF-02'],
      ['SI-4','Monitoreo del sistema','Actividad anómala no detectada','Logs, alertas y revisión de eventos','Sistema operativo','RNF-01'],
      ['SI-10','Validación de información','Entradas maliciosas o inválidas','Validación del formulario y consultas preparadas','Aplicación','RF-01'],
      ['PE-2','Autorización de acceso físico','Acceso físico no autorizado al entorno cloud','Responsabilidad del proveedor / alcance compartido','Proveedor cloud','RNF-01']
    ].map((x,i)=>({id:'NIST-'+(i+1),code:x[0],title:x[1],risk:x[2],application:x[3],layer:x[4],requirement:x[5],status:'Por validar',justification:'',evidence:''})),
    implementation:{components:[
      {id:'CMP-01',name:'WEB-08 · Apache/PHP',type:'Servidor de aplicación',layer:'Aplicación',role:'Publica el formulario y listado de incidentes; administra sesiones y validación.',access:'HTTP/HTTPS 80/443; funciones administrativas con sesión; CSRF y consultas preparadas.',requirement:'RF-01 / RF-02',control:'AC-3 / SI-10',status:'Verificado en parte',evidence:'Apache2 active/enabled; PHP 8.3.6 y pdo_mysql observados.'},
      {id:'CMP-03',name:'MariaDB · ti3062_08',type:'Base de datos',layer:'Red / datos',role:'Almacena categorías, estados e incidentes.',access:'Subred privada; puerto 3306 solo desde sg-web-08; usuario de aplicación restringido.',requirement:'RNF-01 / RNF-02',control:'AC-6 / SC-7',status:'Conexión verificada',evidence:'Conexión WEB-08 → 10.8.2.10 observada.'},
      {id:'CMP-04',name:'Usuario app08@10.8.1.10',type:'Identidad de servicio',layer:'Identidad',role:'Cuenta exclusiva utilizada por PHP para conectarse a MariaDB.',access:'SELECT en categorías y estados; SELECT e INSERT en incidentes. Sin privilegios adicionales.',requirement:'RNF-01',control:'AC-2 / AC-6 / IA-5',status:'Parcial',evidence:'SHOW GRANTS compartido; permisos limitados a ti3062_08.'},
      {id:'CMP-05',name:'Roles administración/desarrollo/auditoría',type:'Roles funcionales',layer:'Identidad',role:'Separan operación, cambios y revisión.',access:'Grupos Linux y privilegios sudo específicos; confirmar usuarios reales por instancia.',requirement:'RNF-01',control:'AC-2 / AC-6',status:'Pendiente de implementar',evidence:''},
      {id:'CMP-06',name:'Security Groups sg-web-08 / sg-bd-08',type:'Control de red',layer:'Red',role:'Restringen publicación y acceso interno a la BD.',access:'80/443 público; SSH web desde IP admin; 3306/SSH BD desde sg-web-08.',requirement:'RNF-02',control:'SC-7',status:'Pendiente de evidencia AWS',evidence:''}
    ],architecture:{vpc:'VPC-08',vpcCidr:'10.8.0.0/16',publicSubnet:'10.8.1.0/24',privateSubnet:'10.8.2.0/24',webHostname:'web-08',dbHostname:'bd-08',webIp:'10.8.1.10',dbIp:'10.8.2.10',region:'us-east-1',az:'us-east-1a',azJustification:'Ambas instancias en us-east-1a reducen complejidad y latencia, pero una falla de la zona afecta ambas. Los respaldos no sustituyen alta disponibilidad.',internetGateway:'IGW-08',publicRouteTable:'rt-publica-08',privateRouteTable:'rt-privada-08',dnsVpcEnabled:true,elasticIpKnown:'34.196.144.214',elasticIpStatus:'Confirmada durante las pruebas del 10-12-2026',privateNoInternet:true},securityGroups:[
      {id:'SG-01',group:'sg-web-08',protocol:'TCP',port:'80, 443',source:'0.0.0.0/0',purpose:'HTTP/HTTPS público hacia la aplicación',actualId:'',status:'Por validar',evidence:''},
      {id:'SG-02',group:'sg-web-08',protocol:'TCP',port:'22',source:'IP pública de administración /32',purpose:'SSH desde IP de administración del estudiante',actualId:'',status:'Por validar',evidence:''},
      {id:'SG-03',group:'sg-bd-08',protocol:'TCP',port:'3306',source:'sg-web-08',purpose:'MariaDB solo desde el Security Group web',actualId:'',status:'Por validar',evidence:''},
      {id:'SG-04',group:'sg-bd-08',protocol:'TCP',port:'22',source:'sg-web-08 (bastión)',purpose:'SSH a BD solo desde la instancia web',actualId:'',status:'Por validar',evidence:''}
    ],configurations:[
      {id:'CFG-001',date:'2026-12-09',component:'Apache2',server:'WEB-08',role:'Desarrollo',owner:'',command:'sudo systemctl is-active apache2 && sudo systemctl is-enabled apache2',filePath:'Servicio apache2',description:'Apache2 reportado como active y enabled en la salida compartida.',control:'CM-6',evidence:'Salida de terminal compartida · 2026-12-09',status:'Verificado'},
      {id:'CFG-002',date:'2026-12-09',component:'PHP y extensiones MySQL',server:'WEB-08',role:'Desarrollo',owner:'',command:'php -v; php -m | grep -Ei \'PDO|mysqli|mysqlnd\'',filePath:'PHP 8.3 / módulos',description:'PHP 8.3.6 y extensiones mysqli, mysqlnd, PDO y pdo_mysql presentes.',control:'CM-6',evidence:'Salida de terminal compartida · 2026-12-09',status:'Verificado'},
      {id:'CFG-003',date:'2026-12-09',component:'MariaDB',server:'BD-08',role:'Desarrollo',owner:'',command:'mariadb --version',filePath:'MariaDB 10.11.14',description:'Motor MariaDB 10.11.14 en Ubuntu 24.04.',control:'CM-6',evidence:'Salida de terminal compartida · 2026-12-09',status:'Verificado'},
      {id:'CFG-004',date:'2026-12-09',component:'Base de datos y tablas',server:'BD-08',role:'Desarrollo',owner:'',command:'SHOW TABLES; SELECT * FROM categorias; SELECT * FROM estados;',filePath:'ti3062_08',description:'Base de datos con tablas categorias, estados e incidentes; se cargaron 6 categorías y 5 estados.',control:'AC-3',evidence:'Salida MariaDB compartida · 2026-12-09',status:'Verificado'},
      {id:'CFG-005',date:'2026-12-09',component:'Usuario de aplicación y permisos',server:'BD-08',role:'Desarrollo',owner:'',command:'SHOW GRANTS FOR \'app08\'@\'10.8.1.10\';',filePath:'MariaDB grants',description:'Usuario app08 limitado al host 10.8.1.10; SELECT en categorias/estados y SELECT, INSERT en incidentes. No tiene privilegios globales.',control:'AC-6',evidence:'Salida MariaDB compartida · 2026-12-09',status:'Verificado'},
      {id:'CFG-006',date:'2026-12-09',component:'Conectividad WEB → BD',server:'WEB-08 / BD-08',role:'Auditoría',owner:'',command:'SELECT USER(), CURRENT_USER(), DATABASE(); SHOW TABLES;',filePath:'Conexión MariaDB remota',description:'Conexión desde web-08 a 10.8.2.10:3306 con app08; CURRENT_USER() resolvió app08@10.8.1.10 y base ti3062_08.',control:'SC-7 / AC-3',evidence:'Salida terminal compartida · 2026-12-09',status:'Verificado'},
      {id:'CFG-007',date:'2026-12-09',component:'Verificación de privilegios mínimos',server:'BD-08',role:'Auditoría',owner:'',command:'SHOW GRANTS FOR \'app08\'@\'10.8.1.10\';',filePath:'MariaDB grants',description:'Se verificaron SELECT en categorías y estados, y SELECT/INSERT en incidentes. Sin privilegios adicionales.',control:'AC-6',evidence:'Salida MariaDB compartida · 2026-12-09',status:'Verificado'},
      {id:'CFG-008',date:'2026-12-09',component:'Rollback de transacción de prueba',server:'BD-08',role:'Auditoría',owner:'',command:'ROLLBACK; SELECT COUNT(*) FROM incidentes;',filePath:'Validación de inserción',description:'La transacción de prueba fue revertida y el conteo de incidentes volvió a 0.',control:'AU-12',evidence:'Salida MariaDB compartida · 2026-12-09',status:'Verificado'}
    ],availability:[]},
    hardening:{web:[
      ['Identidades','Tres grupos funcionales y máximo tres usuarios por instancia (sufijo 08).'],['Directorios por área','Permisos restringidos para administración, desarrollo y auditoría.'],['Sudoers','Reglas específicas en /etc/sudoers.d; sin ALL para no administradores.'],['SSH seguro','PermitRootLogin no; PasswordAuthentication no; MaxAuthTries 3; AllowGroups; MaxSessions limitado.'],['Llaves ED25519','Llaves por usuario; nunca adjuntar claves privadas.'],['MFA TOTP','Segundo factor obligatorio para grupo administrador por SSH.'],['Firewall UFW/nftables','Reglas coherentes con Security Group; denegar por defecto.'],['auditd','Reglas para sudo, passwd, sudoers, sshd_config y accesos SSH.'],['TLS/HTTPS','Certificado válido y redirección HTTP → HTTPS.'],['Actualizaciones','Paquetes de seguridad y servicios innecesarios revisados.']
    ],db:[
      ['Identidades y permisos','Grupos funcionales, usuarios limitados y directorios restringidos.'],['Sudoers','Comandos específicos; sin ALL para usuarios no administradores.'],['SSH seguro','Root y password login deshabilitados; AllowGroups y sesiones limitadas.'],['MFA TOTP','MFA obligatorio para grupo administrador por SSH.'],['Firewall UFW/nftables','3306 solo desde WEB-08; SSH solo desde bastión WEB-08.'],['MariaDB bind-address','Escucha en IP privada 10.8.2.10; verificar con ss -lntp.'],['Usuario de aplicación','app08@10.8.1.10; permisos solo en ti3062_08 y tablas necesarias.'],['Cifrado LUKS','Volumen LUKS montado en /respaldos; validar con cryptsetup y findmnt.'],['Backup diario','Cron de respaldo MariaDB en volumen cifrado.'],['Restauración','Restauración de respaldo probada y evidencia adjunta.'],['auditd','Auditoría de sudo, usuarios, sudoers, sshd_config y accesos SSH.'],['Sin salida a Internet','Tabla de rutas privada solo local y prueba ping/curl fallida.']
    ]},
    evidence:[],
    validation:{tests:[
      {id:'P1',name:'Acceso a la aplicación desde Internet',objective:'Comprobar acceso público y registro/listado reales.',command:'Abrir http(s)://<IP_o_DNS>/; enviar un incidente y consultar el listado.',expected:'El registro se inserta y aparece desde MariaDB.',observed:'Pendiente de despliegue definitivo de PHP en AWS.',status:'Pendiente',control:'AC-3 / SC-8',evidence:'',requirement:'RF-01 / RF-02'},
      {id:'P2',name:'Ausencia de exposición pública de BD-08',objective:'Comprobar que BD-08 no tiene IP pública ni puertos externos.',command:'Verificar IPv4 pública en consola EC2; ejecutar nmap autorizado si existiera destino público.',expected:'BD-08 sin IP pública y sin puerto 22/3306 accesible desde Internet.',observed:'BD-08 sin IP pública según la configuración registrada; falta evidencia definitiva AWS.',status:'Pendiente',control:'SC-7',evidence:'',requirement:'RNF-02'},
      {id:'P3',name:'Conexión WEB-08 → BD-08 con usuario de aplicación',objective:'Validar conectividad interna y privilegios de app08.',command:'mariadb -h 10.8.2.10 -P 3306 -u app08 -p ti3062_08',expected:'Conexión exitosa solo desde WEB-08; permisos limitados a ti3062_08.',observed:'SELECT e INSERT autorizados; UPDATE, DELETE y acceso a mysql.user rechazados. Evidencia positiva de menor privilegio.',status:'Pendiente de evidencia',control:'AC-3 / AC-6 / SC-7',evidence:'',requirement:'RNF-01'},
      {id:'P4',name:'Salida a Internet desde BD-08',objective:'Verificar aislamiento de la subred privada.',command:'ping -c 3 8.8.8.8; curl -m 5 https://aws.amazon.com',expected:'Ping pierde paquetes y curl alcanza timeout.',observed:'Ping con 100% de pérdida y curl con timeout desde BD-08.',status:'Pendiente de evidencia',control:'SC-7',evidence:'',requirement:'RNF-02'},
      {id:'P5',name:'SSH con contraseña o como root',objective:'Verificar rechazo de root y contraseña.',command:'ssh root@<host>; ssh -o PreferredAuthentications=password <usuario>@<host>',expected:'Ambos intentos rechazados.',observed:'Rechazo observado por contraseña y como root en ambos servidores.',status:'Pendiente de evidencia',control:'AC-6 / IA-2 / IA-5',evidence:'',requirement:'RNF-01'},
      {id:'P6',name:'SSH administrativo sin código TOTP',objective:'Comprobar MFA para administracion08.',command:'Intentar SSH administrativo omitiendo el código TOTP.',expected:'Acceso rechazado sin TOTP y aceptado con llave más TOTP.',observed:'Acceso administrativo sin TOTP rechazado en ambos servidores.',status:'Pendiente de evidencia',control:'IA-2(1)',evidence:'',requirement:'RNF-01'},
      {id:'P7',name:'Comando no autorizado en sudoers',objective:'Validar privilegio mínimo y auditoría.',command:'Ejecutar un comando fuera de la lista autorizada como usuario no administrador y revisar auditctl/ausearch.',expected:'Comando denegado y USER_CMD registrado.',observed:'dev08 fue denegado con sudo /usr/bin/whoami; USER_CMD res=failed en ambas instancias.',status:'Pendiente de evidencia',control:'AC-6 / AU-12',evidence:'',requirement:'RNF-01'},
      {id:'P8',name:'Lectura del volumen LUKS cerrado',objective:'Verificar cifrado en reposo y recuperación.',command:'Comando o archivo registrado por verificar; comprobar contenedor cerrado y archivo inaccesible.',expected:'Archivo inaccesible cerrado y recuperado tras reapertura.',observed:'Archivo recuperado tras desmontaje, cierre, reapertura y montaje.',status:'Pendiente de evidencia',control:'SC-28',evidence:'',requirement:'RNF-10'}
    ],findings:[]},
    evaluation:{cia:{confidentiality:'La segmentación de red, los Security Groups, UFW, mínimo privilegio, MFA administrativo y cifrado LUKS2 protegen la confidencialidad. Controles asociados: SC-7, AC-6, IA-2(1) y SC-28. Persisten HTTPS, TLS MariaDB y cifrado raíz.',integrity:'La validación de entradas, consultas preparadas, mínimo privilegio, auditd y CHECKSUM TABLE protegen la integridad. Controles asociados: AC-6, SI-10, SI-7 y AU-12.',availability:'Se implementaron cron diario a las 03:00 UTC, respaldo en LUKS2, restauración comprobada con CHECKSUM TABLE y cuatro snapshots EBS. Controles asociados: CP-9, CP-10 y CP-2. Persisten una sola AZ, apertura manual de LUKS y AWS Academy.'},risks:[],governance:[
      {id:'GOV-01',domain:'Identidad',control:'Cuentas individuales, grupos funcionales, MFA y revisión de privilegios.',owner:'Administración',frequency:'Mensual',evidence:'',status:'Pendiente'},
      {id:'GOV-02',domain:'Acceso',control:'Revisión de Security Groups, firewall de host y privilegios de app08.',owner:'Administración',frequency:'Mensual',evidence:'',status:'Pendiente'},
      {id:'GOV-03',domain:'Monitoreo',control:'Revisión de auditd, logs SSH, eventos MariaDB y eventos de aplicación.',owner:'Auditoría',frequency:'Semanal',evidence:'',status:'Pendiente'},
      {id:'GOV-04',domain:'Continuidad',control:'Validación de disponibilidad, zona, recuperación y snapshots.',owner:'Desarrollo',frequency:'Trimestral',evidence:'',status:'Pendiente'},
      {id:'GOV-05',domain:'Respaldo',control:'Verificar backup diario, integridad, cifrado y restauración.',owner:'Desarrollo',frequency:'Mensual',evidence:'',status:'Pendiente'}
    ],improvements:[]},
    activity:[]
  });
  let state = null;
  const collectionLabels = {tasks:'Tarea',milestones:'Hito',actors:'Actor',characteristics:'Característica',requirements:'Requerimiento',dependencies:'Dependencia',limitations:'Limitación',alternatives:'Alternativa cloud',controls:'Control NIST',securityGroups:'Regla de Security Group',configurations:'Registro de implementación',availability:'Registro de disponibilidad',components:'Componente con control de acceso',tests:'Prueba',findings:'Hallazgo técnico',risks:'Riesgo residual',governance:'Control de Gobierno TI',improvements:'Acción de mejora'};
  const schemas = {
    tasks:[['title','Tarea','text',true],['description','Descripción','textarea'],['role','Rol responsable','select',['Administración','Desarrollo','Auditoría']],['owner','Responsable','text'],['startDate','Fecha de inicio','date'],['endDate','Fecha de término','date'],['dependency','Dependencia (ID)','text'],['milestone','Hito asociado','selectDynamic','milestones'],['status','Estado','select',['Pendiente','En progreso','Bloqueada','Completada']]],
    milestones:[['title','Nombre del hito','text',true],['deliverable','Entregable','textarea'],['dueDate','Fecha objetivo','date'],['status','Estado','select',['Pendiente','En progreso','Completada']]],
    actors:[['name','Actor / sistema','text',true],['role','Rol','text'],['interest','Interés / responsabilidad','textarea']],
    characteristics:[['name','Característica','text',true],['description','Descripción','textarea'],['designImpact','Implicancia en el diseño','textarea']],
    requirements:[['id','Identificador (RF-XX / RNF-XX)','text',true],['type','Tipo','select',['Funcional','No funcional · Seguridad','No funcional · Disponibilidad','No funcional · Rendimiento']],['description','Descripción','textarea',true],['priority','Prioridad','select',['Crítica','Alta','Media','Baja']],['acceptance','Criterio de aceptación','textarea'],['control','Control NIST asociado','text'],['status','Estado','select',['Borrador','Aprobado','Implementado','Verificado']]],
    dependencies:[['name','Dependencia','text',true],['type','Tipo','select',['Técnica','Organizacional','Externa']],['impact','Impacto si no está disponible','textarea'],['owner','Responsable','text']],
    limitations:[['name','Limitación','text',true],['impact','Impacto arquitectónico','textarea'],['mitigation','Mitigación / alternativa','textarea']],
    alternatives:[['provider','Proveedor','select',['AWS','Microsoft Azure','Google Cloud Platform','Otro']],['services','Servicios equivalentes','textarea',true],['security','Seguridad','textarea'],['availability','Disponibilidad','textarea'],['cost','Costo mensual estimado','text'],['currency','Moneda','select',['USD/mes','CLP/mes','EUR/mes']],['sourceUrl','Fuente oficial / calculadora','url'],['quoteDate','Fecha de cotización','date'],['benefits','Beneficios','textarea'],['limitations','Limitaciones','textarea'],['risks','Riesgos','textarea'],['status','Estado de análisis','select',['Referencia inicial','Cotización verificada','Seleccionada','Descartada']]],
    controls:[['code','Código NIST','text',true],['title','Nombre del control','text',true],['risk','Riesgo mitigado','textarea',true],['application','Punto de aplicación / componente','textarea',true],['layer','Capa','select',['Identidad','Red','Aplicación','Proveedor']],['requirement','Requerimiento asociado','text'],['status','Estado','select',['Por validar','Aplicable','Implementado','Parcial','Pendiente','Proveedor','No aplica','Brecha']],['justification','Justificación de aplicabilidad','textarea'],['evidence','ID de evidencia asociada','text']],
    components:[['name','Componente / endpoint','text',true],['type','Tipo','select',['Servidor de aplicación','Endpoint de aplicación','Base de datos','Identidad de servicio','Rol funcional','Control de red','Servicio cloud','Otro']],['layer','Capa','select',['Identidad','Red','Aplicación','Proveedor']],['role','Rol protector / función','textarea',true],['access','Método de control de acceso','textarea',true],['requirement','RF/RNF asociado','text'],['control','Control NIST','text'],['status','Estado','select',['Pendiente de implementar','Pendiente de evidencia AWS','Implementación entregada · pendiente despliegue','Parcial','Conexión verificada','Verificado en parte','Verificado','Brecha']],['evidence','ID de evidencia asociada','text']],
    securityGroups:[['group','Security Group','text',true],['protocol','Protocolo','select',['TCP','UDP','ICMP','All (no recomendado)']],['port','Puerto / rango','text',true],['source','Origen CIDR o SG','text',true],['purpose','Propósito','textarea'],['actualId','ID real del Security Group','text'],['status','Estado','select',['Por validar','Implementado','Verificado','Brecha']],['evidence','ID de evidencia asociada','text']],
    configurations:[['date','Fecha','date',true],['component','Componente','text',true],['server','Servidor / instancia','select',['WEB-08','BD-08','AWS / VPC','Security Groups','MariaDB','Aplicación PHP','Otro']],['role','Rol responsable','select',['Administración','Desarrollo','Auditoría']],['owner','Responsable','text'],['command','Comando ejecutado / parámetro','textarea'],['filePath','Archivo / ubicación','text'],['description','Descripción técnica','textarea',true],['control','Control NIST','text'],['evidence','Evidencia asociada','text'],['status','Estado','select',['Pendiente','Aplicado','Verificado','Fallido']]],
    availability:[['type','Tipo de control','select',['Zona de disponibilidad','Backup automatizado','Restauración','Snapshot WEB-08','Snapshot BD-08','Plan de continuidad','Otro']],['description','Descripción / configuración','textarea',true],['frequency','Frecuencia','text'],['storage','Ubicación / almacenamiento','text'],['restoreTest','Resultado de prueba de restauración','textarea'],['status','Estado','select',['Pendiente','Configurado','Verificado','Fallido']],['evidence','ID de evidencia asociada','text']],
    tests:[['id','ID de prueba','text',true],['name','Nombre','text',true],['objective','Objetivo','textarea'],['command','Comando ejecutado','textarea'],['expected','Resultado esperado','textarea'],['observed','Resultado obtenido','textarea'],['status','Estado','select',['Pendiente','Pendiente de evidencia','Aprobada','Fallida','Hallazgo documentado']],['control','Control NIST asociado','text'],['evidence','Evidencia / captura','text'],['requirement','RF/RNF asociado','text']],
    findings:[['title','Hallazgo técnico','text',true],['classification','Clasificación','select',['Falla','Desviación','Comportamiento esperado','Riesgo','Cumplimiento']],['severity','Severidad','select',['Crítica','Alta','Media','Baja']],['impact','Impacto CIA','select',['Confidencialidad','Integridad','Disponibilidad','Confidencialidad e Integridad','Integridad y Disponibilidad','Confidencialidad, Integridad y Disponibilidad']],['analysis','Análisis técnico','textarea',true],['recommendation','Recomendación correctiva / preventiva','textarea',true],['reference','Evento / evidencia relacionada','text'],['requirement','RF/RNF asociado','text'],['control','Control NIST asociado','text'],['status','Estado','select',['Abierto','En corrección','Corregido','Aceptado']]],
    risks:[['title','Riesgo residual','text',true],['probability','Probabilidad','select',['Baja','Media','Alta']],['impact','Impacto','select',['Bajo','Medio','Alto','Crítico']],['level','Nivel de riesgo','select',['Bajo','Medio','Alto','Crítico']],['cia','Dimensión CIA afectada','select',['Confidencialidad','Integridad','Disponibilidad','Confidencialidad e Integridad','Integridad y Disponibilidad','Confidencialidad, Integridad y Disponibilidad']],['owner','Responsable','text'],['treatment','Tratamiento / mitigación','textarea'],['status','Estado','select',['Abierto','En tratamiento','Aceptado','Cerrado']],['control','Control NIST relacionado','text']],
    governance:[['domain','Dominio Gobierno TI','select',['Identidad','Acceso','Monitoreo','Continuidad','Respaldo','Gestión de cambios','Proveedores']],['control','Política / control','textarea',true],['owner','Responsable','text'],['frequency','Frecuencia de revisión','text'],['evidence','ID de evidencia asociada','text'],['status','Estado','select',['Pendiente','Implementado','Verificado','Brecha']]],
    improvements:[['risk','Riesgo / hallazgo relacionado','text',true],['action','Acción de mejora','textarea',true],['owner','Responsable','text'],['dueDate','Fecha objetivo','date'],['control','Control NIST','text'],['status','Estado','select',['Pendiente','En progreso','Completada']],['evidence','Evidencia de cierre','text']],
  };
  const hardeningDescriptions = {
    web:['Identidades y grupos funcionales','Directorios y permisos por área','Reglas específicas en /etc/sudoers.d','SSHv2 endurecido y AllowGroups','Llaves ED25519 por usuario','MFA TOTP para administradores','UFW/nftables coherente con SG','auditd y registro de accesos SSH','HTTPS/TLS operativo','Actualizaciones y servicios mínimos'],
    db:['Identidades y grupos funcionales','Directorios y permisos por área','Reglas específicas en /etc/sudoers.d','SSHv2 endurecido y AllowGroups','Llaves ED25519 por usuario','MFA TOTP para administradores','UFW: 3306 desde WEB-08 y SSH desde bastión','MariaDB bind-address en IP privada','Usuario app08 limitado a ti3062_08','Volumen LUKS montado en /respaldos','Backup diario automatizado','Restauración probada','auditd y logs de SSH','Subred privada sin salida a Internet']
  };
  const dbName = 'sgisi08_evidence_db';
  function openEvidenceDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open(dbName,1);req.onupgradeneeded=()=>req.result.createObjectStore('files',{keyPath:'id'});req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});}
  function idbTransaction(mode,action){return openEvidenceDB().then(db=>new Promise((resolve,reject)=>{const tx=db.transaction('files',mode);let result;try{result=action(tx.objectStore('files'),tx);}catch(error){tx.abort();db.close();reject(error);return;}tx.oncomplete=()=>{db.close();resolve(result);};tx.onerror=()=>{db.close();reject(tx.error||new Error('Falló la transacción de evidencias.'));};tx.onabort=()=>{db.close();reject(tx.error||new Error('Se canceló la transacción de evidencias.'));};}));}
  function idbPut(item){return idbTransaction('readwrite',store=>store.put(item));}
  function idbGet(id){return openEvidenceDB().then(db=>new Promise((resolve,reject)=>{const tx=db.transaction('files','readonly');const request=tx.objectStore('files').get(id);request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);tx.oncomplete=()=>db.close();tx.onerror=()=>{db.close();reject(tx.error);};}));}
  function idbDelete(id){return idbTransaction('readwrite',store=>store.delete(id));}
  function idbAll(){return openEvidenceDB().then(db=>new Promise((resolve,reject)=>{const tx=db.transaction('files','readonly');const request=tx.objectStore('files').getAll();request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);tx.oncomplete=()=>db.close();tx.onerror=()=>{db.close();reject(tx.error);};}));}
  function idbReplaceAll(items){return idbTransaction('readwrite',store=>{store.clear();items.forEach(item=>store.put(item));});}
  function mergeDefaults(base, incoming){if(Array.isArray(base))return Array.isArray(incoming)?incoming:base;if(base&&typeof base==='object'){const out={...base};if(incoming&&typeof incoming==='object')Object.keys(incoming).filter(k=>!['__proto__','constructor','prototype'].includes(k)).forEach(k=>out[k]=k in base?mergeDefaults(base[k],incoming[k]):incoming[k]);return out;}return incoming===undefined?base:incoming;}
  function isRecord(value){return value!==null&&typeof value==='object'&&!Array.isArray(value);}
  function requireArrayPath(value,path){
    const result=path.split('.').reduce((node,key)=>node?.[key],value);
    if(!Array.isArray(result))throw new Error(`Estructura inválida: ${path} debe ser una lista.`);
    return result;
  }
  function validateAgainstTemplate(template,value,path){
    if(Array.isArray(template)){
      if(!Array.isArray(value))throw new Error(`Tipo inválido: ${path} debe ser una lista.`);
      if(template.length) value.forEach((item,index)=>validateAgainstTemplate(template[0],item,`${path}[${index}]`));
      return;
    }
    if(isRecord(template)){
      if(!isRecord(value))throw new Error(`Tipo inválido: ${path} debe ser un objeto.`);
      Object.keys(value).forEach(key=>{
        if(['__proto__','constructor','prototype'].includes(key))throw new Error(`Propiedad no permitida en ${path}.`);
        if(Object.prototype.hasOwnProperty.call(template,key))validateAgainstTemplate(template[key],value[key],`${path}.${key}`);
      });
      return;
    }
    if(value!==undefined&&typeof value!==typeof template)throw new Error(`Tipo inválido: ${path}.`);
  }
  function evidenceDataInfo(file){
    if(!isRecord(file)||typeof file.id!=='string'||!file.id.trim()||typeof file.fileName!=='string'||!file.fileName.trim()||typeof file.mime!=='string'||typeof file.data!=='string'||(file.size!==undefined&&(!Number.isSafeInteger(file.size)||file.size<0)))throw new Error('Metadatos de archivo incompletos o inválidos.');
    const match=/^data:([^;,]+);base64,([A-Za-z0-9+/]*={0,2})$/.exec(file.data);
    if(!match)throw new Error(`El archivo ${file.fileName} no contiene datos base64 válidos.`);
    let bytes;
    try{bytes=atob(match[2]);}catch{throw new Error(`No se pudo validar el contenido de ${file.fileName}.`);}
    const uriMime=match[1].toLowerCase();
    const fileMime=(file.mime||'application/octet-stream').toLowerCase();
    if(uriMime!==fileMime||(file.size!==undefined&&bytes.length!==file.size))throw new Error(`El archivo ${file.fileName} no coincide con su tipo o tamaño declarado.`);
    return {mime:fileMime,size:bytes.length};
  }
  function validateEvidenceMatch(meta,file){
    if(!isRecord(meta)||!file||meta.id!==file.id||meta.fileName!==file.fileName||meta.mime!==file.mime)throw new Error(`La evidencia ${meta?.id||''} no coincide con los metadatos de su archivo.`);
    const info=evidenceDataInfo(file);
    if(!Number.isSafeInteger(meta.size)||meta.size!==info.size)throw new Error(`El tamaño de la evidencia ${meta.id} no coincide con su archivo.`);
  }
  function parseControlReferences(value){
    return String(value||'').split(/[,;/]+/).map(code=>code.trim()).filter(Boolean);
  }
  function validateProjectImport(data){
    if(!isRecord(data))throw new Error('El archivo JSON debe contener un objeto de proyecto.');
    if(data.schemaVersion!==undefined&&(!Number.isInteger(data.schemaVersion)||data.schemaVersion<1))throw new Error('schemaVersion debe ser un entero positivo.');
    if(data.exportedAt!==undefined&&typeof data.exportedAt!=='string')throw new Error('exportedAt debe ser texto.');
    const base=defaultState();
    const project={...data};
    const evidenceFiles=project.evidenceFiles===undefined?[]:project.evidenceFiles;
    delete project.evidenceFiles;
    delete project.exportedAt;
    delete project.schemaVersion;
    ['meta','planning','problem','cloud','controls','implementation','hardening','validation','evaluation','evidence','activity'].forEach(key=>{
      if(!Object.prototype.hasOwnProperty.call(project,key))throw new Error(`Falta la sección obligatoria ${key}.`);
    });
    const arrays=['planning.tasks','planning.milestones','problem.actors','problem.characteristics','problem.requirements','problem.dependencies','problem.limitations','cloud.alternatives','controls','implementation.components','implementation.securityGroups','implementation.configurations','implementation.availability','validation.tests','validation.findings','evaluation.risks','evaluation.governance','evaluation.improvements','evidence','activity'];
    arrays.forEach(path=>requireArrayPath(project,path));
    if(!isRecord(project.implementation.architecture)||!isRecord(project.evaluation.cia))throw new Error('La arquitectura y el análisis CIA deben ser objetos.');
    if(!isRecord(project.hardening)||!Array.isArray(project.hardening.web)||!Array.isArray(project.hardening.db))throw new Error('La sección de hardening debe contener listas web y db.');
    ['meta','planning','problem','cloud','controls','implementation','validation','evaluation','evidence','activity'].forEach(key=>validateAgainstTemplate(base[key],project[key],key));
    ['web','db'].forEach(host=>project.hardening[host].forEach((item,index)=>{
      if(Array.isArray(item)){
        if(item.length!==2||item.some(value=>typeof value!=='string'))throw new Error(`Tipo inválido: hardening.${host}[${index}].`);
        project.hardening[host][index]={title:item[0],detail:item[1],done:false};
      }else if(!isRecord(item)||typeof item.title!=='string'||(item.detail!==undefined&&typeof item.detail!=='string')||(item.done!==undefined&&typeof item.done!=='boolean')){
        throw new Error(`Tipo inválido: hardening.${host}[${index}].`);
      }else{
        item.detail=typeof item.detail==='string'?item.detail:'';
        item.done=typeof item.done==='boolean'?item.done:false;
      }
    }));
    if(!Array.isArray(evidenceFiles))throw new Error('evidenceFiles debe ser una lista, incluso cuando no hay adjuntos.');
    const codes=new Set(),controlIds=new Set();
    project.controls.forEach((control,index)=>{
      if(!isRecord(control)||typeof control.id!=='string'||!control.id.trim()||typeof control.code!=='string'||!/^[A-Z]{2}-\d{1,3}(\(\d+\))?$/.test(control.code)||typeof control.title!=='string'||typeof control.status!=='string')throw new Error(`Control NIST inválido en la posición ${index+1}.`);
      if(codes.has(control.code)||controlIds.has(control.id))throw new Error(`Identificador o código NIST duplicado: ${control.code}.`);
      codes.add(control.code);
      controlIds.add(control.id);
    });
    const tasks=new Set();
    project.planning.tasks.forEach((task,index)=>{
      if(typeof task.id!=='string'||!task.id.trim()||tasks.has(task.id))throw new Error(`Identificador de tarea inválido o duplicado en la posición ${index+1}.`);
      tasks.add(task.id);
    });
    const evidenceIds=new Set();
    const filesById=new Map();
    evidenceFiles.forEach(file=>{
      evidenceDataInfo(file);
      if(filesById.has(file.id))throw new Error(`Archivo de evidencia duplicado: ${file.id}.`);
      filesById.set(file.id,file);
    });
    project.evidence.forEach((meta,index)=>{
      if(!isRecord(meta)||typeof meta.id!=='string'||!meta.id||typeof meta.title!=='string'||!meta.title.trim()||typeof meta.description!=='string'||!meta.description.trim()||typeof meta.component!=='string'||!meta.component.trim()||typeof meta.control!=='string'||typeof meta.taskId!=='string')throw new Error(`Metadatos de evidencia incompletos en la posición ${index+1}.`);
      if(evidenceIds.has(meta.id))throw new Error(`Referencia de evidencia duplicada: ${meta.id}.`);
      evidenceIds.add(meta.id);
      const file=filesById.get(meta.id);
      if(!file)throw new Error(`Falta el archivo asociado a la evidencia ${meta.id}.`);
      validateEvidenceMatch(meta,file);
      if(meta.taskId&&!tasks.has(meta.taskId))throw new Error(`La evidencia ${meta.id} referencia una tarea inexistente (${meta.taskId}).`);
      if(meta.control){
        const refs=parseControlReferences(meta.control);
        if(!refs.length||refs.some(code=>!codes.has(code)))throw new Error(`La evidencia ${meta.id} referencia un control NIST inexistente.`);
      }
      if(!meta.taskId&&!meta.control)throw new Error(`La evidencia ${meta.id} debe referenciar una tarea o un control NIST.`);
    });
    return {state:mergeDefaults(base,project),evidenceFiles};
  }
  function sanitizeLegacyState(){
    const seed=window.SGSeed||{};
    if(seed.implementation?.securityGroups){
      seed.implementation.securityGroups.forEach(seedSg=>{
        const i=(state.implementation.securityGroups||[]).findIndex(x=>x.id===seedSg.id);
        if(i>=0 && (!state.implementation.securityGroups[i].actualId)) state.implementation.securityGroups[i]={...state.implementation.securityGroups[i],...seedSg};
      });
    }
    const p3=state.validation?.tests?.find(x=>x.id==='P3');
    if(p3 && /CRUD|ampliar/.test(p3.observed||'')){
      p3.observed='SELECT e INSERT autorizados; UPDATE, DELETE y acceso a mysql.user rechazados. Evidencia positiva de menor privilegio.';
    }
    if(/CRUD|falta validar/.test(state.evaluation?.cia?.integrity||'')){
      state.evaluation.cia.integrity='AC-6, SI-10, AU-12: restricciones SQL, validación de entrada, consultas preparadas y auditoría; las pruebas finales deben adjuntarse como evidencia.';
    }
    const cmp=state.implementation?.components?.find(x=>x.id==='CMP-04');
    if(cmp && /UPDATE|DELETE|CRUD|ampliar/.test(cmp.access||'')){
      cmp.access='SELECT en categorías y estados; SELECT e INSERT en incidentes. Sin privilegios adicionales.';
      cmp.status='Verificado';
      cmp.evidence='SHOW GRANTS compartido; permisos limitados a ti3062_08.';
    }
    const cfg=state.implementation?.configurations?.find(x=>x.id==='CFG-007');
    if(cfg && /CRUD|UPDATE|DELETE|ampliar/.test(`${cfg.command||''} ${cfg.description||''}`)){
      cfg.component='Verificación de privilegios mínimos';
      cfg.command="SHOW GRANTS FOR 'app08'@'10.8.1.10';";
      cfg.filePath='MariaDB grants';
      cfg.description='Se verificaron SELECT en categorías y estados, y SELECT/INSERT en incidentes. Sin privilegios adicionales.';
    }
    const rnf=state.problem?.requirements?.find(x=>x.id==='RNF-11');
    if(rnf && /SA-11|tiempo|2 s/.test(`${rnf.description||''} ${rnf.control||''}`)){
      rnf.description='Validar entrada y operaciones normales de registro y listado mediante consultas preparadas.';
      rnf.control='SI-10';
    }
    if(seed.validation?.tests){
      seed.validation.tests.forEach(seedTest=>{
        const i=(state.validation.tests||[]).findIndex(x=>x.id===seedTest.id);
        if(i>=0){
          const current=state.validation.tests[i];
          state.validation.tests[i]={...seedTest,...current,name:seedTest.name,objective:seedTest.objective,command:seedTest.command,expected:seedTest.expected,control:seedTest.control,requirement:seedTest.requirement};
        }
      });
    }
  }
  async function load(){let saved=null;try{saved=JSON.parse(localStorage.getItem(KEY)||'null');}catch{}const previousRevision=localStorage.getItem('sgisi08_data_revision');if(saved&&previousRevision===DATA_REVISION){state=mergeDefaults(defaultState(),saved);}else{state=mergeDefaults(defaultState(),window.SGSeed||{});try{const r=await fetch('data/proyecto-08.json?v=2026-12-10-cierre-final-v2');if(r.ok){const initial=await r.json();const attachments=initial.evidenceFiles||[];delete initial.evidenceFiles;state=mergeDefaults(state,initial);for(const f of attachments)if(f?.id&&typeof f.data==='string'&&/^data:[^,]*;base64,[A-Za-z0-9+/=]*$/.test(f.data))await idbPut(f);}}catch{}}
    state.planning ||= {tasks:[],milestones:[]}; state.problem ||= {actors:[],characteristics:[],requirements:[],dependencies:[],limitations:[]};state.cloud ||= {alternatives:[]};state.implementation ||= {configurations:[],securityGroups:[],availability:[],components:[],architecture:{}};state.implementation.components ||= [];state.validation ||= {tests:[],findings:[]};state.evaluation ||= {cia:{},risks:[],governance:[],improvements:[]};state.evidence ||= [];state.activity ||= [];state.hardening ||= {web:[],db:[]};
    sanitizeLegacyState();
    ['web','db'].forEach(k=>{state.hardening[k]=(state.hardening[k]||[]).map(x=>typeof x==='string'?{title:x,detail:'Pendiente de evidencia.',done:false}:Array.isArray(x)?{title:x[0],detail:x[1],done:false}:x);});
    syncForms();
    localStorage.setItem('sgisi08_data_revision',DATA_REVISION);
    if(saved && previousRevision!==DATA_REVISION){
    $('#save-state').textContent='Datos actualizados';
    }
  }
  function persist(){try{localStorage.setItem(KEY,JSON.stringify(state));$('#save-state').textContent='Guardado local · '+new Date().toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit'});}catch(e){$('#save-state').textContent='Almacenamiento casi lleno';toast('No se pudo guardar: exporta un respaldo JSON.');}}
  function logActivity(text){state.activity.unshift({text,date:new Date().toISOString()});state.activity=state.activity.slice(0,12);persist();}
  function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toast._timer);toast._timer=setTimeout(()=>t.classList.remove('show'),2800);}
  const collectionPaths={tasks:'planning.tasks',milestones:'planning.milestones',actors:'problem.actors',characteristics:'problem.characteristics',requirements:'problem.requirements',dependencies:'problem.dependencies',limitations:'problem.limitations',alternatives:'cloud.alternatives',controls:'controls',securityGroups:'implementation.securityGroups',configurations:'implementation.configurations',availability:'implementation.availability',components:'implementation.components',tests:'validation.tests',findings:'validation.findings',risks:'evaluation.risks',governance:'evaluation.governance',improvements:'evaluation.improvements'};
  function getArr(path){const real=collectionPaths[path]||path;return real.split('.').reduce((o,k)=>o?.[k],state)||[];}
  function setArr(path,val){const p=path.split('.');const key=p.pop();const obj=p.reduce((o,k)=>o[k],state);obj[key]=val;}
  function actionButtons(collection,item){const alias=collectionPaths[collection]?collection:(Object.entries(collectionPaths).find(([,path])=>path===collection)?.[0]||collection);return `<div class="record-actions"><button class="icon-action" data-edit="${alias}" data-id="${esc(item.id)}" title="Editar">Editar</button><button class="icon-action" data-delete="${alias}" data-id="${esc(item.id)}" title="Eliminar">Eliminar</button></div>`;}
  function badge(s){return `<span class="status ${statusClass(s)}">${esc(s||'Sin estado')}</span>`;}
  function empty(msg){return `<div class="empty-state">${esc(msg)}</div>`;}
  function renderCards(path,target,fields){const arr=getArr(path);$(target).innerHTML=arr.length?arr.map(item=>`<div class="record-item"><div><b>${esc(item[fields[0]]||item.id||'Registro')}</b><p>${esc(item[fields[1]]||'')}</p><div class="record-meta">${fields.slice(2).map(f=>item[f]?`<span class="tag">${esc(item[f])}</span>`:'').join('')}</div></div>${actionButtons(path,item)}</div>`).join(''):empty('Aún no hay registros. Usa el botón para agregar uno.');}
  function table(path,target,columns,filterFn=()=>true){const arr=getArr(path).filter(filterFn);$(target).innerHTML=arr.length?`<table class="data-table"><thead><tr>${columns.map(c=>`<th>${esc(c.label)}</th>`).join('')}<th>Acciones</th></tr></thead><tbody>${arr.map(item=>`<tr>${columns.map(c=>`<td>${c.render?c.render(item):esc(item[c.key]||'—')}</td>`).join('')}<td>${actionButtons(path,item)}</td></tr>`).join('')}</tbody></table>`:empty('No hay registros para mostrar.');}
  function renderPlanning(){renderCards('planning.milestones','#milestones-list',['title','deliverable','dueDate','status']);const tasks=state.planning.tasks;const done=tasks.filter(x=>x.status==='Completada').length;const prog=tasks.filter(x=>x.status==='En progreso').length;const overdue=tasks.filter(x=>x.endDate&&x.endDate<today()&&x.status!=='Completada').length;$('#task-total').textContent=tasks.length;$('#task-done').textContent=done;$('#task-progress-count').textContent=prog;$('#task-overdue').textContent=overdue;const roles=['Administración','Desarrollo','Auditoría'];$('#role-summary').innerHTML=roles.map(r=>{const n=tasks.filter(t=>t.role===r).length;return `<div class="role-row"><span>${r}</span><div class="role-bar"><span style="width:${tasks.length?n/tasks.length*100:0}%"></span></div><b>${n}</b></div>`}).join('');const q=($('#task-search')?.value||'').toLowerCase();const f=$('#task-filter')?.value||'';table('planning.tasks','#tasks-table',[{label:'ID',key:'id'},{label:'Tarea',render:x=>`<strong>${esc(x.title)}</strong><small>${esc(x.description)}</small>`},{label:'Rol / responsable',render:x=>`${esc(x.role)}<small>${esc(x.owner||'Sin asignar')}</small>`},{label:'Fechas',render:x=>`${fmtDate(x.startDate)} → ${fmtDate(x.endDate)}`},{label:'Dependencia',key:'dependency'},{label:'Estado',render:x=>badge(x.status)}],x=>(!f||x.status===f)&&(!q||[x.id,x.title,x.description,x.owner,x.role].join(' ').toLowerCase().includes(q)));}
  function renderProblem(){renderCards('problem.actors','#actors-list',['name','role','interest']);renderCards('problem.characteristics','#characteristics-list',['name','description','designImpact']);table('problem.requirements','#requirements-table',[{label:'ID',render:x=>`<b>${esc(x.id)}</b>`},{label:'Tipo',key:'type'},{label:'Descripción',key:'description'},{label:'Prioridad',render:x=>badge(x.priority)},{label:'Aceptación',key:'acceptance'},{label:'Control',key:'control'},{label:'Estado',render:x=>badge(x.status)}]);renderCards('problem.dependencies','#dependencies-list',['name','type','impact']);renderCards('problem.limitations','#limitations-list',['name','impact','mitigation']);}
  function renderCloud(){table('cloud.alternatives','#alternatives-table',[{label:'Proveedor',render:x=>`<strong>${esc(x.provider)}</strong><small>${esc(x.status)}</small>`},{label:'Servicios equivalentes',key:'services'},{label:'Seguridad',key:'security'},{label:'Disponibilidad',key:'availability'},{label:'Costo mensual',render:x=>x.cost?`${esc(x.cost)} ${esc(x.currency)}`:'<span class="status warn">Sin cotizar</span>'},{label:'Fuente / fecha',render:x=>`${x.sourceUrl?`<a href="${esc(x.sourceUrl)}" target="_blank" rel="noopener noreferrer">Calculadora ↗</a>`:'—'}<small>${fmtDate(x.quoteDate)}</small>`}]);renderCosts();}
  function renderCosts(){
    const providers=(state.cloud.alternatives||[]);
    const byId=new Map(providers.map(x=>[x.id,x]));
    const aws=byId.get('CLOUD-AWS'),azure=byId.get('CLOUD-AZURE'),gcp=byId.get('CLOUD-GCP');
    const getCost=x=>Number.parseFloat(String(x?.cost??x?.monthlyCost??x?.baseCost??x?.publicIpv4Cost??x?.snapshotCost??'0').replace(',','.'))||0;
    const providerCards=[
      ['CLOUD-AWS','AWS','aws',aws,'Proveedor seleccionado','2 EC2 t3.micro'],
      ['CLOUD-AZURE','Microsoft Azure','azure',azure,'Tarifas adicionales provisionales','2 B1ms'],
      ['CLOUD-GCP','Google Cloud','gcp',gcp,'Configuración estimada','2 e2-micro']
    ];
    $('#cost-provider-cards').innerHTML=providerCards.map(([id,name,cls,p,selectedNote,instances])=>{
      const monthly=getCost(p),annual=(p?.annualCost||monthly*12).toFixed(2).replace('.',',');
      return `<article class="cost-provider-card ${cls}"><h3>${esc(name)}</h3><div class="cost-total">USD ${monthly.toFixed(2).replace('.',',')}</div><small>mensuales</small><p><b>USD ${esc(annual)} anual</b></p><small>${esc(p?.region||'')} · ${esc(instances)}</small><span class="cost-status">${esc(p?.estimateStatus||'Cotizado')}</span><small>${esc(selectedNote)}</small></article>`;
    }).join('');
    const items=[['AWS',getCost(aws),'#f4a261'],['Microsoft Azure',getCost(azure),'#61a5ff'],['Google Cloud',getCost(gcp),'#69ca8b']];
    const max=Math.max(...items.map(x=>x[1]));
    $('#cost-chart').innerHTML=items.map(([name,cost,color])=>`<div class="cost-chart-row"><div class="cost-chart-name">${esc(name)}</div><div class="cost-chart-track"><div class="cost-chart-bar" style="width:${max?cost/max*100:0}%;background:${color}"></div></div><div class="cost-chart-value"><b>USD ${cost.toFixed(2).replace('.',',')}</b><small>/mes</small></div></div>`).join('');
    const rows=[
      ['Cotización base',`${getCost({cost:aws?.baseCost}).toFixed(2).replace('.',',')} USD`,`${getCost({cost:azure?.baseCost}).toFixed(2).replace('.',',')} USD`,`${getCost({cost:gcp?.baseCost}).toFixed(2).replace('.',',')} USD`],
      ['IPv4 pública adicional',`${getCost({cost:aws?.publicIpv4Cost}).toFixed(2).replace('.',',')} USD`,`${getCost({cost:azure?.publicIpv4Cost}).toFixed(2).replace('.',',')} USD provisional`,`${getCost({cost:gcp?.publicIpv4Cost}).toFixed(2).replace('.',',')} USD estimado`],
      ['Snapshots adicionales',`${getCost({cost:aws?.snapshotCost}).toFixed(2).replace('.',',')} USD`,'Incluidos en cotización base',`${getCost({cost:gcp?.snapshotCost}).toFixed(2).replace('.',',')} USD estimado`],
      ['Total mensual',`${getCost(aws).toFixed(2).replace('.',',')} USD`,`${getCost(azure).toFixed(2).replace('.',',')} USD provisional`,`${getCost(gcp).toFixed(2).replace('.',',')} USD estimado`],
      ['Total anual',`${(aws?.annualCost||getCost(aws)*12).toFixed(2).replace('.',',')} USD`,`${(azure?.annualCost||getCost(azure)*12).toFixed(2).replace('.',',')} USD provisional`,`${(gcp?.annualCost||getCost(gcp)*12).toFixed(2).replace('.',',')} USD estimado`]
    ];
    $('#cost-summary-table').innerHTML=`<table class="data-table"><thead><tr><th>Concepto</th><th>AWS</th><th>Microsoft Azure</th><th>Google Cloud</th></tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    const fmt=n=>Number(n).toFixed(2).replace('.',',')+' USD';
    const breakdown=[
      ['AWS',[`Dos instancias EC2: ${fmt(aws?.components?.instances||15.18)}`,`Almacenamiento EBS gp3: ${fmt(aws?.components?.ebs||4)}`,`Subtotal calculadora: ${fmt(aws?.baseCost||19.18)}`,`IPv4 pública: ${fmt(aws?.publicIpv4Cost||3.65)}`,`Snapshots: ${fmt(aws?.snapshotCost||2.5)}`,`Total: ${fmt(getCost(aws))}`]],
      ['Microsoft Azure',[`Máquinas virtuales: ${fmt(azure?.components?.virtualMachines||30.22)}`,`Discos: ${fmt(azure?.components?.disks||4.8)}`,`Snapshots: ${fmt(azure?.components?.snapshots||6.6)}`,`Subtotal calculadora: ${fmt(azure?.baseCost||41.62)}`,`IPv4 pública provisional: ${fmt(azure?.publicIpv4Cost||3.65)}`,`Total provisional: ${fmt(getCost(azure))}`]],
      ['Google Cloud',[`Cotización base: ${fmt(gcp?.baseCost||23.12)}`,`IPv4 pública estimada: ${fmt(gcp?.publicIpv4Cost||3.65)}`,`Snapshots estimados: ${fmt(gcp?.snapshotCost||2.5)}`,`Total estimado: ${fmt(getCost(gcp))}`]]
    ];
    $('#cost-breakdown').innerHTML=breakdown.map(([name,items])=>`<article class="cost-breakdown-card"><h3>${esc(name)}</h3><ul>${items.map(x=>{const i=x.lastIndexOf(':');const label=i>0?x.slice(0,i):x;const value=i>0?x.slice(i+1):'';return `<li><span>${esc(label)}</span><b>${esc(value)}</b></li>`}).join('')}</ul></article>`).join('');
    const infra=[
      ['Cantidad de instancias','2','2','2'],['Tipo de instancia',aws?.instanceType||'t3.micro',azure?.instanceType||'B1ms',gcp?.instanceType||'e2-micro'],['RAM por instancia',(aws?.memoryGiB||1)+' GiB',(azure?.memoryGiB||2)+' GiB',(gcp?.memoryGiB||1)+' GiB'],['Sistema operativo',aws?.os||'Ubuntu/Linux',azure?.os||'Ubuntu/Linux',gcp?.os||'Ubuntu/Linux'],['Almacenamiento por instancia',(aws?.diskGiBPerInstance||25)+' GiB',(azure?.diskGiBPerInstance||32)+' GiB',(gcp?.diskGiBPerInstance||25)+' GiB'],['Almacenamiento total',(aws?.diskTotalGiB||50)+' GiB',(azure?.diskTotalGiB||64)+' GiB',(gcp?.diskTotalGiB||50)+' GiB'],['Horas mensuales por instancia',String(aws?.hoursPerMonth||730),String(azure?.hoursPerMonth||730),String(gcp?.hoursPerMonth||730)],['Región',aws?.region||'us-east-1',azure?.region||'East US',gcp?.region||'us-east4'],['Modalidad','Pago por uso','Pago por uso','Pago por uso'],['Disco / detalle',aws?.diskType||'EBS gp3',azure?.diskType||'SSD estándar E4 LRS',gcp?.diskType||'SSD Persistent Disk']
    ];
    $('#cost-infrastructure-table').innerHTML=`<table class="data-table"><thead><tr><th>Característica</th><th>AWS</th><th>Microsoft Azure</th><th>Google Cloud</th></tr></thead><tbody>${infra.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    const links=[
      ['AWS Pricing Calculator','https://calculator.aws/#/estimate?id=1d3fd7be59e4f39e49cc5f3aefbe4f1629976e2d','Cotización AWS · 10-12-2026'],
      ['Microsoft Azure Pricing Calculator','https://azure.microsoft.com/pricing/calculator/','Calculadora oficial; Azure no publicó una cotización personalizada guardada.'],
      ['Google Cloud Pricing Calculator','https://cloud.google.com/products/calculator?dl=CjhDaVF3TVRoa01qQmxaUzAxTVRZM0xUUXhZamd0T1RGa01DMDBNbU5tT1RNMVpURmlNMllRQVE9PRAIGiRFNjJERDdBMS1FNTc2LTQ3MEMtOEJBMC03ODk3OEQwMzM0QkE','Cotización Google Cloud · 10-12-2026']
    ];
    $('#cost-calculator-links').innerHTML=links.map(([name,url,desc])=>`<article class="calculator-card"><h3>${esc(name)}</h3><p>${esc(desc)}</p><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">Abrir calculadora ↗</a></article>`).join('');
    const awsCost=getCost(aws),azureCost=getCost(azure),gcpCost=getCost(gcp);
    $('#cost-selection-text').textContent='Se seleccionó AWS porque presentó el menor costo mensual estimado entre las configuraciones cotizadas y permitió implementar la arquitectura requerida mediante AWS Academy. Sus servicios EC2, VPC, Security Groups y EBS facilitaron la separación de servidores, el control de acceso y la implementación de respaldos y recuperación.';
    $('#cost-difference').textContent=`Comparado con Azure, la cotización AWS fue USD ${(Math.max(0,azureCost-awsCost)).toFixed(2).replace('.',',')} menor mensualmente; comparado con Google Cloud, USD ${(Math.max(0,gcpCost-awsCost)).toFixed(2).replace('.',',')} menor. Diferencias calculadas dentro de las configuraciones comparadas.`;
  }
  function renderControls(){
    const details=new Map((window.SGNistMapping||[]).map(item=>[item.code,item]));
    const query=($('#control-search')?.value||'').trim().toLowerCase();
    const category=$('#nist-tabs .nist-tab.active')?.dataset.nistCategory||'Todas';
    const layer=$('#control-layer-filter')?.value||'';
    const status=$('#control-status-filter')?.value||'';
    const rows=state.controls.filter(control=>{
      const detail=details.get(control.code);
      const controlCategory=detail?.categoria||control.layer||'Sin clasificar';
      const searchable=[control.code,control.title,control.risk,control.application,control.layer,control.requirement,control.status,control.justification,control.evidence,detail?.name,detail?.descripcion,detail?.implementacion,detail?.componente,detail?.evidence].join(' ').toLowerCase();
      return (category==='Todas'||controlCategory===category||control.layer===category)
        &&(!layer||control.layer===layer)
        &&(!status||control.status===status)
        &&(!query||searchable.includes(query));
    });
    const implemented=rows.filter(x=>['Implementado','Verificado','Completado','Cumplimiento'].includes(x.status)).length;
    const partial=rows.filter(x=>x.status==='Parcial').length;
    const pending=rows.filter(x=>/^(Pendiente|Por validar|Bloquead|Brecha|Fallid)/i.test(x.status||'')).length;
    $('#nist-summary').innerHTML=`<article><span class="summary-icon cyan">⬡</span><div><b>${rows.length}</b><small>Controles visibles</small></div></article><article><span class="summary-icon green">✓</span><div><b>${implemented}</b><small>Implementados</small></div></article><article><span class="summary-icon amber">◐</span><div><b>${partial}</b><small>Parciales</small></div></article><article><span class="summary-icon red">!</span><div><b>${pending}</b><small>Pendientes</small></div></article>`;
    $('#nist-controls-grid').innerHTML=rows.length?rows.map((control,i)=>{
      const detail=details.get(control.code);
      const description=detail?.descripcion||control.risk||control.application||'';
      const implementation=control.justification||detail?.implementacion||control.application||'Pendiente de descripción técnica.';
      const component=control.application||detail?.componente||'Pendiente de registro.';
      const evidence=control.evidence||detail?.evidence||'Pendiente de evidencia.';
      const controlCategory=detail?.categoria||control.layer||'Sin clasificar';
      return `<article class="nist-control-card"><button class="nist-control-head" type="button" data-nist-toggle="${i}" aria-expanded="false"><span class="nist-code">${esc(control.code)}</span><span class="nist-control-title"><b>${esc(control.title)}</b><small>${esc(description)}</small></span>${badge(control.status)}<span class="nist-chevron">⌄</span></button><div class="nist-control-detail"><div><span>Aplicación en SGISI-08</span><p>${esc(implementation)}</p></div><div><span>Componente involucrado</span><p>${esc(component)}</p></div><div><span>Evidencia / configuración</span><p>${esc(evidence)}</p></div><div class="nist-card-actions"><span class="tag">${esc(controlCategory)}</span><button class="icon-action" type="button" data-nist-edit="${esc(control.code)}">Editar registro</button></div></div></article>`;
    }).join(''):empty('No hay controles que coincidan con la búsqueda.');
    $('#control-count').textContent=`${rows.length} de ${state.controls.length} controles`;
    $('#controls-table').innerHTML=rows.length?`<table class="data-table"><thead><tr><th>Código</th><th>Control</th><th>Riesgo mitigado</th><th>Punto de aplicación</th><th>Capa</th><th>RF/RNF</th><th>Estado</th><th>Acciones</th></tr></thead><tbody>${rows.map(control=>`<tr><td><b>${esc(control.code)}</b></td><td>${esc(control.title)}</td><td>${esc(control.risk)}</td><td>${esc(control.application)}</td><td>${esc(control.layer)}</td><td>${esc(control.requirement)}</td><td>${badge(control.status)}</td><td>${actionButtons('controls',control)}</td></tr>`).join('')}</tbody></table>`:empty('No hay controles que coincidan con el filtro.');
  }
  function renderArchitecture(){const a=state.implementation.architecture;const values={vpc:`${a.vpc} · ${a.vpcCidr}`,publicSubnet:`SUBRED PÚBLICA · ${a.publicSubnet}`,privateSubnet:`SUBRED PRIVADA · ${a.privateSubnet}`,webHostname:`EC2 ${a.webHostname}`,webIp:`${a.webIp}`,dbHostname:`EC2 ${a.dbHostname}`,dbIp:`${a.dbIp}`,internetGateway:`Internet Gateway · ${a.internetGateway}`};Object.entries(values).forEach(([k,v])=>{const el=$(`[data-arch="${k}"]`);if(el)el.textContent=v;});const route=$('.route-labels span:last-child');if(route){route.textContent=a.privateNoInternet?'rt-privada: solo ruta local · sin salida a Internet':'ATENCIÓN: verificar aislamiento de la subred privada';route.style.color=a.privateNoInternet?'':'#fbbf24';}}
  function renderImplementation(){renderArchitecture();table('implementation.components','#components-table',[{label:'Componente / endpoint',render:x=>`<b>${esc(x.name)}</b><small>${esc(x.type)}</small>`},{label:'Capa',key:'layer'},{label:'Rol protector',key:'role'},{label:'Control de acceso',key:'access'},{label:'RF/RNF · NIST',render:x=>`${esc(x.requirement)}<small>${esc(x.control)}</small>`},{label:'Estado',render:x=>badge(x.status)},{label:'Evidencia',key:'evidence'}]);table('implementation.securityGroups','#security-groups-table',[{label:'Grupo',key:'group'},{label:'Protocolo / puerto',render:x=>`${esc(x.protocol)} · ${esc(x.port)}`},{label:'Origen',key:'source'},{label:'Propósito',key:'purpose'},{label:'ID real',key:'actualId'},{label:'Estado',render:x=>badge(x.status)},{label:'Evidencia',key:'evidence'}]);table('implementation.configurations','#configurations-table',[{label:'Fecha',render:x=>fmtDate(x.date)},{label:'Componente / servidor',render:x=>`<b>${esc(x.component)}</b><small>${esc(x.server)}</small>`},{label:'Descripción',render:x=>`${esc(x.description)}<small>${esc(x.filePath)}</small>`},{label:'Responsable / rol',render:x=>`${esc(x.owner)}<small>${esc(x.role)}</small>`},{label:'NIST',key:'control'},{label:'Estado',render:x=>badge(x.status)}]);renderCards('implementation.availability','#availability-list',['type','description','status','evidence']);['web','db'].forEach(k=>{$(`#${k}-hardening`).innerHTML=state.hardening[k].map((t,i)=>{const key=`${k}-${i}`;const checked=!!state.hardening[k][i]?.done;return `<label class="hardening-row"><input type="checkbox" data-hardening="${key}" ${checked?'checked':''}><span><b>${esc(t.title||t[0]||t)}</b><small>${esc(t.detail||t[1]||'Pendiente de evidencia.')}</small></span></label>`}).join('');});}
  function renderEvidence(){const q=($('#evidence-search')?.value||'').toLowerCase(),f=$('#evidence-type-filter')?.value||'';const arr=state.evidence.filter(x=>(!q||[x.title,x.description,x.component,x.control,x.taskId,x.fileName].join(' ').toLowerCase().includes(q))&&(!f||x.type===f));$('#evidence-grid').innerHTML=arr.length?arr.map(x=>`<article class="evidence-card"><div class="evidence-thumb" id="thumb-${esc(x.id)}">${x.type==='Captura'?'▧':x.type==='Log'?'≋':x.type==='Configuración'?'⌘':'▤'}</div><b>${esc(x.title)}</b><p>${esc(x.description||'Pendiente de descripción')}</p><small><b>${esc(x.id)}</b> · ${esc(x.fileName)} · ${fmtDate(x.date)}<br>${esc(x.component||'Componente pendiente')} · ${esc(x.control||x.taskId||'Referencia pendiente')}</small><div class="record-actions"><button class="icon-action" data-evidence-open="${esc(x.id)}">Abrir</button><button class="icon-action" data-evidence-edit="${esc(x.id)}">Editar</button><button class="icon-action" data-evidence-delete="${esc(x.id)}">Eliminar</button></div></article>`).join(''):empty('No hay evidencias registradas.');arr.filter(x=>x.type==='Captura'&&/^image\/(png|jpeg|webp|gif)$/i.test(x.mime||'')).forEach(async meta=>{try{const file=await idbGet(meta.id);if(file){validateEvidenceMatch(meta,file);if(/^data:image\/(png|jpeg|webp|gif);base64,/.test(file.data)){const img=document.createElement('img');img.src=file.data;const el=$(`#thumb-${CSS.escape(meta.id)}`);if(el)el.replaceChildren(img);}}}catch(error){toast(`No se pudo validar la evidencia ${meta.id}: ${error.message}`);}});}
  function renderTests(){const tests=state.validation.tests;const approved=tests.filter(x=>x.status==='Aprobada').length,failed=tests.filter(x=>x.status==='Fallida'||x.status==='Hallazgo documentado').length,pending=tests.length-approved-failed;$('#test-pass-count').textContent=approved;$('#test-fail-count').textContent=failed;$('#test-pending-count').textContent=pending;$('#test-total-count').textContent=tests.length;table('validation.tests','#tests-table',[{label:'ID',render:x=>`<b>${esc(x.id)}</b>`},{label:'Prueba / objetivo',render:x=>`<strong>${esc(x.name)}</strong><small>${esc(x.objective)}</small>`},{label:'Comando',render:x=>`<code>${esc(x.command)}</code>`},{label:'Esperado / obtenido',render:x=>`${esc(x.expected)}<small>${esc(x.observed||'Pendiente de resultado')}</small>`},{label:'Control / RF',render:x=>`${esc(x.control)}<small>${esc(x.requirement)}</small>`},{label:'Estado',render:x=>badge(x.status)},{label:'Evidencia',key:'evidence'}]);table('validation.findings','#findings-table',[{label:'Hallazgo',key:'title'},{label:'Clasificación',render:x=>badge(x.classification)},{label:'Severidad',render:x=>badge(x.severity)},{label:'CIA',key:'impact'},{label:'Análisis',key:'analysis'},{label:'Recomendación',key:'recommendation'},{label:'RF/RNF · NIST',render:x=>`${esc(x.requirement)}<small>${esc(x.control)}</small>`},{label:'Estado',render:x=>badge(x.status)}]);}
  function renderGovernance(){table('evaluation.risks','#risks-table',[{label:'Riesgo',key:'title'},{label:'Probabilidad / impacto',render:x=>`${esc(x.probability)} / ${esc(x.impact)}`},{label:'Nivel',render:x=>badge(x.level)},{label:'CIA',key:'cia'},{label:'Responsable',key:'owner'},{label:'Tratamiento',key:'treatment'},{label:'Estado',render:x=>badge(x.status)},{label:'NIST',key:'control'}]);renderCards('evaluation.governance','#governance-list',['domain','control','status','frequency']);table('evaluation.improvements','#improvements-table',[{label:'Riesgo / hallazgo',key:'risk'},{label:'Acción',key:'action'},{label:'Responsable',key:'owner'},{label:'Fecha objetivo',render:x=>fmtDate(x.dueDate)},{label:'NIST',key:'control'},{label:'Estado',render:x=>badge(x.status)},{label:'Evidencia',key:'evidence'}]);}
  function reportChecks(){const applicable=state.controls.filter(x=>x.status==='Aplicable'||x.status==='Implementado');const checks=[['Identificación','Estudiante, NN, fecha de generación automática, URL del sistema y repositorio',!!(state.meta.student&&state.meta.systemUrl&&state.meta.repositoryUrl)],['Planificación','Todas las tareas con rol, responsable, inicio, término, dependencia y estado',state.planning.tasks.length>0&&state.planning.tasks.every(x=>x.owner&&x.role&&x.startDate&&x.endDate&&x.dependency)],['Problemática','Contexto, procesos, necesidades, actores, 3–5 características, RF/RNF, dependencias y limitaciones',!!state.problem.context&&!!state.problem.processes&&!!state.problem.criticalNeeds&&state.problem.actors.length>0&&state.problem.characteristics.length>=3&&state.problem.characteristics.length<=5&&state.problem.requirements.length>0&&state.problem.dependencies.length>0&&state.problem.limitations.length>0],['Alternativas cloud','Al menos dos proveedores con servicios, seguridad, disponibilidad, costo, fuente oficial y fecha; selección justificada',state.cloud.alternatives.filter(x=>x.cost&&x.sourceUrl&&x.quoteDate).length>=2&&!!state.cloud.selectedProvider&&!!state.cloud.justification],['Controles NIST','Todos los controles seleccionados con riesgo, punto, capa, RF/RNF y justificación',applicable.length>0&&applicable.every(x=>x.risk&&x.application&&['Identidad','Red','Aplicación','Proveedor'].includes(x.layer)&&x.requirement&&x.justification)],['Implementación','Bitácora fechada, responsable y evidencia; 4 SG; hardening; AZ, backup diario, restore y dos snapshots',state.implementation.configurations.length>0&&state.implementation.securityGroups.length>=4&&state.implementation.securityGroups.every(x=>x.status==='Verificado'&&x.evidence&&state.evidence.some(e=>x.evidence.includes(e.id)))&&state.implementation.availability.length>=5&&state.implementation.availability.every(x=>x.status==='Verificado'&&x.evidence&&state.evidence.some(e=>x.evidence.includes(e.id)))&&state.hardening.web.length>0&&state.hardening.web.every(x=>x.done)&&state.hardening.db.length>0&&state.hardening.db.every(x=>x.done)&&state.evidence.length>0&&state.implementation.configurations.every(x=>x.date&&x.owner&&x.role&&(x.command||x.filePath)&&x.evidence&&state.evidence.some(e=>x.evidence.includes(e.id)))],['Validación','P1–P8 con comando, resultado esperado/obtenido, captura y control NIST',Array.from({length:8},(_,i)=>`P${i+1}`).every(id=>state.validation.tests.some(x=>x.id===id&&x.observed&&x.evidence&&x.command&&x.expected&&x.control&&state.evidence.some(e=>x.evidence.includes(e.id))))],['Evaluación final','CIA, riesgos residuales, Gobierno TI y una mejora asociada a cada riesgo',[state.evaluation.cia.confidentiality,state.evaluation.cia.integrity,state.evaluation.cia.availability].every(Boolean)&&state.evaluation.risks.length>0&&state.evaluation.governance.length>=5&&state.evaluation.risks.every(r=>state.evaluation.improvements.some(i=>i.risk===r.id&&i.action&&i.owner&&i.control))]];const complete=checks.filter(x=>x[2]).length;$('#report-checklist').innerHTML=checks.map(x=>`<div class="check-row"><i class="${x[2]?'good':''}">${x[2]?'✓':'!'}</i><span><b>${esc(x[0])}</b><br>${esc(x[1])}</span><span class="tag">${x[2]?'Completo':'Pendiente'}</span></div>`).join('');$('#readiness-label').textContent=complete===8?'Listo para revisión':`Faltan ${8-complete} secciones`;return {checks,complete,percent:Math.round(complete/8*100)};}
  function renderDashboard(){const tasks=state.planning.tasks,done=tasks.filter(x=>x.status==='Completada').length,progress=tasks.length?Math.round(done/tasks.length*100):0;$('#metric-progress').textContent=progress+'%';$('#metric-progress-bar').style.width=progress+'%';$('#metric-task-caption').textContent=`${done} de ${tasks.length} tareas completadas`;
    const applied=state.controls.filter(x=>x.status==='Aplicable'||x.status==='Implementado').length,implemented=state.controls.filter(x=>x.status==='Implementado').length;$('#metric-controls').textContent=state.controls.length;$('#metric-control-caption').textContent=`${implemented} implementados · ${applied} aplicables`;
    const approved=state.validation.tests.filter(x=>/^P[1-8]$/.test(x.id)&&x.status==='Aprobada').length;$('#metric-tests').textContent=`${approved}/${state.validation.tests.filter(x=>/^P[1-8]$/.test(x.id)).length||8}`;$('#metric-test-caption').textContent=`${state.validation.tests.filter(x=>x.status==='Fallida').length} fallidas · ${state.validation.tests.filter(x=>x.status==='Pendiente'||x.status==='Pendiente de evidencia').length} pendientes`;
    const risks=state.evaluation.risks.filter(x=>x.status!=='Cerrado');$('#metric-risks').textContent=risks.length;$('#metric-risk-caption').textContent=`${risks.filter(x=>['Alto','Crítico'].includes(x.level)).length} altos / críticos`;
    const r=reportChecks();$('#readiness-value').textContent=r.percent+'%';$('#readiness-ring').style.setProperty('--rate',r.percent);$('#readiness-list').innerHTML=r.checks.map(x=>`<div class="readiness-row"><span><i class="${x[2]?'done':''}"></i>${esc(x[0])}</span><span>${x[2]?'OK':'Pendiente'}</span></div>`).join('');}
  function renderAll(){renderPlanning();renderProblem();renderCloud();renderControls();renderImplementation();renderEvidence();renderTests();renderGovernance();renderDashboard();updateProjectLinks();}
  function updateProjectLinks(){document.querySelectorAll('[data-project-link]').forEach(link=>{const key=link.dataset.projectLink;const value=state.meta?.[key]||'';if(/^https?:\/\//i.test(value)){link.href=value;link.classList.remove('hidden');}else{link.removeAttribute('href');link.classList.add('hidden');}});}
  function openModal(collection,item=null){const schema=schemas[collection];if(!schema)return;const isEdit=!!item;$('#modal-eyebrow').textContent=collectionLabels[collection].toUpperCase();$('#modal-title').textContent=(isEdit?'Editar ':'Nuevo ')+collectionLabels[collection].toLowerCase();$('#record-form').dataset.collection=collection;$('#record-form').dataset.id=item?.id||'';$('#modal-fields').innerHTML=schema.map(f=>{const [key,label,type,reqOrOptions,maybeOptions]=f;let required=false,options=[];if(typeof reqOrOptions==='boolean')required=reqOrOptions;if(Array.isArray(reqOrOptions))options=reqOrOptions;if(type==='selectDynamic'){options=(state.planning.milestones||[]).map(x=>x.id+' · '+x.title);}const val=item?.[key]??'';let control='';if(type==='textarea')control=`<textarea name="${key}" rows="3" ${required?'required':''}>${esc(val)}</textarea>`;else if(type==='select'||type==='selectDynamic')control=`<select name="${key}" ${required?'required':''}><option value="">Seleccionar…</option>${options.map(o=>`<option value="${esc(o)}" ${val===o?'selected':''}>${esc(o)}</option>`).join('')}</select>`;else control=`<input name="${key}" type="${type==='url'?'url':type==='date'?'date':'text'}" value="${esc(val)}" ${required?'required':''}>`;return `<label>${esc(label)}${control}</label>`;}).join('');$('#record-dialog').showModal();}
  function saveModal(e){
    e.preventDefault();
    const form=e.currentTarget,collection=form.dataset.collection,id=form.dataset.id;
    const fd=new FormData(form),obj={};
    for(const [key,value] of fd.entries())obj[key]=String(value).trim();
    const records=getArr(collection);
    if(collection==='requirements'&&records.some(x=>x.id===obj.id&&x.id!==id)){toast('Identificador duplicado.');return;}
    if(collection==='requirements'&&!/^(RF|RNF)-\d{2,}$/i.test(obj.id)){toast('Usa identificadores como RF-01 o RNF-01.');return;}
    if(collection==='controls'&&!/^[A-Z]{2}-\d{1,3}(\(\d+\))?$/.test(obj.code)){toast('Revisa el código NIST (ej. AC-6 o IA-2(1)).');return;}
    if(collection==='controls'&&records.some(x=>x.code===obj.code&&x.id!==id)){toast('Ya existe un control con ese código NIST.');return;}
    if(id){const index=records.findIndex(x=>x.id===id);if(index>=0)records[index]={...records[index],...obj};}
    else{obj.id=obj.id||uid();records.push(obj);}
    persist();
    logActivity(`${id?'Actualizado':'Agregado'}: ${collectionLabels[collection]} · ${obj.title||obj.name||obj.code||obj.id}`);
    $('#record-dialog').close();
    renderAll();
    toast('Registro guardado correctamente.');
  }
  function removeRecord(collection,id){if(!confirm('¿Eliminar este registro? Esta acción no se puede deshacer.'))return;const arr=getArr(collection);const i=arr.findIndex(x=>x.id===id);if(i>=0)arr.splice(i,1);persist();logActivity(`Eliminado: ${collectionLabels[collection]} · ${id}`);renderAll();toast('Registro eliminado.');}
  function setForm(form,data){Object.entries(data).forEach(([k,v])=>{const el=form.elements[k];if(el)el.value=v??'';});}
  function syncForms(){
    setProjectForm();
    setForm($('#problem-form'),state.problem);
    setForm($('#cia-form'),state.evaluation.cia||{});
    setForm($('#cloud-form'),state.cloud);
    Object.entries(state.implementation.architecture||{}).forEach(([key,value])=>{const el=$(`#architecture-form [name="${key}"]`);if(el){if(el.type==='checkbox')el.checked=!!value;else el.value=value??'';}});
  }
  function formObject(form){return Object.fromEntries([...new FormData(form).entries()]);}
  function exportJSON(){return JSON.stringify({...state,exportedAt:new Date().toISOString(),schemaVersion:3},null,2);}
  function download(name,blob){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000);}
  async function exportProject(){try{const files=await idbAll();const payload=JSON.parse(exportJSON());payload.evidenceFiles=files;download('proyecto-08.json',new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}));toast('Respaldo JSON exportado con evidencias.');}catch(error){toast(`No se pudo exportar el proyecto: ${error.message}`);}}
  async function importProject(file){
    const previousState=state;
    let previousValue=null,previousRevision=null;
    let previousFiles,filesChanged=false,storageChanged=false;
    try{
      previousValue=localStorage.getItem(KEY);
      previousRevision=localStorage.getItem('sgisi08_data_revision');
      const {state:importedState,evidenceFiles}=validateProjectImport(JSON.parse(await file.text()));
      if(!confirm('¿Reemplazar el proyecto y sus evidencias actuales? Esta acción sustituye los datos almacenados en este navegador.'))return;
      previousFiles=await idbAll();
      await idbReplaceAll(evidenceFiles);
      filesChanged=true;
      state=importedState;
      storageChanged=true;
      localStorage.setItem(KEY,JSON.stringify(state));
      localStorage.setItem('sgisi08_data_revision',DATA_REVISION);
      syncForms();
      renderAll();
      $('#save-state').textContent='Proyecto importado · '+new Date().toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit'});
      toast('Proyecto importado y restaurado correctamente.');
    }catch(error){
      const recoveryErrors=[];
      state=previousState;
      if(filesChanged){
        try{await idbReplaceAll(previousFiles);}catch(recoveryError){recoveryErrors.push(`No se pudieron recuperar los adjuntos anteriores: ${recoveryError.message}`);}
      }
      if(storageChanged){
        try{
          if(previousValue===null)localStorage.removeItem(KEY);else localStorage.setItem(KEY,previousValue);
          if(previousRevision===null)localStorage.removeItem('sgisi08_data_revision');else localStorage.setItem('sgisi08_data_revision',previousRevision);
        }catch(recoveryError){recoveryErrors.push(`No se pudo recuperar el almacenamiento anterior: ${recoveryError.message}`);}
      }
      try{syncForms();renderAll();}catch(recoveryError){recoveryErrors.push(`No se pudo restaurar la vista anterior: ${recoveryError.message}`);}
      const recoveryMessage=recoveryErrors.length?` ${recoveryErrors.join(' ')}`:' Los datos anteriores se conservaron.';
      alert(`No se pudo importar el JSON: ${error.message}.${recoveryMessage}`);
    }
  }
  async function addEvidence(files){for(const file of files){if(file.size>8*1024*1024){toast(`${file.name}: supera el límite de 8 MB.`);continue;}const id=uid();const data=await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(file);});const mime=file.type||'application/octet-stream';let type=mime.startsWith('image/')?'Captura':/\.(log|txt)$/i.test(file.name)?'Log':/\.(conf|cfg|json)$/i.test(file.name)?'Configuración':mime==='application/pdf'?'Documento':'Otro';const title=(prompt(`Título para ${file.name}:`,file.name)||'').trim();const description=(prompt('Descripción técnica: ¿qué demuestra esta evidencia?','')||'').trim();const component=(prompt('Componente / servidor relacionado:','WEB-08 / BD-08 / AWS')||'').trim();const control=(prompt('Código de control NIST relacionado (si aplica):','')||'').trim();const taskId=(prompt('ID de tarea relacionada (si aplica, ej. T-04):','')||'').trim();const controlRefs=parseControlReferences(control);if(!title||!description||!component||(!control&&!taskId)||controlRefs.some(code=>!state.controls.some(item=>item.code===code))||(taskId&&!state.planning.tasks.some(task=>task.id===taskId))){toast(`${file.name}: completa título, descripción, componente y una referencia NIST o tarea válida.`);continue;}await idbPut({id,fileName:file.name,mime,data,size:file.size});state.evidence.push({id,title,description,type,date:today(),component,control,taskId,fileName:file.name,mime,size:file.size});}
    persist();logActivity(`Adjuntadas ${files.length} evidencia(s)`);renderAll();toast('Evidencias guardadas en el navegador.');}
  async function openEvidence(id){
    try{
      const meta=state.evidence.find(x=>x.id===id);
      const file=await idbGet(id);
      if(!meta||!file){toast('Archivo no disponible; vuelve a adjuntarlo.');return;}
      validateEvidenceMatch(meta,file);
      if(/^data:image\/(png|jpeg|webp|gif);base64,/.test(file.data)){
        const w=window.open();
        if(w){w.opener=null;w.document.write(`<title>${esc(meta.title)}</title><img src="${file.data}" style="max-width:100%;height:auto">`);}
      }else{
        const activeType=/^(text\/html|application\/xhtml\+xml|image\/svg\+xml)$/i.test(meta.mime);
        const downloadType=activeType?'application/octet-stream':meta.mime||'application/octet-stream';
        const bytes=await(await fetch(file.data)).arrayBuffer();
        download(meta.fileName,new Blob([bytes],{type:downloadType}));
      }
    }catch(error){toast(`No se pudo abrir la evidencia: ${error.message}`);}
  }
  async function deleteEvidence(id){if(!confirm('¿Eliminar la evidencia y su archivo?'))return;state.evidence=state.evidence.filter(x=>x.id!==id);await idbDelete(id);persist();logActivity('Evidencia eliminada');renderAll();}
  function setProjectForm(){const form=$('#project-form');setForm(form,state.meta);}
  function bind(){
    const activateView=id=>{if(!$('#'+CSS.escape(id))?.classList.contains('view'))id='dashboard';$$('.view').forEach(v=>v.classList.toggle('active',v.id===id));$$('.nav-link').forEach(a=>a.classList.toggle('active',a.dataset.nav===id));const link=$(`[data-nav="${id}"]`);$('#current-section').textContent=(link?.textContent||'Panel general').trim().toUpperCase();};
    $('#main-nav').addEventListener('click',e=>{const a=e.target.closest('a[data-nav]');if(!a)return;activateView(a.dataset.nav);$('#sidebar').classList.remove('open');});
    document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute('href').slice(1);if($('#'+CSS.escape(id))?.classList.contains('view'))activateView(id);});
    window.addEventListener('hashchange',()=>activateView(location.hash.slice(1)||'dashboard'));
    activateView(location.hash.slice(1)||'dashboard');
    $('#mobile-menu').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));
    document.addEventListener('click',e=>{const add=e.target.closest('[data-add]');if(add){openModal(add.dataset.add);return;}const nistTab=e.target.closest('[data-nist-category]');if(nistTab){$$('.nist-tab').forEach(x=>x.classList.remove('active'));nistTab.classList.add('active');renderControls();return;}const nistToggle=e.target.closest('[data-nist-toggle]');if(nistToggle){const card=nistToggle.closest('.nist-control-card');const open=card.classList.toggle('open');nistToggle.setAttribute('aria-expanded',open?'true':'false');return;}const nistEdit=e.target.closest('[data-nist-edit]');if(nistEdit){const item=state.controls.find(x=>x.code===nistEdit.dataset.nistEdit);if(item)openModal('controls',item);return;}const infra=e.target.closest('[data-infra]');if(infra){const details={internet:['Entrada pública','Los usuarios acceden desde Internet al servicio publicado por web-08.','Pública','Internet → Elastic IP → IGW'],eip:['Elastic IP pública','La instancia web-08 utiliza una dirección pública asociada mediante Elastic IP.','Pública','Exposición limitada a HTTP/HTTPS y SSH administrativo'],public:['Subred pública 10.8.1.0/24','WEB-08 vive aquí con Apache2 y PHP. Es la única capa expuesta al usuario.','Pública','web-08 · 10.8.1.10'],private:['Subred privada 10.8.2.0/24','BD-08 vive aquí sin dirección pública. No tiene salida permanente a Internet en el estado final.','Privada','bd-08 · 10.8.2.10'],mfa:['MFA / TOTP','Segundo factor requerido para cuentas administrativas por SSH.','Administración','IA-2(1) · Grupo administrador'],ssh:['Acceso SSH seguro','Llaves ED25519, PasswordAuthentication no, PermitRootLogin no y AllowGroups.','Administración','Proxy jump desde web-08 hacia bd-08'],firewall:['UFW y Security Groups','El firewall de host y los SG siguen mínimo privilegio; MariaDB solo acepta tráfico web.','Protección','80/443 público · 3306 desde sg-web-08'],luks:['Cifrado LUKS','Los volúmenes de respaldo se montan desde almacenamiento cifrado para proteger datos en reposo.','Protección','CP-9 · /respaldos'],audit:['Auditoría','auditd y auth.log registran comandos sudo, cambios críticos y eventos SSH.','Monitoreo','AU-2 · AU-3 · AU-12 · SI-4'],eip:['Elastic IP pública','La capa pública usa una Elastic IP asociada a web-08 para recibir el tráfico.','Pública','Internet → Elastic IP → IGW']};const d=details[infra.dataset.infra];if(d){$$('[data-infra]').forEach(x=>x.classList.remove('selected'));infra.classList.add('selected');$('#infra-detail').innerHTML=`<div class="eyebrow">${d[2]}</div><h3>${d[0]}</h3><p>${d[1]}</p><div class="infra-detail-flow">${d[3]}</div>`;}return;}const edit=e.target.closest('[data-edit]');if(edit){const item=getArr(edit.dataset.edit).find(x=>x.id===edit.dataset.id);if(item)openModal(edit.dataset.edit,item);return;}const del=e.target.closest('[data-delete]');if(del){removeRecord(del.dataset.delete,del.dataset.id);return;}const close=e.target.closest('[data-close-modal]');if(close){$('#record-dialog').close();return;}const action=e.target.closest('[data-action]')?.dataset.action;if(action==='refresh'){renderAll();toast('Indicadores actualizados.');}if(action==='validate-report'){const r=reportChecks();toast(`${r.complete}/8 secciones completas.`);}const ev=e.target.closest('[data-evidence-open]');if(ev)openEvidence(ev.dataset.evidenceOpen);const eve=e.target.closest('[data-evidence-edit]');if(eve){const x=state.evidence.find(z=>z.id===eve.dataset.evidenceEdit);if(x){const fields=[['title','Título'],['description','Descripción'],['component','Componente'],['control','Control NIST'],['taskId','Tarea']];const patch={};for(const [k,label] of fields){const v=prompt(label,x[k]||'');if(v===null)return;patch[k]=v.trim();}if(!patch.title||!patch.description||(!patch.control&&!patch.taskId)){toast('Completa título, descripción y referencia.');return;}Object.assign(x,patch);persist();renderAll();toast('Evidencia actualizada.');}}const evd=e.target.closest('[data-evidence-delete]');if(evd)deleteEvidence(evd.dataset.evidenceDelete);});
    $('#record-form').addEventListener('submit',saveModal);
    $('#project-form').addEventListener('submit',e=>{e.preventDefault();state.meta={...state.meta,...formObject(e.currentTarget)};persist();logActivity('Datos generales del proyecto actualizados');renderAll();toast('Datos del proyecto guardados.');});
    $('#problem-form').addEventListener('submit',e=>{e.preventDefault();Object.assign(state.problem,formObject(e.currentTarget));persist();logActivity('Problemática y procesos actualizados');renderAll();toast('Problemática guardada.');});
    $('#cloud-form').addEventListener('submit',e=>{e.preventDefault();Object.assign(state.cloud,formObject(e.currentTarget));persist();logActivity('Selección cloud actualizada');renderAll();toast('Análisis cloud guardado.');});
    $('#cia-form').addEventListener('submit',e=>{e.preventDefault();state.evaluation.cia=formObject(e.currentTarget);persist();logActivity('Análisis CIA actualizado');renderAll();toast('Análisis CIA guardado.');});
    $('#architecture-form').addEventListener('submit',e=>{e.preventDefault();state.implementation.architecture={...state.implementation.architecture,...formObject(e.currentTarget),privateNoInternet:e.currentTarget.elements.privateNoInternet.checked};persist();logActivity('Topología AWS actualizada');renderAll();toast('Topología y parámetros guardados.');});
    $('#export-json').addEventListener('click',exportProject);$('#import-json').addEventListener('change',e=>{if(e.target.files[0])importProject(e.target.files[0]);e.target.value='';});
    $('#evidence-upload').addEventListener('change',e=>{if(e.target.files.length)addEvidence([...e.target.files]);e.target.value='';});
    ['task-search','task-filter'].forEach(id=>$('#'+id).addEventListener('input',renderPlanning));['control-search','control-layer-filter','control-status-filter'].forEach(id=>$('#'+id).addEventListener('input',renderControls));['evidence-search','evidence-type-filter'].forEach(id=>$('#'+id).addEventListener('input',renderEvidence));
    $('#tasks-table').addEventListener('change',e=>{if(e.target.matches('[data-task-status]')){const t=state.planning.tasks.find(x=>x.id===e.target.dataset.taskStatus);if(t){t.status=e.target.value;persist();logActivity(`Estado de tarea ${t.id}: ${t.status}`);renderAll();}}});
    document.addEventListener('change',e=>{if(e.target.matches('[data-hardening]')){const [host,idx]=e.target.dataset.hardening.split('-');state.hardening[host][Number(idx)].done=e.target.checked;persist();logActivity(`Checklist hardening ${host.toUpperCase()} actualizado`);renderDashboard();}});
    $('#generate-pdf').addEventListener('click',()=>{if(window.SGPdf)window.SGPdf.generate(state,idbAll);else toast('Motor PDF no disponible. Usa Imprimir / Guardar PDF.');});
  }
  async function init(){await load();setProjectForm();bind();renderAll();persist();}
  document.addEventListener('DOMContentLoaded',init);
  window.SGApp={get state(){return state;},renderAll,toast,exportProject};
})();
