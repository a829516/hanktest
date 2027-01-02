// Post 35: Mesh Wi-Fi — several nodes cover the home as one network; your phone hops to the nearest node.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#1e5aa8', mid: '#3d8be0', light: '#e8f2ff' };
  const Q = '「Mesh 網狀路由」\n是什麼？', OPTS = ['多台串成同一個網路', '更快的網路線', '一種 5G 手機'];

  const house = (c) => {
    rrect(c, 90, 430, 900, 760, 20, '#fff', '#18202b', 10);
    c.strokeStyle = '#18202b'; c.lineWidth = 8;
    c.beginPath(); c.moveTo(540, 430); c.lineTo(540, 720); c.moveTo(540, 880); c.lineTo(540, 1190); c.moveTo(90, 810); c.lineTo(380, 810); c.moveTo(700, 810); c.lineTo(990, 810); c.stroke();
  };
  const wave = (c, x, y, r, col, a) => { c.save(); c.globalAlpha = a; c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = col; c.fill(); c.restore(); };

  // one router leaves far rooms dark; adding nodes fills the house
  const cover = {
    dur: 6.0, pops: [0.3, 2.6, 3.2],
    draw(c, t) {
      bg(c, '#fffaf3', '#e8f2ff');
      title(c, '一台不夠，就多放幾台', t, 0, 290, '#1e5aa8', 74);
      house(c);
      const nodes = [[240, 560, 0.3], [820, 1060, 2.6], [820, 560, 3.2]];
      c.save(); c.beginPath(); c.rect(90, 430, 900, 760); c.clip();
      nodes.forEach(([x, y, t0]) => { const k = ease(prog(t, t0, 0.8)); if (k > 0) wave(c, x, y, 420 * k, '#3d8be0', 0.22); });
      c.restore();
      nodes.forEach(([x, y, t0]) => pop(c, t, t0, s => { rrect(c, x - 45, y - 45, 90, 90, 22, '#1e5aa8'); emoji(c, '📶', x, y, 56, { scale: s }); }));
      if (t < 2.6) emoji(c, '😣', 820, 1060, 90, { alpha: prog(t, 1.2) });
      if (t < 2.6 && t > 1.2) text(c, '收訊死角', 820, 1150, 40, '#e5484d');
      caption(c, '覆蓋範圍變大，死角變少', t, 4.0);
    },
  };

  // walking through the house: the phone switches to the nearest node, same Wi-Fi name
  const roam = {
    dur: 5.6, pops: [0.3],
    draw(c, t) {
      bg(c, '#fffaf3', '#e8f2ff');
      title(c, '走到哪，自動連最近的', t, 0, 290, '#1e5aa8', 74);
      house(c);
      const nodes = [[240, 560], [820, 560], [820, 1060]];
      const path = [[240, 680], [540, 800], [820, 990]];
      const u = clamp((t - 0.4) / 3.6), seg = u < 0.55 ? 0 : 1, f = seg === 0 ? u / 0.55 : (u - 0.55) / 0.45;
      const px = lerp(path[seg][0], path[seg + 1][0], f), py = lerp(path[seg][1], path[seg + 1][1], f);
      let best = 0, bd = 1e9; nodes.forEach(([x, y], i) => { const d = Math.hypot(x - px, y - py); if (d < bd) { bd = d; best = i; } });
      nodes.forEach(([x, y], i) => { rrect(c, x - 45, y - 45, 90, 90, 22, i === best ? '#1e5aa8' : '#9aa4b1'); emoji(c, '📶', x, y, 56); });
      c.strokeStyle = '#38b277'; c.lineWidth = 8; c.setLineDash([14, 10]); c.beginPath(); c.moveTo(px, py); c.lineTo(nodes[best][0], nodes[best][1]); c.stroke(); c.setLineDash([]);
      emoji(c, '🚶', px, py, 90);
      rrect(c, 290, 1230, 500, 80, 40, '#fff', '#c8d8ee', 6); text(c, '📶 同一個 Wi-Fi 名稱', W / 2, 1270, 40, '#18202b');
      caption(c, '不用自己切換網路', t, 4.0);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('Mesh 網狀路由', 'Mesh', '家裡 Wi-Fi 死角多？', '📶'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 0, '多台節點串成同一個網路'),
      cover, roam,
      H.end('買路由器前看一下'),
    ],
  };
})();
