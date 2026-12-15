"""Attaches the recorded narration to the Grade 1 maths term-1 lessons.

    python3 scripts/content/g1ma-t1/audio_attach.py [folder-with-new-mp3s ...]

Recordings are named by the ids of the recording script (content/grade1-math-t1/audio-script.json): m0001.mp3 ...
Any folders given are first copied into public/lessons/1-math/g1t1/ (re-encoded to 40 kbps mono like the Arabic clips).
Then every lesson JSON gets the `audio` URL on each say card, video shot, question, choice tile and match tile whose
clip exists (the same walk as audio_script.py), and its .sql is refreshed. index.py runs this too.
"""
import json, os, re, subprocess, sys
sys.path.insert(0, os.path.dirname(__file__))
from audio_script import say_math

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../.."))
D = os.path.join(ROOT, "content/grade1-math-t1/")
PUB = os.path.join(ROOT, "public/lessons/1-math/g1t1/")
URL = "/lessons/1-math/g1t1/"
PREFIX = "m"   # term 2 sets "n"

def import_folders(folders):
    os.makedirs(PUB, exist_ok=True); n = 0
    for fo in folders:
        for dp, _, fs in os.walk(fo):
            for f in fs:
                if not re.fullmatch(PREFIX + r"\d{4}\.mp3", f.lower()): continue
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(dp, f), "-ac", "1", "-ar", "24000", "-b:a", "40k", PUB + f.lower()], check=True)
                n += 1
    return n

def attach():
    script = json.load(open(D + "audio-script.json"))
    key2id = {(v["reg"], v["text"]): k for k, v in script.items()}
    have = {f[:-4] for f in os.listdir(PUB)} if os.path.isdir(PUB) else set()
    m = json.load(open(D + "manifest.json"))
    total = done = 0
    for f in m:
        lp = D + f + ".json"; lesson = json.load(open(lp)); changed = False
        def url(raw, reg):
            nonlocal total, done
            sp = say_math(raw) if raw else ""
            if not sp or not re.search(r"\w", sp): return None
            total += 1
            i = key2id.get((reg, sp))
            if i and i in have: done += 1; return URL + i + ".mp3"
            return None
        def put(obj, key, u):
            nonlocal changed
            if u and obj.get(key) != u: obj[key] = u; changed = True
        for s in lesson["steps"]:
            reg = "jo" if s.get("dialect") == "jo" else "fusha"
            if s["type"] == "say": put(s, "audio", url(s.get("say") or s["text"], reg))
            if s["type"] == "anim":
                for sc in s["scenes"]:
                    if sc.get("say"): put(sc, "audio", url(sc["say"], "jo" if sc.get("dialect") == "jo" else "fusha"))
            qs = [s["q"]] if s["type"] == "question" else s.get("questions", []) if s["type"] == "quiz" else \
                 [x["stop"] for x in s.get("scenes", []) if "stop" in x] if s["type"] == "anim" else []
            for q in qs:
                p = q.get("say") or q["prompt"]
                if q.get("expr") and not q.get("say"): p = f"{p.rstrip()} {q['expr']}" if p.rstrip()[-1:] in "؟?:" else f"{p}: {q['expr']}"
                put(q, "audio", url(p, "jo" if q.get("dialect") == "jo" else "fusha"))
                if q["type"] == "choice":
                    for o in q["options"]:
                        if o.get("text"): put(o, "audio", url(o["text"], "fusha"))
                if q["type"] == "match" and any(isinstance(pr, dict) for pr in q["pairs"]):
                    q["pairs"] = [[pr["a"], pr["b"]] if isinstance(pr, dict) else pr for pr in q["pairs"]]; changed = True  # the player reads [left, right]
                if q["type"] == "match":
                    us = [[url(str(t), "fusha") for t in pr] for pr in q["pairs"]]
                    if any(any(p) for p in us) and q.get("pairsAudio") != us: q["pairsAudio"] = us; changed = True
        if changed:
            json.dump(lesson, open(lp, "w"), ensure_ascii=False, indent=1); open(lp, "a").write("\n")
            sp = D + f + ".sql"; sql = open(sp).read()
            js = json.dumps(lesson, ensure_ascii=False).replace("'", "''")
            sql2 = re.sub(r"(,true,')(.*)('::jsonb\);)", lambda mm: mm.group(1) + js + mm.group(3), sql, count=1, flags=re.S)
            assert sql2 != sql or js in sql, f
            open(sp, "w").write(sql2)
    print(f"audio: {done}/{total} narration spots have a recording ({len(have)} clips in {os.path.relpath(PUB, ROOT)})")

if __name__ == "__main__":
    if sys.argv[1:]: print("imported", import_folders(sys.argv[1:]), "files")
    attach()
