// v2 design system for @fuhao.decoded: bold colour themes, big emoji art, quiz + answer reveal.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const THEMES = {
  blue: ['#1e5aa8', '#3d8be0', '#e8f2ff'],
  green: ['#1f7a4d', '#38b277', '#e6f7ee'],
  orange: ['#c4541a', '#f08c3a', '#fff0e3'],
  purple: ['#5b3cc4', '#8b6cf0', '#f0ebff'],
  red: ['#b5303a', '#e5585f', '#ffecec'],
  teal: ['#0f6f78', '#25a5ae', '#e3f7f8'],
};

const h = {
  cover: ({ emoji, title, badge = '90% 的人答錯', sub = '先猜猜看，答案在第 3 張 👉', brand = '生活符號翻譯機' }) => `
    <div class="cv"><div class="brand">${brand}</div>
    <div class="art">${emoji}</div>
    <h1>${title}</h1>
    <div class="sticker">${badge}</div>
    <p class="cvsub">${sub}</p></div>`,
  quiz: (q, opts) => `<div class="quiz"><div class="kick">🤔 先來猜猜看</div><h2>${q}</h2>
    ${opts.map((o, i) => `<div class="opt"><b>${'ABC'[i]}</b><span>${o}</span></div>`).join('')}
    <p class="hint">想好答案再往下滑 👉</p></div>`,
  answer: (q, opts, correct, why) => `<div class="answer"><div class="kick">✅ 公布答案</div><h2>${q}</h2>
    ${opts.map((o, i) => `<div class="opt ${i === correct ? 'ok' : 'no'}"><b>${'ABC'[i]}</b><span>${o}</span><i>${i === correct ? '✔' : ''}</i></div>`).join('')}
    <div class="why">${why}</div></div>`,
  facts: (kick, title, items) => `<div class="kick">${kick}</div><h2>${title}</h2>
    ${items.map(([e, t, d]) => `<div class="fact"><div class="fe">${e}</div><div><h3>${t}</h3><p>${d}</p></div></div>`).join('')}`,
  table: (kick, title, rows, note = '') => `<div class="kick">${kick}</div><h2>${title}</h2>
    <div class="tbl">${rows.map(([a, b]) => `<div class="tr"><b>${a}</b><span>${b}</span></div>`).join('')}</div>${note ? `<div class="note">${note}</div>` : ''}`,
  bonus: (title, text, emoji = '💡') => `<div class="bonus"><div class="kick">🎁 加碼冷知識</div><div class="bart">${emoji}</div><h2>${title}</h2><p>${text}</p></div>`,
  end: (q = '你剛剛<br>猜對了嗎？') => `<div class="end"><div class="art small">🔖</div><h1>${q}</h1>
    <p class="cvsub">留言打 <b>A、B、C</b> 告訴我<br>還想看哪個符號也可以留言 👇</p>
    <div class="follow">追蹤 @fuhao.decoded<br><small>每天看懂一個生活符號</small></div></div>`,
};

