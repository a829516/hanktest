// Post 28: Hi-Res audio — denser sampling (illustrative) and the whole chain must support it.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#5b3cc4', mid: '#8b6cf0', light: '#f0ebff' };
  const Q = '「Hi-Res Audio」標章\n代表什麼？', OPTS = ['支援高解析音訊規格', '一定是降噪耳機', '電池特別耐用'];

  // the same wave sampled coarsely vs finely: step bars approximate the curve
  const sampling = {
    dur: 6.0, pops: [0.3, 2.2],
    draw(c, t) {
      bg(c, '#fffaf3', '#f0ebff');
      title(c, '把聲音切成很多小格', t, 0, 290, '#5b3cc4', 78);
      text(c, '（示意圖）', W / 2, 370, 40, '#4a5566', 'center', 700);
      const wave = (x0, y0, w, h, n, col, show) => {
        const steps = Math.round(n * show);
        for (let k = 0; k < steps; k++) {
          const u = k / n, v = Math.sin(u * Math.PI * 4) * 0.8;
          rrect(c, x0 + u * w, y0 - Math.max(0, v) * h, w / n - 2, Math.abs(v) * h, 3, col);
          if (v < 0) rrect(c, x0 + u * w, y0, w / n - 2, -v * h, 3, col);
        }
        c.strokeStyle = '#18202b'; c.lineWidth = 4; c.beginPath();
        for (let k = 0; k <= 120; k++) { const u = k / 120; const x = x0 + u * w, y = y0 - Math.sin(u * Math.PI * 4) * 0.8 * h; k ? c.lineTo(x, y) : c.moveTo(x, y); }
        c.stroke();
      };
      text(c, '格子少（像一般音質）', 100, 480, 44, '#18202b', 'left');
      wave(100, 650, 880, 130, 14, '#b9a6ff', ease(prog(t, 0.3, 1.4)));
      if (t > 2.2) { text(c, '格子多（像高解析）', 100, 900, 44, '#5b3cc4', 'left'); wave(100, 1070, 880, 130, 60, '#8b6cf0', ease(prog(t, 2.2, 1.4))); }
      caption(c, '切得越細，越接近原本的聲音', t, 3.8);
    },
  };

  // the whole chain must support it; one weak link narrows the pipe
  const chain = {
    dur: 5.4, pops: [0.3, 0.8, 1.3, 2.8],
    draw(c, t) {
      bg(c, '#fffaf3', '#f0ebff');
      title(c, '整條路都要支援', t, 0, 290, '#5b3cc4', 84);
      const nodes = [[180, '🎼', '音源'], [540, '📱', '播放裝置'], [900, '🎧', '耳機']];
      const weak = t > 2.8;
      // pipes
      const pipe = (x0, x1, thick) => rrect(c, x0, 760 - thick / 2, x1 - x0, thick, thick / 2, '#8b6cf0');
      if (t > 0.6) pipe(260, 460, 70);
      if (t > 1.1) pipe(620, 820, weak ? lerp(70, 16, clamp((t - 2.8) / 0.5)) : 70);
      for (let k = 0; k < 5; k++) { const u = ((t * 0.5 + k / 5) % 1); emoji(c, '🎵', lerp(260, 820, u), 700, weak && u > 0.55 ? 30 : 50); }
      nodes.forEach(([x, e, s], i) => pop(c, t, 0.3 + i * 0.5, k => {
        c.save(); c.translate(x, 760); c.scale(k, k);
        c.beginPath(); c.arc(0, 0, 90, 0, 7); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = '#d8ccff'; c.lineWidth = 8; c.stroke();
        emoji(c, e, 0, 0, 90); c.restore();
        text(c, s, x, 900, 42, '#18202b', 'center', 900, k);
      }));
      if (weak) text(c, '耳機只用一般藍牙編碼 → 卡在這裡', W / 2, 1080, 44, '#e5484d', 'center', 900, prog(t, 3.0));
      caption(c, '少一個環節，就聽不到高解析', t, 3.4);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('Hi-Res 標章', 'Hi-Res', '這個金色標章是什麼？', '🎵'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 0, '支援高解析音訊規格'),
      sampling, chain,
      H.end('買耳機前看一下'),
    ],
  };
})();
