// Post 07: 144Hz — slow-motion refresh comparison and the GPU/cable chain.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#0f6f78', mid: '#25a5ae', light: '#e3f7f8' };
  const Q = '螢幕「144Hz」\n代表什麼？', OPTS = ['亮度 144 nits', '每秒更新 144 次', '反應 144 毫秒'];

  // slow-motion: each screen only redraws the ball at its refresh rate; ghosts show every refresh
  const refresh = {
    dur: 6.0, pops: [0.3, 1.2],
    draw(c, t) {
      bg(c, '#fffaf3', '#e3f7f8');
      title(c, 'Hz ＝ 每秒畫面更新幾次', t, 0, 290, '#0f6f78', 74);
      text(c, '🐢 慢動作示意', W / 2, 380, 44, '#4a5566', 'center', 700, clamp(t * 2));
      const screens = [[600, '60Hz', 60, '#e5484d'], [1080, '144Hz', 144, '#1f9d55']];
      const slow = 0.1;  // play 10x slower
      screens.forEach(([y, label, hz, col]) => {
        rrect(c, 90, y - 150, 900, 300, 26, '#18202b', '#c4ccd6', 10);
        text(c, label, 150, y - 105, 48, col, 'left');
        const real = Math.max(0, t - 0.6) * slow;              // real seconds elapsed
        const shown = Math.floor(real * hz) / hz;               // time of last refresh
        const span = 0.5;                                      // ball crosses the screen in 0.5 real s
        const pos = p => 160 + ((p / span) % 1) * 760;
        // ghosts of the last few refreshes
        for (let k = 1; k <= 6; k++) {
          const tt = shown - k / hz; if (tt < 0) break;
          c.beginPath(); c.arc(pos(tt), y + 30, 46, 0, 7); c.fillStyle = col; c.globalAlpha = 0.5 - k * 0.07; c.fill(); c.globalAlpha = 1;
        }
        c.beginPath(); c.arc(pos(shown), y + 30, 46, 0, 7); c.fillStyle = col; c.fill();
        text(c, `每秒 ${hz} 張`, 930, y - 105, 42, '#fff', 'right', 700);
      });
      caption(c, '張數越多，動作越流暢', t, 1.6);
    },
  };

  // the whole chain has to keep up
  const chain = {
    dur: 5.0, pops: [0.3, 1.0, 1.7, 2.6],
    draw(c, t) {
      bg(c, '#fffaf3', '#e3f7f8');
      title(c, '想要真的 144Hz，三個都要到位', t, 0, 300, '#0f6f78', 62);
      const items = [['🎮', '顯示卡', '要跑到 144 FPS'], ['🔌', '線材', 'DP 或新版 HDMI'], ['🖥️', '系統設定', '更新率要手動調高']];
      items.forEach(([e, name, desc], i) => pop(c, t, 0.3 + i * 0.7, s => {
        const y = 600 + i * 300;
        c.save(); c.translate(W / 2, y); c.scale(s, s);
        rrect(c, -440, -110, 880, 220, 34, '#fff', '#c9eef0', 8);
        emoji(c, e, -320, 0, 120); text(c, name, -200, -35, 60, '#18202b', 'left'); text(c, desc, -200, 45, 46, '#4a5566', 'left', 700);
        const ok = prog(t, 2.6 + i * 0.25, 0.3);
        if (ok > 0) emoji(c, '✅', 360, 0, 100, { scale: back(ok) });
        c.restore();
        if (i < 2) { c.fillStyle = '#25a5ae'; c.beginPath(); c.moveTo(W / 2 - 30, y + 125); c.lineTo(W / 2 + 30, y + 125); c.lineTo(W / 2, y + 170); c.fill(); }
      }));
      caption(c, '少一個，就只能跑 60Hz', t, 3.2);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('螢幕 144Hz', '144Hz', '144Hz 到底是什麼意思？', '🖥️'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 1, 'Hz ＝ 每秒更新幾次畫面'),
      refresh, chain,
      H.end('買螢幕前看一下'),
    ],
  };
})();
