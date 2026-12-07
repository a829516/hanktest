// Post 09: GaN chargers and why charging speed is the minimum of phone/charger/cable.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#1f7a4d', mid: '#38b277', light: '#e6f7ee' };
  const Q = '充電頭上的「GaN」\n是什麼？', OPTS = ['一種快充協議', '氮化鎵材料', '品牌名稱'];

  // same 65W: an old silicon brick shrinks into a small GaN cube and stops overheating
  const shrink = {
    dur: 5.2, pops: [0.3, 1.6, 2.8],
    draw(c, t) {
      bg(c, '#fffaf3', '#e6f7ee');
      title(c, '一樣是 65W', t, 0, 290, '#1f7a4d', 84);
      const p = ease(prog(t, 1.4, 1.2));
      // left: traditional silicon charger, with heat waves
      const bw = 330, bh = 420;
      rrect(c, 120, 900 - bh / 2, bw, bh, 40, '#dfe3e8', '#9aa4b1', 8);
      text(c, '傳統', 285, 870, 54, '#4a5566'); text(c, '65W', 285, 950, 64, '#18202b');
      for (let k = 0; k < 3; k++) emoji(c, '♨️', 200 + k * 85, 600 - ((t * 120 + k * 40) % 80), 64, { alpha: 0.8 });
      text(c, '大又燙', 285, 1180, 50, '#e5484d');
      // right: GaN charger that shrinks into place
      const gw = lerp(330, 200, p), gh = lerp(420, 230, p);
      rrect(c, 760 - gw / 2, 900 - gh / 2, gw, gh, 36, '#38b277');
      text(c, 'GaN', 760, 870, 60, '#fff'); text(c, '65W', 760, 945, 56, '#fff');
      if (p > 0.9) text(c, '小又涼 😎', 760, 1180, 50, '#1f9d55', 'center', 900, prog(t, 2.6, 0.3));
      caption(c, '氮化鎵：體積更小、效率更高', t, 2.8);
    },
  };

  // three pipes: the narrowest one sets the speed
  const pipes = {
    dur: 5.6, pops: [0.3, 0.8, 1.3, 2.6],
    draw(c, t) {
      bg(c, '#fffaf3', '#e6f7ee');
      title(c, '充多快？看最小的那個', t, 0, 290, '#1f7a4d', 76);
      const parts = [['🔌', '充電頭', 65], ['➰', '充電線', 60], ['📱', '手機', 25]];
      parts.forEach(([e, name, w], i) => pop(c, t, 0.3 + i * 0.5, s => {
        const y = 560 + i * 280;
        c.save(); c.translate(0, y);
        emoji(c, e, 150, 0, 110, { scale: s });
        text(c, name, 150, 95, 44, '#18202b');
        const maxW = 700, bw = maxW * w / 65 * s;
        rrect(c, 260, -45, maxW, 90, 45, '#dfe3e8');
        rrect(c, 260, -45, bw, 90, 45, i === 2 ? '#e5484d' : '#38b277');
        text(c, `最多 ${w}W`, 260 + maxW - 20, 0, 48, '#18202b', 'right');
        c.restore();
      }));
      const r = prog(t, 2.4, 0.5);
      if (r > 0) pop(c, t, 2.4, s => { c.save(); c.translate(W / 2, 1380); c.scale(s, s); rrect(c, -300, -80, 600, 160, 40, '#18202b'); text(c, '實際 ≈ 25W', 0, 4, 80, '#ffd23f'); c.restore(); });
      caption(c, '充電頭再大，手機也不會更快', t, 3.0);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('充電頭 GaN', 'GaN', 'GaN 到底好在哪？', '🔌'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 1, 'GaN ＝ 氮化鎵材料'),
      shrink, pipes,
      H.end('買充電頭前看一下'),
    ],
  };
})();
