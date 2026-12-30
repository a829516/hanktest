// Post 32: blue USB-A ports — usually USB 3.x, about 10x the speed of USB 2.0; put storage there.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#1e5aa8', mid: '#3d8be0', light: '#e8f2ff' };
  const Q = '電腦上藍色的 USB-A 孔\n通常代表？', OPTS = ['USB 3.x，比較快', '只能充電', '專門接滑鼠'];

  const port = (c, x, y, col, s = 1) => {
    c.save(); c.translate(x, y); c.scale(s, s);
    rrect(c, -90, -40, 180, 80, 10, '#c8ced6', '#5f6b7a', 6);
    rrect(c, -70, -22, 140, 26, 6, col);
    c.restore();
  };

  // copying the same 4GB file through each port: the blue one finishes far sooner
  const race = {
    dur: 6.0, pops: [0.3, 1.2],
    draw(c, t) {
      bg(c, '#fffaf3', '#e8f2ff');
      title(c, '複製同一個 4GB 檔案', t, 0, 290, '#1e5aa8', 76);
      const lanes = [[520, '#18202b', 'USB 2.0（黑）', 0.09], [860, '#3d8be0', 'USB 3.x（藍）', 0.9]];
      lanes.forEach(([y, col, name, speed], i) => {
        port(c, 170, y, col);
        text(c, name, 300, y - 80, 46, '#18202b', 'left');
        const p = clamp(Math.max(0, t - 0.6) * speed / 2.2 * 2);
        rrect(c, 300, y - 30, 680, 60, 30, '#e4e8ee');
        if (p > 0) rrect(c, 300, y - 30, Math.max(60, 680 * p), 60, 30, col);
        text(c, p >= 1 ? '✅ 完成' : `${Math.round(p * 100)}%`, 640, y + 80, 44, p >= 1 ? '#1f9d55' : '#4a5566');
      });
      emoji(c, '🐢', 980, 440, 70); emoji(c, '🚀', 980, 780, 70);
      caption(c, '藍色孔常見約快 10 倍（示意）', t, 2.6);
    },
  };

  // match devices to ports: storage to blue, mouse/keyboard to black
  const match = {
    dur: 5.4, pops: [0.4, 1.4, 2.4],
    draw(c, t) {
      bg(c, '#fffaf3', '#e8f2ff');
      title(c, '插對孔，物盡其用', t, 0, 290, '#1e5aa8', 82);
      port(c, 300, 1000, '#3d8be0', 1.3); text(c, '藍色 3.x', 300, 1110, 44, '#1e5aa8');
      port(c, 780, 1000, '#18202b', 1.3); text(c, '黑色 2.0', 780, 1110, 44, '#18202b');
      const items = [[0.4, '💾', 300, '隨身碟'], [1.4, '🗄️', 300, '外接硬碟'], [2.4, '🖱️', 780, '滑鼠鍵盤']];
      items.forEach(([t0, e, tx, name], i) => {
        const k = ease(prog(t, t0, 0.8));
        if (k <= 0) return;
        const sx = 180 + i * 360, sy = 520;
        const x = lerp(sx, tx + (i === 1 ? 110 : i === 0 ? -110 : 0), k), y = lerp(sy, 830, k);
        emoji(c, e, x, y, 100);
        text(c, name, x, y + 90, 38, '#18202b', 'center', 900, 1 - k);
      });
      caption(c, '孔旁邊有「SS」也代表高速', t, 3.6);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('藍色 USB 孔', '藍色', '比較快是真的嗎？', '🔌'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 0, '藍色多半是 USB 3.x'),
      race, match,
      H.end('接隨身碟前看一下'),
    ],
  };
})();
