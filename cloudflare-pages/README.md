# SGISI-08 · Sistema de gestión de la Evaluación 4

Autor: completar nombre y apellidos antes de publicar.
URL prevista: https://ti3062-08.pages.dev
Repositorio previsto: https://github.com/usuario/ti3062-08

Aplicación estática que implementa los módulos exigidos por la pauta: resumen, planificación, problemática y requerimientos, análisis cloud, controles NIST, implementación y bitácora, evidencias, validación, evaluación CIA/Gobierno TI e informe PDF dinámico.

## Ejecución local

Desde la raíz del proyecto:

```powershell
php -S 127.0.0.1:8000 -t cloudflare-pages
```

Abrir `http://127.0.0.1:8000`.

## Publicación
Usar esta carpeta como directorio de salida de Cloudflare Pages, sin comando de build. El JSON inicial está en `data/proyecto-08.json`. El archivo requerido por GitHub también se mantiene en `/data/proyecto-08.json` en la raíz del repositorio. Tras exportar desde la aplicación, actualizar ambas copias.

El sistema conserva los cambios en el navegador y permite exportar/importar el proyecto JSON con sus adjuntos. El PDF se genera localmente a partir de los datos registrados. Costos, fechas, evidencias, controles y resultados deben completarse con información real.
