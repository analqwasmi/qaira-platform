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


def PV(who, say, n, phase, hl=None, drop=None, words=None, note=None, stop=None, dur=None):
    """the place-value chart insert (filmed over the classroom)"""
    s = S("class", who, say, stop=stop, dur=dur)
    s["prop"] = dict(kind="pv", n=n, phase=phase, **({"hl": hl} if hl is not None else {}), **({"drop": drop} if drop is not None else {}),
                     **({"words": list(words)} if words else {}), **({"note": note} if note else {}))
    return s


def F(file, title, shots, practice=None):
    """register the lesson film of a lesson file (relative to content/)"""
    _auto_cam(shots)
    stem = file.split("/")[-1].replace(".json", "")
    grade = file.split("/")[0].replace("grade", "g").replace("-t", "t")
    n = 0
    for s in shots:
        s.setdefault("dialect", "jo")
        if s.get("stop"):
            n += 1
            s["stop"].setdefault("id", f"film-{grade}-{stem}-{n}")
    FILMS[file] = dict(film=dict(type="film", title=f"فيديو الدرس: {title}", shots=shots), practice=practice)
