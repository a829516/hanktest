// Post 23: projector brightness — only ANSI lumens are comparable; ambient light washes the picture out.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#b5303a', mid: '#e5585f', light: '#ffecec' };
  const Q = '比較投影機亮度\n要看哪種流明？', OPTS = ['ANSI 流明', '燈泡流明', '數字最大的那個'];

  // three spec stickers; the ones without a standard measurement deflate
  const stickers = {
    dur: 5.6, pops: [0.3, 0.7, 1.1, 2.6],
    draw(c, t) {
      bg(c, '#fffaf3', '#ffecec');
      title(c, '包裝上的流明，量法不一樣', t, 0, 290, '#b5303a', 70);
      const items = [[230, '8000', '某種流明', false], [540, '5000', '燈泡流明', false], [850, '1500', 'ANSI 流明', true]];
      const d = ease(prog(t, 2.4, 1.0));
      items.forEach(([x, num, kind, honest], i) => pop(c, t, 0.3 + i * 0.4, s => {
        const shrink = honest ? 1 : 1 - 0.22 * d;
        c.save(); c.translate(x, 760); c.scale(s * shrink, s * shrink);
        c.beginPath(); c.arc(0, 0, 130, 0, 7); c.fillStyle = honest ? '#1f9d55' : '#f08c3a'; c.fill();
        text(c, num, 0, -15, 72, '#fff'); text(c, kind, 0, 55, 34, '#fff', 'center', 700);
        c.restore();
        if (d > 0.6) text(c, honest ? '✅ 有統一標準' : '❓ 沒統一量法', x, 1000, 40, honest ? '#1f9d55' : '#e5484d', 'center', 900, prog(t, 3.0));
      }));
      caption(c, '比亮度，只比 ANSI 流明', t, 3.4);
    },
  };

  // the same projector in a dark room vs a lit living room
  const room = {
    dur: 5.4, pops: [0.3, 1.8],
    draw(c, t) {
      bg(c, '#fffaf3', '#ffecec');
      title(c, '開燈之後，畫面就變淡', t, 0, 290, '#b5303a', 74);
      const light = ease(prog(t, 1.8, 1.0));
      [[620, '🌙 關燈的房間', 0], [1100, '☀️ 開燈的客廳', light]].forEach(([y, label, amb], i) => {
        rrect(c, 120, y - 170, 840, 340, 20, i ? `rgb(${lerp(40, 235, amb)},${lerp(40, 230, amb)},${lerp(48, 215, amb)})` : '#262a33');
        // projected picture: contrast drops as ambient light rises
        c.save(); c.globalAlpha = 1 - 0.7 * amb;
        rrect(c, 220, y - 120, 640, 240, 12, '#3d8be0'); emoji(c, '🏔️', 540, y, 150);
        c.restore();
        if (i && amb > 0) emoji(c, '💡', 900, y - 130, 70, { alpha: amb });
        text(c, label, 120, y - 205, 46, '#18202b', 'left');
      });
      caption(c, '環境越亮，需要的流明越高', t, 3.0);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('投影機 流明', '流明', '要怎麼看才不會被騙？', '📽️'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 0, '比亮度看 ANSI 流明'),
      stickers, room,
      H.end('買投影機前看一下'),
    ],
  };
})();