const css = (theme) => {
  const [dark, mid, light] = THEMES[theme];
  return `
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@500;700;900&display=swap');
*{box-sizing:border-box;margin:0}
body{width:1080px;height:1350px;font-family:'Noto Sans TC',sans-serif;color:#18202b;padding:80px 76px;display:flex;flex-direction:column;
 background:radial-gradient(circle at 85% 8%, ${light} 0 220px, transparent 221px), radial-gradient(circle at 5% 95%, ${light} 0 260px, transparent 261px), #fffaf3}
.kick{align-self:flex-start;background:${dark};color:#fff;font-size:36px;font-weight:900;padding:12px 30px;border-radius:40px;margin-bottom:26px}
h2{font-size:72px;font-weight:900;line-height:1.25;margin-bottom:36px}
h3{font-size:54px;font-weight:900;margin-bottom:6px}
p{font-size:40px;font-weight:500;line-height:1.45;color:#4a5566}
.cv,.end{height:100%;display:flex;flex-direction:column;margin:-80px -76px;padding:80px 76px;background:linear-gradient(160deg, ${dark}, ${mid});color:#fff;position:relative;overflow:hidden}
.cv::after,.end::after{content:'';position:absolute;width:700px;height:700px;border-radius:50%;background:rgba(255,255,255,.08);right:-250px;bottom:-250px}
.brand{align-self:flex-start;border:4px solid rgba(255,255,255,.8);font-size:34px;font-weight:900;padding:8px 26px;border-radius:40px}
.art{font-size:300px;line-height:1;margin:50px 0 30px;filter:drop-shadow(0 20px 30px rgba(0,0,0,.25))}
.art.small{font-size:200px;margin:40px 0 20px}
.cv h1,.end h1{font-size:118px;font-weight:900;line-height:1.18}
.cv h1 em,.end h1 em{font-style:normal;color:#ffd23f}
.sticker{position:absolute;right:70px;top:300px;background:#ffd23f;color:#18202b;font-size:46px;font-weight:900;padding:26px 30px;border-radius:24px;transform:rotate(8deg);box-shadow:0 10px 0 rgba(0,0,0,.15)}
.cvsub{margin-top:auto;font-size:48px;color:#fff;font-weight:700;line-height:1.5}
.cvsub b{color:#ffd23f}
.opt{display:flex;align-items:center;gap:34px;background:#fff;border:5px solid ${light};border-radius:32px;padding:30px 40px;margin-bottom:26px;font-size:52px;font-weight:700;box-shadow:0 8px 0 ${light}}
.opt b{width:86px;height:86px;border-radius:50%;background:${dark};color:#fff;display:flex;align-items:center;justify-content:center;font-size:50px;flex:none}
.opt span{flex:1}
.opt i{font-style:normal;font-size:64px;color:#1f9d55}
.opt.ok{border-color:#1f9d55;background:#eafaf0;box-shadow:0 8px 0 #bfe8cf}
.opt.ok b{background:#1f9d55}
.opt.no{opacity:.45}
.hint{margin-top:auto;font-size:44px;font-weight:900;color:${dark}}
.why{margin-top:auto;background:#ffd23f;font-size:44px;font-weight:900;padding:30px 40px;border-radius:30px;line-height:1.45}
.fact{display:flex;align-items:center;gap:36px;background:#fff;border-radius:34px;padding:30px 40px;margin-bottom:24px;box-shadow:0 8px 0 ${light};border-left:16px solid ${mid}}
.fe{font-size:96px;flex:none;width:120px;text-align:center}
.tbl{background:#fff;border-radius:34px;padding:14px 48px;box-shadow:0 8px 0 ${light};margin-bottom:26px}
.tr{display:flex;justify-content:space-between;align-items:center;gap:30px;font-size:48px;padding:20px 0;border-bottom:4px dashed ${light}}
.tr:last-child{border:0}.tr b{font-weight:900;color:${dark};white-space:nowrap}.tr span{text-align:right;font-weight:700}
.note{margin-top:auto;background:#ffd23f;font-size:44px;font-weight:900;padding:28px 40px;border-radius:30px;line-height:1.4}
.bonus{display:flex;flex-direction:column;height:100%}
.bart{font-size:220px;margin:30px 0}
.bonus p b{color:#c4541a}
.bonus p{font-size:50px;color:#18202b;font-weight:700;line-height:1.5;background:#fff;border-radius:34px;padding:40px 46px;box-shadow:0 8px 0 ${light}}
.follow{margin-top:40px;align-self:flex-start;background:#fff;color:${dark};font-size:50px;font-weight:900;padding:26px 40px;border-radius:30px;line-height:1.3}
.follow small{font-size:34px;color:#4a5566}
`;
};

async function render(posts, outDir, only = []) {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  for (const [id, post] of Object.entries(posts)) {
    if (only.length && !only.includes(id)) continue;
    const dir = path.join(outDir, id);
    fs.mkdirSync(dir, { recursive: true });
    for (const f of fs.readdirSync(dir)) if (/^\d+\.jpg$/.test(f)) fs.unlinkSync(path.join(dir, f));
    const c = css(post.theme);
    fs.writeFileSync(path.join(dir, 'caption.txt'), post.caption.trim() + '\n');
    fs.writeFileSync(path.join(dir, 'slides.json'), JSON.stringify({ css: c, slides: post.slides, quiz: post.quizIndex ?? null }));
    for (let i = 0; i < post.slides.length; i++) {
      await p.setContent(`<html><head><meta charset="utf-8"><style>${c}</style></head><body>${post.slides[i]}</body></html>`, { waitUntil: 'networkidle' });
      await p.evaluate(() => document.fonts.ready);
      await p.screenshot({ path: path.join(dir, `${i + 1}.jpg`), type: 'jpeg', quality: 92 });
    }
  }
  await b.close();
}

module.exports = { h, render, css };
