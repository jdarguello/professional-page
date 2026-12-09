# Contrato de diseño · InnerSource Summit 2026 · `presentation.html`

Lo leen todos los agentes antes de tocar una lámina o una figura. Es la única fuente de reglas visuales y de movimiento. **`deck/roadmap.md` (una ficha por lámina) decide el contenido; `slides.md` es el guion y el contrato con el público; `abstract.md` es el CFP aceptado; este documento decide la forma.** `template.html` es la plantilla del comité traducida a 16:9 (`template.html#N` = su N-ésima lámina de muestra: markup de referencia de cada layout; `ficha.mjs` la resuelve). No existe un deck anterior: todo se construye nuevo.

## 0. Qué es este deck
- **Charla de ≈ 26 min, online** (InnerSource Summit 2026, jueves 12 nov 2026, InnerSource Commons): *GitOps in InnerSource: A Roadmap for Enterprise Infrastructure Governance*. Dos ponentes: **Oscar Lobaton** y **Juan David Arguello Plata**. El público ve una **emisión de vídeo comprimida en su pantalla** (no un proyector): contraste alto, tipografía grande, nada que importe por debajo de 17 px; mínimo absoluto 12.5 px.
- **Público InnerSource, no Kubernetes** (`slides.md` cabecera): program leads, Trusted Committers, managers. Conocen *Trusted Committer*, *contribution*, *InnerSource Portal*; **no** se asume Helm, Kustomize, GitOps, Crossplane ni MCP: cada herramienta recibe una lámina en lenguaje llano antes de usarse en un argumento. El arco va de lo básico a lo profundo.
- **23 láminas, mismo orden, mismas palabras y mismas notas de honestidad que `slides.md`** (01 title · 02 who-we-are · 03 innersource-registry ★ · 04 the-pace · 05 iac-layers · 06 helm · 07 registry-for-infra · 08 gitops-101 · 09 platform-concept · 10 two-repos ★ · 11 innersource-repo · 12 internal-repo · 13 contribution-flow · 14 codeowners · 15 guardrails · 16 four-mechanisms · 17 agentic-platform · 18 agentic-marketplace · 19 heart-of-holding ★ · 20 roadmap · 21 pitfalls · 22 takeaways · 23 closing). Ninguna lámina nueva; ningún contenido nuevo. Idioma: **inglés**; nombres de proyectos exactos.
- **Objetivo:** un deck que *enseña desde cero* con una gramática visual única (§7.1, «el registro»), tres figuras héroe (03, 10, 19) y movimiento que explica relaciones (publicar, consumir, contribuir), nunca decora.

## 1. Lienzo y zona segura
- Escenario **1280 × 720 px**, escalado al viewport. Fuentes de la plantilla: **Nunito Sans** (`var(--font-body)`: títulos y texto) y **Nunito** (`var(--font-display)`: números grandes, nombres, «Thank you»); monoespaciada `var(--font-mono)`. Alias `--font` / `--mono`. Sin fuentes nuevas.
- **Lienzos de la plantilla** (clase en la `section`): `content light` y `content dark` (láminas de contenido: lockup pequeño arriba a la izquierda, h2 con barra amarilla, `.body` en x 48–1232 · y 186–650, pie *GitOps in InnerSource · NN / 23*); `teal` (degradado de la tarjeta: layouts `title-slide` y `quote`); `deep` (teal plano: layout `section`); `night` (lienzo del banner: layouts `cover` y `closing`). **El shell inyecta el lockup** (grande en los lienzos de página completa, `.sm` en `content` y `section`) **y el pie con el número de página** (en `content` y `section`); el fragmento no los escribe (`data-no-lockup` / `data-no-footer` para excluirlos).
- **Límites que mide `render.mjs` (`?check=1`):** en `content`, nada por encima de y = 86 ni por debajo de **y = 654**, a la izquierda de x = 44 ni a la derecha de x = 1236 (lockup y pie excluidos); el **h2 debe terminar por encima de y = 186** (su barra incluida) y antes de x = 1232: **títulos de una línea** (≤ ~48 caracteres a 40 px; `h2.long` a 32 px admite ≤ 62). En los lienzos de página completa, dentro de 0–1280 × 0–720 (la banda del `title-slide` y el pie de `section` cuentan). Texto mínimo **12.5 px efectivos** (en SVG, tras el escalado del viewBox): la auditoría lo lista como `SMALL` y el estado falla.

