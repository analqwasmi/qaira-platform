"""Builds the recording script for every narration clip of Grade 4 Mathematics, term 2 (all lessons).

    python3 scripts/content/g4ma-t2/audio_script.py

Writes content/grade4-math-t2/audio-script.json (id -> {text, reg}) and the order sheet
/mnt/project-files/content/grade4-math-t2/audio/سكربت-تسجيل-الرياضيات-الفصل-الثاني.xlsx

Same walk as the Arabic script (say cards, video shots + stop questions, question prompts, choice/order/match tiles).
Maths is written with digits; the clip text spells numbers and signs out in words exactly as they must be read
(«13 + 6 = ?» -> «ثلاثة عشر زائد ستة يساوي كم؟»). For keypad questions the expression is read after the prompt.
Identical text in the same register is recorded once. Ids are o0001...; praise/retry clips are shared with Arabic.
"""
import json, os, re, sys
from collections import OrderedDict
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "../g1ma-t1"))
from lib import w
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "../g1ma-t2"))
from m2lib import HOURS
sys.path.insert(0, os.path.dirname(__file__))
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "../g3ma-t2"))
from g3lib import tm, w as w4
sys.path.insert(0, os.path.dirname(__file__))
from g4lib import fw, dw
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "../g1ar-t1"))
from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill, Border, Side
from openpyxl.utils import get_column_letter

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../.."))
D = os.path.join(ROOT, "content/grade4-math-t2/")
OUT = "/mnt/project-files/content/grade4-math-t2/audio/"
EMOJI = re.compile("[\U0001F000-\U0001FFFF☀-➿️‍⃣⬀-⯿]")
PRAISE = re.compile(r"برافو|شاطر|بطل|أحسنت|يعطيك|مبروك")
VOICE = "الراوية (صوت دافئ لمعلّمة)"

HUND = ["", "مئة", "مئتان", "ثلاثمئة", "أربعمئة", "خمسمئة", "ستّمئة", "سبعمئة", "ثمانمئة", "تسعمئة"]
def W(n):
    """Any whole number in words (the book reaches the hundreds of thousands)."""
    if n < 1000: return w4(n)
    for big, one, two, few, many in ((10**6, "مليون", "مليونان", "ملايين", "مليون"), (1000, "ألف", "ألفان", "آلاف", "ألفاً")):
        if n >= big:
            k, r = divmod(n, big)
            head = one if k == 1 else two if k == 2 else f"{W(k)} {few}" if k <= 10 else f"{W(k)} {many}"
            return head + (f" و{W(r)}" if r else "")
VARS = {"x": "إكس", "y": "واي", "n": "إن", "m": "إم", "b": "بي", "k": "كي", "z": "زِد", "d": "دي", "t": "تي", "s": "إس", "l": "إل", "w": "دبليو", "P": "بي", "A": "إيه", "a": "إيه"}
G4U = [("km²", "كيلومتر مربّع"), ("mm²", "مليمتر مربّع"), ("cm²", "سنتيمتر مربّع"), ("m²", "متر مربّع"), ("mm", "مليمتر"), ("dm", "ديسيمتر"), ("ton", "طنّ"), ("min", "دقيقة"), ("h", "ساعة"), ("s", "ثانية"),
       ("years", "سنوات"), ("year", "سنة"), ("months", "أشهر"), ("month", "شهر"), ("weeks", "أسابيع"), ("week", "أسبوع"), ("days", "أيّام"), ("day", "يوم"),
       ("km", "كيلومتر"), ("cm", "سنتيمتر"), ("mL", "مليلتر"), ("kg", "كيلوغرام"), ("m", "متر"), ("g", "غرام"), ("L", "لتر"), ("JD", "دينار")]
