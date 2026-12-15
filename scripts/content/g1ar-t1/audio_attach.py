"""Attaches the recorded narration to the lessons.

    python3 scripts/content/g1ar-t1/audio_attach.py [folder-with-new-mp3s ...]

Recordings are named by the ids of the recording script (audio_script.py / content/grade1-arabic-t1/audio-script.json):
a0001.mp3 ... and praise-1..6 / retry-1..4; songs are song-uU-lNN.mp3 / song-uU-unit.mp3 (then run songs.py). Any folders given are first copied into public/lessons/1-arabic/g1t1/
(praise/retry into public/lessons/_shared/). Then every lesson JSON gets the `audio` URL on each say card, video shot,
question and answer piece whose clip exists, and its .sql is refreshed. index.py runs this too, so rebuilding a unit
with its builder never loses the audio.
"""
import json, os, re, shutil, sys
sys.path.insert(0, os.path.dirname(__file__))
from audio_script import spoken

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../.."))
D = os.path.join(ROOT, "content/grade1-arabic-t1/")
PUB = os.path.join(ROOT, "public/lessons/1-arabic/g1t1/")
SHARED = os.path.join(ROOT, "public/lessons/_shared/")
URL = "/lessons/1-arabic/g1t1/"

def import_folders(folders):
    os.makedirs(PUB, exist_ok=True); n = 0
    for fo in folders:
        for dp, _, fs in os.walk(fo):
            for f in fs:
                m = re.fullmatch(r"(a\d{4}|praise-\d+|retry-\d+|song-u\d-(?:l\d\d|unit))\.mp3", f.lower())
                if not m: continue
                name = m.group(0)
                dst = (PUB + "songs/" if name.startswith("song-") else PUB if name.startswith("a") else SHARED) + name
                os.makedirs(os.path.dirname(dst), exist_ok=True)
                shutil.copyfile(os.path.join(dp, f), dst); n += 1
    return n

def attach():
    script = json.load(open(D + "audio-script.json"))
    key2id = {(v["reg"], v["text"]): k for k, v in script.items() if not v.get("shared")}
    have = {f[:-4] for f in os.listdir(PUB)} if os.path.isdir(PUB) else set()
    m = json.load(open(D + "manifest.json"))
    total = done = 0
    for f in m:
        lp = D + f + ".json"; lesson = json.load(open(lp)); changed = False
        def url(text, reg):
            nonlocal total, done
            if not text or not re.search(r"\w", text): return None
            total += 1
            i = key2id.get((reg, spoken(text)[0]))
            if i and i in have: done += 1; return URL + i + ".mp3"
            return None
        def put(obj, key, u):
            nonlocal changed
            if u and obj.get(key) != u: obj[key] = u; changed = True
        for s in lesson["steps"]:
            reg = "jo" if s.get("dialect") == "jo" else "fusha"
            if s["type"] == "say": put(s, "audio", url(s.get("say") or s["text"], reg))
            if s["type"] == "lab":   # virtual lab: its intro and every line it says
                put(s, "audio", url(s["say"], "fusha"))
                ma = {k: u for k, t in s["msgs"].items() if (u := url(t, "fusha"))}
                if ma and s.get("msgsAudio") != ma: s["msgsAudio"] = ma; changed = True
            if s["type"] == "anim":
                for sc in s["scenes"]:
                    if sc.get("say"): put(sc, "audio", url(sc["say"], "jo" if sc.get("dialect") == "jo" else "fusha"))
            qs = [s["q"]] if s["type"] == "question" else s.get("questions", []) if s["type"] == "quiz" else \
                 [x["stop"] for x in s.get("scenes", []) if "stop" in x] if s["type"] == "anim" else []
            for q in qs:
                put(q, "audio", url(q.get("say") or q["prompt"], "jo" if q.get("dialect") == "jo" else reg))
                if q["type"] == "choice":
                    for o in q["options"]:
                        if o.get("text"): put(o, "audio", url(o["text"], "fusha"))
                for kind, field, afield in (("fill", "options", "optionsAudio"), ("order", "items", "itemsAudio")):
                    if q["type"] == kind:
                        us = [url(t, "fusha") for t in q[field]]
                        if any(us) and q.get(afield) != us: q[afield] = us; changed = True
                if q["type"] == "match":
                    us = [[url(t, "fusha") if re.search(r"\w", t) else None for t in pr] for pr in q["pairs"]]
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
    import songs; songs.build()  # picks up any song recordings