## 2. Tokens (viven en `shell.html`; **no se añaden colores**)
| Token | Valor | Uso |
|---|---|---|
| `--teal-900` · `--teal-800` · `--teal-700` · `--teal-600` | #094949 · #0B3B3A · #216160 · #317775 | banda / lienzo `deep` / tinta sobre claro; degradado de la tarjeta |
| `--teal-400` · `--teal-200` · `--teal-100` · `--teal-050` | #74A5A2 · #97BDBB · #BAD8D5 · #EDF6F5 | medios y claros del degradado; texto secundario sobre oscuro; superficies sobre claro |
| `--yellow` | #FFC561 | **lo único que hay que recordar**: la píldora, la barra del h2, los números de insignia sobre oscuro, el elemento héroe de una figura (`.box.y`, `.hex.y`), las palabras clave de la cita |
| `--red` (= `--bad`) | #D32F2F | el nombre del ponente (tarjeta) y, en contenido, **lo que rompe**: drift, pitfalls, forks |
| `--isc-teal` | #0AA8A7 | acento del sitio: enlaces y acento sobre claro (`--accent` en `light`) |
| `--night` · `--glow-warm` · `--glow-green` | #0C1210 · #A43C1F · #4E7018 | sólo el lienzo `night` (los pinta el shell) |
| `--white` | #FFFFFF | |
| `--p1-cream` · `--p1-sky` · `--p1-lilac` · `--p1-mint` · `--p1-rose` | #F2E6CF · #9CC7E6 · #BFA7DB · #A9D9BC · #ECB9C4 | **paleta de ilustración** (excepción del 4 Nov 2026, lámina 12): fachadas, puertas, árboles, cristal y el mural dibujado de los edificios; desde el 4 Nov 2026 (lámina 14, «oval office») también las personas en planta (cabeza, hombros, respaldo), el tablero de la mesa y los puntos de empresa de un cuadro, una pastel por empresa (A `--p1-sky` · B `--p1-rose` · C `--p1-lilac`; evitar `--p1-mint` junto a píldoras `on`, se lee como «verde = encendido»); nunca para texto, píldoras, cajas ni el papel del amarillo |
| `--p1-sky-deep` · `--p1-rose-deep` · `--p1-lilac-deep` | #419BD4 · #C9729A · #9464EE | **serie de empresa sobre superficie oscura** (excepción del 5 Nov 2026, lámina 15 / 08f r2, con el OK del usuario): los tres tonos de empresa de la lámina 14 (A · B · C) en un paso más profundo, porque los pasteles no se separan sobre `--night` (validador de paleta: fallan luminosidad, croma, CVD y visión normal; estos tres pasan todos los pares, CVD ΔE 8.6, visión normal 17.0, y B queda a ΔE 15.3 del rojo de estado). Sólo para marcas de datos de un dashboard (bloques, chips de equipo, etiquetas de empresa), siempre con la letra de la empresa encima en tinta `--night`; el equipo de la holding va neutro con contorno; nunca para texto, estados ni el papel del amarillo |
| `--ok` | #2E8B57 | permitido · merged · contribuido (sólo resultados) |
| `--mark` | rgba(255,197,97,.45) | resaltador sobre una línea de código (`.hl`) |
| **Variables de tema** (las fija el lienzo): `--ink` · `--body-c` · `--muted` · `--surface` · `--surface-2` · `--accent` · `--num` · `--line` | claro: #0B3B3A · #23403F · #5C7B79 · #EDF6F5 · #DCE8E7 · #0AA8A7 · #D32F2F · teal .18 / oscuro: blanco · #E8F3F2 · #BAD8D5 · blanco .09 · blanco .16 · amarillo · amarillo · blanco .28 | **úsalas en los fragmentos y figuras** para que una misma pieza funcione sobre `light` y `dark` |

Regla de color: **teal** es la voz del deck; **amarillo** señala la idea (una por lámina, además de la barra del h2); **rojo** sólo para «lo que rompe» y el nombre; **verde** sólo para «permitido / merged». Nunca más de un acento por lámina además de verde/rojo. **Excepción de ilustración** (4 Nov 2026, lámina 12): los edificios de una escena pueden pintarse con la paleta `--p1-*` (la teal sola «parecía una cárcel» al usuario); el halo amarillo sigue siendo lo más brillante y lo único amarillo de la lámina. Un **mural fotográfico** que entregue el usuario va como `<img class="lg mural">` sobre el SVG, recortado a la pared pintada, cubriendo la fachada entera, con las ventanas, la puerta y la placa recortadas a través de la imagen (`clip-path: path(evenodd, …)` en px del `img`) para que el edificio se vea a través; los colores de la foto no cuentan como tokens, y la nota `.warn` de la lámina recuerda confirmar su origen y derechos. En los fragmentos **está prohibido cualquier hex, `rgb()` o `hsl()`**: sólo `var(--token)` (también en atributos SVG: `fill="var(--teal-900)"` funciona). Lo valida `assemble.mjs`. Los `marker` de flecha del shell (`#ar-teal`, `#ar-muted`, `#ar-light`, `#ar-yellow`, `#ar-white`, `#ar-ok`, `#ar-bad`) son la única excepción, y viven en el shell.

