# links-el-richy

Página de enlaces personal de @El__Richy (HTML, CSS y JS estáticos, sin build ni dependencias). Abre `index.html` o sírvela con cualquier servidor estático.

- `index.html`: página, con CSP estricta y datos estructurados.
- `css/`, `js/`, `fonts/`, `img/`: recursos propios, sin CDN.
- `site.webmanifest`: manifiesto.

Solo vive en el bare del Servidor (`origin`). GitHub lo usa Sebas desde la Workstation.

## Pendiente

- **URL pública sin confirmar.** `canonical`, `og:url`, `og:image`, `twitter:image` y el JSON-LD de `index.html` apuntan a `https://el-richy.github.io/links-elrichy/`, que hoy responde 404 (también `/links-el-richy/`, comprobado el 21 dic). Sebas debe decir dónde se publica la página (o si no se publica) y entonces se cambian esas 6 URLs.
- Sin pruebas: es una página estática; se comprueba a mano.
