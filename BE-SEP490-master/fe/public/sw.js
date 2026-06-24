/* Service Worker for Frontend Caching */
const CACHE_NAME = "sep490-fe-v1";
const ASSET_CACHE = "sep490-assets-v1";

// Assets to precache on install
const PRECACHE_URLS = ["/"];

self.addEventListener("install", (event) => {
  console.log("[SW] Installing service worker...");
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("[SW] Precaching assets");
      return cache.addAll(PRECACHE_URLS);
    }),
  );
  // Force the waiting service worker to become the active service worker
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  console.log("[SW] Activating service worker...");
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          // Remove old cache versions
          if (cacheName !== CACHE_NAME && cacheName !== ASSET_CACHE) {
            console.log("[SW] Deleting old cache:", cacheName);
            return caches.delete(cacheName);
          }
        }),
      );
    }),
  );
  // Claim all clients immediately
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip API and external requests
  if (url.pathname.startsWith("/api")) {
    return;
  }

  // Cache-first strategy for static assets (js, css, fonts, images)
  if (
    /\.(js|css|woff2|woff|ttf|eot|svg|png|jpg|jpeg|gif)$/.test(url.pathname)
  ) {
    event.respondWith(
      caches.match(request).then((cachedResponse) => {
        if (cachedResponse) {
          console.log("[SW] Serving from cache:", url.pathname);
          return cachedResponse;
        }

        return fetch(request)
          .then((response) => {
            // Clone the response
            const responseToCache = response.clone();

            // Cache successful responses
            if (response.status === 200) {
              caches.open(ASSET_CACHE).then((cache) => {
                cache.put(request, responseToCache);
              });
            }

            return response;
          })
          .catch(() => {
            console.log("[SW] Offline - returning cached or default response");
            // Return cached response if offline
            return caches.match(request);
          });
      }),
    );
    return;
  }

  // Network-first strategy for HTML
  if (
    request.mode === "navigate" ||
    url.pathname === "/" ||
    url.pathname.endsWith(".html")
  ) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          // Don't cache error responses
          if (response.status === 200) {
            const responseToCache = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, responseToCache);
            });
          }
          return response;
        })
        .catch(() => {
          console.log("[SW] Offline - using cached HTML");
          return caches.match(request);
        }),
    );
    return;
  }
});

// Handle messages from clients
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    console.log("[SW] SKIP_WAITING received, activating new version");
    self.skipWaiting();
  }
});
