"""Helpers for writing a lesson film («فيديو الدرس»): the whole lesson explained as one story of its own, filmed with
the «من حياتنا العملية» engine (src/lessons/life/LifeFilm.tsx) plus teaching inserts.

    F("grade4-math-t1/u1-01-place-value.json", "سرّ نقاط سامي", [
        S("home", "boy", "ماما! شوفي قدّيش جبت نقاط!", p="boy:cheer"),
        B("teacher", "خلينا نبدأ بعدد من بلدنا…", ["مساحةُ الأردنّ", "89342 km²"], e="🇯🇴"),
        PV("teacher", "كل رقم إله بيت اسمه منزلة…", 89342, "houses"),
        S("class", "teacher", "سؤال سريع…", stop=Q("…", [8, 9, 3], 0, id="g4ma1-pv-explore-1")),
    ], practice=edit_steps)

S(...) is the life film shot (scripts/content/life/lib.py). B is the teacher writing on the classroom's smart board
(class set, board camera). PV is the animated place-value chart insert (life/PvChart.tsx: phases houses, periods,
digits, value, expanded, drop, read, forms). Q(prompt, options, answer, id=...) is a question stop.
`practice(steps)` rewrites the steps after the film (exercises only, no second explanation); it gets the lesson's
steps without the old video and returns the new list."""
import importlib.util, os
_spec = importlib.util.spec_from_file_location("life_lib", os.path.join(os.path.dirname(os.path.abspath(__file__)), "../life/lib.py"))
_life = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(_life)
S, CAST, _auto_cam = _life.S, _life.CAST, _life._auto_cam

FILMS = {}


def Q(prompt, options, answer, id=None):
    q = dict(type="choice", prompt=prompt, options=[dict(text=str(o)) for o in options], answer=answer)
    if id: q["id"] = id
    return q


def B(who, say, lines, e=None, hl=None, p="", stop=None, dur=None, cam="board"):
    """the teacher writes `lines` on the classroom's smart board while `who` speaks (cam "wide" shows the class too)"""
    s = S("class", who, say, p=p or ("teacher:point" if who == "teacher" else ""), cam=cam, stop=stop, dur=dur)
    s["prop"] = dict(kind="board", lines=lines, **({"e": e} if e else {}), **({"hl": hl} if hl else {}))
    return s


def PV(who, say, n, phase, hl=None, drop=None, words=None, note=None, stop=None, dur=None, m=None, set="class", four=False):
    """the place-value chart insert (filmed over the set; phase "cmp" compares n with m house by house; four=True: the
    grade-3 chart of four houses, ones … thousands)"""
    s = S(set, who, say, stop=stop, dur=dur)
    s["prop"] = dict(kind="pv", n=n, phase=phase, **({"m": m} if m is not None else {}), **({"hl": hl} if hl is not None else {}), **({"drop": drop} if drop is not None else {}),
                     **({"words": list(words)} if words else {}), **({"note": note} if note else {}), **({"four": True} if four else {}))
    return s


def M(who, say, scene, title=None, stop=None, dur=None, set="class", pal=0):
    """a maths insert: any lesson-video maths shot (src/lessons/math/MathShot.tsx) as a big board over the set, e.g.
    M("teacher", "…", dict(kind="col3", col3=dict(a=4521, b=1376, op="+")), dur=12)"""
    s = S(set, who, say, stop=stop, dur=dur)
    s["prop"] = dict(kind="math", s=scene, pal=pal, **({"title": title} if title else {}))
    return s


def X(who, say, kind, a, b=None, stop=None, dur=None, set="class"):
    """an arithmetic board worked out in step with the voice: kind "mulz" (multiples of 10/100/1000: basic fact + zeros),
    "lmul" (partial products), "divz" (dividing multiples of 10/100/1000), "ldiv" (long division, the four steps),
    "cdiv" (estimating a quotient with compatible numbers) or "ops" (a = an expression, worked out in the order of
    operations, e.g. X("teacher", "…", "ops", "4 + 6 × (5 − 2)"))"""
    s = S(set, who, say, stop=stop, dur=dur)
    s["prop"] = dict(kind=kind, a=a, **({"b": b} if b is not None else {}))
    return s


def N(who, say, kind, n, stop=None, dur=None, set="class", **k):
    """a number-properties board: kind "dvt" (divisibility tests, tests=[2, 5, 10, 3]), "fact" (factor rectangles and
    the factor rainbow, rects=False for the rainbow only) or "sieve" (the primes up to n = 30 or 50)"""
    s = S(set, who, say, stop=stop, dur=dur)
    s["prop"] = dict(kind=kind, n=n, **k)
    return s


