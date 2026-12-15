"""Grade 4 «العربية لغتي» term 1: reuses the Grade 1 builders (scripts/content/g1ar-t1, g1ar-t2) and writes to content/grade4-arabic-t1.
Question ids g4ar1-<key>-. Spelling rules get sorting activities (the "lab" step, src/lessons/social/SocialLabs.tsx)."""
import json, os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g3ar-t1"))
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import lib2
from lib import L
from lib2 import consonant, anim, T, W, R, B, Lt, Q

ROOT = os.path.abspath(os.path.join(HERE, "../../.."))
CONTENT = os.path.join(ROOT, "content/grade4-arabic-t1") + "/"
P = "g4ar1"

def sql(lesson, title, unit_no, unit_title, lesson_no, minutes, summary):
    js = json.dumps(lesson, ensure_ascii=False).replace("'", "''")
    t, sm, ut = title.replace("'", "''"), summary.replace("'", "''"), unit_title.replace("'", "''")
    return f"""-- الصف الرابع · العربية لغتي · الفصل الأول · الوحدة {unit_no} {unit_title} · {lesson_no}: {title}
delete from public.content_items where kind='lesson' and subject='لغة عربية' and grade_min=4 and term=1 and unit_no={unit_no} and lesson_no={lesson_no};
insert into public.content_items (kind,title,subject,grade_min,grade_max,term,unit_no,unit_title,lesson_no,minutes,summary,published,lesson)
values ('lesson','{t}','لغة عربية',4,4,1,{unit_no},'{ut}',{lesson_no},{minutes},'{sm}',true,'{js}'::jsonb);
"""
lib2.CONTENT = CONTENT
lib2.sql = sql
finish = lib2.finish
C = L("x").C
def F(s, o, a, e, say): return dict(type="fill", prompt="أكمل الكلمة", sentence=s, options=o, answer=a, emoji=e, say=say)
def TF(p, a): return dict(type="truefalse", prompt=p, answer=a)
def cons(**d):
    """A letter lesson in the term-1 format (see g1ar-t1/lib2.consonant)."""
    d.setdefault("prefix", P)
    return consonant(d)

def nasheed(U, lesson_no, file, key, name, lines, qs, fills, objectives, pages, intro=None, outro=None, order_n=4):
    """A nasheed lesson: lines two at a time, the whole text, comprehension questions, ordering and fill-ins, and a sing-along video.
    lines = [(text, emoji)], qs = [(prompt, opts, answer)], fills = [(sentence with ___, opts, answer)]."""
    c = L(f"{P}-{key}-")
    c.say(intro or f"يلّا ننشد نشيد «{name}». اسمع كلّ سطرين وردّدهم بصوت عالي وفرحان!", title=f"أُنْشِدُ: {name}", emoji="🎵", jo=True)
    pairs = [(lines[i], lines[i + 1]) for i in range(0, len(lines) - 1, 2)]
    for a, b in pairs: c.say(f"{a[0]}\n{b[0]}", title=name, emoji=a[1], say=f"{a[0]} . {b[0]}")
    c.say("\n".join(x for x, _ in lines), title="النَّشِيدُ كَامِلاً", emoji="🎶", say=" . ".join(x for x, _ in lines))
    for i, (p, o, a) in enumerate(qs): c.choice(f"q-{i+1}", p, o, a)
    c.order("order", "رتّب أسطر النشيد", [x for x, _ in lines[:order_n]])
    for i, (s, o, a) in enumerate(fills): c.fill(f"fill-{i+1}", "أكمل السطر", s, o, a)
    c.say(outro or "برافو عليك! أنشدت النشيد بصوت حلو.", title="أَحْسَنْتَ!", emoji="🎉", jo=True)
    v = anim(f"فيديو: نشيد {name}", [T("🎬", name, f"يلّا نتفرّج ونسمع نشيد {name}، ونردّد ورا كل سطرين!", True)] +
             [T(a[1], f"{a[0]}\n{b[0]}", f"{a[0]} . {b[0]}") for a, b in pairs] + [T("👏", "برافو عليك!", "برافو! يلّا نحفظ النشيد.", True)])
    for k, si in enumerate([2, min(4, len(pairs))]):
        p, o, a = qs[k]
        v["scenes"][si]["stop"] = Q(f"{P}-{key}-v{k+1}", p, o[:2] if a < 2 else o, a)
    finish(c, v, objectives, file, f"أنشد: {name}", **U, lesson_no=lesson_no, minutes=10,
           summary=f"نشيد «{name}» سطرين سطرين مع أسئلة فهم وترتيب وإكمال.", pages=pages)

