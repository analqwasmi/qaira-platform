"""Grade 4 Mathematics term 1: built on the Grade 3 term-1 library (g3ma-t1/g3t1lib.py) and writes to content/grade4-math-t1.
Question ids g4ma1-<key>-. New hand widgets (src/lessons/math/MathG4T1.tsx): pv6 (carry digits into a six-column place-value
chart), protractor (turn the arm to an exact angle), mirror (tap squares to reflect a shape). Column working up to six digits
reuses colcalc, multiplication by a one-digit number colmul, division longdiv, rounding the hill (now also to 10 000)."""
import json, os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g3ma-t1"))
from g3t1lib import *
import g3t1lib, g2lib
import lib as L1

L1.CONTENT = os.path.abspath(os.path.join(HERE, "../../../content/grade4-math-t1")) + "/"
def _sql(lesson, title, unit_no, unit_title, lesson_no, minutes, summary):
    js = json.dumps(lesson, ensure_ascii=False).replace("'", "''")
    t = title.replace("'", "''"); sm = summary.replace("'", "''"); ut = unit_title.replace("'", "''")
    return f"""-- الصف الرابع · الرياضيات · الفصل الأول · الوحدة {unit_no} {unit_title} · {lesson_no}: {title}
delete from public.content_items where kind='lesson' and subject='{L1.SUBJECT}' and grade_min=4 and term=1 and unit_no={unit_no} and lesson_no={lesson_no};
insert into public.content_items (kind,title,subject,grade_min,grade_max,term,unit_no,unit_title,lesson_no,minutes,summary,published,lesson)
values ('lesson','{t}','{L1.SUBJECT}',4,4,1,{unit_no},'{ut}',{lesson_no},{minutes},'{sm}',true,'{js}'::jsonb);
"""
L1.sql = _sql

_init3 = G.__init__
def _g_init(s, key): _init3(s, key); s.P = f"g4ma1-{key}-"
G.__init__ = _g_init
G.pv6 = lambda s, i, prompt, n, **k: s.q(i, type="pv6", prompt=prompt, n=n, **k)
G.protractor = lambda s, i, deg, prompt=None, **k: s.q(i, type="protractor", prompt=prompt or f"أرسمُ زاويةً قياسُها {deg}°", deg=deg, **k)
G.mirror = lambda s, i, prompt, w, h, axis, cells, **k: s.q(i, type="mirror", prompt=prompt, w=w, h=h, axis=axis, cells=[list(c) for c in cells], **k)
G.colmul = lambda s, i, a, b, prompt=None, **k: s.q(i, type="colmul", prompt=prompt or "أجدُ ناتجَ الضربِ عموديّاً", a=a, b=b, **k)
ROUNDW.update({10000: "عشرة آلاف"})
def QPv6(prompt, n, **k): return dict(type="pv6", prompt=prompt, n=n, **k)
def QProt(deg, prompt=None, **k): return dict(type="protractor", prompt=prompt or f"أرسمُ زاويةً قياسُها {deg}°", deg=deg, **k)
def QMir(prompt, w, h, axis, cells, **k): return dict(type="mirror", prompt=prompt, w=w, h=h, axis=axis, cells=[list(c) for c in cells], **k)
def QMul(a, b, prompt="أجدُ ناتجَ الضربِ عموديّاً", **k): return dict(type="colmul", prompt=prompt, a=a, b=b, **k)
def QCmp(prompt, a, b, **k): return dict(type="compare", prompt=prompt, a=a, b=b, symbols=True, **k)
def QArrA(prompt, r, c, **k): return dict(type="array", prompt=prompt, r=r, c=c, any=True, **k)
def QOrd(prompt, items, **k): return dict(type="order", prompt=prompt, items=[str(x) for x in items], **k)
def QVenn(prompt, a, b, items, **k): return dict(type="vennsort", prompt=prompt, a=a, b=b, items=[dict(t=str(t), r=r) for t, r in items], **k)
def Prot(deg, say, text=None, **k): return Ang(deg, say, text, **k)

HEADS = {"x": ("أَسْتَكْشِفُ", "🔍"), "l": ("أَتَعَلَّمُ", "✏️"), "t": ("أَتَحَدَّثُ", "🗣️"), "c": ("أَتَحَقَّقُ مِنْ فَهْمي", "✅"),
         "e": ("مِثالٌ", "📝"), "life": ("مِنَ الْحَياةِ", "🌍"), "p": ("أَحُلُّ الْمَسْأَلَةَ", "🧠"), "h": ("مَهاراتُ التَّفْكيرِ الْعُلْيا", "💡")}
def S(head, text, say=None):
    """A say card under one of the book's headings ("x" explore, "l" learn, "t" talk, "c" check, "e" example, "life", "p" problem, "h" thinking)."""
    t, e = HEADS[head]
    return ("s", text, t, e, say) if say else ("s", text, t, e)
