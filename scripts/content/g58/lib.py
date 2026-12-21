"""Grades 5–8: one library writes a whole lesson (JSON + SQL + manifest entry) in the new teen style.

Every lesson has the same arc (approved 2026-12-15):
  1. «السؤال الكبير»: a real question or phenomenon (Jordanian context, a real photo) opens the lesson;
  2. «جرّب قبل أن تتعلّم»: the student tries the problem before any explanation (not scored, not reviewed);
  3. «فيديو الدرس»: a documentary film that explains EVERY point of the book's lesson, told by one calm narrator in
     Fusha over a studio backdrop, real photos, the glass slate and the animated teaching inserts, with question stops;
  4. «من حياتنا العملية»: a short film with teenagers their age (crew "c": عمر، سلمى…) using the idea in real life,
     ending with «من يستعمل هذا في عمله؟» (careers);
  5. three mastery levels: «المستوى الأساسي» (the book's check questions), «المستوى المتقدّم» (the book's practice),
     «التحدّي» (higher-order thinking: find the error, explain, step-by-step problems);
  6. the end-of-lesson quiz.
The lesson is `quiet`: exercises are read by the student, not voiced; only the films have narration.

    B = Book(5, "math", 1)
    B.unit(1, "الأعدادُ: جمعُها وطرحُها")
    L = B.lesson(1, "u1-01-place-value", "القيمةُ المنزليّةُ ضمنَ الملايين", "8–11", "…summary…", ["…objective…"])
    L.big("…", photo=("jordan-map", "cap"))
    L.trial("…", [QC(...)])
    L.film("…", [H(...), P(...), SL(...), PV(...), …])
    L.life("…", [S("home", "boy", "…"), …, CAREER("…", "photo-name", "caption")])
    L.level(1, [ ... ]) ; L.level(2, [ ... ]) ; L.level(3, [ ... ])
    L.quiz([ ... ])
    L.save()
Question helpers return question dicts; a plain string in a level list becomes the task card (say) heading the
next question. Ids are made from the lesson ("g5ma1-u1l1-…") unless given."""
import importlib.util, json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "../../.."))
_spec = importlib.util.spec_from_file_location("life_lib", os.path.join(HERE, "../life/lib.py"))
_life = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(_life)
_spec2 = importlib.util.spec_from_file_location("teach_lib", os.path.join(HERE, "../teach/lib.py"))
_teach = importlib.util.module_from_spec(_spec2); _spec2.loader.exec_module(_teach)

SUBJ = {"math": ("رياضيات", "الرياضيات", "ma"), "science": ("علوم", "العلوم", "sc"), "arabic": ("لغة عربية", "العربية لغتي", "ar"),
        "english": ("لغة إنجليزية", "اللغة الإنجليزية", "en"), "islamic": ("تربية إسلامية", "التربية الإسلامية", "is"),
        "social": ("دراسات اجتماعية", "الدراسات الاجتماعية", "ss")}
GRADE_AR = {5: "الخامس", 6: "السادس", 7: "السابع", 8: "الثامن"}
TERM_AR = {1: "الأول", 2: "الثاني"}
PHOTOS = os.path.join(ROOT, "public/lessons/photos")


# ---------------------------------------------------------------- film shots (documentary, narrator only)
_AR = re.compile(r"[\u0600-\u06FF]")
_NUM = r"\|?\(?[−-]?√?[0-9][0-9,.]*(?::[0-9]{2})?(?: [0-9]+/[0-9]+|/[0-9]+)?[²³]?\)?[°%]?\|?"    # 2 3/4 and 11/4 are one number; 6:47 a time
_U1 = r"(?:cm|mm|km|kg|mL|min|ton|day|year|m|g|L|h|s)[²³]?"
_U = _U1 + r"(?:/" + _U1 + r")?(?![A-Za-z])"   # a rate (km/h, g/cm³) is one unit
_TERM = (_NUM + r"(?: ?" + _U + r"(?:,? [0-9][0-9,.]* ?" + _U + r")*|[a-z](?![A-Za-z])°?)?(?: [ap]\.m\.)?"   # 3x, 2 kg 84 g, 6:47 a.m.
         r"|(?<![A-Za-z])\|?[−-]?[a-z](?![A-Za-z])°?\|?")   # x, n, −a, |x|: algebra terms
