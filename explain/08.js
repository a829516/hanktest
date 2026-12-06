// Post 08: aperture f-number and shutter speed, shown with a lens iris and a photo preview.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#c4541a', mid: '#f08c3a', light: '#fff0e3' };
  const Q = 'f/1.8 和 f/4\n哪個光圈比較大？', OPTS = ['f/1.8', 'f/4', '一樣大'];

  // f-number sweeps f/16 → f/1.8: the hole opens, more light, background gets blurrier
  const iris = {
    dur: 6.0, pops: [0.3, 3.4],
    draw(c, t) {
      bg(c, '#fffaf3', '#fff0e3');
      title(c, 'f 數字越小，洞越大', t, 0, 290, '#c4541a', 80);
      const p = ease(prog(t, 0.6, 2.6));
      const stops = [16, 11, 8, 5.6, 4, 2.8, 2, 1.8];
      const f = stops[Math.min(stops.length - 1, Math.floor(p * stops.length))];
      // lens with iris opening
      const cx = W / 2, cy = 640, R = 220, open = lerp(40, 190, p);
      c.beginPath(); c.arc(cx, cy, R + 30, 0, 7); c.fillStyle = '#18202b'; c.fill();
      c.beginPath(); c.arc(cx, cy, R, 0, 7); c.fillStyle = '#3a3f48'; c.fill();
      c.save(); c.beginPath(); c.arc(cx, cy, open, 0, 7); c.fillStyle = '#fff6d8'; c.shadowColor = '#ffd23f'; c.shadowBlur = 60 * p; c.fill(); c.restore();
      for (let k = 0; k < 8; k++) { // blade edges
        const a = k * Math.PI / 4 + p;
        c.strokeStyle = '#5a606b'; c.lineWidth = 6; c.beginPath();
        c.moveTo(cx + Math.cos(a) * open, cy + Math.sin(a) * open); c.lineTo(cx + Math.cos(a + 0.9) * R, cy + Math.sin(a + 0.9) * R); c.stroke();
      }
      rrect(c, cx - 140, cy + 280, 280, 100, 30, '#c4541a'); text(c, `f/${f}`, cx, cy + 332, 64, '#fff');
      // photo preview: subject sharp, background blurs as the aperture opens
      rrect(c, 140, 1060, 800, 400, 24, '#cfe8ff');
      c.save(); c.beginPath(); c.roundRect(140, 1060, 800, 400, 24); c.clip();
      c.filter = `blur(${Math.round(p * 14)}px)`;
      ['🌳', '🏠', '🌳', '🌲'].forEach((e, i) => emoji(c, e, 230 + i * 210, 1220, 150));
      c.filter = 'none'; emoji(c, '🧑', 540, 1330, 230); c.restore();
      caption(c, '光圈大：比較亮、背景比較模糊', t, 3.4);
    },
  };

  // shutter speed: slow shutter smears motion, fast shutter freezes it
  const shutter = {
    dur: 5.0, pops: [0.3, 1.2, 2.6],
    draw(c, t) {
      bg(c, '#fffaf3', '#fff0e3');
      title(c, '快門越快，越能凍結動作', t, 0, 290, '#c4541a', 72);
      const frames = [[560, '1/30 秒', true], [1060, '1/1000 秒', false]];
      frames.forEach(([y, label, smear], i) => pop(c, t, 0.3 + i * 0.9, s => {
        c.save(); c.translate(W / 2, y); c.scale(s, s);
        rrect(c, -400, -190, 800, 380, 24, '#e9f6e3', '#18202b', 10);
        const x = -150 + ((t * 120) % 200);
        if (smear) for (let k = 6; k >= 1; k--) emoji(c, '🐕', x - k * 28, 20, 170, { alpha: 0.12 });
        emoji(c, '🐕', x, 20, 170);
        rrect(c, -390, -180, 260, 80, 20, '#18202b'); text(c, label, -260, -138, 44, '#fff');
        text(c, smear ? '糊掉 😵' : '清楚 😎', 300, -138, 44, smear ? '#e5484d' : '#1f9d55', 'center');
        c.restore();
      }));
      caption(c, '拍動作、寵物，快門要快', t, 2.6);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('鏡頭 f/1.8', 'f/1.8', '這個數字是好還是壞？', '📷'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 0, 'f 值越小，光圈越大'),
      iris, shutter,
      H.end('買相機手機前看一下'),
    ],
  };
})();
