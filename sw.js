// StudyFlow offline support: keeps the app working without internet.
const CACHE = 'studyflow-v191';
// CORE must all download for the update to install. The rest is saved if it can be and otherwise on first use, so one slow
// picture on a weak connection can't hold back an update. Versioned files that haven't changed (math.js) are copied over, not downloaded again.
const CORE = ['index.html', 'app.js?v=' + CACHE.slice(10), 'manifest.webmanifest'];
const EXTRA = ['solve-engine.js?v=' + CACHE.slice(10), 'solve-notes.json?v=' + CACHE.slice(10), 'vendor/math.js?v=15.3.0', 'shs-syllabus.json', 'shs-quiz.json', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE).then(() => Promise.all(EXTRA.map(u =>
    (u.includes('?v=') ? caches.match(u) : Promise.resolve()).then(hit => hit ? c.put(u, hit) : c.add(u)).catch(() => {})
  )))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== 'studyflow-bible').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // App pages: the network first (so updates arrive), but never wait more than 3.5 s: on a weak connection the saved
  // copy opens at once and the fresh one is saved in the background for next time.
  if (req.mode === 'navigate') {
    // cache: 'no-cache' asks the site whether the page changed (GitHub keeps pages up to 10 minutes otherwise), so an update shows on the next launch.
    const net = fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put('index.html', c)); } return r; });
    e.waitUntil(net.catch(() => {}));
    e.respondWith(Promise.race([net, new Promise(ok => setTimeout(ok, 3500))])
      .then(r => r || caches.match('index.html').then(hit => hit || net))
      .catch(() => caches.match('index.html')));
    return;
  }
  // Lesson catalog and the SHS syllabus: saved copy at once, refreshed in the background (stale-while-revalidate), so GES updates arrive by themselves.
  if (url.origin === location.origin && (url.pathname.includes('/lessons/') || url.pathname.endsWith('shs-syllabus.json'))) {
    e.respondWith(caches.open(CACHE).then(c => c.match(req).then(hit => {
      const net = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    })));
    return;
  }
  // The setup video streams straight from the network (iPhone needs range requests for video, and it's too big to keep offline).
  if (url.origin === location.origin && url.pathname.includes('/media/')) return;
  // Everything else from our site, Google Fonts and the Firebase SDK: saved copy first, then network (and save it).
  // Unreadable ("opaque") answers are kept only for the fonts, so the app keeps its look offline.
  if (url.origin === location.origin || url.host === 'fonts.gstatic.com' || url.host === 'fonts.googleapis.com' || url.host === 'www.gstatic.com') {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
      if (r.ok || (r.type === 'opaque' && url.host.startsWith('fonts.'))) { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); }
      return r;
    })));
  }
});
