/* 담아 쇼룸 Service Worker — 가벼운 네트워크 우선 / 패스스루
 * 상품·할인가는 매일 바뀌므로 항상 네트워크에서 최신 화면을 받아온다.
 * 오프라인일 때만 마지막으로 받아 둔 첫 화면(index.html)을 보여 준다.
 */
const CACHE_NAME = 'dama-showroom-shell-v4';
const SHELL_URLS = ['/', '/index.html', '/manifest.webmanifest', '/icon-192.png', '/icon-512.png', '/open-chrome/', '/install/'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(SHELL_URLS).catch(() => undefined))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isNav = req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html');
  if (isNav) {
    // 별도 안내 화면이나 찐템 화면을 첫 화면 캐시에 덮어쓰지 않는다.
    const cacheKey = url.pathname === '/' || url.pathname === '/index.html' ? '/' :
      (url.pathname === '/open-chrome/' || url.pathname === '/open-chrome/index.html' ? '/open-chrome/' :
        (url.pathname === '/install/' || url.pathname === '/install/index.html' ? '/install/' : null));
    // 네트워크 우선: 성공하면 최신 본문을 캐시에 덮어쓰고, 실패(오프라인) 시 캐시로 대체
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok && cacheKey) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey, copy)).catch(() => undefined);
          }
          return res;
        })
        .catch(() =>
          (cacheKey ? caches.match(cacheKey) : caches.match(req)).then((cached) => cached || caches.match('/')).then((cached) =>
            cached || new Response(
              '<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
              + '<title>담아 쇼룸</title><body style="font-family:sans-serif;text-align:center;padding:48px 20px">'
              + '<h1 style="font-size:20px">담아 쇼룸</h1><p>지금은 오프라인이에요. 연결을 확인한 뒤 다시 열어 주세요.</p>'
              + '<p><a href="/">다시 시도</a></p></body></html>',
              { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
            )
          )
        )
    );
    return;
  }

  // 그 밖의 요청(상품 이미지·영상 등)은 캐시하지 않고 네트워크 패스스루
});
