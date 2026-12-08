// Imprime la ficha de una lámina de deck/roadmap.md y resuelve sus fuentes, para no leer el roadmap ni slides.md enteros. Desde Istio Day/:
//   node deck/tools/ficha.mjs 07            # ficha + cambios que la mencionan + fuentes (§x de slides.md, CLAUDE.md §N, presentation.html#N)
//   node deck/tools/ficha.mjs 07 --vecinas  # añade título e idea de las fichas vecinas
//   node deck/tools/ficha.mjs --cabecera    # sólo la cabecera del roadmap (objetivo, audiencia, arco, héroes, gramática)
import fs from 'node:fs';
import path from 'node:path';
import { DECK, ROOT, read } from './lib.mjs';

const a = process.argv.slice(2);
const RM = path.join(DECK, 'roadmap.md');
if (!fs.existsSync(RM)) { console.log('sin roadmap: deck/roadmap.md no existe todavía (lo escribe el planner)'); process.exit(a.includes('--cabecera') ? 0 : 1); }
const rm = read(RM);
const blocks = rm.split(/^(?=#{1,2} )/m);
const isCard = b => /^## \d{2}[a-z]? · /.test(b);
const cardId = b => b.match(/^## (\d{2}[a-z]?) · /)[1];

if (a.includes('--cabecera')) { process.stdout.write(blocks.find(b => b.startsWith('## Cabecera')) || 'sin cabecera\n'); process.exit(0); }
const id = a.find(x => /^\d{2}[a-z]?$/.test(x));
if (!id) { console.log(read(new URL(import.meta.url)).split('\n').slice(0, 4).join('\n')); process.exit(2); }
const cards = blocks.filter(isCard);
const i = cards.findIndex(b => cardId(b) === id);
if (i < 0) { console.error(`no hay ficha ${id} en deck/roadmap.md`); process.exit(1); }
const card = cards[i].trimEnd();
console.log(card + '\n');

if (a.includes('--vecinas')) {
  for (const n of [cards[i - 1], cards[i + 1]].filter(Boolean)) {
    const t = (n.match(/^- título \(h2\): (.*)$/m) || [, ''])[1], idea = (n.match(/^- idea: (.*)$/m) || [, ''])[1];
    console.log(`vecina ${n.split('\n')[0].slice(3)}: ${t}\n  idea: ${idea}`);
  }
  console.log();
}

const cambios = (rm.split(/^## Cambios\s*$/m)[1] || '').split('\n')
  .filter(l => new RegExp(`(^- |\\b|y )${id}\\b`).test(l) && l.startsWith('- '));
if (cambios.length) console.log('## Cambios que la mencionan\n' + cambios.join('\n') + '\n');

console.log('## Fuentes citadas');
// §x → sección "## x · …" de slides.md (x = 0, 0b, 0c, 1, 1b, 2 … 6); se imprime la línea y el rango para leerla con sed -n
const slidesMd = path.join(ROOT, 'slides.md');
const sl = read(slidesMd).split('\n');
const secs = [...new Set([...card.replace(/CLAUDE(?:\.md)? §\s?\d+/g, '').matchAll(/§\s?(\d[a-z]?)\b/g)].map(m => m[1]))];
for (const s of secs) {
  const n = sl.findIndex(l => new RegExp(`^## ${s} · `).test(l));
  if (n < 0) { console.log(`- slides.md §${s}: encabezado no localizado (buscar "## ${s} ·")`); continue; }
  let e = sl.findIndex((l, k) => k > n && /^## /.test(l)); if (e < 0) e = sl.length;
  console.log(`- slides.md §${s} · l.${n + 1}–${e} · ${sl[n].slice(0, 90)}\n    sed -n '${n + 1},${e}p' slides.md`);
}
// CLAUDE.md §N → sección "## N. …" del brief de la charla
const claude = path.join(ROOT, 'CLAUDE.md');
const cl = read(claude).split('\n');
const csecs = [...new Set([...card.matchAll(/CLAUDE(?:\.md)? §\s?(\d+)/g)].map(m => m[1]))];
for (const s of csecs) {
  const n = cl.findIndex(l => new RegExp(`^## ${s}\\. `).test(l));
  if (n < 0) { console.log(`- CLAUDE.md §${s}: encabezado no localizado`); continue; }
  let e = cl.findIndex((l, k) => k > n && /^## /.test(l)); if (e < 0) e = cl.length;
  console.log(`- CLAUDE.md §${s} · l.${n + 1}–${e} · ${cl[n].slice(0, 90)}\n    sed -n '${n + 1},${e}p' CLAUDE.md`);
}
// presentation.html#N → la N-ésima <section class="slide …> del deck v1 (referencia de lo que existe)
const pres = path.join(ROOT, 'presentation.html');
const pr = read(pres).split('\n');
const pn = [...new Set([...card.matchAll(/presentation\.html#(\d+)/g)].map(m => +m[1]))];
const starts = pr.map((l, k) => /<section class="slide/.test(l) ? k : -1).filter(k => k >= 0);
for (const n of pn) {
  const s = starts[n - 1]; if (s === undefined) { console.log(`- presentation.html#${n}: no hay tantas láminas`); continue; }
  let e = pr.findIndex((l, k) => k > s && /<\/section>/.test(l));
  console.log(`- presentation.html#${n} · l.${s + 1}–${e + 1} (markup; su CSS está en <style> bajo el comentario "slide …")\n    sed -n '${s + 1},${e + 1}p' presentation.html`);
}
// activos citados
const assets = [...new Set([...card.matchAll(/assets\/([\w.\-\/]+)/g)].map(m => m[1]))];
for (const f of assets) {
  const p = path.join(ROOT, 'assets', f);
  console.log(fs.existsSync(p) ? `- assets/${f} (${Math.round(fs.statSync(p).size / 1024)} KB)` : `- assets/${f} NO EXISTE`);
}
