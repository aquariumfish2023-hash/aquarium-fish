# Aquarium Fish 1.1.0

## Modo comercial y administración protegida
- Después de iniciar sesión, la aplicación abre directamente el cotizador.
- Se renombra la opción de navegación “Más” a “Administración”; el acceso directo principal queda dedicado al cotizador.
- El panel de control, inventario y las áreas administrativas solicitan un PIN.
- En el primer acceso administrativo de cada dispositivo se configura un PIN de 4 a 8 dígitos.
- El PIN se guarda localmente como hash SHA-256 con sal; no se envía a Firebase.
- El acceso queda habilitado durante la sesión de la pestaña/navegador.
- No se modifican reglas, documentos ni datos de Firebase.

## Nota de seguridad
Este PIN es una barrera de privacidad visual en la interfaz, no sustituye la autenticación ni las reglas de seguridad de Firebase. La configuración del PIN es independiente en cada dispositivo/navegador.
