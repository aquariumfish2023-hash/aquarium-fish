/*
 * Aquarium Fish — registro de versión
 * Actualiza este archivo en cada lanzamiento.
 * Mantén VERSION independiente de la versión de caché de sw.js.
 */
(function () {
  "use strict";

  const APP_RELEASE = Object.freeze({
    name: "Aquarium Fish",
    version: "1.4.1",
    date: "2026-12-04",
    status: "Ejecutivo Oscuro — ajustes de contraste y legibilidad",
    platform: "Aplicación web progresiva (PWA)",
    changes: [
      "Código principal reorganizado en módulos para facilitar el mantenimiento.",
      "Jarvis y sus componentes retirados.",
      "Se conserva la información, las ventas, el inventario y la sincronización entre dispositivos.",
      "Corrección de escape HTML en notas y referencias de cotizaciones.",
      "Identificadores de venta con sufijo único para reducir colisiones entre dispositivos.",
      "El cotizador se actualiza al abrirlo para mostrar productos y cotizaciones ya sincronizados.",
      "Las cotizaciones guardadas quedan visibles al entrar al cotizador.",
      "El acceso a cotizaciones queda disponible desde el panel principal.",
      "Las ventas se ordenan por fecha y hora, de la más reciente a la más antigua.",
      "Al iniciar sesión se abre directamente el cotizador para agilizar la atención al cliente.",
      "El panel y los módulos administrativos solicitan un PIN configurado por dispositivo.",
      "El acceso administrativo se mantiene desbloqueado durante la sesión actual del navegador.",
      "No se modifican las reglas, documentos ni datos existentes de Firebase.",
      "Rediseño visual Ejecutivo Oscuro con navegación lateral en escritorio y barra compacta en móviles.",
      "Interfaz comercial oscura con acentos turquesa, superficies profundas y mejor jerarquía visual.",
      "Se conservan los módulos, datos, funciones, autenticación y conexión Firebase existentes.",
      "Mejoras de legibilidad, jerarquía visual, formularios, botones, listas y ventanas modales.",
      "Diseño adaptable para PC, tablet y celular; se conserva la lógica y las funciones existentes.",
      "Cotizador mejorado: búsqueda por nombre, categoría y referencia de producto.",
      "Accesos rápidos por categoría y conteo de resultados para localizar productos con menos pasos.",
      "Disponibilidad de inventario visible en el cotizador sin mostrar costos internos.",
      "Controles rápidos para aumentar o disminuir cantidades.",
      "Descuentos porcentuales rápidos y actualización del total sin perder el foco del campo.",
      "Acción para guardar la cotización y preparar su envío por WhatsApp.",
      "Ajustes de contraste en el panel inteligente, indicadores y tarjetas del inventario."
    ]
  });

  function renderAppRelease() {
    const setText = (id, value) => {
      const element = document.getElementById(id);
      if (element) element.textContent = value;
    };

    setText("appInfoVersion", "v" + APP_RELEASE.version);
    setText("appInfoDate", new Date(APP_RELEASE.date + "T12:00:00").toLocaleDateString("es-CO", {
      day: "2-digit", month: "2-digit", year: "numeric"
    }));
    setText("appInfoPlatform", APP_RELEASE.platform);
    setText("appInfoStatus", APP_RELEASE.status);

    const changes = document.getElementById("appInfoChanges");
    if (changes) {
      changes.replaceChildren();
      APP_RELEASE.changes.forEach(function (change) {
        const item = document.createElement("li");
        item.textContent = change;
        changes.appendChild(item);
      });
    }

    window.AQUARIUM_APP_RELEASE = APP_RELEASE;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderAppRelease, { once: true });
  } else {
    renderAppRelease();
  }
})();
