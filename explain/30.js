// Post 30: RAID 1 mirroring — survives a dead disk, halves capacity, and still mirrors your mistakes.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#b5303a', mid: '#e5585f', light: '#ffecec' };
  const Q = '「RAID 1」是什麼？', OPTS = ['兩顆存一樣的資料', '兩顆容量相加', '硬碟加速模式'];

  const disk = (c, x, y, label, files, dead) => {
    rrect(c, x - 150, y - 170, 300, 340, 26, dead ? '#5f6b7a' : '#2b2f36');
    text(c, label, x, y - 125, 44, '#fff');
    for (let k = 0; k < files; k++) emoji(c, '📄', x - 70 + (k % 3) * 70, y - 30 + Math.floor(k / 3) * 80, 54, { alpha: dead ? 0.25 : 1 });
  };

  // each new file is written to both disks; then disk B dies and disk A still has everything
  const mirror = {
    dur: 6.0, pops: [0.4, 1.2, 2.0, 3.4],
    draw(c, t) {
      bg(c, '#fffaf3', '#ffecec');
      title(c, 'RAID 1 ＝ 照鏡子', t, 0, 290, '#b5303a', 82);
      const files = Math.min(6, Math.floor(Math.max(0, t - 0.4) / 0.4));
      const dead = t > 3.4;
      disk(c, 290, 820, '硬碟 A', files, false);
      disk(c, 790, 820, '硬碟 B', files, dead);
      if (files < 6) {
        const u = ((t - 0.4) / 0.4) % 1;
        emoji(c, '📄', W / 2, lerp(460, 620, u), 60);
        c.strokeStyle = '#e5585f'; c.lineWidth = 6; c.setLineDash([12, 10]);
        c.beginPath(); c.moveTo(W / 2, 600); c.lineTo(330, 660); c.moveTo(W / 2, 600); c.lineTo(750, 660); c.stroke(); c.setLineDash([]);
      }
      if (dead) {
        emoji(c, '💥', 790, 820, 220 * back(prog(t, 3.4, 0.4)), { alpha: 0.9 });
        text(c, '✅ 檔案都還在', 290, 1060, 50, '#1f9d55', 'center', 900, prog(t, 3.8));
      }
      caption(c, '壞一顆，另一顆還有完整資料', t, 4.0);
    },
  };

  // capacity halves, and a mistaken delete is mirrored too
  const caveat = {
    dur: 5.8, pops: [0.3, 2.4, 3.2],
    draw(c, t) {
      bg(c, '#fffaf3', '#ffecec');
      title(c, '但有兩件事要知道', t, 0, 290, '#b5303a', 80);
      text(c, '① 容量剩一半', 100, 440, 50, '#18202b', 'left', 900, prog(t, 0.2));
      const p = ease(prog(t, 0.4, 0.8));
      rrect(c, 100, 500, 880, 80, 40, '#e4e8ee');
      rrect(c, 100, 500, 880 * lerp(1, 0.5, p), 80, 40, '#38b277');
      text(c, p > 0.9 ? '4TB × 2 → 實際可用約 4TB' : '4TB × 2', 540, 542, 42, '#18202b');
      const d = prog(t, 2.4, 0.4);
      if (d > 0) {
        text(c, '② 誤刪也會「同步」', 100, 720, 50, '#18202b', 'left', 900, d);
        disk(c, 290, 1000, '硬碟 A', t > 3.2 ? 2 : 3, false);
        disk(c, 790, 1000, '硬碟 B', t > 3.2 ? 2 : 3, false);
        emoji(c, '🗑️', W / 2, 860, 90, { scale: back(d) });
        if (t > 3.2) text(c, '❌ 兩顆一起不見', W / 2, 1240, 50, '#e5484d', 'center', 900, prog(t, 3.3));
      }
      caption(c, 'RAID 不等於備份', t, 3.8);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('RAID 1', 'RAID 1', '兩顆硬碟組起來是什麼？', '💽'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 0, 'RAID 1 ＝ 鏡像，兩顆一樣'),
      mirror, caveat,
      H.end('組 NAS 前看一下'),
    ],
  };
})();
