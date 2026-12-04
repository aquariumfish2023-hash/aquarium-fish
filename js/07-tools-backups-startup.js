function renderInternal() {

  const element =
    document.getElementById(
      "internalStats"
    );


  if(!element){

    return;

  }


  const sales =
    db.sales.reduce(
      (sum,sale) =>
        sum +
        (+sale.total || 0),
      0
    );


  const profit =
    db.sales.reduce(
      (sum,sale) =>
        sum +
        (+sale.profit || 0),
      0
    );


  const pending =
    db.sales.reduce(
      (sum,sale) =>
        sum +
        Math.max(
          0,
          (+sale.total || 0) -
          salePaid(sale)
        ),
      0
    );


  const cashTotals =
    calculateCashTotals(
      "all"
    );


  element.innerHTML = `

    <div class="cards">

      <div class="card">

        <b>
          Ventas
        </b>

        <strong>
          ${money(sales)}
        </strong>

      </div>


      <div class="card">

        <b>
          Ganancia
        </b>

        <strong>
          ${money(profit)}
        </strong>

      </div>


      <div class="card">

        <b>
          Pendiente
        </b>

        <strong>
          ${money(pending)}
        </strong>

      </div>


      <div class="card">

        <b>
          Caja
        </b>

        <strong>
          ${money(
            cashTotals.balance
          )}
        </strong>

      </div>


      <div class="card">

        <b>
          Productos
        </b>

        <strong>
          ${db.products.length}
        </strong>

      </div>

    </div>

  `;

}


function openInternal() {

  const modalElement =
    document.getElementById(
      "internalModal"
    );


  if(modalElement){

    renderInternal();


    modalElement.classList.remove(
      "hidden"
    );

  }

}


function closeInternal() {

  const modalElement =
    document.getElementById(
      "internalModal"
    );


  if(modalElement){

    modalElement.classList.add(
      "hidden"
    );

  }

}


/* =========================================================
   RESPALDO
   ========================================================= */

function backupPayload(){
  return {
    app: "Aquarium Fish",
    backupVersion: 2,
    createdAt: new Date().toISOString(),
    data: db
  };
}

