"""«ألعبُ وأتعلّم»: a games part in every lesson, built only from that lesson's own (checked) questions and words.

    python3 scripts/content/games/apply.py            (idempotent; run after life/apply.py and teach/apply.py)

Per lesson, when the lesson has enough material:
  pop      bubble arcade: up to 5 of its short-answer choice questions
  bins     sort 4–6 of its true/false statements into «صح» and «خطأ»
  memory   flip-card pairs from its largest matching question (3–6 pairs)
  spell    build 3–4 of its words from scattered letters (Arabic words with a picture, English vocabulary)
  sayit    say 3–4 of those words aloud (speech recognition); never in Islamic education (no ayah is ever voiced)
  saynum   read 2 of its numbers aloud (maths lessons about numbers and place value)
The part sits before the lesson's quiz. Questions with pictures, charts or Quran text are never used."""
import glob, hashlib, json, os, re

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../content"))
TITLE = "ألعبُ وأتعلّم"
INTRO = "وقتُ اللعب! ألعابٌ سريعةٌ من درسِنا: أفرقعُ الفقاعات، وأفرزُ البطاقات، وأجمعُ النجوم."
PROMPT = {
    "pop": "أفرقعُ فقاعةَ الجوابِ الصحيح",
    "bins": "أفرزُ كلَّ جملة: صحيحةٌ أم خاطئة؟",
    "memory": "أقلبُ البطاقاتِ وأجدُ كلَّ زوجٍ متطابق",
    "spell": "أبني الكلمةَ من حروفِها",
    "sayit": "أسمعُ الكلمةَ ثمّ أنطقُها بصوتي",
    "saynum": "أقرأُ العددَ بصوتي",
}
VOICE = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../public/lessons/voice"))


def clip(text):
    """the Fusha voice of a fixed prompt (made by: npx tsx scripts/film-audio.mjs --texts <json of TEXTS>)"""
    h = hashlib.sha1(text.encode("utf-8")).hexdigest()[:14]
    return f"/lessons/voice/{h}.mp3" if os.path.exists(os.path.join(VOICE, h + ".mp3")) else None


EMO = re.compile(r"[\U0001F000-\U0001FFFF☀-➿⬀-⯿️‍⃣]")
VISUAL = {"image", "chart", "model", "train", "col", "clock", "frac", "coins", "measure", "row", "arr", "grid", "bars", "venn", "fline",
          "cal", "tbl", "bag", "fbars", "dgrid", "dots", "spin", "conv", "seq", "io", "pv", "round", "tally", "pl", "geo", "ang", "prot", "quran", "map"}
PICTURE_WORDS = ("الصورة", "الصور", "صورة", "picture", "Look at", "انظر", "أنظرُ", "أنظر")


def opt_text(o):
    if isinstance(o, (int, float)): return str(o)
    if isinstance(o, str): return o
    if o.get("image"): return None
    t = (o.get("text") or "").strip()
    e = (o.get("emoji") or "").strip()
    return f"{e} {t}".strip() if e and t else (t or e or None)


def clean_q(q):
    return not (VISUAL & set(q)) and not any(w in q["prompt"] for w in PICTURE_WORDS)


def all_questions(steps):
    for s in steps:
        if s["type"] == "question": yield s["q"]
        elif s["type"] == "quiz": yield from s["questions"]


def number_round(q, k):
    """a typed-answer maths question as a bubble round: the answer among near misses (±1, ±10, +2)"""
    a = q.get("answer")
    if not isinstance(a, int) or a < 0 or a > 999999: return None
    text = q.get("expr") or q["prompt"]
    if q.get("expr") and q["prompt"] not in ("أكمل", "أجد الناتج", "أجدُ الناتج", "أحسب", "أكمل:", "Complete"): text = f"{q['prompt']}  {q['expr']}"
    if len(text) > 90: return None
    near = [a + 1, a - 1, a + 10, a - 10, a + 2, a + 100, a - 100]
    near = [n for n in near if n >= 0 and n != a]
    near = list(dict.fromkeys(near))[:3] if a >= 10 else list(dict.fromkeys(n for n in near if n < 100))[:2]
    opts = [a] + near
    rot = k % len(opts)
    opts = opts[rot:] + opts[:rot]
    return dict(q=text, options=[str(o) for o in opts], answer=opts.index(a))


