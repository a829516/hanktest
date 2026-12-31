// Post 33: LTPO screens — refresh rate follows the content, so static screens redraw less and save power.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#0f6f78', mid: '#25a5ae', light: '#e3f7f8' };
  const Q = '螢幕寫「LTPO」\n最大的好處是？', OPTS = ['更新率自動調低省電', '螢幕比較亮', '比較不怕摔'];

  const phone = (c, x, y) => { rrect(c, x - 190, y - 340, 380, 680, 50, '#18202b'); rrect(c, x - 170, y - 320, 340, 640, 36, '#fff'); };

  // three modes in turn: scrolling (high Hz), reading (lower), always-on (very low)
  const modes = {
    dur: 7.2, pops: [0.3, 2.6, 4.9],
    draw(c, t) {
      bg(c, '#fffaf3', '#e3f7f8');
      title(c, '看什麼，就刷多快', t, 0, 290, '#0f6f78', 82);
      const m = t < 2.4 ? 0 : t < 4.7 ? 1 : 2;
      const hz = [120, 60, 10][m], label = ['滑動、玩遊戲', '看文章', '螢幕常亮顯示'][m];
      const cx = 340, cy = 820;
      phone(c, cx, cy);
      c.save(); c.beginPath(); c.rect(cx - 170, cy - 320, 340, 640); c.clip();
      if (m === 0) for (let k = 0; k < 8; k++) rrect(c, cx - 140, cy - 300 + ((k * 120 - t * 600) % 960 + 960) % 960 - 60, 280, 90, 16, ['#ffd23f', '#8b6cf0', '#38b277', '#f08c3a'][k % 4]);
      if (m === 1) for (let k = 0; k < 9; k++) rrect(c, cx - 140, cy - 280 + k * 64, k % 3 === 2 ? 180 : 280, 26, 8, '#c8ced6');
      if (m === 2) { c.fillStyle = '#000'; c.fillRect(cx - 170, cy - 320, 340, 640); text(c, '12:30', cx, cy - 40, 80, '#e4e8ee'); }
      c.restore();
      // Hz gauge
      const shown = Math.round(lerp(m === 0 ? 120 : [120, 60, 10][m - 1], hz, ease(prog(t, [0, 2.4, 4.7][m], 0.5))));
      rrect(c, 600, 560, 380, 300, 30, '#fff', '#c9eef0', 8);
      text(c, `${shown}Hz`, 790, 680, 96, '#0f6f78');
      text(c, label, 790, 790, 40, '#18202b');
      const bars = Math.max(1, Math.round(shown / 15));
      for (let k = 0; k < 8; k++) rrect(c, 620 + k * 44, 920, 32, 120, 8, k < bars ? '#25a5ae' : '#e4e8ee');
      text(c, '每秒刷新次數', 790, 1090, 36, '#4a5566', 'center', 700);
      caption(c, '數字依機型而定（示意）', t, 5.4);
    },
  };

  // same hour of reading: fixed 120Hz drains more than LTPO
  const battery = {
    dur: 5.0, pops: [0.3, 2.4],
    draw(c, t) {
      bg(c, '#fffaf3', '#e3f7f8');
      title(c, '刷越少，越省電', t, 0, 290, '#0f6f78', 84);
      const p = ease(prog(t, 0.4, 2.0));
      [[300, '一直 120Hz', 0.4, '#f08c3a'], [780, 'LTPO 自動調', 0.28, '#38b277']].forEach(([x, name, drop, col]) => {
        text(c, name, x, 450, 46, '#18202b');
        rrect(c, x - 120, 520, 240, 460, 34, '#fff', '#18202b', 10); rrect(c, x - 45, 490, 90, 30, 10, '#18202b');
        const lvl = 1 - drop * p;
        rrect(c, x - 100, 540 + 420 * (1 - lvl), 200, 420 * lvl, 24, col);
      });
      if (t > 2.4) pop(c, t, 2.4, s => text(c, '同樣看一段時間（示意）', W / 2, 1150, 42, '#4a5566', 'center', 700, s));
      caption(c, '靜態畫面不必一直重畫', t, 3.0);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('LTPO 螢幕', 'LTPO', '到底好在哪？', '📱'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 0, '更新率自動調整，省電'),
      modes, battery,
      H.end('買手機前看一下'),
    ],
  };
})();
