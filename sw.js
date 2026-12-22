const C='gibiteca-9eb98da5',F=["./","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","worker-bundle.js","libarchive.wasm","acervo.json","index-AFKJ4x4u.js","pdf-Dkmw_G0e.js","pdf.worker-LLHLBYZh.js","index-B6lwccaD.css","pdf.worker-DmOu9tcT.js","worker-bundle-Dx5mKZOL.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))));