_RUN = re.compile(r"(?:" + _TERM + r")(?:\s*[+\-−×÷=<>≈≤≥≠]\s*(?:" + _TERM + r"|[?؟](?: ?" + _U + r")?))+"
                  r"|(?<![0-9.,])[0-9][0-9,.]* ?" + _U + r"(?:,? [0-9][0-9,.]* ?" + _U + r")+"   # a compound measure alone: 2 kg 84 g
                  r"|(?<![0-9A-Za-z|)])[+−-][0-9][0-9,.]* ?" + _U + r"(?![0-9])"   # a signed measure −6 m, +8 m
                  r"|(?<![0-9A-Za-z|)])[−-][0-9][0-9,.]*(?![0-9,.])"   # a lone negative number −6
                  r"|(?<![0-9A-Za-z)] )[×÷+] ?[0-9][0-9,.]*(?![0-9])(?!\s*[\u0621-\u064A])"   # an operation alone: × 1000
                  r"|(?<![0-9])[0-9]{1,2}:[0-9]{2}(?: [ap]\.m\.)?(?![0-9])"   # a clock time 6:47 a.m.
                  r"|(?<![A-Za-z])[ap]\.m\."   # a.m. / p.m. inside an Arabic line
                  r"|(?<![0-9.,])[0-9][0-9,.]* ?" + _U1 + "/" + _U1 + r"(?![A-Za-z])"   # a rate with its number: 80 km/h
                  r"|(?<![A-Za-z/])" + _U1 + "/" + _U1 + r"(?![A-Za-z])"   # a rate alone: km/h
                  r"|\((?:[0-9]+|[xy])\s*,\s*(?:[0-9]+|[xy])\)"   # an ordered pair (3, 5)
                  r"|(?<![0-9/])[0-9]+ [0-9]+/[0-9]+(?: (?:cm|km|kg|mm|m²|m|g|L|ton)(?![A-Za-z]))?"   # a mixed number alone
                  r"|(?<![0-9.,])[−-]?[0-9][0-9,.]*(?:°C?|%)|(?<![A-Za-z])[a-z]°"
                  r"|\|[−-]?(?:[0-9][0-9,.]*|[a-z])\|"   # a lone absolute value |−4|
                  r"|(?<![A-Za-z])[−-][a-z](?![A-Za-z])")   # −a   # a lone 180° or 25% (the sign must stay after its number)


def iso(text):
    """keep every maths run of an Arabic line left to right (an isolate around "70 + 5" or "35 × 16 = 560"),
    or a right-to-left line shows it backwards ("5 + 70"). Pure maths lines are left alone: they are drawn LTR."""
    if not isinstance(text, str) or "\u2066" in text: return text
    if not _AR.search(text):   # a maths-only title or label: the whole line left to right ("4 − 3/8" showed as "3/8 − 4")
        return "\u2066" + text.replace("؟", "?") + "\u2069" if _RUN.search(text) else text
    return _RUN.sub(lambda m: "\u2066" + m.group(0).replace("؟", "?") + "\u2069", text)


def _iso_all(x, key=None):
    if isinstance(x, str): return x if key in ("kind", "src", "credit", "e", "d") else iso(x)
    if isinstance(x, list): return [_iso_all(v, key) for v in x]
    if isinstance(x, dict): return {k: _iso_all(v, k) for k, v in x.items()}
    return x


def _shot(say, prop, stop=None, dur=None):
    s = dict(set="studio", say=say, cam="wide", dialect="fu")
    if prop: s["prop"] = _iso_all(prop)
    if stop: s["stop"] = stop
    if dur: s["dur"] = dur
    return s


