"""Publish one extra 'micro' Reel: a single slide from an already-published post, quiz-style.

Picks the next (post, slide) pair not yet listed in micro_done.txt, renders it with
`node make_reel.js NN k`, publishes it, records it, and commits/pushes the log.
Usage: python3 micro.py
"""
import json, re, subprocess, sys, urllib.request
from pathlib import Path

import publish_reel

ROOT = Path(__file__).parent
API = "https://graph.facebook.com/v23.0"
IG = "17841462731831982"
DONE = ROOT / "micro_done.txt"


def published_count():
    with urllib.request.urlopen(f"{API}/{IG}/media?fields=media_type&limit=100") as r:
        return sum(1 for m in json.load(r)["data"] if m["media_type"] == "CAROUSEL_ALBUM")


def main():
    done = set(DONE.read_text().split()) if DONE.exists() else set()
    n_pub = published_count()
    for n in range(1, n_pub + 1):
        post = f"{n:02d}"
        sj = ROOT / post / "slides.json"
        if not sj.exists():
            continue
        slides = json.loads(sj.read_text())["slides"]
        for k in range(1, len(slides) - 1):  # skip cover and closing slide
            key = f"{post}:{k}"
            if key in done:
                continue
            m = re.search(r"<h2[^>]*>([\s\S]*?)</h2>", slides[k])
            caption_full = (ROOT / post / "caption.txt").read_text().strip()
            title = re.sub(r"<[^>]+>", "", m.group(1)).strip() if m else caption_full.splitlines()[0]
            tags = next((l for l in reversed(caption_full.splitlines()) if l.startswith("#")), "")
            caption = (f"{title}\n\n完整圖解在主頁第 {n} 篇 👉 @fuhao.decoded\n\n"
                       f"🔖 收藏起來，用到就翻\n💬 還有哪個符號看不懂？留言告訴我！\n\n{tags}")
            subprocess.run(["node", str(ROOT / "make_reel.js"), post, str(k)], check=True)
            link = publish_reel.main(post, f"reel_s{k}.mp4", caption)
            with DONE.open("a") as f:
                f.write(key + "\n")
            subprocess.run(["git", "-C", str(ROOT), "add", "micro_done.txt"], check=True)
            subprocess.run(["git", "-C", str(ROOT), "-c", "user.name=a829516",
                            "-c", "user.email=a829516@users.noreply.github.com",
                            "commit", "-qm", f"Log micro Reel {key}"], check=True)
            subprocess.run(["git", "-C", str(ROOT), "push", "-q", "origin", "main"], check=False)
            print(f"micro reel {key} ({title}): {link}")
            return
    print("no unused slides left among published posts")


if __name__ == "__main__":
    main()