## 3. Escala tipográfica (la de `template.html`)
| Elemento | Tamaño | Notas |
|---|---|---|
| `h2` (content) | 40 / 1.15, 800 + barra amarilla 64×6 | **kicker + afirmación**: `<h2><span class="k">Part 3 · GitOps</span>Merged means deployed</h2>`; `.k` 13 px mayúsculas espaciadas; `h2.long` 32 px; `em` = acento |
| `.sub` | 20, `--muted` | subtítulo opcional bajo la barra, una línea |
| `.body` · `.bullets li` | 22 / 1.4 | `.bullets.tight` 19; 3–5 bullets, no más |
| `.card h3` · `.card p` | 21 · 18 | |
| `.callout` | 20 / 1.4, borde amarillo | **una por lámina**, la frase que se recuerda |
| `.step h3` · `.step p` · `.step .badge` | 21 · 17 · 24 (hexágono 54×60) | `.steps.strip`: `h3` 15, badge 34×38, sin `p` |
| `.code` | 17 / 1.55 mono | ≤ 12 líneas; `.c` comentario, `.k` dueño/clave (amarillo), `.s` valor, `.hl` resaltado |
| `.compare .col li` | 19 | píldora `.pill` (amarilla) / `.pill.ghost` (antes) |
| `.stat .n` · `.stat .l` | 64 display · 15 mayúsculas | |
| `.tag` · `.pill` | 15 · 20 (15 en tarjeta) | `.tag.hot` amarillo |
| `title-slide` | h1 50 (`.duo` 42) · `.name` 38 (`.duo` 32) · `.role` 21 (`.duo` 17) · `.sub` 21 (`.duo` a top 298) · fotos `.duo` circulares | |
| `section` | `.num` 170 · h2 54 · `.sub` 24 | (en reserva; no hay separadores en este deck) |
| `quote` | `.mark` 180 · `.q` 48 (`em` amarillo) · `.who` 22 | |
| `closing` | `.thanks` 84 · `.talk` 22 · `.contact .n` 26 · `.qr-cap` 17 | |
| `svg.dia .ttl` / `.txt` / `.lab` / `.edge-lab` / `.big` | 17 / 13.5 / 12.5 / **17** / 25 | en unidades del viewBox, con W igual al ancho real en px. **Lo que carga el significado va en `.ttl` (17–20) o `.edge-lab` (17); `.txt` y `.lab` sólo para detalle secundario** (decisión del manager tras la ola 1: a 900 px de ancho en vídeo, 13.5 px quedan en ≈ 9.5) |
| `.tagline` | 22 / 1.3, 700 (`b`/`i` en tinta 800, no en acento: un solo acento por lámina) | la frase-tesis bajo una figura (una línea; añadida al shell en la ola 1) |

Mínimo proyectable 12.5 px; lo que importa, ≥ 17 px (es una emisión de vídeo).

## 4. Anatomía del fragmento
```html
<!-- ══════════════ 10 · TWO REPOS ══════════════ -->
<section class="slide content light p10" data-title="Two repos" data-time="2:00">
  <style>
    /* todas las reglas con el prefijo .p10 (y @keyframes p10-…); sólo tokens var(--…) */
    .p10 .fig { … }
  </style>
  <h2><span class="k">Part 3 · GitOps: from artifacts to a whole platform</span>One generic platform, one overlay per company</h2>
  <div class="body">
    … componentes de §5 y figuras de §6; lo que entra en el paso n lleva data-step="n" y, si procede, data-effect …
  </div>
  <aside class="notes">
    <p><span class="t">2:00 · Two repos. · Oscar</span></p>
    <p>Spoken words, verbatim from slides.md §10 … <em>(→ reveals the contribution arrow)</em></p>
    <p class="warn">⚠ Honesty / verify notes from slides.md §10.</p>
  </aside>
</section>
```
- La sección lleva **la clase `pNN`** igual al prefijo del archivo (`10-two-repos.html` → `p10`), `data-title` (corto; alimenta contador y notas) y `data-time` (el tiempo de `slides.md`, `m:ss`). Lienzo según la ficha: `slide content light pNN` · `slide content dark pNN` · `slide teal title-slide p01` (`.duo` con dos ponentes) · `slide teal quote p22` · `slide night closing p23` (`.duo`).
- **Un `<style>` como máximo**, dentro de la sección, y **cada selector empieza por `.pNN`** (`@keyframes` se llaman `pNN-nombre`). Prohibido: `<script>`, `<link>`, manejadores `on*=`, `src`/`url()` externos, fuentes nuevas, hex / rgb / hsl, `<image>` y `<foreignObject>` en SVG. Las imágenes van como `<img>` desde `assets/`; una que puede faltar lleva `data-optional` (el shell la retira si no carga; el contenedor del fragmento muestra entonces su marcador punteado).
- El comentario de cabecera `<!-- ══ NN · TÍTULO ══ -->` es obligatorio. El lockup y el pie **no se escriben** (los inyecta el shell).
- **`aside.notes`**: primer párrafo `<span class="t">TIEMPO · Título. · Voz</span>` (la voz es la de la ficha: Oscar / Juan David); después las palabras habladas **literales de `slides.md`** con las pistas de paso en `<em>(→ …)</em>`; último párrafo `class="warn"` con las notas de honestidad del §. El presentador las lee con N: son el guion.

