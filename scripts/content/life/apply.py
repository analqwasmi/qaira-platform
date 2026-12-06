"""Put each «من حياتنا العملية» film into its lesson, right after the lesson video, in the JSON and its SQL.
Run after (re)building a subject:  python3 scripts/content/life/apply.py   (idempotent)."""
import copy, json, os
from films import FILMS, fix
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../content"))
PUB = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../public/lessons/life"))

for rel, film in FILMS.items():
    path = os.path.join(ROOT, rel)
    lesson = json.load(open(path))
    old_js = json.dumps(lesson, ensure_ascii=False).replace("'", "''")
    steps = [s for s in lesson["steps"] if s["type"] != "life"]
    at = next((i + 1 for i, s in enumerate(steps) if s["type"] in ("anim", "video")), 1)
    film = fix(copy.deepcopy(film))
    film["lang"] = lesson.get("lang", "ar")
    if film["lang"] == "en":
        for sh in film["shots"]: sh.pop("dialect", None)
    # recorded lines: /lessons/life/<id>.mp3 is used only once the file exists (otherwise the device voice reads it)
    base = "lf-" + rel.split("/")[0].replace("grade", "g") + "-" + rel.split("/")[-1][:-5]
    for n, sh in enumerate(film["shots"], 1):
        sh["id"] = f"{base}-{n:02d}"
        if os.path.exists(os.path.join(PUB, sh["id"] + ".mp3")): sh["audio"] = f"/lessons/life/{sh['id']}.mp3"
    steps.insert(at, film)
    lesson["steps"] = steps
    json.dump(lesson, open(path, "w"), ensure_ascii=False, indent=1)
    sql = path[:-5] + ".sql"
    if os.path.exists(sql):
        s = open(sql).read()
        new_js = json.dumps(lesson, ensure_ascii=False).replace("'", "''")
        if old_js in s: open(sql, "w").write(s.replace(old_js, new_js)); print("sql ok", rel)
        else: print("!! sql not matched", rel)
    print("film added", rel, "at step", at) if len(FILMS) < 30 else None
print(len(FILMS), "films")
