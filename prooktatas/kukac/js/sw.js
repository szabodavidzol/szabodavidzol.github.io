const CACHE_NAME = 'kukac-cache-v0.1';
const urlToCache = [
    './',
    './index.html',
    './style.css',    
    './kukacai.js',
    './manifest.json',    
    './img/snake.png',
    './bite.mp3',
    './snake.mp3'
];

// Service Worker telepítése és a cache feltöltése
self.addEventListener('install', event => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE_NAME);
        await cache.addAll(urlToCache);
    })());
});

// Service Worker aktiválása és a régi cache-ek törlése
self.addEventListener('activate', event => {
    event.waitUntil((async () => {
        const cacheNames = await caches.keys();
        await Promise.all(
            cacheNames.map( async (cacheName) => {
                if (cacheName !== CACHE_NAME) {
                    console.log('Régi cache törlése: ', cacheName);//Opcionális: logolás a régi cache-ek törléséről
                    return await caches.delete(cacheName);
                }
            })
        );
    })());
});

// Fetch esemény kezelése: a cache-ből szolgáltatjuk az erőforrásokat, ha elérhető, különben a hálózatról töltjük le
self.addEventListener('fetch', event => {
    event.respondWith((async () => {
        if (event.request.method !== 'GET') {
            return fetch(event.request);
        }
        if (!event.request.url.startsWith('http')) {
            return;
        }
        event.respondWith((async () => {
            const cache = await caches.open(CACHE_NAME);
            const cachedResponse = await cache.match(event.request);

            if (cachedResponse) {
                return cachedResponse;
            }
            try {                
                return await fetch(event.request);
            } catch (error) {
                console.error('Hálózati hiba: ', error);
                throw error;
            }
        })());
    })());
});