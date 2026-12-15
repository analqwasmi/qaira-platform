"""Grades 5–8 Arabic helpers on top of lib.py.
Film shots (life/ArInsert.tsx and life/ArScenes.tsx on the studio backdrop):
    TALE(say, bg, items, cap=, zoom=, fx=)   a painted story scene; items = [(emoji, x, y, move), …] (x 0–1600, y 0–900)
    PAGE(say, lines, title=, hl=, look=)     a text read line by line (look book | poem | board); nosub=True hides the subtitle
    PARSE(say, rows, title=)                 sentences with a coloured role tag under each word: rows = [(text, tags, hl), …]
    FORM(say, look, parts, title=)           a written form with each part named (card ad sign board letter para note)
    NASKH(say, words, title=, letter=)       words written by a running pen on ruled paper
Questions (teen/ArabicQ.tsx):
    QREAD(title, paras, gloss=, src=)        the book text to read (silent reading stopwatch, tap words for meanings)
    QIRAB(prompt, words, parts, roles=)      the إعراب workshop: parts = [(word index, role, case, sign), …]
    QWRITE(prompt, rubric, min=, checks=, model=, start=)   writing with live checks and a self rubric
    QSPEAK(prompt, rubric, secs=, model=)    speaking: record, listen back, rubric
    QHAND(prompt, text, font=)               handwriting over a faint Ruq'a model
    QVENN(prompt, a, b, items)               two circles: items = [(text, 0 a only | 1 both | 2 b only | 3 neither)]
    QBINS(prompt, bins, items)               sort cards into baskets: bins = [(label, emoji)], items = [(text, bin index)]"""
from lib import *
from lib import _shot, _x
from sci import TREE, FLOW, PICS, DEF, IMG   # the science film kinds work for any subject


def _item(it):
    if isinstance(it, dict): return it
    e, x, y = it[:3]
    d = dict(e=e, x=x, y=y)
    if len(it) > 3 and it[3]: d["m"] = it[3]
    if len(it) > 4 and it[4]: d["s"] = round(96 * it[4]) if it[4] < 5 else it[4]   # a scale (1.3) or a size in px
    if len(it) > 5 and it[5]: d["to"] = list(it[5])
    return d


def TALE(say, bg, items=(), cap=None, zoom=None, fx=None, stop=None, dur=None):
    p = dict(kind="tale", bg=bg, items=[_item(i) for i in items])
    if cap: p["cap"] = cap
    if zoom: p["zoom"] = zoom
    if fx: p["fx"] = fx
    return _shot(say, p, stop, dur)


def PAGE(say, lines, title=None, hl=None, look="book", e=None, nosub=False, stop=None, dur=None):
    p = dict(kind="page", lines=list(lines), look=look)
    if title: p["title"] = title
    if hl: p["hl"] = list(hl)
    if e: p["e"] = e
    s = _shot(say, p, stop, dur)
    if nosub: s["nosub"] = True
    return s


def PARSE(say, rows, title=None, stop=None, dur=None):
    """rows = [(sentence, [tag for each word or ""], [indexes lit]), …]"""
    out = []
    for r in rows:
        d = dict(t=r[0])
        if len(r) > 1 and r[1]: d["tags"] = list(r[1])
        if len(r) > 2 and r[2] is not None: d["hl"] = list(r[2])
        if len(r) > 3 and r[3]: d["m"] = r[3]
        out.append(d)
    p = dict(kind="parse", lines=out)
    if title: p["title"] = title
    return _shot(say, p, stop, dur)


def FORM(say, look, parts, title=None, e=None, stop=None, dur=None):
    p = dict(kind="form", look=look, parts=[dict(t=t, **({"tag": g} if g else {})) for t, g in parts])
    if title: p["title"] = title
    if e: p["e"] = e
    return _shot(say, p, stop, dur)


def NASKH(say, words, title=None, letter=None, ruqaa=False, stop=None, dur=None):
    p = dict(kind="naskh", words=list(words))
    if ruqaa: p["font"] = "ruqaa"
    if title: p["title"] = title
    if letter: p["letter"] = letter
    return _shot(say, p, stop, dur)


