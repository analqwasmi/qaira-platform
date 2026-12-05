"""Builds the recording script for every narration clip of Grade 1 Arabic, term 1 (all 49 lessons).

    python3 scripts/content/g1ar-t1/audio_script.py

Writes
  content/grade1-arabic-t1/audio-script.json   id -> {text, reg}   (used later to attach the recordings)
  /mnt/project-files/content/grade1-arabic-t1/audio/سكربت-التسجيل-الفصل-الأول.xlsx  (when that folder exists)

It walks the lessons exactly like scripts/lesson-audio.mjs (say cards, video shots, question prompts, the words on
answer tiles, fill/order/match pieces), so every clip the player can play is listed once. Identical text in the same
register is recorded once and reused. Files come back named by id: a0001.mp3 ...
"""
import json, os, re
from collections import OrderedDict
from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill, Border, Side
from openpyxl.utils import get_column_letter

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../.."))
D = os.path.join(ROOT, "content/grade1-arabic-t1/")
OUT = "/mnt/project-files/content/grade1-arabic-t1/audio/"

LETTER = {"ا": "ألِف", "ى": "ألِفٌ مقصورة", "و": "واو", "ي": "ياء", "ب": "باء", "م": "ميم", "ل": "لام", "د": "دال", "ن": "نون", "ر": "راء", "س": "سين",
          "ف": "فاء", "ص": "صاد", "ق": "قاف", "ح": "حاء", "ز": "زاي", "ت": "تاء", "ة": "تاءٌ مربوطة", "ش": "شين", "ط": "طاء", "ج": "جيم", "ض": "ضاد", "ع": "عين", "ك": "كاف"}
HARAKA = re.compile(r"[ً-ْٰ]")
PRAISE_EMOJI = {"👏", "🎉", "🌟", "⭐", "🏆", "💪", "🥳", "🎊"}

def spoken(t):
    """Same rule as lesson-audio.mjs: a bare letter (or letters) is read by its name; ___ is a short pause."""
    parts = t.strip().split()
    if parts and all(p in LETTER for p in parts):
        return "، ".join(LETTER[p] for p in parts), True
    t = t.replace("___", "…").replace("__", "…")
    # syllable sums are read as a list of sounds: «ركّب: حَا + فِـ + لَـ + ةٌ =» -> «ركّب: حَا، فِ، لَ، ةٌ»
    if "+" in t:
        t = re.sub(r"\s*=\s*$", "", t).replace("ـ", "")
        t = re.sub(r"\s*\+\s*", "، ", t)
    return re.sub(r"\s{2,}", " ", t).strip(), False

def lesson_kind(title):
    if title.startswith("أستمع"): return "story"
    if title.startswith("أتحدّث"): return "speak"
    if title.startswith("أنشد"): return "nasheed"
    if "هيا نلعب" in title or "بطاقة خروج" in title: return "review"
    return "letter"

def is_syllable(t):
    """A short sound unit like «بَ», «بُو», «لِـ» (1–3 letters with harakat, no spaces)."""
    base = HARAKA.sub("", t).replace("ـ", "")
    return " " not in t.strip() and (1 <= len(base) <= 2 or "ـ" in t) and HARAKA.search(t) is not None

