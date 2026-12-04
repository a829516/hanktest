// Post 06: DDR5-6000 CL30 — latency race and dual channel, explained with animation.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#5b3cc4', mid: '#8b6cf0', light: '#f0ebff' };
  const Q = '記憶體的「CL30」\n代表什麼？', OPTS = ['容量 30GB', '延遲，越小越快', '頻率 30GHz'];

  // three modules count their latency ticks; faster clocks tick faster, so CL30 @6000 ties CL16 @3200
  const race = {
    dur: 6.0, pops: [0.3, 3.3, 3.8],
    draw(c, t) {
      bg(c, '#fffaf3', '#f0ebff');
      title(c, 'CL ＝ 要等幾個時脈', t, 0, 290, '#5b3cc4', 76);
      title(c, '誰先把資料送到？', t, 0.1, 380, '#18202b', 56);
      const rows = [['DDR4-3200', 'CL16', 16, 10, '#3d8be0'], ['DDR5-6000', 'CL30', 30, 10, '#38b277'], ['DDR5-6000', 'CL36', 36, 12, '#e5484d']];
      const clock = clamp((t - 0.6) / 2.8) * 14;  // 0 → 14 ns over 2.8 s
      rows.forEach(([name, cl, n, ns, col], i) => {
        const y = 560 + i * 300;
        text(c, name, 80, y, 46, '#18202b', 'left'); text(c, cl, 80, y + 60, 54, col, 'left');
        const done = clock >= ns, ticks = Math.min(n, Math.floor(n * clock / ns));
        const per = 18, gx = 360;
        for (let k = 0; k < n; k++) {
          const x = gx + (k % per) * 30, yy = y - 20 + Math.floor(k / per) * 34;
          c.beginPath(); c.arc(x, yy, 11, 0, 7); c.fillStyle = k < ticks ? col : '#dde3ea'; c.fill();
        }
        if (done) {
          const p = back(clamp((clock - ns) / 0.8));
          emoji(c, '📦', lerp(900, 980, p), y + 10, 80, { scale: p });
          text(c, `${ns} ns`, 940, y + 85, 46, col, 'center', 900, clamp(p));
        }
      });
      caption(c, 'CL 變大不一定變慢，要一起看速度', t, 3.6);
    },
  };

  // one lane vs two lanes of data packets
  const dual = {
    dur: 5.0, pops: [0.3, 2.4],
    draw(c, t) {
      bg(c, '#fffaf3', '#f0ebff');
      title(c, '一條 vs 兩條', t, 0, 300, '#5b3cc4', 80);
      const lane = (y, label, lanes) => {
        text(c, label, W / 2, y - 60 - lanes * 75, 54, '#18202b');
        for (let l = 0; l < lanes; l++) {
          const ly = y + l * 130 - (lanes - 1) * 65;
          rrect(c, 60, ly - 50, 960, 100, 20, '#2b2f36');
          for (let k = 0; k < 14; k++) rrect(c, 80 + k * 70, ly - 4, 36, 8, 4, '#ffd23f');
          for (let k = 0; k < 5; k++) {
            const x = 60 + ((t * 360 + k * 230 + l * 115) % 1060);
            emoji(c, '📦', x, ly, 64);
          }
        }
        emoji(c, '🧠', 1030, y, 90);
      };
      if (t > 0.3) lane(640, '16GB × 1（單通道）', 1);
      if (t > 1.6) lane(1100, '8GB × 2（雙通道）', 2);
      caption(c, '插兩條組雙通道，頻寬翻倍', t, 2.4);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('DDR5-6000 CL30', 'CL30', 'CL 到底是什麼意思？', '💾'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 1, 'CL ＝ 延遲，越小越快'),
      race, dual,
      H.end('升級記憶體前看一下'),
    ],
  };
})();
