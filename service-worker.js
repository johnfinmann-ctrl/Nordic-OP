/* ==========================================================================
   NORDIC OPERATIONS — service-worker.js  (V5.0)
   - Scope = mappen, filen ligger i (GitHub Pages-undermappe, fx /Nordic-OP/).
   - Rører KUN egne caches (prefix "nordic-ops-") — aldrig andre projekter
     på samme github.io-domæne.
   - Sider og data (HTML/JSON): netværk først, cache kun som offline-reserve,
     så PC og iPhone ikke fastholdes i en gammel version.
   - Statiske filer (css/js/billeder): cache først + opdatering i baggrunden.
   - CACHE_VERSION øges ved hver leverance; gamle egne caches slettes.
   ========================================================================== */

const CACHE_PREFIX = 'nordic-ops-';
const CACHE_VERSION = CACHE_PREFIX + 'v7-4-visual-identity';

const SHELL_FILES = [
  'js/sales-signature.js', 'js/competences.js', 'js/logistics-demo.js', 'css/competences.css', 'css/sales-signature.css', 'js/image-typography.js', 'css/image-typography.css', 'css/home-v6.css', 'js/solution-circle.js', 'css/solution-circle.css',
  './',
  './index.html',
  './css/core.css',
  './css/responsive.css',
  './css/design-library.css',
  './css/nordic-ai.css',
  './css/portfolio.css',
  './css/premium-focus.css',
  './js/premium-focus.js',
  './js/portfolio.js',
  './js/nordic-hero.js',
  './js/signatures.js',
  './css/signatures.css',
  './css/nordic-hero.css',
  './assets/img/hero/erhverv-logistik.webp',
  './assets/img/hero/golfklub.webp',
  './assets/img/hero/forening.webp',
  './data/portfolio.json',
  './assets/img/showcase/kystforeningen-pc.webp',
  './assets/img/showcase/kystforeningen-ipad.webp',
  './assets/img/showcase/kystforeningen-mobil.webp',
  './pages/projekter.html',
  './pages/golf.html', './pages/foreninger.html', './pages/virksomheder.html', './pages/logistik.html',
  './js/audience.js', './css/audience.css',
  './pages/losninger.html',
  './pages/dit-ejerskab.html',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/favicon.svg',
  './pages/projekt.html',
  './api/supabase.config.js',
  './api/data-source.js',
  './js/app.js',
  './js/design-library.js',
  './components/nordic-ai.js',
  './js/nav.js',
  './js/footer.js',
  './js/products.js',
  './data/config.json',
  './data/products.json',
  './data/cases.json',
  './data/news.json',
  './data/documents.json',
  './data/nordic-ai.json',
  './manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => Promise.all(SHELL_FILES.map((f) => cache.add(f).catch(() => {}))))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.indexOf(CACHE_PREFIX) === 0 && k !== CACHE_VERSION).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.indexOf('/admin/') !== -1) return;
  // Kun filer inden for dette projekts scope
  if (url.pathname.indexOf(new URL(self.registration.scope).pathname) !== 0) return;

  const isPage = req.mode === 'navigate' || /\.(html|json)$/.test(url.pathname) || url.pathname.slice(-1) === '/';
  if (isPage) {
    event.respondWith(
      fetch(req, { cache: 'no-cache' }).then((res) => {
        if (res && res.ok) { const copy = res.clone(); caches.open(CACHE_VERSION).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() => caches.match(req).then((m) => m || caches.match('./index.html')))
    );
    return;
  }
  event.respondWith(
    caches.match(req).then((cached) => {
      const net = fetch(req).then((res) => {
        if (res && res.ok) { const copy = res.clone(); caches.open(CACHE_VERSION).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() => cached);
      return cached || net;
    })
  );
});
