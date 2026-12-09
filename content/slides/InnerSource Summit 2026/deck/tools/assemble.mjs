// Ensambla deck/shell.html + deck/slides/*.html (+ figuras inline) → ../presentation.html
// Uso (desde InnerSource Summit 2026/): node deck/tools/assemble.mjs [--out ruta.html] [--check]
import path from 'node:path';
import { TARGET, assemble, listSlides, write } from './lib.mjs';

const args = process.argv.slice(2);
const outIdx = args.indexOf('--out');
const out = outIdx >= 0 ? path.resolve(args[outIdx + 1]) : TARGET;
const files = listSlides();
if (!files.length) { console.error('no hay fragmentos en deck/slides/'); process.exit(2); }
try {
  const { html, metas } = assemble(files);
  if (!args.includes('--check')) write(out, html);
  console.log(`${args.includes('--check') ? 'válido' : 'ensamblado'}: ${metas.length} láminas → ${path.relative(process.cwd(), out)} (${Buffer.byteLength(html)} bytes)`);
  metas.forEach((m, i) => console.log(`  ${String(i + 1).padStart(2, '0')} pasos=${m.max} ${(m.time || '—').padEnd(5)} ${m.title}  [${m.name}]`));
} catch (e) { console.error('ERROR ' + e.message); process.exit(1); }