## 5. Vocabulario de componentes (shell = `template.html`)
| Necesidad | Componente | Límites |
|---|---|---|
| título | `h2 > .k` (kicker de parte) + texto; `em` acento; `h2.long` | una línea; el kicker nombra la parte (*Part 1 · The basics*) y el texto afirma |
| subtítulo | `.sub` | una línea bajo la barra |
| lista | `ul.bullets > li` (`b` para las palabras de arranque), `.bullets.tight` | 3–5 bullets |
| rejillas | `.cols2` · `.cols3` | |
| tarjeta | `.card > .pill? + h3 + p` | definición, ejemplo, el «so what» junto a una lista; ponente en 02 |
| la frase que se recuerda | `.callout` (`b`) | **una por lámina** |
| la frase-tesis bajo una figura | `p.tagline` (`b`/`i` en tinta negrita, no en acento) | una línea, 22 px; es lo que el público lee cuando el ponente calla |
| camino / etapas | `.steps > .step > .badge + h3 + p` (4 por defecto; `.n3` `.n5` `.n6`); `.steps.strip` (franja de progreso; `.step.dim` / `.step.lit`) | la franja de los cuatro mecanismos va en 13, 14, 15 (atenuada, con el mecanismo de la lámina encendido) y entera en 16; con `.body.stack` (flex en columna) la franja queda al pie (`margin-top: auto`); copiar el bloque `.strip` de 13 tal cual y mover `lit`/`dim` |
| código | `pre.code` (`.c` `.k` `.s` `.hl`) junto a una columna de bullets (`.cols2` 1.15fr/1fr) | ≤ 12 líneas; recorta con «…», no reduzcas la fuente. **Resaltador por estado:** `<span class="hl" data-lit-at="k" data-dim-at="k+1">` enciende la línea en el paso k (y la apaga en k+1); `data-effect="mark"` no sirve aquí porque ocultaría la línea hasta su paso (decisión tras 12) |
| antes / después | `.compare > .col > .pill.ghost|.pill + ul.bullets` | 4 bullets por columna |
| cifras | `.stat > .n + .l` en `.cols3` | sólo si la cifra cambia lo que el público hace |
| chips | `.tags > .tag(.hot)` | |
| flecha HTML | `.arr(.d) > span?` (barra con punta; `data-effect="sweep"` la revela) | horizontal; entre tiles o repos (15, 18) |
| cita | lienzo `teal quote`: `.mark` + `.q` (`em`) + `.who` | 22 |
| portada | lienzo `teal title-slide.duo`: `.pill` · `h1` · `.sub` · `.name` / `.name.b` · `.role` / `.role.b` · `img.photo` / `img.photo.b` · `.band > div > .l1 + .l2` + `.tag` · `.dateblock` | 01 |
| cierre | lienzo `night closing.duo`: `.thanks` · `.talk` · `.contact` / `.contact.b` (`.n .r .links`) · `.qr > img` · `.qr-cap` · `.theme` | 23 |
| figura | `svg.dia` (§6) | |
| énfasis de texto | `b` (tinta), `em` en h2/cita (acento), `.hl` en código | |

Lo que no exista se resuelve con `<style>` propio bajo `.pNN` (medidas, layout, variantes) **usando sólo tokens y variables de tema**; si dos láminas necesitan lo mismo, el builder lo propone en el informe y el manager decide si entra en el shell. Nadie más toca `shell.html`.

