"""Grade 3 Mathematics term 1: built on the Grade 2 term-1 library (g2ma-t1/g2lib.py) and writes to content/grade3-math-t1.
Question ids g3ma1-<key>-. New pictures/answers (src/lessons/math/MathG3T1.tsx): four-column place-value mat and four-digit
column working (same pvmat / colcalc types, picked by size), turn-the-arm angles, geometry figures; long division with a
remainder from the term-2 widgets (MathG3.tsx)."""
import json, os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g2ma-t1"))
from g2lib import *
import g2lib
import lib as L1

L1.CONTENT = os.path.abspath(os.path.join(HERE, "../../../content/grade3-math-t1")) + "/"
def _sql(lesson, title, unit_no, unit_title, lesson_no, minutes, summary):
    js = json.dumps(lesson, ensure_ascii=False).replace("'", "''")
    t = title.replace("'", "''"); sm = summary.replace("'", "''"); ut = unit_title.replace("'", "''")
    return f"""-- الصف الثالث · الرياضيات · الفصل الأول · الوحدة {unit_no} {unit_title} · {lesson_no}: {title}
delete from public.content_items where kind='lesson' and subject='{L1.SUBJECT}' and grade_min=3 and term=1 and unit_no={unit_no} and lesson_no={lesson_no};
insert into public.content_items (kind,title,subject,grade_min,grade_max,term,unit_no,unit_title,lesson_no,minutes,summary,published,lesson)
values ('lesson','{t}','{L1.SUBJECT}',3,3,1,{unit_no},'{ut}',{lesson_no},{minutes},'{sm}',true,'{js}'::jsonb);
"""
L1.sql = _sql

def aw(n):
    """Arabic number words up to 9999."""
    if n < 1000: return g2lib.aw(n)
    t, r = divmod(n, 1000)
    th = {1: "ألف", 2: "ألفان"}.get(t, f"{L1.w(t)} آلاف")
    return th + (f" و{g2lib.aw(r)}" if r else "")

_init = G.__init__
def _g_init(s, key): _init(s, key); s.P = f"g3ma1-{key}-"
G.__init__ = _g_init
G.angle = lambda s, i, prompt, want, **k: s.q(i, type="angle", prompt=prompt, want=want, **k)
G.geopick = lambda s, i, prompt, opts, answer, **k: s.q(i, type="geopick", prompt=prompt, opts=list(opts), answer=answer, **k)
def _longdiv(s, i, a, b, prompt=None, **k):
    d = dict(type="longdiv", prompt=prompt or "أقسمُ، وأجدُ الباقي", a=a, b=b)
    if a % b: d["rem"] = True
    s.q(i, **d, **k)
G.longdiv = _longdiv
G.round_ = lambda s, i, n, to, prompt=None, **k: s.q(i, type="round", prompt=prompt or f"أقرّبُ العددَ {n} إلى أقربِ {ROUNDW[to]}", n=n, to=to, **k)
ROUNDW = {10: "عشرة", 100: "مئة", 1000: "ألف"}
def QRound(n, to, prompt=None, **k): return dict(type="round", prompt=prompt or f"أقرّبُ العددَ {n} إلى أقربِ {ROUNDW[to]}", n=n, to=to, **k)
def QAng(prompt, want, **k): return dict(type="angle", prompt=prompt, want=want, **k)
def QGeo(prompt, opts, answer, **k): return dict(type="geopick", prompt=prompt, opts=list(opts), answer=answer, **k)
def QDiv(a, b, prompt="أقسمُ، وأجدُ الباقي", **k): return dict(type="longdiv", prompt=prompt, a=a, b=b, **({"rem": True} if a % b else {}), **k)
# scenes
def Geo(g, say, text=None, **k): return dict(kind="geo", geo=g, say=say, dur=k.pop("dur", 6), **({"text": text} if text else {}), **k)
def Ang(deg, say, text=None, **k): return dict(kind="ang", ang=deg, say=say, dur=k.pop("dur", 6), **({"text": text} if text else {}), **k)
def Ld(a, b, say, text=None, **k): return dict(kind="ldiv", ldiv=dict(a=a, b=b), say=say, dur=k.pop("dur", 5 + len(str(a)) * 2.4), **({"text": text} if text else {}), **k)
GEO_W = {"point": "نقطة", "segment": "قطعة مستقيمة", "ray": "شعاع", "line": "مستقيم", "parallel": "مستقيمان متوازيان", "perp": "مستقيمان متعامدان",
         "cross": "مستقيمان متقاطعان", "right": "زاوية قائمة", "acute": "زاوية حادّة", "obtuse": "زاوية منفرجة"}
_T = T
def T(e, t, say, jo=False, text=None, **k):
    """A title shot; `text` (a formula) is shown with the title."""
    if text: t = text if "\n" in text else f"{t} · {text}"
    return _T(e, t, say, jo, **k)