def photo(name):
    """a photo of the library (public/lessons/photos/<name>.jpg) by name, with its credit"""
    meta = json.load(open(os.path.join(PHOTOS, "credits.json"))) if os.path.exists(os.path.join(PHOTOS, "credits.json")) else {}
    if not os.path.exists(os.path.join(PHOTOS, name + ".jpg")): raise SystemExit(f"missing photo {name}")
    return f"/lessons/photos/{name}.jpg", meta.get(name, {}).get("credit", "")


def H(say, t, kick=None, sub=None, src=None, stop=None, dur=None):
    """a headline: the big question or a chapter title in large type (over a dimmed photo when src is given)"""
    p = dict(kind="headline", t=t)
    if kick: p["kick"] = kick
    if sub: p["sub"] = sub
    if src: p["src"] = photo(src)[0]
    return _shot(say, p, stop, dur)


def P(say, src, cap=None, focus=None, zoom=None, stop=None, dur=None):
    """a real photograph filmed with a slow Ken Burns move"""
    url, credit = photo(src)
    p = dict(kind="photo", src=url)
    if cap: p["cap"] = cap
    if credit: p["credit"] = credit
    if focus: p["focus"] = list(focus)
    if zoom: p["zoom"] = zoom
    return _shot(say, p, stop, dur)


def SL(say, lines, title=None, hl=None, src=None, stop=None, dur=None):
    """the glass slate: the working written line by line (hl = indexes of highlighted lines)"""
    p = dict(kind="slate", lines=[str(x) for x in lines])
    if title: p["title"] = title
    if hl is not None: p["hl"] = list(hl) if isinstance(hl, (list, tuple)) else [hl]
    if src: p["src"] = photo(src)[0]
    return _shot(say, p, stop, dur)


def ST(say, n, t, unit=None, dec=None, src=None, stop=None, dur=None):
    """one big number that counts up"""
    p = dict(kind="stat", n=n, t=t)
    if unit: p["unit"] = unit
    if dec: p["dec"] = dec
    if src: p["src"] = photo(src)[0]
    return _shot(say, p, stop, dur)


def SP(say, a, b, title=None, src=None, stop=None, dur=None):
    """two columns side by side: a = (heading, [lines]), b = (heading, [lines])"""
    p = dict(kind="split", a=dict(h=a[0], lines=list(a[1])), b=dict(h=b[0], lines=list(b[1])))
    if title: p["title"] = title
    if src: p["src"] = photo(src)[0]
    return _shot(say, p, stop, dur)


def I(say, kind, stop=None, dur=None, **k):
    """any animated teaching insert of the film engine by its kind (pv, ldiv, feq, jmap, …) on the studio backdrop"""
    return _shot(say, dict(kind=kind, **k), stop, dur)


def MS(say, scene, title=None, stop=None, dur=None):
    """a lesson-video maths shot (src/lessons/math/MathShot.tsx) as a big board"""
    return _shot(say, dict(kind="math", s=scene, pal=0, **({"title": title} if title else {})), stop, dur)


# ---------------------------------------------------------------- «من حياتنا العملية» (crew c, teenagers)
S = _life.S


def CAREER(who, say, src, cap, set="class"):
    """the careers moment that closes the life film: someone names who uses the lesson at work, over a real photo"""
    url, credit = photo(src)
    s = S(set, who, say)
    s["prop"] = dict(kind="photo", src=url, cap=cap, **({"credit": credit} if credit else {}))
    return s


