"""Put each «من حياتنا العملية» film into its lesson, right after the lesson video, in the JSON and its SQL.
Run after (re)building a subject:  python3 scripts/content/life/apply.py   (idempotent)."""
import copy, json, os
from films import FILMS, fix
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../content"))

for rel, film in FILMS.items():
    path = os.path.join(ROOT, rel)
    lesson = json.load(open(path))
    old_js = json.dumps(lesson, ensure_ascii=False).replace("'", "''")
    steps = [s for s in lesson["steps"] if s["type"] != "life"]
    at = next((i + 1 for i, s in enumerate(steps) if s["type"] in ("anim", "video")), 1)
    steps.insert(at, fix(copy.deepcopy(film)))
    lesson["steps"] = steps
    json.dump(lesson, open(path, "w"), ensure_ascii=False, indent=1)
    sql = path[:-5] + ".sql"
    if os.path.exists(sql):
        s = open(sql).read()
        new_js = json.dumps(lesson, ensure_ascii=False).replace("'", "''")
        if old_js in s: open(sql, "w").write(s.replace(old_js, new_js)); print("sql ok", rel)
        else: print("!! sql not matched", rel)
    print("film added", rel, "at step", at)
