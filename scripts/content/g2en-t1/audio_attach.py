"""Attaches the recorded narration to the Grade 2 English T1 lessons.

    python3 scripts/content/g2en-t1/audio_attach.py [folder-with-new-mp3s ...]

Recordings are en2-0001.mp3 ... named by the recording script (audio/clips.json: {id: text}, written by audio_script.py).
Folders given are re-encoded to 40 kbps mono into public/lessons/2-english/g2t1/; then every lesson JSON and .sql gets the
clip URLs. Lines are matched on their exact text, as the script lists them. index.py runs this too.
"""
import json, os, re, subprocess, sys
HERE = os.path.dirname(__file__)
ROOT = os.path.abspath(os.path.join(HERE, "../../.."))
D = os.path.join(ROOT, "content/grade2-english-t1/")
PUB = os.path.join(ROOT, "public/lessons/2-english/g2t1/")
URL = "/lessons/2-english/g2t1/"
CLIPS = D + "audio-clips.json"   # copy of the recording script's id -> text

def import_folders(folders):
    os.makedirs(PUB, exist_ok=True); n = 0
    for fo in folders:
        for dp, _, fs in os.walk(fo):
            for f in fs:
                if not re.fullmatch(r"en2-\d{4}\.mp3", f.lower()): continue
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(dp, f), "-ac", "1", "-ar", "24000", "-b:a", "40k", PUB + f.lower()], check=True)
                n += 1
    return n

def joined(urls):
    """Stories are recorded line by line: join the clips (with a short pause) into one file for the story card."""
    if not urls or not all(urls): return None
    ids = [u.rsplit("/", 1)[1][:-4] for u in urls]
    name = f"story-{ids[0]}-{ids[-1]}.mp3"; out = PUB + name
    if not os.path.exists(out):
        inp, flt = [], ""
        for n, i in enumerate(ids):
            inp += ["-i", PUB + i + ".mp3"]; flt += f"[{n}:a]apad=pad_dur=0.6[a{n}];"
        flt += "".join(f"[a{n}]" for n in range(len(ids))) + f"concat=n={len(ids)}:v=0:a=1[o]"
        subprocess.run(["ffmpeg", "-v", "error", "-y", *inp, "-filter_complex", flt, "-map", "[o]", "-ac", "1", "-ar", "24000", "-b:a", "40k", out], check=True)
    return URL + name

def attach():
    t2id = {v.strip(): k for k, v in json.load(open(CLIPS)).items()}
    have = {f[:-4] for f in os.listdir(PUB)} if os.path.isdir(PUB) else set()
    m = json.load(open(D + "manifest.json")); total = done = 0; miss = []
    for f in m:
        lp = D + f + ".json"; lesson = json.load(open(lp)); changed = False
        def url(text):
            nonlocal total, done
            text = (text or "").strip()
            if not text or not re.search(r"\w", text): return None
            total += 1; i = t2id.get(text)
            if i and i in have: done += 1; return URL + i + ".mp3"
            miss.append(text); return None
        def put(obj, key, u):
            nonlocal changed
            if u and obj.get(key) != u: obj[key] = u; changed = True
        def setlist(obj, key, us):
            nonlocal changed
            if any(us) and obj.get(key) != us: obj[key] = us; changed = True
        def qs(q):
            put(q, "audio", url(q.get("say") or q["prompt"]))
            if q["type"] == "choice":
                for o in q["options"]:
                    if o.get("text"): put(o, "audio", url(o["text"]))
            if q["type"] == "fill": setlist(q, "optionsAudio", [url(t) for t in q["options"]])
            if q["type"] == "order": setlist(q, "itemsAudio", [url(t) for t in q["items"]])
            if q["type"] == "match":
                setlist(q, "pairsAudio", [[url(t) if re.search(r"[A-Za-z]", t) else None for t in pr] for pr in q["pairs"]])
        for s in lesson["steps"]:
            if s["type"] == "say":
                t = s.get("say") or s["text"]
                lines = t.split("\n")
                if len(lines) > 1 and all(l.strip() in t2id for l in lines if l.strip()):   # a story: one clip per line, joined
                    put(s, "audio", joined([url(l) for l in lines if l.strip()]))
                else: put(s, "audio", url(t))
            elif s["type"] == "anim":
                for sc in s["scenes"]:
                    if sc.get("say"): put(sc, "audio", url(sc["say"]))
                    if "stop" in sc: qs(sc["stop"])
            elif s["type"] == "question": qs(s["q"])
            elif s["type"] == "quiz":
                for q in s["questions"]: qs(q)
            elif s["type"] == "lab":
                put(s, "audio", url(s["say"]))
                ma = {k: u for k, t in s["msgs"].items() if (u := url(t))}
                if ma and s.get("msgsAudio") != ma: s["msgsAudio"] = ma; changed = True
        if changed:
            json.dump(lesson, open(lp, "w"), ensure_ascii=False, indent=1); open(lp, "a").write("\n")
            sp = D + f + ".sql"; sql = open(sp).read()
            js = json.dumps(lesson, ensure_ascii=False).replace("'", "''")
            sql2 = re.sub(r"(,true,')(.*)('::jsonb\);)", lambda mm: mm.group(1) + js + mm.group(3), sql, count=1, flags=re.S)
            assert sql2 != sql or js in sql, f
            open(sp, "w").write(sql2)
    print(f"audio: {done}/{total} narration spots have a recording ({len(have)} clips in {os.path.relpath(PUB, ROOT)})")
    for t in sorted(set(miss))[:10]: print("  missing:", t[:70])

if __name__ == "__main__":
    if sys.argv[1:]: print("imported", import_folders(sys.argv[1:]), "files")
    attach()