# ---------------------------------------------------------------- questions
def _opts(o): return [dict(text=str(x)) for x in o]
def QC(prompt, options, answer, explain=None, id=None, **k): return dict(type="choice", prompt=prompt, options=_opts(options), answer=answer, **_x(explain, id, k))
def QTF(prompt, answer, explain=None, id=None, **k): return dict(type="truefalse", prompt=prompt, answer=answer, **_x(explain, id, k))
def QN(prompt, answer, explain=None, id=None, **k): return dict(type="number", prompt=prompt, answer=answer, **_x(explain, id, k))
def QO(prompt, items, explain=None, id=None, **k): return dict(type="order", prompt=prompt, items=[str(x) for x in items], **_x(explain, id, k))
def QM(prompt, pairs, explain=None, id=None, **k): return dict(type="match", prompt=prompt, pairs=[[str(a), str(b)] for a, b in pairs], **_x(explain, id, k))
def QF(prompt, sentence, options, answer, explain=None, id=None, **k): return dict(type="fill", prompt=prompt, sentence=sentence, options=[str(x) for x in options], answer=answer, **_x(explain, id, k))
def QCMP(prompt, a, b, explain=None, id=None, **k): return dict(type="compare", prompt=prompt, a=a, b=b, symbols=True, **_x(explain, id, k))
def QSTEPS(prompt, steps, given=None, explain=None, id=None, **k):
    """steps = [(label, answer, hint), …] or (label, answer, hint, [alternatives]) / dicts"""
    out = []
    for s in steps:
        if isinstance(s, dict): out.append(s); continue
        d = dict(t=s[0], a=str(s[1]))
        if len(s) > 2 and s[2]: d["hint"] = s[2]
        if len(s) > 3 and s[3]: d["alt"] = [str(x) for x in s[3]]
        out.append(d)
    return dict(type="steps", prompt=prompt, steps=out, **({"given": list(given)} if given else {}), **_x(explain, id, k))
def QERR(prompt, lines, bad, fix, answer, why=None, id=None, **k):
    return dict(type="spoterr", prompt=prompt, lines=[str(x) for x in lines], bad=bad, fix=[str(x) for x in fix], answer=answer, **({"why": why} if why else {}), **_x(None, id, k))
def QFR(prompt, expr, ans, simplest=True, improper=False, explain=None, id=None, **k):
    """type a fraction or a mixed number: ans "3/8" or "2 3/4"; expr is the line shown with the answer box (? = box)"""
    w, f = (ans.split() + [None])[:2] if " " in ans else (None, ans)
    n, d = (int(x) for x in f.split("/"))
    q = dict(type="fracin", prompt=prompt or "أكتبُ الناتجَ في أبسطِ صورة:", n=n, d=d, expr=expr, **_x(explain, id, k))
    if w is not None: q["w"] = int(w)
    if simplest: q["simplest"] = True
    if improper: q["improper"] = True
    return q
def QD(prompt, answer, expr=None, explain=None, id=None, **k):
    """type a decimal on a keypad with a point; answer "0.75" (checked by value, so 0.750 is right too); ? in expr = the box"""
    return dict(type="decin", prompt=prompt, answer=str(answer), **({"expr": expr} if expr else {}), **_x(explain, id, k))
def QW(type, prompt, id=None, explain=None, **k):
    """any other question widget by its type (pv6, numberline, pline, colcalc, fracin, decin, barset, …)"""
    return dict(type=type, prompt=prompt, **_x(explain, id, k))
def _x(explain, id, k):
    d = dict(k)
    if explain: d["explain"] = explain
    if id: d["id"] = id
    return d


# ---------------------------------------------------------------- the book and its lessons
class Book:
    def __init__(self, grade, subj, term, lang="ar"):
        self.grade, self.subj, self.term, self.lang = grade, subj, term, lang
        self.subject, self.subj_ar, ab = SUBJ[subj]
        self.prefix = f"g{grade}{ab}{term}"
        self.dir = f"grade{grade}-{subj}-t{term}"
        self.path = os.path.join(ROOT, "content", self.dir)
        os.makedirs(self.path, exist_ok=True)
        mf = os.path.join(self.path, "manifest.json")
        self.manifest = json.load(open(mf)) if os.path.exists(mf) else {}
        self.u, self.ut = 0, ""

    def unit(self, no, title):
        self.u, self.ut = no, title

    def lesson(self, no, slug, title, pages, summary, objectives, minutes=45):
        return Lesson(self, no, slug, title, pages, summary, objectives, minutes)


