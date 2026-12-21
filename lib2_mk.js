// Shared post builder for v2 quiz-format posts.
const { h } = require('./lib2');

const mk = ({ theme, emoji, title, q, opts, a, why, body, bonus, save, tags, hook, brand, baseTags = '#冷知識 #生活小知識 #符號解密 #實用知識 #收藏' }) => ({
  theme,
  slides: [h.cover({ emoji, title, brand }), h.quiz(q, opts), h.answer(q, opts, a, why), ...body, h.bonus(...bonus), h.end()],
  caption: `${hook}

🤔 先猜猜看：
${opts.map((o, i) => `${'ABC'[i]} ${o}`).join('\n')}

答案在第 3 張 👉 滑過去看看你猜對了沒！
🎁 最後還有一個加碼冷知識

💬 留言告訴我你猜 A、B 還是 C！
📤 傳給買 3C 前一定會問你的那個朋友
🔖 收藏起來，${save}

${[...tags.split(/\s+/).filter(Boolean).slice(0, 3), ...baseTags.split(/\s+/).filter(Boolean)].filter((x, i, a) => a.indexOf(x) === i).slice(0, 5).join(' ')}`,
});


module.exports = { mk };
