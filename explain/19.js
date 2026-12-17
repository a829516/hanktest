// Post 19: laptop battery Wh as a water tank drained at different power draws.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#1e5aa8', mid: '#3d8be0', light: '#e8f2ff' };
  const Q = '筆電電池「60Wh」\n代表什麼？', OPTS = ['可以用 60 小時', '電池能存的能量', '充電功率 60W'];

  // three identical 60Wh tanks drain at 10W / 20W / 60W
  const tanks = {
    dur: 6.4, pops: [0.3, 2.0, 2.9, 4.6],
    draw(c, t) {
      bg(c, '#fffaf3', '#e8f2ff');
      title(c, 'Wh 像一桶水，耗電像水龍頭', t, 0, 290, '#1e5aa8', 66);
      const rows = [['📄', '文書 10W', 6, '#38b277'], ['🎬', '看影片 20W', 3, '#f08c3a'], ['🎮', '打遊戲 60W', 1, '#e5484d']];
      const hours = clamp((t - 0.6) / 4.2) * 6;  // simulated clock 0 → 6 h
      rows.forEach(([e, label, life, col], i) => {
        const x = 220 + i * 320, y = 820;
        const level = clamp(1 - hours / life);
        rrect(c, x - 110, y - 260, 220, 400, 24, '#e4e8ee', '#18202b', 8);
        rrect(c, x - 102, y + 132 - 384 * level, 204, 384 * level, 18, col);
        text(c, '60Wh', x, y - 300, 40, '#18202b');
        emoji(c, e, x, y + 220, 90);
        text(c, label, x, y + 320, 40, '#18202b');
        if (level <= 0) pop(c, t, 0.6 + life / 6 * 4.2, s => { c.save(); c.translate(x, y - 60); c.scale(s, s); rrect(c, -100, -50, 200, 100, 30, '#18202b'); text(c, `約 ${life} 小時`, 0, 4, 44, '#ffd23f'); c.restore(); });
      });
      text(c, `⏱️ 經過 ${hours.toFixed(1)} 小時`, W / 2, 1330, 48, '#4a5566', 'center', 900);
      caption(c, '時間 ≈ Wh ÷ 耗電 W', t, 4.9);
    },
  };

  const tips = {
    dur: 4.8, pops: [0.4, 1.1, 1.8],
    draw(c, t) {
      bg(c, '#fffaf3', '#e8f2ff');
      title(c, '想撐久一點？', t, 0, 290, '#1e5aa8', 84);
      [['🔅', '螢幕亮度調低'], ['🎮', '關掉獨立顯卡'], ['⚙️', '開省電模式']].forEach(([e, s], i) => pop(c, t, 0.4 + i * 0.7, k => {
        c.save(); c.translate(W / 2, 560 + i * 220); c.scale(k, k);
        rrect(c, -400, -85, 800, 170, 34, '#fff', '#cfe0f5', 8);
        emoji(c, e, -300, 0, 100); text(c, s, -200, 4, 58, '#18202b', 'left');
        c.restore();
      }));
      // faucet slows down as tips appear
      const n = Math.min(3, Math.floor(Math.max(0, t - 0.4) / 0.7) + (t > 0.4 ? 1 : 0));
      text(c, '耗電 ' + ['▮▮▮▮', '▮▮▮', '▮▮', '▮'][n], W / 2, 1260, 56, '#e5484d', 'center', 900);
      caption(c, '耗電越低，用得越久', t, 2.6);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('筆電電池 60Wh', '60Wh', '到底能用多久？', '💻'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 1, 'Wh ＝ 電池能存的能量'),
      tanks, tips,
      H.end('買筆電前看一下'),
    ],
  };
})();
