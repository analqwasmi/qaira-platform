"""Put each lesson film («فيديو الدرس») into its lesson in place of the old lesson video, and rewrite the steps after it
into practice (exercises only), in the JSON and its SQL. Run after (re)building a subject and after life/apply.py:
    python3 scripts/content/teach/apply.py   (idempotent)
A practice function runs on every apply, so it must be idempotent: drop the steps it adds before adding them again.
Voice clips made by scripts/film-audio.mjs --all (public/lessons/voice/<hash>.mp3, named by the spoken text) are linked
to the say steps, question prompts and readings here."""
import copy, glob, hashlib, importlib, json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from lib import FILMS  # noqa: E402
for f in sorted(glob.glob(os.path.join(HERE, "f_*.py"))):
    importlib.import_module(os.path.basename(f)[:-3])
ROOT = os.path.abspath(os.path.join(HERE, "../../../content"))
PUB = os.path.abspath(os.path.join(HERE, "../../../public/lessons/film"))
VOICE = os.path.abspath(os.path.join(HERE, "../../../public/lessons/voice"))


def clip(text):
    """the voice clip of this text, when one was made (same naming as scripts/film-audio.mjs)"""
    h = hashlib.sha1(text.encode("utf-8")).hexdigest()[:14]
    return f"/lessons/voice/{h}.mp3" if os.path.exists(os.path.join(VOICE, h + ".mp3")) else None


def link_voice(steps):
    """every spoken text of the lesson gets its clip when one exists: say pages, question prompts, the options read by
    their small speaker, lab instructions and messages, read-aloud models and spelling words (grade audio files are
    listed by scripts/content/grade_audio.py with the same naming)"""
    def q_(q):
        a = clip(q.get("say") or q["prompt"])
        if a and not q.get("audio"): q["audio"] = a
        if q["type"] == "saynum":
            from_words = clip(f"saynum:{q['n']}")
            if from_words: q["readAudio"] = from_words
        if q["type"] == "choice":
            for o in q["options"]:
                a = o.get("text") and clip(o["text"])
                if a and not o.get("audio"): o["audio"] = a
        if q["type"] == "fill" and not q.get("optionsAudio") and not q.get("quran"):
            got = [clip(t) for t in q["options"]]
            if any(got): q["optionsAudio"] = got
        if q["type"] == "sayit":
            for it in q["items"]:
                a = clip(it.get("say") or it["t"])
                if a and not it.get("audio"): it["audio"] = a
        if q["type"] == "spell":
            for w in q["words"]:
                a = clip(w.get("say") or w["w"])
                if a and not w.get("audio"): w["audio"] = a
    for s in steps:
        if s["type"] == "say":
            a = clip(s.get("say") or s["text"])
            if a and not s.get("audio"): s["audio"] = a
        elif s["type"] == "lab":
            a = s.get("say") and clip(s["say"])
            if a and not s.get("audio"): s["audio"] = a
            got = {k: clip(v) for k, v in (s.get("msgs") or {}).items() if v}
            got = {k: v for k, v in got.items() if v}
            if got: s["msgsAudio"] = {**got, **(s.get("msgsAudio") or {})}
        elif s["type"] == "question": q_(s["q"])
        elif s["type"] == "quiz":
            for q in s["questions"]: q_(q)
        elif s["type"] in ("film", "life"):
            for sh in s["shots"]:
                if sh.get("stop"): q_(sh["stop"])

for rel, entry in FILMS.items():
    path = os.path.join(ROOT, rel)
    lesson = json.load(open(path))
    old_js = json.dumps(lesson, ensure_ascii=False).replace("'", "''")
    steps = lesson["steps"]
    at = next((i for i, s in enumerate(steps) if s["type"] in ("anim", "video", "film")), 1)
    steps = [s for s in steps if s["type"] not in ("anim", "video", "film")]
    film = copy.deepcopy(entry["film"])
    base = "fm-" + rel.split("/")[0].replace("grade", "g") + "-" + rel.split("/")[-1][:-5]
    for n, sh in enumerate(film["shots"], 1):
        sh["id"] = f"{base}-{n:02d}"
        if os.path.exists(os.path.join(PUB, sh["id"] + ".mp3")): sh["audio"] = f"/lessons/film/{sh['id']}.mp3"
    steps.insert(at, film)
    if entry["practice"]: steps = entry["practice"](steps)
    link_voice(steps)
    lesson["steps"] = steps
    lesson["practiced"] = True
    json.dump(lesson, open(path, "w"), ensure_ascii=False, indent=1)
    sql = path[:-5] + ".sql"
    if os.path.exists(sql):
        s = open(sql).read()
        new_js = json.dumps(lesson, ensure_ascii=False).replace("'", "''")
        if old_js in s: open(sql, "w").write(s.replace(old_js, new_js)); print("sql ok", rel)
        else: print("!! sql not matched", rel)
    secs = sum(max(3.2, 1.4 + len(sh["say"].split()) * 0.48) if "dur" not in sh else sh["dur"] for sh in film["shots"])
    print(f"film {rel}: {len(film['shots'])} shots, ~{secs / 60:.1f} min, {len(steps)} steps")
print(len(FILMS), "lesson films")
