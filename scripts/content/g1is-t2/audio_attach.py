"""Attaches the recorded narration to the Grade 1 g1is-t2 lessons (same mapping as g1ar-t1/audio_attach.py).

    python3 scripts/content/g1is-t2/audio_attach.py [folder-with-new-mp3s ...]

Recordings are i0001.mp3 ... (content/grade1-islamic-t2/audio-script.json). Folders given are re-encoded to 40 kbps mono
into public/lessons/1-islamic/g1t2/; then every lesson JSON and .sql gets the clip URLs. index.py runs this too.
"""
import importlib.util, os, re, subprocess, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import audio_attach as AT   # term-1 attach (and term-1 audio_script as "audio_script")
_spec = importlib.util.spec_from_file_location("g1is_t2_audio_script", os.path.join(HERE, "audio_script.py"))
T2 = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(T2)   # patches the shared module with term-2 rules

ROOT = os.path.abspath(os.path.join(HERE, "../../.."))
AT.D = os.path.join(ROOT, "content/grade1-islamic-t2/")
AT.PUB = os.path.join(ROOT, "public/lessons/1-islamic/g1t2/")
AT.URL = "/lessons/1-islamic/g1t2/"
AT.spoken = T2.A.spoken

def import_folders(folders):
    os.makedirs(AT.PUB, exist_ok=True); n = 0
    for fo in folders:
        for dp, _, fs in os.walk(fo):
            for f in fs:
                if not re.fullmatch(r"i\d{4}\.mp3", f.lower()): continue
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(dp, f), "-ac", "1", "-ar", "24000", "-b:a", "40k", AT.PUB + f.lower()], check=True)
                n += 1
    return n

def quran_tiles():
    """Answer tiles that are a whole ayah play the reciter's recording (never the narrator)."""
    import json
    m = json.load(open(AT.D + "manifest.json")); qd = os.path.join(ROOT, "public/lessons/quran/")
    for f in m:
        lp = AT.D + f + ".json"; lesson = json.load(open(lp)); changed = False
        ayah = {}
        for s in lesson["steps"]:
            for a in s.get("ayahs", []):
                name = a.get("audio") or f"{a['s']:03d}{a['a']:03d}"
                if os.path.exists(qd + name + ".mp3"): ayah[a["text"]] = f"/lessons/quran/{name}.mp3"
        for s in lesson["steps"]:
            for q in ([s["q"]] if s["type"] == "question" else s.get("questions", []) if s["type"] == "quiz" else []):
                if q["type"] == "order" and any(t in ayah for t in q["items"]):
                    us = [ayah.get(t) for t in q["items"]]
                    if q.get("itemsAudio") != us: q["itemsAudio"] = us; changed = True
                if q["type"] == "choice":
                    for o in q["options"]:
                        if o.get("text") in ayah and o.get("audio") != ayah[o["text"]]: o["audio"] = ayah[o["text"]]; changed = True
        if changed:
            json.dump(lesson, open(lp, "w"), ensure_ascii=False, indent=1); open(lp, "a").write("\n")
            sp = AT.D + f + ".sql"; sql = open(sp).read(); js = json.dumps(lesson, ensure_ascii=False).replace("'", "''")
            open(sp, "w").write(re.sub(r"(,true,')(.*)('::jsonb\);)", lambda mm: mm.group(1) + js + mm.group(3), sql, count=1, flags=re.S))

def attach(): AT.attach(); quran_tiles()

if __name__ == "__main__":
    if sys.argv[1:]: print("imported", import_folders(sys.argv[1:]), "files")
    attach()
