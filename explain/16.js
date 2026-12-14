// Post 16: OIS moves the lens against the shake; EIS crops and re-centres the frame.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#0f6f78', mid: '#25a5ae', light: '#e3f7f8' };
  const Q = '相機規格的「OIS」\n是什麼？', OPTS = ['光學防手震', '自動對焦', '夜景模式'];

  // phone shakes; with OIS the lens slides the opposite way and the photo stays sharp
  const ois = {
    dur: 6.0, pops: [0.3, 1.6],
    draw(c, t) {
      bg(c, '#fffaf3', '#e3f7f8');
      title(c, '手一直在抖，照片怎麼不糊？', t, 0, 290, '#0f6f78', 66);
      const shake = Math.sin(t * 22) * 22 + Math.sin(t * 13) * 10;
      [[300, '沒有 OIS', false], [780, '有 OIS', true]].forEach(([x, label, on], i) => {
        const show = prog(t, 0.3 + i * 1.3, 0.3); if (show <= 0) return;
        c.save(); c.globalAlpha = show;
        text(c, label, x, 430, 54, on ? '#1f9d55' : '#e5484d');
        // phone body shaking
        c.save(); c.translate(x + shake, 680);
        rrect(c, -130, -190, 260, 380, 36, '#18202b');
        // lens: follows the phone, or counter-moves when OIS is on
        const lensX = on ? -shake : 0;
        c.beginPath(); c.arc(lensX, -90, 52, 0, 7); c.fillStyle = '#3a4656'; c.fill();
        c.beginPath(); c.arc(lensX, -90, 30, 0, 7); c.fillStyle = '#6fb6ff'; c.fill();
        c.restore();
        // resulting photo
        rrect(c, x - 200, 950, 400, 300, 20, '#d6eefc');
        c.save(); c.beginPath(); c.roundRect(x - 200, 950, 400, 300, 20); c.clip();
        if (!on) { for (let k = -3; k <= 3; k++) emoji(c, '🐱', x + k * 9, 1100, 190, { alpha: 0.22 }); }
        else emoji(c, '🐱', x, 1100, 190);
        c.restore();
        text(c, on ? '清楚 😎' : '糊掉 😵', x, 1310, 48, on ? '#1f9d55' : '#e5484d');
        c.restore();
      });
      caption(c, '鏡頭反方向移動，抵消晃動', t, 2.8);
    },
  };

  // EIS: crop box tracks the subject inside a jittering full frame
  const eis = {
    dur: 5.2, pops: [0.3, 1.4],
    draw(c, t) {
      bg(c, '#fffaf3', '#e3f7f8');
      title(c, 'EIS 電子防手震：裁切畫面', t, 0, 290, '#0f6f78', 70);
      const jx = Math.sin(t * 18) * 28, jy = Math.cos(t * 15) * 22;
      const fx = 140, fy = 450, fw = 800, fh = 600;
      rrect(c, fx, fy, fw, fh, 20, '#2b2f36');
      c.save(); c.beginPath(); c.rect(fx, fy, fw, fh); c.clip();
      emoji(c, '🏃', W / 2 + jx, fy + fh / 2 + jy, 230);
      emoji(c, '🌳', fx + 120 + jx, fy + 420 + jy, 150); emoji(c, '🌳', fx + 680 + jx, fy + 420 + jy, 150);
      c.restore();
      const on = prog(t, 1.4, 0.4);
      if (on > 0) {
        c.save(); c.globalAlpha = on; c.setLineDash([24, 16]); c.strokeStyle = '#ffd23f'; c.lineWidth = 10;
        c.strokeRect(fx + 110 + jx, fy + 90 + jy, fw - 220, fh - 180); c.restore();
        text(c, '只保留黃框裡的畫面', W / 2, 1120, 50, '#18202b', 'center', 900, on);
      }
      text(c, '所以畫面會被裁小一點', W / 2, 1210, 46, '#4a5566', 'center', 700, prog(t, 2.2));
      caption(c, '很多手機 OIS ＋ EIS 一起用', t, 3.0);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('手機寫 OIS', 'OIS', '這三個字母是什麼？', '📷'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 0, 'OIS ＝ 光學防手震'),
      ois, eis,
      H.end('買手機前看一下'),
    ],
  };
})();