def G(who, say, kind, stop=None, dur=None, set="class", **k):
    """a geometry board: kind "gfig" (items=["point", "segment", "ray", "line"]), "asweep" (an angle opening 0° to 180°),
    "prot" (deg=60, mode="measure" | "draw"), "lpair" (items=["parallel", "cross", "perp"]), "fold" (items=[dict(s="A",
    axis="v"), …], shapes house, lantern, A, H, B, F, M, rect, square, circle, tri, pent), "symlines" (items=["rect", …])
    or "refl" (w, h, axis "v" | "h", cells=[[row, col], …] on one side of the line)"""
    s = S(set, who, say, stop=stop, dur=dur)
    s["prop"] = dict(kind=kind, **k)
    return s


def I(who, say, kind, stop=None, dur=None, set="class", **k):
    """any animated insert by its kind and props, e.g. the fraction boards (life/FracInsert.tsx): "feq" (n, d, m, rev),
    "fadd" (a, b, d, op "+" | "-"), "fmix" (w, n, d, dir "toImp" | "toMix"), "fcmp" (a=[n, d], b=[n, d]),
    "forder" (items=[[n, d] | [w, n, d], …], dir "asc" | "desc", tags=[names])"""
    s = S(set, who, say, stop=stop, dur=dur)
    s["prop"] = dict(kind=kind, **k)
    return s


EXPLAIN = ("أَسْتَكْشِفُ", "أَتَعَلَّمُ", "أَتَحَدَّثُ", "جاهز للاختبار", "أَحْسَنْتَ")


def say(title, text, emoji=None):
    return dict(type="say", title=title, text=text, **({"emoji": emoji} if emoji else {}))


def q(**k):
    return dict(type="question", q=k)


def practice(add=(), drop=(), drop_titles=(), keep_says=None):
    """the usual practice after a lesson film: greeting, film, the life film, then `add` (new exercises: say cards that
    head them and question steps), then the book's exercises and activities without its explanation cards
    («أستكشف / أتعلّم / أتحدّث», «جاهز للاختبار؟», «أحسنت»), without the questions the film asks as stops, and without
    the question ids in `drop` (and the say cards titled `drop_titles`). keep_says=("ألعبُ وأتعلّم",) drops every other book
    say card (science: no text pages after the film). Idempotent: what it adds is dropped and added again on every run."""
    add = list(add)
    own_ids = {s["q"]["id"] for s in add if s["type"] == "question"} | set(drop)
    own_titles = {s["title"] for s in add if s["type"] == "say"} | set(drop_titles)

    def fn(steps):
        film = next(s for s in steps if s["type"] == "film")
        stops = {sh["stop"]["id"] for sh in film["shots"] if sh.get("stop")}
        out = [steps[0], film] + [s for s in steps if s["type"] == "life"]
        rest = []
        for s in steps[1:]:
            if s["type"] in ("life", "film"): continue
            if s["type"] == "say" and (any(k in s.get("title", "") for k in EXPLAIN) or s.get("title") in own_titles): continue
            if s["type"] == "say" and keep_says is not None and s.get("title") not in keep_says: continue
            if s["type"] == "question" and s["q"].get("id") in own_ids | stops: continue
            if s.get("id") in own_ids: continue            # a bare question added by mistake on an earlier run
            rest.append(s)
        return out + [dict(x) for x in add] + rest
    return fn


def F(file, title, shots, practice=None):
    """register the lesson film of a lesson file (relative to content/)"""
    _auto_cam(shots)
    kid = 0
    for s in shots:                       # the twins talk a lot in class: alternate the two-shot with a close-up of the speaker
        if s["set"] == "class" and s.get("who") in ("boy", "girl") and s.get("cam") == "two" and not s.get("prop"):
            kid += 1
            if kid % 2 == 0:
                s["cam"] = "close"; s["at"] = next(c["x"] for c in s["cast"] if c["who"] == s["who"])
    stem = file.split("/")[-1].replace(".json", "")
    grade = file.split("/")[0].replace("grade", "g").replace("-t", "t")
    n = 0
    for s in shots:
        s.setdefault("dialect", "jo")
        if s.get("stop"):
            n += 1
            s["stop"].setdefault("id", f"film-{grade}-{stem}-{n}")
    FILMS[file] = dict(film=dict(type="film", title=f"فيديو الدرس: {title}", shots=shots), practice=practice)
