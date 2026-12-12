// 오프라인 캐시. 앱 파일을 고친 뒤 올릴 때는 아래 버전 숫자를 하나 올려 주세요.
const CACHE = 'hg0102-v1';
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./q/q01-00.webp", "./e/e01-00-0.webp", "./q/q01-01.webp", "./e/e01-01-0.webp", "./q/q02-00.webp", "./e/e02-00-0.webp", "./q/q02-01.webp", "./e/e02-01-0.webp", "./q/q02-02.webp", "./e/e02-02-0.webp", "./q/q03-00.webp", "./e/e03-00-0.webp", "./q/q03-01.webp", "./e/e03-01-0.webp", "./q/q03-02.webp", "./e/e03-02-0.webp", "./q/q03-03.webp", "./e/e03-03-0.webp", "./q/q03-04.webp", "./e/e03-04-0.webp", "./q/q04-00.webp", "./e/e04-00-0.webp", "./q/q04-01.webp", "./e/e04-01-0.webp", "./q/q04-02.webp", "./e/e04-02-0.webp", "./q/q05-00.webp", "./e/e05-00-0.webp", "./q/q06-00.webp", "./e/e06-00-0.webp", "./q/q06-01.webp", "./e/e06-01-0.webp", "./q/q07-00.webp", "./e/e07-00-0.webp", "./q/q07-01.webp", "./e/e07-01-0.webp", "./q/q08-00.webp", "./e/e08-00-0.webp", "./q/q08-01.webp", "./e/e08-01-0.webp", "./q/q08-02.webp", "./e/e08-02-0.webp", "./q/q08-03.webp", "./e/e08-03-0.webp", "./q/q08-04.webp", "./e/e08-04-0.webp", "./q/q09-00.webp", "./e/e09-00-0.webp", "./q/q09-01.webp", "./e/e09-01-0.webp", "./q/q09-02.webp", "./e/e09-02-0.webp", "./q/q10-00.webp", "./e/e10-00-0.webp", "./q/q10-01.webp", "./e/e10-01-0.webp", "./q/q10-02.webp", "./e/e10-02-0.webp", "./q/q10-03.webp", "./e/e10-03-0.webp", "./q/q10-04.webp", "./e/e10-04-0.webp", "./q/q10-05.webp", "./e/e10-05-0.webp", "./e/e10-05-1.webp", "./q/q10-06.webp", "./e/e10-06-0.webp", "./q/q10-07.webp", "./e/e10-07-0.webp", "./q/q10-08.webp", "./e/e10-08-0.webp", "./q/q10-09.webp", "./e/e10-09-0.webp", "./q/q10-10.webp", "./e/e10-10-0.webp", "./q/q10-11.webp", "./e/e10-11-0.webp", "./q/q10-12.webp", "./e/e10-12-0.webp", "./q/q10-13.webp", "./e/e10-13-0.webp", "./q/q10-14.webp", "./e/e10-14-0.webp", "./q/q10-15.webp", "./e/e10-15-0.webp", "./q/q11-01.webp", "./e/e11-01-0.webp", "./q/q11-02.webp", "./e/e11-02-0.webp", "./q/q12-01.webp", "./e/e12-01-0.webp", "./q/q13-01.webp", "./e/e13-01-0.webp", "./q/q13-02.webp", "./e/e13-02-0.webp", "./e/e13-02-1.webp", "./q/q13-03.webp", "./e/e13-03-0.webp", "./q/q13-04.webp", "./e/e13-04-0.webp", "./q/q14-01.webp", "./e/e14-01-0.webp", "./q/q14-02.webp", "./e/e14-02-0.webp", "./q/q14-03.webp", "./e/e14-03-0.webp", "./q/q14-04.webp", "./e/e14-04-0.webp", "./q/q14-05.webp", "./e/e14-05-0.webp", "./q/q15-01.webp", "./e/e15-01-0.webp", "./q/q16-01.webp", "./e/e16-01-0.webp", "./q/q16-02.webp", "./e/e16-02-0.webp", "./q/q16-03.webp", "./e/e16-03-0.webp", "./q/q17-01.webp", "./e/e17-01-0.webp", "./q/q17-02.webp", "./e/e17-02-0.webp", "./q/q17-03.webp", "./e/e17-03-0.webp", "./q/q18-01.webp", "./e/e18-01-0.webp", "./q/q18-02.webp", "./e/e18-02-0.webp", "./q/q18-03.webp", "./e/e18-03-0.webp", "./q/q18-04.webp", "./e/e18-04-0.webp", "./q/q18-05.webp", "./e/e18-05-0.webp", "./q/q18-06.webp", "./e/e18-06-0.webp", "./q/q18-07.webp", "./e/e18-07-0.webp", "./q/q18-08.webp", "./e/e18-08-0.webp", "./q/q18-09.webp", "./e/e18-09-0.webp", "./q/q18-10.webp", "./e/e18-10-0.webp", "./q/q18-11.webp", "./e/e18-11-0.webp", "./q/q18-12.webp", "./e/e18-12-0.webp"];

self.addEventListener('install', e => {
  // cache:'reload' → 브라우저에 남은 옛 파일 말고 서버에서 새로 받아 저장
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('hg0102-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const timeout = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no('timeout'), ms))]);

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const mine = url.origin === location.origin;
  const font = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!mine && !font) return;

  // 앱 화면(index.html): 인터넷이 되면 항상 새로 받아 오고, 안 되면 저장본을 연다
  const page = mine && (req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html'));
  if (page) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const res = await timeout(fetch(req.url, { cache: 'no-cache' }), 4000);
        if (res && res.ok) { cache.put(req.url, res.clone()); return res; }
      } catch (_) {}
      return (await cache.match(req, { ignoreSearch: true })) ||
             (await cache.match('./index.html')) ||
             new Response('오프라인이에요. 인터넷이 될 때 한 번 열어 주세요.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    })());
    return;
  }

  // 아이콘·글꼴 등: 저장본을 먼저 쓰고 뒤에서 새로 받아 둔다
  e.respondWith(
    caches.open(CACHE).then(async cache => {
      const hit = await cache.match(req, { ignoreSearch: mine });
      const net = fetch(req).then(res => {
        if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
        return res;
      }).catch(() => null);
      if (hit) { e.waitUntil(net); return hit; }
      return (await net) || new Response('', { status: 504 });
    })
  );
});
