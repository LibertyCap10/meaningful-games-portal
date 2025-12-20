/// <reference lib="webworker" />

import { build, files, version } from "$service-worker";

const sw = self as unknown as ServiceWorkerGlobalScope;

const CACHE = `meaningful-games-cache-${version}`;

// Everything SvelteKit builds + everything in /static
const ASSETS = [
  ...build, // includes /_app/immutable/...
  ...files  // includes /favicon.ico, /site.webmanifest, /icons/*, etc.
];

sw.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      // Cache as absolute paths so fetch matches correctly
      await cache.addAll(ASSETS.map((p) => (p.startsWith("/") ? p : `/${p}`)));
      await sw.skipWaiting();
    })()
  );
});

sw.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => (k === CACHE ? Promise.resolve() : caches.delete(k))));
      await sw.clients.claim();
    })()
  );
});

function isNavigationRequest(request: Request) {
  return request.mode === "navigate";
}

function isStaticAsset(url: URL) {
  // SvelteKit built assets
  if (url.pathname.startsWith("/_app/")) return true;

  // Your static PWA/icon assets (and any other static files)
  if (
    url.pathname === "/favicon.ico" ||
    url.pathname === "/site.webmanifest" ||
    url.pathname.startsWith("/icons/") ||
    url.pathname.endsWith(".png") ||
    url.pathname.endsWith(".jpg") ||
    url.pathname.endsWith(".jpeg") ||
    url.pathname.endsWith(".webp") ||
    url.pathname.endsWith(".svg") ||
    url.pathname.endsWith(".gif") ||
    url.pathname.endsWith(".ico") ||
    url.pathname.endsWith(".css") ||
    url.pathname.endsWith(".js") ||
    url.pathname.endsWith(".woff") ||
    url.pathname.endsWith(".woff2") ||
    url.pathname.endsWith(".ttf")
  ) {
    return true;
  }

  return false;
}

sw.addEventListener("fetch", (event) => {
  const { request } = event;

  // Only handle GET
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Only cache same-origin requests
  if (url.origin !== sw.location.origin) return;

  // 1) Navigations: network-first (fresh), fallback to cache, fallback to offline page if present
  if (isNavigationRequest(request)) {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request);
          // Optionally cache the latest HTML shell (keeps fast reloads)
          const cache = await caches.open(CACHE);
          cache.put(request, response.clone());
          return response;
        } catch {
          const cache = await caches.open(CACHE);
          // Try cached page
          const cached = await cache.match(request);
          if (cached) return cached;

          // Optional offline fallback (if you add static/offline.html)
          const offline = await cache.match("/offline.html");
          if (offline) return offline;

          // Last resort
          return new Response("Offline", { status: 503, headers: { "Content-Type": "text/plain" } });
        }
      })()
    );
    return;
  }

  // 2) Static assets: cache-first (fast), update cache in background
  if (isStaticAsset(url)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        const cached = await cache.match(request);
        if (cached) return cached;

        const response = await fetch(request);
        // Cache successful same-origin responses
        if (response.ok) cache.put(request, response.clone());
        return response;
      })()
    );
  }
});
