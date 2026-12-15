"""The complete recording list of one grade (all subjects, both terms), read from the lessons themselves.

    python3 scripts/content/grade_audio.py 4

Every line a child hears gets one row: the lesson film («فيديو الدرس»), «من حياتنا العملية», and everything spoken
after them (cards, question prompts, the options read by their small speaker, film stops, labs, read-aloud models,
spelling words, number readings, the quiz). The same Fusha text is listed once for the whole grade.

Each clip has a short number (g4-00001 …) kept in scripts/content/audio/grade<N>.json: a number keeps its clip
forever and new lines get new numbers, so a recording named by its number always lands in the right place
(scripts/content/audio_attach.py). Writes /mnt/project-files/content/audio-master/grade-0N/ملف-الصوت-الكامل-الصف-….xlsx."""
import glob, hashlib, json, os, re, sys
import openpyxl
from openpyxl.styles import Alignment, Font, PatternFill, Border, Side
from openpyxl.utils import get_column_letter

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../.."))
PUB = ROOT + "/public/lessons/"
GRADE = int(sys.argv[1]) if len(sys.argv) > 1 else 4
MAP = f"{ROOT}/scripts/content/audio/grade{GRADE}.json"
GR = {1: "الأول", 2: "الثاني", 3: "الثالث", 4: "الرابع"}
OUT = f"/mnt/project-files/content/audio-master/grade-{GRADE:02d}/"
SUB = {"arabic": "اللغة العربية", "math": "الرياضيات", "science": "العلوم", "islamic": "التربية الإسلامية",
       "social": "الدراسات الاجتماعية", "english": "اللغة الإنجليزية"}
SHEET = {"arabic": "العربي", "math": "الرياضيات", "science": "العلوم", "islamic": "الإسلامية", "social": "الاجتماعيات",
         "english": "الإنجليزي"}
TERM = {1: "الأول", 2: "الثاني"}
QURAN = "/mnt/project-files/tools/qa-kit/quran.json"

# ---------------------------------------------------------------- voices
CREW_A = {"boy": ("سامي", "ولد عمره 9 سنين تقريباً، حيوي ومرح"),
          "girl": ("ليان", "بنت عمرها 8–9 سنين، ذكيّة وفرحانة"),
          "dad": ("أبو سامي", "رجل أردني دافئ، 35–45 سنة"),
          "mom": ("أم سامي", "امرأة أردنيّة دافئة وحنونة، 30–40 سنة"),
          "teacher": ("المعلّمة", "معلّمة صوتها واضح ولطيف وبتحبّ تشرح، 30 سنة تقريباً. كمان بتقرأ البطاقات اللي بالأردني"),
          "seller": ("البيّاع", "رجل أكبر سنّاً، 50–60 سنة، ودود وبشوش")}
CREW_B = {"boy": ("يزن", "ولد عمره 10 سنين تقريباً، فضولي وبيحب يسأل (غير صوت سامي)"),
          "girl": ("جنى", "بنت عمرها 8 سنين تقريباً، مرحة وسريعة البديهة (غير صوت ليان)"),
          "dad": ("أبو يزن", "رجل أردني، 40–50 سنة، صوت أعمق من أبو سامي، هادئ ومزوح"),
          "mom": ("أم يزن", "امرأة أردنيّة، 35–45 سنة، حنونة وواثقة (غير صوت أم سامي)"),
          "teacher": ("الأستاذ", "معلّم رجل، 30–40 سنة، صوت واضح ومشجّع"),
          "seller": ("أبو خليل (البيّاع)", "رجل كبير، 55–65 سنة، ودود وبشوش")}
NARR = ("الراوية", "امرأة، 30–40 سنة، فصحى سليمة ومشكولة، صوت دافئ وواضح. بتروي نصوص الكتاب وقصصه بالأفلام، وبتقرأ كل "
        "بطاقات التمارين وأسئلتها وخياراتها")
ENV = ("صوت الإنجليزي", "ناطق/ة بالإنجليزيّة بلكنة واضحة وطبيعيّة، أبطأ شوي من العادي لأنه للأطفال. بيقرأ أسئلة وخيارات "
       "وكلمات دروس الإنجليزي")