UNIT_ONLY = dict(G4U)
def g4_pre(t):
    """Grade 4: glosses, units after numbers, decimals, mixed numbers, variables."""
    t = t.strip()
    if t in UNIT_ONLY: return UNIT_ONLY[t]
    t = t.replace("−", "-").replace("°", " درجة")
    t = re.sub(r"\s*\([A-Za-z' ]+\)", "", t)
    t = re.sub(r"\bJD\s*(\d+(?:\.\d+)?)", r"\1 JD", t)
    for u, word in G4U:
        t = re.sub(r"(?<=[\d?…])\s*" + re.escape(u) + r"(?![A-Za-z²])", " " + word, t)
    for u, word in G4U:
        if len(u) > 1: t = re.sub(r"(?<![A-Za-z])" + re.escape(u) + r"(?![A-Za-z²])", word, t)
    t = t.replace(")/", ") على ")
    t = re.sub(r"[?…]/(\d+)", r"كم على \1", t)
    t = re.sub(r"\b(\d+) (\d+)/[?…]", r"\1 و\2 على كم", t)
    t = re.sub(r"\b(\d+)\.(\d+)\b", lambda m: dw(m.group()), t)
    t = re.sub(r"\b(\d+) (\d+)/(\d+)\b", lambda m: f"{W(int(m.group(1)))} و{fw(int(m.group(2)), int(m.group(3)))}", t)
    t = re.sub(r"\b(\d+)/(\d+)\b", lambda m: fw(int(m.group(1)), int(m.group(2))) if int(m.group(2)) <= 10 and int(m.group(1)) < int(m.group(2)) else m.group(), t)
    t = re.sub(r"(?<![A-Za-z])([xynmbkzdtslwPAa])(?![A-Za-z'])", lambda m: VARS[m.group(1)], t)
    return t
def tally(m):
    n = sum(5 if p == "卌" else len(p) for p in m.group().split())
    return {1: "إشارة واحدة", 2: "إشارتان"}.get(n, f"{n} إشارات")
