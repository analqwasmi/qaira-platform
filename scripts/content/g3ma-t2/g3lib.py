"""Grade 3 Mathematics term 2: reuses the Grade 1/2 builders (g1ma-t1/lib.py, g1ma-t2/m2lib.py, g2ma-t2/g2lib.py) and writes
to content/grade3-math-t2. Question ids g3ma2-<key>-. New pictures/answers (src/lessons/math/MathG3.tsx): column multiplication,
long division with a remainder, a square grid (area / perimeter), fractions on a number line, bar graphs, Venn diagrams,
tables and a month calendar."""
import json, os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g2ma-t2"))
from g2lib import *
import g2lib, m2lib
import lib as L1

L1.CONTENT = os.path.abspath(os.path.join(HERE, "../../../content/grade3-math-t2")) + "/"
def _sql(lesson, title, unit_no, unit_title, lesson_no, minutes, summary):
    js = json.dumps(lesson, ensure_ascii=False).replace("'", "''")
    t = title.replace("'", "''"); sm = summary.replace("'", "''"); ut = unit_title.replace("'", "''")
    return f"""-- الصف الثالث · الرياضيات · الفصل الثاني · الوحدة {unit_no} {unit_title} · {lesson_no}: {title}
delete from public.content_items where kind='lesson' and subject='{L1.SUBJECT}' and grade_min=3 and term=2 and unit_no={unit_no} and lesson_no={lesson_no};
insert into public.content_items (kind,title,subject,grade_min,grade_max,term,unit_no,unit_title,lesson_no,minutes,summary,published,lesson)
values ('lesson','{t}','{L1.SUBJECT}',3,3,2,{unit_no},'{ut}',{lesson_no},{minutes},'{sm}',true,'{js}'::jsonb);
"""
L1.sql = _sql

HUND = ["", "مئة", "مئتان", "ثلاثمئة", "أربعمئة", "خمسمئة", "ستمئة", "سبعمئة", "ثمانمئة", "تسعمئة"]
_w2 = L1.w
def w(n):
    """Number words up to 9999 (spoken narration)."""
    if n < 100: return _w2(n)
    if n < 1000:
        h, r = divmod(n, 100); return HUND[h] + (f" و{_w2(r)}" if r else "")
    t, r = divmod(n, 1000)
    th = {1: "ألف", 2: "ألفان"}.get(t, f"{_w2(t)} آلاف")
    return th + (f" و{w(r)}" if r else "")
L1.w = w; m2lib.w = w; g2lib.w = w

class G(G):
    def __init__(s, key): super().__init__(key); s.P = f"g3ma2-{key}-"
    def colmul(s, i, a, b, prompt=None, **k): s.q(i, type="colmul", prompt=prompt or "أجدُ ناتجَ الضربِ عموديّاً", a=a, b=b, say=k.pop("say", f"أجدُ ناتجَ {w(a)} ضرب {w(b)}، وأبدأُ بالآحاد."), **k)
    def longdiv(s, i, a, b, prompt=None, rem=None, **k):
        d = dict(type="longdiv", prompt=prompt or "أقسمُ، ثمّ أتحقّقُ من صحّةِ إجابتي", a=a, b=b)
        if rem or (rem is None and a % b): d["rem"] = True
        s.q(i, **d, say=k.pop("say", f"أقسمُ {w(a)} على {w(b)} بالقسمةِ الطويلة."), **k)
    def cells(s, i, prompt, R, C, area=None, perim=None, rect=False, **k):
        d = dict(type="cells", prompt=prompt, R=R, C=C)
        if area is not None: d["area"] = area
        if perim is not None: d["perim"] = perim
        if rect: d["rect"] = True
        s.q(i, **d, **k)
    def fracline(s, i, prompt, d, k_, w_=None, labels=False, **k):
        x = dict(type="fracline", prompt=prompt, d=d, k=k_)
        if w_: x["w"] = w_
        if labels: x["labels"] = True
        s.q(i, **x, **k)
    def barset(s, i, prompt, rows, title=None, step=None, mx=None, horiz=False, **k):
        x = dict(type="barset", prompt=prompt, rows=[dict(e=e, t=t, n=n) for e, t, n in rows])
        if title: x["title"] = title
        if step: x["step"] = step
        if mx: x["max"] = mx
        if horiz: x["horiz"] = True
        s.q(i, **x, **k)
    def vennsort(s, i, prompt, a, b, items, **k): s.q(i, type="vennsort", prompt=prompt, a=a, b=b, items=[dict(t=t, r=r) for t, r in items], **k)
    def bagfill(s, i, prompt, n, palette, pick, rule, **k): s.q(i, type="bagfill", prompt=prompt, n=n, palette=palette, pick=pick, rule=rule, **k)

