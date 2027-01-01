// Post 34: laptop GPU TGP — the same GPU name with a different power budget performs differently.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#b5303a', mid: '#e5585f', light: '#ffecec' };
  const Q = '筆電顯卡的「TGP」\n代表什麼？', OPTS = ['顯卡的功耗上限', '顯卡記憶體大小', '螢幕更新率'];

  const laptop = (c, x, y, thin) => {
    rrect(c, x - 180, y - 200, 360, 220, 18, '#18202b');
    rrect(c, x - 160, y - 182, 320, 184, 10, '#2e3a4d');
    rrect(c, x - 210, y + 20, 420, thin ? 22 : 46, 12, '#5f6b7a');
    text(c, '同一張顯卡', x, y - 90, 38, '#fff');
  };

  // same GPU, different power pipe: more watts in → taller performance bar
  const power = {
    dur: 6.2, pops: [0.3, 1.4, 3.0],
    draw(c, t) {
      bg(c, '#fffaf3', '#ffecec');
      title(c, '同名，能吃的電不同', t, 0, 290, '#b5303a', 76);
      const sides = [[290, '輕薄筆電', true, 26, 0.55], [790, '電競筆電', false, 70, 0.9]];
      sides.forEach(([x, name, thin, pipe, perf]) => {
        text(c, name, x, 420, 48, '#18202b');
        laptop(c, x, 700, thin);
        // power pipe feeding in from the bottom
        const f = ease(prog(t, 1.4, 0.8));
        rrect(c, x - pipe / 2, 780, pipe, 200 * f, pipe / 2, '#ffb020');
        if (f > 0.5) for (let k = 0; k < 3; k++) emoji(c, '⚡', x, lerp(980, 790, ((t * 0.9 + k / 3) % 1)), thin ? 34 : 56);
        // performance bar
        const p = ease(prog(t, 3.0, 1.0)) * perf;
        rrect(c, x - 160, 1040, 320, 60, 30, '#e4e8ee');
        if (p > 0) rrect(c, x - 160, 1040, Math.max(60, 320 * p), 60, 30, thin ? '#f08c3a' : '#38b277');
        text(c, '效能（示意）', x, 1150, 38, '#4a5566', 'center', 700, prog(t, 3.0));
      });
      caption(c, 'TGP 越高，通常效能越好', t, 4.2);
    },
  };

  // heat: high TGP needs strong cooling, otherwise it slows itself down
  const cooling = {
    dur: 5.4, pops: [0.3, 2.4],
    draw(c, t) {
      bg(c, '#fffaf3', '#ffecec');
      title(c, '還要散熱跟得上', t, 0, 290, '#b5303a', 84);
      const heat = clamp(t / 2.2);
      const x = W / 2;
      laptop(c, x, 700, false);
      for (let k = 0; k < 4; k++) emoji(c, '♨️', x - 150 + k * 100, lerp(760, 470, ((t * 0.7 + k / 4) % 1)), 54, { alpha: heat });
      const good = t > 2.4;
      if (good) { emoji(c, '🌀', x - 250, 760, 110, { rot: t * 10 }); emoji(c, '🌀', x + 250, 760, 110, { rot: t * 10 }); }
      text(c, good ? '散熱好 → 能長時間全速 ✅' : '太熱 → 自動降速 ⚠️', x, 960, 50, good ? '#1f9d55' : '#e5484d');
      caption(c, '買之前看規格表和評測', t, 3.4);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('筆電顯卡 TGP', 'TGP', '同一張顯卡，效能差很多？', '💻'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 0, 'TGP ＝ 顯卡功耗上限'),
      power, cooling,
      H.end('買電競筆電前看一下'),
    ],
  };
})();
