// Parte presentation.html en deck/shell.html + deck/slides/NN-slug.html. Uso (desde InnerSource Summit 2026/): node deck/tools/split.mjs [ruta.html]
// Sólo hace falta si alguien editó presentation.html a mano; el flujo normal es editar fragmentos y ensamblar. Conserva los nombres de
// archivo existentes (por la clase pNN de cada sección); las figuras incrustadas quedan inline en el fragmento (ya no @figure).
import fs from 'node:fs';
import path from 'node:path';
import { TARGET, SHELL, SLIDES, PLACEHOLDER, read, write, slugify } from './lib.mjs';

const src = process.argv[2] ? path.resolve(process.argv[2]) : TARGET;
const html = read(src);
const open = html.indexOf('<div id="deck">');
const openEnd = html.indexOf('>', open) + 1;
const close = html.indexOf('\n</div>\n\n<div id="blk"');
if (open < 0 || close < 0) throw new Error('no se encontró <div id="deck"> … </div> seguido de <div id="blk"');
const inner = html.slice(openEnd, close);
const re = /(?:<!--[^>]*-->\s*)?<section class="slide[\s\S]*?<\/section>/g;
const blocks = inner.match(re) || [];
const rest = inner.replace(re, '').trim();
if (rest) throw new Error('contenido fuera de las láminas dentro de #deck: ' + rest.slice(0, 120));

fs.mkdirSync(SLIDES, { recursive: true });
const existing = fs.readdirSync(SLIDES).filter(f => /^\d{2}[a-z]?\d?-.*\.html$/.test(f));
const stale = [];
blocks.forEach((b, i) => {
  const cls = (b.match(/<section class="[^"]*\bp(\d{2}[a-z]?\d?)\b/) || [, String(i + 1).padStart(2, '0')])[1];
  const title = (b.match(/data-title="([^"]*)"/) || [, 'lamina'])[1];
  const keep = existing.find(f => f.startsWith(cls + '-'));
  const file = path.join(SLIDES, keep || `${cls}-${slugify(title) || 'lamina'}.html`);
  write(file, b.trim() + '\n');
  if (keep) existing.splice(existing.indexOf(keep), 1);
});
stale.push(...existing);
write(SHELL, html.slice(0, openEnd) + '\n\n' + PLACEHOLDER + '\n\n' + html.slice(close));
console.log(`split: ${blocks.length} láminas → ${path.relative(process.cwd(), SLIDES)}/ ; shell → ${path.relative(process.cwd(), SHELL)}` + (stale.length ? `\n  fragmentos sin lámina en el HTML (revisar o borrar): ${stale.join(', ')}` : ''));
