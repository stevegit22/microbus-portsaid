/* Microbus Port Said — offline cache.
   The app is a single self-contained index.html (map, routes, fares and
   246 places embedded), so caching the page is enough to work offline.
   The visual theme (theme.css) is linked into HTML navigations here so
   the page picks it up without editing the embedded app file. */
const CACHE = "microbus-portsaid-v2";
const ASSETS = ["./", "index.html", "logo.svg", "theme.css"];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function cleanHeaders(headers) {
  const h = new Headers(headers);
  h.delete("content-length");
  h.delete("content-encoding");
  return h;
}

async function withTheme(res) {
  const type = res.headers.get("content-type") || "";
  if (!type.includes("text/html")) return res;
  const html = await res.text();
  const body = html.includes("theme.css")
    ? html
    : html.replace(/<\/head>/i, '<link rel="stylesheet" href="theme.css">\n</head>');
  return new Response(body, {
    status: res.status,
    statusText: res.statusText,
    headers: cleanHeaders(res.headers),
  });
}

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const nav = e.request.mode === "navigate";
  const network = nav ? fetch(e.request).then(withTheme) : fetch(e.request);
  e.respondWith(
    network
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() =>
        caches.match(e.request)
          .then((r) => r || caches.match("index.html"))
          .then((r) => {
            if (!r) return Response.error();
            return nav ? withTheme(r) : r;
          })
      )
  );
});
