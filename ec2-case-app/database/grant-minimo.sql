-- Ejecutar como administrador MariaDB en BD-08.
-- Concede únicamente lectura de catálogos y lectura/inserción de incidentes.
GRANT SELECT ON ti3062_08.categorias TO 'app08'@'10.8.1.10';
GRANT SELECT ON ti3062_08.estados TO 'app08'@'10.8.1.10';
GRANT SELECT, INSERT ON ti3062_08.incidentes TO 'app08'@'10.8.1.10';
SHOW GRANTS FOR 'app08'@'10.8.1.10';
