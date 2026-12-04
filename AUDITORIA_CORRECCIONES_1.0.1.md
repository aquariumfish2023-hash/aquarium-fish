# Aquarium Fish 1.0.1 — correcciones aplicadas

Fecha: 4 de diciembre de 2026

## Aplicado
- `js/04-quotes.js`: las notas de cotización y el identificador de venta asociada se escapan con `esc()` antes de insertarse en HTML.
- `js/05-orders-operations.js`: los nuevos identificadores de venta conservan un consecutivo legible y agregan un sufijo aleatorio para reducir colisiones entre dispositivos.
- `version.js`: versión actualizada a 1.0.1.
- `sw.js`: caché actualizada de v27 a v28 para forzar la descarga de los archivos nuevos.

## Pendiente que requiere validación del entorno Firebase
- `firestore.rules` se dejó intacto. La aplicación todavía utiliza `appData/aquariumFish` y la excepción heredada permite reclamar documentos sin `ownerUid`. Cambiarla sin verificar el propietario y migrar los datos podría bloquear el acceso o asignar el documento a una cuenta incorrecta. Antes de modificar reglas, confirmar en Firebase Console el `ownerUid` del documento y realizar copia de seguridad.
- La sincronización continúa escribiendo el documento completo mediante `set()`. Por tanto, dos dispositivos que editen simultáneamente pueden sobrescribirse. Una solución completa requiere definir una estrategia de conflictos o migrar a escrituras por registros/transacciones; no se aplicó una modificación automática que pudiera descartar datos.
- Las bibliotecas Firebase se cargan desde `gstatic` y no se agregaron a la precarga del service worker: cachear recursos externos sin probar sus respuestas/CORS podría hacer fallar la instalación de la PWA.

## Validación
Los archivos JavaScript deben pasar `node --check`. Se recomienda probar inicio de sesión, cotizaciones, creación de ventas, sincronización PC/móvil y actualización PWA antes de publicar.
