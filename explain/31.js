// Post 31: ray tracing — simulate light bouncing for real reflections/shadows, at a cost in FPS.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#c25a12', mid: '#f08c3a', light: '#fff1e3' };
  const Q = '遊戲的「光線追蹤」\n是在做什麼？', OPTS = ['模擬光線反射', '讓螢幕更亮', '降低耗電'];

  // a light ray leaves the sun, bounces off a puddle, and reaches the eye
  const bounce = {
    dur: 6.0, pops: [0.3, 1.6, 2.8],
    draw(c, t) {
      bg(c, '#fffaf3', '#fff1e3');
      title(c, '一條一條算光線', t, 0, 290, '#c25a12', 82);
      emoji(c, '☀️', 200, 470, 120);
      // ground + puddle + box
      rrect(c, 60, 1060, 960, 30, 10, '#c9b08a');
      rrect(c, 380, 1040, 300, 40, 20, '#7fc4f0');
      rrect(c, 760, 860, 180, 200, 14, '#5f6b7a');
      emoji(c, '👁️', 920, 520, 100);
      const pts = [[200, 470], [530, 1050], [920, 520]];
      const total = ease(prog(t, 0.4, 2.4));
      c.strokeStyle = '#ffb020'; c.lineWidth = 10; c.lineCap = 'round';
      c.beginPath(); c.moveTo(...pts[0]);
      const seg = total * 2;
      for (let k = 0; k < 2; k++) {
        const f = clamp(seg - k);
        if (f <= 0) break;
        c.lineTo(lerp(pts[k][0], pts[k + 1][0], f), lerp(pts[k][1], pts[k + 1][1], f));
      }
      c.stroke();
      if (seg > 1) pop(c, t, 1.6, s => text(c, '反射 ✨', 530, 980, 44, '#1e5aa8', 'center', 900, s));
      // shadow behind the box
      const sh = prog(t, 2.8, 0.6);
      if (sh > 0) { c.save(); c.globalAlpha = 0.35 * sh; rrect(c, 940, 1040, 80, 40, 10, '#000'); c.restore(); text(c, '陰影', 980, 1140, 40, '#18202b', 'center', 900, sh); }
      caption(c, '反射、陰影都更像真的', t, 3.6);
    },
  };

  // ray tracing on: prettier but FPS drops; upscaling helps win it back
  const fps = {
    dur: 5.4, pops: [0.3, 1.8, 3.2],
    draw(c, t) {
      bg(c, '#fffaf3', '#fff1e3');
      title(c, '代價：很吃顯卡', t, 0, 290, '#c25a12', 84);
      const on = t > 1.8, up = t > 3.2;
      const target = up ? 0.75 : on ? 0.45 : 1;
      const prev = up ? 0.45 : on ? 1 : 1;
      const k = ease(prog(t, up ? 3.2 : 1.8, 0.6));
      const v = lerp(prev, target, k);
      const labels = ['光追 關', '光追 開', '光追 開 ＋ 升頻技術'];
      text(c, labels[up ? 2 : on ? 1 : 0], W / 2, 470, 54, '#18202b');
      rrect(c, 140, 560, 800, 110, 55, '#e4e8ee');
      rrect(c, 140, 560, 800 * v, 110, 55, v > 0.7 ? '#38b277' : '#f08c3a');
      text(c, '流暢度（示意）', W / 2, 740, 42, '#4a5566', 'center', 700);
      emoji(c, on ? '✨' : '🌫️', W / 2, 900, 130);
      text(c, on ? '畫面更真實' : '畫面普通', W / 2, 1040, 48, '#18202b');
      caption(c, '常會搭配 DLSS / FSR 補回流暢度', t, 3.6);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('光線追蹤', '光線', '開了到底差在哪？', '✨'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 0, '模擬光線反射，畫面更真實'),
      bounce, fps,
      H.end('買顯卡前看一下'),
    ],
  };
})();
