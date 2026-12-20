// Post 22: memory card speed classes — sustained minimum write is what keeps a recording alive.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#c4541a', mid: '#f08c3a', light: '#fff0e3' };
  const Q = '記憶卡上的「V30」\n代表什麼？', OPTS = ['容量 30GB', '最低寫入約 30MB/s', '可用 30 年'];

  // same video stream into two cards: the slow card's buffer fills up and the recording stops
  const record = {
    dur: 6.2, pops: [0.3, 3.6],
    draw(c, t) {
      bg(c, '#fffaf3', '#fff0e3');
      title(c, '錄 4K 影片，卡片跟得上嗎？', t, 0, 290, '#c4541a', 70);
      const T = Math.max(0, t - 0.4);
      [[600, '慢卡（U1）', 0.35, '#8a94a3'], [1080, 'V30 卡', 1.1, '#1f9d55']].forEach(([y, label, speed, col]) => {
        emoji(c, '🎥', 120, y, 100);
        // stream of data packets towards the card
        for (let k = 0; k < 6; k++) { const x = 200 + ((T * 260 + k * 90) % 520); emoji(c, '📦', x, y, 50); }
        rrect(c, 740, y - 90, 150, 180, 16, '#2b2f36'); text(c, label, 815, y + 130, 40, col);
        emoji(c, '💳', 815, y, 90);
        // buffer: grows when the card is slower than the stream
        const backlog = clamp(T * (1 - speed) / 2.6);
        rrect(c, 930, y - 90, 50, 180, 12, '#e4e8ee');
        if (backlog > 0) rrect(c, 930, y + 90 - 180 * backlog, 50, 180 * backlog, 12, '#e5484d');
        if (backlog >= 1) pop(c, t, 0.4 + 2.6 / (1 - speed), s => { c.save(); c.translate(540, y); c.scale(s, s); rrect(c, -260, -70, 520, 140, 34, '#e5484d'); text(c, '❌ 錄影中斷', 0, 4, 60, '#fff'); c.restore(); });
        if (speed > 1 && T > 1.5) text(c, '✅ 順順錄', 540, y + 130, 48, '#1f9d55', 'center', 900, prog(t, 2.0));
      });
      caption(c, '錄影要看「最低寫入速度」', t, 4.0);
    },
  };

  // the big number on the box vs the guaranteed floor
  const floor = {
    dur: 5.2, pops: [0.3, 1.6],
    draw(c, t) {
      bg(c, '#fffaf3', '#fff0e3');
      title(c, '包裝上的大數字是什麼？', t, 0, 290, '#c4541a', 74);
      pop(c, t, 0.3, s => { c.save(); c.translate(W / 2, 470); c.scale(s, s); rrect(c, -360, -70, 720, 140, 30, '#18202b'); text(c, '讀取 最高 170MB/s', 0, 4, 58, '#ffd23f'); c.restore(); });
      // fluctuating write-speed line above a guaranteed floor
      const x0 = 120, x1 = 960, yBase = 1180, scale = 4.5;
      const p = ease(prog(t, 0.9, 2.2));
      c.strokeStyle = '#3d8be0'; c.lineWidth = 8; c.beginPath();
      for (let k = 0; k <= 60 * p; k++) {
        const u = k / 60, v = 72 + 20 * Math.sin(u * 17) + 12 * Math.sin(u * 41);
        const x = lerp(x0, x1, u), y = yBase - v * scale;
        k ? c.lineTo(x, y) : c.moveTo(x, y);
      }
      c.stroke();
      const f = prog(t, 1.6, 0.4);
      if (f > 0) {
        c.setLineDash([22, 14]); c.strokeStyle = '#e5484d'; c.lineWidth = 8; c.beginPath(); c.moveTo(x0, yBase - 30 * scale); c.lineTo(lerp(x0, x1, f), yBase - 30 * scale); c.stroke(); c.setLineDash([]);
        text(c, 'V30：最低保證 30MB/s', x0, yBase - 30 * scale + 50, 44, '#e5484d', 'left', 900, f);
      }
      text(c, '實際寫入速度會上下跳動', W / 2, 1290, 42, '#4a5566', 'center', 700, prog(t, 1.2));
      caption(c, '大字常是讀取，錄影看 U／V', t, 3.0);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('記憶卡 V30', 'V30', '這個標示是什麼意思？', '💳'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 1, 'V30 ＝ 最低寫入約 30MB/s'),
      record, floor,
      H.end('買記憶卡前看一下'),
    ],
  };
})();
