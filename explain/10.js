// Post 10: M.2 is a shape, NVMe/SATA is the road — plus a copy-speed race.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#b5303a', mid: '#e5585f', light: '#ffecec' };
  const Q = 'M.2 的 SSD\n一定是 NVMe 嗎？', OPTS = ['一定是', '不一定，也有 SATA 的', 'M.2 就是 SATA'];

  const stick = (c, x, y, label, col) => {
    rrect(c, x - 220, y - 55, 440, 110, 12, '#1d2a3a');
    for (let k = 0; k < 3; k++) rrect(c, x - 180 + k * 120, y - 35, 90, 70, 8, '#3a4656');
    rrect(c, x + 200, y - 40, 30, 80, 4, '#d4af37');
    rrect(c, x - 120, y + 70, 240, 70, 35, col); text(c, label, x, y + 106, 44, '#fff');
  };

  // two identical-looking sticks, then each drives on its own road
  const roads = {
    dur: 5.6, pops: [0.3, 1.8, 2.6],
    draw(c, t) {
      bg(c, '#fffaf3', '#ffecec');
      title(c, 'M.2 只是「外型」', t, 0, 290, '#b5303a', 84);
      const lanes = [[620, 'SATA', '#8a94a3', 1], [1080, 'NVMe', '#e5484d', 6.5]];
      lanes.forEach(([y, label, col, speed], i) => {
        pop(c, t, 0.3, s => { c.save(); c.translate(W / 2, y - 120); c.scale(s, s); stick(c, 0, 0, `M.2 ${label}`, col); c.restore(); });
        const r = prog(t, 1.8 + i * 0.4, 0.4); if (r <= 0) return;
        c.save(); c.globalAlpha = r;
        rrect(c, 60, y + 70, 960, i ? 150 : 70, 16, i ? '#2b2f36' : '#b7a58a');
        if (i) for (let k = 0; k < 14; k++) rrect(c, 80 + k * 70, y + 141, 36, 8, 4, '#ffd23f');
        const x = 80 + ((t - 1.8) * 90 * speed) % 900;
        emoji(c, i ? '🏎️' : '🚜', x, y + (i ? 145 : 105), i ? 90 : 70);
        text(c, i ? '高速公路' : '小路', 1000, y + (i ? 40 : 40), 40, col, 'right', 900);
        c.restore();
      });
      caption(c, '外型一樣，速度差好幾倍', t, 2.8);
    },
  };

  // copy a 10GB movie: time ∝ 10000 / MB/s, compressed so the race fits on screen
  const race = {
    dur: 6.0, pops: [0.3, 1.0, 1.5, 3.2],
    draw(c, t) {
      bg(c, '#fffaf3', '#ffecec');
      title(c, '複製 10GB 影片要多久？', t, 0, 290, '#b5303a', 76);
      emoji(c, '🎬', W / 2, 410, 90);
      const rows = [['傳統硬碟', 150, '#8a94a3'], ['SATA SSD', 550, '#3d8be0'], ['PCIe 3.0', 3500, '#38b277'], ['PCIe 4.0', 7000, '#e5484d']];
      const T = Math.max(0, t - 0.6);
      rows.forEach(([name, mbps, col], i) => {
        const y = 600 + i * 210, secs = 10000 / mbps;
        const shown = Math.min(secs, Math.pow(T, 2.2) * 6);  // accelerated clock
        const p = shown / secs;
        text(c, name, 80, y - 50, 46, '#18202b', 'left');
        rrect(c, 80, y, 920, 70, 35, '#e4e8ee'); rrect(c, 80, y, Math.max(70, 920 * p), 70, 35, col);
        text(c, p >= 1 ? `✅ 約 ${secs < 10 ? secs.toFixed(1) : Math.round(secs)} 秒` : `${Math.floor(p * 100)}%`, 990, y - 50, 44, p >= 1 ? col : '#4a5566', 'right');
      });
      caption(c, 'NVMe 比 SATA 快 6～10 倍以上', t, 3.6);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('M.2 = NVMe？', 'NVMe', 'M.2 一定是 NVMe 嗎？', '💽'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 1, 'M.2 是外型，NVMe／SATA 是傳輸方式'),
      roads, race,
      H.end('買 SSD 前看一下'),
    ],
  };
})();