FRN = {2: "نصف", 3: "ثلث", 4: "ربع", 5: "خمس", 6: "سدس", 7: "سبع", 8: "ثمن", 9: "تسع", 10: "عشر"}
UNITS = [(r"(\d+)\s*cm\b", "سنتيمتر"), (r"(\d+)\s*mL\b", "مليلتر"), (r"(\d+)\s*kg\b", "كيلوغرام"), (r"(\d+)\s*g\b", "غرام"), (r"(\d+)\s*m\b", "متر"), (r"(\d+)\s*L\b", "لتر")]
def say_math(t):
    """Digits and signs -> the words a teacher reads aloud."""
    t = g4_pre(EMOJI.sub("", t))
    # term 2, grade 3: tally marks, a.m. / p.m., ≈ and the comparison circle, km
    t = re.sub(r"(?:卌|\|+)(?:\s+(?:卌|\|+))*", tally, t)
    t = re.sub(r"\s*a\.m\.", " صباحاً", t); t = re.sub(r"\s*p\.m\.", " مساءً", t)
    t = re.sub(r"\b\d{1,2}:\?", "", t)
    t = re.sub(r"[?؟]/(\d+)", r"كم على \1", t)
    t = t.replace(" / ", "، ")
    t = re.sub(r"\s*≈\s*", " يساوي تقريباً ", t)
    t = re.sub(r"^(.+?)\s*○\s*(.+)$", r"أقارنُ بينَ \1 و \2", t)
    t = re.sub(r"(\d+)\s*km\b", r"\1 كيلومتر", t); t = re.sub(r"\bkm\b", "كيلومتر", t)
    # term 2: clock times, fractions, the blank left by sentences like «الكتلة = … مكعّبات»
    t = re.sub(r"\b0?(\d{1,2}):(\d\d)\b", lambda m: tm(int(m.group(1)), int(m.group(2))), t)
    t = re.sub(r"\bJD\s*(\d+)|(\d+)\s*JD\b", lambda m: f"{m.group(1) or m.group(2)} دينار", t)
    t = re.sub(r"\s*\([A-Za-z JD]+\)", "", t)
    t = re.sub(r"(متر|سنتيمتر|غرام|كيلوغرام|لتر|مليلتر)\s+(?:m|cm|g|kg|L|mL)\b", r"\1", t)
    t = re.sub(r"\b1/(\d+)\b", lambda m: FRN.get(int(m.group(1)), m.group()), t)
    t = re.sub(r"\b(\d+)/(\d+)\b", lambda m: f"{m.group(1)} على {m.group(2)}", t)
    for pat, word in UNITS: t = re.sub(pat, lambda m, word=word: f"{m.group(1)} {word}", t)
    t = re.sub(r"\bcm\b", "سنتيمتر", t); t = re.sub(r"\bmL\b", "مليلتر", t); t = re.sub(r"\bkg\b", "كيلوغرام", t)
    t = re.sub(r"(?<![A-Za-z])m(?![A-Za-z])", "متر", t); t = re.sub(r"(?<![A-Za-z])g(?![A-Za-z])", "غرام", t); t = re.sub(r"(?<![A-Za-z])L(?![A-Za-z])", "لتر", t)
    t = re.sub(r"\s*×\s*", " ضرب ", t); t = re.sub(r"\s*÷\s*", " قسمة ", t)
    t = t.replace("½", "نصف").replace("¼", "ربع")
    UNIT = {"مكعّبات": "مكعّباً", "مشابك": "مشبكاً", "أكواب": "كوباً", "قرشاً": "قرشاً", "عشرات": "عشرة"}
    m = re.match(r"(.+?)\s*=\s*…\s*(\S+)\s*(تقريباً)?$", t)
    if m and m.group(2) in UNIT: t = f"كم {UNIT[m.group(2)]} {m.group(1).strip()}{' تقريباً' if m.group(3) else ''}؟"
    t = re.sub(r"=\s*…", "يساوي كم", t).replace("…", "")
    t = re.sub(r"=\s*[?؟]", "يساوي كم؟", t)
    t = re.sub(r"(?<=\s)\?(?=\s|$)|^\?(?=\s)", "كم", t)
    t = re.sub(r"(?<=\d)\s*\+\s*(?=[\d?])|(?<=\s)\+(?=\s)", " زائد ", t)
    t = re.sub(r"(?<=[\d?])\s+-\s+(?=[\d?])|(?<=\s)-(?=\s)", " ناقص ", t)
    t = re.sub(r"\s=\s|\s=$", " يساوي ", t)
    t = re.sub(r"\s>\s", " أكبر من ", t); t = re.sub(r"\s<\s", " أصغر من ", t)
    t = re.sub(r"(\d+)\s*[–-]\s*(\d+)", lambda m: f"{w(int(m.group(1)))} إلى {w(int(m.group(2)))}", t)
    t = re.sub(r"\d+", lambda m: W(int(m.group())), t)
    t = t.replace(" ، ", "، ").replace(" ,", "،").replace(",", "،").replace("→", "،")
    t = re.sub(r"\s+([؟،:.!])", r"\1", t).replace("؟:", "؟")
    t = re.sub(r"\s{2,}", " ", t).strip(" :")
    t = re.sub(r"يساوي كم؟ (\S+(?: مربّع)?)$", r"يساوي كم \1؟", t)
    return re.sub(r"(كم \S+)؟ \1$", r"\1؟", t)

