# 📺 Teletexto Geek

**El teletexto ha vuelto. / Teletext is back.**

Un proyecto de **resurrección** para **Kiroween 2026** (categoría
*Resurrection*): el servicio de teletexto televisivo — muerto con la TV
analógica — regresa como una aplicación web que muestra las **noticias en
vivo** de [Tecnología Geek](https://tecnologiageek.com) y
[EnMinutos](https://enminutos.net) en su formato original: rejilla de 40
columnas, paleta clásica de ocho colores, números de página, enlaces
Fastext y mando a distancia.

*A **resurrection** project for **Kiroween 2026**: broadcast teletext —
dead with analogue TV — returns as a web app showing **live headlines**
from Tecnología Geek and EnMinutos in its original format: 40-column
grid, classic eight-colour palette, page numbers, Fastext links and a
remote control.*

## Páginas / Pages

| Página | Contenido / Content |
|---|---|
| **P100** | Portada e índice / Front page & index |
| **P101** | Tecnología — feed en vivo de Tecnología Geek / Technology, live TG feed |
| **P102** | Noticias — feed en vivo de EnMinutos / News, live EnMinutos feed |
| **P103** | Lector de artículos / Article reader |
| **P104** | Deportes — feed de EnMinutos / Sports, live EnMinutos feed |
| **P105** | Acerca de / About |
| **P888** | 🥚 La página de los subtítulos… / The subtitles page… |

Marca el número con el mando en pantalla o con tu teclado; las flechas
cambian de página y los botones de colores son los enlaces Fastext.

*Dial page numbers with the on-screen remote or your keyboard; arrow
keys change page and the coloured buttons are the Fastext links.*

## Cómo ejecutarlo / How to run it

Sin build y sin dependencias. Solo sirve los archivos con cualquier
servidor estático:

```bash
# Python
python3 -m http.server 8000
# o Node
npx serve .
```

y abre `http://localhost:8000`. / *No build, no dependencies — serve the
files with any static server and open the page.*

Las secciones intentan cargar el RSS directamente; si el navegador lo
bloquea por CORS usan un relevo público, y si no hay red muestran datos
de demostración **claramente etiquetados** como tales.

*Sections fetch RSS directly, fall back to a public relay on CORS
blocks, and finally to clearly labelled demonstration data when
offline.*

## Interfaz bilingüe / Bilingual interface

Español por defecto, con selector ES/EN visible en el mando; la elección
se guarda en el dispositivo. *Spanish by default, with a visible ES/EN
selector on the remote; the choice is remembered on the device.*

## Cómo se usó Kiro / How Kiro was used

El proyecto se construyó con **desarrollo guiado por especificaciones
(spec-driven development)** en Kiro:

- 📋 **Specs** — `.kiro/specs/teletexto-geek/` con `requirements.md`
  (criterios de aceptación en notación EARS), `design.md` y `tasks.md`.
- 🧭 **Steering** — `.kiro/steering/` fija el producto, la pila
  tecnológica, la estructura y las reglas de la interfaz teletexto
  (rejilla de 40 columnas, paleta clásica) que Kiro aplica en cada
  cambio.
- 🪝 **Hooks** — `.kiro/hooks/teletext-checks.json` valida la sintaxis
  de JavaScript al guardar y recuerda las reglas de la rejilla al tocar
  la UI.

La carpeta `/.kiro` está en la raíz del repo y **no** está en
`.gitignore`, como exigen las reglas de Kiroween.

*Built with Kiro spec-driven development: EARS requirements, design and
task plan under `.kiro/specs/`, steering docs under `.kiro/steering/`,
and save-time hooks under `.kiro/hooks/`. The `/.kiro` folder sits at
the repo root and is intentionally not git-ignored, per Kiroween
rules.*

## Estructura / Structure

```
├── index.html   # pantalla + mando / screen + remote
├── styles.css   # el look teletexto / teletext look
├── app.js       # router, render, feeds, i18n
├── data.js      # feeds y datos de demostración / feeds + demo data
└── .kiro/       # specs, steering y hooks de Kiro
```

## Licencia / License

MIT — ver / see [LICENSE](LICENSE).