class Lesson:
    def __init__(self, book, no, slug, title, pages, summary, objectives, minutes):
        self.b, self.no, self.slug, self.title, self.pages, self.summary, self.objectives, self.minutes = book, no, slug, title, pages, summary, objectives, minutes
        self.unit, self.unit_title = book.u, book.ut
        self.key = f"{book.prefix}-u{book.u}l{no}"
        self.steps, self.n = [], 0
        self.rel = f"{book.dir}/{slug}.json"

    def _id(self, q, tag):
        if "id" not in q:
            self.n += 1
            q["id"] = f"{self.key}-{tag}{self.n}"
        return q

    def _say(self, title, text, image=None, emoji=None):
        s = dict(type="say", title=title, text=text)
        if image: s["image"] = image
        if emoji: s["emoji"] = emoji
        self.steps.append(s)

    def big(self, text, photo_name=None, emoji="❓"):
        """«السؤال الكبير»: the opening question over a real photo"""
        self._say("السؤال الكبير", text, image=photo(photo_name)[0] if photo_name else None, emoji=None if photo_name else emoji)

    def trial(self, text, qs):
        """«جرّب قبل أن تتعلّم»: the task card and its question(s), tried before the film (not reviewed)"""
        for i, q in enumerate(qs):
            self._say("جرّب قبل أن تتعلّم", text if i == 0 else "حاولْ مرّةً أخرى قبلَ أن تشاهدَ الشرح.")
            q = self._id(dict(q), "try"); q["review"] = False
            self.steps.append(dict(type="question", q=q))

    def film(self, title, shots):
        n = 0
        for i, s in enumerate(shots, 1):
            s["id"] = f"fm-{self.b.dir}-{self.slug}-{i:02d}".replace("grade", "g")
            if s.get("stop"):
                n += 1
                self._id(s["stop"], "film")
        audio_link(shots, "film")
        self.steps.append(dict(type="film", title=f"فيديو الدرس: {title}", shots=shots))

    def life(self, title, shots):
        _life._auto_cam(shots)
        for i, s in enumerate(shots, 1):
            s["id"] = f"lf-{self.b.dir}-{self.slug}-{i:02d}".replace("grade", "g")
            s.setdefault("dialect", "jo")
            for k in ("card", "prop"):
                if s.get(k): s[k] = _iso_all(s[k])
            if s.get("stop"): self._id(s["stop"], "life")
        audio_link(shots, "life")
        self.steps.append(dict(type="life", title=f"من حياتنا العملية: {title}", crew="c", shots=shots))

    LEVELS = {1: ("المستوى الأساسي", "أتحقّقُ من فهمي للفكرةِ الأساسيّة."), 2: ("المستوى المتقدّم", "أتدرّبُ وأحلُّ مسائلَ أعمق."),
              3: ("التحدّي", "مهاراتُ التفكيرِ العليا: أبرّرُ، وأكتشفُ الخطأ، وأحلُّ خطوةً خطوة.")}

    def level(self, k, items):
        """a mastery level: questions, each optionally headed by a task text (a plain string right before it); the
        level's first question is headed by the level's own line when no text is given"""
        head, intro = self.LEVELS[k]
        tag = {1: "a", 2: "b", 3: "c"}[k]
        pending, first = None, True
        for it in items:
            if isinstance(it, str): pending = it; continue
            text = pending or (intro if first else None)
            if text: self._say(head, text)
            self.steps.append(dict(type="question", q=self._id(dict(it), tag)))
            pending, first = None, False

    def add(self, step):
        """a raw step (e.g. the Quran reader {"type": "quran", …}) appended as it is"""
        self.steps.append(step)

    def quiz(self, qs, title="اختبارُ الدرس"):
        self.steps.append(dict(type="quiz", title=title, questions=[self._id(dict(q), "q") for q in qs], pass_=None))
        self.steps[-1].pop("pass_")

    def save(self):
        lesson = dict(v=1, lang=self.b.lang, quiet=True, band="teen", objectives=self.objectives, steps=self.steps)
        check(lesson, self.rel)
        path = os.path.join(ROOT, "content", self.rel)
        json.dump(lesson, open(path, "w"), ensure_ascii=False, indent=1)
        b = self.b
        js = json.dumps(lesson, ensure_ascii=False).replace("'", "''")
        t, sm, ut = (x.replace("'", "''") for x in (strip_tashkeel(self.title), self.summary, strip_tashkeel(self.unit_title)))
        open(path[:-5] + ".sql", "w").write(
            f"-- الصف {GRADE_AR[b.grade]} · {b.subj_ar} · الفصل {TERM_AR[b.term]} · الوحدة {self.unit} {strip_tashkeel(self.unit_title)} · {self.no}: {strip_tashkeel(self.title)}\n"
            f"delete from public.content_items where kind='lesson' and subject='{b.subject}' and grade_min={b.grade} and term={b.term} and unit_no={self.unit} and lesson_no={self.no};\n"
            f"insert into public.content_items (kind,title,subject,grade_min,grade_max,term,unit_no,unit_title,lesson_no,minutes,summary,published,lesson)\n"
            f"values ('lesson','{t}','{b.subject}',{b.grade},{b.grade},{b.term},{self.unit},'{ut}',{self.no},{self.minutes},'{sm}',true,'{js}'::jsonb);\n")
        b.manifest[self.slug] = dict(title=strip_tashkeel(self.title), unit_no=self.unit, unit_title=strip_tashkeel(self.unit_title), lesson_no=self.no,
                                     pages=self.pages, summary=self.summary, objectives=self.objectives)
        json.dump(b.manifest, open(os.path.join(b.path, "manifest.json"), "w"), ensure_ascii=False, indent=1)
        film = next((s for s in self.steps if s["type"] == "film"), None)
        secs = sum(max(3.2, 1.4 + len(sh["say"].split()) * 0.48) if "dur" not in sh else sh["dur"] for sh in film["shots"]) if film else 0
        nq = sum(1 for s in self.steps if s["type"] == "question") + sum(len(s["questions"]) for s in self.steps if s["type"] == "quiz")
        print(f"{self.rel}: film {len(film['shots']) if film else 0} shots ~{secs / 60:.1f} min, {nq} questions")


