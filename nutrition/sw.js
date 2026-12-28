importScripts('./projects.js');

const BASE_URLS = [
  './',
  './index.html',
  './projects.js',
  './manifest.json',
  './icon.svg'
];

// projects.js のリストから全プロジェクトのファイルパスを自動生成
const PROJECT_URLS = PROJECTS.flatMap((p) => [
  `./${p.id}/`,
  `./${p.id}/index.html`,
  ...(p.assets || []).map((file) => `./${p.id}/${file}`)
]);

const ALL_URLS = [...new Set([...BASE_URLS, ...PROJECT_URLS])];

async function precacheAll(cache) {
  // 1ファイルの欠損で全滅しないよう個別登録＋失敗ログ化
  await Promise.all(
    ALL_URLS.map(async (url) => {
      try {
        const res = await fetch(new Request(url, { cache: 'reload' }));
        if (res.ok) {
          await cache.put(url, res);
        } else {
          console.warn('[SW] skip precache (status):', url, res.status);
        }
      } catch (err) {
        console.warn('[SW] skip precache (error):', url, err);
      }
    })
  );
}

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => precacheAll(cache))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_VERSION)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // HTML / projects.js は Network First（オフライン時のみキャッシュへフォールバック）
  const isConfigOrDoc =
    event.request.mode === 'navigate' ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('/projects.js');

  if (isConfigOrDoc) {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(event.request, copy));
          }
          return res;
        })
        .catch(async () => {
          const cached = await caches.match(event.request, { ignoreSearch: true });
          return cached || caches.match('./index.html');
        })
    );
    return;
  }

  // 静的アセットは Cache First + バックグラウンド更新
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(event.request, copy));
          }
          return res;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});
