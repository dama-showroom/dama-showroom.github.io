/* 담아의 찐템 Service Worker — /jjintem/ 전용 scope.
 * 루트 쇼룸의 /sw.js(scope '/')와 캐시를 공유하지 않는다.
 * - /jjintem/ 안의 화면(HTML)만 네트워크 우선으로 받아오고, 오프라인일 때만 마지막 /jjintem/ 화면을 보여 준다.
 * - 상품·가격은 바뀌므로 이미지 등 다른 요청은 가로채지 않고 그대로 네트워크로 보낸다.
 * - 캐시 이름은 'jjintem-' 접두사를 써서 이 SW가 루트 캐시를 지우거나 덮어쓰지 않게 한다.
 */
const CACHE_PREFIX = 'jjintem-';
const CACHE_NAME = 'jjintem-shell-v1';
const SHELL_URL = '/jjintem/';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll([SHELL_URL, '/jjintem/manifest.webmanifest']).catch(() => undefined))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.indexOf(CACHE_PREFIX) === 0 && k !== CACHE_NAME).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.indexOf('/jjintem/') !== 0) return;

  const isNav = req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html');
  if (!isNav) return; // 이미지·에셋 등은 가로채지 않고 네트워크 패스스루

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(SHELL_URL, copy)).catch(() => undefined);
        }
        return res;
      })
      .catch(() =>
        caches.match(SHELL_URL).then((cached) =>
          cached || new Response(
            '<!doctype html><html lang="ko"><meta charset="utf-8">'
            + '<meta name="viewport" content="width=device-width,initial-scale=1">'
            + '<title>담아의 찐템</title><body style="font-family:sans-serif;text-align:center;padding:48px 20px;background:#FFF6BE;color:#2B2415">'
            + '<h1 style="font-size:20px">담아의 찐템</h1><p>지금은 오프라인이에요. 연결을 확인한 뒤 다시 열어 주세요.</p>'
            + '<p><a href="/jjintem/">다시 시도</a></p></body></html>',
            { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
          )
        )
      )
  );
});
