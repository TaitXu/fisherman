const CACHE_NAME = "fisherman-cloud-app-v25";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./index.html?v=20260602-sfx-refresh-01",
  "./styles.css?v=20260602-sfx-refresh-01",
  "./app.js?v=20260602-sfx-refresh-01",
  "./manifest.webmanifest?v=20260602-sfx-refresh-01",
  "./ui-assets/encyclopedia/icon-encyclopedia-book.png",
  "./ui-assets/encyclopedia/icon-encyclopedia-book.png?v=20260602-sfx-refresh-01",
  "./ui-assets/home/home-background-top.png",
  "./ui-assets/home/home-background-bottom.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") {
    return;
  }

  const requestUrl = new URL(event.request.url);
  const isSupabaseRequest = requestUrl.origin === "https://mxlzmvuwuauxyivifkwx.supabase.co";
  const isApiRequest = requestUrl.origin === self.location.origin && requestUrl.pathname.startsWith("/api/");

  if (isSupabaseRequest || isApiRequest) {
    event.respondWith(fetch(event.request));
    return;
  }

  const isSameOrigin = requestUrl.origin === self.location.origin;
  const isDocumentRequest =
    event.request.mode === "navigate" ||
    event.request.destination === "document" ||
    requestUrl.pathname.endsWith(".html");
  const isVersionedAppShellAsset =
    isSameOrigin &&
    (requestUrl.pathname.endsWith(".css") ||
      requestUrl.pathname.endsWith(".js") ||
      requestUrl.pathname.endsWith(".webmanifest"));

  event.respondWith(
    (isDocumentRequest || isVersionedAppShellAsset
      ? fetch(event.request)
        .then((networkResponse) => {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone));
          return networkResponse;
        })
        .catch(() => caches.match(event.request).then((cachedResponse) => cachedResponse || caches.match("./index.html")))
      : caches.match(event.request).then((cachedResponse) => {
          if (cachedResponse) {
            return cachedResponse;
          }

          return fetch(event.request)
            .then((networkResponse) => {
              const responseClone = networkResponse.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone));
              return networkResponse;
            })
            .catch(() => caches.match("./index.html"));
        }))
  );
});
