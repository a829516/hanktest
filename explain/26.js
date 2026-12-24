// Post 26: why phones offer an 80% charge limit — battery stress rises near full charge and with heat.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#1f7a4d', mid: '#38b277', light: '#e6f7ee' };
  const Q = '手機「充電上限 80%」\n主要是為了？', OPTS = ['充比較快', '減緩電池老化', '省電費'];

  // charge climbs 0→100; the stress gauge stays low, then jumps after 80%
  const stress = {
    dur: 6.0, pops: [0.3, 2.6, 3.6],
    draw(c, t) {
      bg(c, '#fffaf3', '#e6f7ee');
      title(c, '電池什麼時候最「累」？', t, 0, 290, '#1f7a4d', 78);
      const lvl = clamp((t - 0.4) / 3.0);
      const pct = Math.round(lvl * 100);
      // battery body
      rrect(c, 170, 470, 300, 620, 40, '#fff', '#18202b', 12); rrect(c, 270, 430, 100, 40, 12, '#18202b');
      const fh = 580 * lvl;
      rrect(c, 190, 1070 - fh, 260, fh, 26, pct > 80 ? '#f08c3a' : '#38b277');
      text(c, `${pct}%`, 320, 780, 80, '#18202b');
      emoji(c, '⚡', 320, 1150, 70);
      // stress gauge
      const s = lvl < 0.8 ? lvl * 0.35 : 0.28 + (lvl - 0.8) / 0.2 * 0.72;
      text(c, '電池壓力', 790, 460, 50, '#18202b');
      rrect(c, 700, 520, 180, 560, 30, '#e4e8ee');
      rrect(c, 700, 1080 - 560 * s, 180, 560 * s, 30, s > 0.5 ? '#e5484d' : '#ffd23f');
      c.setLineDash([16, 12]); c.strokeStyle = '#18202b'; c.lineWidth = 5; c.beginPath(); c.moveTo(150, 1070 - 580 * 0.8); c.lineTo(490, 1070 - 580 * 0.8); c.stroke(); c.setLineDash([]);
      text(c, '80%', 520, 1070 - 580 * 0.8, 40, '#18202b', 'left');
      if (lvl > 0.85) emoji(c, '😫', 790, 1150, 90, { scale: back(prog(t, 3.0, 0.4)) });
      caption(c, '80% 以上壓力變大（示意）', t, 3.6);
    },
  };

  // heat makes it worse: gaming while charging
  const heat = {
    dur: 5.0, pops: [0.3, 1.4, 2.6],
    draw(c, t) {
      bg(c, '#fffaf3', '#e6f7ee');
      title(c, '最傷電池的組合', t, 0, 290, '#1f7a4d', 84);
      [[300, '🔌', '充電中'], [540, '🎮', '玩遊戲'], [780, '🌡️', '溫度高']].forEach(([x, e, s], i) => pop(c, t, 0.3 + i * 0.5, k => {
        c.save(); c.translate(x, 620); c.scale(k, k);
        c.beginPath(); c.arc(0, 0, 110, 0, 7); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = '#c8ecd8'; c.lineWidth = 8; c.stroke();
        emoji(c, e, 0, -10, 100); c.restore();
        text(c, s, x, 780, 44, '#18202b', 'center', 900, k);
        if (i < 2) text(c, '＋', x + 120, 620, 70, '#e5484d', 'center', 900, k);
      }));
      pop(c, t, 2.6, s => { c.save(); c.translate(W / 2, 1060); c.scale(s, s); rrect(c, -330, -90, 660, 180, 40, '#e5484d'); text(c, '電池老化加速 📉', 0, 4, 64, '#fff'); c.restore(); });
      caption(c, '別整晚充滿、少邊充邊玩', t, 3.0);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('充電上限 80%', '80%', '為什麼手機有這個選項？', '🔋'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 1, '減緩電池老化'),
      stress, heat,
      H.end('充電前看一下'),
    ],
  };
})();
