// Utilidades compartidas por assemble / render / ficha. Node ≥ 18, sin dependencias.
// Deck: InnerSource Summit 2026 · presentation.html (raíz = InnerSource Summit 2026/). Portado del deck Istio Day v2 (mismo reproductor; lienzos de template.html).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const DECK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); // InnerSource Summit 2026/deck
export const ROOT = path.resolve(DECK, '..');                                           // InnerSource Summit 2026
export const SHELL = path.join(DECK, 'shell.html');
export const SLIDES = path.join(DECK, 'slides');
export const FIGURES = path.join(DECK, 'figures');
export const OUT = path.join(DECK, 'out');
export const TARGET = path.join(ROOT, 'presentation.html');
export const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
export const PLACEHOLDER = '<!-- @slides -->';
export const EFFECTS = ['enter', 'rise', 'fade', 'drop', 'slide', 'pop', 'ride', 'sweep', 'mark', 'stagger', 'rows', 'draw', 'dia', 'flow'];
export const W = 1280, H = 720;

export const read = p => fs.readFileSync(p, 'utf8');
export const write = (p, s) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };

export function slugify(s) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48);
}

export function listSlides() {
  if (!fs.existsSync(SLIDES)) return [];
  return fs.readdirSync(SLIDES).filter(f => /^\d{2}[a-z]?\d?-.*\.html$/.test(f)).sort()
    .map(f => path.join(SLIDES, f));
}

/** Prefijo NN (o NNa) del nombre de archivo → clase pNN que la sección debe llevar. */
export const slideClass = file => 'p' + (path.basename(file).match(/^(\d{2}[a-z]?\d?)-/) || [, '00'])[1];

/** Sustituye <!-- @figure: nombre.svg --> por el SVG de deck/figures/. */
export function inlineFigures(html, file) {
  return html.replace(/<!--\s*@figure:\s*([\w.\-]+)\s*-->/g, (_, name) => {
    const p = path.join(FIGURES, name);
    if (!fs.existsSync(p)) throw new Error(`${path.basename(file)}: figura no encontrada ${name}`);
    const svg = read(p).trim();
    if (!/^<svg[\s>]/.test(svg)) throw new Error(`${name}: debe empezar por <svg`);
    if (/<\?xml|<!DOCTYPE/i.test(svg)) throw new Error(`${name}: sin prólogo XML ni DOCTYPE (se incrusta inline)`);
    if (/<(style|script|image|foreignObject)\b/i.test(svg)) throw new Error(`${name}: sin <style>, <script>, <image> ni <foreignObject> (brief §6)`);
    return svg;
  });
}

