# links-el-richy

Página de enlaces personal de @El__Richy (HTML, CSS y JS estáticos, sin build ni dependencias). Abre `index.html` o sírvela con cualquier servidor estático.

- `index.html`: página, con CSP estricta y datos estructurados.
- `css/`, `js/`, `fonts/`, `img/`: recursos propios, sin CDN.
- `site.webmanifest`: manifiesto.

Solo vive en el bare del Servidor (`origin`). GitHub lo usa Sebas desde la Workstation.

## Estado

Publicada en <https://links.richy-dev.workers.dev/> con Cloudflare Workers (archivos estáticos) desde el 26 dic 2026.

Se publica a mano, desde la Workstation: `npx wrangler deploy`. Subir cambios a GitHub no la actualiza. `.assetsignore` es la lista cerrada de lo que se publica: si agregas una carpeta que la página usa, agrégala ahí.

Si cambia la dirección, hay que actualizar las 6 apariciones en `index.html`.

## Pendiente

Nada. Sin pruebas: es una página estática, se comprueba a mano.