# pictures (QBase extras / scene fields)
def VM(a, b, show=False): return dict(a=a, b=b, **({"show": True} if show else {}))
def LD(a, b, show=False): return dict(a=a, b=b, **({"show": True} if show else {}))
def GR(R, C, cells, color=None): return dict(R=R, C=C, cells=sorted(set(cells)), **({"color": color} if color else {}))
def RECT(R, C, h, w_, r0=1, c0=1, color=None): return GR(R, C, [(r0 + i) * C + c0 + j for i in range(h) for j in range(w_)], color)
def SHAPE(rows, color=None):
    """A grid from strings: '#' = shaded. A one-square margin is added around it."""
    R, C = len(rows) + 2, max(len(r) for r in rows) + 2
    return GR(R, C, [(i + 1) * C + j + 1 for i, r in enumerate(rows) for j, ch in enumerate(r) if ch == "#"], color)
def BARS(rows, title=None, step=None, mx=None, horiz=False):
    d = dict(rows=[dict(e=e, t=t, n=n) if e else dict(t=t, n=n) for e, t, n in rows])
    if title: d["title"] = title
    if step: d["step"] = step
    if mx: d["max"] = mx
    if horiz: d["horiz"] = True
    return d
def VENN(a, b, left, both, right, out=None, title=None):
    d = dict(a=a, b=b, left=[str(x) for x in left], both=[str(x) for x in both], right=[str(x) for x in right])
    if out: d["out"] = [str(x) for x in out]
    if title: d["title"] = title
    return d
def FL(d, w_=None, mark=None, labels=False):
    x = dict(d=d)
    if w_: x["w"] = w_
    if mark: x["mark"] = list(mark)
    if labels: x["labels"] = True
    return x
def CAL(title, days, start, mark=None): return dict(title=title, days=days, start=start, **({"mark": list(mark)} if mark else {}))
def TBL(head, rows, title=None): return dict(head=head, rows=[[str(c) for c in r] for r in rows], **({"title": title} if title else {}))

def BAG(items, pick=None): return dict(items=list(items), **({"pick": pick} if pick else {}))

# scenes
def _sc(kind, key, val, say, text, k): return dict(kind=kind, **{key: val}, say=say, dur=k.pop("dur", 6), **({"text": text} if text else {}), **k)
def Vm(a, b, say, text=None, **k): k.setdefault("dur", 3 + len(str(a * b)) * 1.6); return _sc("vmul", "vmul", dict(a=a, b=b), say, text, k)
def Ld(a, b, say, text=None, **k): k.setdefault("dur", 5 + len(str(a)) * 2.4); return _sc("ldiv", "ldiv", dict(a=a, b=b), say, text, k)
def Gr(g, say, text=None, **k): return _sc("grid", "grid", g, say, text, k)
def Bs(b, say, text=None, **k): return _sc("bars", "bars", b, say, text, k)
def Vn(v, say, text=None, **k): return _sc("venn", "venn", v, say, text, k)
def Fl(f, say, text=None, **k): return _sc("fline", "fline", f, say, text, k)
def Ca(c, say, text=None, **k): return _sc("cal", "cal", c, say, text, k)
def Tb(t, say, text=None, **k): return _sc("tbl", "tbl", t, say, text, k)

def Bg(b, say, text=None, **k): return _sc("bag", "bag", b, say, text, k)