## 6. Figuras SVG (contrato con el artist)
- Raíz: `<svg class="dia" viewBox="0 0 W H" role="img" aria-label="…">`. **W = ancho real del contenedor en px** (1184 a todo el ancho del `.body`; ≈ 574 en una columna de `.cols2`; ≈ 700 si la columna es 1.15fr). Así 1 unidad = 1 px y los tamaños de §3 se cumplen. `render.mjs --figure` renderiza al ancho del viewBox (`--width N` si el contenedor mide otra cosa; `--dark` sobre el lienzo `content dark`).
- Clases (viven en el shell): cajas `.box` (+ `.w` blanca · `.k` teal sólido, texto blanco (sobre `dark`, teal-600 con borde claro) · `.y` amarilla, texto tinta · `.t` isc-teal · `.ok` · `.bad` · `.dash` discontinua), **hexágonos `.hex`** (`polygon`/`path` con la forma del logo: un artefacto; grande, el registro; `.y` amarillo = el héroe · `.t` · `.w`), conectores `.ln` (+ `.g` tenue · `.d` discontinua · `.y` · `.ok` · `.bad` · `.w` · `.wire` grueso), textos `.ttl(.w/.k/.y/.d)`, `.txt(.w/.k/.i/.d)`, `.lab(.w/.y/.g/.d)`, `.edge-lab`, `.big`, `.mono`. **Tamaños grandes para lo que carga el significado: `.ttl.lg` 20 · `.txt.lg` 17 · `.lab.lg` 15** (en vez de `style="font-size"` inline). **Sobre `.box.y` / `.hex.y` el texto lleva siempre `.d`** (tinta oscura fija: sobre `dark`, `--ink` es blanco y se perdería sobre el amarillo). Flechas: `marker-end="url(#ar-teal)"` (claro) · `#ar-light` (oscuro) · `#ar-muted` · `#ar-yellow` · `#ar-white` · `#ar-ok` · `#ar-bad`. Sobre `dark`, las clases ya cambian de color solas (variables de tema): no dupliques la figura.
- Sólo `<g> <rect> <polygon> <path> <line> <circle> <text> <tspan> <use>`. Sin `<style>`, `<image>`, `<foreignObject>`, fuentes ni colores nuevos; ids con prefijo del slug (`f10-…`); sin prólogo XML.
- **Piezas:** cada unidad de lectura en `<g class="piece" id="fNN-…">` **en orden narrativo** (el orden en que se habla); los conectores como `<path class="ln">` fuera de las piezas, también en orden. Para el efecto `flow`: `data-to="id"` en un conector enfatiza su destino; `data-nodot` omite el punto; `data-stop="0.6"` detiene el punto al 60 % con un pulso rojo. Un `<g data-step="n" data-effect="flow|dia|draw|stagger">` dentro de la figura agrupa lo que entra en el paso n.
- Legibilidad: `.lab` ≤ 3 palabras; `.ttl` ≤ 4; `.txt` ≤ 2 líneas y **sólo para detalle secundario** (lo que carga el significado de una caja va en `.ttl`, a 17–20 px; en una lámina donde el texto de las cajas *es* el mensaje, `.ttl` 20 + una línea `.txt` a 17 vía `<style>` de la lámina); ninguna línea cruza texto; cajas con radio 10–16; trazo 2.2 (`.wire` 3); margen interior 12–18.
- Medidas: Nunito Sans ocupa ≈ 0.56 × tamaño por carácter en regular y ≈ 0.6 en 800 (`.ttl` 17 → 10.2 px, `.txt` 13.5 → 7.6 px, `.lab` 12.5 con espaciado → 8.6 px). Cajas en fila: ancho = (W − 24 · (n − 1)) / n con pasillos de 24 para las flechas. Si un texto literal no cabe: primero `<tspan>` o dos `<text>` sin cambiar palabras, luego margen 12, luego se pregunta al builder. **Nunca se acorta ni se reescribe un texto del brief de figura.**
- Hexágono: `polygon points` de un hexágono de puntas arriba/abajo (como el logo): para centro (cx, cy) y radio r, vértices en (cx, cy−r), (cx+0.866r, cy−r/2), (cx+0.866r, cy+r/2), (cx, cy+r), (cx−0.866r, cy+r/2), (cx−0.866r, cy−r/2).
- Validación: `node deck/tools/render.mjs --figure deck/figures/<archivo>.svg [--dark]` y leer el PNG con la herramienta Read. Si la salida dice «auditoría no ejecutada», es fallo de la herramienta, no de la figura: se reporta y se sigue con la revisión visual.
- Entrega: `deck/figures/NN-slug-<nombre>.svg`; el builder la incrusta con `<!-- @figure: NN-slug-<nombre>.svg -->` dentro de su contenedor.

## 7. Movimiento (el contrato de `presentation-motion`, aplicado a este deck)
### 7.1 La gramática del deck: *el registro*
La tesis es *publish once, consume many times, contribute back*. El deck la dibuja **una vez (03) y la reutiliza** con las mismas tres flechas y la misma forma:
- **El hexágono** (la forma del logo del Summit) es un artefacto; el hexágono grande y amarillo (`.hex.y`) es **el registro** (03, 07, 18, 19) o **el repo de plataforma** (10, 11, 19): lo único amarillo de la lámina.
- **Un hexágono pequeño** (`.hex.t`, r ≈ 12) marca un artefacto publicado en un productor y **la copia fijada en un consumidor, con su pin de versión en `.mono` al lado** (`v1.4.0`, ilustrativo); sin el pin se leen como viñetas, así que el del consumidor lo lleva siempre (fijado en 03, ola 1).
- **Publicar** = flecha continua *hacia* el registro. **Consumir** = flecha continua *desde* el registro, con su pin de versión (`ref v1.4.0`) como `.edge-lab`. **Contribuir** = flecha **discontinua** (`.ln.d`) de vuelta: un pull request. Hacia abajo bajan *releases* (continuas); hacia arriba suben *contributions* (discontinuas) (19).
- **La petición / la contribución** es un punto (`.flow-dot`) que recorre un `path.ln` (efecto `flow`) en el orden real: en 13 y 17 el PR viaja need → PR → checks → review → merge → bump; en 08 el bucle repo → controller → cluster → reconcile gira una vez.
- **Capas** (05) se apilan de abajo arriba (`stagger` desde la red hasta el edge); **el bucle** (08) es un anillo; **dos repos** (10) son dos cajas con las tres flechas; **el holding** (19) son tres bandas (registro · plataforma · N empresas).
- Textos canónicos de las flechas (fijados aquí): *publish* · *consume · pinned* · *contribute back (PR)* · *releases* · *contributions*.
- 01, 02, 04, 06, 09, 14, 15, 16, 20, 21, 22 y 23 no usan la gramática (layouts tipográficos de la plantilla).

