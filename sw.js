<!-- sw.js -->
<!--
// Nouveau service worker avec mise à jour automatique
self.addEventListener('install', event => {
  self.skipWaiting(); // force l'installation immédiate
  event.waitUntil(
    caches.open('quiz-cache-v2').then(cache => cache.addAll([
      './',
      './index.html',
      './Music_01_Sting.mp3',
      './Music_02_Talk Talk.mp3',
      './Music_03_Cock Robin.mp3',
      './Music_04_Roxette.mp3',
      './Music_05_Duran Duran.mp3',
      './Music_06_Darude.mp3',
      './Music_07_Usher.mp3',
      './Music_08_Coolio.mp3',
      './Music_09_Abba.mp3',
      './Music_10_Rita Mitsouko.mp3',
      './Music_11_Texas.mp3',
      './Music_12_Nina Simone.mp3',
      './Music_13_Status Quo.mp3',
      './Music_14_Guns n Roses.mp3',
      './Music_15_Beyonce.mp3',
      './Music_16_B52s.mp3',
      './Music_17_David Gilmour.mp3',
      './Music_18_Epica.mp3',
      './Music_19_GermainJackson.mp3',
      './Music_20_Abba_01.mp3',
      './Music_21_Destina Child.mp3',
      './Music_22_Beyoncé2.mp3',
      './Music_23_Gotye.mp3',
      './Music_24_Black.mp3',
      './Music_25_No Doubt.mp3',
      './Music_26_Saian Super Crew.mp3',
      './Music_27_Midnight Oil.mp3',
      './Music_28_Deep Purple.mp3',
      './Music_29_Rammstein.mp3',
      './Music_30_Shakira1.mp3',
      './Music_31_Supertramp.mp3',
      './Music_32_M.Jackson.mp3',
      './Music_33_Natasha St-Pierre.mp3',
      './Music_34_Visage.mp3',
      './Music_35_Era.mp3',
      
      
      
      './icon-192.png',
      './icon-512.png',
      './manifest.json'
    ]))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.map(key => {
        if (key !== 'quiz-cache-v2') return caches.delete(key);
      }))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
-->


