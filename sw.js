const cacheName = 'expense-v1';
const assets = ['./expense.html']; // Yahan apni CSS aur JS files ka naam bhi add kar sakte hain

self.addEventListener('install', e => {
    e.waitUntil(
        caches.open(cacheName).then(cache => {
            cache.addAll(assets);
        })
    );
});

self.addEventListener('fetch', e => {
    e.respondWith(
        caches.match(e.request).then(res => {
            return res || fetch(e.request);
        })
    );
});