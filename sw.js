const C='najda-v4',F=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./privacy.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
// Ù…Ù„ÙØ§Øª Ø§Ù„Ù…ÙˆÙ‚Ø¹ ÙˆÙ…ÙƒØªØ¨Ø© Ø§Ù„Ø®Ø±ÙŠØ·Ø© Ø¨ØªØªØ­ÙØ¸ Ù„Ù„Ø§Ø³ØªØ®Ø¯Ø§Ù… Ù…Ù† ØºÙŠØ± Ù†Øª. Ø¨ÙŠØ§Ù†Ø§Øª Ø§Ù„Ø£Ù…Ø§ÙƒÙ† ÙˆØµÙˆØ± Ø§Ù„Ø®Ø±ÙŠØ·Ø© Ù„Ø£.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
if(u.origin!==location.origin&&u.hostname!=='unpkg.com')return;
e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
