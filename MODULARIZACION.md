# Aquarium Fish — reorganización técnica

## Objetivo
Separar el antiguo `app.js` en archivos por responsabilidad y retirar Jarvis sin cambiar la lógica de negocio, los datos ni la sincronización.

## Archivos JavaScript
Los archivos de `js/` se cargan como scripts clásicos y en este orden:

1. `00-core.js` — datos locales, normalización, utilidades y navegación.
2. `01-dashboard-reports.js` — inicio, indicadores, reportes y análisis de inventario.
3. `02-sales-receipts.js` — utilidades de ventas y comprobantes.
4. `03-customers.js` — clientes, cuentas y pagos.
5. `04-quotes.js` — cotizador, seguimiento y reportes de cotizaciones.
6. `05-orders-operations.js` — encargos, formularios y operaciones comerciales.
7. `06-cash.js` — caja, movimientos y cálculos financieros.
8. `07-tools-backups-startup.js` — herramientas, respaldos, auditoría e inicio.
9. `08-availability-inventory.js` — lista comercial, filtros y renderizado final.

## Compatibilidad importante
- Se conserva el orden y el contenido de `app.js`: la concatenación de los nueve módulos reproduce exactamente el archivo original.
- Los módulos se cargan como scripts clásicos (`<script src=...>`), no como `type="module"`. Esto conserva las funciones globales usadas por botones HTML y por la sincronización Firebase integrada en `index.html`.
- Mantener el orden de carga. No agregar `async`, `defer` ni `type="module"` sin una adaptación y pruebas específicas.
- Se conservan las colecciones y estructura de datos actuales, Firebase Authentication, reglas de Firestore, respaldos y funcionalidades de negocio.
- `sw.js` cambia a caché `aquarium-fish-v26` y precarga los nueve módulos para evitar que el navegador siga usando archivos antiguos.

## Retirado
- Interfaz, lógica y estilos de Jarvis.
- `ETAPA_JARVIS.md`, documentación de una función que ya no forma parte de la app.
- `patch.py`, script de desarrollo que apuntaba a una ruta temporal inexistente en el proyecto actual.
- `top.txt`, copia antigua de la aplicación anterior a la arquitectura actual.
- `splash.png`, duplicado exacto de `splash-v7.png`.
- `portada.png`, recurso sin referencias en los archivos de la aplicación.

## Validaciones realizadas
- Los nueve archivos JavaScript pasan `node --check`.
- La concatenación de los nueve módulos coincide byte por byte con el `app.js` original.
- `index.html` carga los nueve módulos en el orden documentado.
- `sw.js` precarga los nueve módulos y usa una versión de caché nueva.
- No se modificaron `firestore.rules`, credenciales/configuración Firebase ni la estructura de los registros.

## Alcance de las pruebas
Estas son verificaciones estáticas del código y de la estructura del paquete. Antes de reemplazar la versión publicada, probar inicio de sesión, sincronización, inventario, ventas, cotizaciones, caja, respaldos y uso sin conexión en el navegador.


## Control de versión (lanzamiento 1.0.0)
- `version.js` centraliza versión visible, fecha, estado, plataforma y novedades del lanzamiento.
- El panel "Información de la aplicación" aparece en la sección "Más", debajo del Centro de sincronización.
- En cada lanzamiento futuro, actualizar `version.js` y aumentar por separado el identificador `CACHE` en `sw.js`.
- La versión de caché actual es `aquarium-fish-v27`; no representa el número comercial de versión.
