// Post 15: VRAM as a desk that fills up as resolution rises; rough sizing guide.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#1f7a4d', mid: '#38b277', light: '#e6f7ee' };
  const Q = '顯示卡的「VRAM」\n是什麼？', OPTS = ['顯示卡專用記憶體', '顯示卡的散熱風扇', '螢幕的更新率'];

  // an 8GB "desk": boxes of texture data pile up as resolution rises, then overflow
  const desk = {
    dur: 6.4, pops: [0.4, 1.8, 3.2, 3.8],
    draw(c, t) {
      bg(c, '#fffaf3', '#e6f7ee');
      title(c, 'VRAM ＝ 顯示卡的工作桌', t, 0, 290, '#1f7a4d', 74);
      const stages = [['1080p', 0.55], ['1440p', 0.85], ['4K', 1.2]];
      const i = Math.min(2, Math.floor(Math.max(0, t - 0.4) / 1.4));
      const [res, need] = stages[i];
      const p = ease(prog(t, 0.4 + i * 1.4, 0.6));
      const prev = i ? stages[i - 1][1] : 0, fill = lerp(prev, need, p);
      // desk with boxes
      rrect(c, 140, 900, 800, 40, 12, '#8b5a2b'); rrect(c, 180, 940, 30, 260, 8, '#8b5a2b'); rrect(c, 870, 940, 30, 260, 8, '#8b5a2b');
      const boxes = Math.round(fill * 16);
      for (let k = 0; k < boxes; k++) {
        const over = k >= 16 * 1.0;
        const col = k % 8, row = Math.floor(k / 8);
        let x = 200 + col * 90, y = 850 - row * 80;
        if (over) { x = 960 + (k - 16) * 20; y = 900 + ((t * 300 + k * 50) % 300); }
        emoji(c, '📦', x, y, 76, { rot: over ? t * 3 : 0 });
      }
      rrect(c, W / 2 - 140, 470, 280, 100, 30, '#1f7a4d'); text(c, res, W / 2, 522, 64, '#fff');
      // capacity bar
      rrect(c, 140, 1290, 800, 70, 35, '#e4e8ee');
      rrect(c, 140, 1290, Math.min(800, 800 * fill), 70, 35, fill > 1 ? '#e5484d' : '#38b277');
      text(c, '8GB VRAM（示意）', 540, 1400, 42, '#4a5566', 'center', 700);
      if (fill > 1) { emoji(c, '🐢', 900, 650, 110, { scale: back(prog(t, 3.6, 0.4)) }); text(c, '卡頓！', 900, 760, 50, '#e5484d'); }
      caption(c, '放不下就會卡頓、貼圖變糊', t, 4.0);
    },
  };

  const guide = {
    dur: 4.6, pops: [0.3, 0.7, 1.1],
    draw(c, t) {
      bg(c, '#fffaf3', '#e6f7ee');
      title(c, '大概要多少 VRAM？', t, 0, 290, '#1f7a4d', 80);
      text(c, '（以遊戲為主，依遊戲和設定而定）', W / 2, 380, 40, '#4a5566', 'center', 700, prog(t, 0.2));
      [['🖥️', '1080p', '8GB 起'], ['🖥️', '1440p', '12GB 左右較安心'], ['📺', '4K', '16GB 以上較安心']].forEach(([e, r, g], i) => pop(c, t, 0.3 + i * 0.4, s => {
        c.save(); c.translate(W / 2, 600 + i * 260); c.scale(s, s);
        rrect(c, -440, -100, 880, 200, 34, '#fff', '#c8ecd8', 8);
        emoji(c, e, -330, 0, 110); text(c, r, -200, -30, 64, '#1f7a4d', 'left'); text(c, g, -200, 50, 50, '#18202b', 'left', 700);
        c.restore();
      }));
      caption(c, '不夠用時，先把材質畫質調低', t, 2.0);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('顯示卡 VRAM', 'VRAM', '8GB 到底夠不夠？', '🎮'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 0, 'VRAM ＝ 顯示卡專用記憶體'),
      desk, guide,
      H.end('買顯示卡前看一下'),
    ],
  };
})();
