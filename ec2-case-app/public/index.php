<?php
declare(strict_types=1);
require __DIR__ . '/../app/bootstrap.php';

if (!isset($pdo)) {
    http_response_code(503);
    ?><!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SGISI-08 · Servicio no disponible</title><link rel="stylesheet" href="assets/app.css"></head><body><main class="wrap"><section class="card error-card"><div class="brand"><span class="brand-icon">S08</span><div><b>SGISI-08</b><small>REGISTRO DE INCIDENTES</small></div></div><h1>Servicio no disponible</h1><p>Servicio temporalmente no disponible. Inténtalo nuevamente más tarde.</p></section></main></body></html><?php
    exit;
}

$flashMessage = null;
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    verify_csrf();
    try {
        $title = trim((string)($_POST['titulo'] ?? ''));
        $description = trim((string)($_POST['descripcion'] ?? ''));
        $category = filter_input(INPUT_POST, 'id_categoria', FILTER_VALIDATE_INT);
        $state = filter_input(INPUT_POST, 'id_estado', FILTER_VALIDATE_INT);
        $severity = (string)($_POST['criticidad'] ?? 'Media');

        if ($title === '' || strlen($title) > 150 || $description === '' || strlen($description) > 16000 || !$category || !$state || !in_array($severity, ['Baja','Media','Alta','Critica'], true)) {
            throw new InvalidArgumentException('Completa los campos obligatorios con valores válidos.');
        }

        $checkCategory = $pdo->prepare('SELECT 1 FROM categorias WHERE id_categoria = :id');
        $checkCategory->execute(['id' => $category]);
        $checkState = $pdo->prepare('SELECT 1 FROM estados WHERE id_estado = :id');
        $checkState->execute(['id' => $state]);
        if (!$checkCategory->fetchColumn() || !$checkState->fetchColumn()) {
            throw new InvalidArgumentException('La categoría o el estado seleccionado no existe.');
        }

        $stmt = $pdo->prepare('INSERT INTO incidentes (id_categoria, id_estado, titulo, descripcion, criticidad) VALUES (:cat, :state, :title, :description, :severity)');
        $stmt->execute(['cat'=>$category, 'state'=>$state, 'title'=>$title, 'description'=>$description, 'severity'=>$severity]);
        $_SESSION['flash'] = ['type'=>'success', 'message'=>'Incidente registrado correctamente.'];
    } catch (InvalidArgumentException $ex) {
        $_SESSION['flash'] = ['type'=>'error', 'message'=>$ex->getMessage()];
    } catch (Throwable $ex) {
        error_log('[SGISI-08 insert] ' . $ex->getMessage());
        $_SESSION['flash'] = ['type'=>'error', 'message'=>'Servicio temporalmente no disponible. Inténtalo nuevamente más tarde.'];
    }
    header('Location: index.php');
    exit;
}