EMO = re.compile(r"[\U0001F000-\U0001FFFF☀-➿⬀-⯿️‍♪✓✗]")
AR, EN = re.compile(r"[؀-ۿ]"), re.compile(r"[A-Za-z]")
LETTER = re.compile(r"[^\W\d_]")
JO = re.compile(r"(?<![؀-ۿ])[وف]?(رح|إحنا|احنا|منيح|عشان|هسّا|يا هلا|بنسمع|بنتعلّم|بنقرأ|بنلتزم|بتقدر|بدنا|شو|يلّا|يلا|هاي|هاد|هدول|بدّي|بدي|بدّك|بدك|كتير|كمان|هلّق|هلأ|ليش|وين|إشي|مش|منحكي|"
                r"منتعلّم|خلّينا|خلينا|شوفوا|بتعرف|بنعرف|تعالوا|زيّ|هيك)(?![؀-ۿ])")
hsh = lambda t: hashlib.sha1(t.encode("utf-8")).hexdigest()[:14]
clean = lambda t: re.sub(r"\s{2,}", " ", EMO.sub("", t)).strip()

# the Fusha reading of a number, as src/lessons/voice/arnum.ts arWords says it
_U = ["", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة", "عشرة", "أحد عشر", "اثنا عشر",
      "ثلاثة عشر", "أربعة عشر", "خمسة عشر", "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر"]
