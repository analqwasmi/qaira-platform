"""Grade 2 Mathematics term 1 (built on the term-2 library): reuses the Grade 1 builders (g1ma-t1/lib.py, g1ma-t2/m2lib.py) and writes to
content/grade2-math-t1. Question ids g2ma2-<key>-. New pictures/answers (src/lessons/math/MathG2.tsx): arrays,
sharing into plates, a centimetre ruler, the fluency drill; banknotes (coins ≥ 100 piastres), 5-minute clocks, pentagon."""
import json, os, random, re, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ma-t2")); sys.path.insert(0, os.path.join(HERE, "../g1ma-t1"))
import lib as L1
from m2lib import *
import m2lib

L1.CONTENT = os.path.abspath(os.path.join(HERE, "../../../content/grade2-math-t1")) + "/"
def _sql(lesson, title, unit_no, unit_title, lesson_no, minutes, summary):
    js = json.dumps(lesson, ensure_ascii=False).replace("'", "''")
    t = title.replace("'", "''"); sm = summary.replace("'", "''"); ut = unit_title.replace("'", "''")
    return f"""-- الصف الثاني · الرياضيات · الفصل الأول · الوحدة {unit_no} {unit_title} · {lesson_no}: {title}
delete from public.content_items where kind='lesson' and subject='{L1.SUBJECT}' and grade_min=2 and term=1 and unit_no={unit_no} and lesson_no={lesson_no};
insert into public.content_items (kind,title,subject,grade_min,grade_max,term,unit_no,unit_title,lesson_no,minutes,summary,published,lesson)
values ('lesson','{t}','{L1.SUBJECT}',2,2,1,{unit_no},'{ut}',{lesson_no},{minutes},'{sm}',true,'{js}'::jsonb);
"""
L1.sql = _sql

ONES = ["", "واحدة", "اثنتان", "ثلاث", "أربع", "خمس", "ست", "سبع", "ثماني", "تسع", "عشر"]
def tm(h, m):
    """Spoken time, as the book says it: والربع، والنصف، إلا ربعاً, or minutes after the hour."""
    H = HOURS
    if m == 0: return f"الساعة {H[h]}"
    if m == 15: return f"الساعة {H[h]} والربع"
    if m == 30: return f"الساعة {H[h]} والنصف"
    if m == 45: return f"الساعة {H[h % 12 + 1]} إلا ربعاً"
    mins = {5: "خمس دقائق", 10: "عشر دقائق", 20: "عشرون دقيقة", 25: "خمس وعشرون دقيقة", 35: "خمس وثلاثون دقيقة", 40: "أربعون دقيقة", 50: "خمسون دقيقة", 55: "خمس وخمسون دقيقة"}.get(m) or (f"{ONES[m]} دقائق" if m < 11 else f"{m} دقيقة")
    return f"الساعة {H[h]} و{mins}"
m2lib.tm = tm

class G(M2):
    def __init__(s, key): M2.__init__(s, key); s.P = f"g2ma1-{key}-"
    def clockset(s, i, h, m, prompt=None, **k):
        s.q(i, type="clockset", prompt=prompt or f"حرّك العقارب لتصبح الساعة {h}:{m:02d}", h=h, m=m, say=k.pop("say", f"حرّكِ العقاربَ لتُشيرَ إلى {tm(h, m)}."), **k)
    def array(s, i, prompt, r, c, any=False, **k):
        d = dict(type="array", prompt=prompt, r=r, c=c)
        if any: d["any"] = True
        s.q(i, **d, **k)
    def share(s, i, prompt, total, k_, e, **k):
        assert total % k_ == 0, (s.P + i); s.q(i, type="share", prompt=prompt, total=total, k=k_, e=e, **k)
    def drill(s, i, prompt, facts, **k):
        s.q(i, type="drill", prompt=prompt, facts=[list(f) for f in facts], say=k.pop("say", prompt), **k)

