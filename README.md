# Material egokitua · código de la herramienta

Repositorio público con el código de la herramienta. Los profesores no lo instalan:
su página «cargador» lee desde aquí la versión vigente.

## Estructura
- `latest.js`: fija la versión vigente (`window.EGOKI_VERSION = "vX.Y";`).
- `vX.Y/app.js`: la herramienta completa (estilo, marcado y lógica). Una carpeta por versión.
- `cargador/cargador.html`: la página que cada profesor instala una vez en su cuenta de Claude.

## Cómo publicar una versión nueva
1. Crear la carpeta `vX.Y/` con su `app.js`. No modificar las versiones anteriores.
2. Cambiar `latest.js` a la nueva versión.
3. Hacer commit en `main`.
4. Comprobar que `cdn.jsdelivr.net/gh/BideberriBHI/JPP-egokitzapenak@main/latest.js` devuelve la versión nueva.
   Si devuelve la antigua, purgar la caché en `purge.jsdelivr.net` (no verificado aquí).

## Pendiente de verificar
- Que el CSP del artefacto permita cargar `cdn.jsdelivr.net/gh/…` (la documentación oficial lista el host, no la ruta).
- Que la capacidad de Claude (sample) funcione en el código cargado.
- Tiempo de caché de la rama `main` en jsDelivr.