### 7.2 Mecánica (lo que el fragmento declara; el shell lo mueve)
- **El DOM guarda el estado final.** Animar es una capa temporal (WAAPI) que el reproductor cancela y reaplica. El fragmento sólo declara *qué* aparece en cada paso y *cómo* entra.
- `data-step="n"` (1 … k, consecutivos) en lo que entra en el paso n. `data-step="0"` = visible desde el principio **y animado al entrar en la lámina**; sin `data-step` = visible, sin animación. Varias piezas con el mismo paso entran en orden de DOM con 90 ms de desfase; `data-delay="ms"` retrasa una pieza dentro de su paso.
- `data-effect`: `enter` (fundido + subida, por defecto) · `fade` · `drop` · `slide` · `pop` · `ride` (viaja por una línea hasta su sitio, `data-ride="px"`) · `stagger` (hijos directos en escalera) · `rows` (filas / ítems) · `sweep` (flechas HTML) · `mark` (el resaltador barre los `.hl`) · `draw` (los `path` se trazan) · `dia` (figura: piezas en escalera + conectores trazados) · `flow` (figura: piezas + trazos en secuencia + **el punto que recorre cada conector** + énfasis del destino).
- Un paso puede ser **sólo de estado** (un `data-lit-at="k"` / `data-dim-at="k"` sin ninguna pieza nueva con `data-step="k"`): el reproductor y `assemble.mjs` lo cuentan como paso k (decisión tras 18).
- Estados estables por paso: `data-dim-at="k"` → `.dim` (opacidad .42) desde el paso k; `data-lit-at="k"` → `.lit` desde el paso k (la franja de mecanismos enciende el suyo; el fragmento define en su CSS qué significa `.lit` si no es un `.step`).
- Previsualización por hover: celdas `[data-pick="x"]` ponen `data-show="x"` en la sección; un clic la fija; las teclas 1–9 fijan la n-ésima celda. **Capa de hover sobre una figura** (fijado el 2 Nov con 08, la primera lámina que lo usa): `data-pick` en las piezas que se señalan (en orden de DOM = orden de las teclas); lo que se enciende va en un `<g class="hov" aria-hidden="true">` al **final** del SVG, sin `.piece` ni `path.ln` (los efectos `dia`/`flow` los animarían), oculto por defecto (`visibility: hidden; opacity: 0`) y encendido por `.pNN[data-show="x"] …`; se gatea por paso con el combinador de hermanos sobre el estado `.on` (`.pNN[data-show="x"] svg.dia [data-step="k"].on ~ g.hov .sk { … }`); `pointer-events: none` en la capa y en los `<img>` HTML que cubren una pieza señalable (si no, el puntero parpadea); la cascada se hace con `transition-delay` y lleva las mismas guardas de `html.reduce-motion` / `body.print-mode`. La auditoría mide también lo oculto: todo dentro del cuerpo y ≥ 12.5 px. Para ver un estado de hover en headless, copia el fragmento con el selector `[data-show="x"]` hecho incondicional (p. ej. `sed 's/\[data-show="x"\]//g'`, nombre con el mismo prefijo `NN-`) y renderízala con `render.mjs --slide`.
- **Widgets de clic sobre una figura** (fijado el 2 Nov pm con 08, tras la capa de hover): al fijar una celda (`clic` o tecla) el shell pone también `data-pin="x"` en la sección; la lámina puede abrir con él una ventana HTML (`.pNN[data-pin="x"] .wg-x { display: flex }`), posicionada dentro del contenedor de la figura y **sólo sobre su lado izquierdo** (460 px en 08) para que la cascada de hover siga leyéndose a la derecha. La ventana lleva `data-ui` en su raíz (el shell no avanza con clics dentro de `[data-ui]`, ni sobre `input`, `select`, `textarea`, `label` o `[contenteditable]`; las teclas de navegación ya se ignoraban con el foco en un campo) y se cierra con un `<button data-pick="x">` (vuelve a alternar la fijación, sin script; cuenta como celda n+k para las teclas, inofensivo). Campos editables: `<input>` y `contenteditable` (nada se transmite entre ventanas: no hay script). Estado sin script: un `<input type="checkbox">` oculto + `<label for>` y el combinador `~` (el *Create* de Backstage en 08). Movimiento propio con `@keyframes pNN-…` y `--i` por línea (`animation-delay: calc(… * var(--i))`), con las guardas de `html.reduce-motion` (todas las líneas a la vez) y `body.print-mode` (`display: none`). La auditoría ignora lo que mide < 2 px (`display: none`): para auditar una ventana abierta, copia el fragmento con `[data-pin="x"]` hecho incondicional (`deck/out/widgets/08-wg-*.html`) y, para su estado `:checked`, con `.go:checked ~` → `.go ~`.
- `.screen-only` / `.print-only` para lo que cambia en el PDF (`?print=1`: todo revelado, sin movimiento).
- **Animación CSS propia** (añadido el 2 Nov para el zoom de 08a1): si un paso necesita un movimiento que el vocabulario del shell no tiene (p. ej. una lente que crece desde una ventana), el fragmento declara `@keyframes pNN-nombre` y lo aplica a un `<g>` cuando su grupo `[data-step]` recibe `.on` (`.pNN svg.dia [data-step="k"].on > g.lente { animation: … both }`), con `transform-box: view-box` y `transform-origin` en el punto de origen. **Guardas obligatorias**: `.pNN:is(html.reduce-motion *) g.lente, .pNN:is(body.print-mode *) g.lente { animation: none; }` (el validador exige que cada selector empiece por `.pNN`, por eso `:is(…)`; el audit activa `html.reduce-motion` antes de contar animaciones y debe quedar en 0). Los `--mid` de `render.mjs` sólo congelan animaciones WAAPI: una animación CSS se comprueba aparte (o se acepta el estado final del PNG).
- **Clip por paso** (añadido el 28 Oct para 05): `<video class="clip screen-only" src="assets/<clip>.mp4" muted playsinline preload="auto" data-step="k" data-effect="fade" data-play-at="k">` (sin `data-loop-end`) se reproduce **una vez** desde el principio cuando el paso k entra con su partitura (→, R, A); mostrado sin movimiento (←, salto atrás, movimiento reducido, auditoría) queda **retenido** (`held`): el shell oculta el vídeo y muestra en su lugar el `<img class="clip print-only" src="assets/<clip>-last.png">` que la lámina coloca **inmediatamente después** del `<video>` (su último fotograma, mismos píxeles; también es lo que muestra `?print=1`, donde todo `video` se oculta); por debajo del paso k, o en otra lámina, se rebobina y se detiene; nunca hace bucle. El `<img>` es obligatorio: sin él el estado final no es determinista en la auditoría. El `<video>` lleva `data-step` como cualquier pieza (oculto hasta su paso) y se posiciona con el CSS de la lámina (`.pNN .clip`). Los clips en bucle (`data-loop-end`, `data-reveal-at`) siguen siendo el otro mecanismo: arrancan al entrar en la lámina.