try {
    $categories = $pdo->query('SELECT id_categoria, nombre FROM categorias ORDER BY nombre')->fetchAll();
    $states = $pdo->query('SELECT id_estado, nombre FROM estados ORDER BY id_estado')->fetchAll();
    $incidents = $pdo->query('SELECT i.id_incidente, i.titulo, i.descripcion, i.criticidad, i.fecha_registro, c.nombre AS categoria, e.nombre AS estado FROM incidentes i INNER JOIN categorias c ON c.id_categoria=i.id_categoria INNER JOIN estados e ON e.id_estado=i.id_estado ORDER BY i.fecha_registro DESC, i.id_incidente DESC LIMIT 250')->fetchAll();
} catch (Throwable $ex) {
    error_log('[SGISI-08 query] ' . $ex->getMessage());
    http_response_code(503);
    ?><!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SGISI-08 · Servicio no disponible</title><link rel="stylesheet" href="assets/app.css"></head><body><main class="wrap"><section class="card error-card"><div class="brand"><span class="brand-icon">S08</span><div><b>SGISI-08</b><small>REGISTRO DE INCIDENTES</small></div></div><h1>Servicio no disponible</h1><p>Servicio temporalmente no disponible. Inténtalo nuevamente más tarde.</p></section></main></body></html><?php
    exit;
}
$flashMessage = $_SESSION['flash'] ?? null;
unset($_SESSION['flash']);
?><!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="Aplicación del caso TI3062: registro y consulta de incidentes de seguridad"><title>SGISI-08 · Registro de incidentes</title><link rel="stylesheet" href="assets/app.css"></head>
<body><main class="wrap">
<header class="topbar"><a class="brand" href="index.php"><span class="brand-icon">S08</span><span><b>SGISI-08</b><small>REGISTRO DE INCIDENTES</small></span></a><span class="live"><i></i> WEB-08 · MARIADB</span></header>
<section class="hero"><div class="eyebrow">APLICACIÓN DEL CASO · TI3062</div><h1>Registro de<br><em>incidentes de seguridad.</em></h1><p>Registra incidentes y consulta los registros almacenados en MariaDB. La aplicación web se conecta a BD-08 mediante la red privada.</p><div class="hero-meta"><span>WEB-08</span><span>→</span><span>BD-08</span><span>→</span><span>ti3062_08</span></div></section>
<?php if ($flashMessage): ?><div class="flash <?= e($flashMessage['type']) ?>"><?= e($flashMessage['message']) ?></div><?php endif; ?>
<div class="layout">
<section class="card form-card"><div class="card-head"><div><div class="eyebrow">FORMULARIO</div><h2>Registrar incidente</h2></div><span class="tag">INSERT</span></div>
<form method="post" class="incident-form"><input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>">
<label>Título del incidente<input name="titulo" maxlength="150" required placeholder="Ej. Intento de acceso no autorizado"></label>
<label>Categoría<select name="id_categoria" required><option value="">Seleccionar categoría</option><?php foreach ($categories as $c): ?><option value="<?= (int)$c['id_categoria'] ?>"><?= e($c['nombre']) ?></option><?php endforeach; ?></select></label>
<label>Descripción<textarea name="descripcion" rows="4" maxlength="16000" required placeholder="Describe qué ocurrió, dónde y cómo se detectó."></textarea></label>
<div class="two"><label>Criticidad<select name="criticidad"><option>Baja</option><option selected>Media</option><option>Alta</option><option value="Critica">Crítica</option></select></label><label>Estado<select name="id_estado" required><option value="">Seleccionar estado</option><?php foreach ($states as $st): ?><option value="<?= (int)$st['id_estado'] ?>" <?= $st['nombre']==='Registrado'?'selected':'' ?>><?= e($st['nombre']) ?></option><?php endforeach; ?></select></label></div>
<button class="btn btn-primary" type="submit">Registrar incidente</button></form>
<div class="small-note">Los datos se almacenan en <code>ti3062_08.incidentes</code>. No ingreses contraseñas, tokens ni llaves privadas.</div></section>
<section class="card list-card"><div class="card-head"><div><div class="eyebrow">DATOS DESDE MARIADB</div><h2>Incidentes registrados</h2></div><span class="tag"><?= count($incidents) ?> registros</span></div>
<div class="table-wrap"><table><thead><tr><th>ID</th><th>Incidente</th><th>Categoría</th><th>Criticidad</th><th>Estado</th><th>Fecha</th></tr></thead><tbody>
<?php foreach ($incidents as $i): ?><tr><td class="id">#<?= (int)$i['id_incidente'] ?></td><td><b><?= e($i['titulo']) ?></b><details><summary>Ver descripción</summary><small><?= e($i['descripcion']) ?></small></details></td><td><?= e($i['categoria']) ?></td><td><span class="severity <?= e(strtolower($i['criticidad'])) ?>"><?= e($i['criticidad']==='Critica'?'Crítica':$i['criticidad']) ?></span></td><td><?= e($i['estado']) ?></td><td><?= e(date('d-m-Y H:i', strtotime($i['fecha_registro']))) ?></td></tr><?php endforeach; ?>
<?php if (!$incidents): ?><tr><td colspan="6" class="empty">Todavía no hay incidentes registrados.</td></tr><?php endif; ?></tbody></table></div><div class="list-footer">Listado consultado directamente desde MariaDB · máximo 250 registros.</div></section>
</div>
<footer>SGISI-08 · TI3062 · Aplicación del caso · WEB-08 → BD-08 <span>PDO · consultas preparadas · CSRF</span></footer>
</main></body></html>