def tone_for(where, text, reg, qtype=None):
    """(tone and feeling, pronunciation note)"""
    if reg == "jo":
        if PRAISE.search(text): return "فرح وحماس وتشجيع، ابتسامة بالصوت", "لهجة أردنية طبيعية، كأنك بتحكي مع طفل عمره ٩ سنين."
        if "؟" in text: return "ودود وفضولي، سؤال مفتوح للطفل", "لهجة أردنية طبيعية."
        return "دافئ ومرحّب ومتحمّس، كأنك بتبلّش لعبة", "لهجة أردنية طبيعية، كأنك بتحكي مع طفل عمره ٩ سنين."
    if where == "خيار":
        return "نطق واضح ومتأنٍّ، بدون تنغيم سؤال", "كلمة أو عدد على بطاقة جواب: اقرأه وحده بوضوح."
    notes = []
    if re.search(r"زائد|ناقص|يساوي", text): notes.append("اقرأ العمليّة ببطء، مع وقفة خفيفة قبل «يساوي».")
    if re.search(r"تصاعد|تنازل|،.*،.*،", text) and where != "خيار": notes.append("عند سرد الأعداد: وقفة قصيرة بعد كل عدد، كأنك تعدّ مع الطفل.")
    if where == "سؤال":
        if qtype == "truefalse": return "جملة خبريّة واضحة وهادئة (الطفل بيقرّر: صح ولّا خطأ)، بدون تنغيم سؤال", " ".join(notes)
        if qtype in ("classify", "tapcount", "tenframe", "pictograph", "blocks"): return "طلب لطيف ومشجّع، كأنك تدعو الطفل ليلعب", " ".join(notes)
        return "سؤال لطيف وهادئ لطفل، ببطء قليلاً", " ".join(notes)
    if where.startswith("فيديو"):
        if "!" in text: return "راوية فيديو: حيويّة ومتحمّسة", " ".join(notes)
        return "راوية فيديو: دافئة ومشوّقة، تشرح خطوة خطوة", " ".join(notes)
    if re.search(r"مسألة|أكتشف الخطأ|تحدٍّ|قال|قالت", text): return "معلّمة تحكي مسألة قصيرة كقصّة، بتشويق خفيف", " ".join(notes)
    return "معلّمة لطيفة وواضحة، تشرح لطفل", " ".join(notes)

