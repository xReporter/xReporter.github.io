(() => {
  const worker = globalThis;
  worker.importScripts("/offline-assets.js");
  const { version, shell, urls } = worker.XR_OFFLINE;
  const CACHE_NAME = `xReporter-offline-${version}`;
  const precached = new Set(urls);
  worker.addEventListener("install", (event) => {
    event.waitUntil((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        await cache.addAll(urls.map((url) => new Request(url, { cache: "reload" })));
        if (["localhost", "127.0.0.1", "[::1]"].includes(worker.location.hostname)) {
          await worker.skipWaiting();
        }
      } catch (error) {
        await caches.delete(CACHE_NAME);
        throw error;
      }
    })());
  });
  worker.addEventListener("activate", (event) => {
    event.waitUntil((async () => {
      const legacy = await caches.keys();
      await Promise.all(legacy.filter((key) => key.startsWith("xReporter-") && key !== CACHE_NAME).map((key) => caches.delete(key)));
      await worker.clients.claim();
    })());
  });
  worker.addEventListener("fetch", (event) => {
    const { request } = event;
    const url = new URL(request.url);
    if (request.method !== "GET" || url.origin !== worker.location.origin) return;
    const path = url.pathname;
    const local = request.mode === "navigate" && (path.startsWith("/report/") || /^\/docs(?:\/index\.html|\/)?$/.test(path)) ? shell : path;
    if (!precached.has(local)) return;
    event.respondWith((async () => {
      if (request.mode === "navigate") {
        try {
          const response = await fetch(request, { cache: "no-cache" });
          if (response.ok) return response;
        } catch {
        }
      }
      const cache = await caches.open(CACHE_NAME);
      const saved = await cache.match(local);
      return saved || fetch(request);
    })());
  });
  worker.addEventListener("message", (event) => {
    const [port] = event.ports;
    if (event.data !== "xreporter:offline-status" || !port) return;
    event.waitUntil((async () => {
      const cache = await caches.open(CACHE_NAME);
      const matches = await Promise.all(urls.map((url) => cache.match(url)));
      const missing = urls.filter((_, index) => !matches[index]);
      const status = {
        ready: missing.length === 0 && urls.includes("/engine/xreporter_diff.wasm"),
        missing: missing.length,
        engine: urls.includes("/engine/xreporter_diff.wasm")
      };
      port.postMessage(status);
    })());
  });
})();
