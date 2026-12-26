// Giữ phần khung để mở được khi mạng yếu. Bộ nhận giọng nói do trang tự lưu.
const C = 'sohop-1', F = ['./', 'platform.js', 'docx.js', 'manifest.webmanifest', 'icon-192.png'];
self.oninstall = e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting()));
self.onactivate = e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('sohop-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim()));
self.onfetch = e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/asr/')) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, k))); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || Response.error())));
};
