// Post 05: Intel / AMD CPU model names, explained with animation.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#1e5aa8', mid: '#3d8be0', light: '#e8f2ff' };
  const Q = 'i7-14700K 的「K」\n代表什麼？', OPTS = ['可以超頻', '有內建顯示', '低功耗版本'];

  // speedometer: needle limited until the lock breaks, then swings into the red zone
  const gauge = {
    dur: 5.0, pops: [0.3, 2.0, 2.6],
    draw(c, t) {
      bg(c, '#fffaf3', '#e8f2ff');
      title(c, 'K ＝ 解鎖速度上限', t, 0, 300, '#1e5aa8', 80);
      const cx = W / 2, cy = 980, R = 330;
      c.lineWidth = 60; c.lineCap = 'round';
      [['#38b277', Math.PI, Math.PI * 1.55], ['#ffd23f', Math.PI * 1.55, Math.PI * 1.8], ['#e5484d', Math.PI * 1.8, Math.PI * 2]].forEach(([col, a0, a1]) => {
        c.beginPath(); c.arc(cx, cy, R, a0, a1); c.strokeStyle = col; c.stroke();
      });
      text(c, '原廠速度', cx - 250, cy + 90, 44, '#4a5566');
      text(c, '超頻 🔥', cx + 250, cy + 90, 44, '#e5484d');
      const unlocked = prog(t, 2.0, 0.3);
      // needle: wobble against the limit, then swing
      let ang = Math.PI * 1.15 + 0.33 * ease(prog(t, 0.3, 1.0));
      if (t > 1.3 && unlocked === 0) ang += 0.03 * Math.sin(t * 40);
      ang = lerp(ang, Math.PI * 1.92, back(prog(t, 2.3, 0.9)));
      c.save(); c.translate(cx, cy); c.rotate(ang); rrect(c, 0, -14, R - 40, 28, 14, '#18202b'); c.restore();
      c.beginPath(); c.arc(cx, cy, 40, 0, 7); c.fillStyle = '#18202b'; c.fill();
      // lock that breaks open
      const lx = cx + 130, ly = cy - 380;
      emoji(c, unlocked > 0.5 ? '🔓' : '🔒', lx, ly, 150, { scale: 1 + 0.4 * Math.sin(Math.PI * unlocked), rot: unlocked * 0.4 });
      if (unlocked > 0) for (let k = 0; k < 8; k++) {
        const a = k * Math.PI / 4, r = 80 + 140 * unlocked;
        emoji(c, '✨', lx + Math.cos(a) * r, ly + Math.sin(a) * r, 60, { alpha: 1 - unlocked });
      }
      caption(c, '有 K 的 CPU 可以超頻，跑得更快', t, 2.6);
    },
  };

  // model name splits into four labelled pieces
  const decode = {
    dur: 5.2, pops: [0.6, 1.3, 2.0, 2.7, 3.4],
    draw(c, t) {
      bg(c, '#fffaf3', '#e8f2ff');
      title(c, '型號拆開來看', t, 0, 300, '#1e5aa8', 80);
      const parts = [['i7', '🏅', '等級'], ['14', '📅', '第 14 代'], ['700', '📈', '同代定位'], ['K', '🔓', '可超頻']];
      const split = ease(prog(t, 0.3, 0.6));
      const widths = [150, 130, 190, 90], gap = lerp(0, 70, split);
      const total = widths.reduce((a, b) => a + b, 0) + gap * 3;
      let x = W / 2 - total / 2;
      parts.forEach(([s, e, lab], i) => {
        const cx = x + widths[i] / 2, colorful = prog(t, 0.6 + i * 0.7, 0.3);
        rrect(c, cx - widths[i] / 2 - 10, 560, widths[i] + 20, 150, 26, colorful > 0 ? ['#3d8be0', '#8b6cf0', '#38b277', '#e5484d'][i] : '#18202b');
        text(c, s, cx, 638, 100, '#fff');
        pop(c, t, 0.6 + i * 0.7, sc => {
          c.save(); c.translate(cx, 0);
          c.strokeStyle = '#c4ccd6'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 720); c.lineTo(0, 800 + i % 2 * 260); c.stroke();
          emoji(c, e, 0, 880 + i % 2 * 260, 110, { scale: sc });
          text(c, lab, 0, 990 + i % 2 * 260, 50, '#18202b', 'center', 900, clamp(sc));
          c.restore();
        });
        x += widths[i] + gap;
      });
      caption(c, 'i3 < i5 < i7 < i9，數字越大越高階', t, 3.6);
    },
  };

  // F = no integrated graphics: the screen stays dark until a graphics card slides in
  const fSuffix = {
    dur: 4.8, pops: [0.3, 1.8, 2.4],
    draw(c, t) {
      bg(c, '#fffaf3', '#fff0e3');
      title(c, '字尾 F ＝ 沒有內建顯示', t, 0, 300, '#c4541a', 76);
      // CPU chip
      rrect(c, 140, 820, 260, 260, 30, '#3d8be0'); text(c, 'CPU', 270, 930, 64, '#fff'); text(c, 'F', 270, 1010, 56, '#ffd23f');
      // monitor
      const on = prog(t, 2.4, 0.4);
      rrect(c, 560, 700, 400, 300, 24, on > 0 ? `rgba(255,255,255,${0.3 + 0.7 * on})` : '#2b2f36', '#18202b', 14);
      rrect(c, 730, 1000, 60, 80, 0, '#18202b'); rrect(c, 650, 1080, 220, 20, 10, '#18202b');
      if (on < 1) emoji(c, '❌', 760, 850, 120, { alpha: 1 - on });
      if (on > 0) emoji(c, '🎮', 760, 850, 140, { scale: back(on) });
      // graphics card slides in
      const gx = lerp(-400, 250, back(prog(t, 1.8, 0.6)));
      rrect(c, gx - 150, 1220, 420, 140, 24, '#38b277'); text(c, '顯示卡', gx + 60, 1290, 56, '#fff');
      emoji(c, '🌀', gx - 70, 1290, 80, { rot: t * 6 }); emoji(c, '🌀', gx + 190, 1290, 80, { rot: t * 6 });
      caption(c, '買 F 版，一定要另外買顯示卡', t, 2.6);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('i7-14700K', 'K', '最後這個 K 是什麼意思？', '🖥️'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 0, 'K ＝ 可以超頻'),
      gauge, decode, fSuffix,
      H.end('買電腦前看一下'),
    ],
  };
})();
