"""Build src/lessons/library.json: every built lesson (content/grade*-*-t*/*.json with a .sql beside it), with its grade,
term, subject, unit and lesson number, for the admin content library. Run after adding or rebuilding a subject."""
import glob, json, os, re

ROOT = os.path.join(os.path.dirname(__file__), "..", "..", "..")
HEAD = re.compile(r"^-- (.+?) · (.+?) · الفصل (\S+) · الوحدة (\d+)\s*(.*?) · (?:الدرس )?(\d+): (.*)$")
GR = {"الأول": 1, "الثاني": 2, "الثالث": 3, "الرابع": 4}
SUBJ = {"arabic": ("اللغة العربية", "Arabic"), "math": ("الرياضيات", "Maths"), "science": ("العلوم", "Science"),
        "islamic": ("التربية الإسلامية", "Islamic Education"), "social": ("الدراسات الاجتماعية", "Social Studies"),
        "english": ("اللغة الإنجليزية", "English")}
out = []
for d in sorted(glob.glob(os.path.join(ROOT, "content", "grade*-*-t*"))):
    name = os.path.basename(d)
    g, subj, t = re.match(r"grade(\d+)-(\w+)-t(\d)", name).groups()
    for j in sorted(glob.glob(os.path.join(d, "*.json"))):
        stem = os.path.basename(j)[:-5]
        sql = j[:-5] + ".sql"
        if not os.path.exists(sql): continue
        m = HEAD.match(open(sql, encoding="utf-8").readline().strip())
        if not m: print("no header:", sql); continue
        lesson = json.load(open(j, encoding="utf-8"))
        kinds = [s["type"] for s in lesson.get("steps", [])]
        life = next((s for s in lesson.get("steps", []) if s["type"] == "life"), None)
        out.append(dict(g=int(g), s=subj, t=int(t), u=int(m.group(4)), ut=m.group(5).strip(), n=int(m.group(6)), title=m.group(7).strip(),
                        dir=name, stem=stem, lang=lesson.get("lang", "ar"), steps=len(kinds), q=kinds.count("question") + sum(len(s.get("questions", [])) for s in lesson["steps"] if s["type"] == "quiz"),
                        lab="lab" in kinds, song="song" in kinds, quran="quran" in kinds, life=life["title"] if life else None))
out.sort(key=lambda x: (x["g"], x["t"], list(SUBJ).index(x["s"]) if x["s"] in SUBJ else 9, x["u"], x["n"], x["stem"]))
json.dump(dict(subjects=SUBJ, lessons=out), open(os.path.join(ROOT, "src", "lessons", "library.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print(len(out), "lessons,", sum(1 for x in out if x["life"]), "with a film")
