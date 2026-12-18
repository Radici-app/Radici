/* Radici – service worker: rete per prima, cache solo se manca la connessione. Cambia VERSIONE per forzare l'aggiornamento. */
const VERSIONE = 'radici-v15';
/* Notifiche anche sul sito installato sulla schermata (Android e iPhone): stesso progetto Firebase dell'app */
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js', 'https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({ apiKey: 'AIzaSyCUhd6pXSheUQ6gPhT5OfvprM5dYI2uxz4', authDomain: 'radici-app.firebaseapp.com', projectId: 'radici-app', storageBucket: 'radici-app.firebasestorage.app', messagingSenderId: '602201707324', appId: '1:602201707324:web:88d8681280de279b81c439' });
firebase.messaging();
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERSIONE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  e.respondWith(fetch(r, { cache: 'no-cache' }).then(res => { if (res && res.ok) { const c = res.clone(); caches.open(VERSIONE).then(x => x.put(r, c)); } return res; })
    .catch(() => caches.match(r).then(x => x || caches.match('./index.html'))));
});
