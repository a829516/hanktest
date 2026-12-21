// Browser-side helpers for animated explainer Reels (canvas 1080x1920).
// Each post's explain/NN.js sets window.SPEC = { theme, scenes: [{ dur, pops?, draw(c, t, d) }] }.
window.H = (() => {
  const W = 1080, HH = 1920, FONT = "'Noto Sans TC', sans-serif";
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const ease = p => 1 - Math.pow(1 - clamp(p), 3);
  const back = p => { p = clamp(p); const k = 1.70158; return 1 + (k + 1) * Math.pow(p - 1, 3) + k * Math.pow(p - 1, 2); };
  const lerp = (a, b, p) => a + (b - a) * p;
  const prog = (t, start, len = 0.45) => clamp((t - start) / len);

  function bg(c, top, bottom) {
    const g = c.createLinearGradient(0, 0, 0, HH);
    g.addColorStop(0, top); g.addColorStop(1, bottom);
    c.fillStyle = g; c.fillRect(0, 0, W, HH);
  }
  function rrect(c, x, y, w, h, r, fill, stroke, lw = 6) {
    c.beginPath(); c.roundRect(x, y, w, h, r);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
  }
  function text(c, s, x, y, size, color = '#fff', align = 'center', weight = 900, alpha = 1) {
    c.save(); c.globalAlpha *= alpha; c.font = `${weight} ${size}px ${FONT}`; c.textAlign = align; c.textBaseline = 'middle';
    c.fillStyle = color; c.fillText(s, x, y); c.restore();
  }
  function emoji(c, e, x, y, size, { rot = 0, scale = 1, alpha = 1 } = {}) {
    c.save(); c.globalAlpha *= alpha; c.translate(x, y); c.rotate(rot); c.scale(scale, scale);
    c.font = `${size}px 'Noto Color Emoji', sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(e, 0, 0); c.restore();
  }
  function pop(c, t, start, fn, len = 0.45) {  // scale-in wrapper around a draw fn centred at (0,0)
    const p = prog(t, start, len); if (p <= 0) return 0;
    const s = 0.3 + 0.7 * back(p);
    c.save(); c.globalAlpha *= clamp(p * 2); fn(s); c.restore(); return p;
  }
  function caption(c, s, t, start = 0.2, color = '#18202b') {
    const p = ease(prog(t, start, 0.35)); if (p <= 0) return;
    c.save(); c.globalAlpha = p; c.font = `900 66px ${FONT}`;
    const w = Math.min(980, c.measureText(s).width + 90), y = 1560 + (1 - p) * 40;
    rrect(c, (W - w) / 2, y - 62, w, 124, 40, '#ffd23f');
    text(c, s, W / 2, y + 2, 66, color); c.restore();
  }
  function title(c, s, t, start = 0, y = 300, color = '#fff', size = 84) {
    const p = ease(prog(t, start, 0.35)); if (p <= 0) return;
    text(c, s, W / 2, y - (1 - p) * 30, size, color, 'center', 900, p);
  }
  function confetti(c, t) {
    for (let k = 0; k < 70; k++) {
      const e = t - 0.05; if (e < 0 || e > 2.2) return;
      const x = (k * 137) % W + ((k * 53) % 21 - 10) * 18 * e;
      const y = 1300 + (-1000 - (k * 71) % 700) * e + 1000 * e * e;
      c.save(); c.translate(x, y); c.rotate(k + e * 8);
      c.fillStyle = ['#ffd23f', '#e5484d', '#1f9d55', '#3d8be0', '#8b6cf0'][k % 5];
      c.fillRect(-11, -17, 22, 34); c.restore();
    }
  }

  // ---------- reusable scenes ----------
  const hook = (big, highlight, sub, art) => ({
    dur: 2.0, pops: [0.1, 0.9],
    draw(c, t) {
      const th = window.SPEC.theme; bg(c, th.dark, th.mid);
      pop(c, t, 0.0, s => emoji(c, art, W / 2, 560, 300, { scale: s, rot: (1 - s) * -0.4 }));
      const p = ease(prog(t, 0.25, 0.4));
      c.save(); c.globalAlpha = p; c.font = `900 120px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
      const full = big, i = full.indexOf(highlight);
      const pre = full.slice(0, i), post = full.slice(i + highlight.length);
      const wPre = c.measureText(pre).width, wHi = c.measureText(highlight).width, wPost = c.measureText(post).width;
      let x = W / 2 - (wPre + wHi + wPost) / 2; c.textAlign = 'left';
      c.fillStyle = '#fff'; c.fillText(pre, x, 960); x += wPre;
      const glow = prog(t, 0.9, 0.3), sc = 1 + 0.35 * Math.sin(Math.PI * glow);
      c.save(); c.translate(x + wHi / 2, 960); c.scale(sc, sc); c.fillStyle = '#ffd23f'; c.textAlign = 'center'; c.fillText(highlight, 0, 0); c.restore();
      x += wHi; c.fillStyle = '#fff'; c.fillText(post, x, 960); c.restore();
      title(c, sub, t, 1.0, 1150, '#fff', 72);
      pop(c, t, 1.3, s => { c.save(); c.translate(820, 360); c.rotate(0.14 + 0.06 * Math.sin(t * 9)); c.scale(s, s); rrect(c, -190, -55, 380, 110, 24, '#ffd23f'); text(c, '90% 的人答錯', 0, 2, 50, '#18202b'); c.restore(); });
    },
  });
  const quiz = (q, opts) => ({
    dur: 4.2, pops: [0.3, 0.55, 0.8, 1.2, 2.2, 3.2],
    draw(c, t) {
      bg(c, '#fffaf3', '#f3ecff'); const th = window.SPEC.theme;
      title(c, '🤔 先猜猜看', t, 0, 300, th.dark, 56);
      q.split('\n').forEach((l, i) => title(c, l, t, 0.1, 440 + i * 100, '#18202b', 80));
      opts.forEach((o, i) => pop(c, t, 0.3 + i * 0.25, s => {
        c.save(); c.translate(W / 2, 760 + i * 190); c.scale(s, s);
        rrect(c, -460, -75, 920, 150, 36, '#fff', th.light, 8);
        c.beginPath(); c.arc(-370, 0, 48, 0, 7); c.fillStyle = th.dark; c.fill();
        text(c, 'ABC'[i], -370, 3, 52, '#fff'); text(c, o, -290, 3, 56, '#18202b', 'left', 700); c.restore();
      }));
      const e = t - 1.2; if (e >= 0 && e < 3) {
        const k = Math.floor(e), s = 1.25 - 0.25 * ease(e - k);
        c.save(); c.translate(W / 2, 1420); c.scale(s, s); c.beginPath(); c.arc(0, 0, 120, 0, 7); c.fillStyle = '#e5484d'; c.fill();
        text(c, String(3 - k), 0, 6, 150, '#fff'); c.restore();
      }
    },
  });
  const answer = (q, opts, a, why) => ({
    dur: 3.2, pops: [0.2],
    draw(c, t) {
      bg(c, '#fffaf3', '#eafaf0'); const th = window.SPEC.theme;
      title(c, '✅ 答案是', t, 0, 300, '#1f9d55', 56);
      q.split('\n').forEach((l, i) => text(c, l, W / 2, 440 + i * 100, 80, '#18202b'));
      opts.forEach((o, i) => {
        const ok = i === a, p = ok ? back(prog(t, 0.1, 0.5)) : 1;
        c.save(); c.translate(W / 2, 760 + i * 190); c.globalAlpha = ok ? 1 : 1 - 0.6 * prog(t, 0.1);
        c.scale(ok ? 1 + 0.08 * p : 1, ok ? 1 + 0.08 * p : 1);
        rrect(c, -460, -75, 920, 150, 36, ok ? '#eafaf0' : '#fff', ok ? '#1f9d55' : th.light, 8);
        c.beginPath(); c.arc(-370, 0, 48, 0, 7); c.fillStyle = ok ? '#1f9d55' : th.dark; c.fill();
        text(c, 'ABC'[i], -370, 3, 52, '#fff'); text(c, o, -290, 3, 56, '#18202b', 'left', 700);
        if (ok) text(c, '✔', 400, 3, 80, '#1f9d55'); c.restore();
      });
      caption(c, why, t, 0.6);
      confetti(c, t);
    },
  });
  const end = (save) => ({
    dur: 2.4, pops: [0.1],
    draw(c, t) {
      const th = window.SPEC.theme; bg(c, th.dark, th.mid);
      pop(c, t, 0, s => emoji(c, '🔖', W / 2, 640, 260, { scale: s, rot: Math.sin(t * 6) * 0.08 }));
      title(c, '收藏起來', t, 0.2, 960, '#fff', 110);
      title(c, save, t, 0.35, 1100, '#ffd23f', 76);
      title(c, '你猜對了嗎？留言 A / B / C', t, 0.6, 1300, '#fff', 54);
      title(c, '📤 傳給需要的朋友', t, 0.7, 1370, '#ffd23f', 50);
      title(c, '追蹤 @fuhao.decoded', t, 0.8, 1460, '#fff', 54);
    },
  });

  return { W, HH, clamp, ease, back, lerp, prog, bg, rrect, text, emoji, pop, caption, title, confetti, hook, quiz, answer, end };
})();