def pop_game(qs):
    rounds, seen = [], set()
    for q in qs:
        if q["type"] != "choice" or not clean_q(q) or len(q["prompt"]) > 110 or "___" in q["prompt"] and len(q["prompt"]) > 80: continue
        opts = [opt_text(o) for o in q["options"]]
        if not 2 <= len(opts) <= 4 or any(o is None or len(o) > (18 if len(opts) == 4 else 24) for o in opts) or len(set(opts)) < len(opts): continue
        p = q["prompt"]
        if q.get("emoji") and len(q["emoji"]) <= 8: p = f"{q['emoji']}  {p}"
        if p in seen: continue
        seen.add(p)
        rounds.append(dict(q=p, options=opts, answer=q["answer"]))
        if len(rounds) == 5: break
    if len(rounds) < 5:                                   # maths: fill up with the lesson's typed-answer questions
        for q in qs:
            if q["type"] != "number" or set(q) - {"id", "type", "prompt", "answer", "say", "audio", "explain", "review", "expr"}: continue
            r = number_round(q, len(rounds) + len(seen))
            if not r or r["q"] in seen: continue
            seen.add(r["q"]); rounds.append(r)
            if len(rounds) == 5: break
    return rounds if len(rounds) >= 3 else None


def bins_game(qs, lang):
    tf = [q for q in qs if q["type"] == "truefalse" and clean_q(q) and len(q["prompt"]) <= 120 and not q.get("emoji")]
    seen, items = set(), []
    for q in tf:
        if q["prompt"] in seen: continue
        seen.add(q["prompt"]); items.append(dict(t=q["prompt"], b=0 if q["answer"] else 1))
    if len(items) < 3: return None
    yes = [x for x in items if x["b"] == 0][:4]; no = [x for x in items if x["b"] == 1][:4]
    pick = (yes[:3] + no[:3]) if yes and no else items[:5]
    pick = pick[:6]
    if len(pick) < 3: pick = items[:6]
    # mix the order so true and false alternate unevenly
    pick = pick[::2] + pick[1::2]
    bins = [dict(t="صح", e="✅"), dict(t="خطأ", e="❌")] if lang != "en" else [dict(t="صح · True", e="✅"), dict(t="خطأ · False", e="❌")]
    return dict(bins=bins, items=pick)


def memory_game(qs):
    best = None
    for q in qs:
        if q["type"] != "match" or q.get("quran") or q.get("pairsAudio") and False: continue
        pairs = [[str(a), str(b)] for a, b in q["pairs"] if a is not None and b is not None]
        pairs = [p for p in pairs if len(p[0]) <= 24 and len(p[1]) <= 24 and p[0] != p[1]]
        if len({p[1] for p in pairs}) < len(pairs) or len({p[0] for p in pairs}) < len(pairs): continue
        if len(pairs) >= 3 and (not best or len(pairs) > len(best)): best = pairs
    return best[:6] if best else None


WORD_AR = re.compile(r"^[ء-يً-ْٰ]+$")
WORD_EN = re.compile(r"^[A-Za-z]+$")


def words_of(les, lang):
    """the lesson's own words with a picture (Arabic video word scenes and option tiles; English vocabulary)"""
    out, seen = [], set()
    def add(w, e=None):
        w = w.strip()
        key = w.lower()
        if not w or key in seen: return
        seen.add(key); out.append(dict(w=w, e=e) if e else dict(w=w))
    for s in les["steps"]:
        if s["type"] == "anim":
            for sc in s["scenes"]:
                if sc.get("kind") in ("word", "build") and sc.get("text") and sc.get("emoji"): add(sc["text"], sc["emoji"])
        if s["type"] == "say" and lang == "en" and "New words" in (s.get("title") or ""):
            for tok in re.split(r"\s{2,}|\n", s["text"]):
                e = "".join(EMO.findall(tok)) or None; w = EMO.sub("", tok).strip()
                if w: add(w, e)
    for q in all_questions(les["steps"]):
        if q["type"] == "choice" and not q.get("quran"):
            for o in q["options"]:
                if isinstance(o, dict) and o.get("emoji") and o.get("text"): add(o["text"], o["emoji"])
    ok = WORD_AR if lang == "ar" else WORD_EN
    single = [x for x in out if ok.match(x["w"]) and 2 <= len(re.sub(r"[ً-ْٰ]", "", x["w"])) <= (7 if lang == "ar" else 9)]
    phrases = [x for x in out if x not in single and len(x["w"].split()) <= 4 and len(x["w"]) <= 28
               and all((WORD_AR if lang == "ar" else WORD_EN).match(re.sub(r"[’'?.!,]", "", t)) for t in x["w"].split())]
    return single, phrases


