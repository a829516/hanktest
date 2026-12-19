// Post 21: Bluetooth version is the road (stability, power); the codec is the cargo (sound quality).
(() => {
  const { W, bg, rrect, text, emoji, pop, caption, title, prog, ease, back, lerp, clamp } = H;
  const theme = { dark: '#0f6f78', mid: '#25a5ae', light: '#e3f7f8' };
  const Q = '藍牙版本越新\n音質一定越好嗎？', OPTS = ['一定越好', '不一定，看編碼格式', '版本和音質相反'];

  // the road gets smoother with each version, but the cargo box only grows with a better codec
  const road = {
    dur: 6.4, pops: [0.4, 1.4, 2.4, 3.6, 4.4],
    draw(c, t) {
      bg(c, '#fffaf3', '#e3f7f8');
      title(c, '版本是「路」，編碼是「貨」', t, 0, 290, '#0f6f78', 72);
      const vers = ['4.2', '5.0', '5.3'];
      const vi = Math.min(2, Math.floor(Math.max(0, t - 0.4) / 1.0));
      const codecs = [['SBC', 70], ['AAC', 95], ['LDAC', 125]];
      const ci = t < 3.6 ? 0 : Math.min(2, Math.floor((t - 3.6) / 0.8) + 1);
      const y = 760;
      emoji(c, '📱', 110, y, 110); emoji(c, '🎧', 970, y, 110);
      // road: wider and with smoother lines as version rises
      const w = [70, 110, 140][vi];
      rrect(c, 180, y - w / 2, 720, w, w / 2, '#2b2f36');
      for (let k = 0; k < 10; k++) rrect(c, 200 + k * 70, y - 4, 36, 8, 4, vi === 0 && k % 3 === 0 ? '#2b2f36' : '#ffd23f');
      const x = 200 + ((t * 260) % 680);
      const [cname, size] = codecs[ci];
      emoji(c, '🚚', x, y - w / 2 - 40, 90);
      rrect(c, x - size / 2, y - w / 2 - 110 - size / 2, size, size, 12, '#8b6cf0'); text(c, '🎵', x, y - w / 2 - 110, size * 0.5, '#fff');
      rrect(c, 140, 1000, 360, 110, 30, '#0f6f78'); text(c, `藍牙 ${vers[vi]}`, 320, 1056, 56, '#fff');
      rrect(c, 580, 1000, 360, 110, 30, '#8b6cf0'); text(c, `編碼 ${cname}`, 760, 1056, 56, '#fff');
      text(c, '路更穩、更省電', 320, 1170, 42, '#0f6f78', 'center', 900, prog(t, 1.4));
      text(c, '音質細節更多', 760, 1170, 42, '#8b6cf0', 'center', 900, prog(t, 3.6));
      caption(c, '音質主要看編碼，不是版本', t, 4.8);
    },
  };

  // only the codecs both sides support get used
  const match = {
    dur: 5.0, pops: [0.3, 0.9, 2.4],
    draw(c, t) {
      bg(c, '#fffaf3', '#e3f7f8');
      title(c, '兩邊都支援的才會用', t, 0, 290, '#0f6f78', 78);
      const phone = ['SBC', 'AAC', 'LDAC'], buds = ['SBC', 'AAC'];
      const hl = prog(t, 2.2, 0.4);
      [[300, '📱 手機', phone], [780, '🎧 耳機', buds]].forEach(([x, label, list], i) => pop(c, t, 0.3 + i * 0.6, s => {
        c.save(); c.translate(x, 0); c.scale(s, 1);
        text(c, label, 0, 470, 56, '#18202b');
        list.forEach((name, k) => {
          const best = name === 'AAC' && hl > 0;
          rrect(c, -170, 560 + k * 170, 340, 130, 30, best ? '#38b277' : '#fff', best ? '#1f9d55' : '#c9eef0', 8);
          text(c, name, 0, 628 + k * 170, 60, best ? '#fff' : '#18202b');
        });
        c.restore();
      }));
      if (hl > 0) { text(c, '→ 實際用 AAC ✅', W / 2, 1150, 60, '#1f9d55', 'center', 900, hl); text(c, '（手機的 LDAC 用不到）', W / 2, 1240, 44, '#4a5566', 'center', 700, hl); }
      caption(c, '買耳機先看手機支援什麼', t, 3.0);
    },
  };

  window.SPEC = {
    theme,
    scenes: [
      H.hook('藍牙 5.3', '5.3', '音質真的比較好嗎？', '🎧'),
      H.quiz(Q, OPTS),
      H.answer(Q, OPTS, 1, '音質主要看編碼格式'),
      road, match,
      H.end('買藍牙耳機前看一下'),
    ],
  };
})();
