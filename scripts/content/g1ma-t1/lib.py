"""Builders for Grade 1 Mathematics (الرياضيات) term 1.
Lesson = intro card + code-made video (anim) + the book's parts in order:
أستكشف → أتعلّم → أتحدّث → أتحقّق من فهمي → أحلّ المسألة → تمارين إضافية (كتاب التمارين) → اختبار → نشاط منزلي.
Maths interactions live in src/lessons/math (ten-frame, number line, keypad, compare, blocks, bonds, missing, position, tapcount).
Writes content/grade1-math-t1/<file>.json + .sql and the manifest."""
import json, os
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../.."))
CONTENT = os.path.join(ROOT, "content/grade1-math-t1") + "/"
SUBJECT = "رياضيات"
WORDS = ["صفر", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة", "عشرة", "أحد عشر", "اثنا عشر", "ثلاثة عشر",
         "أربعة عشر", "خمسة عشر", "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر", "عشرون"]
TENS = ["", "عشرة", "عشرون", "ثلاثون", "أربعون", "خمسون", "ستون", "سبعون", "ثمانون", "تسعون"]
def w(n):
    if 0 <= n < len(WORDS): return WORDS[n]
    if n < 100: return f"{WORDS[n % 10]} و{TENS[n // 10]}" if n % 10 else TENS[n // 10]
    return str(n)

def _opts(o): return [{"emoji": x[0], "text": x[1]} if isinstance(x, tuple) else ({"text": str(x)}) for x in o]

class M:
    def __init__(s, key): s.P = f"g1ma1-{key}-"; s.steps = []; s.ids = set()
    # ---- cards
    def say(s, text, title=None, emoji=None, say=None, jo=False):
        d = {"type": "say", "text": text}
        if title: d["title"] = title
        if emoji: d["emoji"] = emoji
        if say: d["say"] = say
        if jo: d["dialect"] = "jo"
        s.steps.append(d)
    # ---- questions
    def _q(s, i, **k):
        qid = s.P + i; assert qid not in s.ids, qid; s.ids.add(qid); k["id"] = qid
        t = k["type"]
        if t == "choice": assert 0 <= k["answer"] < len(k["options"]), qid
        if t == "count": assert k["n"] in k["options"], qid
        if t == "missing": assert all(0 <= h < len(k["seq"]) for h in k["hide"]), qid
        if t == "bond": assert k["whole"] == sum(k["parts"]), qid
        if t == "tapcount": assert k["n"] <= k["total"], qid
        return k
    def q(s, i, **k): s.steps.append({"type": "question", "q": s._q(i, **k)})
    def choice(s, i, prompt, opts, answer, **k): s.q(i, type="choice", prompt=prompt, options=_opts(opts), answer=answer, **k)
    def tf(s, i, prompt, ans, **k): s.q(i, type="truefalse", prompt=prompt, answer=ans, **k)
    def order(s, i, prompt, items, **k): s.q(i, type="order", prompt=prompt, items=[str(x) for x in items], **k)
    def match(s, i, prompt, pairs, **k): s.q(i, type="match", prompt=prompt, pairs=pairs, **k)
    def trace(s, i, d, prompt=None): s.q(i, type="trace", prompt=prompt or f"اكتب العدد {d} بإصبعك", letter=str(d), review=False, say=f"اكتب العدد {w(int(d))} بإصبعك" if str(d).isdigit() else None)
    def count(s, i, emoji, n, options, prompt="كم عددها؟", **k): s.q(i, type="count", prompt=prompt, emoji=emoji, n=n, options=options, latin=True, **k)
    def tenframe(s, i, target, prompt=None, emoji=None, **k):
        d = dict(type="tenframe", prompt=prompt or f"ضع {target} في إطار العشرة", target=target, say=k.pop("say", f"المس الإطار لتضع {w(target)}."))
        if emoji: d["emoji"] = emoji
        s.q(i, **d, **k)
    def line(s, i, prompt, mn, mx, answer, start=None, jump=None, **k):
        d = dict(type="numberline", prompt=prompt, min=mn, max=mx, answer=answer)
        if start is not None: d["start"] = start
        if jump: d["jump"] = jump
        s.q(i, **d, **k)
    def number(s, i, prompt, answer, expr=None, emoji=None, n=None, groups=None, **k):
        if not expr and "?" in prompt and "؟" not in prompt: expr, prompt = prompt, "أكمل"
        d = dict(type="number", prompt=prompt, answer=answer)
        if expr: d["expr"] = expr
        if emoji: d["emoji"] = emoji
        if n is not None: d["n"] = n
        if groups: d["groups"] = groups
        s.q(i, **d, **k)
    def compare(s, i, prompt, a, b, emoji=None, symbols=False, **k):
        d = dict(type="compare", prompt=prompt, a=a, b=b, symbols=symbols)
        if emoji: d["emoji"] = emoji
        s.q(i, **d, **k)
    def blocks(s, i, target, prompt=None, **k): s.q(i, type="blocks", prompt=prompt or f"كوِّن العدد {target}", target=target, **k)
    def bond(s, i, prompt, whole, parts, hide, **k): s.q(i, type="bond", prompt=prompt, whole=whole, parts=list(parts), hide=hide, **k)
    def missing(s, i, prompt, seq, hide, **k): s.q(i, type="missing", prompt=prompt, seq=seq, hide=hide, **k)
    def position(s, i, prompt, prop, emoji, answer, **k): s.q(i, type="position", prompt=prompt, scene=prop, emoji=emoji, answer=answer, **k)
    def tapcount(s, i, emoji, n, total, prompt=None, **k): s.q(i, type="tapcount", prompt=prompt or f"المس {n} فقط", emoji=emoji, n=n, total=total, say=k.pop("say", f"المس {w(n)} فقط."), **k)
    def hundred(s, i, prompt, answer, mark=None, hide=None, **k):
        d = dict(type="hundred", prompt=prompt, answer=answer)
        if mark: d["mark"] = mark
        if hide: d["hide"] = hide
        s.q(i, **d, **k)
    def quiz(s, title, qs, pass_=60):
        s.steps.append({"type": "quiz", "title": title, "pass": pass_, "questions": [s._q(i, **k) for i, k in qs]})

# quiz item builders (dicts without id)
def QC(prompt, opts, answer, **k): return dict(type="choice", prompt=prompt, options=_opts(opts), answer=answer, **k)
def QN(prompt, answer, **k):
    if "expr" not in k and "?" in prompt and "؟" not in prompt: k["expr"], prompt = prompt, "أكمل"
    return dict(type="number", prompt=prompt, answer=answer, **k)
def QCount(emoji, n, options, prompt="كم عددها؟", **k): return dict(type="count", prompt=prompt, emoji=emoji, n=n, options=options, latin=True, **k)
def QTap(emoji, n, total, **k): return dict(type="tapcount", prompt=f"المس {n} فقط", say=f"المس {w(n)} فقط.", emoji=emoji, n=n, total=total, **k)
def QTF(prompt, ans, **k): return dict(type="truefalse", prompt=prompt, answer=ans, **k)
def QMiss(prompt, seq, hide, **k): return dict(type="missing", prompt=prompt, seq=seq, hide=hide, **k)
def QPos(prompt, prop, emoji, answer, **k): return dict(type="position", prompt=prompt, scene=prop, emoji=emoji, answer=answer, **k)
def QLine(prompt, mn, mx, answer, **k): return dict(type="numberline", prompt=prompt, min=mn, max=mx, answer=answer, **k)
def QCmp(prompt, a, b, emoji=None, symbols=False, **k):
    d = dict(type="compare", prompt=prompt, a=a, b=b, symbols=symbols, **k)
    if emoji: d["emoji"] = emoji
    return d

# ---- video shots
def T(e, t, say, jo=False, **k):
    d = dict(kind="title", text=t, say=say, **k)
    if e: d["emoji"] = e
    if jo: d["dialect"] = "jo"
    return d
def R(items, say, **k): return dict(kind="row", items=_opts(items), say=say, **k)
def Dg(n, emoji, say, **k): return dict(kind="digit", n=n, word=w(n), emoji=emoji, say=say, dur=k.pop("dur", 4 + n * 0.45), **k)
def Ct(n, emoji, say, **k): return dict(kind="count", n=n, emoji=emoji, say=say, dur=k.pop("dur", 1.5 + n * 0.6), **k)
def Fr(n, say, emoji=None, **k):
    d = dict(kind="frame", n=n, say=say, dur=k.pop("dur", 1.5 + n * 0.45), **k)
    if emoji: d["emoji"] = emoji
    return d
def Ln(mn, mx, start, jumps, say, text=None, **k):
    d = dict(kind="line", min=mn, max=mx, start=start, jumps=jumps, say=say, dur=k.pop("dur", 2 + len(jumps) * 0.9), **k)
    if text: d["text"] = text
    return d
def Eq(a, op, b, emoji, say, **k): return dict(kind="eq", a=a, op=op, b=b, emoji=emoji, say=say, dur=k.pop("dur", 3 + (a + b) * 0.35), **k)
def Cm(a, b, emoji, say, **k): return dict(kind="cmp", a=a, b=b, emoji=emoji, say=say, dur=k.pop("dur", 3 + (a + b) * 0.25), **k)
def Bl(n, say, **k): return dict(kind="blocks", n=n, say=say, dur=k.pop("dur", 3 + n * 0.1), **k)
def Ps(emoji, where, prop, text, say, **k): return dict(kind="pos", emoji=emoji, where=where, prop=prop, text=text, say=say, **k)
def Ch(start, jumps, say, text=None, **k):
    d = dict(kind="chart", start=start, jumps=jumps, say=say, dur=k.pop("dur", 2 + len(jumps) * 1.1), **k)
    if text: d["text"] = text
    return d
def QBl(target, prompt=None, **k): return dict(type="blocks", prompt=prompt or f"كوِّن العدد {target}", target=target, **k)
def QHund(prompt, answer, **k): return dict(type="hundred", prompt=prompt, answer=answer, **k)
def Q(i, prompt, opts, ans, **k): return dict(id=i, type="choice", prompt=prompt, options=_opts(opts), answer=ans, **k)
def anim(title, scenes): return {"type": "anim", "title": title, "scenes": scenes}

def sql(lesson, title, unit_no, unit_title, lesson_no, minutes, summary):
    js = json.dumps(lesson, ensure_ascii=False).replace("'", "''")
    t = title.replace("'", "''"); sm = summary.replace("'", "''"); ut = unit_title.replace("'", "''")
    return f"""-- الصف الأول · الرياضيات · الفصل الأول · الوحدة {unit_no} {unit_title} · {lesson_no}: {title}
delete from public.content_items where kind='lesson' and subject='{SUBJECT}' and grade_min=1 and term=1 and unit_no={unit_no} and lesson_no={lesson_no};
insert into public.content_items (kind,title,subject,grade_min,grade_max,term,unit_no,unit_title,lesson_no,minutes,summary,published,lesson)
values ('lesson','{t}','{SUBJECT}',1,1,1,{unit_no},'{ut}',{lesson_no},{minutes},'{sm}',true,'{js}'::jsonb);
"""

def finish(m, video, objectives, file, title, unit_no, unit_title, lesson_no, minutes, summary, pages=""):
    """Insert the video after the intro card, check ids, write json + sql + manifest entry."""
    m.steps.insert(1, video)
    for sc in video["scenes"]:
        if "stop" in sc:
            sc["stop"]["id"] = m.P + sc["stop"]["id"]
            assert sc["stop"]["id"] not in m.ids, sc["stop"]["id"]; m.ids.add(sc["stop"]["id"])
    l = {"v": 1, "lang": "ar", "objectives": objectives, "steps": m.steps}
    json.dump(l, open(CONTENT + file + ".json", "w"), ensure_ascii=False, indent=1)
    open(CONTENT + file + ".json", "a").write("\n")
    open(CONTENT + file + ".sql", "w").write(sql(l, title, unit_no, unit_title, lesson_no, minutes, summary))
    mp = CONTENT + "manifest.json"
    man = json.load(open(mp)) if os.path.exists(mp) else {}
    man[file] = dict(title=title, unit_no=unit_no, unit_title=unit_title, lesson_no=lesson_no, pages=pages, summary=summary)
    json.dump(dict(sorted(man.items())), open(mp, "w"), ensure_ascii=False, indent=1)
    return l

def Tr(a, b, say, ten=False, text=None, **k):
    """Linking-cube train scene: a red + b green cubes; ten splits after the 10th cube (making ten)."""
    d = dict(kind="train", a=a, b=b, say=say, dur=k.pop("dur", 3 + (a + b) * 0.3), **k)
    if ten: d["ten"] = True
    if text: d["text"] = text
    return d
def TR(a, b, ten=False): return dict(a=a, b=b, ten=True) if ten else dict(a=a, b=b)

# ---- data handling (unit 5)
COL = dict(red="#e63946", blue="#2f6fde", yellow="#ffc61a", green="#2fbf5b", pink="#ff4fa3", orange="#ff8c1a", purple="#8e44ad", sky="#38b6ff", navy="#1d3b8f")
def S(shape, color, size="m"): return dict(shape=shape, color=COL.get(color, color), size=size)
def E(e, size="m"): return dict(e=e, size=size)
def CH(title, rows, sym=None, key=None):
    d = dict(title=title, rows=[dict(e=e, t=t, n=n) for e, t, n in rows])
    if sym: d["sym"] = sym
    if key: d["key"] = key
    return d
def _classify(s, i, prompt, items, answer, sample=None, **k):
    d = dict(type="classify", prompt=prompt, items=items, answer=sorted(answer))
    if sample: d["sample"] = sample
    s.q(i, **d, **k)
def _pict(s, i, prompt, title, sym, rows, **k): s.q(i, type="pictograph", prompt=prompt, title=title, sym=sym, rows=[dict(e=e, t=t, n=n) for e, t, n in rows], **k)
M.classify = _classify; M.pict = _pict
def QCl(prompt, items, answer, sample=None, **k):
    d = dict(type="classify", prompt=prompt, items=items, answer=sorted(answer), **k)
    if sample: d["sample"] = sample
    return d
def Pi(chart, say, **k): return dict(kind="pict", chart=chart, say=say, dur=k.pop("dur", 3 + sum(r["n"] for r in chart["rows"]) * 0.2 + len(chart["rows"]) * 1.2), **k)
def So(items, answer, say, sample=None, text=None, **k):
    d = dict(kind="sort", sort=dict(items=items, answer=sorted(answer)), say=say, dur=k.pop("dur", 4 + len(answer) * 0.6), **k)
    if sample: d["sort"]["sample"] = sample
    if text: d["text"] = text
    return d
