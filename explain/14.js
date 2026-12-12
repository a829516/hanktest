// Post 14: 80 PLUS — how much power reaches the PC vs. turns into heat, and the tier ladder.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#c4541a', mid: '#f08c3a', light: '#fff0e3' };
  const Q = '電源「80 PLUS 金牌」\n代表什麼？', OPTS = ['外殼是金色的', '電能轉換效率比較高', '最大瓦數比較高'];

  // 100 units in: white ≈80 useful / 20 heat, gold ≈90 / 10 (typical mid-load figures)
  const flow = {
    dur: 6.0, pops: [0.3, 1.2, 2.4],
    draw(c, t) {
      bg(c, '#fffaf3', '#fff0e3');
      title(c, '插座的電，多少真的給電腦用？', t, 0, 290, '#c4541a', 64);
      const rows = [[620, '白牌', 80, '#9aa4b1'], [1060, '金牌', 90, '#d4a017']];
      rows.forEach(([y, name, eff, col], i) => {
        const p = ease(prog(t, 0.4 + i * 0.8, 1.4));
        emoji(c, '🔌', 110, y, 90);
        rrect(c, 190, y - 70, 200, 140, 24, col); text(c, name, 290, y + 4, 54, '#fff');
        // useful power bar to the PC, heat bar upward
        const usefulW = 480 * eff / 100 * p;
        rrect(c, 410, y - 30, usefulW, 60, 30, '#38b277');
        if (p > 0.95) text(c, `約 ${eff}% 給電腦`, 410 + usefulW / 2, y + 60, 40, '#1f9d55');
        emoji(c, '🖥️', 960, y, 100);
        const heat = (100 - eff) / 20;
        for (let k = 0; k < Math.round(4 * heat); k++) emoji(c, '♨️', 230 + k * 55, y - 110 - ((t * 80 + k * 30) % 60), 54, { alpha: p });
        if (p > 0.95) text(c, `約 ${100 - eff}% 變成熱`, 290, y - 200, 40, '#e5484d');
      });
      caption(c, '效率越高，浪費成熱的電越少', t, 3.0);
    },
  };

  // medals climb a staircase
  const ladder = {
    dur: 5.0, pops: [0.3, 0.6, 0.9, 1.2, 1.5, 1.8],
    draw(c, t) {
      bg(c, '#fffaf3', '#fff0e3');
      title(c, '80 PLUS 等級', t, 0, 290, '#c4541a', 84);
      const tiers = [['白牌', '#cfd5dd'], ['銅牌', '#b87333'], ['銀牌', '#b8c0c8'], ['金牌', '#d4a017'], ['白金', '#8fa3b8'], ['鈦金', '#5f6b7a']];
      tiers.forEach(([name, col], i) => pop(c, t, 0.3 + i * 0.3, s => {
        const x = 110 + i * 150, h = 160 + i * 110, y = 1290 - h;
        c.save(); c.translate(x + 65, 1290); c.scale(1, s); rrect(c, -65, -h, 130, h, 16, col); c.restore();
        emoji(c, '🏅', x + 65, y - 70, 90, { scale: s });
        text(c, name, x + 65, 1350, 42, '#18202b');
      }));
      const a = ease(prog(t, 2.2, 0.6));
      if (a > 0) {
        c.strokeStyle = '#e5484d'; c.lineWidth = 14; c.lineCap = 'round';
        c.beginPath(); c.moveTo(150, 990); c.lineTo(lerp(150, 900, a), lerp(990, 400, a)); c.stroke();
        text(c, '越往右，效率越高 ↗', 90, 480, 56, '#e5484d', 'left', 900, a);
      }
      caption(c, '主流推薦：金牌', t, 2.8);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('80 PLUS 金牌', '金牌', '電源上的這個是什麼？', '🔋'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 1, '轉換效率高，浪費比較少'),
      flow, ladder,
      H.end('組電腦前看一下'),
    ],
  };
})();