def strip_tashkeel(t): return re.sub(r"[ً-ْٰ]", "", t)


def audio_link(shots, kind):
    for s in shots:
        if os.path.exists(os.path.join(ROOT, "public/lessons", kind, s["id"] + ".mp3")): s["audio"] = f"/lessons/{kind}/{s['id']}.mp3"


def check(lesson, rel):
    ids = set()
    for s in lesson["steps"]:
        qs = [s["q"]] if s["type"] == "question" else s.get("questions", []) if s["type"] == "quiz" else [x["stop"] for x in s.get("shots", []) if x.get("stop")]
        for q in qs:
            assert q.get("id") and q.get("type") and q.get("prompt"), (rel, q)
            assert q["id"] not in ids, (rel, "duplicate id", q["id"])
            ids.add(q["id"])
            if q["type"] == "choice": assert 0 <= q["answer"] < len(q["options"]), (rel, q["id"])
            if q["type"] == "fill": assert "___" in q["sentence"] and 0 <= q["answer"] < len(q["options"]), (rel, q["id"])
            if q["type"] == "spoterr": assert 0 <= q["bad"] < len(q["lines"]) and 0 <= q["answer"] < len(q["fix"]), (rel, q["id"])
        if s["type"] == "film":
            for sh in s["shots"]:
                if sh.get("prop", {}).get("kind") == "photo": assert os.path.exists(os.path.join(ROOT, "public" + sh["prop"]["src"])), sh["prop"]["src"]
