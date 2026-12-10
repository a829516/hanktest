// Post 12: chip process "nm" — denser transistors in the same area, and what's inside a phone SoC.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#5b3cc4', mid: '#8b6cf0', light: '#f0ebff' };
  const Q = '晶片製程「奈米」\n數字越小代表？', OPTS = ['晶片越便宜', '電晶體越小、通常更省電', '手機越小'];

  // same chip area, grid gets denser as nm shrinks
  const dense = {
    dur: 5.6, pops: [0.3, 1.6, 2.9],
    draw(c, t) {
      bg(c, '#fffaf3', '#f0ebff');
      title(c, '同樣大小，塞進更多電晶體', t, 0, 290, '#5b3cc4', 70);
      const steps = [['7nm', 6], ['5nm', 9], ['3nm', 13]];
      const i = Math.min(2, Math.floor(Math.max(0, t - 0.3) / 1.3));
      const [label, n] = steps[i];
      const p = back(prog(t, 0.3 + i * 1.3, 0.4));
      const size = 600, x0 = W / 2 - size / 2, y0 = 470;
      rrect(c, x0 - 30, y0 - 30, size + 60, size + 60, 30, '#18202b');
      for (let k = 0; k < 14; k++) { // chip pins
        rrect(c, x0 + 10 + k * 42, y0 - 70, 16, 40, 4, '#c9a227'); rrect(c, x0 + 10 + k * 42, y0 + size + 30, 16, 40, 4, '#c9a227');
      }
      const cell = size / n;
      for (let r = 0; r < n; r++) for (let q = 0; q < n; q++) {
        const s = cell * 0.7 * p;
        rrect(c, x0 + q * cell + (cell - s) / 2, y0 + r * cell + (cell - s) / 2, s, s, Math.min(8, s / 4), '#8b6cf0');
      }
      rrect(c, W / 2 - 150, 1180, 300, 110, 34, '#5b3cc4'); text(c, label, W / 2, 1236, 72, '#fff');
      text(c, '（示意圖：越來越密）', W / 2, 1360, 46, '#4a5566', 'center', 700);
      caption(c, '通常更省電、效能更好', t, 3.2);
    },
  };

  // the SoC lights up zone by zone
  const soc = {
    dur: 5.6, pops: [0.4, 1.1, 1.8, 2.5],
    draw(c, t) {
      bg(c, '#fffaf3', '#f0ebff');
      title(c, '一顆手機晶片，裡面有…', t, 0, 290, '#5b3cc4', 72);
      const zones = [['⚙️', 'CPU', '開 App、打字', '#3d8be0'], ['🎮', 'GPU', '玩遊戲、畫面', '#38b277'], ['🤖', 'NPU', '拍照美化、AI', '#e5484d'], ['📶', '基頻', '上網、通話', '#f08c3a']];
      const x0 = 160, y0 = 450, s = 380;
      rrect(c, x0 - 20, y0 - 20, s * 2 + 40, s * 2 + 40, 30, '#18202b');
      zones.forEach(([e, name, desc, col], i) => {
        const x = x0 + (i % 2) * s, y = y0 + Math.floor(i / 2) * s;
        const on = prog(t, 0.4 + i * 0.7, 0.3);
        rrect(c, x + 10, y + 10, s - 20, s - 20, 24, on > 0 ? col : '#2f3540');
        emoji(c, e, x + s / 2, y + s / 2 - 50, 120, { scale: 0.7 + 0.3 * back(on), alpha: 0.4 + 0.6 * on });
        text(c, name, x + s / 2, y + s / 2 + 60, 58, '#fff', 'center', 900, 0.5 + 0.5 * on);
        text(c, desc, x + s / 2, y + s / 2 + 125, 38, '#fff', 'center', 700, on);
      });
      caption(c, '跑分不是一切，散熱也很重要', t, 3.4);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('手機晶片 3 奈米', '3 奈米', '數字越小越好嗎？', '📱'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 1, '電晶體更小，同面積塞更多'),
      dense, soc,
      H.end('買手機前看一下'),
    ],
  };
})();
