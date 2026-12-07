/* 구락부 서가 · Service Worker */
const CACHE = "gurakbu-seoga-v2";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))
      );
      await self.clients.claim();

      // 이전 버전 워커가 물고 있던 옛 index.html 화면이 열려 있으면
      // 새 파일로 한 번 새로고침해 즉시 이동하게 한다. (?setup=1 안내 화면은 제외)
      try {
        const list = await self.clients.matchAll({ type: "window" });
        list.forEach((client) => {
          if (
            client.url.indexOf(self.registration.scope) === 0 &&
            client.url.indexOf("setup=1") === -1
          ) {
            client.navigate(client.url).catch(() => {});
          }
        });
      } catch (e) {}
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  // 외부(구글 스크립트 등) 요청은 그대로 네트워크로 넘긴다.
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // 페이지 이동 요청은 네트워크 우선 — 새 index.html(즉시 이동)이 바로 반영되도록.
  const isNavigation =
    request.mode === "navigate" ||
    (request.headers.get("accept") || "").includes("text/html");

  if (isNavigation) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200 && response.type === "basic") {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() =>
          caches.match(request).then((cached) => cached || caches.match("./index.html"))
        )
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((response) => {
          if (response && response.status === 200 && response.type === "basic") {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() => caches.match("./index.html"));
    })
  );
});
