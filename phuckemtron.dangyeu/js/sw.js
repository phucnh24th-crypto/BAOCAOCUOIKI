// ==================== SERVICE WORKER ====================
// Tên cache
const CACHE_NAME = 'phuc-beauty-v1';

// Danh sách file cần cache
const urlsToCache = [
    '/',
    '/index.html',
    '/cart.html',
    '/product-detail.html',
    '/admin.html',
    '/login.html',
    '/my-orders.html',
    '/order-tracking.html',
    '/compare.html',
    '/css/style.css',
    '/js/main.js',
    '/js/cart.js',
    '/js/admin.js',
    '/offline.html'
];

// Cài đặt Service Worker
self.addEventListener('install', event => {
    console.log('Service Worker installing...');
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('Caching files...');
                return cache.addAll(urlsToCache);
            })
            .catch(err => console.log('Cache failed:', err))
    );
    self.skipWaiting();
});

// Kích hoạt Service Worker
self.addEventListener('activate', event => {
    console.log('Service Worker activating...');
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cache => {
                    if (cache !== CACHE_NAME) {
                        console.log('Deleting old cache:', cache);
                        return caches.delete(cache);
                    }
                })
            );
        })
    );
    self.clients.claim();
});

// Xử lý fetch (lấy dữ liệu)
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                if (response) {
                    return response;
                }
                return fetch(event.request)
                    .then(response => {
                        if (!response || response.status !== 200 || response.type !== 'basic') {
                            return response;
                        }
                        const responseToCache = response.clone();
                        caches.open(CACHE_NAME)
                            .then(cache => {
                                cache.put(event.request, responseToCache);
                            });
                        return response;
                    })
                    .catch(() => {
                        if (event.request.mode === 'navigate') {
                            return caches.match('/offline.html');
                        }
                        return new Response('Không có kết nối mạng', {
                            status: 503,
                            statusText: 'Service Unavailable'
                        });
                    });
            })
    );
});