_T = ["", "", "عشرون", "ثلاثون", "أربعون", "خمسون", "ستون", "سبعون", "ثمانون", "تسعون"]
_H = ["", "مئة", "مئتان", "ثلاثمئة", "أربعمئة", "خمسمئة", "ستمئة", "سبعمئة", "ثمانمئة", "تسعمئة"]
def _b1000(n):
    h, r, out = n // 100, n % 100, []
    if h: out.append(_H[h])
    if r: out.append(_U[r] if r < 20 else f"{_U[r % 10]} و{_T[r // 10]}" if r % 10 else _T[r // 10])
    return " و".join(out)
def _scale(k, one, two, few, acc, gen):
    if k == 1: return one
    if k == 2: return two
    r = k % 100
    if r in (1, 2): return f"{_b1000(k - r)} و{one if r == 1 else two}"
    return f"{_b1000(k)} {few if 3 <= r <= 10 else acc if r >= 11 else gen}"
def ar_words(n):
    if n == 0: return "صفر"
    m, th, r, out = n // 1000000, (n % 1000000) // 1000, n % 1000, []
    if m: out.append(_scale(m, "مليون", "مليونان", "ملايين", "مليونًا", "مليون"))
    if th: out.append(_scale(th, "ألف", "ألفان", "آلاف", "ألفًا", "ألف"))
    if r: out.append(_b1000(r))
    return " و".join(out)

# ---------------------------------------------------------------- Quran 4-grams: no ayah text is ever read by a voice
def _norm(s):
    s = re.sub(r"[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]", "", s)
    for a, b in (("ٱ", "ا"), ("أ", "ا"), ("إ", "ا"), ("آ", "ا"), ("ى", "ي"), ("ة", "ه"), ("ؤ", "و"), ("ئ", "ي")): s = s.replace(a, b)
    return re.sub(r"[^\u0621-\u064A ]", " ", s).split()
GRAMS = set()
if os.path.exists(QURAN):
    _q = json.load(open(QURAN))
    for c in (_q if isinstance(_q, list) else list(_q.values())):
        for v in c["verses"]:
            w = _norm(v["text"]); GRAMS.update(tuple(w[i:i + 4]) for i in range(len(w) - 3))
UTHMANI = re.compile(r"[\u0671\u06D6-\u06ED]")     # the Mushaf's own script: Quran words, never read by a voice
def ayah(text):
    w = _norm(text)
    return any(tuple(w[i:i + 4]) in GRAMS for i in range(len(w) - 3))

# ---------------------------------------------------------------- the numbers (stable across runs)
M = json.load(open(MAP)) if os.path.exists(MAP) else {"next": 1, "clips": {}}
BY_TO = {v["to"]: k for k, v in M["clips"].items()}
def number(to, text):
    if to not in BY_TO:
        k = f"g{GRADE}-{M['next']:05d}"; M["next"] += 1
        M["clips"][k] = dict(to=to, text=text); BY_TO[to] = k
    M["clips"][BY_TO[to]]["text"] = text
    return BY_TO[to]
def status(k):
    c = M["clips"][k]
    if not os.path.exists(PUB + c["to"]): return "مطلوب"
    if c.get("rec") is None: return "صوت آلي مؤقّت"
    return "مسجّل" if c["rec"] == c["text"] else "أعِد التسجيل (تغيّر النصّ)"

# ---------------------------------------------------------------- tone and notes
EXPLAIN_NOTE = "شرح خطوة بخطوة، بإيقاع الحركة اللي على الشاشة (في رسم بيتحرّك مع كلامك)"
def film_tone(sh, i, n, crew):
    say, who = sh["say"], sh.get("who")
    pk = (sh.get("prop") or {}).get("kind")
    pose = next((c.get("pose") for c in sh.get("cast", []) if c.get("who") == who), None)
    if sh.get("stop"): return "سؤال للطالب: واضح وأبطأ شوي، وسكتة قصيرة بآخره (الفيديو بيوقف بعده)"
    if who is None:
        if pk == "tale": return "راوية قصّة: دافئة وحيّة، بتتغيّر نبرتها مع الأحداث"
        if pk in ("page", "poem"): return "قراءة نصّ الكتاب بفصحى سليمة ومعبّرة، على مهل"
        if pk == "mushaf": return "تمهيد بخشوع وهدوء (من غير قراءة أي آية)"
        if pk == "hadith": return "بخشوع واحترام وهدوء"
        return "شرح بالفصحى، هادئ وواضح"
    if pk and pk not in ("card", "tale", "page", "mushaf", "hadith"): return EXPLAIN_NOTE
    if i == n - 1: return "ختام دافئ وفرحان"
    if pose == "cheer": return "فرح وحماس"
    if pose == "wave": return "ترحيب دافئ"
    if pose == "think" or say.rstrip().endswith("؟"): return "تساؤل حقيقي وتفكير"
    if pk == "card": return "بيقرأ أو بيشاور على اللي قدّامه (ورقة/شاشة/لافتة)"
    if "!" in say: return "حماس وتفاعل"
    if who in ("boy", "girl"): return "ولد/بنت عفوي وطبيعي، مش قراءة"
    return "حوار طبيعي كأنه مشهد حقيقي"

def notes(text, lang):
    n = []
    if "___" in text or "__" in text: n.append("مكان الفراغ ___ قول «فراغ» أو اسكت لحظة")
    if re.search(r"[×÷=+−]", text): n.append("× ضرب، ÷ قسمة، + زائد، − ناقص، = يساوي")
    if "ﷺ" in text: n.append("ﷺ تنقرا «صلّى اللهُ عليه وسلّم»")
    sym = [w for c, w in (("°", "° درجة"), ("%", "% بالمئة"), ("²", "² مربّع"), ("³", "³ مكعّب")) if c in text]
    if sym: n.append("، ".join(sym))
    if re.search(r"\d", text) and AR.search(text): n.append("الأرقام بالفصحى" if lang.startswith("فصحى") else "الأرقام بلفظها الطبيعي")
    if EN.search(text) and AR.search(text): n.append("الكلمات الإنجليزيّة بلفظ إنجليزي سليم")
    if re.search(r"[ً-ْ]", text) and lang.startswith("فصحى"): n.append("التزم بالتشكيل")
    return "؛ ".join(n)

def lang_of(text, fu=True):
    a, e = AR.search(text), EN.search(text)
    if e and not a: return "إنجليزي"
    base = "لهجة أردنيّة" if (not fu or JO.search(text)) else "فصحى"
    return base + (" + كلمات إنجليزيّة" if e else "")

PRACTICE_TONE = {
    "card": "بطاقة: دعوة دافئة وحماس خفيف", "game": "حماس ودعوة للّعب",
    "prompt": "تعليمات واضحة وهادئة، أبطأ شوي", "stop": "سؤال للطالب جوّا الفيديو، واضح وهادئ",
    "quiz": "سؤال اختبار، واضح وهادئ", "option": "الخيار وحده، بنبرة محايدة (من غير ما تلمّح إنه صح أو غلط)",
    "lab": "شرح النشاط: مشجّع وواضح", "ok": "مديح فرحان", "no": "تشجيع لطيف على المحاولة",
    "msg": "جملة قصيرة واضحة بتوصف اللي صار", "model": "نطق نموذجي واضح وبطيء شوي (الطالب بيقلّده)",
    "word": "الكلمة وحدها بوضوح", "number": "قراءة العدد بالفصحى ببطء ووضوح",
}
QTYPE = {"choice": "اختيار", "truefalse": "صح أو خطأ", "number": "أكتب العدد", "fill": "أكمل الفراغ", "order": "ترتيب",
         "match": "توصيل", "pop": "لعبة الفقاعات", "memory": "لعبة الذاكرة", "bins": "لعبة الفرز", "sayit": "أنطق",
         "spell": "أبني الكلمة", "trace": "أكتب بإصبعي", "saynum": "أقرأ العدد", "recite": "تلاوة"}

# ---------------------------------------------------------------- walk the lessons
rows = {s: [] for s in SUB}           # per subject sheet
USES = {}                              # target -> how many places say it (a line is listed once, where it first appears)
quran = {}
skipped_ayah = 0
for subj in SUB:
    for term in (1, 2):
        d = f"{ROOT}/content/grade{GRADE}-{subj}-t{term}/"
        if not os.path.exists(d + "manifest.json"): continue
        man = json.load(open(d + "manifest.json"))
        for f in sorted(man, key=lambda f: (man[f]["unit_no"], man[f]["lesson_no"])):
            e = man[f]
            les = json.load(open(d + f + ".json"))
            if not les.get("practiced") and not any(s["type"] == "film" for s in les["steps"]): continue
            base = dict(term=TERM[term], unit=f"{e['unit_no']}: {e['unit_title']}", lesson=f"{e['lesson_no']}. {e['title']}")
            eng = les.get("lang") == "en" or subj == "english"

            def add(part, where, who, lang, text, tone, to, note=""):
                USES[to] = USES.get(to, 0) + 1
                if USES[to] > 1: return
                k = number(to, text)
                rows[subj].append(dict(base, k=k, part=part, where=where, who=who, lang=lang, text=clean(text), tone=tone,
                                       notes="؛ ".join(x for x in (note, notes(text, lang)) if x), st=status(k), to=to))

            def voice(part, where, text, kind, key=None, en=False):
                """a Fusha (or English) line read by the narrator's voice: public/lessons/voice/<hash>.mp3"""
                global skipped_ayah
                if not text or not (LETTER.search(text) or re.search(r"\d", text)): return
                if ayah(text) or UTHMANI.search(text): skipped_ayah += 1; return
                to = f"voice/{hsh(key or text)}.mp3"
                lg = "إنجليزي" if en and not AR.search(text) else lang_of(text)
                who = ENV[0] if lg == "إنجليزي" else CREW_A["teacher"][0] if lg.startswith("لهجة") else NARR[0]
                add(part, where, who, lg, text, PRACTICE_TONE[kind], to)

            def question(q, part, where, kind="prompt"):
                lab = QTYPE.get(q["type"], q["type"])
                voice(part, f"{where} ({lab})", q.get("say") or q["prompt"], kind, en=eng)
                if q["type"] == "choice" and not q.get("quran"):
                    for o in q["options"]:
                        if o.get("text") and LETTER.search(o["text"]): voice(part, f"{where}: خيار", o["text"], "option", en=eng)
                if q["type"] == "fill" and not q.get("quran"):
                    for o in q["options"]:
                        if LETTER.search(o): voice(part, f"{where}: خيار", o, "option", en=eng)
                if q["type"] == "sayit":
                    for it in q["items"]: voice(part, f"{where}: نموذج النطق", it.get("say") or it["t"], "model", en=q.get("lang") == "en")
                if q["type"] == "spell":
                    for w in q["words"]: voice(part, f"{where}: الكلمة", w.get("say") or w["w"], "word", en=q.get("lang") == "en")
                if q["type"] == "saynum":
                    voice(part, f"قراءة العدد {q['n']} (زرّ «كيف يُقرأ؟»)", ar_words(q["n"]), "number", key=f"saynum:{q['n']}")
                for a in q.get("ayahs", []) if q["type"] == "recite" else []:
                    quran.setdefault((a["s"], a["a"]), a["text"])

            for st in les["steps"]:
                if st["type"] in ("film", "life"):
                    film = st["type"] == "film"
                    crew = CREW_B if (st.get("crew") == "b" or not film) else CREW_A
                    part = "فيديو الدرس" if film else "من حياتنا العملية"
                    said = [sh for sh in st["shots"] if sh.get("say")]
                    for i, sh in enumerate(said):
                        who = sh.get("who")
                        name = crew[who][0] if who in crew else NARR[0]
                        fu = sh.get("dialect") == "fu"
                        lg = (("فصحى" if fu else "لهجة أردنيّة") + (" + كلمات إنجليزيّة" if EN.search(sh["say"]) else "")) if AR.search(sh["say"]) else "إنجليزي"
                        to = f"{'film' if film else 'life'}/{sh.get('id')}.mp3"
                        add(part, f"لقطة {i + 1} من {len(said)}", name, lg, sh["say"], film_tone(sh, i, len(said), crew), to)
                    for sh in st["shots"]:
                        if sh.get("stop"): question(sh["stop"], "البطاقات والتمارين", f"وقفة بـ«{part}»", "stop")
                elif st["type"] == "say":
                    t = st.get("say") or st["text"]
                    kind = "game" if "ألعب" in st.get("title", "") else "card"
                    voice("البطاقات والتمارين", f"بطاقة: {clean(st.get('title', ''))}", t, kind, en=False)
                elif st["type"] == "question": question(st["q"], "البطاقات والتمارين", "سؤال")
                elif st["type"] == "quiz":
                    for x in st["questions"]: question(x, "البطاقات والتمارين", "اختبار الدرس", "quiz")
                elif st["type"] == "lab":
                    if st.get("say"): voice("البطاقات والتمارين", f"نشاط: {clean(st.get('title', ''))}", st["say"], "lab", en=eng)
                    for key, m in (st.get("msgs") or {}).items():
                        if m: voice("البطاقات والتمارين", f"نشاط: رسالة «{key}»", m, "ok" if key == "ok" else "no" if key == "no" else "msg", en=eng)
                elif st["type"] == "quran":
                    for a in st["ayahs"]: quran.setdefault((a["s"], a["a"]), a["text"])

# ---------------------------------------------------------------- shared clips (same file names in every grade)
SHARED = [("true-ar", "_shared/true-ar.mp3", NARR[0], "فصحى", "صح", "الكلمة وحدها، محايدة", "زرّ السمّاعة الصغير على خيار «صح»"),
          ("false-ar", "_shared/false-ar.mp3", NARR[0], "فصحى", "خطأ", "الكلمة وحدها، محايدة", "زرّ السمّاعة الصغير على خيار «خطأ»"),
          ("true-en", "_shared/true-en.mp3", ENV[0], "إنجليزي", "True", "the word alone, neutral", "دروس الإنجليزي: خيار True"),
          ("false-en", "_shared/false-en.mp3", ENV[0], "إنجليزي", "False", "the word alone, neutral", "دروس الإنجليزي: خيار False")]
for i, t in enumerate(["Well done!", "Great job!", "Excellent!", "Brilliant!"], 1):
    SHARED.append((f"en-praise-{i}", f"_shared/en-praise-{i}.mp3", ENV[0], "إنجليزي", t, "مديح فرحان وصادق", "بعد الجواب الصحيح بدروس الإنجليزي"))
for i, t in enumerate(["Try again", "Almost! Have another go"], 1):
    SHARED.append((f"en-retry-{i}", f"_shared/en-retry-{i}.mp3", ENV[0], "إنجليزي", t, "تشجيع لطيف", "بعد الجواب الغلط بدروس الإنجليزي"))
for i in range(1, 7):
    SHARED.append((f"praise-{i}", f"_shared/praise-{i}.mp3", "—", "لهجة أردنيّة", "(مديح عربي، مسجّل من قبل)", "", "بعد الجواب الصحيح بالدروس العربيّة"))
for i in range(1, 5):
    SHARED.append((f"retry-{i}", f"_shared/retry-{i}.mp3", "—", "لهجة أردنيّة", "(حاول مرّة ثانية، مسجّل من قبل)", "", "بعد الجواب الغلط بالدروس العربيّة"))
M["shared"] = {k: to for k, to, *_ in SHARED}

# ---------------------------------------------------------------- workbook
wb = openpyxl.Workbook()
RTL = lambda ws: setattr(ws.sheet_view, "rightToLeft", True)
H = Font(bold=True, color="FFFFFF", size=12); HF = PatternFill("solid", fgColor="1F7A4D")
FILL = {"مسجّل": PatternFill("solid", fgColor="E3F4E8"), "مطلوب": PatternFill("solid", fgColor="FFF4E0"),
        "صوت آلي مؤقّت": PatternFill("solid", fgColor="E8F0FF"), "أعِد التسجيل (تغيّر النصّ)": PatternFill("solid", fgColor="FDE2E2")}
PART = {"فيديو الدرس": PatternFill("solid", fgColor="F3EEFF"), "من حياتنا العملية": PatternFill("solid", fgColor="EAF6FF")}
thin = Border(bottom=Side(style="thin", color="DDDDDD"))
WR = Alignment(wrap_text=True, vertical="top")

def table(ws, cols, data, widths, fills=None):
    ws.append(cols)
    for c in ws[1]: c.font, c.fill, c.alignment = H, HF, Alignment(horizontal="center", vertical="center", wrap_text=True)
    ws.row_dimensions[1].height = 30
    for r in data: ws.append(r)
    for i, w in enumerate(widths, 1): ws.column_dimensions[get_column_letter(i)].width = w
    for i, row in enumerate(ws.iter_rows(min_row=2, max_col=len(cols))):
        for c in row: c.alignment = WR; c.border = thin
        if fills:
            for j, f in fills(i):
                if f: row[j].fill = f
    ws.freeze_panes = "B2"; ws.auto_filter.ref = ws.dimensions; RTL(ws)

secs = lambda t: len(t.split()) / 2.2 + 0.6           # about how long a line takes to say
mins = lambda L: round(sum(secs(r["text"]) for r in L) / 60)
all_rows = [r for s in SUB for r in rows[s]]
for r in all_rows: r["uses"] = USES.get(r["to"], 1)
lessons = {(s, r["term"], r["unit"], r["lesson"]) for s in SUB for r in rows[s]}
cnt = lambda L, st: sum(1 for r in L if r["st"] == st)

ws = wb.active; ws.title = "اقرأني أوّلاً"; RTL(ws); ws.column_dimensions["A"].width = 130
guide = [
    (f"ملف الصوت الكامل للصف {GR[GRADE]}، الفصلين، كل المواد", "t"),
    (f"فيه كل جملة بتنسمع بدروس الصف {GR[GRADE]} الجديدة: {len(lessons)} درس، {len(all_rows):,} مقطع (حوالي {mins(all_rows) // 60} ساعة و{mins(all_rows) % 60} دقيقة كلام).", ""),
    ("كل درس فيه ٣ أجزاء: «فيديو الدرس» (الشرح كقصّة)، «من حياتنا العملية» (فيلم قصير)، و«البطاقات والتمارين» (الترحيب والأسئلة والخيارات والأنشطة والاختبار).", ""),
    ("", ""),
    ("كيف تسجّل", "h"),
    ("١. كل مقطع بملف لحاله، واسم الملف هو «رقم الملف» بالضبط، مثل g4-00001.mp3 (أي صيغة: mp3 أو m4a أو wav).", ""),
    ("٢. نفس الشخص لنفس الشخصيّة بكل الدروس. شوف ورقة «الشخصيّات والأصوات»، وفلتر عمود «الشخصيّة» عشان كل صوت يسجّل جمله مرّة وحدة.", ""),
    ("٣. مكان هادي، نفس المايك ونفس البُعد عنه، نصّ ثانية سكوت قبل وبعد، بدون موسيقى أو مؤثّرات.", ""),
    ("٤. اقرأ النصّ متل ما هو. عمود «النبرة والإحساس» بيقول كيف، وعمود «ملاحظات» فيه تنبيهات اللفظ (الأرقام، الفراغات، الكلمات الإنجليزيّة).", ""),
    ("٥. الأفلام حوار طبيعي مش قراءة: الشخصيّات بتحكي أردني، والراوية بتقرأ بالفصحى لمّا العمود بيقول «فصحى».", ""),
    ("٦. ممنوع تسجيل أي آية قرآنيّة ضمن هالجمل. الآيات بصوت القارئ (ورقة «القرآن الكريم» اختياريّة).", ""),
    ("", ""),
    ("كيف تبعت التسجيلات", "h"),
    ("ارفع الملفّات بالثريد (لو كثيرة، اضغطها zip). أنا بحطّ كل ملف بمكانه تلقائياً حسب رقمه، وبوحّد مستوى الصوت وبقصّ السكوت الزايد.", ""),
    ("مش لازم تخلّص الكل مرّة وحدة: ابعت على دفعات (مثلاً مادّة مادّة). اللي ما انسجّل بيضلّ يشتغل بالصوت الآلي لحدّ ما يوصل تسجيله.", ""),
    ("", ""),
    ("الأولويّة المقترحة", "h"),
    ("١) «فيديو الدرس» لأنه الشرح الأساسي ← ٢) «البطاقات والتمارين» ← ٣) «من حياتنا العملية».", ""),
    ("", ""),
    ("عمود الحالة", "h"),
    ("مطلوب: ما إله أي صوت لسّا (بيقرأه صوت الجهاز).  صوت آلي مؤقّت: في صوت آلي مؤقّت، وتسجيلك بيحلّ محلّه.  مسجّل: وصل تسجيله.  أعِد التسجيل: النصّ تغيّر بعد ما انسجّل.", ""),
    ("", ""),
    (f"ملاحظة: الجملة المكرّرة (متل «أحسنت! مكانُها صحيح.») مكتوبة مرّة وحدة بأوّل مكان بتظهر فيه، وعمود «تتكرّر» بيقول بكم مكان بتنسمع. {skipped_ayah} جملة فيها نصّ آيات ما انحطّت بالقائمة.", ""),
]
for i, (t, k) in enumerate(guide, 1):
    c = ws.cell(i, 1, t); c.alignment = Alignment(wrap_text=True, vertical="top", horizontal="right")
    if k == "t": c.font = Font(bold=True, size=16, color="1F7A4D")
    elif k == "h": c.font = Font(bold=True, size=13, color="1F7A4D")
    else: c.font = Font(size=12)

# characters
ws = wb.create_sheet("الشخصيّات والأصوات")
chars = [(CREW_A, "فيديو الدرس"), (CREW_B, "من حياتنا العملية")]
data = []
for crew, where in chars:
    for w, (name, desc) in crew.items():
        L = [r for r in all_rows if r["who"] == name]
        data.append([name, where, desc, len(L), mins(L)])
for name, desc, where in ((NARR[0], NARR[1], "الأفلام (نصوص بالفصحى) + البطاقات والتمارين بالفصحى"), (ENV[0], ENV[1], "دروس الإنجليزي")):
    L = [r for r in all_rows if r["who"] == name]
    data.append([name, where, desc, len(L), mins(L)])
table(ws, ["الشخصيّة", "وين بتظهر", "وصف الصوت", "عدد المقاطع", "دقائق تقريباً"], data, [20, 30, 80, 14, 14])

# summary
ws = wb.create_sheet("الملخّص")
data = []
for s in SUB:
    for t in (1, 2):
        L = [r for r in rows[s] if r["term"] == TERM[t]]
        if not L: continue
        nl = len({(r["unit"], r["lesson"]) for r in L})
        data.append([SUB[s], TERM[t], nl, sum(r["part"] == "فيديو الدرس" for r in L), sum(r["part"] == "من حياتنا العملية" for r in L),
                     sum(r["part"] == "البطاقات والتمارين" for r in L), len(L), cnt(L, "مسجّل"), cnt(L, "صوت آلي مؤقّت"), cnt(L, "مطلوب") + cnt(L, "أعِد التسجيل (تغيّر النصّ)"), mins(L)])
data.append(["المجموع", "", len(lessons), sum(r[3] for r in data), sum(r[4] for r in data), sum(r[5] for r in data), sum(r[6] for r in data),
             sum(r[7] for r in data), sum(r[8] for r in data), sum(r[9] for r in data), sum(r[10] for r in data)])
table(ws, ["المادّة", "الفصل", "الدروس", "فيديو الدرس", "من حياتنا العملية", "البطاقات والتمارين", "كل المقاطع", "مسجّل", "صوت آلي مؤقّت", "مطلوب", "دقائق تقريباً"],
      data, [22, 10, 10, 14, 18, 12, 14, 10, 16, 10, 14])
for c in ws[ws.max_row]: c.font = Font(bold=True)

# one sheet per subject (both terms)
COLS = ["رقم الملف", "الفصل", "الوحدة", "الدرس", "الجزء", "الموضع", "الشخصيّة", "اللغة", "النصّ", "النبرة والإحساس", "ملاحظات اللفظ", "تتكرّر", "الحالة"]
W = [12, 8, 22, 28, 16, 22, 14, 18, 70, 34, 34, 8, 14]
for s in SUB:
    if not rows[s]: continue
    ws = wb.create_sheet(SHEET[s])
    data = [[r["k"], r["term"], r["unit"], r["lesson"], r["part"], r["where"], r["who"], r["lang"], r["text"], r["tone"], r["notes"],
             r["uses"] if r["uses"] > 1 else "", r["st"]] for r in rows[s]]
    table(ws, COLS, data, W, fills=lambda i, L=rows[s]: [(12, FILL.get(L[i]["st"])), (4, PART.get(L[i]["part"]))])

# shared
ws = wb.create_sheet("مشترك لكل الدروس")
data = [[k, who, lg, text, tone, where, "مسجّل" if os.path.exists(PUB + to) else "مطلوب"] for k, to, who, lg, text, tone, where in SHARED]
table(ws, ["رقم الملف", "الشخصيّة", "اللغة", "النصّ", "النبرة", "وين بتنسمع", "الحالة"], data, [14, 14, 14, 36, 26, 40, 12],
      fills=lambda i: [(6, FILL.get(data[i][6]))])

# Quran
ws = wb.create_sheet("القرآن الكريم (اختياري)")
data = [[f"{s:03d}{a:03d}", s, a, quran[(s, a)], "مسجّل" if os.path.exists(f"{PUB}quran/{s:03d}{a:03d}.mp3") else "اختياري: بيشتغل بصوت الشيخ الحصري تلقائياً"]
        for s, a in sorted(quran)]
table(ws, ["رقم الملف", "السورة", "الآية", "النصّ", "الحالة"], data, [12, 8, 8, 80, 40])

os.makedirs(OUT, exist_ok=True)
path = OUT + f"ملف-الصوت-الكامل-الصف-{GR[GRADE]}.xlsx"
wb.save(path)
os.makedirs(os.path.dirname(MAP), exist_ok=True)
json.dump(M, open(MAP, "w"), ensure_ascii=False, indent=0)
print(path)
print("rows", len(all_rows), "lessons", len(lessons), "minutes", mins(all_rows), "ayah-skipped", skipped_ayah, "quran", len(quran))
for s in SUB: print(" ", s, len(rows[s]), {p: sum(r["part"] == p for r in rows[s]) for p in ("فيديو الدرس", "من حياتنا العملية", "البطاقات والتمارين")})
