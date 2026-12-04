# Aquarium Fish 1.3.0 — Cotizador Premium

## Mejoras
- Búsqueda de productos por nombre, categoría y referencias habituales (código, SKU, código de barras o referencia).
- Accesos rápidos a categorías y contador de resultados.
- Visualización de disponibilidad de stock en el cotizador; cotizar no descuenta ni reserva inventario.
- Controles + / − para ajustar cantidades con rapidez.
- Descuentos rápidos del 5 %, 10 % y 15 %, además de descuento manual.
- Actualización inmediata del total al escribir el descuento, sin reconstruir el formulario.
- Acción combinada para guardar y preparar el envío por WhatsApp.
- Estilos adaptables para escritorio y móvil.

## Conservación
- No se modificaron reglas ni estructura de Firebase.
- No se modificó el flujo de conversión de cotización a venta.
- No se modificaron los datos existentes.
- El stock mostrado es informativo: una cotización no descuenta inventario.

## Pruebas realizadas
- Comprobación de sintaxis JavaScript con `node --check`.
- Verificación de integridad del archivo ZIP.
- La validación visual, de Firebase y de WhatsApp debe completarse en el navegador de despliegue.
