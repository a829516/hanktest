// Post 25: eSIM — a built-in SIM you activate by scanning, handy for travel.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#5b3cc4', mid: '#8b6cf0', light: '#f0ebff' };
  const Q = '「eSIM」是什麼？', OPTS = ['內建的數位 SIM 卡', '更快的 5G', '雙卡托盤'];

  const phone = (c, x, y, screen) => {
    rrect(c, x - 150, y - 270, 300, 540, 40, '#18202b');
    rrect(c, x - 130, y - 240, 260, 480, 26, screen);
  };

  // physical SIM: tray + pin; eSIM: scan a QR code and a profile downloads
  const compare = {
    dur: 6.0, pops: [0.3, 1.6, 3.4],
    draw(c, t) {
      bg(c, '#fffaf3', '#f0ebff');
      title(c, '實體 SIM vs eSIM', t, 0, 290, '#5b3cc4', 80);
      // left: physical
      text(c, '實體 SIM', 280, 400, 50, '#18202b');
      phone(c, 280, 780, '#2b2f36');
      const tray = ease(prog(t, 0.4, 0.6));
      rrect(c, 280 + 150 - 10 + 120 * tray, 700, 140, 50, 10, '#c9ced6');
      emoji(c, '💳', 280 + 210 + 120 * tray, 725, 44, { alpha: tray });
      emoji(c, '📌', 520, 640, 60, { alpha: tray, rot: 0.6 });
      text(c, '要拔卡、換卡', 280, 1110, 42, '#4a5566', 'center', 700, tray);
      // right: eSIM via QR
      text(c, 'eSIM', 800, 400, 50, '#5b3cc4');
      const scan = prog(t, 1.6, 0.4), dl = clamp((t - 2.2) / 1.2);
      phone(c, 800, 780, dl >= 1 ? '#eafaf0' : '#fff');
      if (dl < 1) {
        for (let r = 0; r < 7; r++) for (let q = 0; q < 7; q++) if ((r * 7 + q) % 3 !== 1 || r % 6 === 0 || q % 6 === 0) rrect(c, 690 + q * 32, 640 + r * 32, 28, 28, 3, '#18202b');
        if (scan > 0) { c.strokeStyle = '#e5484d'; c.lineWidth = 6; const sy = 640 + ((t * 300) % 220); c.beginPath(); c.moveTo(680, sy); c.lineTo(920, sy); c.stroke(); }
        if (dl > 0) { rrect(c, 690, 900, 220, 24, 12, '#e4e8ee'); rrect(c, 690, 900, 220 * dl, 24, 12, '#8b6cf0'); }
      } else {
        emoji(c, '✅', 800, 740, 120, { scale: back(prog(t, 3.4, 0.4)) });
        text(c, '門號已開通', 800, 870, 40, '#1f9d55');
      }
      text(c, '掃描 QR Code 就好', 800, 1110, 42, '#5b3cc4', 'center', 900, scan);
      caption(c, '不用插卡，掃碼就能開通', t, 3.8);
    },
  };

  // travel: home number stays, a travel eSIM adds local data
  const travel = {
    dur: 5.0, pops: [0.3, 1.6, 2.4],
    draw(c, t) {
      bg(c, '#fffaf3', '#f0ebff');
      title(c, '出國不用換卡', t, 0, 290, '#5b3cc4', 84);
      const fly = ease(prog(t, 0.3, 1.2));
      emoji(c, '✈️', lerp(140, 940, fly), 470 - Math.sin(fly * Math.PI) * 80, 110);
      phone(c, W / 2, 900, '#fff');
      pop(c, t, 1.6, s => { c.save(); c.translate(W / 2, 760); c.scale(s, s); rrect(c, -110, -50, 220, 100, 20, '#e8f2ff'); text(c, '🇹🇼 原本門號', 0, 4, 34, '#1e5aa8'); c.restore(); });
      pop(c, t, 2.4, s => { c.save(); c.translate(W / 2, 900); c.scale(s, s); rrect(c, -110, -50, 220, 100, 20, '#f0ebff'); text(c, '🌏 旅遊 eSIM', 0, 4, 34, '#5b3cc4'); c.restore(); });
      text(c, '兩個一起用：接電話＋當地上網', W / 2, 1260, 44, '#18202b', 'center', 900, prog(t, 2.8));
      caption(c, '先確認手機和電信都有支援', t, 3.2);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('手機 eSIM', 'eSIM', '到底是什麼？', '📱'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 0, 'eSIM ＝ 內建的數位 SIM 卡'),
      compare, travel,
      H.end('出國前看一下'),
    ],
  };
})();