function exportData(){
  const payload = backupPayload();
  const blob = new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  const stamp = new Date().toISOString().slice(0,10);
  link.download = `aquarium-fish-respaldo-${stamp}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  try{ localStorage.setItem("aquariumFishLastBackup", payload.createdAt); }catch(_){ }
  if(typeof window.refreshSyncCenter === "function") window.refreshSyncCenter("Respaldo descargado correctamente.");
  renderMore();
}

function normalizeImportedData(source){
  if(!source || typeof source !== "object") throw new Error("Formato inválido");
  const candidate = source.data && typeof source.data === "object" ? source.data : source;
  const keys = ["products","sales","moves","customers","quotes","orders","cash"];
  const recognized = keys.filter(k => Array.isArray(candidate[k]));
  if(!recognized.length) throw new Error("El archivo no contiene datos de Aquarium Fish.");
  const result = {};
  keys.forEach(k => { result[k] = Array.isArray(candidate[k]) ? candidate[k] : []; });
  return result;
}

function importData(input){
  const file = input?.files?.[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = function(){
    try{
      const imported = JSON.parse(reader.result);
      const nextDb = normalizeImportedData(imported);
      const totalRecords = Object.values(nextDb).reduce((sum,value)=>sum+value.length,0);
      if(!confirm(`Se encontraron ${totalRecords} registros en el respaldo.\n\nAntes de restaurarlo se descargará una copia de seguridad de los datos actuales.\n\n¿Continuar?`)){
        input.value = "";
        return;
      }
      exportData();
      db = nextDb;
      save();
      alert("Respaldo restaurado correctamente.");
    }catch(error){
      console.error("Error restaurando respaldo:",error);
      alert("No se pudo restaurar el respaldo. El archivo no tiene un formato válido de Aquarium Fish.");
    }finally{
      input.value = "";
    }
  };
  reader.readAsText(file);
}


/* =========================================================
   BÚSQUEDAS
   ========================================================= */

function bindSearches(){
  const search=document.getElementById("search");
  if(search){
    search.oninput=function(){ renderInventory(); };
  }

  const salesSearch=document.getElementById("salesSearch");
  if(salesSearch){
    salesSearch.oninput=function(){ renderSales(); };
  }

  const customerSearch=document.getElementById("customerSearch");
  if(customerSearch){
    customerSearch.oninput=function(){ renderCustomers(); };
  }
}


/* =========================================================
   AJUSTE RESPONSIVO PARA CELULAR Y TABLET
   ========================================================= */

function applyMobileLayout(){
  if(document.getElementById("aquariumMobileLayout")) return;

  const style=document.createElement("style");
  style.id="aquariumMobileLayout";
  style.textContent=`
    @media (max-width: 700px){
      html, body{width:100%;max-width:100%;overflow-x:hidden;}
      main{width:100%;max-width:100%;box-sizing:border-box;}
      .screen,.panel,.item,.cards{max-width:100%;box-sizing:border-box;}
      .section-head{flex-wrap:wrap;}
      .cards{grid-template-columns:repeat(2,minmax(0,1fr)) !important;}
      [style*="grid-template-columns"]{grid-template-columns:1fr !important;}
      input,select,textarea,button{max-width:100%;box-sizing:border-box;}
      .list{max-width:100%;overflow-x:hidden;}
      .item{min-width:0;flex-wrap:wrap;}
      nav{width:100%;max-width:100%;overflow-x:auto;box-sizing:border-box;}
    }
    @media (min-width: 701px) and (max-width: 1100px){
      main{max-width:100%;box-sizing:border-box;}
      .panel,.screen{max-width:100%;box-sizing:border-box;}
    }
  `;
  document.head.appendChild(style);
}


/* =========================================================
   HACER FUNCIONES GLOBALES
   IMPORTANTE PARA LOS onclick DEL HTML
   ========================================================= */
function exposeFunctions(){
  window.editQuote=editQuote;
  window.viewQuote=viewQuote;
  window.deleteQuote=deleteQuote;
  window.convertQuoteToSale=convertQuoteToSale;
  window.show=show;
  window.openProduct=openProduct;
  window.editProduct=editProduct;
  window.deleteProduct=deleteProduct;
  window.openSale=openSale;
  window.deleteSale=deleteSale;
  window.addSaleRow=addSaleRow;
  window.updateSalePreview=updateSalePreview;
  window.openCustomer=openCustomer;
  window.editCustomer=editCustomer;
  window.deleteCustomer=deleteCustomer;
  window.openOrder=openOrder;
  window.editOrder=editOrder;
  window.deleteOrder=deleteOrder;
  window.toggleOrder=toggleOrder;
  window.advanceOrderStatus=advanceOrderStatus;
  window.openMove=openMove;
  window.toggleDateGroup=toggleDateGroup;
  window.closeModal=closeModal;
  window.openInternal=openInternal;
  window.closeInternal=closeInternal;
  window.exportData=exportData;
  window.importData=importData;
  window.toggleAvailabilityList=toggleAvailabilityList;
  window.renderAvailabilityList=renderAvailabilityList;
  window.shareAvailabilityWhatsApp=shareAvailabilityWhatsApp;
  window.printAvailabilityList=printAvailabilityList;
  window.copyAvailabilityList=copyAvailabilityList;
  window.setInventoryCategory=setInventoryCategory;
  window.setInventorySort=setInventorySort;
  window.openCashMovement=openCashMovement;
  window.editCashMovement=editCashMovement;
  window.deleteCashMovement=deleteCashMovement;
  window.setCashPeriod=setCashPeriod;
  window.addQuoteItem=addQuoteItem;
  window.updateQuoteItem=updateQuoteItem;
  window.removeQuoteItem=removeQuoteItem;
  window.clearQuote=clearQuote;
  window.copyQuote=copyQuote;
  window.shareQuoteWhatsApp=shareQuoteWhatsApp;
  window.saveQuote=saveQuote;
  window.openReceipt=openReceipt;

  // Etapa B: filtros y acciones dinámicas
  window.clearInventorySearch=clearInventorySearch;
  window.clearSalesSearch=clearSalesSearch;
  window.setInventoryStatusFilter=setInventoryStatusFilter;
  window.setSalesStatusFilter=setSalesStatusFilter;
  window.setSalesPeriodFilter=setSalesPeriodFilter;
  window.setSalesPaymentFilter=setSalesPaymentFilter;

  // Etapa D: movimientos, respaldo y herramientas
  window.clearMovesSearch=clearMovesSearch;
  window.showBackupCenter=showBackupCenter;
  window.setupStageDUI=setupStageDUI;
  window.renderMoves=renderMoves;
  window.renderMore=renderMore;
  window.applyMobileLayout=applyMobileLayout;
  window.runSystemAudit=runSystemAudit;
}

/* =========================================================
   NAVEGACIÓN PRINCIPAL REORGANIZADA
   ========================================================= */
function applyMainNavigationLayout(){
  if(document.getElementById("aquariumMainNavLayout")) return;
  const style=document.createElement("style");
  style.id="aquariumMainNavLayout";
  style.textContent=`#more .panel{transition:transform .15s ease,box-shadow .15s ease}#more .panel:hover{transform:translateY(-1px);box-shadow:0 6px 18px rgba(0,0,0,.08)}@media(max-width:700px){#more .cards{grid-template-columns:1fr !important}}`;
  document.head.appendChild(style);
}

/* =========================================================
   ACCESO ADMINISTRATIVO CON PIN
   PIN local por dispositivo; no modifica datos ni Firebase.
   ========================================================= */
let pendingAdminScreen = "more";

function adminPinStorageKey(){
  const uid = window.AQ_AUTH_USER && window.AQ_AUTH_USER.uid ? window.AQ_AUTH_USER.uid : "local";
  return "aquarium_admin_pin_v1_" + uid;
}

async function digestAdminPin(salt, pin){
  if(!window.crypto || !crypto.subtle || !crypto.getRandomValues) throw new Error("Este navegador no permite proteger el PIN. Abre la aplicación desde una conexión segura (HTTPS). ");
  const bytes = new TextEncoder().encode(salt + ":" + pin);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest)).map(b=>b.toString(16).padStart(2,"0")).join("");
}

