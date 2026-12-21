"""Publish one standalone quiz Reel with a brand-new question from quizzes.json.

Builds q/NN/slides.json + caption.txt (v2 design), renders with make_reel.js
(countdown + confetti), publishes it, logs the index to quiz_done.txt, commits and pushes.
Usage: python3 quiz_reel.py
"""
import json, subprocess
from pathlib import Path

import publish_reel

ROOT = Path(__file__).parent
DONE = ROOT / "quiz_done.txt"


def main():
    quizzes = json.loads((ROOT / "quizzes.json").read_text())
    done = set(DONE.read_text().split()) if DONE.exists() else set()
    idx = next((i for i in range(len(quizzes)) if str(i) not in done), None)
    if idx is None:
        print("no unused quizzes left")
        return
    qz = quizzes[idx]
    rel = f"q/{idx + 1:02d}"
    folder = ROOT / rel
    folder.mkdir(parents=True, exist_ok=True)
    plain_q = qz["q"].replace("<br>", " ")
    opts = "\n".join(f"{'ABC'[i]} {o}" for i, o in enumerate(qz["opts"]))
    caption = (f"{plain_q} {qz['emoji']}\n\n{opts}\n\n"
               f"倒數 3 秒，先猜再看答案 👀\n💬 留言告訴我你猜 A、B 還是 C！\n"
               f"📤 傳給那個買 3C 前都會問你的朋友\n"
               f"🔖 追蹤 @fuhao.decoded，每天看懂一個 3C 規格\n\n{' '.join(qz['tags'].split()[:3])} #3C #規格解碼")
    (folder / "caption.txt").write_text(caption + "\n")
    subprocess.run(["node", "-e", f"""
const {{ h, css }} = require('./lib2');
const qz = {json.dumps(qz, ensure_ascii=False)};
const slides = [
  h.cover({{ emoji: qz.emoji, title: qz.q, brand: '3C 規格解碼' }}),
  h.quiz(qz.q, qz.opts),
  h.answer(qz.q, qz.opts, qz.a, qz.why),
  h.end(),
];
require('fs').writeFileSync('{rel}/slides.json', JSON.stringify({{ css: css(qz.theme), slides }}));
"""], check=True, cwd=ROOT)
    subprocess.run(["node", str(ROOT / "make_reel.js"), rel], check=True, cwd=ROOT)
    link = publish_reel.main(rel, "reel.mp4", caption)
    with DONE.open("a") as f:
        f.write(f"{idx}\n")
    subprocess.run(["git", "-C", str(ROOT), "add", "quiz_done.txt", f"{rel}/caption.txt", f"{rel}/slides.json"], check=True)
    subprocess.run(["git", "-C", str(ROOT), "-c", "user.name=a829516", "-c", "user.email=a829516@users.noreply.github.com",
                    "commit", "-qm", f"Log quiz Reel {idx + 1}"], check=True)
    subprocess.run(["git", "-C", str(ROOT), "push", "-q", "origin", "main"], check=False)
    print(f"quiz reel {idx + 1} ({plain_q}): {link}")


if __name__ == "__main__":
    main()
