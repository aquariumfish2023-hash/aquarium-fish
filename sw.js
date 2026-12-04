const CACHE='aquarium-fish-v32';
const ASSETS=[
  './',
  './index.html',
  './version.js',
  './style.css',
  './premium-theme.css',
  './js/00-core.js',
  './js/01-dashboard-reports.js',
  './js/02-sales-receipts.js',
  './js/03-customers.js',
  './js/04-quotes.js',
  './js/05-orders-operations.js',
  './js/06-cash.js',
  './js/07-tools-backups-startup.js',
  './js/08-availability-inventory.js',
  './manifest.json',
  './icon.svg',
  './splash-v7.png',
  './aquarium-portada-wide.png',
  './aquarium-portada-mobile.png'
];

self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then(c=>c.addAll(ASSETS))
  );
});

self.addEventListener('activate',e=>{
  e.waitUntil(
    caches.keys().then(keys=>
      Promise.all(
        keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))
      )
    ).then(()=>self.clients.claim())
  );
});

self.addEventListener('fetch',e=>{
  e.respondWith(
    fetch(e.request).catch(()=>
      caches.match(e.request)
    )
  );
});