def AR(r, c, e="🔴"): return dict(r=r, c=c, e=e)
def GRID(r, c, R=None, C=None): return dict(r=r, c=c, R=R or max(r, c) + 1, C=C or max(r, c) + 1)
def RU(e, cm, mx=None): return dict(e=e, cm=cm, **({"max": mx} if mx else {}))
# scenes
def Ar(a, say, text=None, **k): return dict(kind="arr", arr=a, say=say, dur=k.pop("dur", 2.5 + a["r"] * 0.6), **({"text": text} if text else {}), **k)
def Sr(total, k_, e, say, text=None, **k): return dict(kind="share", share=dict(total=total, k=k_, e=e), say=say, dur=k.pop("dur", 2 + total * 0.3), **({"text": text} if text else {}), **k)
def Ru(e, cm, say, text=None, mx=None, **k): return dict(kind="ruler", ruler=RU(e, cm, mx), say=say, dur=k.pop("dur", 5), **({"text": text} if text else {}), **k)
# quiz questions
def QArr(prompt, r, c, any=False, **k): return dict(type="array", prompt=prompt, r=r, c=c, **({"any": True} if any else {}), **k)
def QShare(prompt, total, k_, e, **k): return dict(type="share", prompt=prompt, total=total, k=k_, e=e, **k)
def QClk(h, m, prompt=None, **k): return dict(type="clockset", prompt=prompt or f"حرّك العقارب لتصبح الساعة {h}:{m:02d}", h=h, m=m, say=k.pop("say", f"حرّكِ العقاربَ لتُشيرَ إلى {tm(h, m)}."), **k)

def facts(ns, op="×", seed=1, n=10, upto=10):
    """A shuffled fluency set: n × 1..upto (or ÷: n·b ÷ n), for each n in ns, cut to n facts."""
    rnd = random.Random(seed); out = []
    for a in ns:
        for b in range(1, upto + 1):
            out.append((a * b, "÷", a) if op == "÷" else (b, "×", a) if rnd.random() < .5 else (a, "×", b))
    rnd.shuffle(out); return out[:n]

def drill_card(m, title="تَدْريبُ السُّرْعَةِ"):
    m.say("يلّا على تحدّي السرعة! حلّ المسائل وحدة ورا التانية، وكل ما جاوبت صح بتكبر شعلة 🔥. والمسألة اللي بتغلط فيها بترجعلك بالآخر لتتقنها.", title=title, emoji="⚡", jo=True)

