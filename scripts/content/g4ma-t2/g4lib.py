"""Grade 4 Mathematics term 2 (everything of g3ma-t2/g3lib.py plus the Grade 4 pictures in src/lessons/math/MathG4.tsx:
fraction strips / pies, the fraction answer box, decimal grids, dot plots, the spinner, the unit chain, patterns and the
input / output machine). Reuses the Grade 1/2 builders (g1ma-t1/lib.py, g1ma-t2/m2lib.py, g2ma-t2/g2lib.py) and writes
to content/grade4-math-t2. Question ids g4ma2-<key>-. New pictures/answers (src/lessons/math/MathG3.tsx): column multiplication,
long division with a remainder, a square grid (area / perimeter), fractions on a number line, bar graphs, Venn diagrams,
tables and a month calendar."""
import json, os, sys
from math import gcd
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g2ma-t2"))
from g2lib import *
import g2lib, m2lib
import lib as L1

L1.CONTENT = os.path.abspath(os.path.join(HERE, "../../../content/grade4-math-t2")) + "/"
def _sql(lesson, title, unit_no, unit_title, lesson_no, minutes, summary):
    js = json.dumps(lesson, ensure_ascii=False).replace("'", "''")
    t = title.replace("'", "''"); sm = summary.replace("'", "''"); ut = unit_title.replace("'", "''")
    return f"""-- الصف الرابع · الرياضيات · الفصل الثاني · الوحدة {unit_no} {unit_title} · {lesson_no}: {title}
delete from public.content_items where kind='lesson' and subject='{L1.SUBJECT}' and grade_min=4 and term=2 and unit_no={unit_no} and lesson_no={lesson_no};
insert into public.content_items (kind,title,subject,grade_min,grade_max,term,unit_no,unit_title,lesson_no,minutes,summary,published,lesson)
values ('lesson','{t}','{L1.SUBJECT}',4,4,2,{unit_no},'{ut}',{lesson_no},{minutes},'{sm}',true,'{js}'::jsonb);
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
    def __init__(s, key): super().__init__(key); s.P = f"g4ma2-{key}-"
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
    def fracline(s, i, prompt, d, k_, w_=None, labels=False, dec=False, **k):
        x = dict(type="fracline", prompt=prompt, d=d, k=k_)
        if dec: x["dec"] = True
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
def FL(d, w_=None, mark=None, labels=False, dec=False):
    x = dict(d=d)
    if dec: x["dec"] = True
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



# ================================================================ Grade 4 additions (src/lessons/math/MathG4.tsx)
def _g4(cls):
    def fshade(s, i, prompt, d, k_, wholes=None, pie=False, **k):
        x = dict(type="fshade", prompt=prompt, d=d, k=k_)
        if wholes: x["wholes"] = wholes
        if pie: x["pie"] = True
        assert k_ <= d * (wholes or 1), i
        s.q(i, **x, **k)
    def fracin(s, i, prompt, n, d, w_=None, expr=None, simplest=False, exact=False, improper=False, **k):
        x = dict(type="fracin", prompt=prompt, n=n, d=d)
        if w_ is not None: x["w"] = w_
        if expr: x["expr"] = expr
        if simplest: x["simplest"] = True
        if exact: x["exact"] = True
        if improper: x["improper"] = True
        s.q(i, **x, **k)
    def dshade(s, i, prompt, n, of, **k): s.q(i, type="dshade", prompt=prompt, n=n, of=of, **k)
    def decin(s, i, prompt, answer, expr=None, **k):
        x = dict(type="decin", prompt=prompt, answer=str(answer))
        if expr: x["expr"] = expr
        s.q(i, **x, **k)
    def dotset(s, i, prompt, xs, n, title=None, label=None, **k):
        x = dict(type="dotset", prompt=prompt, xs=[str(v) for v in xs], n=list(n))
        if title: x["title"] = title
        if label: x["label"] = label
        s.q(i, **x, **k)
    def seqfill(s, i, prompt, seq, hide, rule=None, more=False, **k):
        x = dict(type="seqfill", prompt=prompt, seq=list(seq), hide=list(hide))
        if rule: x["rule"] = rule
        if more: x["more"] = True
        s.q(i, **x, **k)
    def iotable(s, i, prompt, rule, head, rows, hide, **k): s.q(i, type="iotable", prompt=prompt, rule=rule, head=list(head), rows=[list(r) for r in rows], hide=list(hide), **k)
    for f in (fshade, fracin, dshade, decin, dotset, seqfill, iotable): setattr(cls, f.__name__, f)
_g4(G)

def FB(rows, pie=False, side=False, label=False):
    """rows: (d, k) or (d, k, x) or dicts; x = the last x shaded parts crossed out."""
    rr = []
    for r in rows:
        if isinstance(r, dict): rr.append(r); continue
        d = dict(d=r[0], k=r[1])
        if len(r) > 2 and r[2]: d["x"] = r[2]
        if len(r) > 3 and r[3]: d["t"] = r[3]
        rr.append(d)
    x = dict(rows=rr)
    if pie: x["pie"] = True
    if side: x["side"] = True
    if label: x["label"] = True
    return x
def DG(n, of=100): return dict(n=n, of=of)
def DOTS(xs, n, title=None, label=None):
    x = dict(xs=[str(v) for v in xs], n=list(n))
    if title: x["title"] = title
    if label: x["label"] = label
    return x
SPC = {"أحمر": "#ff5c5c", "أزرق": "#3d8bff", "أخضر": "#3ccf6e", "أصفر": "#ffd43d", "برتقالي": "#ff9f3d", "بنفسجي": "#b45cff", "وردي": "#ff8ac8", "أبيض": "#ffffff", "تركوازي": "#2ec4b6"}
def SPIN(parts, at=None):
    """parts: [(colour name or #hex, label)]."""
    x = dict(parts=[dict(c=SPC.get(c, c), **({"t": str(t)} if t not in (None, "") else {})) for c, t in parts])
    if at is not None: x["at"] = at
    return x
LEN = (["km", "m", "cm", "mm"], [1000, 100, 10])
MASS = (["ton", "kg", "g"], [1000, 1000])
CAP = (["L", "mL"], [1000])
TIME = (["h", "min", "s"], [60, 60])
def CONV(chain, frm=None, to=None):
    x = dict(units=chain[0], f=chain[1])
    if frm is not None: x["from"] = chain[0].index(frm)
    if to is not None: x["to"] = chain[0].index(to)
    return x
def SEQ(seq, rule=None, hide=None, show=False, more=False):
    x = dict(seq=list(seq))
    if rule: x["rule"] = rule
    if hide: x["hide"] = list(hide)
    if show: x["show"] = True
    if more: x["more"] = True
    return x
def IO(rule, head, rows, hide=None):
    x = dict(rule=rule, head=list(head), rows=[list(r) for r in rows])
    if hide: x["hide"] = list(hide)
    return x
# quiz items
def QFrac(prompt, n, d, w_=None, expr=None, simplest=False, exact=False, improper=False, **k):
    x = dict(type="fracin", prompt=prompt, n=n, d=d, **k)
    if w_ is not None: x["w"] = w_
    if expr: x["expr"] = expr
    if simplest: x["simplest"] = True
    if exact: x["exact"] = True
    if improper: x["improper"] = True
    return x
def QDec(prompt, answer, expr=None, **k): return dict(type="decin", prompt=prompt, answer=str(answer), **({"expr": expr} if expr else {}), **k)
def QFShade(prompt, d, k_, wholes=None, pie=False, **k): return dict(type="fshade", prompt=prompt, d=d, k=k_, **({"wholes": wholes} if wholes else {}), **({"pie": True} if pie else {}), **k)
def QDShade(prompt, n, of, **k): return dict(type="dshade", prompt=prompt, n=n, of=of, **k)
def QSeq(prompt, seq, hide, rule=None, **k): return dict(type="seqfill", prompt=prompt, seq=list(seq), hide=list(hide), **({"rule": rule} if rule else {}), **k)
def QIO(prompt, rule, head, rows, hide, **k): return dict(type="iotable", prompt=prompt, rule=rule, head=list(head), rows=[list(r) for r in rows], hide=list(hide), **k)
def QDots(prompt, xs, n, title=None, label=None, **k): return dict(type="dotset", prompt=prompt, xs=[str(v) for v in xs], n=list(n), **({"title": title} if title else {}), **({"label": label} if label else {}), **k)
# scenes
def Fb(f, say, text=None, **k): k.setdefault("dur", 3 + sum(r["k"] for r in f["rows"]) * 0.25 + len(f["rows"]) * 0.9); return _sc("fbars", "fbars", f, say, text, k)
def Dgs(n, of, say, text=None, **k): k.setdefault("dur", 3 + min(n, 100) * 0.03); return _sc("dgrid", "dgrid", DG(n, of), say, text, k)
def Dt(g, say, text=None, **k): k.setdefault("dur", 3 + sum(g["n"]) * 0.18); return _sc("dots", "dots", g, say, text, k)
def Sp(sp, say, text=None, **k): return _sc("spin", "spin", sp, say, text, k)
def Cv(c, say, text=None, **k): return _sc("conv", "conv", c, say, text, k)
def Sq(sq, say, text=None, **k): k.setdefault("dur", 2 + len(sq["seq"]) * 0.7); return _sc("seq", "seq", sq, say, text, k)
def Io(io, say, text=None, **k): k.setdefault("dur", 2 + len(io["rows"]) * 0.8); return _sc("io", "io", io, say, text, k)

def fw(a, b):
    """Spoken fraction: ثلاثة أرباع, ربع, خمسة على اثني عشر."""
    if b > 10: return f"{w(a)} على {w(b)}"
    if a == 1: return DEN[b]
    if a == 2: return DEN[b] + "ان"
    if a > 10: return f"{w(a)} على {w(b)}"
    return f"{ {3:'ثلاثة',4:'أربعة',5:'خمسة',6:'ستة',7:'سبعة',8:'ثمانية',9:'تسعة',10:'عشرة'}[a] } {DENS[b]}"
def mw(W, a, b): return f"{w(W)} و{fw(a, b)}"
def dw(x):
    """Spoken decimal as the book reads it: 0.62 → اثنان وستّون من مئة, 3.8 → ثلاثة وثمانية من عشرة."""
    s = str(x); W, _, f = s.partition(".")
    if not f: return w(int(W))
    part = f"{w(int(f))} من {'عشرة' if len(f) == 1 else 'مئة'}" if int(f) else "صفر"
    return part if int(W) == 0 else f"{w(int(W))} و{part}"

_T = T
def T(e, t, say, jo=False, text=None, **k):
    """A title shot; text (a formula) replaces the title on screen."""
    return _T(e, text or t, say, jo, **k)
def QBar(prompt, rows, title=None, step=None, horiz=False, **k):
    x = dict(type="barset", prompt=prompt, rows=[dict(e=e, t=t, n=n) for e, t, n in rows], **k)
    if title: x["title"] = title
    if step: x["step"] = step
    if horiz: x["horiz"] = True
    return x
