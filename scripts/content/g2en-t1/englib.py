"""Grade 2 English (Team Together) term 1: reuses the Arabic term-1 builders (scripts/content/g1ar-t1) and writes to
content/grade2-english-t1. Question ids g1ss2-<key>-. Each lesson carries an interactive activity
(src/lessons/social/SocialLabs.tsx, shown through the "lab" step): my day, the compass, a map of Jordan, a weather station, sorting."""
import json, os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import lib2
from lib import L
from lib2 import anim, T, W, R, Q, B

ROOT = os.path.abspath(os.path.join(HERE, "../../.."))
CONTENT = os.path.join(ROOT, "content/grade2-english-t1") + "/"
P = "g2en1"
SUBJECT = "English"

def sql(lesson, title, unit_no, unit_title, lesson_no, minutes, summary):
    js = json.dumps(lesson, ensure_ascii=False).replace("'", "''")
    t, sm, ut = title.replace("'", "''"), summary.replace("'", "''"), unit_title.replace("'", "''")
    return f"""-- الصف الثاني · English · الفصل الأول · الوحدة {unit_no} {unit_title} · {lesson_no}: {title}
delete from public.content_items where kind='lesson' and subject='{SUBJECT}' and grade_min=2 and term=1 and unit_no={unit_no} and lesson_no={lesson_no};
insert into public.content_items (kind,title,subject,grade_min,grade_max,term,unit_no,unit_title,lesson_no,minutes,summary,published,lesson)
values ('lesson','{t}','{SUBJECT}',2,2,1,{unit_no},'{ut}',{lesson_no},{minutes},'{sm}',true,'{js}'::jsonb);
"""
lib2.CONTENT = CONTENT
lib2.sql = sql
def finish(c, video, objectives, file, title, unit_no, unit_title, lesson_no, minutes, summary, pages=None):
    """lib2.finish, but the lesson is English (lang "en": left-to-right, English voice)."""
    l = lib2.finish(c, video, objectives, file, title, unit_no, unit_title, lesson_no, minutes, summary, pages)
    l["lang"] = "en"
    json.dump(l, open(CONTENT + file + ".json", "w"), ensure_ascii=False, indent=1); open(CONTENT + file + ".json", "a").write("\n")
    open(CONTENT + file + ".sql", "w").write(sql(l, title, unit_no, unit_title, lesson_no, minutes, summary))
    return l
C = L("x").C
def TF(p, a): return dict(type="truefalse", prompt=p, answer=a)

def sort(title, say, bins, items, ok="Well done!", no="Oops! Try again.", kind="sort"):
    """bins [(id, emoji, text)]; items [(id, emoji, text, bin, line said when placed right)]"""
    msgs = {"ok": ok, "no": no}
    for i, e, t, b, m in items: msgs[i] = m
    return {"type": "lab", "kind": kind, "title": title, "say": say, "msgs": msgs,
            "tasks": [{"id": i, "t": t or e} for i, e, t in bins], "bins": [{"id": i, "e": e, "t": t} for i, e, t in bins],
            "items": [{"id": i, "e": e, "t": t, "bin": b} for i, e, t, b, m in items]}

def act(kind, title, say, tasks, msgs, mode=None):
    d = {"type": "lab", "kind": kind, "title": title, "say": say, "msgs": msgs, "tasks": [{"id": i, "t": t} for i, t in tasks]}
    if mode: d["mode"] = mode
    return d

BODY = act("build", "My activity: A funny friend", "Let's make a funny friend! Tap each body part.",
    [(k, k) for k in ["head", "hair", "face", "body", "arms", "hands", "legs", "feet"]],
    {"head": "He's got a big head!", "hair": "He's got purple hair!", "face": "He's got a happy face!", "body": "He's got an orange body.",
     "arms": "He's got two green arms.", "hands": "He's got two yellow hands.", "legs": "He's got two red legs.", "feet": "He's got two big blue feet!"}, mode="body")
DOLL = act("build", "My activity: A paper doll", "Let's dress the paper doll! Tap the clothes.",
    [(k, k) for k in ["t-shirt", "jumper", "jacket", "dress", "skirt", "jeans", "socks", "boots"]],
    {"t-shirt": "I'm wearing an orange T-shirt.", "jumper": "I'm wearing a green jumper.", "jacket": "I'm wearing a blue jacket.",
     "dress": "I'm wearing a purple dress.", "skirt": "I'm wearing a pink skirt.", "jeans": "I'm wearing blue jeans.",
     "socks": "I'm wearing white socks.", "boots": "I'm wearing brown boots."}, mode="dress")
def phon(title, letters, words):
    """Sort words by their first sound. letters [(id, letter)], words [(id, emoji, word)] (first letter = bin)."""
    return sort(title, "Listen to the first sound. Put each word with its letter.",
        [(l, l.upper() + l, "") for l in letters],
        [(w, e, w, w[0], f"{w.capitalize()} starts with {w[0]}.") for w, e in words], no="Listen to the first sound again!")
def run(c, items):
    """("s", text, title, emoji[, say])  ("j", text, title, emoji) Jordanian  ("c", id, prompt, opts, ans[, kw])  ("t", id, prompt, ans)
    ("m", id, prompt, pairs)  ("o", id, prompt, items)  ("f", id, prompt, sentence, opts, ans)  ("lab", step dict)"""
    for it in items:
        k, a = it[0], it[1:]
        if k == "s": c.say(a[0], title=a[1], emoji=a[2], say=a[3] if len(a) > 3 else None)
        elif k == "j": c.say(a[0], title=a[1], emoji=a[2])
        elif k == "c": c.choice(a[0], a[1], a[2], a[3], **(a[4] if len(a) > 4 else {}))
        elif k == "t": c.tf(a[0], a[1], a[2])
        elif k == "m": c.match(a[0], a[1], a[2])
        elif k == "o": c.order(a[0], a[1], a[2])
        elif k == "f": c.fill(a[0], a[1], a[2], a[3], a[4])
        elif k == "lab": c.steps.append(a[0])
        else: raise ValueError(k)

def lesson(U, lesson_no, file, key, title, items, quiz, video_title, scenes, stops, objectives, summary, pages, minutes=20):
    c = L(f"{P}-{key}-")
    run(c, items)
    c.quiz(f"اختبار: {title.split(':')[0]}", [(f"quiz-{i+1}", q) for i, q in enumerate(quiz)])
    v = anim(video_title, scenes)
    for n, (si, (p, o, a)) in enumerate(sorted(stops.items())):
        v["scenes"][si]["stop"] = Q(f"{P}-{key}-v{n+1}", p, o, a)
    finish(c, v, objectives, file, title, **U, lesson_no=lesson_no, minutes=minutes, summary=summary, pages=pages)
