"""Grade 2 Mathematics term 2: reuses the Grade 1 builders (g1ma-t1/lib.py, g1ma-t2/m2lib.py) and writes to
content/grade2-math-t2. Question ids g2ma2-<key>-. New pictures/answers (src/lessons/math/MathG2.tsx): arrays,
sharing into plates, a centimetre ruler, the fluency drill; banknotes (coins ≥ 100 piastres), 5-minute clocks, pentagon."""
import json, os, random, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ma-t2")); sys.path.insert(0, os.path.join(HERE, "../g1ma-t1"))
import lib as L1
from m2lib import *
import m2lib

L1.CONTENT = os.path.abspath(os.path.join(HERE, "../../../content/grade2-math-t2")) + "/"
def _sql(lesson, title, unit_no, unit_title, lesson_no, minutes, summary):
    js = json.dumps(lesson, ensure_ascii=False).replace("'", "''")
    t = title.replace("'", "''"); sm = summary.replace("'", "''"); ut = unit_title.replace("'", "''")
    return f"""-- الصف الثاني · الرياضيات · الفصل الثاني · الوحدة {unit_no} {unit_title} · {lesson_no}: {title}
delete from public.content_items where kind='lesson' and subject='{L1.SUBJECT}' and grade_min=2 and term=2 and unit_no={unit_no} and lesson_no={lesson_no};
insert into public.content_items (kind,title,subject,grade_min,grade_max,term,unit_no,unit_title,lesson_no,minutes,summary,published,lesson)
values ('lesson','{t}','{L1.SUBJECT}',2,2,2,{unit_no},'{ut}',{lesson_no},{minutes},'{sm}',true,'{js}'::jsonb);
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
    def __init__(s, key): M2.__init__(s, key); s.P = f"g2ma2-{key}-"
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