def tone_for(where, text, reg, kind, emoji=None, is_letter_name=False, qtype=None):
    """(voice, tone and feeling, pronunciation note)"""
    voice = "الراوية (صوت دافئ لمعلّمة)"
    note = ""
    if is_letter_name:
        return voice, "هادئ وواضح", "اقرأ اسم الحرف (مثلاً «باء») وليس صوته."
    if where in ("خيار", "قطعة"):
        if is_syllable(text):
            return voice, "نطق واضح ومتأنٍّ، بدون تنغيم", "صوت المقطع كما هو مشكول (مثلاً «بَ» = «بَه» قصيرة)، وليس اسم الحرف."
        return voice, "نطق واضح ومتأنٍّ لكلمة أو جملة قصيرة، بدون تنغيم سؤال", "اقرأ بالشكل المكتوب تماماً، مع التنوين والحركات."
    if where == "سؤال":
        notes = []
        if not re.search(r"[\u064B-\u0652]", text[:12]): notes.append("النص غير مشكول بالكامل: اقرأه بفصحى سليمة.")
        if "…" in text: notes.append("عند «…» توقّف نصف ثانية مكان الفراغ.")
        if "،" in text and re.search(r"ركّب|ركب", text): notes.append("وقفة قصيرة بين كل مقطع والثاني، وكل مقطع بصوته.")
        if ":" in text and not re.search(r"ركّب|ركب", text): notes.append("وقفة قصيرة بعد النقطتين (:).")
        if qtype == "truefalse":
            return voice, "جملة خبريّة واضحة وهادئة (الطفل بيقرّر: صح ولّا خطأ)، بدون تنغيم سؤال", " ".join(notes)
        if qtype == "trace":
            return voice, "طلب لطيف ومشجّع", " ".join(notes)
        return voice, "سؤال لطيف وهادئ لطفل، ببطء قليلاً", " ".join(notes)
    if reg == "jo":
        if (emoji in PRAISE_EMOJI) or re.search(r"برافو|شاطر|بطل|أحسنت|يعطيك", text):
            return voice, "فرح وحماس وتشجيع، ابتسامة بالصوت", f"لهجة أردنية طبيعية، كأنك بتحكي مع طفل عمره {AGE} سنين."
        if "؟" in text:
            return voice, "ودود وفضولي، سؤال مفتوح للطفل", "لهجة أردنية طبيعية."
        return voice, "دافئ ومرحّب ومتحمّس", f"لهجة أردنية طبيعية، كأنك بتحكي مع طفل عمره {AGE} سنين."
    # Fusha
    if kind == "nasheed" and where in ("فيديو", "بطاقة"):
        if text.count(" . ") >= 2:
            return "منشد/ة", "إنشاد إيقاعي مرح للنشيد كاملاً", "النشيد كاملاً بلحن واحد متّصل. السطور هي نفسها تسجيلات السطور المفردة."
        return "منشد/ة", "إنشاد إيقاعي مرح وواضح، سطر واحد", "بنفس اللحن في كل السطور، حتى يردّد الطفل وراك."
    feel = []
    if re.search(r"حَزِين|حزين|يَبْكِي|بَكَى", text): feel.append("حزن خفيف")
    if re.search(r"فَرِح|فرح|ضَحِك|ضحك|سَعِيد", text): feel.append("فرح")
    if "!" in text: feel.append("تعجّب وحماس")
    if "؟" in text: feel.append("استفهام")
    character = re.search(r"(قَالَ|قَالَتْ|قَالَتِ|قالَ|قالت|وَقَالَ|فَقَالَ|فَقَالَتْ)[^:]*:", text)
    if kind == "story" and where in ("فيديو", "بطاقة") and len(text) > 25:
        base = "راوٍ لقصّة أطفال: دافئ ومشوّق، مع وقفات قصيرة بين الجمل"
        if character: note = "الكلام بعد النقطتين (:) بصوت الشخصيّة: غيّر نبرتك قليلاً (طفلة/طفل/أب/أم حسب القصّة)."
        return voice, base + (" — " + "، ".join(feel) if feel else ""), note
    if is_syllable(text) or len(HARAKA.sub("", text).split()) == 1:
        return voice, "نطق واضح ومتأنٍّ", "اقرأ بالشكل المكتوب تماماً." + (" المقطع بصوته وليس اسم الحرف." if is_syllable(text) else "")
    if re.search(r"ردِّد|ردّد|رَدِّدْ", text): note = "وقفة بعد «ردّد بعدي:» ثم الكلمة ببطء ووضوح، حتى يردّد الطفل."
    elif ":" in text: note = "وقفة قصيرة بعد النقطتين (:)."
    return voice, "معلّمة لطيفة وواضحة، تشرح لطفل" + (" — " + "، ".join(feel) if feel else ""), note

TITLE = "سكربت تسجيل الصوت — العربيّة لغتي، الصفّ الأوّل، الفصل الأوّل (٤٩ درساً)"
PREFIX, FNAME, SHARED = "a", "سكربت-التسجيل-الفصل-الأول.xlsx", True   # term 2 overrides these (g1ar-t2/audio_script.py)
EXTRA_INTRO = []
AGE = "٦"   # the listener's age in the recording notes (later grades override it)
EXTRA_SHEETS = []   # callables (wb, table) adding more sheets (Islamic studies: the Quran recitations)