# ---------------------------------------------------------------- questions
def QREAD(title, paras, gloss=None, src=None, prompt="أقرأُ النصَّ قراءةً صامتةً متأنّية، وأضغطُ على الكلماتِ الملوّنةِ لأعرفَ معانيَها.", id=None):
    q = dict(type="read", prompt=prompt, title=title, paras=list(paras), review=False)
    if gloss: q["gloss"] = [list(g) for g in gloss]
    if src: q["src"] = src
    if gloss:
        txt = " ".join(paras)
        for w, _ in gloss: assert w in txt, ("gloss word not in text", w)
    if id: q["id"] = id
    return q


ROLES = ["مبتدأٌ", "خبرٌ", "فعلٌ", "فاعلٌ", "مفعولٌ به", "اسمٌ مجرور"]


def QIRAB(prompt, words, parts, roles=None, signs=None, explain=None, id=None):
    """words: the sentence as a list (or a string split on spaces); parts = [(index, role, case, sign) or (index, role, case, sign, full)]"""
    if isinstance(words, str): words = words.split()
    ps = []
    for p in parts:
        d = dict(i=p[0], role=p[1])
        if len(p) > 2 and p[2]: d["cas"] = p[2]
        if len(p) > 3 and p[3]: d["sign"] = p[3]
        if len(p) > 4 and p[4]: d["full"] = p[4]
        assert 0 <= d["i"] < len(words)
        ps.append(d)
    roles = list(roles or ROLES)
    for d in ps: assert d["role"] in roles, ("role not offered", d["role"])
    q = dict(type="irab", prompt=prompt, words=list(words), parts=ps, roles=roles)
    if signs: q["signs"] = list(signs)
    for d in ps:
        if "sign" in d: assert d["sign"] in (signs or ["الضمّةُ الظاهرةُ", "الفتحةُ الظاهرةُ", "الكسرةُ الظاهرةُ"]), d["sign"]
    return {**q, **_x(explain, id, {})}


def QWRITE(prompt, rubric, min=None, checks=None, model=None, start=None, id=None):
    q = dict(type="write", prompt=prompt, rubric=list(rubric), review=False)
    if min: q["min"] = min
    if checks: q["checks"] = [dict(t=c[0], re=c[1], **({"n": c[2]} if len(c) > 2 else {})) for c in checks]
    if model: q["sample"] = model
    if start: q["start"] = start
    if id: q["id"] = id
    return q


def QSPEAK(prompt, rubric, secs=60, model=None, id=None):
    q = dict(type="write", mode="speak", prompt=prompt, rubric=list(rubric), secs=secs, review=False)
    if model: q["sample"] = model
    if id: q["id"] = id
    return q


def QHAND(prompt, text, font="ruqaa", id=None):
    q = dict(type="hand", prompt=prompt, text=text, font=font, review=False)
    if id: q["id"] = id
    return q


def QVENN(prompt, a, b, items, explain=None, id=None):
    return dict(type="vennsort", prompt=prompt, a=a, b=b, items=[dict(t=t, r=r) for t, r in items], **_x(explain, id, {}))


def QBINS(prompt, bins, items, hint=None, explain=None, id=None):
    q = dict(type="bins", prompt=prompt, bins=[dict(t=t, **({"e": e} if e else {})) for t, e in bins], items=[dict(t=t, b=b) for t, b in items])
    if hint: q["hint"] = hint
    return {**q, **_x(explain, id, {})}


# checks for QWRITE (regexes run on the text without tashkeel)
COMMA = ("أستعملُ الفاصلة (،)", "،")
STOP = ("أنهي الجملَ بالنقطة (.)", r"\.")
PARAS2 = ("أكتبُ فقرتين على الأقلّ", r"\n\s*\S", 1)


def chunks(para, cap=300):
    """a long reading paragraph is shown over two PAGE shots, split at a sentence end near the middle"""
    if len(para) <= cap: return [para]
    mid = len(para) // 2
    cuts = [i + 1 for i, ch in enumerate(para) if ch in "،.؛" and 0.3 * len(para) < i < 0.75 * len(para)]
    if not cuts: return [para]
    k = min(cuts, key=lambda i: abs(i - mid))
    return [para[:k].strip(), para[k:].strip()]