function openAdminPinGate(target){
  pendingAdminScreen = target || "more";
  const gate=document.getElementById("adminPinGate");
  const title=document.getElementById("adminPinTitle");
  const help=document.getElementById("adminPinHelp");
  const confirmWrap=document.getElementById("adminPinConfirmWrap");
  const submit=document.getElementById("adminPinSubmit");
  const input=document.getElementById("adminPinInput");
  const error=document.getElementById("adminPinError");
  if(!gate) return;
  const configured=!!localStorage.getItem(adminPinStorageKey());
  title.textContent=configured?"Acceso a Administración":"Crear PIN de Administración";
  help.textContent=configured?"Ingresa tu PIN para consultar la información administrativa.":"Es la primera vez que ingresas. Crea un PIN de 4 a 8 dígitos para proteger esta área en este dispositivo.";
  confirmWrap.hidden=configured;
  submit.textContent=configured?"Desbloquear Administración":"Guardar PIN y continuar";
  input.value="";
  const confirm=document.getElementById("adminPinConfirm"); if(confirm) confirm.value="";
  error.textContent="";
  gate.classList.remove("hidden");
  setTimeout(()=>input.focus(),50);
}

function cancelAdminAccess(){
  const gate=document.getElementById("adminPinGate"); if(gate) gate.classList.add("hidden");
  if(typeof show === "function") show("cotizador");
}

function setupAdminPinGate(){
  const form=document.getElementById("adminPinForm");
  if(!form || form.dataset.bound) return;
  form.dataset.bound="1";
  form.addEventListener("submit",async function(event){
    event.preventDefault();
    const input=document.getElementById("adminPinInput");
    const confirm=document.getElementById("adminPinConfirm");
    const error=document.getElementById("adminPinError");
    const submit=document.getElementById("adminPinSubmit");
    const pin=input.value.trim();
    error.textContent="";
    if(!/^\d{4,8}$/.test(pin)){error.textContent="El PIN debe tener entre 4 y 8 dígitos.";return;}
    submit.disabled=true;
    try{
      const key=adminPinStorageKey();
      const saved=localStorage.getItem(key);
      if(!saved){
        if(confirm.value.trim()!==pin){error.textContent="Los PIN no coinciden. Verifica e inténtalo nuevamente.";return;}
        const salt=Array.from(crypto.getRandomValues(new Uint8Array(16))).map(b=>b.toString(16).padStart(2,"0")).join("");
        const hash=await digestAdminPin(salt,pin);
        localStorage.setItem(key,JSON.stringify({salt,hash}));
      }else{
        let record; try{record=JSON.parse(saved);}catch(_){throw new Error("No se pudo leer la configuración del PIN. Contacta soporte antes de restablecerla.");}
        const hash=await digestAdminPin(record.salt,pin);
        if(hash!==record.hash){error.textContent="PIN incorrecto. Inténtalo nuevamente.";input.value="";input.focus();return;}
      }
      window.AQ_ADMIN_UNLOCKED=true;
      sessionStorage.setItem("aquarium_admin_unlocked_"+(window.AQ_AUTH_USER?.uid||"local"),"1");
      document.getElementById("adminPinGate").classList.add("hidden");
      show(pendingAdminScreen);
    }catch(err){
      console.error("Error validando PIN administrativo:",err);
      error.textContent=err.message||"No fue posible validar el PIN.";
    }finally{submit.disabled=false;}
  });
  window.openAdminPinGate=openAdminPinGate;
  window.cancelAdminAccess=cancelAdminAccess;
  const uid=window.AQ_AUTH_USER?.uid||"local";
  window.AQ_ADMIN_UNLOCKED=sessionStorage.getItem("aquarium_admin_unlocked_"+uid)==="1";
}

/* =========================================================
   INICIAR APLICACIÓN
   ========================================================= */

function iniciarApp() {

  applyMobileLayout();
  applyMainNavigationLayout();

  exposeFunctions();

  setupReportsUI();

  setupCotizadorUI();

  setupStageDUI();

  bindNavigation();
  setupAdminPinGate();

  bindSearches();

  renderAll();
  setTimeout(()=>{ if(typeof runSystemAudit==="function") runSystemAudit(); }, 250);
  setTimeout(maybeNotifyQuoteFollowups, 700);

  show("cotizador");
  window.addEventListener("aquarium-auth-ready",function(){
    if(window.AQ_AUTH_USER){
      window.AQ_ADMIN_UNLOCKED=sessionStorage.getItem("aquarium_admin_unlocked_"+window.AQ_AUTH_USER.uid)==="1";
      show("cotizador");
    }
  });

}


if(
  document.readyState ===
  "loading"
){

  document.addEventListener(
    "DOMContentLoaded",
    iniciarApp
  );

}else{

  iniciarApp();

}


/* =========================================================
   ETAPA G — LISTA COMERCIAL DE DISPONIBILIDAD
   Usa el inventario existente. No modifica stock, precios,
   Firebase ni la estructura de datos.
   ========================================================= */

