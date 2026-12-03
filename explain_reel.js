// Render an animated explainer Reel from explain/NN.js (canvas animation) + original music.
// Usage: node explain_reel.js 05   -> 05/reel.mp4
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');

const FPS = 30;
const post = process.argv[2];
const lib = fs.readFileSync(path.join(__dirname, 'explain', 'lib.js'), 'utf8');
const spec = fs.readFileSync(path.join(__dirname, 'explain', `${post}.js`), 'utf8');

const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@500;700;900&display=swap" rel="stylesheet">
<style>html,body{margin:0;background:#000}canvas{display:block}</style></head>
<body><canvas id="cv" width="1080" height="1920"></canvas>
<script>${lib}</script><script>${spec}</script>
<script>
const c = document.getElementById('cv').getContext('2d');
const scenes = window.SPEC.scenes; let acc = 0; const starts = [], pops = [];
scenes.forEach(s => { starts.push(acc); (s.pops || []).forEach(p => pops.push(+(acc + p).toFixed(2))); acc += s.dur; });
window.TOTAL = acc; window.POPS = pops;
window.renderAt = (T) => {
  let i = scenes.length - 1; while (i > 0 && T < starts[i]) i--;
  const t = T - starts[i], s = scenes[i];
  c.save(); c.clearRect(0, 0, 1080, 1920);
  const inP = H.ease(H.clamp(t / 0.25));  // quick zoom-in transition
  if (i > 0) { c.translate(540, 960); c.scale(0.94 + 0.06 * inP, 0.94 + 0.06 * inP); c.translate(-540, -960); }
  s.draw(c, t, s.dur); c.restore();
  // progress bar + handle
  c.fillStyle = '#e5484d'; c.fillRect(0, 0, 1080 * T / window.TOTAL, 12);
  if (i > 0 && i < scenes.length - 1) { H.rrect(c, 330, 90, 420, 76, 38, 'rgba(24,32,43,.85)'); H.text(c, '@fuhao.decoded', 540, 130, 42, '#fff'); }
};
</script></body></html>`;

(async () => {
  const frames = fs.mkdtempSync(path.join(os.tmpdir(), 'explain-'));
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.setContent(html, { waitUntil: 'networkidle' });
  await p.evaluate(async () => { await document.fonts.load("900 80px 'Noto Sans TC'"); await document.fonts.load("700 80px 'Noto Sans TC'"); await document.fonts.ready; });
  const total = await p.evaluate(() => window.TOTAL);
  const pops = await p.evaluate(() => window.POPS);
  const n = Math.ceil(total * FPS);
  const cv = await p.$('#cv');
  for (let f = 0; f < n; f++) {
    await p.evaluate(T => window.renderAt(T), f / FPS);
    await cv.screenshot({ path: path.join(frames, String(f).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 88 });
  }
  await b.close();
  const wav = path.join(frames, 'music.wav');
  execFileSync('python3', [path.join(__dirname, 'music.py'), wav, String(total), pops.join(',')]);
  const out = path.join(__dirname, post, 'reel.mp4');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(frames, '%05d.jpg'), '-i', wav,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '-shortest', '-movflags', '+faststart', out]);
  fs.rmSync(frames, { recursive: true, force: true });
  console.log(out, total.toFixed(1) + 's');
})();
