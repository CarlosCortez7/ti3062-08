-- Esquema de referencia para una instalación nueva de SGISI-08.
-- Si ti3062_08 ya existe, NO recrees tablas a ciegas: revisa SHOW CREATE TABLE antes.
CREATE DATABASE IF NOT EXISTS ti3062_08 CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE ti3062_08;

CREATE TABLE IF NOT EXISTS categorias (
  id_categoria INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(100) NOT NULL,
  descripcion VARCHAR(255) NOT NULL,
  PRIMARY KEY (id_categoria),
  UNIQUE KEY uq_categorias_nombre (nombre)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS estados (
  id_estado INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(50) NOT NULL,
  PRIMARY KEY (id_estado),
  UNIQUE KEY uq_estados_nombre (nombre)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS incidentes (
  id_incidente INT UNSIGNED NOT NULL AUTO_INCREMENT,
  id_categoria INT UNSIGNED NOT NULL,
  id_estado INT UNSIGNED NOT NULL,
  titulo VARCHAR(150) NOT NULL,
  descripcion TEXT NOT NULL,
  criticidad ENUM('Baja','Media','Alta','Critica') NOT NULL DEFAULT 'Media',
  fecha_registro TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id_incidente),
  KEY idx_incidentes_fecha (fecha_registro),
  KEY idx_incidentes_criticidad (criticidad),
  CONSTRAINT fk_incidentes_categoria FOREIGN KEY (id_categoria) REFERENCES categorias(id_categoria),
  CONSTRAINT fk_incidentes_estado FOREIGN KEY (id_estado) REFERENCES estados(id_estado)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO categorias (nombre, descripcion) VALUES
('Phishing','Intentos de fraude mediante suplantación de identidad'),
('Malware','Detección de software malicioso'),
('Acceso no autorizado','Intentos o accesos indebidos a sistemas'),
('Fuga de información','Exposición no autorizada de datos'),
('Denegación de servicio','Interrupción de la disponibilidad de servicios'),
('Otros','Otros incidentes de seguridad informática');

INSERT IGNORE INTO estados (nombre) VALUES
('Registrado'),('En investigación'),('Contenido'),('Resuelto'),('Cerrado');
