# Aquarium Fish 1.2.0 — Premium Edition

## Objetivo
Rediseño visual integral basado en Aquarium Fish 1.1.0, conservando las funciones comerciales, administrativas y la estructura de datos existente.

## Cambios
- Nueva capa visual `premium-theme.css` con identidad blanca y turquesa.
- Jerarquía tipográfica, espaciado, tarjetas, botones, formularios, listas y modales unificados.
- Navegación inferior refinada y adaptable.
- Mejoras de presentación para panel administrativo, cotizador, inventario, ventas y caja.
- Ajustes de experiencia responsive para PC, tablet y celular.
- Actualización de versión a 1.2.0 y caché PWA a v31.

## Compatibilidad y alcance
- No se modificaron módulos JavaScript de negocio.
- No se modificaron reglas, documentos ni datos de Firebase.
- Se conserva el acceso directo al cotizador y la protección por PIN de Administración.
- La nueva hoja de estilos se carga después de `style.css` para mantener la base anterior como respaldo.

## Validación realizada
- Comprobación de sintaxis de todos los archivos JavaScript con `node --check`.
- Verificación de integridad del ZIP.
- Revisión estática de referencias a la nueva hoja de estilos y versión/caché.

La validación visual y funcional final debe realizarse en navegador con la cuenta real, tanto en PC como en celular.
