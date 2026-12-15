"""Builders for Grade 1 «العربية لغتي» term 1, unit 2 onward.
Each lesson = say cards + questions + a code-made video (anim step, inserted after the intro) + quiz.
Writes content/grade1-arabic-t1/<file>.json and .sql directly."""
import json, os
from lib import L, sql

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../.."))
CONTENT = os.path.join(ROOT, "content/grade1-arabic-t1") + "/"

# ---------- video shots
def _opts(o): return [{"emoji": x[0], "text": x[1]} if isinstance(x, tuple) else {"text": x} for x in o]
def Q(i, prompt, opts, ans, **k): return dict(id=i, type="choice", prompt=prompt, options=_opts(opts), answer=ans, **k)
def T(e, t, say, jo=False, art=None, **k):
    d = dict(kind="title", text=t, say=say, **k)
    if e: d["emoji"] = e
    if art: d["art"] = art
    if jo: d["dialect"] = "jo"
    return d
def W(e, t, hl, say, **k):
    d = dict(kind="word", emoji=e, text=t, say=say, **k)
    if hl: d["hl"] = hl
    return d
def R(items, say, hl=None, **k):
    d = dict(kind="row", items=_opts(items), say=say, **k)
    if hl: d["hl"] = hl
    return d
def B(parts, t, e, say, **k): return dict(kind="build", parts=parts, text=t, emoji=e, say=say, dur=4.5, **k)
def Lt(l, forms, say): return dict(kind="letter", letter=l, forms=forms, say=say, dur=5.5)
def anim(title, scenes): return {"type": "anim", "title": title, "scenes": scenes}

def finish(c, video, objectives, file, title, unit_no, unit_title, lesson_no, minutes, summary, pages=None):
    """Insert the video after the intro card, validate, write json + sql."""
    c.steps.insert(1, video)
    for sc in video["scenes"]:
        if "stop" in sc:
            assert sc["stop"]["id"] not in c.ids, sc["stop"]["id"]; c.ids.add(sc["stop"]["id"])
    l = {"v": 1, "lang": "ar", "objectives": objectives, "steps": c.steps}
    check(l)
    json.dump(l, open(CONTENT + file + ".json", "w"), ensure_ascii=False, indent=1)
    open(CONTENT + file + ".json", "a").write("\n")
    open(CONTENT + file + ".sql", "w").write(sql(l, title, unit_no, unit_title, lesson_no, minutes, summary))
    mp = CONTENT + "manifest.json"
    m = json.load(open(mp)) if os.path.exists(mp) else {}
    m[file] = dict(title=title, unit_no=unit_no, unit_title=unit_title, lesson_no=lesson_no)
    if pages: m[file].update(pages=pages, summary=summary)
    json.dump(dict(sorted(m.items())), open(mp, "w"), ensure_ascii=False, indent=1)
    return l

def check(l):
    ids = set()
    for s in l["steps"]:
        qs = [s["q"]] if s["type"] == "question" else s.get("questions", []) if s["type"] == "quiz" else [x["stop"] for x in s.get("scenes", []) if "stop" in x]
        for q in qs:
            assert q["id"] not in ids, q["id"]; ids.add(q["id"])
            if q["type"] == "fill": assert "___" in q["sentence"], q["id"]
            if q["type"] == "choice": assert 0 <= q["answer"] < len(q["options"]), q["id"]
            if q["type"] == "order": assert len(set(q["items"])) == len(q["items"]), q["id"]
            if q["type"] == "match": assert len({p[1] for p in q["pairs"]}) == len(q["pairs"]), q["id"]