NUM = re.compile(r"(?<![\d.,/])(\d{2,6})(?![\d.,/])")


def number_lesson(title):
    return bool(re.search(r"(عدد|أعداد|الأعداد|المنزلي|منزل|أقرأ|العدّ|ضمن)", title))


def saynum_game(qs, grade):
    nums = []
    for q in qs:
        for m in NUM.findall(q["prompt"]):
            n = int(m)
            if n >= 11 and n not in nums: nums.append(n)
    if grade == 1: nums = [n for n in nums if n <= 100]
    if len(nums) < 2: return None
    nums.sort(key=lambda n: (-len(str(n)), n))
    return nums[:2]


def build(les, rel, lang, subj, grade):
    qs = list(all_questions(les["steps"]))
    stem = rel.replace("grade", "g").replace("/", "-")[:-5]
    games = []
    def Q(kind, **kw):
        q = dict(type=kind, prompt=PROMPT[kind], id=f"gm-{stem}-{kind}{len(games)}", **kw)
        if clip(PROMPT[kind]): q["audio"] = clip(PROMPT[kind])
        games.append(dict(type="question", q=q))
    p = pop_game(qs)
    if p: Q("pop", rounds=p)
    m = memory_game(qs)
    if m: Q("memory", pairs=m)
    b = bins_game(qs, lang)
    if b: Q("bins", **b)
    wlang = "en" if subj == "english" else "ar"
    if subj in ("english", "arabic"):
        single, phrases = words_of(les, wlang)
        if len(single) >= 2: Q("spell", lang=wlang, words=single[:4])
        say_items = [dict(t=x["w"], e=x["e"]) if x.get("e") else dict(t=x["w"]) for x in (single + phrases)[:4]]
        if len(say_items) >= 2: Q("sayit", lang=wlang, items=say_items)
    if subj == "math" and number_lesson(les.get("_title", "")):
        ns = saynum_game(qs, grade)
        if ns:
            for n in ns: Q("saynum", n=n)
    return games


def main():
    total = made = 0
    kinds = {}
    for path in sorted(glob.glob(os.path.join(ROOT, "grade*-*-t*/*.json"))):
        rel = os.path.relpath(path, ROOT)
        m = re.search(r"grade(\d)-(\w+)-t(\d)/", rel)
        les = json.load(open(path))
        if "steps" not in les: continue
        total += 1
        sql = path[:-5] + ".sql"
        old_js = json.dumps(les, ensure_ascii=False).replace("'", "''")
        steps = [s for s in les["steps"] if not (s["type"] == "say" and s.get("title") == TITLE)
                 and not (s["type"] == "question" and str(s["q"].get("id", "")).startswith("gm-"))]
        mt = re.search(r"values \('lesson','([^']*)'", open(sql).read()) if os.path.exists(sql) else None
        les["_title"] = mt[1] if mt else ""
        les["steps"] = steps
        games = build(les, rel, les.get("lang", "ar"), m[2], int(m[1]))
        del les["_title"]
        if games:
            at = next((i for i, s in enumerate(steps) if s["type"] == "quiz"), None)
            if at is None:
                at = len(steps) - 1 if steps and steps[-1]["type"] == "say" else len(steps)
            intro = dict(type="say", title=TITLE, text=INTRO, emoji="🎮")
            if clip(INTRO): intro["audio"] = clip(INTRO)
            steps[at:at] = [intro] + games
            made += 1
            for g in games: kinds[g["q"]["type"]] = kinds.get(g["q"]["type"], 0) + 1
        les["steps"] = steps
        json.dump(les, open(path, "w"), ensure_ascii=False, indent=1)
        if os.path.exists(sql):
            s = open(sql).read()
            new_js = json.dumps(les, ensure_ascii=False).replace("'", "''")
            if old_js in s: open(sql, "w").write(s.replace(old_js, new_js))
            elif new_js not in s: print("!! sql not matched", rel)
    print(f"{made} of {total} lessons got games:", kinds)


if __name__ == "__main__":
    import sys
    if "--texts" in sys.argv:                    # the fixed texts to voice
        print(json.dumps([INTRO] + list(PROMPT.values()), ensure_ascii=False)); sys.exit()
    main()