def main():
    m = json.load(open(D + "manifest.json"))
    files = sorted(m, key=lambda f: (m[f]["unit_no"], m[f]["lesson_no"]))
    clips = OrderedDict()
    for f in files:
        meta = m[f]; lesson = json.load(open(D + f + ".json"))
        unit = "التمهيديّة" if meta["unit_no"] == 0 else meta["unit_no"]
        label = f"الوحدة {unit} · الدرس {meta['lesson_no']}: {meta['title']}"
        def add(raw, reg, where, ctx="", qtype=None):
            sp = say_math(raw) if raw else ""
            if not sp or not re.search(r"\w", sp): return
            key = (reg, sp)
            if key in clips:
                clips[key]["uses"] += 1
                if label not in clips[key]["lessons"]: clips[key]["lessons"].append(label)
                return
            tone, note = tone_for(where, sp, reg, qtype)
            clips[key] = dict(text=sp, reg=reg, where=f"{where}: {ctx}" if ctx else where, voice=VOICE, tone=tone, note=note,
                              unit=unit, lesson=meta["lesson_no"], title=meta["title"], lessons=[label], uses=1)
        for s in lesson["steps"]:
            reg = "jo" if s.get("dialect") == "jo" else "fusha"
            if s["type"] == "say": add(s.get("say") or s["text"], reg, "بطاقة", s.get("title", ""))
            if s["type"] == "anim":
                for n, sc in enumerate(s["scenes"]):
                    if sc.get("say"): add(sc["say"], "jo" if sc.get("dialect") == "jo" else "fusha", "فيديو", f"مشهد {n + 1}")
            qs = [s["q"]] if s["type"] == "question" else s.get("questions", []) if s["type"] == "quiz" else \
                 [x["stop"] for x in s.get("scenes", []) if "stop" in x] if s["type"] == "anim" else []
            for q in qs:
                p = q.get("say") or q["prompt"]
                if q.get("expr") and not q.get("say"): p = f"{p.rstrip()} {q['expr']}" if p.rstrip()[-1:] in "؟?:" else f"{p}: {q['expr']}"
                add(p, "jo" if q.get("dialect") == "jo" else "fusha", "سؤال", "", q["type"])
                if q["type"] == "choice":
                    for o in q["options"]:
                        if o.get("text"): add(o["text"], "fusha", "خيار", f"«{q['prompt'][:40]}»")
                if q["type"] == "match":
                    for pr in q["pairs"]:
                        for t in (pr.values() if isinstance(pr, dict) else pr): add(str(t), "fusha", "خيار", f"«{q['prompt'][:40]}»")
    rows = list(clips.values())
    for i, r in enumerate(rows, 1): r["id"] = f"o{i:04d}"
    json.dump({r["id"]: {"text": r["text"], "reg": r["reg"]} for r in rows}, open(D + "audio-script.json", "w"), ensure_ascii=False, indent=1)

    wb = Workbook(); thin = Side(style="thin", color="D9D9D9")
    head_fill = PatternFill("solid", fgColor="1D2B5C"); head_font = Font(bold=True, color="FFFFFF", size=12)
    jo_fill = PatternFill("solid", fgColor="FFF1D6"); vid_fill = PatternFill("solid", fgColor="E3F4FB"); q_fill = PatternFill("solid", fgColor="EEF8EC")
    wrap = Alignment(wrap_text=True, vertical="top", horizontal="right", readingOrder=2)
    jo_n = sum(1 for r in rows if r["reg"] == "jo"); fu_n = len(rows) - jo_n
    ws = wb.active; ws.title = "اقرأني أوّلاً"; ws.sheet_view.rightToLeft = True
    intro = [
        (f"سكربت تسجيل الصوت — الرياضيات، الصفّ الرابع، الفصل الثاني ({len(files)} درساً)", True), ("", False),
        (f"عدد التسجيلات المطلوبة: {len(rows)} ملفاً", True),
        (f"• {fu_n} بالفصحى، و{jo_n} باللهجة الأردنيّة (ترحيب وتشجيع بأوّل وآخر كل درس).", False),
        ("• عبارات المديح والتشجيع (برافو، جرّب كمان مرة…) سجّلتها قبل مع العربي، وبنستعملها نفسها هون. ما في داعي تعيدها.", False),
        ("• كل جملة مكتوبة مرّة واحدة حتى لو تكرّرت بأكثر من درس.", False), ("", False),
        ("طريقة التسجيل", True),
        ("١. ملف واحد لكل سطر. اسم الملف = «رقم الملف» بالضبط، مثلاً o0001.mp3. هيك بربط كل ملف بمكانه تلقائياً.", False),
        ("٢. نفس إعدادات العربي: MP3 (128kbps أو أعلى) أو WAV، mono، ونصّ ثانية صمت بالأوّل والآخر، بدون موسيقى.", False),
        ("٣. نفس الصوت اللي سجّلت فيه العربي، عشان الطفل يتعوّد على صوت واحد بكل المواد.", False), ("", False),
        ("الصوت والمشاعر والنبرة", True),
        ("• الشخصيّة: معلّمة دافئة وصبورة بتحكي مع طفل عمره ٩ سنين. ابتسامة خفيفة بالصوت طول الوقت.", False),
        ("• السرعة: أبطأ شوي من الكلام العادي، خصوصاً بالأعداد والعمليّات، لأنّ الطفل بيتابع على الشاشة.", False),
        ("• الكسور والأعداد العشريّة مكتوبة كلمات كما يقرؤها الكتاب (ثلاثة أرباع، اثنان وستّون من مئة، اثنان وربع). والرموز x و y وغيرها مكتوبة بأسمائها (إكس، واي).", False),
        ("• الأعداد والعمليّات: مكتوبة بالسكربت كلمات (أربعة ضرب ثلاثة يساوي كم؟ عشرون قسمة خمسة يساوي كم؟). اقرأها بوضوح، ووقفة خفيفة قبل «يساوي».", False),
        ("• الأعداد بالسكربت مكتوبة بصيغتها الأساسيّة (اثنان وخمسون). إذا الجملة بتحتاج غير هيك (على اثنين وخمسين، ستّةَ عشرَ عصفوراً) اقرأها بفصحى سليمة.", False),
        ("• العدّ: لمّا في سلسلة أعداد (اثنان، أربعة، ستة…) اعملي وقفة قصيرة بعد كل عدد، كأنك بتعدّي مع الطفل على أصابعه.", False),
        ("• الفيديو (أزرق فاتح): راوية مشوّقة وحيويّة، كأنها بتحكي قصّة قصيرة عن الأعداد. الجمل اللي فيها «يلّا نتفرّج!» بحماس.", False),
        ("• الأسئلة (أخضر فاتح): هادئة ومشجّعة، ما في ضغط. «صح أو خطأ» جمل خبريّة، مش أسئلة.", False),
        ("• المسائل الكلاميّة («مع رنا 13 نجمة…»): كأنك بتحكي حكاية صغيرة، بتشويق خفيف، ووقفة قبل السؤال الأخير.", False),
        ("• اللهجة الأردنيّة (برتقالي): عفويّة وفرحانة ومرحّبة، كأنك بتبلّشي لعبة مع الطفل. إذا في كلمة أحلى بنفس المعنى، عادي.", False),
        ("• بطاقات الأجوبة (عدد أو كلمة لحالها): نطق واضح ومحايد، بدون تنغيم سؤال.", False),
        ("• عمود «النبرة والمشاعر» بيوصف الإحساس المطلوب لكل سطر، وعمود «ملاحظات النطق» فيه تنبيهات خاصّة.", False), ("", False),
        ("لمّا تجهز الملفات ابعتها (كلها أو درس درس، مضغوطة zip)، وأنا بربطها بالدروس وبفحص إنّ كل ملف بمكانه.", True),
    ]
    for i, (t, b) in enumerate(intro, 1):
        c = ws.cell(row=i, column=1, value=t); c.font = Font(bold=b, size=14 if i == 1 else 12); c.alignment = wrap
    ws.column_dimensions["A"].width = 120

    def table(ws, cols, data, fill_of=None):
        ws.sheet_view.rightToLeft = True
        for j, (name, wd) in enumerate(cols, 1):
            c = ws.cell(row=1, column=j, value=name); c.fill = head_fill; c.font = head_font; c.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
            ws.column_dimensions[get_column_letter(j)].width = wd
        for i, vals in enumerate(data, 2):
            fill = fill_of(i - 2) if fill_of else None
            for j, v in enumerate(vals, 1):
                c = ws.cell(row=i, column=j, value=v); c.alignment = wrap; c.border = Border(top=thin, bottom=thin, left=thin, right=thin)
                if fill: c.fill = fill
            ws.cell(row=i, column=1).font = Font(bold=True, name="Consolas")
        ws.freeze_panes = "B2"; ws.auto_filter.ref = f"A1:{get_column_letter(len(cols))}{len(data) + 1}"
    REG = {"fusha": "فصحى", "jo": "لهجة أردنيّة"}
    ws2 = wb.create_sheet("التسجيلات")
    table(ws2, [("رقم الملف", 11), ("الوحدة", 10), ("الدرس", 30), ("النص المطلوب قراءته", 60), ("اللغة", 12), ("الصوت", 18),
                ("النبرة والمشاعر", 34), ("ملاحظات النطق", 40), ("أين يظهر", 30), ("يتكرّر", 8)],
          [(r["id"], r["unit"], f"{r['lesson']}. {r['title']}", r["text"], REG[r["reg"]], r["voice"], r["tone"], r["note"], r["where"], r["uses"] if r["uses"] > 1 else "") for r in rows],
          lambda k: jo_fill if rows[k]["reg"] == "jo" else vid_fill if rows[k]["where"].startswith("فيديو") else q_fill if rows[k]["where"].startswith("سؤال") else None)
    for row in ws2.iter_rows(min_row=2): row[3].font = Font(bold=True, size=13)
    ws4 = wb.create_sheet("ملخّص الدروس"); per = OrderedDict()
    for r in rows:
        k = (r["unit"], r["lesson"], r["title"]); per.setdefault(k, [0, 0, r["id"], r["id"]])
        per[k][0 if r["reg"] == "fusha" else 1] += 1; per[k][3] = r["id"]
    table(ws4, [("الوحدة", 10), ("الدرس", 8), ("العنوان", 40), ("فصحى", 10), ("لهجة", 10), ("المجموع", 10), ("من", 10), ("إلى", 10)],
          [(u, l, t, a, b, a + b, f, to) for (u, l, t), (a, b, f, to) in per.items()])
    os.makedirs(OUT, exist_ok=True)
    path = OUT + "سكربت-تسجيل-الرياضيات-الصف-الرابع-الفصل-الثاني.xlsx"; wb.save(path)
    print(len(rows), "clips;", fu_n, "fusha,", jo_n, "jo ->", path)

if __name__ == "__main__":
    main()
