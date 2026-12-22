# links-el-richy

Página de enlaces personal de @El__Richy (HTML, CSS y JS estáticos, sin build ni dependencias). Abre `index.html` o sírvela con cualquier servidor estático.

- `index.html`: página, con CSP estricta y datos estructurados.
- `css/`, `js/`, `fonts/`, `img/`: recursos propios, sin CDN.
- `site.webmanifest`: manifiesto.

Solo vive en el bare del Servidor (`origin`). GitHub lo usa Sebas desde la Workstation.

## Estado

**Ya no se publica** (decisión de Sebas, 21 dic 2026): no hay nada que desplegar ni URL que mantener. Las URLs de `canonical`, Open Graph y JSON-LD de `index.html` apuntan a `https://el-richy.github.io/links-elrichy/`, que da 404, y se dejan así.

Si algún día se vuelve a publicar, sería en GitHub Pages con el nombre del repo, `https://el-richy.github.io/links-el-richy/`; entonces hay que cambiar esas URLs (6 apariciones en `index.html`) al nombre correcto.

## Pendiente

Nada. Sin pruebas: es una página estática, se comprueba a mano.
