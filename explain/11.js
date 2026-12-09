// Post 11: AX3000 is a sum of bands; higher bands are faster but weaker through walls; broadband is the cap.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#1e5aa8', mid: '#3d8be0', light: '#e8f2ff' };
  const Q = '路由器的「AX3000」\n代表什麼？', OPTS = ['網速可達 3000', '各頻段速率加起來', '可連 3000 台'];

  // 574 + 2402 ≈ 3000
  const sum = {
    dur: 5.2, pops: [0.3, 1.0, 1.9],
    draw(c, t) {
      bg(c, '#fffaf3', '#e8f2ff');
      title(c, 'AX3000 是「加起來」的', t, 0, 290, '#1e5aa8', 74);
      const a = ease(prog(t, 0.3, 0.6)), b = ease(prog(t, 1.0, 0.6));
      rrect(c, 140, 520, 800 * 574 / 2976 * a, 120, 24, '#38b277'); if (a > 0.5) text(c, '2.4GHz 574', 160, 580, 44, '#18202b', 'left');
      rrect(c, 140, 700, 800 * 2402 / 2976 * b, 120, 24, '#3d8be0'); if (b > 0.5) text(c, '5GHz 2402', 160, 760, 48, '#fff', 'left');
      pop(c, t, 1.9, s => { c.save(); c.translate(W / 2, 960); c.scale(s, s); text(c, '＝ 約 3000 Mbps', 0, 0, 80, '#18202b'); c.restore(); });
      pop(c, t, 2.6, s => {
        c.save(); c.translate(W / 2, 1220); c.scale(s, s);
        emoji(c, '📱', -300, 0, 120); text(c, '一支手機一次只連一個頻段', 60, -20, 46, '#18202b'); text(c, '實際速度還會更低', 60, 50, 44, '#e5484d');
        c.restore();
      });
      caption(c, '是理論加總，不是你的網速', t, 3.2);
    },
  };

  // waves leaving the router: 2.4GHz gets through two walls, 5GHz one, 6GHz fades early
  const walls = {
    dur: 5.4, pops: [0.3, 1.2],
    draw(c, t) {
      bg(c, '#fffaf3', '#e8f2ff');
      title(c, '頻率越高越快，但越怕牆', t, 0, 290, '#1e5aa8', 70);
      const bands = [[520, '2.4GHz', '#38b277', 2.2, '🐢 慢但穿牆強'], [860, '5GHz', '#3d8be0', 1.3, '⚡ 快、穿牆普通'], [1200, '6GHz', '#8b6cf0', 0.6, '🚀 最快、最怕牆']];
      bands.forEach(([y, name, col, reach, desc], i) => {
        emoji(c, '📡', 110, y, 100);
        text(c, name, 110, y + 90, 40, col);
        [440, 760].forEach(x => rrect(c, x, y - 110, 40, 220, 6, '#b08968'));
        const r = (t - 0.3) * 1.4;
        for (let k = 0; k < 4; k++) {
          const d0 = r - k * 0.35; if (d0 < 0) continue; const d = d0 % 2.6;
          const x = 200 + d * 300, maxX = 200 + reach * 300;
          if (x > maxX) continue;
          const fade = 1 - (x - 200) / (maxX - 200);
          c.strokeStyle = col; c.lineWidth = 12; c.globalAlpha = clamp(fade);
          c.beginPath(); c.arc(x - 60, y, 70, -0.7, 0.7); c.stroke(); c.globalAlpha = 1;
        }
        text(c, desc, 980, y + 150, 42, col, 'right', 900, prog(t, 1.5 + i * 0.3, 0.3));
      });
      caption(c, '牆多的房間，2.4GHz 反而較穩', t, 3.4);
    },
  };

  // broadband plan is the narrow pipe
  const plan = {
    dur: 4.6, pops: [0.3, 1.6],
    draw(c, t) {
      bg(c, '#fffaf3', '#e8f2ff');
      title(c, '網速上限是你的寬頻方案', t, 0, 290, '#1e5aa8', 70);
      const ys = 820;
      emoji(c, '🌐', 120, ys, 110); text(c, '寬頻 100M', 120, ys + 110, 40, '#e5484d');
      rrect(c, 200, ys - 25, 260, 50, 25, '#e5484d');
      emoji(c, '📡', 540, ys, 120); text(c, 'AX3000', 540, ys + 110, 40, '#1e5aa8');
      rrect(c, 620, ys - 70, 280, 140, 40, '#3d8be0');
      emoji(c, '📱', 980, ys, 110);
      for (let k = 0; k < 4; k++) { const x = 200 + ((t * 220 + k * 120) % 780); emoji(c, '📦', x, ys, x < 460 ? 40 : 70); }
      pop(c, t, 1.6, s => { c.save(); c.translate(W / 2, 1200); c.scale(s, s); rrect(c, -330, -80, 660, 160, 40, '#18202b'); text(c, '實際最多 ≈ 100M', 0, 4, 66, '#ffd23f'); c.restore(); });
      caption(c, '換再好的路由器，也超不過寬頻', t, 2.2);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('路由器 AX3000', 'AX3000', '網速就有 3000 嗎？', '📶'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 1, '各頻段理論速率的加總'),
      sum, walls, plan,
      H.end('買路由器前看一下'),
    ],
  };
})();