### 7.3 Partitura y ritmo
- **Un mecanismo dominante por lámina**; ≤ 4 pasos (máximo 5). **Cada paso es una pista hablada de `slides.md`** y la nota la señala con `<em>(→ …)</em>`; ningún paso sin frase que lo dispare. Un movimiento debe responder: *¿qué relación o cambio de atención entiende mejor el público gracias a esto?* Si no hay respuesta, estático.
- Tiempos de partida: énfasis 180–350 ms · entrada 450–750 · ensamblaje o recorrido 750–1100 · desfase entre piezas 70–130 · transición de lámina 440 (la pone el shell). Curva `cubic-bezier(.16,1,.3,1)` para llegar; lineal para un tránsito constante (el punto).
- El estado final se lee completo sin animación (`?motion=reduce`, tecla M). Retroceder llega revelado y sin movimiento; R repite la coreografía del paso actual; A revela todo.
- Evitar: el mismo fundido para todo; animar a la vez título, iconos y bloques; dividir un movimiento en clics; dos focos móviles compitiendo; bucles decorativos; rebotes y zooms; un punto que viaje por donde la contribución real no viaja.

## 8. Principios creativos
1. **Una afirmación por lámina.** El h2 afirma (*merged means deployed*; *one generic platform, one overlay per company*), el kicker nombra la parte, la `.callout` es la frase que el público retiene. Nunca un h2 que sólo nombre un tema.
2. **La forma sigue la estructura de la idea:** registro → hub con radios (03, 07, 18) · capas → pila (05) · bucle → anillo (08) · dos repos → dos cajas y tres flechas (10) · proyecto de proyectos → hub con tres satélites (11) · un archivo → `pre.code` junto a por qué importa (12, 14) · camino → `.steps` (13, 20) · antes/después → `.compare` (15) · marketplace → rejilla de tarjetas (18) · el holding → tres bandas (19) · lo que rompe → dos columnas (21). Tabla sólo para resultados (≤ 5 filas).
3. **La figura carga el mensaje; el texto lo precisa.** Si la figura necesita más de dos frases, está mal. Los tres héroes (03, 10, 19) son escenas, no esquemas.
4. **Aire.** Si sobra espacio no se rellena: se agranda lo importante o se deja. 3–5 bullets; una `.callout`.
5. **Fidelidad a `slides.md`.** Cada texto en pantalla y cada nota salen de la ficha y de su §; nada inventado; los nombres de archivos y de equipos en el código son los de `slides.md` (placeholders como `@holding/network-tc` se mantienen tal cual); las notas ⚠️ del § van al `warn`. **Nunca «we run this»**: es *the model* / *the design*; los ejemplos ilustrativos (versiones, nombres de tarjetas) se marcan como tales en la nota.
6. **Nombres exactos:** OpenTofu / Terraform (una vez; después OpenTofu) · Helm · Kustomize · Argo CD **y** Flux (ambos en cada lámina GitOps; ejemplos con Argo CD) · Crossplane · Kyverno / OPA · `CODEOWNERS` · MCP (Model Context Protocol) · Trusted Committer · InnerSource Portal · 30 Day Warranty. No se renombran para que suenen mejor. Las herramientas del repo de referencia (kagent, kmcp, agentgateway, EnterpriseClaw) **no** van en pantalla: van en notas.
7. **Público InnerSource, no Kubernetes:** cada término técnico se introduce antes de usarse; una lámina no asume la siguiente. Si falta espacio, se recorta el detalle de herramienta, nunca el mecanismo de gobierno (PR, `CODEOWNERS`, policy-as-code, merged = deployed).
8. **Continuidad.** Densidad y tono coherentes con las vecinas; el teal es la voz, el amarillo la idea, el rojo lo que rompe, en todas las láminas; la gramática del registro (§7.1) se dibuja igual en 03, 07, 10, 11, 13, 17, 18 y 19; la franja de los cuatro mecanismos aparece atenuada en 13–15 y entera en 16.
9. **Honestidad del estado:** lo que `slides.md` marca ⚠️ (bio de Oscar, duración, sintaxis de Kustomize, nombres de patrones, estado del camino agéntico) se dice en la nota `warn` y, si está en pantalla, se deja como placeholder visible (`<img data-optional>`, handles `/in/…`).