def spell(c, i, word, parts, emoji=None):
    """Dictation: hear the word, then put its syllables in order."""
    k = dict(say=f"اكتب: {word}")
    if emoji: k["emoji"] = emoji
    c.order(i, f"اسمع الكلمة، ورتّب مقاطعها لتكتبها", parts, **k)

def sort(title, say, bins, items, ok="أحسنت! مكانُها صحيح.", no="فكّرْ مرّةً أخرى، وجرّبْ مكاناً آخر."):
    """A sorting activity: bins [(id, emoji, text)], items [(id, emoji, text, bin, line said when placed right)]."""
    msgs = {"ok": ok, "no": no}
    for i, e, t, b, m in items: msgs[i] = m
    return {"type": "lab", "kind": "sort", "title": title, "say": say, "msgs": msgs,
            "tasks": [{"id": i, "t": t} for i, e, t in bins], "bins": [{"id": i, "e": e, "t": t} for i, e, t in bins],
            "items": [{"id": i, "e": e, "t": t, "bin": b} for i, e, t, b, m in items]}

def run(c, items):
    """Add steps from compact tuples:
    ("s", text, title, emoji[, say|None[, jo]])  ("j", text, title, emoji) = Jordanian say card
    ("c", id, prompt, opts, ans[, kw])  ("t", id, prompt, ans)  ("m", id, prompt, pairs)  ("o", id, prompt, items)
    ("f", id, prompt, sentence, opts, ans)  ("d", id, word, parts[, emoji]) dictation  ("w", id, word[, prompt]) trace a word  ("lab", step)"""
    for it in items:
        k, a = it[0], it[1:]
        if k == "s": c.say(a[0], title=a[1], emoji=a[2], say=a[3] if len(a) > 3 else None, jo=len(a) > 4 and a[4])
        elif k == "j": c.say(a[0], title=a[1], emoji=a[2], jo=True)
        elif k == "c": c.choice(a[0], a[1], a[2], a[3], **(a[4] if len(a) > 4 else {}))
        elif k == "t": c.tf(a[0], a[1], a[2])
        elif k == "m": c.match(a[0], a[1], a[2])
        elif k == "o": c.order(a[0], a[1], a[2])
        elif k == "f": c.fill(a[0], a[1], a[2], a[3], a[4])
        elif k == "d": spell(c, a[0], a[1], a[2], a[3] if len(a) > 3 else None)
        elif k == "lab": c.steps.append(a[0])
        elif k == "w": c.trace(a[0], a[1], prompt=a[2] if len(a) > 2 else f"اكتب كلمة «{a[1]}» بإصبعك")
        else: raise ValueError(k)

def lesson(U, lesson_no, file, key, title, items, quiz, video_title, scenes, stops, objectives, summary, pages, minutes=15):
    """A whole lesson: items (see run), a quiz [(prompt-question dicts)], and a video whose scenes get stop questions
    stops = {scene_index: (prompt, opts, answer)}."""
    c = L(f"{P}-{key}-")
    run(c, items)
    c.quiz(f"اختبار: {title.split(':')[0]}", [(f"quiz-{i+1}", q) for i, q in enumerate(quiz)])
    v = anim(video_title, scenes)
    for n, (si, (p, o, a)) in enumerate(sorted(stops.items())):
        v["scenes"][si]["stop"] = Q(f"{P}-{key}-v{n+1}", p, o, a)
    finish(c, v, objectives, file, title, **U, lesson_no=lesson_no, minutes=minutes, summary=summary, pages=pages)
os.makedirs(CONTENT, exist_ok=True)