def main():
    m = json.load(open(D + "manifest.json"))
    files = sorted(m, key=lambda f: (m[f]["unit_no"], m[f]["lesson_no"]))
    clips = OrderedDict()   # (reg, spoken) -> row
    for f in files:
        meta = m[f]; kind = lesson_kind(meta["title"])
        lesson = json.load(open(D + f + ".json"))
        label = f"الوحدة {meta['unit_no']} · الدرس {meta['lesson_no']}: {meta['title']}"
        def add(text, reg, where, ctx, emoji=None, qtype=None):
            if not text or not re.search(r"\w", text): return
            sp, is_name = spoken(text)
            key = (reg, sp)
            if key in clips:
                clips[key]["uses"] += 1
                if label not in clips[key]["lessons"]: clips[key]["lessons"].append(label)
                return
            voice, tone, note = tone_for(where, sp if where == "سؤال" else text, reg, kind, emoji, is_name, qtype)
            clips[key] = dict(text=sp, shown=text, reg=reg, where=f"{where}: {ctx}" if ctx else where, voice=voice, tone=tone,
                              note=note, unit=meta["unit_no"], lesson=meta["lesson_no"], title=meta["title"], lessons=[label], uses=1)
        for si, s in enumerate(lesson["steps"]):
            reg = "jo" if s.get("dialect") == "jo" else "fusha"
            if s["type"] == "say": add(s.get("say") or s["text"], reg, "بطاقة", s.get("title", ""), s.get("emoji"))
            if s["type"] == "lab":   # science virtual lab: its intro and every line it says
                add(s["say"], "fusha", "مختبر", s["title"])
                for k, t in s["msgs"].items(): add(t, "fusha", "مختبر", f"{s['title']} · {k}")
            if s["type"] == "anim":
                for n, sc in enumerate(s["scenes"]):
                    if sc.get("say"): add(sc["say"], "jo" if sc.get("dialect") == "jo" else "fusha", "فيديو", f"مشهد {n + 1}" + (f" «{sc.get('text') or sc.get('letter')}»" if (sc.get('text') or sc.get('letter')) else ""), sc.get("emoji"))
            qs = [s["q"]] if s["type"] == "question" else s.get("questions", []) if s["type"] == "quiz" else \
                 [x["stop"] for x in s.get("scenes", []) if "stop" in x] if s["type"] == "anim" else []
            for q in qs:
                qreg = "jo" if q.get("dialect") == "jo" else reg
                add(q.get("say") or q["prompt"], qreg, "سؤال", "", qtype=q["type"])
                if q.get("quran"): continue   # Quran-text tiles are never voiced (Islamic studies)
                if q["type"] == "choice":
                    for o in q["options"]:
                        if o.get("text"): add(o["text"], "fusha", "خيار", f"جواب لسؤال «{q['prompt'][:40]}»")
                if q["type"] in ("fill", "order"):
                    for t in q.get("options") or q.get("items"): add(t, "fusha", "قطعة", f"«{q['prompt'][:40]}»")
                if q["type"] == "match":
                    for pr in q["pairs"]:
                        for t in pr:
                            if re.search(r"\w", t): add(t, "fusha", "قطعة", f"«{q['prompt'][:40]}»")
    # shared feedback clips (scripts/praise-audio.mjs)
    shared = [("praise", "برافو عليك!"), ("praise", "يا سلام، شاطر!"), ("praise", "صح، يعطيك العافية!"), ("praise", "ممتاز، كمّل هيك!"),
              ("praise", "والله إنك بطل!"), ("praise", "أحسنت، جواب صح!"),
              ("retry", "قرّبت! جرّب كمان مرة."), ("retry", "ولا يهمك، حاول مرة ثانية."), ("retry", "مش هاي، فكّر شوي وجرّب."), ("retry", "يلّا، جرّب مرة كمان!")]
    rows = list(clips.values())
    for i, r in enumerate(rows, 1): r["id"] = f"{PREFIX}{i:04d}"
    shared_rows = []
    if not SHARED: shared = []
    counts = {"praise": 0, "retry": 0}
    for k, t in shared:
        counts[k] += 1
        shared_rows.append(dict(id=f"{k}-{counts[k]}", text=t, reg="jo", voice="الراوية (صوت دافئ لمعلّمة)",
                                tone="فرح وحماس وتشجيع، ابتسامة بالصوت" if k == "praise" else "مطمئن ولطيف، بدون أي إحباط، يشجّع على المحاولة",
                                note="لهجة أردنية طبيعية. هذه بتنقال بعد كل جواب صح أو غلط بكل الدروس."))

    json.dump({r["id"]: {"text": r["text"], "reg": r["reg"]} for r in rows} | {r["id"]: {"text": r["text"], "reg": "jo", "shared": True} for r in shared_rows},
              open(D + "audio-script.json", "w"), ensure_ascii=False, indent=1)

    # ---------- workbook
    wb = Workbook()
    thin = Side(style="thin", color="D9D9D9")
    head_fill = PatternFill("solid", fgColor="1D2B5C"); head_font = Font(bold=True, color="FFFFFF", size=12)
    jo_fill = PatternFill("solid", fgColor="FFF1D6"); nas_fill = PatternFill("solid", fgColor="EDE7FF"); story_fill = PatternFill("solid", fgColor="E3F4FB")
    wrap = Alignment(wrap_text=True, vertical="top", horizontal="right", readingOrder=2)

    ws = wb.active; ws.title = "اقرأني أوّلاً"; ws.sheet_view.rightToLeft = True
    jo_n = sum(1 for r in rows if r["reg"] == "jo"); fu_n = len(rows) - jo_n
    intro = [
        (TITLE, True),
        ("", False),
        (f"عدد التسجيلات المطلوبة: {len(rows) + len(shared_rows)} ملفاً", True),
        (f"• {fu_n} بالفصحى، و{jo_n} باللهجة الأردنيّة (ترحيب وتشجيع وأسئلة مفتوحة)" + (f"، و{len(shared_rows)} عبارات مديح وتشجيع عامّة تتكرّر بكل الدروس." if shared_rows else ". عبارات المديح العامّة (برافو، جرّب كمان مرة…) سجّلتها مع الفصل الأوّل، فما في داعي تعيدها."), False),
        ("• كل جملة مكتوبة مرّة واحدة حتى لو تكرّرت بأكثر من درس؛ نفس الملف بينستخدم بكل مكان.", False),
        ("", False),
        ("طريقة التسجيل", True),
        ("١. ملف واحد لكل سطر. اسم الملف = «رقم الملف» بالضبط، مثلاً a0001.mp3 (أو .wav). هيك بربط كل ملف بمكانه تلقائياً.", False),
        ("٢. الصيغة: MP3 بجودة 128kbps أو أعلى، أو WAV. صوت واحد (mono) يكفي.", False),
        ("٣. نصف ثانية صمت تقريباً بأوّل الملف وآخره، بدون أي صوت ثاني أو موسيقى.", False),
        (f"٤. الفصحى: اقرأ النص كما هو مشكول تماماً، بالحركات والتنوين والشدّة. السرعة أبطأ قليلاً من الكلام العادي لأن المستمع طفل عمره {AGE} سنين.", False),
        ("٥. اللهجة الأردنيّة: طبيعية وعفويّة وودودة، كأنك بتحكي مع طفل. مش لازم تلتزم بالحرف إذا في كلمة أحلى بنفس المعنى.", False),
        ("٦. الأحرف المفردة: إذا مكتوب اسم الحرف (مثل «باء») اقرأ الاسم. المقاطع المشكولة (مثل «بَ»، «بُو») اقرأها بصوتها.", False),
        ("٧. الأسئلة أحياناً مكتوبة بدون تشكيل كامل: اقرأها بفصحى سليمة. وعبارات «صح أو خطأ» جمل خبريّة، مش أسئلة.", False),
        ("٨. يفضّل يكون الصوت نفسه (نفس الشخص) بكل الدروس، عشان الطفل يتعوّد عليه. الأناشيد ممكن تكون بصوت منشد/ة.", False),
        ("٩. عمود «النبرة والمشاعر» بيوصف الإحساس المطلوب، وعمود «ملاحظات النطق» فيه تنبيهات خاصّة بالسطر.", False),
        ("", False),
        ("ألوان الصفوف بورقة «التسجيلات»", True),
        ("برتقالي فاتح = لهجة أردنيّة · بنفسجي فاتح = نشيد · أزرق فاتح = قصّة · أبيض = فصحى (شرح، أسئلة، كلمات، مقاطع)", False),
        ("", False),
        *EXTRA_INTRO,
        ("لمّا تجهز الملفات، ابعتها كلها (أو وحدة وحدة)، وأنا بربطها بالدروس وبفحص إنّ كل ملف بمكانه.", True),
    ]
    for i, (t, b) in enumerate(intro, 1):
        c = ws.cell(row=i, column=1, value=t); c.font = Font(bold=b, size=14 if i == 1 else 12); c.alignment = wrap
    ws.column_dimensions["A"].width = 120

    def table(ws, cols, data, fill_of=None):
        ws.sheet_view.rightToLeft = True
        for j, (name, w) in enumerate(cols, 1):
            c = ws.cell(row=1, column=j, value=name); c.fill = head_fill; c.font = head_font; c.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
            ws.column_dimensions[get_column_letter(j)].width = w
        for i, vals in enumerate(data, 2):
            fill = fill_of(i - 2) if fill_of else None
            for j, v in enumerate(vals, 1):
                c = ws.cell(row=i, column=j, value=v); c.alignment = wrap; c.border = Border(top=thin, bottom=thin, left=thin, right=thin)
                if fill: c.fill = fill
            ws.cell(row=i, column=1).font = Font(bold=True, name="Consolas")
            ws.cell(row=i, column=4).font = Font(bold=True, size=13)
        ws.freeze_panes = "B2"; ws.auto_filter.ref = f"A1:{get_column_letter(len(cols))}{len(data) + 1}"

    REG = {"fusha": "فصحى", "jo": "لهجة أردنيّة"}
    ws2 = wb.create_sheet("التسجيلات")
    cols = [("رقم الملف", 11), ("الوحدة", 8), ("الدرس", 30), ("النص المطلوب قراءته", 55), ("اللغة", 12), ("الصوت", 18),
            ("النبرة والمشاعر", 34), ("ملاحظات النطق", 40), ("أين يظهر", 34), ("يتكرّر", 8)]
    data = [(r["id"], r["unit"], f"{r['lesson']}. {r['title']}", r["text"], REG[r["reg"]], r["voice"], r["tone"], r["note"], r["where"],
             r["uses"] if r["uses"] > 1 else "") for r in rows]
    def fill_of(k):
        r = rows[k]
        if r["reg"] == "jo": return jo_fill
        if r["voice"].startswith("منشد"): return nas_fill
        if r["tone"].startswith("راوٍ"): return story_fill
        return None
    table(ws2, cols, data, fill_of)

    ws3 = wb.create_sheet("عبارات المديح العامّة") if shared_rows else None
    if ws3: table(ws3, [("رقم الملف", 11), ("", 2), ("", 2), ("النص المطلوب قراءته", 40), ("اللغة", 12), ("الصوت", 18), ("النبرة والمشاعر", 40), ("ملاحظات النطق", 50)],
          [(r["id"], "", "", r["text"], "لهجة أردنيّة", r["voice"], r["tone"], r["note"]) for r in shared_rows], lambda k: jo_fill)

    ws4 = wb.create_sheet("ملخّص الدروس")
    per = OrderedDict()
    for r in rows:
        k = (r["unit"], r["lesson"], r["title"]); per.setdefault(k, [0, 0, r["id"], r["id"]])
        per[k][0 if r["reg"] == "fusha" else 1] += 1; per[k][3] = r["id"]
    table(ws4, [("الوحدة", 8), ("الدرس", 8), ("العنوان", 40), ("فصحى", 10), ("لهجة", 10), ("المجموع", 10), ("من", 10), ("إلى", 10)],
          [(u, l, t, a, b, a + b, f, to) for (u, l, t), (a, b, f, to) in per.items()])
    for row in ws4.iter_rows(min_row=2):
        row[0].font = Font(bold=True); row[3].font = Font()

    for extra in EXTRA_SHEETS: extra(wb, table)
    os.makedirs(OUT, exist_ok=True) if os.path.isdir("/mnt/project-files") else None
    path = OUT + FNAME if os.path.isdir(OUT) else D + "audio-script.xlsx"
    wb.save(path)
    print(len(rows), "lesson clips +", len(shared_rows), "shared;", fu_n, "fusha,", jo_n, "jo ->", path)

if __name__ == "__main__":
    main()
