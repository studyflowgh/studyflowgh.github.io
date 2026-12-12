// StudyFlow offline support: keeps the app working without internet.
const CACHE = 'studyflow-v133';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'shs-quiz.json', 'shs-syllabus.json'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // App pages: network first (so updates arrive), fall back to the saved copy offline.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put('index.html', c)); return r; })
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
  // Everything else from our site or Google Fonts: saved copy first, then network (and save it).
  if (url.origin === location.origin || url.host.endsWith('gstatic.com') || url.host === 'fonts.googleapis.com') {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
      if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); }
      return r;
    })));
  }
});
