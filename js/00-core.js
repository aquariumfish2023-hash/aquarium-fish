const KEY = "aquarium_fish_data_v5";

/* =========================================================
   ARRANQUE SEGURO Y AISLADO POR USUARIO
   La aplicación NO carga datos locales compartidos antes de
   conocer la cuenta autenticada. Firebase selecciona después
   la clave local exclusiva del UID.
   ========================================================= */
function readStoredObject(key){
  try{
    const raw = localStorage.getItem(key);
    if(!raw) return null;
    const value = JSON.parse(raw);
    return value && typeof value === "object" ? value : null;
  }catch(error){
    console.warn("No se pudo leer el almacenamiento local:", key, error);
    return null;
  }
}

const EMPTY_DB = {
  products: [], sales: [], moves: [], customers: [],
  orders: [], cash: [], quotes: []
};

// Importante: no recuperar aquí v1-v5 ni una clave compartida.
// El módulo de autenticación/sincronización cargará los datos del UID.
let db = normalizeLocalDB(EMPTY_DB);

function normalizeLocalDB(data){
  const source = data && typeof data === "object" ? data : {};
  const result = {
    products: Array.isArray(source.products) ? source.products : [],
    sales: Array.isArray(source.sales) ? source.sales : [],
    moves: Array.isArray(source.moves) ? source.moves : [],
    customers: Array.isArray(source.customers) ? source.customers : [],
    orders: Array.isArray(source.orders) ? source.orders : [],
    cash: Array.isArray(source.cash) ? source.cash : [],
    quotes: Array.isArray(source.quotes) ? source.quotes : []
  };

  result.orders.forEach(order => {
    if(!order || typeof order !== "object") return;
    if(!order.status) order.status = "Pendiente";
    if(order.qty == null) order.qty = 1;
    if(order.price == null) order.price = 0;
    if(order.note == null) order.note = "";
  });

  result.quotes.forEach(quote => {
    if(!quote || typeof quote !== "object") return;
    if(!quote.id) quote.id = `COT-${String(result.quotes.indexOf(quote)+1).padStart(4,"0")}`;
    if(!quote.status) quote.status = "Pendiente";
    if(!Array.isArray(quote.items)) quote.items = [];
    if(quote.discount == null) quote.discount = 0;
  });

  result.customers.forEach(customer => {
    if(!Array.isArray(customer.payments)) customer.payments = [];
  });

  return result;
}

db = normalizeLocalDB(db);

if (typeof window !== "undefined") {
  Object.defineProperty(window, "db", {
    configurable: true,
    get: () => db
  });
}


/* =========================================================
   CLIENTES - CUENTAS PENDIENTES
   ========================================================= */

db.customers.forEach(customer => {

  if(!Array.isArray(customer.payments)){
    customer.payments = [];
  }

});


/* =========================================================
   UTILIDADES
   ========================================================= */

const money = n =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  }).format(Number(n) || 0);


const now = () =>
  new Date().toLocaleString("es-CO");


const esc = s =>
  String(s ?? "").replace(
    /[&<>"']/g,
    m => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[m])
  );


function parseLocalDate(value) {

  if (
    value instanceof Date
  ) {

    return isNaN(
      value.getTime()
    )
      ? null
      : value;

  }


  const text =
    String(value || "").trim();


  if(!text){
    return null;
  }


  /*
     Primero intentamos el formato que utiliza
     Aquarium Fish:

     d/m/yyyy, hh:mm:ss
  */

  const match =
    text.match(
      /^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:,\s*(\d{1,2}):(\d{2})(?::(\d{2}))?)?/
    );


  if(match){

    const day =
      Number(match[1]);

    const month =
      Number(match[2]);

    const year =
      Number(match[3]);

    const hour =
      Number(match[4] || 0);

    const minute =
      Number(match[5] || 0);

    const second =
      Number(match[6] || 0);


    const date =
      new Date(
        year,
        month - 1,
        day,
        hour,
        minute,
        second
      );


    if(
      !isNaN(
        date.getTime()
      )
    ){

      return date;

    }

  }


  const fallback =
    new Date(text);


  return isNaN(
    fallback.getTime()
  )
    ? null
    : fallback;

}


function startOfDay(date) {

  const d =
    new Date(date);

  d.setHours(
    0,
    0,
    0,
    0
  );

  return d;

}


function endOfDay(date) {

  const d =
    new Date(date);

  d.setHours(
    23,
    59,
    59,
    999
  );

  return d;

}


function sameDay(a,b){

  return (
    a.getFullYear() ===
      b.getFullYear() &&

    a.getMonth() ===
      b.getMonth() &&

    a.getDate() ===
      b.getDate()
  );

}


/* =========================================================
   GUARDAR
   ========================================================= */

function save() {
  try{
    if (typeof window.aquariumPersistData === "function") {
      window.aquariumPersistData(db);
    } else {
      localStorage.setItem(KEY, JSON.stringify(db));
    }
    renderAll();
  }catch(error){
    console.error("Error guardando datos:", error);
    const status = document.getElementById("syncStatus");
    if(status) status.textContent = "⚠️ No se pudieron guardar los cambios.";
    throw error;
  }
}


/* =========================================================
   NAVEGACIÓN
   ========================================================= */

function show(tab) {

  const protectedAdminScreens = ["home", "more", "inventory", "sales", "cash", "customers", "reports", "orders", "moves"];
  if(protectedAdminScreens.includes(tab) && !window.AQ_ADMIN_UNLOCKED){
    if(typeof window.openAdminPinGate === "function") window.openAdminPinGate(tab);
    return;
  }

  document
    .querySelectorAll(".screen")
    .forEach(screen => {

      screen.classList.remove(
        "active"
      );

    });


  const screen =
    document.getElementById(tab);


  if(screen){

    screen.classList.add(
      "active"
    );

  }

  // El cotizador se reconstruye al entrar para usar los productos y
  // cotizaciones que ya hayan llegado desde el almacenamiento/Firebase.
  if(tab === "cotizador" && typeof renderCotizador === "function"){
    renderCotizador();
  }

  // La portada funciona como presentación para clientes:
  // mientras está activa no mostramos datos del negocio ni navegación.
  const isPortada = tab === "portada";
  document.body.classList.toggle("portada-mode", isPortada);

  const header = document.getElementById("appHeader");
  if(header && window.AQ_AUTH_USER){
    header.classList.toggle("hidden", isPortada);
  }

  const nav = document.querySelector("nav");
  if(nav){
    nav.classList.toggle("portada-hidden", isPortada);
  }

  document
    .querySelectorAll(
      "nav button[data-tab]"
    )
    .forEach(button => {

      button.classList.toggle(
        "active",
        button.dataset.tab === tab
      );

    });

}


function bindNavigation() {

  document
    .querySelectorAll(
      "nav button[data-tab]"
    )
    .forEach(button => {

      button.onclick =
        function(){

          show(
            this.dataset.tab
          );

        };

    });

}


/* =========================================================
   INVENTARIO
   ========================================================= */

