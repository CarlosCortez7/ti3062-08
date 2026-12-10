<?php
declare(strict_types=1);

// El secreto se lee desde /etc/sgisi08/app.ini o variables de entorno.
$externalConfig = '/etc/sgisi08/app.ini';
$external = is_readable($externalConfig) ? parse_ini_file($externalConfig, false, INI_SCANNER_RAW) : [];
$read = static function (string $key, string $default = '') use ($external): string {
    $env = getenv($key);
    if ($env !== false && $env !== '') return (string)$env;
    return isset($external[$key]) ? (string)$external[$key] : $default;
};
return [
    'db_host' => $read('DB_HOST', '10.8.2.10'),
    'db_port' => $read('DB_PORT', '3306'),
    'db_name' => $read('DB_NAME', 'ti3062_08'),
    'db_user' => $read('DB_USER', 'app08'),
    'db_pass' => $read('DB_PASS', ''),
    'db_charset' => $read('DB_CHARSET', 'utf8mb4'),
];
