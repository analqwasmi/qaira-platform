"""Grade 1 Mathematics term 2: reuses the term-1 builders (scripts/content/g1ma-t1/lib.py) and writes to
content/grade1-math-t2. Question ids g1ma2-<key>-. New pictures/answers: column sums, clocks, fractions, coins,
measurement and solids (src/lessons/math/MathT2.tsx)."""
import json, os, re, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ma-t1"))
import lib as L1
from lib import *            # M, Q* builders, scene shots, w(), S(), E(), COL ...
from u0 import outro, home, close
from u1 import start, practice

L1.CONTENT = os.path.abspath(os.path.join(HERE, "../../../content/grade1-math-t2")) + "/"
def _sql(lesson, title, unit_no, unit_title, lesson_no, minutes, summary):
    js = json.dumps(lesson, ensure_ascii=False).replace("'", "''")
    t = title.replace("'", "''"); sm = summary.replace("'", "''"); ut = unit_title.replace("'", "''")
    return f"""-- الصف الأول · الرياضيات · الفصل الثاني · الوحدة {unit_no} {unit_title} · {lesson_no}: {title}
delete from public.content_items where kind='lesson' and subject='{L1.SUBJECT}' and grade_min=1 and term=2 and unit_no={unit_no} and lesson_no={lesson_no};
insert into public.content_items (kind,title,subject,grade_min,grade_max,term,unit_no,unit_title,lesson_no,minutes,summary,published,lesson)
values ('lesson','{t}','{L1.SUBJECT}',1,1,2,{unit_no},'{ut}',{lesson_no},{minutes},'{sm}',true,'{js}'::jsonb);
"""
L1.sql = _sql
_init = M.__init__; _number = M.number
class M2(M):
    def __init__(s, key): _init(s, key); s.P = f"g1ma2-{key}-"
    def number(s, i, prompt, answer, expr=None, **k):
        # Arabic words never go into the big equation line: "اجمع الآحاد: 5 + 3 = ?" splits at the colon,
        # and a sentence with a blank ("كتلة الكرة = ? مكعّبات") keeps the blank in the prompt.
        if not expr and "?" in prompt and re.search("[\u0600-\u06ff]", prompt):
            head, _, tail = prompt.rpartition(":")
            if head and "?" in tail and not re.search("[\u0600-\u06ff]", tail): prompt, expr = head.strip(), tail.strip()
            else: prompt = prompt.replace("?", "…")
        return _number(s, i, prompt, answer, expr=expr, **k)
    def clockset(s, i, h, m, prompt=None, **k): s.q(i, type="clockset", prompt=prompt or f"حرّك العقارب لتصبح الساعة {h}:{m:02d}", h=h, m=m, say=k.pop("say", f"حرّكِ العقاربَ لتُشيرَ إلى {tm(h, m)}."), **k)
    def shade(s, i, prompt, shape, parts, need, **k): s.q(i, type="shade", prompt=prompt, shape=shape, parts=parts, need=need, **k)
    def coins(s, i, prompt, target, avail, **k): s.q(i, type="coins", prompt=prompt, target=target, avail=avail, **k)

HOURS = ["", "الواحدة", "الثانية", "الثالثة", "الرابعة", "الخامسة", "السادسة", "السابعة", "الثامنة", "التاسعة", "العاشرة", "الحادية عشرة", "الثانية عشرة"]
def tm(h, m): return f"الساعة {HOURS[h]}" + (" والنصف" if m == 30 else "")
def CL(h, m=0, digital=False): return dict(h=h, m=m, digital=True) if digital else dict(h=h, m=m)
def FR(shape, parts, shaded, unequal=False): return dict(shape=shape, parts=parts, shaded=list(shaded), **({"unequal": True} if unequal else {}))
def MS(kind, items, unit=None):
    d = dict(kind=kind, items=[dict(e=x[0], v=x[1], **({"t": x[2]} if len(x) > 2 else {})) for x in items])
    if unit: d["unit"] = unit
    return d
def COLQ(a, b, op="+"): return dict(a=a, b=b, op=op)
# scenes
def Co(a, b, op, say, text=None, **k): return dict(kind="col", a=a, b=b, op=op, say=say, dur=k.pop("dur", 7), **({"text": text} if text else {}), **k)
def Ck(h, m, say, text=None, digital=False, **k): return dict(kind="clock", clock=CL(h, m, digital), say=say, dur=k.pop("dur", 5), **({"text": text} if text else {}), **k)
def Fc(f, say, text=None, **k): return dict(kind="frac", frac=f, say=say, dur=k.pop("dur", 4.5), **({"text": text} if text else {}), **k)
def Cn(coins, say, text=None, **k): return dict(kind="coins", coins=coins, say=say, dur=k.pop("dur", 2 + len(coins) * 0.6), **({"text": text} if text else {}), **k)
def Me(ms, say, text=None, **k): return dict(kind="measure", measure=ms, say=say, dur=k.pop("dur", 5), **({"text": text} if text else {}), **k)
def Sh(row, say, text=None, **k): return dict(kind="shapes", row=row, say=say, dur=k.pop("dur", 2 + len(row) * 0.4), **({"text": text} if text else {}), **k)
def QClock(h, m, prompt, **k): return dict(type="clockset", prompt=prompt, h=h, m=m, **k)
def QShade(prompt, shape, parts, need, **k): return dict(type="shade", prompt=prompt, shape=shape, parts=parts, need=need, **k)
def QCoins(prompt, target, avail, **k): return dict(type="coins", prompt=prompt, target=target, avail=avail, **k)
_QN = QN
def QN(prompt, answer, **k):
    if "expr" not in k and "?" in prompt and re.search("[؀-ۿ]", prompt):
        head, _, tail = prompt.rpartition(":")
        if head and "?" in tail and not re.search("[؀-ۿ]", tail): prompt, k["expr"] = head.strip(), tail.strip()
        else: prompt = prompt.replace("?", "…")
    return _QN(prompt, answer, **k)