# ---------- letter lesson (أتعرّف → أميّز → أجرّد → أكتب → أقرأ)
def consonant(d):
    """d: dict with the letter's data from the book (see u2.py)."""
    key, name, shapes = d["key"], d["name"], d["shapes"]
    base = shapes[0]
    P = d.get("prefix", "g1ar1")
    c = L(f"{P}-{key}-")
    c.say(f"يا هلا يا بطل! اليوم رح نتعرّف على حرف جديد: حرف {name}.", title=f"حَرْفُ {name}", emoji="👋", jo=True)
    if len(shapes) == 1:
        c.say(d.get("one_note", f"حرفُ {d['plain']} له شكلٌ واحد:  {base}  ولا يتّصلُ بالحرفِ الذي يليه."), title="لَهُ شَكْلٌ وَاحِدٌ", emoji="🗣️")
    elif len(shapes) == 2:
        c.say(f"حرفُ {d['plain']} له شكلان اثنان:  {shapes[0]}   {shapes[1]}", title="لَهُ شَكْلانِ", emoji="🗣️")
    elif len(shapes) == 3:
        c.say(f"حرفُ {d['plain']} له ثلاثةُ أشكال:  " + "   ".join(shapes), title="لَهُ ثَلَاثَةُ أَشْكَالٍ", emoji="🗣️",
              say=f"حرفُ {d['plain']} له ثلاثةُ أشكال: في آخرِ الكلمة، وفي أوّلِها، وفي وسطِها.")
    else:
        c.say(f"حرفُ {d['plain']} له أربعةُ أشكال:  " + "   ".join(shapes), title="لَهُ أَرْبَعَةُ أَشْكَالٍ", emoji="🗣️",
              say=f"حرفُ {d['plain']} له أربعةُ أشكال: منفصلاً، وفي أوّلِ الكلمة، وفي وسطِها، وفي آخرِها متّصلاً.")
    c.say(d["pic_intro"], title="أَتَعَرَّفُ الْحَرْفَ", emoji="🔎", jo=True)
    for i, (opts, a) in enumerate(d["pics"]): c.choice(f"pic-{i+1}", f"أيّ شيءٍ فيه صوتُ حرف {d['plain']}؟", opts, a)
    for e, x in d["words"]: c.say(x, title="أُرَدِّدُ مُنْتَبِهاً", emoji=e, say=f"ردِّد بعدي: {x}")
    syl = d["syl"]
    c.say("  ".join(syl), title=f"أَنْطِقُ {name} مَعَ الْحَرَكَاتِ", emoji="🔤", say=" ... ".join(syl))
    for i, k in enumerate([1, 2]):
        c.choice(f"haraka-hear-{i+1}", "استمع: أيّ مقطعٍ سمعت؟", syl, k, say=f"اسمع جيّداً: {syl[k]}. أيُّ مقطعٍ سمعت؟")
    for e, full, part in d["sukun"]: c.say(f"{full}  ←  {part}", title="أُمَيِّزُ السَّاكِنَ", emoji=e, say=f"اسمع: {full} ... {part}")
    ls = d["long"]
    c.say("  ".join(ls), title="الْمَقْطَعُ الطَّوِيلُ", emoji="🎵", say=" ... ".join(ls))
    c.choice("long-1", "أيّ مقطعٍ طويل؟", [syl[0], ls[0]], 1)
    c.choice("long-2", "أيّ مقطعٍ طويل؟", [ls[2], syl[2]], 0)
    for i, (o, a) in enumerate(d["find"]): c.choice(f"find-{i+1}", f"المس حرف {d['plain']}", o, a)
    for i, (w_, a) in enumerate(d["haraka_words"]):
        c.choice(f"haraka-{i+1}", f"استمع إلى «{w_}». ما حركة حرف {d['plain']} فيها؟", ["ـَ", "ـُ", "ـِ"], a, say=f"استمع: {w_}. ما حركةُ حرفِ {d['plain']}؟")
    for i, (w_, a) in enumerate(d["sukun_list"]): c.tf(f"sukun-{i+1}", f"في كلمة «{w_}» حرف {d['plain']} ساكن", a)
    for i, (w_, o, a) in enumerate(d["abs"]):
        c.choice(f"abs-{i+1}", f"أين حرف {d['plain']} في كلمة «{w_}»؟", o, a, say=f"أينَ حرفُ {d['plain']} في كلمةِ {w_}؟")
    c.say(f"نكتب حرف {name}{['', '', ' بشكليه', ' بأشكاله الثلاثة', ' بأشكاله الأربعة'][len(shapes)]}، ثمّ نكتبه مع حروف المدّ.", title="أَرْسُمُ بِخَطٍّ وَاضِحٍ", emoji="✍️")
    for i, l_ in enumerate(shapes + [ls[0]]): c.trace(f"trace-{i+1}", l_, "اكتب بإصبعك")
    c.say("نقسّم الكلمة إلى مقاطع، ونركّب المقاطع لنصنع كلمة.", title="أَقْرَأُ", emoji="📖")
    for i, (word, parts) in enumerate(d["seg"]):
        if len(set(parts)) == len(parts): c.order(f"seg-{i+1}", f"رتّب مقاطع كلمة «{word}»", parts, say=f"رتّب مقاطعَ كلمةِ {word}")
        else: c.choice(f"seg-{i+1}", f"كلمة «{word}» = {' + '.join(parts)} . كم مقطعاً فيها؟", ["1", "2", "3"], len(parts) - 1)
    for i, (parts, o, a) in enumerate(d["build"]):
        c.choice(f"build-{i+1}", f"ركّب المقاطع:  {' + '.join(parts)}  =", o, a, say=f"ركِّب المقاطع: {' و '.join(parts)}. ما الكلمة؟")
    if d.get("sentence"):
        c.say(d["sentence"], title="أَقْرَأُ الْجُمْلَةَ", emoji="📖", say=f"اقرأ معي: {d['sentence']}")
    for i, (e, s, o, a, sy) in enumerate(d["fill"]):
        c.fill(f"fill-{i+1}", "اختر الحرف المناسب لإكمال الكلمة" if len(shapes) == 1 else f"اختر شكل حرف {d['plain']} المناسب", s, o, a, emoji=e, say=f"أكمِلْ كلمةَ {sy}")
    c.say("يعطيك العافية! يلّا نتدرّب كمان شوي.", title="تَمَارِينُ إضافيّة", emoji="⭐", jo=True)
    for i, (kind, *args) in enumerate(d["ex"]):
        if kind == "c": c.choice(f"ex-{i+1}", *args[:3], **(args[3] if len(args) > 3 else {}))
        elif kind == "tf": c.tf(f"ex-{i+1}", *args)
        elif kind == "o": c.order(f"ex-{i+1}", *args)
    c.quiz(f"اختبار حرف {d['plain']}", [(f"quiz-{i+1}", q) for i, q in enumerate(d["quiz"])])
    c.say(f"برافو عليك! تعلّمت حرف {name} مع الحركات والمدّ والسكون. ورح نرجع نراجعه بـ«مراجعة اليوم».", title="أَحْسَنْتَ!", emoji="🎉", jo=True)

    # video: made from the same data
    w3 = d["words"][:3]
    bw, bp = d["seg"][0]
    sk = d["sukun"][0]
    v = anim(f"فيديو: حرف {d['plain']}", [
        T("🎬", f"حرف {d['plain']}", f"يلّا نتفرّج! هاد فيديو عن حرف {d['plain']}.", True),
        Lt(base, shapes, f"هذا حرفُ {d['plain']}. " + {1: d.get("one_video", "لهُ شكلٌ واحد، ولا يتّصلُ بالحرفِ الذي بعده."), 2: "لهُ شكلانِ اثنان.", 3: "لهُ ثلاثةُ أشكال.", 4: "لهُ أربعةُ أشكال."}[len(shapes)]),
        R(syl, f"{syl[0]}، {syl[1]}، {syl[2]}. حرفُ {d['plain']} معَ الفتحةِ والضمّةِ والكسرة.",
          stop=Q(f"{P}-{key}-v1", f"اسمعْ: {syl[2]}. أيُّ مقطعٍ سمعت؟", syl, 2, say=f"اسمعْ: {syl[2]}. أيُّ مقطعٍ سمعت؟")),
        *[W(e, w_, base, f"{w_}.") for e, w_ in w3],
        R([(sk[0], sk[1]), sk[2]], f"{sk[1]}. {sk[2]}: حرفُ {d['plain']} هنا ساكن.", dur=4.5),
        B(bp, bw, None, " … ".join(bp) + f" … {bw}!"),
        R(ls, f"{ls[0]}، {ls[1]}، {ls[2]}. هذا هو المقطعُ الطويل.", dur=4.5,
          stop=Q(f"{P}-{key}-v2", f"أيُّ كلمةٍ فيها حرفُ {d['plain']}؟", d["pics"][0][0], d["pics"][0][1])),
        T("👏", "برافو عليك!", f"برافو! هلّق صرت تعرف حرف {d['plain']}. يلّا نكمّل الدرس.", True),
    ])
    for sc in v["scenes"]:
        if sc["kind"] == "build" and not sc.get("emoji"): sc.pop("emoji", None)
    return finish(c, v, d["objectives"], d["file"], f"حرف {d['plain']} ({'، '.join(shapes)})", d["unit_no"], d["unit_title"], d["lesson_no"], 25,
                  f"حرف {d['plain']} مع الحركات والمدّ والسكون، تحليل الكلمات وتركيبها، والكتابة (كتاب الطالب ص{d['pages']}، التمارين ص{d['ex_pages']}).",
                  pages=d["pages"] if d.get("prefix") else None)
