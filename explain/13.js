// Post 13: headphone impedance needs drive power; 20Hz–20kHz hearing range.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#1e5aa8', mid: '#3d8be0', light: '#e8f2ff' };
  const Q = '耳機阻抗 250Ω\n代表什麼？', OPTS = ['音質一定比較好', '需要比較大的推力', '比較耐摔'];

  const waves = (c, x, y, amp, col, t) => {
    for (let k = 0; k < 4; k++) {
      const r = 40 + ((t * 120 + k * 45) % 180);
      c.strokeStyle = col; c.lineWidth = 10; c.globalAlpha = clamp(amp * (1 - r / 220));
      c.beginPath(); c.arc(x, y, r * (0.4 + 0.6 * amp), -0.8, 0.8); c.stroke(); c.globalAlpha = 1;
    }
  };

  // same phone drives a 32Ω pair loudly, a 250Ω pair quietly — until an amp arrives
  const drive = {
    dur: 6.0, pops: [0.3, 1.0, 3.0],
    draw(c, t) {
      bg(c, '#fffaf3', '#e8f2ff');
      title(c, '阻抗越高，越難推', t, 0, 290, '#1e5aa8', 80);
      const amp = back(prog(t, 3.0, 0.6));
      [[620, '32Ω', 1], [1080, '250Ω', 0.25 + 0.75 * amp]].forEach(([y, label, loud], i) => {
        pop(c, t, 0.3 + i * 0.7, s => {
          emoji(c, '📱', 140, y, 110, { scale: s });
          c.strokeStyle = '#18202b'; c.lineWidth = 6; c.beginPath(); c.moveTo(200, y); c.lineTo(i && amp > 0 ? 330 : 470, y); c.stroke();
          if (i && amp > 0) { emoji(c, '🎚️', 400, y, 100, { scale: amp }); c.beginPath(); c.moveTo(450, y); c.lineTo(470, y); c.stroke(); }
          emoji(c, '🎧', 560, y, 150, { scale: s });
          text(c, label, 560, y + 110, 52, '#1e5aa8');
          waves(c, 660, y, loud * s, i ? '#e5484d' : '#38b277', t);
          text(c, loud > 0.8 ? '🔊 夠大聲' : '🔈 太小聲', 980, y + 110, 46, loud > 0.8 ? '#1f9d55' : '#e5484d', 'right', 900, s);
        });
      });
      caption(c, '高阻抗耳機，建議搭配耳擴', t, 3.4);
    },
  };

  // 20Hz–20kHz bar; the top end shrinks with age
  const range = {
    dur: 5.0, pops: [0.3, 2.2],
    draw(c, t) {
      bg(c, '#fffaf3', '#e8f2ff');
      title(c, '20Hz～20kHz 是什麼？', t, 0, 290, '#1e5aa8', 78);
      emoji(c, '👂', W / 2, 520, 160);
      const fill = ease(prog(t, 0.3, 1.4)), shrink = ease(prog(t, 2.2, 1.2));
      const x0 = 100, x1 = 980, w = (x1 - x0) * fill * (1 - 0.25 * shrink);
      const g = c.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, '#8b6cf0'); g.addColorStop(1, '#25a5ae');
      rrect(c, x0, 760, x1 - x0, 110, 55, '#e4e8ee'); rrect(c, x0, 760, Math.max(110, w), 110, 55, g);
      text(c, '20Hz 低音', x0, 920, 42, '#4a5566', 'left', 700); text(c, '20kHz 高音', x1, 920, 42, '#4a5566', 'right', 700);
      text(c, '大約是人耳聽得到的範圍', W / 2, 1060, 52, '#18202b', 'center', 900, prog(t, 1.2, 0.4));
      if (shrink > 0) { emoji(c, '👴', x0 + w + 40, 680, 90, { alpha: shrink }); text(c, '年紀越大，高音聽得越少', W / 2, 1180, 50, '#e5484d', 'center', 900, shrink); }
      caption(c, '規格寫到 40kHz，人耳也聽不到', t, 3.4);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('耳機 250Ω', '250Ω', '這個數字是什麼意思？', '🎧'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 1, '阻抗越高，需要越大推力'),
      drive, range,
      H.end('買耳機前看一下'),
    ],
  };
})();
