"""Grade 3 «العلوم» term 1: reuses the Arabic term-1 builders (scripts/content/g1ar-t1) and writes to
content/grade3-science-t1. Question ids g3sc1-<key>-. Each lesson carries a virtual lab (src/lessons/science/Labs.tsx)."""
import json, os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import lib2
from lib import L
from lib2 import anim, T, W, R, Q

ROOT = os.path.abspath(os.path.join(HERE, "../../.."))
CONTENT = os.path.join(ROOT, "content/grade3-science-t1") + "/"
P = "g3sc1"
SUBJECT = "علوم"

def sql(lesson, title, unit_no, unit_title, lesson_no, minutes, summary):
    js = json.dumps(lesson, ensure_ascii=False).replace("'", "''")
    t, sm, ut = title.replace("'", "''"), summary.replace("'", "''"), unit_title.replace("'", "''")
    return f"""-- الصف الثالث · العلوم · الفصل الأول · الوحدة {unit_no} {unit_title} · {lesson_no}: {title}
delete from public.content_items where kind='lesson' and subject='{SUBJECT}' and grade_min=3 and term=1 and unit_no={unit_no} and lesson_no={lesson_no};
insert into public.content_items (kind,title,subject,grade_min,grade_max,term,unit_no,unit_title,lesson_no,minutes,summary,published,lesson)
values ('lesson','{t}','{SUBJECT}',3,3,1,{unit_no},'{ut}',{lesson_no},{minutes},'{sm}',true,'{js}'::jsonb);
"""
lib2.CONTENT = CONTENT
lib2.sql = sql
finish = lib2.finish
C = L("x").C
def TF(p, a): return dict(type="truefalse", prompt=p, answer=a)

from labs import LABS, SORTS

def sort_lab(kind):
    t, say, bins, items, msgs = SORTS[kind]
    return {"type": "lab", "kind": "sort", "title": t, "say": say, "msgs": msgs, "tasks": [{"id": i, "t": x} for i, x, _ in bins],
            "bins": [{"id": i, "t": x, "e": e} for i, x, e in bins], "items": [{"id": i, "t": x, "e": e, "bin": b} for i, x, e, b in items]}

def lab(kind):
    t, say, tasks, msgs = LABS[kind]
    return {"type": "lab", "kind": kind, "title": t, "say": say, "msgs": msgs, "tasks": [{"id": i, "t": x} for i, x in tasks]}

def run(c, items):
    """("s", text, title, emoji[, say])  ("j", text, title, emoji) Jordanian  ("c", id, prompt, opts, ans[, kw])  ("t", id, prompt, ans)
    ("m", id, prompt, pairs)  ("o", id, prompt, items)  ("f", id, prompt, sentence, opts, ans)  ("lab", kind)"""
    for it in items:
        k, a = it[0], it[1:]
        if k == "s": c.say(a[0], title=a[1], emoji=a[2], say=a[3] if len(a) > 3 else None)
        elif k == "j": c.say(a[0], title=a[1], emoji=a[2], jo=True)
        elif k == "c": c.choice(a[0], a[1], a[2], a[3], **(a[4] if len(a) > 4 else {}))
        elif k == "t": c.tf(a[0], a[1], a[2])
        elif k == "m": c.match(a[0], a[1], a[2])
        elif k == "o": c.order(a[0], a[1], a[2])
        elif k == "f": c.fill(a[0], a[1], a[2], a[3], a[4])
        elif k == "lab": c.steps.append(lab(a[0]))
        elif k == "sort": c.steps.append(sort_lab(a[0]))
        else: raise ValueError(k)

def lesson(U, lesson_no, file, key, title, items, quiz, video_title, scenes, stops, objectives, summary, pages, minutes=20):
    c = L(f"{P}-{key}-")
    run(c, items)
    c.quiz(f"اختبار: {title.split(':')[0]}", [(f"quiz-{i+1}", q) for i, q in enumerate(quiz)])
    v = anim(video_title, scenes)
    for n, (si, (p, o, a)) in enumerate(sorted(stops.items())):
        v["scenes"][si]["stop"] = Q(f"{P}-{key}-v{n+1}", p, o, a)
    finish(c, v, objectives, file, title, **U, lesson_no=lesson_no, minutes=minutes, summary=summary, pages=pages)