/** Selectores de un <style> de lámina que no llevan el prefijo .pNN (o @keyframes pNN-…). */
export function unscopedSelectors(css, cls) {
  const bad = [];
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const matchBrace = (s, i) => { let d = 0; for (let j = i; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}') { d--; if (!d) return j; } } return s.length; };
  const walk = block => {
    let buf = '';
    for (let i = 0; i < block.length; i++) {
      const ch = block[i];
      if (ch !== '{') { buf += ch; continue; }
      const sel = buf.trim().replace(/^[;\s]+/, ''); buf = '';
      const end = matchBrace(block, i), inner = block.slice(i + 1, end);
      if (/^@(media|supports|container)\b/.test(sel)) walk(inner);
      else if (/^@keyframes\b/.test(sel)) { if (!new RegExp(`^@keyframes\\s+${cls}-`).test(sel)) bad.push(sel); }
      else if (sel.startsWith('@')) bad.push(sel);
      else sel.split(',').forEach(s => { s = s.trim(); if (s && !s.startsWith('.' + cls)) bad.push(s); });
      i = end;
    }
  };
  walk(clean);
  return bad;
}

/** Valida un fragmento de lámina y devuelve metadatos. Lanza con un mensaje accionable. */
export function validateFragment(html, file) {
  const name = path.basename(file);
  const problems = [];
  const sections = (html.match(/<section class="slide/g) || []).length;
  if (sections !== 1) problems.push(`debe contener exactamente una <section class="slide…"> (hay ${sections})`);
  const open = (html.match(/<section[^>]*>/) || [''])[0];
  const attr = k => (open.match(new RegExp(`\\s${k}="([^"]*)"`)) || [])[1];
  const title = attr('data-title'), time = attr('data-time') || '';
  if (!title) problems.push('falta data-title en la sección');
  const cls = slideClass(file);
  const classes = (attr('class') || '').split(/\s+/);
  if (!classes.includes(cls)) problems.push(`la sección debe llevar la clase ${cls} (el prefijo del archivo); tiene class="${attr('class')}"`);
  if (!['content', 'night', 'teal', 'deep'].some(c => classes.includes(c))) problems.push('la sección debe llevar un lienzo de la plantilla: "slide content light|dark …" o "slide night|teal|deep …" (brief §1)');
  if (classes.includes('content') && !classes.includes('light') && !classes.includes('dark')) problems.push('una lámina content lleva light o dark (brief §1)');
  if (!/<aside class="notes">/.test(html)) problems.push('falta <aside class="notes"> con las notas del presentador');
  if (/\ssrc\s*=\s*["'](https?:)?\/\//i.test(html) || /url\(\s*["']?https?:/i.test(html)) problems.push('recurso externo (src / url http): el deck es autocontenido; los recursos van en assets/');
  if (/<(script|link)\b/i.test(html)) problems.push('no se permiten <script> ni <link> en una lámina');
  if (/\son[a-z]+\s*=\s*["']/i.test(html)) problems.push('no se permiten manejadores inline (on*=); para una imagen que puede faltar usa <img data-optional>');
  if (/<(image|foreignObject)\b/i.test(html)) problems.push('sin <image> ni <foreignObject> dentro de un SVG (brief §6); las imágenes van como <img> en HTML');
  const styles = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)];
  if (styles.length > 1) problems.push(`como mucho un <style> por lámina (hay ${styles.length})`);
  if (styles.length) { const bad = unscopedSelectors(styles[0][1], cls); if (bad.length) problems.push(`selectores sin el prefijo .${cls}: ${bad.slice(0, 6).join(' · ')}`); }
  const hex = [...html.matchAll(/#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})(?=[\s;"'),}]|$)/gm)].map(m => m[0]);
  if (hex.length) problems.push(`colores hex en la lámina (usa var(--token), brief §2): ${[...new Set(hex)].slice(0, 6).join(' ')}`);
  if (/\b(rgba?|hsla?)\(/.test(html)) problems.push('colores rgb()/hsl() en la lámina: usa los tokens del shell (brief §2)');
  { const ff = [...html.matchAll(/font-family\s*:\s*([^;}"']+)/g)].map(m => m[1].trim()).filter(v => !/^var\(--(font|mono|font-body|font-display|font-mono)\)$/.test(v)); if (ff.length) problems.push('font-family sólo vía var(--font-body) / var(--font-display) / var(--font-mono): ' + [...new Set(ff)].slice(0, 3).join(' · ')); }
  const steps = [...html.matchAll(/data-(?:step|lit-at|dim-at)="(\d+)"/g)].map(m => +m[1]);   // un paso puede ser sólo de estado (data-lit-at / data-dim-at)
  const max = steps.length ? Math.max(...steps) : 0;
  for (let n = 1; n <= max; n++) if (!steps.includes(n)) problems.push(`los pasos deben ser consecutivos: falta data-step="${n}"`);
  if (max > 5) problems.push(`demasiados pasos (${max}); máximo 5, ideal ≤ 4 (brief §7)`);
  const fx = [...html.matchAll(/data-effect="([^"]+)"/g)].map(m => m[1]).filter(k => !EFFECTS.includes(k));
  if (fx.length) problems.push(`data-effect desconocido: ${[...new Set(fx)].join(', ')} (válidos: ${EFFECTS.join(', ')})`);
  if (problems.length) throw new Error(`${name}:\n  - ` + problems.join('\n  - '));
  return { file, name, title, time, max, cls };
}

/** Ensambla shell + fragmentos (o un subconjunto) y devuelve el HTML completo. */
export function assemble(files = listSlides(), { shell = read(SHELL) } = {}) {
  if (!shell.includes(PLACEHOLDER)) throw new Error('shell.html no contiene ' + PLACEHOLDER);
  const metas = [];
  const parts = files.map(f => {
    const raw = read(f).trim();
    const html = inlineFigures(raw, f);
    metas.push(validateFragment(html, f));
    return html;
  });
  return { html: shell.replace(PLACEHOLDER, parts.join('\n\n')), metas };
}
