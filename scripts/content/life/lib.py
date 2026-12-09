"""Helpers for writing «من حياتنا العملية» films compactly.

    F("grade1-math-t1/u1-01-numbers.json", "عدّ البيض", [
        S("home", "mom", "يا ولاد، بدي ستّ بيضات للكيكة."),
        S("home", "boy", "واحد، اتنين، تلاتة...", card=("🥚", "6")),
        S("home", "girl", "صاروا ستّة!", p="girl:cheer boy:cheer", stop=Q("...", ["5", "6"], 1)),
    ])

S(set, who, say, ...): set is one of home, class, street, park, shop, road, dash. The set's family stands in its usual
places (CAST); `p` gives poses ("boy:cheer girl:think"), `cam` overrides the automatic camera, `card` makes the shot
an insert of a paper/phone/sign: (emoji, text) or [(emoji, text), ...] for a row, `look` = paper | phone | sign.
Q(prompt, options, answer) is a question stop (choice). Ids are filled in by F from the lesson file."""

CAST = {
    "home": [("girl", 420), ("boy", 570), ("dad", 960), ("mom", 1160)],
    "class": [("girl", 260), ("boy", 410), ("teacher", 1450)],
    "street": [("girl", 470), ("boy", 610), ("dad", 1000)],
    "park": [("girl", 420), ("boy", 570), ("dad", 1000)],
    "shop": [("girl", 420), ("boy", 570), ("seller", 1300)],
}
KIDS = {"boy", "girl"}
RIDERS = [dict(who="dad", seat=0), dict(who="boy", seat=1), dict(who="girl", seat=2)]


def Q(prompt, options, answer):
    return dict(type="choice", prompt=prompt, options=[dict(text=str(o)) for o in options], answer=answer)


def S(set, who, say, p="", cam=None, card=None, look=None, stop=None, dur=None, sign=None, at=None, odo=None, cast=None, only=None):
    shot = dict(set=set, who=who, say=say)
    poses = dict(x.split(":") for x in p.split()) if p else {}
    if set in CAST:
        people = cast or CAST[set]
        if only: people = [c for c in people if c[0] in only]
        shot["cast"] = []
        for w, x in people:
            pose = poses.get(w) or ("point" if w == who and w not in KIDS else "idle")
            c = dict(who=w, x=x, pose=pose)
            if w in KIDS and set != "class": c["flip"] = False
            if w in KIDS and set == "class": c["flip"] = True
            shot["cast"].append(c)
    if set == "road": shot["riders"] = RIDERS
    if sign: shot["sign"] = sign
    if cam: shot["cam"] = cam
    if at is not None: shot["at"] = at
    if card is not None:
        if isinstance(card, list): shot["prop"] = dict(kind="card", items=[dict(e=e, t=str(t)) if e else dict(t=str(t)) for e, t in card])
        else:
            e, t = card
            shot["prop"] = dict(kind="card", **({"e": e} if e else {}), **({"t": str(t)} if t != "" else {}))
        if look: shot["prop"]["look"] = look
    if odo: shot["prop"] = dict(kind="odo", big=True, **odo)
    if dur: shot["dur"] = dur
    if stop: shot["stop"] = stop
    return shot


def _auto_cam(shots):
    for i, s in enumerate(shots):
        if "cam" in s or s.get("prop") or s["set"] in ("dash",): continue
        if i == 0: s["cam"] = "wide"; continue
        cast = {c["who"]: c["x"] for c in s.get("cast", [])}
        w = s.get("who")
        if s["set"] == "road": s["cam"] = "two" if i % 2 else "wide"; continue
        if w in KIDS and "boy" in cast:
            s["cam"] = "two"; s.setdefault("at", (cast["boy"] + cast["girl"]) / 2 + 40)
        elif w in cast:
            s["cam"] = "close" if i % 3 == 2 else "two"
            if s["cam"] == "two": s.setdefault("at", cast[w] - 120)
        else:
            s["cam"] = "wide"


FILMS = {}


def F(file, title, shots):
    """register a film for a lesson file (relative to content/)."""
    _auto_cam(shots)
    n = 0
    for s in shots:
        if s.get("stop"):
            n += 1
            stem = file.split("/")[-1].replace(".json", "")
            grade = file.split("/")[0].replace("grade", "g").replace("-t", "t")
            s["stop"] = dict(s["stop"], id=f"life-{grade}-{stem}-{n}")
    FILMS[file] = dict(type="life", title=title, shots=shots)


def hunt(file, title, set, host, name, words, right, wrong, end):
    """a short hunt for a letter (or a word pattern) in real words around the family; file is relative to content/"""
    (w1e, w1), (w2e, w2), (w3e, w3) = words
    a = len(title) % 2
    opts = [right, wrong] if a == 0 else [wrong, right]
    return F(file, title, [
        S(set, host, f"يلّا نلعب لعبة صيد الحروف! مين بيلاقي {name} حوالينا؟"),
        S(set, "girl", f"لقيته! بكلمة {w1}.", card=(w1e, w1)),
        S(set, "boy", f"وأنا لقيته بكلمة {w2}، وبكلمة {w3} كمان!", card=[(w2e, w2), (w3e, w3)]),
        S(set, host, f"شاطرين! أي كلمة فيها {name}؟", stop=Q(f"أيُّ كلمةٍ فيها {name}؟", opts, a)),
        S(set, host, end, p="girl:cheer boy:cheer"),
    ])


_CLOSER = {"home": "mom", "street": "dad", "park": "dad", "class": "teacher", "shop": "seller", "road": "dad", "dash": "dad"}


def T(file, title, set, host, open, kid1, card, kid2, q, opts, ans, close, closer=None, set2=None):
    """The common five-shot film: the host opens, the boy answers with a card, the girl adds, the host asks a question
    stop, and a closing line with both kids cheering. `set2` moves the last three shots to a second set."""
    s2 = set2 or set
    h2 = host if set2 is None else _CLOSER[s2]
    c = closer or ({"mom": "dad", "dad": "mom"}.get(h2, h2) if s2 == "home" else h2)
    F(file, title, [
        S(set, host, open),
        S(set, "boy", kid1, card=card),
        S(s2, "girl", kid2, p="girl:point"),
        S(s2, h2, q[0], stop=Q(q[1], opts, ans)),
        S(s2, c, close, p="girl:cheer boy:cheer"),
    ])
