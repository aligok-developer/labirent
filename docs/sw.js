// Labirent service worker (L15 hız). tools/build.py sürümü yazar; sürüm değişince tarayıcı bu dosyayı yeni sayar.
// Yalnız sayfanın kendisi (tek HTML) önbelleğe alınır: açılışta önbellekten anında verilir, arka planda ağdan yenilenir.
// Yeni sürüm yayınlanınca bu dosya da değişir: yeni önbellek kurulur, eskisi silinir, sonraki açılış yeni sürümle olur.
const SURUM = "0dd9bbe76aae";
const ONBELLEK = "labirent-" + SURUM;
const SAYFA = "./";

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(ONBELLEK).then((c) => c.add(new Request(SAYFA, { cache: "reload" }))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith("labirent-") && k !== ONBELLEK).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || r.mode !== "navigate") return;
  if (new URL(r.url).origin !== self.location.origin) return;
  e.respondWith(
    caches.open(ONBELLEK).then(async (c) => {
      const eski = await c.match(SAYFA);
      const ag = fetch(SAYFA, { cache: "no-cache" }).then((res) => {
        if (res.ok) c.put(SAYFA, res.clone());
        return res;
      });
      if (eski) {
        e.waitUntil(ag.catch(() => {}));
        return eski;
      }
      return ag.catch(() => Response.error());
    })
  );
});
