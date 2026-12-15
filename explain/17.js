// Post 17: static (HDR10) vs dynamic (Dolby Vision / HDR10+) metadata; HDR is not resolution.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#5b3cc4', mid: '#8b6cf0', light: '#f0ebff' };
  const Q = 'Dolby Vision 和 HDR10\n最大差別？', OPTS = ['可逐場景調整', '只是品牌不同', '解析度比較高'];

  const scenesArt = [['🌙', '#1b2340', 'brightness(1)'], ['🏖️', '#7cc6ff', 'brightness(1)'], ['🔥', '#3a1a0a', 'brightness(1)']];
  const thumb = (c, x, y, i, filter) => {
    const [e, col] = scenesArt[i];
    c.save(); c.filter = filter;
    rrect(c, x - 140, y - 100, 280, 200, 18, col); emoji(c, e, x, y, 120);
    c.restore();
  };

  // one setting for the whole film vs a setting per scene
  const meta = {
    dur: 6.4, pops: [0.3, 2.2, 2.6, 3.0],
    draw(c, t) {
      bg(c, '#fffaf3', '#f0ebff');
      title(c, '一部片裡，亮暗差很多', t, 0, 290, '#5b3cc4', 76);
      const xs = [220, 540, 860];
      // HDR10: one fixed setting → night too dark, beach blown out
      const a = prog(t, 0.3, 0.4);
      if (a > 0) {
        text(c, 'HDR10：整部片一組設定', 80, 440, 46, '#18202b', 'left', 900, a);
        const f = ['brightness(0.45)', 'brightness(1.7) saturate(0.6)', 'brightness(0.9)'];
        xs.forEach((x, i) => thumb(c, x, 590, i, f[i]));
        text(c, '太暗 😕', 220, 730, 38, '#e5484d', 'center', 900, a); text(c, '過曝 😵', 540, 730, 38, '#e5484d', 'center', 900, a);
      }
      // Dolby Vision: each scene gets its own tuning
      const b = prog(t, 2.0, 0.4);
      if (b > 0) {
        text(c, 'Dolby Vision：每個場景各自調', 80, 880, 46, '#18202b', 'left', 900, b);
        xs.forEach((x, i) => { thumb(c, x, 1030, i, 'none'); pop(c, t, 2.2 + i * 0.4, s => emoji(c, '🎚️', x + 110, 950, 60, { scale: s })); });
        xs.forEach((x, i) => text(c, '剛好 👍', x, 1170, 38, '#1f9d55', 'center', 900, prog(t, 2.4 + i * 0.4)));
      }
      caption(c, '動態調整，亮處暗處都看得清楚', t, 3.8);
    },
  };

  // HDR vs 4K: two different things
  const notRes = {
    dur: 5.0, pops: [0.3, 1.4],
    draw(c, t) {
      bg(c, '#fffaf3', '#f0ebff');
      title(c, 'HDR 不是解析度', t, 0, 290, '#5b3cc4', 84);
      pop(c, t, 0.3, s => {
        c.save(); c.translate(W / 2, 640); c.scale(s, s);
        text(c, '4K ＝ 像素有多少', 0, -170, 54, '#18202b');
        for (let r = 0; r < 6; r++) for (let q = 0; q < 14; q++) rrect(c, -420 + q * 60, -110 + r * 40, 52, 32, 6, (r + q) % 2 ? '#8b6cf0' : '#b9a6ff');
        c.restore();
      });
      pop(c, t, 1.4, s => {
        c.save(); c.translate(W / 2, 1080); c.scale(s, s);
        text(c, 'HDR ＝ 亮暗範圍有多大', 0, -150, 54, '#18202b');
        const g = c.createLinearGradient(-420, 0, 420, 0); g.addColorStop(0, '#000'); g.addColorStop(1, '#fff8d6');
        rrect(c, -420, -60, 840, 120, 30, g);
        emoji(c, '🌑', -480, 0, 70); emoji(c, '☀️', 480, 0, 80);
        c.restore();
      });
      caption(c, '兩個是不同的東西', t, 2.4);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('Dolby Vision', 'Dolby Vision', '和 HDR10 差在哪？', '📺'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 0, 'Dolby Vision 可以逐場景調整'),
      meta, notRes,
      H.end('買電視前看一下'),
    ],
  };
})();
