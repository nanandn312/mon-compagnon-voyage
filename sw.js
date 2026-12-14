const CACHE_NAME = 'compagnon-voyage-v3';
self.addEventListener('install', event => { self.skipWaiting(); });
self.addEventListener('activate', event => { event.waitUntil((async()=>{ const keys=await caches.keys(); await Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k))); await self.clients.claim(); })()); });
self.addEventListener('fetch', event => { const url=new URL(event.request.url); if(event.request.method!=='GET') return; if(url.origin===self.location.origin && (url.pathname.endsWith('.html') || url.pathname.endsWith('/'))) { event.respondWith(fetch(event.request,{cache:'no-store'}).catch(()=>caches.match(event.request))); } });
