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

  bindSearches();

  renderAll();
  setTimeout(()=>{ if(typeof runSystemAudit==="function") runSystemAudit(); }, 250);
  setTimeout(maybeNotifyQuoteFollowups, 700);

  show("portada");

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

