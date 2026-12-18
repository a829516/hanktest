// Post 20: mouse DPI (same hand movement, different cursor travel) and polling rate.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#5b3cc4', mid: '#8b6cf0', light: '#f0ebff' };
  const Q = '滑鼠的「DPI」\n越高代表？', OPTS = ['游標跑更遠', '滑鼠越耐用', '點擊越快'];

  const cursor = (c, x, y) => {
    c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 60); c.lineTo(x + 16, y + 46); c.lineTo(x + 30, y + 72); c.lineTo(x + 40, y + 66); c.lineTo(x + 27, y + 42); c.lineTo(x + 46, y + 42); c.closePath();
    c.fillStyle = '#fff'; c.fill(); c.strokeStyle = '#18202b'; c.lineWidth = 4; c.stroke();
  };

  // the hand moves the same 1 inch; the cursor travels farther at higher DPI
  const travel = {
    dur: 5.4, pops: [0.3, 1.0],
    draw(c, t) {
      bg(c, '#fffaf3', '#f0ebff');
      title(c, '手移動一樣的距離…', t, 0, 290, '#5b3cc4', 76);
      const p = ease(prog(t, 0.8, 1.6));
      [[560, '800 DPI', 0.25, '#38b277'], [1040, '3200 DPI', 1.0, '#e5484d']].forEach(([y, label, k, col]) => {
        rrect(c, 80, y - 140, 920, 200, 20, '#2b2f36');
        cursor(c, 120 + 780 * k * p, y - 110);
        text(c, label, 80, y - 175, 46, col, 'left');
        // the mouse below moves the same small distance
        emoji(c, '🖱️', 200 + 120 * p, y + 140, 90);
        c.strokeStyle = '#c4ccd6'; c.lineWidth = 6; c.setLineDash([14, 10]); c.beginPath(); c.moveTo(200, y + 210); c.lineTo(320, y + 210); c.stroke(); c.setLineDash([]);
        text(c, '1 英吋', 260, y + 245, 34, '#4a5566', 'center', 700);
      });
      caption(c, 'DPI 越高，游標跑越遠、越靈敏', t, 2.8);
    },
  };

  // aiming: too sensitive overshoots the target, a comfortable DPI lands on it
  const aim = {
    dur: 4.8, pops: [0.3, 2.2],
    draw(c, t) {
      bg(c, '#fffaf3', '#f0ebff');
      title(c, '越高一定越好？', t, 0, 290, '#5b3cc4', 80);
      [[620, '太高：容易瞄過頭 😵', true], [1080, '剛好：穩穩瞄準 😎', false]].forEach(([y, label, wild], i) => {
        if (t < 0.3 + i * 0.9) return;
        rrect(c, 80, y - 160, 920, 320, 20, '#2b2f36');
        emoji(c, '🎯', 760, y, 120);
        const p = ease(prog(t, 0.4 + i * 0.9, 1.2));
        const x = wild ? 160 + 760 * p + Math.sin(t * 14) * 80 * (1 - p * 0.3) : lerp(160, 740, p);
        const yy = wild ? y - 30 + Math.cos(t * 11) * 60 : y - 30;
        cursor(c, x, yy);
        text(c, label, 80, y - 195, 46, wild ? '#e5484d' : '#1f9d55', 'left');
      });
      caption(c, '適合自己的 DPI 最重要', t, 2.6);
    },
  };

  // polling rate: dots along the same path, 125Hz sparse vs 1000Hz dense
  const polling = {
    dur: 4.6, pops: [0.3, 1.2],
    draw(c, t) {
      bg(c, '#fffaf3', '#f0ebff');
      title(c, '回報率：每秒回報幾次位置', t, 0, 290, '#5b3cc4', 70);
      const p = clamp((t - 0.3) / 2.0);
      [[620, '125Hz', 8, '#8a94a3'], [1080, '1000Hz', 64, '#e5484d']].forEach(([y, label, n, col]) => {
        text(c, label, 80, y - 160, 50, col, 'left');
        const shown = Math.floor(n * p);
        for (let k = 0; k <= shown; k++) {
          const u = k / n, x = 120 + u * 840, yy = y + Math.sin(u * Math.PI * 2) * 90;
          c.beginPath(); c.arc(x, yy, n > 10 ? 9 : 16, 0, 7); c.fillStyle = col; c.fill();
        }
      });
      caption(c, '點越密，游標越跟手', t, 2.6);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('滑鼠 DPI', 'DPI', '越高真的越好嗎？', '🖱️'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 0, 'DPI 越高，游標移動越遠'),
      travel, aim, polling,
      H.end('買滑鼠前看一下'),
    ],
  };
})();
