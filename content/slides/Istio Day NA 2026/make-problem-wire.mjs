#!/usr/bin/env node
// Render assets/problem-wire.html → assets/problem-wire.mp4 (+ one PNG still per beat).
// Drives one headless Chrome over the DevTools protocol: load the page once, then for every
// frame call window.__render(t) and capture a screenshot. Needs Google Chrome + ffmpeg.
//   node make-problem-wire.mjs            # 30 fps, 16 s, 1280×720 (rendered at 2× and downscaled)
//   node make-problem-wire.mjs --fps 24   # or --stills-only
import { spawn, execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PAGE = pathToFileURL(join(here, 'assets', 'problem-wire.html')).href + '?t=0';
const OUT_MP4 = join(here, 'assets', 'problem-wire.mp4');
const STILLS = join(here, 'assets', 'problem-wire-stills');
const args = process.argv.slice(2);
const FPS = Number(args[args.indexOf('--fps') + 1]) || 30;
const STILLS_ONLY = args.includes('--stills-only');
const DURATION = 16.0;
const SCALE = 2;
// one still per beat (seconds) — used for a click-through fallback / the PDF
const BEATS = { '1-slack': 1.8, '2-events': 4.4, '3-workflow-dag': 6.2, '4-mesh': 7.6, '5-outlook-bot': 9.2, '6-rovo-bot': 10.7, '7-github-bot': 12.6, '8-reveal': 14.2 };

const tmp = join(process.env.TMPDIR || '/tmp', 'problem-wire-' + process.pid);
const frames = join(tmp, 'frames');
mkdirSync(frames, { recursive: true });
mkdirSync(STILLS, { recursive: true });

const port = 9333;
const chrome = spawn(CHROME, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
  `--remote-debugging-port=${port}`, '--remote-allow-origins=*', `--user-data-dir=${join(tmp, 'profile')}`,
  '--window-size=1280,720', `--force-device-scale-factor=${SCALE}`, 'about:blank',
], { stdio: 'ignore' });
const cleanup = () => { try { chrome.kill('SIGKILL'); } catch {} try { rmSync(tmp, { recursive: true, force: true }); } catch {} };
process.on('exit', cleanup); process.on('SIGINT', () => { cleanup(); process.exit(1); });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 100 && !target; i++) {
  try { const list = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); target = list.find((t) => t.type === 'page'); }
  catch { await sleep(100); }
}
if (!target) throw new Error('Chrome did not expose a DevTools page target');

const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let id = 0; const pending = new Map(); const waiters = [];
ws.onmessage = (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { const { res, rej } = pending.get(m.id); pending.delete(m.id); m.error ? rej(new Error(m.error.message)) : res(m.result); }
  else if (m.method) waiters.filter((w) => w.method === m.method).forEach((w) => w.res(m.params));
};
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
const once = (method) => new Promise((res) => waiters.push({ method, res }));

await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: SCALE, mobile: false });
const loaded = once('Page.loadEventFired');
await send('Page.navigate', { url: PAGE });
await loaded;
await send('Runtime.evaluate', { expression: 'document.fonts.ready', awaitPromise: true });
await sleep(200);

async function shot(t, file) {
  await send('Runtime.evaluate', { expression: `window.__render(${t})` });
  const { data } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  writeFileSync(file, Buffer.from(data, 'base64'));
}

// stills
for (const [name, t] of Object.entries(BEATS)) await shot(t, join(STILLS, `${name}.png`));
console.log(`stills → ${STILLS}`);

if (!STILLS_ONLY) {
  const n = Math.round(DURATION * FPS);
  const t0 = Date.now();
  for (let f = 0; f < n; f++) {
    await shot(f / FPS, join(frames, `f_${String(f).padStart(5, '0')}.png`));
    if (f % 60 === 0) console.log(`frame ${f}/${n}  (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
  }
  if (existsSync(OUT_MP4)) rmSync(OUT_MP4);
  execFileSync('ffmpeg', [
    '-loglevel', 'error', '-framerate', String(FPS), '-i', join(frames, 'f_%05d.png'),
    '-vf', 'scale=1280:720:flags=lanczos,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', '17',
    '-movflags', '+faststart', OUT_MP4,
  ], { stdio: 'inherit' });
  console.log(`video  → ${OUT_MP4}  (${n} frames, ${FPS} fps, ${DURATION} s)`);
}
ws.close();
cleanup();
process.exit(0);
