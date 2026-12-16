// Post 18: HDD rpm (spinning platters) and CMR vs SMR (shingled tracks).
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#b5303a', mid: '#e5585f', light: '#ffecec' };
  const Q = '硬碟「7200 rpm」\n代表什麼？', OPTS = ['每分鐘轉 7200 圈', '每秒讀 7200MB', '可用 7200 小時'];

  const platter = (c, x, y, r, ang, label, col) => {
    c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = '#c9ced6'; c.fill();
    for (let k = 1; k < 5; k++) { c.beginPath(); c.arc(x, y, r * k / 5, 0, 7); c.strokeStyle = '#aab2bd'; c.lineWidth = 3; c.stroke(); }
    c.beginPath(); c.arc(x, y, 26, 0, 7); c.fillStyle = '#5f6b7a'; c.fill();
    // a data block riding on the platter
    emoji(c, '📦', x + Math.cos(ang) * r * 0.7, y + Math.sin(ang) * r * 0.7, 56);
    // read head arm, fixed, pointing at angle 0
    c.save(); c.translate(x + r + 60, y + 40); c.rotate(-2.75);
    rrect(c, 0, -10, r * 0.95, 20, 10, col); c.restore();
    text(c, label, x, y + r + 60, 50, col);
  };

  // two platters spin at speeds proportional to 5400 vs 7200 (slowed down)
  const spin = {
    dur: 5.6, pops: [0.3, 1.0],
    draw(c, t) {
      bg(c, '#fffaf3', '#ffecec');
      title(c, 'rpm ＝ 每分鐘轉幾圈', t, 0, 290, '#b5303a', 80);
      text(c, '🐢 慢動作示意', W / 2, 380, 42, '#4a5566', 'center', 700, clamp(t * 2));
      const tt = Math.max(0, t - 0.3);
      platter(c, 300, 700, 165, tt * 5400 / 1500, '5400 轉', '#8a94a3');
      platter(c, 300, 1130, 165, tt * 7200 / 1500, '7200 轉', '#e5484d');
      text(c, '比較省電、安靜', 780, 700, 46, '#4a5566', 'center', 900, prog(t, 1.2));
      text(c, '資料轉到讀取頭', 780, 1100, 46, '#18202b', 'center', 900, prog(t, 1.6));
      text(c, '比較快 ⚡', 780, 1170, 50, '#e5484d', 'center', 900, prog(t, 1.8));
      caption(c, '轉越快，讀寫通常越快', t, 2.6);
    },
  };

  // CMR: separate tracks. SMR: overlapping tracks — rewriting one disturbs its neighbours.
  const tracks = {
    dur: 6.0, pops: [0.3, 1.6, 3.2],
    draw(c, t) {
      bg(c, '#fffaf3', '#ffecec');
      title(c, 'CMR 和 SMR 差在哪？', t, 0, 290, '#b5303a', 80);
      const a = prog(t, 0.3, 0.4);
      if (a > 0) {
        text(c, 'CMR：每條軌道分開', 80, 440, 50, '#18202b', 'left', 900, a);
        for (let k = 0; k < 5; k++) rrect(c, 80, 500 + k * 70, 920, 46, 10, k === 2 && t > 1.0 ? '#38b277' : '#8b9db3');
        if (t > 1.0) text(c, '只改中間那條就好 ✅', 80, 860, 42, '#1f9d55', 'left', 900);
      }
      const b = prog(t, 1.6, 0.4);
      if (b > 0) {
        text(c, 'SMR：軌道像屋瓦一樣疊著', 80, 920, 50, '#18202b', 'left', 900, b);
        const hit = t > 3.2;
        for (let k = 0; k < 6; k++) {
          const near = hit && k >= 2;
          rrect(c, 80 + k * 14, 980 + k * 44, 900, 70, 10, near ? (k === 2 ? '#38b277' : '#e5484d') : '#8b9db3', '#fffaf3', 4);
        }
        if (hit) text(c, '後面幾條也要重寫 😵', 960, 1290, 44, '#e5484d', 'right', 900, prog(t, 3.2, 0.3));
      }
      caption(c, 'SMR 大量寫入時可能變慢', t, 3.8);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('硬碟 7200 轉', '7200', '這個數字是什麼意思？', '💿'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 0, 'rpm ＝ 每分鐘轉速'),
      spin, tracks,
      H.end('買硬碟前看一下'),
    ],
  };
})();
