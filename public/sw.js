const CACHE_NAME = 'stellaway-__BUILD_ID__';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icon.svg',
  '/apple-touch-icon.png',
  '/pwa-192x192.png',
  '/pwa-512x512.png',
  '/pwa-maskable-512x512.png',
];

function cloneCleanResponse(response) {
  if (!response.redirected) {
    return Promise.resolve(response);
  }
  return response.arrayBuffer().then(
    (buffer) =>
      new Response(buffer, {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
      })
  );
}

// Install event - precache shell & icons cleanly without storing redirected responses
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.all(
          STATIC_ASSETS.map(async (url) => {
            try {
              const response = await fetch(
                new Request(url, { cache: 'reload', credentials: 'same-origin' })
              );
              if (!response || !response.ok) return;
              const contentType = response.headers.get('content-type') || '';
              if (url === '/manifest.json' && !contentType.includes('json')) {
                return;
              }
              if (url.endsWith('.png') && !contentType.includes('image/')) {
                return;
              }
              const cleanResponse = await cloneCleanResponse(response);
              await cache.put(url, cleanResponse);
            } catch {
              // Keep install resilient if an asset is temporarily unreachable
            }
          })
        )
      )
      .then(() => self.skipWaiting())
  );
});

// Allow client to trigger immediate activation
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Activate event - cleanup previous deployment caches and take control immediately
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.map((key) => {
            if (key !== CACHE_NAME) {
              return caches.delete(key);
            }
            return undefined;
          })
        )
      )
      .then(() => self.clients.claim())
  );
});

// Fetch event - preserve navigation mode, validate manifest JSON, and serve offline fallback cleanly
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith('http')) {
    return;
  }

  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) {
    return;
  }

  // Bypass Vite dev/HMR endpoints
  if (
    requestUrl.pathname.startsWith('/@') ||
    requestUrl.pathname.startsWith('/src/') ||
    requestUrl.pathname.startsWith('/node_modules/')
  ) {
    return;
  }

  // Never cache live version checks
  if (requestUrl.pathname === '/version.json') {
    event.respondWith(fetch(event.request.url, { cache: 'no-store' }));
    return;
  }

  // API calls: network first, optional cache fallback when offline
  if (requestUrl.pathname.startsWith('/api/')) {
    event.respondWith(fetch(event.request).catch(() => caches.match(event.request)));
    return;
  }

  // Web App Manifest: always fetch fresh JSON with credentials, cache valid JSON only
  if (requestUrl.pathname === '/manifest.json') {
    event.respondWith(
      fetch('/manifest.json', { cache: 'no-store', credentials: 'include' })
        .then(async (networkResponse) => {
          const contentType = networkResponse.headers.get('content-type') || '';
          if (
            networkResponse &&
            networkResponse.status === 200 &&
            contentType.includes('json') &&
            !networkResponse.redirected
          ) {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('/manifest.json', copy));
          }
          return cloneCleanResponse(networkResponse);
        })
        .catch(() =>
          caches.match('/manifest.json').then((cached) => cached || new Response('', { status: 503 }))
        )
    );
    return;
  }

  // Navigation requests & root HTML shell
  const isNavigationOrShell =
    event.request.mode === 'navigate' ||
    requestUrl.pathname === '/' ||
    requestUrl.pathname === '/index.html';

  if (isNavigationOrShell) {
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          if (
            networkResponse &&
            networkResponse.status === 200 &&
            networkResponse.type === 'basic' &&
            !networkResponse.redirected
          ) {
            const copy = networkResponse.clone();
            const rootCopy = requestUrl.pathname === '/' ? networkResponse.clone() : null;
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, copy);
              if (rootCopy) {
                cache.put('/', rootCopy);
              }
            });
          }
          return cloneCleanResponse(networkResponse);
        })
        .catch(() =>
          caches.match(event.request).then((cachedResponse) => {
            if (cachedResponse) return cachedResponse;
            return caches
              .match('/index.html')
              .then((indexFallback) => indexFallback || caches.match('/'))
              .then((fallback) => fallback || new Response('', { status: 503, statusText: 'Offline' }));
          })
        )
    );
    return;
  }

  // Static assets (JS/CSS bundles, icons, images): Network first with cache fallback
  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        const contentType = networkResponse.headers.get('content-type') || '';
        const isHtmlResponse = contentType.includes('text/html');
        if (
          networkResponse &&
          networkResponse.status === 200 &&
          networkResponse.type === 'basic' &&
          !networkResponse.redirected &&
          !isHtmlResponse
        ) {
          const copy = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, copy);
          });
        }
        return networkResponse;
      })
      .catch(() =>
        caches.match(event.request).then((cached) => cached || caches.match(requestUrl.pathname))
      )
  );
});