# quiz items
def QColMul(a, b, prompt="أجدُ ناتجَ الضربِ عموديّاً", **k): return dict(type="colmul", prompt=prompt, a=a, b=b, **k)
def QDiv(a, b, prompt="أقسمُ", **k): return dict(type="longdiv", prompt=prompt, a=a, b=b, **({"rem": True} if a % b else {}), **k)
def QCells(prompt, R, C, area=None, perim=None, rect=False, **k):
    d = dict(type="cells", prompt=prompt, R=R, C=C, **k)
    if area is not None: d["area"] = area
    if perim is not None: d["perim"] = perim
    if rect: d["rect"] = True
    return d
def QFL(prompt, d, k_, w_=None, labels=False, **k):
    x = dict(type="fracline", prompt=prompt, d=d, k=k_, **k)
    if w_: x["w"] = w_
    if labels: x["labels"] = True
    return x
def QVS(prompt, a, b, items, **k): return dict(type="vennsort", prompt=prompt, a=a, b=b, items=[dict(t=t, r=r) for t, r in items], **k)
def QBag(prompt, n, palette, pick, rule, **k): return dict(type="bagfill", prompt=prompt, n=n, palette=palette, pick=pick, rule=rule, **k)

def fr(a, b): return f"{a}/{b}"
DEN = {2: "نصف", 3: "ثلث", 4: "ربع", 5: "خمس", 6: "سدس", 7: "سبع", 8: "ثمن", 9: "تسع", 10: "عشر"}
DENS = {2: "أنصاف", 3: "أثلاث", 4: "أرباع", 5: "أخماس", 6: "أسداس", 7: "أسباع", 8: "أثمان", 9: "أتساع", 10: "أعشار"}
def fw(a, b):
    """Spoken fraction: ثلاثة أرباع, ربع, خمسة أثمان."""
    if a == 1: return DEN[b]
    if a == 2: return DEN[b] + "ان"
    if a == b: return f"{w(a)} {DENS[b]}، أي واحد صحيح"
    return f"{ {3:'ثلاثة',4:'أربعة',5:'خمسة',6:'ستة',7:'سبعة',8:'ثمانية',9:'تسعة',10:'عشرة'}.get(a, w(a)) } {DENS[b]}"

# ---- time to the minute (unit 10)
H12 = m2lib.HOURS
def mins(m):
    if m == 1: return "دقيقة واحدة"
    if m == 2: return "دقيقتان"
    if m <= 10: return f"{ {3:'ثلاث',4:'أربع',5:'خمس',6:'ست',7:'سبع',8:'ثماني',9:'تسع',10:'عشر'}[m] } دقائق"
    F = ["", "إحدى", "اثنتان", "ثلاث", "أربع", "خمس", "ست", "سبع", "ثماني", "تسع"]
    T_ = {2: "عشرون", 3: "ثلاثون", 4: "أربعون", 5: "خمسون"}
    if m == 11: return "إحدى عشرة دقيقة"
    if m == 12: return "اثنتا عشرة دقيقة"
    if m < 20: return f"{F[m - 10]} عشرة دقيقة"
    t, o = divmod(m, 10)
    return (f"{F[o]} و{T_[t]}" if o else T_[t]) + " دقيقة"
ILLA = {5: "خمساً", 10: "عشراً", 15: "ربعاً", 20: "عشرين", 25: "خمساً وعشرين"}
def tm(h, m):
    """Spoken time as the Grade 3 book reads it: و for the first half hour, إلا for the second."""
    if m == 0: return f"الساعة {H12[h]}"
    if m == 15: return f"الساعة {H12[h]} والربع"
    if m == 30: return f"الساعة {H12[h]} والنصف"
    if m > 30:
        r = 60 - m; return f"الساعة {H12[h % 12 + 1]} إلا {ILLA.get(r) or mins(r)}"
    return f"الساعة {H12[h]} و{ {5:'خمس دقائق',10:'عشر دقائق',20:'عشرون دقيقة',25:'خمس وعشرون دقيقة'}.get(m) or mins(m)}"
def tmw(h, m):
    """Spoken time read straight: الساعة الرابعة وسبع وثلاثون دقيقة."""
    return f"الساعة {H12[h]}" + (f" و{mins(m)}" if m else "")
m2lib.tm = tm; g2lib.tm = tm
def hm(h, m): return f"{h}:{m:02d}"