## 9. Definition of Done de una lámina
1. `node deck/tools/render.mjs --slide deck/slides/NN-slug.html` devuelve `AUDIT OK` (sin `OVERFLOW` ni `SMALL`) y un PNG por paso; cada PNG leído y revisado (solapes, cortes, jerarquía, aire).
2. Se entiende en diez segundos; el h2 afirma y termina sobre y = 186; ningún texto < 12.5 px; lo que importa ≥ 17 px.
3. Pasos consecutivos, cada uno con su pista hablada; el estado final completo y legible sin movimiento.
4. `aside.notes` con tiempo y voz, palabras habladas literales de `slides.md` con las pistas, y el `warn` de honestidad.
5. Informe al manager con el formato del skill `deck-crew`.

## 10. Herramientas (desde `InnerSource Summit 2026/`)
```
node deck/tools/assemble.mjs [--check] [--out ruta]             # shell + slides (+ figuras) → presentation.html
node deck/tools/render.mjs --slide deck/slides/NN-x.html [--step each|all|N] [--scale 0.5] [--audit-only]
node deck/tools/render.mjs --slide deck/slides/NN-x.html --step N --mid 500,1200   # fotogramas del movimiento del paso N a esos ms
node deck/tools/render.mjs --figure deck/figures/x.svg [--width N] [--dark]
node deck/tools/render.mjs --deck [--contact] [--scale 0.5]     # un PNG por lámina + hoja de contactos + auditoría completa
node deck/tools/ficha.mjs NN [--vecinas] · --cabecera           # ficha del roadmap y sus fuentes (slides.md §NN, abstract.md, template.html#N, assets)
```
`presentation.html` se regenera, no se edita. `deck/out/` es desechable. PNG: `--scale 0.5` (640 × 360) para revisar composición; escala 1 sólo para un detalle fino. Las fuentes de Google se cargan por red en el render; sin red, Chrome usa la fuente de respaldo (Segoe UI / Helvetica / Arial), ligeramente más estrecha: un texto que cabe justo con Nunito Sans puede no caber con la real, deja margen. PDF: Chrome headless sobre `presentation.html?print=1` (como `make-pdf.sh` de los otros decks).

## 11. Activos disponibles (`assets/`)
`IaC-building.mp4` (1280 × 720, 10,0 s, H.264 + pista AAC: siempre `muted`; el clip del edificio de módulos de 05, generado por el usuario desde `prompts/05-module-building-video.md`; plantas, de abajo arriba, *Networking · Identity · VMs · K8s cluster · DNS*) · `IaC-building-last.png` (1280 × 720, su último fotograma extraído con ffmpeg; es lo que muestra `?print=1`) · `summit-logo.png` (232 × 266, el hexágono del Summit recortado del banner, con alfa; nítido hasta ≈ 100 px de alto; el shell lo inyecta en el lockup) · `qr-isc-2026.png` (325 × 325, el QR de registro de la tarjeta; en 23 se sustituye por el QR a los repos o al deck cuando exista: hasta entonces, éste) · `headshot.jpg` (800 × 800, Juan David) · **`oscar.jpg` no existe todavía** (foto de Oscar Lobaton: `<img data-optional>` dentro de un contenedor con borde punteado que queda como marcador; 01, 02 y 23). `Juan David Arguello Plata.png` (la tarjeta del comité) es referencia de diseño, no va en el deck. · `jaguar-mural.png` (400 × 500, foto de un mural callejero que el usuario enlazó como miniatura web el 4 Nov 2026; origen y derechos por confirmar) y `jaguar-mural-wall.png` (400 × 324, la pared pintada recortada y retocada con PIL: sin cielo, acera, farola ni persona; es el mural del edificio *product* de 12) · `dragon-mural*.png` (la referencia anterior y sus recortes, descartados el 4 Nov; no los usa ninguna lámina).
