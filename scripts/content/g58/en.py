"""Grades 5–8 English (Jordan Team Together). Lessons are explained in Arabic (the film narration and life film), while
every English word or sentence being taught is written and said in English (speak.ts switches voice on Latin letters).
Questions are in English (lesson lang "en": left to right), with a short Arabic hint where it helps.

Film helpers (life/EnInsert.tsx on the studio backdrop):
  WORDS(say, [(emoji, word, Arabic meaning)], title)         word spotlight
  SENT(say, [(sentence, [glowing words], Arabic meaning, emoji)], title)   sentences built tile by tile
  CHAT(say, [(emoji, text, right?, Arabic meaning)], title)   a conversation
  VFORM(say, [(from, to, emoji, "/tag/" or meaning)], title, tags)   a word changes form
  CMPE(say, [(emoji, name, value)], (base, -er, -est), pair, unit, title)   comparing on a scale
  THEN(say, a, b, [(emoji, text, 0|1)], title)                two columns (then/now, can/can't …)
Questions: QSAY(prompt, [(emoji, sentence)]) = say it aloud; the microphone checks it word by word (games/SayIt.tsx)."""
from ar import *


def _t(title):
    return {"title": title} if title else {}


def WORDS(say, items, title=None, stop=None, dur=None):
    return I(say, "words", stop=stop, dur=dur, items=[dict(e=e, w=w, **({"m": m} if m else {})) for e, w, m in items], **_t(title))


def SENT(say, lines, title=None, stop=None, dur=None):
    out = []
    for l in lines:
        l = (l,) if isinstance(l, str) else l
        d = dict(t=l[0])
        if len(l) > 1 and l[1]: d["hl"] = list(l[1])
        if len(l) > 2 and l[2]: d["m"] = l[2]
        if len(l) > 3 and l[3]: d["e"] = l[3]
        out.append(d)
    return I(say, "sent", stop=stop, dur=dur, lines=out, **_t(title))


def CHAT(say, items, title=None, stop=None, dur=None):
    out = []
    for it in items:
        d = dict(e=it[0], t=it[1])
        if len(it) > 2 and it[2]: d["r"] = True
        if len(it) > 3 and it[3]: d["m"] = it[3]
        out.append(d)
    return I(say, "chat", stop=stop, dur=dur, items=out, **_t(title))


def VFORM(say, items, title=None, tags=None, stop=None, dur=None):
    out = []
    for it in items:
        d = dict(a=it[0], b=it[1])
        if len(it) > 2 and it[2]: d["e"] = it[2]
        if len(it) > 3 and it[3]: d["tag" if it[3].startswith("/") else "m"] = it[3]
        out.append(d)
    return I(say, "vform", stop=stop, dur=dur, items=out, **_t(title), **({"tags": tags} if tags else {}))


def CMPE(say, items, forms, pair=None, unit=None, title=None, stop=None, dur=None):
    return I(say, "cmp", stop=stop, dur=dur, items=[dict(e=e, t=t, v=v) for e, t, v in items], forms=list(forms),
             **({"pair": list(pair)} if pair else {}), **({"unit": unit} if unit else {}), **_t(title))


def THEN(say, a, b, items, title=None, stop=None, dur=None):
    return I(say, "then", stop=stop, dur=dur, a=a, b=b, items=[dict(e=e, t=t, k=k) for e, t, k in items], **_t(title))


def QSAY(prompt, items, id=None):
    q = dict(type="sayit", prompt=prompt, lang="en", items=[dict(t=t, e=e) for e, t in items])
    if id: q["id"] = id
    return q


def EPAGE(say, lines, title=None, hl=None, stop=None, dur=None, nosub=True):
    """an English text on the book page, written from the left (hl: single words to colour)"""
    s = PAGE(say, lines, title=title, hl=hl, nosub=nosub, stop=stop, dur=dur)
    s["prop"]["ltr"] = True
    return s


# Every film/life string that mixes Arabic and English keeps each English run left to right (an isolate), or an
# Arabic line shows "?glasses" and "first/long". Applied to the whole lesson just before it is saved.
_ARB = re.compile(r"[؀-ۿ]")
_LAT = re.compile(r"[A-Za-z][A-Za-z0-9'’ ,.?!:;/\-]*[A-Za-z0-9.?!'’]|[A-Za-z]")
_SKIP = {"kind", "src", "credit", "e", "d", "set", "p", "who", "type", "id", "cam", "dialect", "look", "bg", "move", "photo"}


_ENK = {"words", "sent", "chat", "freq", "tt", "cmp", "qty", "route", "then", "vform", "count", "page"}   # drawn left to right already
LRI, PDI = "\u2066", "\u2069"


def en_iso(t):
    if not isinstance(t, str) or LRI in t or not re.search("[A-Za-z]", t): return t
    if not _ARB.search(t): return LRI + t + PDI   # an English card or title on a right-to-left set
    return _LAT.sub(lambda m: LRI + m.group(0) + PDI, t)


def _walk(x, key=None):
    if isinstance(x, str): return x if key in _SKIP else en_iso(x)
    if isinstance(x, list): return [_walk(v, key) for v in x]
    if isinstance(x, dict):
        if x.get("kind") in _ENK: return x
        return {k: (v if k in ("q", "stop", "questions") else _walk(v, k)) for k, v in x.items()}
    return x


_save = Lesson.save
def _en_save(self):
    self.steps = [(_walk(s) if s.get("type") in ("film", "life") else s) for s in self.steps]
    return _save(self)
Lesson.save = _en_save
