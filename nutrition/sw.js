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

const ALL_URLS = [...BASE_URLS, ...PROJECT_URLS];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(ALL_URLS))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_VERSION).map((key) => caches.delete(key))
      )
    )
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
