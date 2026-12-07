"""Put each lesson film («فيديو الدرس») into its lesson in place of the old lesson video, and rewrite the steps after it
into practice (exercises only), in the JSON and its SQL. Run after (re)building a subject and after life/apply.py:
    python3 scripts/content/teach/apply.py   (idempotent)"""
import copy, glob, importlib, json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from lib import FILMS  # noqa: E402
for f in sorted(glob.glob(os.path.join(HERE, "f_*.py"))):
    importlib.import_module(os.path.basename(f)[:-3])
ROOT = os.path.abspath(os.path.join(HERE, "../../../content"))
PUB = os.path.abspath(os.path.join(HERE, "../../../public/lessons/film"))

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
    if entry["practice"] and not lesson.get("practiced"): steps = entry["practice"](steps)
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
