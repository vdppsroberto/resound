// Después de "vite build" arma dist/sw.js con la lista de todos los archivos del sitio,
// para que el navegador los guarde y la página abra sin internet.
import { readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const dist = "dist";
const archivos = [];
(function recorrer(carpeta) {
  for (const nombre of readdirSync(carpeta)) {
    const ruta = join(carpeta, nombre);
    if (statSync(ruta).isDirectory()) recorrer(ruta);
    else archivos.push("/" + relative(dist, ruta).split("\\").join("/"));
  }
})(dist);

// "/" en lugar de "/index.html", que el servidor redirige
const lista = ["/", ...archivos.filter((a) => a !== "/index.html" && a !== "/sw.js")];
const plantilla = `// Generado por scripts/generar-sw.mjs al compilar
const CACHE = "resound-${Date.now()}";
const ARCHIVOS = ${JSON.stringify(lista, null, 2)};
const FUENTES = "https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700&family=Inter:wght@300;400;500&display=swap";

// Al instalarse guarda todo el sitio y las fuentes
self.addEventListener("install", (evento) => {
  evento.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(ARCHIVOS);
    try {
      const respuesta = await fetch(FUENTES);
      if (respuesta.ok) {
        const css = await respuesta.clone().text();
        await cache.put(FUENTES, respuesta);
        const urls = [...css.matchAll(/url\\((https:[^)]+)\\)/g)].map((m) => m[1]);
        await Promise.all(urls.map((u) => fetch(u).then((r) => r.ok && cache.put(u, r)).catch(() => {})));
      }
    } catch {}
    await self.skipWaiting();
  })());
});

// Borra las versiones anteriores y toma el control de la página
self.addEventListener("activate", (evento) => {
  evento.waitUntil((async () => {
    for (const nombre of await caches.keys()) if (nombre !== CACHE) await caches.delete(nombre);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (evento) => {
  const peticion = evento.request;
  if (peticion.method !== "GET") return;
  const url = new URL(peticion.url);

  // Páginas: primero internet; sin conexión, la copia guardada
  if (peticion.mode === "navigate") {
    evento.respondWith(fetch(peticion).catch(() => caches.match("/")));
    return;
  }

  // Archivos del sitio y fuentes: primero la copia guardada
  const propio = url.origin === location.origin;
  if (propio || url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    evento.respondWith(
      caches.match(peticion, { ignoreSearch: propio }).then((guardada) => guardada || fetch(peticion).then((respuesta) => {
        if (respuesta.ok) {
          const copia = respuesta.clone();
          caches.open(CACHE).then((cache) => cache.put(peticion, copia));
        }
        return respuesta;
      }))
    );
  }
});
`;
writeFileSync(join(dist, "sw.js"), plantilla);
console.log(`sw.js listo con ${lista.length} archivos`);