def _group(s, i, prompt, total, size, e, **k):
    assert total % size == 0, (s.P + i); s.q(i, type="share", prompt=prompt, total=total, k=total // size, size=size, e=e, **k)
G.group = _group
def QGroup(prompt, total, size, e, **k): return dict(type="share", prompt=prompt, total=total, k=total // size, size=size, e=e, **k)


# ---------------------------------------------------------------- term 1: three-digit numbers, adding and taking away, data
G.pvmat = lambda s, i, prompt, target, **k: s.q(i, type="pvmat", prompt=prompt, target=target, **k)
G.colcalc = lambda s, i, a, b, op="+", prompt=None, **k: s.q(i, type="colcalc", prompt=prompt or ("أجدُ ناتجَ الجمع" if op == "+" else "أجدُ ناتجَ الطرح"), a=a, b=b, op=op, **k)
G.round_ = lambda s, i, n, to, prompt=None, **k: s.q(i, type="round", prompt=prompt or f"أقرّبُ العددَ {n} إلى أقربِ {'عشرة' if to == 10 else 'مئة'}", n=n, to=to, **k)
G.tally = lambda s, i, prompt, rows, **k: s.q(i, type="tally", prompt=prompt, rows=[dict(e=e, t=t, n=n) for e, t, n in rows], **k)
def QPv(prompt, target, **k): return dict(type="pvmat", prompt=prompt, target=target, **k)
def QCol(a, b, op="+", prompt=None, **k): return dict(type="colcalc", prompt=prompt or ("أجدُ ناتجَ الجمع" if op == "+" else "أجدُ ناتجَ الطرح"), a=a, b=b, op=op, **k)
def QRound(n, to, prompt=None, **k): return dict(type="round", prompt=prompt or f"أقرّبُ العددَ {n} إلى أقربِ {'عشرة' if to == 10 else 'مئة'}", n=n, to=to, **k)
def QTally(prompt, rows, **k): return dict(type="tally", prompt=prompt, rows=[dict(e=e, t=t, n=n) for e, t, n in rows], **k)
def TALLY(rows, title=None, head=None, hide=False):
    d = dict(rows=[dict(e=e, t=t, n=n) for e, t, n in rows])
    if title: d["title"] = title
    if head: d["head"] = list(head)
    if hide: d["hideCounts"] = True
    return d
def _sc2(kind, key, val, say, text, k): return dict(kind=kind, **{key: val}, say=say, dur=k.pop("dur", 6), **({"text": text} if text else {}), **k)
def Pv(n, say, text=None, **k): k.setdefault("dur", 3 + (n // 100 + n // 10 % 10 + n % 10) * 0.3); return _sc2("pv", "pv", n, say, text, k)
def C3(a, b, op, say, text=None, **k): k.setdefault("dur", 10); return _sc2("col3", "col3", dict(a=a, b=b, op=op), say, text, k)
def Rd(n, to, say, text=None, **k): k.setdefault("dur", 6); return _sc2("round", "round", dict(n=n, to=to), say, text, k)
def Ty(t, say, text=None, **k): k.setdefault("dur", 3 + sum(r["n"] for r in t["rows"]) * 0.25); return _sc2("tally", "tally", t, say, text, k)

def run(m, items):
    """("s", text, title, emoji[, say])  ("jo", text, title, emoji)  ("p",) practice card  or (method, id, *args[, {kwargs}])"""
    for it in items:
        k, a = it[0], list(it[1:])
        kw = a.pop() if a and isinstance(a[-1], dict) else {}
        if k == "s": m.say(a[0], title=a[1], emoji=a[2], **({"say": a[3]} if len(a) > 3 else {}), **kw)
        elif k == "jo": m.say(a[0], title=a[1], emoji=a[2], jo=True)
        elif k == "p": practice(m)
        elif k == "round": m.round_(*a, **kw)
        else: getattr(m, k)(*a, **kw)

def lesson(U, UT, no, file, key, title, emoji, hello, scenes, items, quiz, homework, bye, objectives, summary, pages, minutes=25):
    m = G(key); start(m, title, hello, emoji)
    v = anim(f"فيديو: {strip(title)}", scenes)
    run(m, items)
    outro(m, "")
    m.quiz(f"اختبار {strip(title)}", [(f"quiz-{i + 1}", q) for i, q in enumerate(quiz)])
    home(m, homework); close(m, bye)
    return finish(m, v, objectives, file, strip(title), U, UT, no, minutes, summary, pages)
def strip(t): return re.sub("[\u064b-\u0652]", "", t)
def STOP(prompt, opts, ans, **k): return dict(id=k.pop("id", "v1"), type="choice", prompt=prompt, options=[{"text": str(o)} for o in opts], answer=ans, **k)
HUND = ["", "مئة", "مئتان", "ثلاثمئة", "أربعمئة", "خمسمئة", "ستّمئة", "سبعمئة", "ثمانمئة", "تسعمئة"]
def aw(n):
    """Arabic number words up to 999, as the book writes them (ثلاثمئة وأربعة وستّون)."""
    if n < 100: return L1.w(n)
    h, r = divmod(n, 100)
    return HUND[h] + (f" و{L1.w(r)}" if r else "")
G.vennsort = lambda s, i, prompt, a, b, items, **k: s.q(i, type="vennsort", prompt=prompt, a=a, b=b, items=[dict(t=str(t), r=r) for t, r in items], **k)
G.pline = lambda s, i, prompt, mn, mx, step, answer, minor=None, **k: s.q(i, type="pline", prompt=prompt, min=mn, max=mx, step=step, answer=answer, **({"minor": minor} if minor else {}), **k)
def QPl(prompt, mn, mx, step, answer, minor=None, **k): return dict(type="pline", prompt=prompt, min=mn, max=mx, step=step, answer=answer, **({"minor": minor} if minor else {}), **k)
def QVS(prompt, a, b, items, **k): return dict(type="vennsort", prompt=prompt, a=a, b=b, items=[dict(t=str(t), r=r) for t, r in items], **k)
def PL(mn, mx, step, at=None, minor=None): return dict(min=mn, max=mx, step=step, **({"at": at} if at is not None else {}), **({"minor": minor} if minor else {}))
def Pln(pl, say, text=None, **k): return _sc2("pl", "pl", pl, say, text, k)
