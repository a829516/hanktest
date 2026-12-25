// Post 27: air vs liquid cooling — both just move heat; case airflow matters as much.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#1e5aa8', mid: '#3d8be0', light: '#e8f2ff' };
  const Q = '一體式水冷\n一定比風冷涼嗎？', OPTS = ['一定比較涼', '不一定，看散熱器等級', '水冷一定比較吵'];

  const dots = (c, path, t, col, n = 6) => {
    for (let k = 0; k < n; k++) {
      const u = ((t * 0.45 + k / n) % 1);
      let seg = Math.min(path.length - 2, Math.floor(u * (path.length - 1)));
      const f = u * (path.length - 1) - seg;
      const [x0, y0] = path[seg], [x1, y1] = path[seg + 1];
      c.beginPath(); c.arc(lerp(x0, x1, f), lerp(y0, y1, f), 16, 0, 7); c.fillStyle = col; c.fill();
    }
  };

  // heat travels from the CPU out of the cooler along each route
  const routes = {
    dur: 6.0, pops: [0.3, 1.4],
    draw(c, t) {
      bg(c, '#fffaf3', '#e8f2ff');
      title(c, '都是把熱「搬走」', t, 0, 290, '#1e5aa8', 82);
      // air cooler
      text(c, '🌀 風冷', 270, 420, 52, '#18202b');
      rrect(c, 180, 900, 180, 90, 14, '#e5484d'); text(c, 'CPU', 270, 945, 40, '#fff');
      for (let k = 0; k < 7; k++) rrect(c, 150, 500 + k * 48, 240, 22, 6, '#9aa4b1');
      emoji(c, '🌀', 270, 640, 110, { rot: t * 8 });
      if (t > 0.3) dots(c, [[270, 900], [270, 700], [270, 560], [470, 560]], t, '#f08c3a');
      // AIO liquid
      const show = prog(t, 1.4, 0.4);
      if (show > 0) {
        c.save(); c.globalAlpha = show;
        text(c, '💧 一體式水冷', 780, 420, 52, '#18202b');
        rrect(c, 690, 900, 180, 90, 14, '#e5484d'); text(c, 'CPU', 780, 945, 40, '#fff');
        rrect(c, 640, 480, 280, 120, 16, '#5f6b7a'); emoji(c, '🌀', 710, 540, 70, { rot: t * 8 }); emoji(c, '🌀', 850, 540, 70, { rot: t * 8 });
        c.strokeStyle = '#3d8be0'; c.lineWidth = 14; c.beginPath(); c.moveTo(740, 900); c.lineTo(740, 600); c.moveTo(820, 600); c.lineTo(820, 900); c.stroke();
        dots(c, [[740, 900], [740, 600], [820, 600], [820, 900]], t, '#3d8be0', 8);
        c.restore();
      }
      caption(c, '路線不同，目的一樣', t, 3.0);
    },
  };

  // case airflow: cool air in at the front, hot air out the back/top
  const airflow = {
    dur: 5.6, pops: [0.3, 2.6],
    draw(c, t) {
      bg(c, '#fffaf3', '#e8f2ff');
      title(c, '機殼風流也很重要', t, 0, 290, '#1e5aa8', 82);
      rrect(c, 220, 470, 640, 760, 30, '#2b2f36', '#18202b', 10);
      const blocked = t > 2.6;
      const heatLvl = blocked ? clamp((t - 2.6) / 1.5) : 0;
      rrect(c, 420, 760, 240, 160, 20, `rgb(${lerp(80, 229, heatLvl)},${lerp(140, 72, heatLvl)},${lerp(200, 77, heatLvl)})`);
      text(c, blocked ? '🔥 悶住了' : 'CPU / GPU', 540, 840, 44, '#fff');
      const flow = (x0, y0, x1, y1, col, k) => {
        const u = ((t * 0.8 + k * 0.33) % 1);
        emoji(c, col === 'blue' ? '💨' : '♨️', lerp(x0, x1, u), lerp(y0, y1, u), 60, { alpha: 1 - u * 0.4 });
      };
      for (let k = 0; k < 3; k++) {
        if (!blocked) flow(140, 900, 400, 860, 'blue', k);
        flow(660, 820, 920, 620, 'red', k);
        flow(540, 720, 540, 420, 'red', k);
      }
      text(c, blocked ? '前面進風被擋住 ❌' : '前方進冷風 → 後上排熱風 ✅', W / 2, 1310, 48, blocked ? '#e5484d' : '#1f9d55');
      caption(c, '高階風冷，可能比入門水冷還涼', t, 4.0);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('水冷 vs 風冷', '水冷', '水冷一定比較涼嗎？', '❄️'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 1, '看散熱器等級和機殼風流'),
      routes, airflow,
      H.end('組電腦前看一下'),
    ],
  };
})();
