// Post 24: UPS VA vs W (power factor) and what a UPS actually does during an outage.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#1f7a4d', mid: '#38b277', light: '#e6f7ee' };
  const Q = 'UPS「1000VA」\n等於 1000W 嗎？', OPTS = ['一定等於', '不一定，要乘功率因數', 'VA 是重量'];

  // 1000VA × 0.6 ≈ 600W, then check two loads against it
  const convert = {
    dur: 6.0, pops: [0.3, 1.2, 2.6, 3.4],
    draw(c, t) {
      bg(c, '#fffaf3', '#e6f7ee');
      title(c, 'W ≈ VA × 功率因數', t, 0, 290, '#1f7a4d', 80);
      const s = ease(prog(t, 1.2, 0.8));
      const w = lerp(700, 420, s);
      rrect(c, W / 2 - w / 2, 420, w, 150, 30, s > 0.9 ? '#1f7a4d' : '#8a94a3');
      text(c, s > 0.9 ? '≈ 600W' : '1000VA', W / 2, 497, 80, '#fff');
      if (t > 0.6 && s < 0.9) text(c, '× 0.6', W / 2, 640, 64, '#e5484d', 'center', 900, prog(t, 0.6));
      // capacity line and two loads
      const cap = 600, scale = 0.9, baseY = 1320;
      c.setLineDash([20, 14]); c.strokeStyle = '#1f7a4d'; c.lineWidth = 8;
      const lineY = baseY - cap * scale;
      if (t > 2.4) { c.beginPath(); c.moveTo(120, lineY); c.lineTo(960, lineY); c.stroke(); text(c, 'UPS 上限 ≈ 600W', 120, lineY - 40, 40, '#1f7a4d', 'left'); }
      c.setLineDash([]);
      [[330, '🖥️ 文書電腦＋螢幕', 400], [750, '🎮 高階電競主機', 650]].forEach(([x, label, load], i) => {
        const p = ease(prog(t, 2.6 + i * 0.8, 0.6));
        const h = load * scale * p, ok = load <= cap;
        rrect(c, x - 110, baseY - h, 220, h, 16, ok ? '#38b277' : '#e5484d');
        text(c, label, x, baseY + 50, 38, '#18202b');
        if (p > 0.95) text(c, `${load}W ${ok ? '✅' : '❌'}`, x, baseY - h - 40, 50, ok ? '#1f9d55' : '#e5484d');
      });
      caption(c, '以產品標示的 W 為準', t, 4.2);
    },
  };

  // power cut: lights go out, the PC keeps running on battery long enough to save and shut down
  const outage = {
    dur: 5.6, pops: [0.3, 1.4, 3.6],
    draw(c, t) {
      const cut = t > 1.4;
      bg(c, cut ? '#2b2f36' : '#fffaf3', cut ? '#1d2129' : '#e6f7ee');
      title(c, cut ? '⚡ 停電了！' : '平常的時候…', t, 0, 290, cut ? '#ffd23f' : '#1f7a4d', 84);
      emoji(c, '💡', 200, 560, 120, { alpha: cut ? 0.15 : 1 });
      emoji(c, '🖥️', 620, 700, 220);
      rrect(c, 820, 620, 160, 200, 20, '#38b277'); text(c, 'UPS', 900, 720, 48, '#fff');
      if (cut) {
        const left = clamp(1 - (t - 1.4) / 3.5);
        rrect(c, 200, 1000, 680, 70, 35, '#3a3f48'); rrect(c, 200, 1000, 680 * left, 70, 35, left > 0.3 ? '#38b277' : '#e5484d');
        text(c, '🔋 UPS 電池撐著', 540, 960, 46, '#fff');
        text(c, t > 3.6 ? '✅ 已存檔、安全關機' : '💾 趕快存檔…', 540, 1180, 56, t > 3.6 ? '#7be0a5' : '#ffd23f');
      }
      caption(c, 'UPS 是撐到你安全關機', t, 3.6);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('UPS 1000VA', '1000VA', '能接多少瓦的電腦？', '🔌'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 1, 'W ≈ VA × 功率因數'),
      convert, outage,
      H.end('買 UPS 前看一下'),
    ],
  };
})();
