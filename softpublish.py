"""media_publish with tolerance for Instagram's 'action blocked' (subcode 2207051) false alarm.

Instagram sometimes answers media_publish with error 2207051 even though the post went out.
On that error we look for a post with the same caption created in the last few minutes;
if it exists we treat the publish as successful.
"""
import json, sys, time, urllib.error, urllib.parse, urllib.request

API = "https://graph.facebook.com/v23.0"
IG_USER = "17841462731831982"


def publish(creation_id, caption):
    started = time.time()
    data = urllib.parse.urlencode({"creation_id": creation_id}).encode()
    try:
        with urllib.request.urlopen(urllib.request.Request(f"{API}/{IG_USER}/media_publish", data=data), timeout=120) as r:
            return json.load(r)["id"]
    except urllib.error.HTTPError as e:
        body = e.read().decode()
        if "2207051" not in body:
            sys.exit(f"media_publish error: {body}")
        print("note: Instagram returned 'action blocked' (2207051); checking whether the post went out anyway")
    want = caption.strip()[:40]
    for _ in range(6):
        time.sleep(10)
        with urllib.request.urlopen(f"{API}/{IG_USER}/media?fields=id,caption,timestamp&limit=5") as r:
            for m in json.load(r)["data"]:
                ts = time.mktime(time.strptime(m["timestamp"][:19], "%Y-%m-%dT%H:%M:%S")) - time.timezone
                if (m.get("caption") or "").strip()[:40] == want and ts >= started - 300:
                    print("post is live despite the warning")
                    return m["id"]
    sys.exit("media_publish blocked: post not found on the account (real block) — stop publishing")
