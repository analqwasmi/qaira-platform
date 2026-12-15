"""Grades 5–7 Islamic education helpers on top of ar.py (which brings lib + sci).
Quran text is NEVER typed by hand: it comes from quran-g5.json (Uthmani text of the quran-json package, the same as G1–4)
and is shown only on the Quran reader step and the recite question. Films and life films name the surah and ayah and
paraphrase the meaning; they never quote an ayah.
    READ(L, s, a0, a1, mode="listen"|"repeat"|"memorize", title=)   add the Quran reader step to lesson L
    QREC(prompt, s, a0, a1, hidden=False)                           a recite question (microphone, word by word)"""
import json
from ar import *

_Q = {int(k): (v[0], {int(a): t for a, t in v[1].items()}) for k, v in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "quran-g5.json"))).items()}


def ayahs(s, a0, a1=None):
    name, vv = _Q[s]
    return [dict(s=s, a=a, text=vv[a]) for a in range(a0, (a1 or a0) + 1)]


def READ(L, s, a0, a1, mode="listen", title=None):
    name = _Q[s][0]
    ref = f"{name}: {a0}–{a1}" if a1 != a0 else f"{name}: {a0}"
    L.add({"type": "quran", "title": title or {"listen": "أستمعُ وأتابع", "repeat": "أستمعُ وأردّد", "memorize": "أحفظ"}[mode],
           "surah": s, "name": name, "ref": ref, "ayahs": ayahs(s, a0, a1), "mode": mode, "bismillah": a0 == 1 and s not in (1, 9)})


def QREC(prompt, s, a0, a1=None, hidden=False):
    return dict(type="recite", prompt=prompt, ayahs=ayahs(s, a0, a1), hidden=hidden, review=False)


def simp(t):
    """an Uthmani word written so the ordinary Arabic fonts show it (keeps the small alif ٰ; drops the marks they lack)"""
    for a, b in (("ٱ", "ا"), ("ۡ", "ْ"), ("ٗ", "ً"), ("ٞ", "ٌ"), ("ٖ", "ٍ")):
        t = t.replace(a, b)
    return "".join(c for c in t if c not in "ۥۦۭۨ۟ٓۢۚۖۗ")


def words(s, a, i, j=None):
    """words i..j (1-based, inclusive) of a verified ayah: a phrase of an ayah for a question, never typed by hand"""
    w = _Q[s][1][a].split()
    return " ".join(w[i - 1:(j or i)])
