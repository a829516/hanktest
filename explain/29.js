// Post 29: NAS — a storage box on the home network that every device can reach; still needs a backup.
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#0f6f78', mid: '#25a5ae', light: '#e3f7f8' };
  const Q = '「NAS」是什麼？', OPTS = ['接在網路上的儲存設備', '一種顯示卡', '手機作業系統'];

  const nasBox = (c, x, y, s = 1) => {
    c.save(); c.translate(x, y); c.scale(s, s);
    rrect(c, -110, -140, 220, 280, 24, '#2b2f36');
    for (let k = 0; k < 2; k++) rrect(c, -80 + k * 90, -110, 70, 200, 10, '#5f6b7a');
    c.beginPath(); c.arc(70, 115, 8, 0, 7); c.fillStyle = '#38b277'; c.fill();
    c.restore();
  };

  // devices around the NAS send and receive files over the home network
  const hub = {
    dur: 6.0, pops: [0.3, 1.0, 1.4, 1.8, 2.2],
    draw(c, t) {
      bg(c, '#fffaf3', '#e3f7f8');
      title(c, '全家共用的「私人雲端」', t, 0, 290, '#0f6f78', 74);
      const cx = W / 2, cy = 820;
      pop(c, t, 0.3, s => { nasBox(c, cx, cy, s); text(c, 'NAS', cx, cy + 190, 48, '#0f6f78', 'center', 900, s); });
      const devices = [[180, 520, '📱', '手機'], [900, 520, '💻', '電腦'], [180, 1130, '📺', '電視'], [900, 1130, '📷', '相機']];
      devices.forEach(([x, y, e, name], i) => pop(c, t, 1.0 + i * 0.4, s => {
        c.setLineDash([14, 12]); c.strokeStyle = '#25a5ae'; c.lineWidth = 6; c.beginPath(); c.moveTo(x, y); c.lineTo(cx, cy); c.stroke(); c.setLineDash([]);
        const u = ((t * 0.6 + i * 0.25) % 1), toNas = i % 2 === 0;
        emoji(c, i === 2 ? '🎬' : '🖼️', lerp(toNas ? x : cx, toNas ? cx : x, u), lerp(toNas ? y : cy, toNas ? cy : y, u), 50);
        c.beginPath(); c.arc(x, y, 90, 0, 7); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = '#c9eef0'; c.lineWidth = 8; c.stroke();
        emoji(c, e, x, y, 90, { scale: s }); text(c, name, x, y + 130, 40, '#18202b', 'center', 900, s);
      }));
      caption(c, '照片自動備份、影片隨處播', t, 3.4);
    },
  };

  // only one copy is risky; a second copy elsewhere saves the day
  const backup = {
    dur: 5.4, pops: [0.3, 1.6, 2.8],
    draw(c, t) {
      bg(c, '#fffaf3', '#e3f7f8');
      title(c, 'NAS 不等於備份', t, 0, 290, '#0f6f78', 84);
      const boom = prog(t, 1.6, 0.4);
      // left: NAS only
      text(c, '只放在 NAS', 290, 440, 46, '#18202b');
      nasBox(c, 290, 700, 0.9);
      if (boom > 0) { emoji(c, '💥', 290, 700, 220 * back(boom), { alpha: 0.9 }); text(c, '❌ 資料全沒了', 290, 960, 46, '#e5484d', 'center', 900, boom); }
      // right: NAS + another copy
      const r = prog(t, 2.8, 0.4);
      if (r > 0) {
        text(c, 'NAS ＋ 另一份', 790, 440, 46, '#18202b', 'center', 900, r);
        nasBox(c, 700, 700, 0.75);
        emoji(c, '💥', 700, 700, 150, { alpha: 0.8 * r });
        emoji(c, '☁️', 900, 620, 110, { scale: back(r) }); emoji(c, '💾', 900, 790, 90, { scale: back(r) });
        text(c, '✅ 還有備份', 790, 960, 46, '#1f9d55', 'center', 900, r);
      }
      caption(c, '重要資料，另外再存一份', t, 3.4);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('NAS 是什麼', 'NAS', '可以當家用雲端嗎？', '🗄️'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 0, '接在網路上的儲存設備'),
      hub, backup,
      H.end('買 NAS 前看一下'),
    ],
  };
})();
