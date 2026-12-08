// Renderiza con Chrome headless y audita desbordes, texto pequeño y estados. Sin dependencias. Desde Istio Day/:
//   node deck/tools/render.mjs --slide deck/slides/07-x.html [--step N | all | each] [--out dir]
//   node deck/tools/render.mjs --figure deck/figures/x.svg [--width N] [--dark] [--out dir]   # 1:1 con el viewBox salvo --width
//   node deck/tools/render.mjs --deck [--out dir] [--contact]   # deck completo, estado final de cada lámina + auditoría; --contact añade una hoja de contactos
//   Comunes: --scale F (0.25–1.5; 1 = PNG 1280×720; 0.6 → 768×432, ≈ 3× menos tokens al leerlo) · --audit-only (sin PNG; sólo auditoría)
//   Movimiento: --slide … --step N --mid 500,1200   # fotogramas del movimiento del paso N a 500 y 1200 ms (paso 0 = la entrada); sin auditoría
// Salida: PNG por estado, líneas de auditoría (ok | OVERFLOW | SMALL) y código de salida 1 si algo falla.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { CHROME, OUT, ROOT, W, H, assemble, inlineFigures, listSlides, read, write } from './lib.mjs';

const a = process.argv.slice(2);
const opt = (k, d) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : d; };
const has = k => a.includes(k);
const SCALE = Math.min(1.5, Math.max(0.25, +opt('--scale', 1) || 1));
const AUDIT_ONLY = has('--audit-only');
if (!fs.existsSync(CHROME)) { console.error('Chrome no encontrado en ' + CHROME + ' (defina CHROME=/ruta)'); process.exit(2); }

