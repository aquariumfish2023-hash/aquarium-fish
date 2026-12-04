/*
 * Aquarium Fish — registro de versión
 * Actualiza este archivo en cada lanzamiento.
 * Mantén VERSION independiente de la versión de caché de sw.js.
 */
(function () {
  "use strict";

  const APP_RELEASE = Object.freeze({
    name: "Aquarium Fish",
    version: "1.0.1",
    date: "2026-12-04",
    status: "Mantenimiento de seguridad",
    platform: "Aplicación web progresiva (PWA)",
    changes: [
      "Código principal reorganizado en módulos para facilitar el mantenimiento.",
      "Jarvis y sus componentes retirados.",
      "Se conserva la información, las ventas, el inventario y la sincronización entre dispositivos.",
      "Corrección de escape HTML en notas y referencias de cotizaciones.",
      "Identificadores de venta con sufijo único para reducir colisiones entre dispositivos.",
      "Se conserva temporalmente la ruta de Firebase para evitar interrumpir instalaciones existentes."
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
