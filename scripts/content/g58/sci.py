"""Grades 5–8 science helpers on top of lib.py: the film shots of life/TeenSci.tsx and the investigation question
(teen/Inquiry.tsx). Photo names are names in public/lessons/photos (photos.py get)."""
from lib import *
from lib import photo, _shot


def IMG(name):
    """a library photo's URL, for a question's image="""
    return photo(name)[0]


def _src(x):
    return photo(x)[0] if x else None


def PICS(say, items, title=None, stop=None, dur=None):
    """two to four photos side by side: items = [(photo, caption), …]"""
    p = dict(kind="pics", items=[dict(src=_src(a), **({"cap": c} if c else {})) for a, c in items])
    if title: p["title"] = title
    return _shot(say, p, stop, dur)


def LEVELS(say, rings, note=None, stop=None, dur=None):
    """nested rings from the inside out: rings = [(label, emoji), …]"""
    p = dict(kind="levels", rings=[dict(t=a, **({"e": e} if e else {})) for a, e in rings])
    if note: p["note"] = note
    return _shot(say, p, stop, dur)


def _node(s):
    """("label", "🌿") or ("label", "photo:name") or ("label", e, [kids])"""
    d = dict(t=s[0])
    if len(s) > 1 and s[1]:
        if s[1].startswith("photo:"): d["src"] = _src(s[1][6:])
        else: d["e"] = s[1]
    if len(s) > 2 and s[2]: d["kids"] = [_node(k if isinstance(k, (tuple, list)) else (k,)) for k in s[2]]
    return d


def FLOW(say, steps, cycle=False, title=None, stop=None, dur=None):
    """boxes joined by arrows (right to left), or round a circle: steps = [(label, emoji | "photo:name"), …]"""
    p = dict(kind="sflow", steps=[_node(s if isinstance(s, (tuple, list)) else (s,)) for s in steps])
    if cycle: p["cycle"] = True
    if title: p["title"] = title
    return _shot(say, p, stop, dur)


def TREE(say, root, kids, note=None, stop=None, dur=None):
    """a classification tree: root = (label, emoji), kids = [(label, emoji | "photo:name", [members]), …]"""
    p = dict(kind="ctree", root=_node(tuple(root) + (kids,)))
    if note: p["note"] = note
    return _shot(say, p, stop, dur)


def CALL(say, src, tags, cap=None, stop=None, dur=None):
    """a photo with labels pointing at its parts: tags = [(x, y, label), …], x and y from 0 to 1"""
    p = dict(kind="callout", src=_src(src), tags=[dict(x=x, y=y, t=t) for x, y, t in tags])
    if cap: p["cap"] = cap
    return _shot(say, p, stop, dur)


def DEF(say, term, en, d, src=None, stop=None, dur=None):
    """a glossary card: the term, its English name, its definition"""
    p = dict(kind="defn", term=term, def_=d)
    p["def"] = p.pop("def_")
    if en: p["en"] = en
    if src: p["src"] = _src(src)
    return _shot(say, p, stop, dur)


def QINQ(prompt, hyp, iv, dv, data, rig, concl, answer, fixed=None, support=None, graph="line", dec=2, explain=None, id=None):
    """an investigation: hyp = hypotheses to choose from; iv = (name, unit, [values]); dv = (name, unit); data = the
    reading for each value; rig = the apparatus dict (kind crowd | meter …); concl = conclusions, answer = the right one;
    support = indexes of the hypotheses the data supports"""
    q = dict(type="inquiry", prompt=prompt, hyp=list(hyp), iv=dict(t=iv[0], vals=list(iv[2]), **({"u": iv[1]} if iv[1] else {})),
             dv=dict(t=dv[0], **({"u": dv[1]} if dv[1] else {})), data=list(data), rig=rig, concl=list(concl), answer=answer, graph=graph, dec=dec)
    assert len(q["data"]) == len(q["iv"]["vals"]) and 0 <= answer < len(concl)
    if fixed: q["fixed"] = list(fixed)
    if support is not None: q["support"] = list(support)
    if explain: q["explain"] = explain
    if id: q["id"] = id
    return q