function chrome(url, extra, size = `${W},${H}`, scale = SCALE) {
  const r = spawnSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--autoplay-policy=no-user-gesture-required', `--window-size=${size}`, `--force-device-scale-factor=${scale}`, '--virtual-time-budget=3000', ...extra, url], { encoding: 'utf8', maxBuffer: 64 << 20 });
  if (r.status !== 0 && !r.stdout) throw new Error('chrome: ' + (r.stderr || '').split('\n').slice(-3).join(' '));
  return r.stdout;
}
function shot(html, hash, png) {
  if (AUDIT_ONLY) return null;
  write(png, '');
  chrome(`${pathToFileURL(html).href}?motion=reduce&hidden=1#${hash}`, [`--screenshot=${png}`]);   // hidden=1: a data-hidden slide keeps its position
  return png;
}
// a frame in the middle of a step's motion: the deck is opened in play mode (?play=1&at=T#1.N arrives at N-1, reveals N with its
// score and freezes every effect at T ms) — the only way to see a ride, a flow dot or a draw in a headless render
function midShot(html, hash, png, ms) {
  write(png, '');
  const r = spawnSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', `--window-size=${W},${H}`, `--force-device-scale-factor=${SCALE}`, '--virtual-time-budget=2500', `--screenshot=${png}`, `${pathToFileURL(html).href}?play=1&hidden=1&at=${ms}#${hash}`], { encoding: 'utf8', maxBuffer: 64 << 20 });
  if (r.status !== 0 && !fs.existsSync(png)) throw new Error('chrome: ' + (r.stderr || '').split('\n').slice(-3).join(' '));
  return png;
}
const log = p => { if (p) console.log('png ' + path.relative(process.cwd(), p)); };
function contact(pngs, png) { // una sola imagen con todas las láminas, numeradas, para revisar continuidad
  const cols = 5, w = 320, h = 180, gap = 8, rows = Math.ceil(pngs.length / cols);
  const cells = pngs.map((p, i) => `<figure><img src="${pathToFileURL(p).href}"><figcaption>${String(i + 1).padStart(2, '0')}</figcaption></figure>`).join('');
  const page = path.join(OUT, '.tmp', 'contact.html');
  write(page, `<!doctype html><meta charset="utf-8"><style>body{margin:${gap}px;background:#fff;font:600 12px Arial}main{display:grid;grid-template-columns:repeat(${cols},${w}px);gap:${gap}px}figure{margin:0;position:relative}img{width:${w}px;height:${h}px;display:block;outline:1px solid #ccc}figcaption{position:absolute;left:4px;top:4px;background:#000c;color:#fff;padding:1px 5px;border-radius:3px}</style><main>${cells}</main>`);
  write(png, '');
  chrome(pathToFileURL(page).href, [`--screenshot=${png}`], `${cols * (w + gap) + gap},${rows * (h + gap) + 2 * gap}`, 1);
  return png;
}
function audit(html) {
  const dom = chrome(`${pathToFileURL(html).href}?check=1`, ['--dump-dom']);
  const unesc = t => t.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
  const pre = unesc((dom.match(/<pre id="audit">([\s\S]*?)<\/pre>/) || [, ''])[1]);
  const err = unesc((dom.match(/<pre id="audit-error">([\s\S]*?)<\/pre>/) || [, ''])[1]);
  if (!pre) return { ok: false, text: 'auditoría no ejecutada: error de script en shell.html, no un desborde. ' + (err || 'Sin detalle; abra la URL ?check=1 en Chrome y mire la consola.') };
  const ok = /<title>AUDIT OK<\/title>/.test(dom);
  return { ok, text: pre + (err ? '\n' + err : '') };
}
// el HTML temporal vive en deck/out/.tmp: las rutas "assets/…" del deck se vuelven absolutas para que las imágenes y clips carguen
function absolutize(html) {
  const base = pathToFileURL(ROOT).href + '/';
  return html.replace(/(["'(])assets\//g, `$1${base}assets/`);
}
function tmpDeck(name, files, shell) {
  const { html } = assemble(files, shell ? { shell } : {});
  const p = path.join(OUT, '.tmp', 'deck-' + name + '.html');
  write(p, absolutize(html));
  return p;
}

let fail = false;
if (has('--slide')) {
  const f = path.resolve(opt('--slide'));
  const base = path.basename(f, '.html');
  const out = path.resolve(opt('--out', path.join(OUT, base)));
  const html = tmpDeck(base, [f]);
  const max = Math.max(0, ...[...inlineFigures(read(f), f).matchAll(/data-step="(\d+)"/g)].map(m => +m[1]));
  const mode = opt('--step', 'each');
  const steps = mode === 'each' ? [...Array(max + 1).keys()] : mode === 'all' ? [max] : [Math.min(max, +mode || 0)];
  if (has('--mid')) {   // --step N --mid T[,T2,…]: frames of step N's motion at T ms (step 0 = the entry score); no audit
    const s = Math.min(max, +mode || 0);
    for (const ms of String(opt('--mid', '700')).split(',').map(Number).filter(n => n > 0)) log(midShot(html, `1.${s}`, path.join(out, `${base}.s${s}.mid${ms}.png`), ms));
    process.exit(0);
  }
  for (const s of steps) log(shot(html, `1.${s}`, path.join(out, `${base}.s${s}.png`)));
  const r = audit(html); fail = !r.ok; console.log(r.text);
} else if (has('--figure')) {
  const f = path.resolve(opt('--figure'));
  const base = path.basename(f, '.svg');
  const out = path.resolve(opt('--out', path.join(OUT, 'figures')));
  const svg = read(f).trim().replace(/\sdata-step="\d+"/g, ''); // la prueba de figura muestra todas las piezas
  const vbW = +((svg.match(/viewBox="[\d.\-]+\s+[\d.\-]+\s+([\d.]+)/) || [])[1] || 1184);
  const width = Math.min(1184, +opt('--width', vbW) || vbW);
  const dark = has('--dark');
  const wrap = `<!-- ══ 99 · PRUEBA DE FIGURA ══ -->\n<section class="slide content p99" data-title="Figura · ${base}" data-time="">\n<h2><span class="k">Figure test:</span><span class="t">${base} · ${width}px</span></h2>\n<div class="body"><div style="width:${width}px${dark ? ';background:var(--blue-deep);padding:12px;border-radius:10px' : ''}">\n${svg}\n</div></div>\n<aside class="notes">prueba de figura</aside>\n</section>\n`;
  const frag = path.join(OUT, '.tmp', `99-fig-${base}.html`); write(frag, wrap);
  const html = tmpDeck('fig-' + base, [frag]);
  log(shot(html, '1.99', path.join(out, `${base}.png`)));
  const r = audit(html); fail = !r.ok; console.log(r.text);
} else if (has('--deck')) {
  const out = path.resolve(opt('--out', path.join(OUT, 'deck')));
  const files = listSlides();
  const html = tmpDeck('deck', files);
  const pngs = files.map((f, i) => shot(html, `${i + 1}.99`, path.join(out, `s${String(i + 1).padStart(2, '0')}.png`)));
  pngs.forEach(log);
  if (has('--contact') && !AUDIT_ONLY) log(contact(pngs, path.join(out, 'contact.png')));
  const r = audit(html); fail = !r.ok; console.log(r.text);
} else {
  console.log(read(new URL(import.meta.url)).split('\n').slice(0, 6).join('\n'));
}
console.log(fail ? 'AUDIT FAIL' : 'AUDIT OK');
process.exit(fail ? 1 : 0);
