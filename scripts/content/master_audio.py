"""One master recording list for every grade (1-4), every subject and both terms.

    python3 scripts/content/master_audio.py

Reads each subject's recording script (the xlsx made by its audio_script.py), marks every clip as recorded when its
mp3 is already in public/lessons, and writes one workbook to /mnt/project-files/content/audio-master/."""
import glob, json, os, re
import openpyxl
from openpyxl.styles import Alignment, Font, PatternFill, Border, Side
from openpyxl.utils import get_column_letter

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../.."))
SRC = "/mnt/project-files/content/"
OUT = SRC + "audio-master/"
os.makedirs(OUT, exist_ok=True)
GR = {1: "الأول", 2: "الثاني", 3: "الثالث", 4: "الرابع"}
SUB = {"arabic": "اللغة العربية", "math": "الرياضيات", "islamic": "التربية الإسلامية", "science": "العلوم",
       "social": "الدراسات الاجتماعية", "english": "اللغة الإنجليزية"}
ORDER = list(SUB)
TERM = {1: "الأول", 2: "الثاني"}

recorded, machine = set(), set()
for p in glob.glob(f"{ROOT}/public/lessons/**/*.mp3", recursive=True):
    recorded.add(os.path.basename(p))
for sub in ("film", "life", "voice"):            # made by scripts/film-audio.mjs (Azure), to be replaced by human voices
    for p in glob.glob(f"{ROOT}/public/lessons/{sub}/*.mp3"): machine.add(os.path.basename(p)[:-4])
def has(fid):
    fid = str(fid).replace(".mp3", "")
    return fid not in machine and (f"{fid}.mp3" in recorded or f"{fid}.wav" in recorded or fid in recorded)
def status(fid):
    return "مسجّل" if has(fid) else "صوت آلي مؤقّت" if str(fid).replace(".mp3", "") in machine else "مطلوب"

clips, quran, songs, summary = [], {}, [], []
for d in sorted(glob.glob(SRC + "grade*-*-t*/")):
    m = re.search(r"grade(\d)-(\w+)-t(\d)/$", d)
    if not m: continue
    g, s, t = int(m[1]), m[2], int(m[3])
    for x in glob.glob(d + "audio/*.xlsx"):
        wb = openpyxl.load_workbook(x, read_only=True)
        names = wb.sheetnames
        if "التسجيلات" in names or "المقاطع" in names:
            ws = wb["التسجيلات" if "التسجيلات" in names else "المقاطع"]
            rows = list(ws.iter_rows(values_only=True))
            head = rows[0]
            n = rec = 0; first = last = None
            for r in rows[1:]:
                if not r or not r[0]: continue
                fid = str(r[0]); n += 1; done = has(fid); rec += done
                first = first or fid; last = fid
                if s == "english":   # رقم، الدرس، النص، الصوت، النبرة، ملاحظات، يُستعمل في
                    row = dict(fid=fid, unit=None, lesson=r[1], text=r[2], lang="إنجليزية", voice=r[3], tone=r[4], notes=r[5], where=r[6])
                else:                # رقم، الوحدة، الدرس، النص، اللغة، الصوت، النبرة، ملاحظات النطق، أين يظهر
                    row = dict(fid=fid, unit=r[1], lesson=r[2], text=r[3], lang=r[4], voice=r[5], tone=r[6], notes=r[7], where=r[8] if len(r) > 8 else None)
                clips.append(dict(g=g, s=s, t=t, done=done, **row))
            summary.append(dict(g=g, s=s, t=t, n=n, rec=rec, first=first, last=last))
        if "تلاوات القرآن الكريم" in names:
            for r in list(wb["تلاوات القرآن الكريم"].iter_rows(values_only=True))[1:]:
                if r and r[0] and r[0] not in quran:
                    quran[r[0]] = dict(f=r[0], sura=r[1], aya=r[2], text=r[3], note=r[4], first=f"الصف {GR[g]} · الفصل {TERM[t]} · {r[5] or ''}", done=has(str(r[0]).replace(".mp3", "")))
        if "الأغاني" in names:
            for r in list(wb["الأغاني"].iter_rows(values_only=True))[1:]:
                if r and r[1]: songs.append(dict(g=g, s=s, t=t, f=r[1], kind=r[2], unit=r[3], lesson=r[4], title=r[5], dur=r[6], lyrics=r[7], prompt=r[8], tune=r[9], done=has(str(r[1]).replace(".mp3", ""))))
        if "عبارات المديح العامّة" in names:
            praise = [r for r in list(wb["عبارات المديح العامّة"].iter_rows(values_only=True))[1:] if r and r[0]]

# ---------------------------------------------------------------- films and English-in-Arabic (read from the lessons)
CONTENT = ROOT + "/content/"
WHO = {"dad": ("الأب (أبو سامي)", "رجل أردني دافئ، 35–45 سنة، لهجة أردنيّة طبيعيّة"),
       "mom": ("الأم (أم سامي)", "امرأة أردنيّة دافئة وحنونة، 30–40 سنة"),
       "teacher": ("المعلّمة", "معلّمة صوتها واضح ولطيف، 30 سنة تقريباً"),
       "boy": ("سامي", "ولد عمره 9 سنين تقريباً، حيوي ومرح"),
       "girl": ("ليان", "بنت عمرها 8 سنين تقريباً، ذكيّة وفرحانة"),
       "seller": ("البيّاع", "رجل أكبر سنّاً، 50–60 سنة، ودود وبشوش")}
# «من حياتنا العملية» has its own family (crew b), so the two films never sound like the same people
WHO_B = {"dad": ("أبو يزن", "رجل أردني، 40–50 سنة، صوت أعمق من أبو سامي، هادئ ومزوح"),
         "mom": ("أم يزن", "امرأة أردنيّة، 35–45 سنة، صوتها حنون وواثق (غير صوت أم سامي)"),
         "teacher": ("الأستاذ", "معلّم رجل، 30–40 سنة، صوت واضح ومشجّع"),
         "boy": ("يزن", "ولد عمره 10 سنين تقريباً، فضولي وبيحب يسأل (غير صوت سامي)"),
         "girl": ("جنى", "بنت عمرها 8 سنين تقريباً، مرحة وسريعة البديهة (غير صوت ليان)"),
         "seller": ("أبو خليل (البيّاع)", "رجل كبير، 55–65 سنة، ودود وبشوش، لابس طاقيّة")}
EMO_RE = re.compile(r"[\U0001F000-\U0001FFFF☀-➿⬀-⯿️‍♪]")
def lesson_files(d):
    for f in sorted(os.listdir(d)):
        if f.endswith(".json") and os.path.exists(os.path.join(d, f[:-5] + ".sql")): yield f
def title_of(les):
    a = [s for s in les["steps"] if s["type"] in ("anim", "film")]
    return (a[0].get("title", "") if a else les.get("title", "")).replace("فيديو الدرس: ", "").replace("فيديو: ", "").replace("Video: ", "")

# the Fusha reading of a number, as src/lessons/voice/arnum.ts arWords says it
_U = ["", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة", "عشرة", "أحد عشر", "اثنا عشر", "ثلاثة عشر",
      "أربعة عشر", "خمسة عشر", "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر"]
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

films, lessonfilm, newlines, renewed = [], [], [], set()
import hashlib
hsh = lambda t: hashlib.sha1(t.encode("utf-8")).hexdigest()[:14]
for d in sorted(glob.glob(CONTENT + "grade*-*-t*/")):
    m = re.search(r"grade(\d)-(\w+)-t(\d)/$", d)
    if not m: continue
    g, s, t = int(m[1]), m[2], int(m[3])
    for f in lesson_files(d):
        les = json.load(open(d + f))
        m2 = re.search(r"values \('lesson','([^']*)'", open(d + f[:-5] + ".sql").read())
        ltitle = m2[1].replace("''", "'") if m2 else title_of(les)
        if les.get("practiced"):                       # a renewed lesson: its old lines go, its new lines are listed whole
            renewed.add((g, s, t, ltitle))
            seen = set()
            def line(text, where, kind):
                if not text or text in seen: return
                seen.add(text)
                newlines.append(dict(fid=hsh(text), g=g, s=s, t=t, lesson=ltitle, where=where, text=EMO_RE.sub("", text).strip(), kind=kind))
            for st in les["steps"]:
                qs = [st["q"]] if st["type"] == "question" else st.get("questions", []) if st["type"] == "quiz" else \
                     [sh["stop"] for sh in st.get("shots", []) if sh.get("stop")] if st["type"] in ("film", "life") else []
                if st["type"] == "say": line(st.get("say") or st["text"], "بطاقة: " + st.get("title", ""), "card")
                for q in qs:
                    line(q.get("say") or q["prompt"], "سؤال" + (" (وقفة بالفيديو)" if st["type"] in ("film", "life") else ""), "q")
                    if q["type"] == "saynum":
                        newlines.append(dict(fid=hsh(f"saynum:{q['n']}"), g=g, s=s, t=t, lesson=ltitle, where=f"قراءة العدد {q['n']} (زرّ «كيف يُقرأ؟»)",
                                             text=ar_words(q["n"]), kind="reading"))
        for st in les["steps"]:
            if st["type"] not in ("life", "film"): continue   # «من حياتنا العملية» and the lesson film itself
            shots = st["shots"]
            cast = WHO_B if st.get("crew") == "b" else WHO
            for i, sh in enumerate(shots):
                if not sh.get("say"): continue
                name, voice = cast.get(sh.get("who"), ("الراوي", "راوٍ دافئ"))
                poses = " ".join(c.get("pose", "") for c in sh.get("cast", []))
                tone = ("سؤال لطيف للطفل، وقفة صغيرة بعده" if sh.get("stop") else
                        "فرح واحتفال، نهاية حلوة" if i == len(shots) - 1 or "cheer" in poses else
                        "حديث طبيعي كأنه مشهد حقيقي، مش قراءة")
                mixed = bool(re.search(r"[A-Za-z]{2,}", sh["say"]))
                (lessonfilm if st["type"] == "film" else films).append(
                    dict(fid=sh.get("id") or f"lf-{g}-{s}-{t}-{f[:-5]}-{i+1:02d}", g=g, s=s, t=t, lesson=ltitle, film=st.get("title", ""),
                         who=name, voice=voice, text=sh["say"], tone=tone,
                         lang="لهجة أردنيّة + كلمات إنجليزيّة (بلكنة إنجليزيّة سليمة)" if mixed else "لهجة أردنيّة"))
for x in films + lessonfilm + newlines: x["done"] = has(x["fid"]); x["st"] = status(x["fid"])

ENAR = ROOT + "/scripts/content/en-ar/orig/"
enar, gone = [], set()
for d in sorted(glob.glob(CONTENT + "grade*-english-t*/")):
    m = re.search(r"grade(\d)-english-t(\d)/$", d); g, t = int(m[1]), int(m[2])
    whole = ""; n = 0
    for f in lesson_files(d):
        les = json.load(open(d + f)); whole += json.dumps(les, ensure_ascii=False)
        o = os.path.join(ENAR, os.path.basename(d.rstrip("/")), f)
        if not os.path.exists(o): continue
        o = json.load(open(o))
        says = [x for x in les["steps"] if x["type"] == "say"]
        scenes = [sc for x in les["steps"] if x["type"] == "anim" for sc in x["scenes"]]
        pairs = [((os_["say"] or os_["text"]), (x.get("say") or x["text"]), "بطاقة") for x, os_ in zip(says, o["say"])]
        pairs += [(os_ or "", sc.get("say") or "", "فيديو الدرس") for sc, os_ in zip(scenes, o["anim"])]
        for old, new, where in pairs:
            if not new or old == new: continue
            n += 1
            enar.append(dict(fid=f"enar{g}{t}-{n:04d}", g=g, t=t, lesson=title_of(les), where=where,
                             text=EMO_RE.sub("", new).strip(), done=False))
            gone.add(EMO_RE.sub("", old).strip())
    gone_here = {x for x in gone if x and x not in EMO_RE.sub("", whole)}
    for c in clips:
        if c["s"] == "english" and c["g"] == g and c["t"] == t and str(c["text"] or "").strip() in gone_here: c["obsolete"] = True
for x in enar: x["done"] = has(x["fid"])
obsolete = sum(1 for c in clips if c.get("obsolete"))
clips = [c for c in clips if not c.get("obsolete")]

# ---------------------------------------------------------------- what to record now, what waits, what is dropped
# Every lesson video is being remade as a full «فيديو الدرس» film (each lesson its own story), so the old video
# narration and its stops are dropped; the cards after the video are reworked with it, so they wait. Questions, choices,
# passages, labs, English words, Quran, songs and praise stay as they are: record them now.
def plan(c):
    w = str(c["where"] or "")
    if c["s"] == "english":
        parts = [p.strip() for p in w.split("·")]
        k = parts[-1].split(" ")[0] if len(parts) > 1 else ""
    else:
        k = w.split(":")[0].split(" ")[0]
    return "old" if k in ("فيديو", "وقفة") else "card" if k == "بطاقة" else "now"
def renewed_lesson(c):
    return any((c["g"], c["s"], c["t"]) == (g, s_, t) and title and title in str(c["lesson"] or "") for g, s_, t, title in renewed)
for c in clips: c["plan"] = "renewed" if renewed_lesson(c) else plan(c)
now = [c for c in clips if c["plan"] == "now"]
wait = [c for c in clips if c["plan"] == "card"] + [dict(x, fid=x["fid"], s="english", unit=None, lang="لهجة أردنيّة + إنجليزي", voice="المعلّمة", tone="شرح لطيف وواضح", notes="", plan="card") for x in enar if x["where"] == "بطاقة"]
dropped = [c for c in clips if c["plan"] in ("old", "renewed")]
dropped_enar = sum(1 for x in enar if x["where"] != "بطاقة")
for x in summary:
    k = (x["g"], x["s"], x["t"])
    x["n"] = sum(1 for c in now if (c["g"], c["s"], c["t"]) == k)
    x["rec"] = sum(1 for c in now if (c["g"], c["s"], c["t"]) == k and c["done"])
    x["wait"] = sum(1 for c in wait if (c["g"], c["s"], c["t"]) == k)
    x["drop"] = sum(1 for c in dropped if (c["g"], c["s"], c["t"]) == k)

key = lambda c: (c["g"], c["t"], ORDER.index(c["s"]) if c["s"] in ORDER else 9)
for L in (now, wait, dropped, films, lessonfilm, newlines): L.sort(key=lambda c: (key(c), c["fid"]))
summary.sort(key=key)

# ---------------------------------------------------------------- workbook
wb = openpyxl.Workbook()
RTL = lambda ws: setattr(ws.sheet_view, "rightToLeft", True)
H = Font(bold=True, color="FFFFFF", size=12); HF = PatternFill("solid", fgColor="1F7A4D")
DONE = PatternFill("solid", fgColor="E3F4E8"); TODO = PatternFill("solid", fgColor="FFF4E0")
AUTO = PatternFill("solid", fgColor="E8F0FF"); GREY = PatternFill("solid", fgColor="F1F1F1")
thin = Border(bottom=Side(style="thin", color="DDDDDD"))
WR = Alignment(wrap_text=True, vertical="top")
FILL = {"مسجّل": DONE, "مطلوب": TODO, "صوت آلي مؤقّت": AUTO}

def table(ws, cols, data, widths, fill=None):
    ws.append(cols)
    for c in ws[1]: c.font, c.fill, c.alignment = H, HF, Alignment(horizontal="center", vertical="center", wrap_text=True)
    ws.row_dimensions[1].height = 30
    for i, r in enumerate(data):
        ws.append(r)
        if fill:
            f = fill(i)
            if f:
                for j in range(1, len(cols) + 1): ws.cell(i + 2, j).fill = f
    for i, w in enumerate(widths, 1): ws.column_dimensions[get_column_letter(i)].width = w
    for row in ws.iter_rows(min_row=2, max_col=len(cols)):
        for c in row: c.alignment = WR; c.border = thin
    ws.freeze_panes = "A2"; ws.auto_filter.ref = ws.dimensions; RTL(ws)

JO = re.compile(r"(يلّا|يلا |رح |شو |هلّق|كمان|منيح|بدّك|بدك|إنت|يا هلا|برافو|هيك|هاد |هاي |بنقرأ|بنتعلّم|خلّي|عشان|يعطيك العافية)")
qs = sorted(quran.values(), key=lambda q: q["f"])
groups = [("التسجيلات الأساسيّة (أسئلة، خيارات، قطع، مختبرات، إنجليزي)", now), ("أفلام «من حياتنا العملية»", films),
          ("فيديو الدرس الجديد", lessonfilm), ("تمارين وبطاقات الدروس المجدّدة", newlines)]
total_now = sum(len(L) for _, L in groups) + len(qs) + len(songs) + len(praise)
rec_now = sum(sum(1 for x in L if x["done"]) for _, L in groups) + sum(q["done"] for q in qs) + sum(x["done"] for x in songs) + sum(1 for r in praise if has(r[0]))
auto_now = sum(sum(1 for x in L if x.get("st") == "صوت آلي مؤقّت") for _, L in groups)
n_renewed = len(renewed)

ws = wb.active; ws.title = "اقرأني أوّلاً"; RTL(ws); ws.column_dimensions["A"].width = 125
lines = [
    ("ملف الصوت الشامل بعد التعديل — الصفوف ١ إلى ٤، كل المواد، الفصلين", "t"),
    ("", None),
    (f"سجّل الآن: {total_now:,} تسجيلاً   ·   مسجّل وجاهز: {rec_now:,}   ·   باقي: {total_now - rec_now:,}", "b"),
    (f"انتظر (لا تسجّل هلّق): {len(wait):,} بطاقة   ·   انلغى (لا تسجّله أبداً): {len(dropped) + dropped_enar:,} سطر", "b"),
    ("", None),
    ("شو تغيّر؟", "b"),
    ("• فيديو كل درس صار فيلم كامل بيشرح الدرس كلّه بقصّة خاصّة فيه (ورقة «٣ فيديو الدرس الجديد»). لهيك جمل الفيديوهات القديمة ووقفاتها انلغت، لا تسجّلها.", None),
    ("• البطاقات (صفحات الشرح بعد الفيديو) عم تتحدّث مع كل فيلم جديد، فمنها اللي بينشال ومنها اللي بيتغيّر. لهيك هي بورقة «انتظر»: لا تسجّلها هلّق.", None),
    (f"• الدروس اللي خلص تجديدها ({n_renewed} لحدّ الآن) جملها كلها بورقتين: «٣ فيديو الدرس الجديد» و«٤ تمارين الدروس المجدّدة»، وجملها القديمة انشالت.", None),
    ("• «من حياتنا العملية» صار إلها عيلة تانية غير عيلة فيديو الدرس: أبو يزن، أم يزن، يزن، جنى، الأستاذ (معلّم رجل)، وأبو خليل البيّاع. كل شخصيّة إلها صوت ثابت بكل الأفلام.", None),
    ("• بعد كل دفعة دروس بخلّصها ببعتلك نسخة محدّثة من هالملف، وبتلاقي الجديد بأوراق ٣ و٤ و«انتظر».", None),
    ("", None),
    ("الألوان والحالة", "b"),
    ("• أخضر «مسجّل» = في تسجيل بشري على المنصّة.   برتقالي «مطلوب» = لسّا ما انسجّل.", None),
    ("• أزرق «صوت آلي مؤقّت» = في صوت آلي (Azure) شغّال هلّق عشان العرض، وتسجيلك بيحلّ محلّه بنفس اسم الملف.", None),
    ("", None),
    ("طريقة التسجيل", "b"),
    ("١. ملف واحد لكل سطر. اسم الملف = «رقم الملف» بالضبط (مثلاً ma4-0007.mp3 أو fm-g4-math-t1-u1-01-place-value-05.mp3). هيك بينربط كل ملف بمكانه تلقائياً.", None),
    ("٢. عمود «الصوت» أو «الشخصيّة» بيحدّد مين بيقرأ، وعمود «النبرة» بيحدّد الإحساس.", None),
    ("٣. الفصحى بتشكيل كامل وبوضوح وبطء مناسب للطفل. اللهجة الأردنيّة طبيعيّة ودافئة كأنها مشهد حقيقي، مش قراءة.", None),
    ("٤. تلاوات القرآن بصوت قارئ متقن (أو من تسجيل قارئ معروف مرخّص)، وما بتنقرأ أي آية ضمن الجمل العاديّة.", None),
    ("٥. ابعثلي الملفّات مضغوطة لكل مادّة أو لكل صف، وأنا بحطّها بمكانها وبحدّث هالقائمة.", None),
    ("", None),
    ("الأوراق", "b"),
    ("• «ملخّص المواد»: لكل صف ومادّة وفصل: كم سطر تسجّل الآن، كم مسجّل، كم بينتظر، كم انلغى.", None),
    ("• «١ سجّل الآن»: الأسئلة والخيارات والقطع والمختبرات وكلمات الإنجليزي. استعمل الفلتر بأوّل سطر لتختار صف أو مادّة.", None),
    ("• «٢ من حياتنا العملية»: كل جمل الأفلام بالعيلة الجديدة، مع الشخصيّة والصوت والنبرة.", None),
    ("• «٣ فيديو الدرس الجديد»: جمل أفلام الدروس الجديدة. عيلة سامي: سامي (ولد 9 سنين)، ليان (بنت 8 سنين)، المعلّمة، الأب، الأم.", None),
    ("• «٤ تمارين الدروس المجدّدة»: أسئلة وبطاقات الدروس اللي خلص تجديدها، وقراءة الأعداد لتمرين «أقرأ بصوتي». كلها فصحى.", None),
    ("• «تلاوات القرآن» و«الأغاني» و«عبارات المديح»: سجّلها الآن.", None),
    ("• «انتظر» و«انلغى»: للعلم فقط.", None),
]
for txt, st in lines:
    ws.append([txt]); c = ws.cell(ws.max_row, 1); c.alignment = Alignment(wrap_text=True, vertical="top")
    if st == "t": c.font = Font(bold=True, size=16, color="1F7A4D")
    elif st == "b": c.font = Font(bold=True, size=13)

def cnt(L, done=None):
    return len(L) if done is None else sum(1 for x in L if x["done"])
ws = wb.create_sheet("ملخّص المواد")
table(ws, ["الصف", "الفصل", "المادّة", "سجّل الآن", "مسجّل", "باقي", "انتظر", "انلغى", "من", "إلى"],
      [[GR[x["g"]], TERM[x["t"]], SUB.get(x["s"], x["s"]), x["n"], x["rec"], x["n"] - x["rec"], x["wait"], x["drop"], x["first"], x["last"]] for x in summary]
      + [["كل الصفوف", "", "من حياتنا العملية", len(films), cnt(films, 1), len(films) - cnt(films, 1), "", "", "", ""],
         ["كل الصفوف", "", "فيديو الدرس الجديد", len(lessonfilm), cnt(lessonfilm, 1), len(lessonfilm) - cnt(lessonfilm, 1), "", "", "", ""],
         ["كل الصفوف", "", "تمارين الدروس المجدّدة", len(newlines), cnt(newlines, 1), len(newlines) - cnt(newlines, 1), "", "", "", ""],
         ["كل الصفوف", "", "تلاوات القرآن + الأغاني + المديح", len(qs) + len(songs) + len(praise), sum(q["done"] for q in qs) + sum(x["done"] for x in songs) + sum(1 for r in praise if has(r[0])), "", "", "", "", ""],
         ["كل الصفوف", "", "شرح الإنجليزي بالعربي", "", "", "", sum(1 for x in enar if x["where"] == "بطاقة"), dropped_enar, "", ""],
         ["المجموع", "", "", total_now, rec_now, total_now - rec_now, len(wait), len(dropped) + dropped_enar, "", ""]],
      [10, 10, 26, 12, 10, 10, 10, 10, 10, 10], fill=lambda i: DONE if i < len(summary) and summary[i]["n"] and summary[i]["rec"] == summary[i]["n"] else None)

ws = wb.create_sheet("١ سجّل الآن")
table(ws, ["رقم الملف", "الصف", "الفصل", "المادّة", "الوحدة", "الدرس", "النص المطلوب قراءته", "اللغة", "الصوت", "النبرة والمشاعر", "ملاحظات النطق", "أين يظهر", "الحالة"],
      [[c["fid"], GR[c["g"]], TERM[c["t"]], SUB.get(c["s"], c["s"]), c["unit"], c["lesson"], c["text"], c["lang"], c["voice"], c["tone"], c["notes"], c["where"], "مسجّل" if c["done"] else "مطلوب"] for c in now],
      [10, 8, 8, 16, 7, 22, 60, 11, 22, 26, 26, 24, 9], fill=lambda i: DONE if now[i]["done"] else TODO)

ws = wb.create_sheet("٢ من حياتنا العملية")
table(ws, ["رقم الملف", "الصف", "الفصل", "المادّة", "الدرس", "الفيلم", "الشخصيّة", "الصوت", "النص المطلوب قراءته", "اللغة", "النبرة والمشاعر", "الحالة"],
      [[x["fid"], GR[x["g"]], TERM[x["t"]], SUB.get(x["s"], x["s"]), x["lesson"], x["film"], x["who"], x["voice"], x["text"], x["lang"], x["tone"], x["st"]] for x in films],
      [34, 8, 8, 16, 24, 22, 14, 34, 60, 18, 26, 12], fill=lambda i: FILL[films[i]["st"]])

ws = wb.create_sheet("٣ فيديو الدرس الجديد")
table(ws, ["رقم الملف", "الصف", "الفصل", "المادّة", "الدرس", "الفيلم", "الشخصيّة", "الصوت", "النص المطلوب قراءته", "اللغة", "النبرة والمشاعر", "الحالة"],
      [[x["fid"], GR[x["g"]], TERM[x["t"]], SUB.get(x["s"], x["s"]), x["lesson"], x["film"], x["who"], x["voice"], x["text"], x["lang"], x["tone"], x["st"]] for x in lessonfilm],
      [34, 8, 8, 16, 24, 22, 14, 34, 60, 18, 26, 12], fill=lambda i: FILL[lessonfilm[i]["st"]])

ws = wb.create_sheet("٤ تمارين الدروس المجدّدة")
table(ws, ["رقم الملف", "الصف", "الفصل", "المادّة", "الدرس", "أين يظهر", "النص المطلوب قراءته", "اللغة", "الصوت", "النبرة", "الحالة"],
      [[x["fid"], GR[x["g"]], TERM[x["t"]], SUB.get(x["s"], x["s"]), x["lesson"], x["where"], x["text"], "لهجة أردنيّة" if JO.search(x["text"]) else "فصحى",
        "المعلّمة (صوت دافئ وواضح)", "قراءة الأعداد ببطء ووضوح" if x["kind"] == "reading" else "تشجيع وسؤال لطيف للطفل" if x["kind"] == "q" else "شرح لطيف قصير", x["st"]] for x in newlines],
      [16, 8, 8, 16, 24, 26, 60, 8, 24, 24, 12], fill=lambda i: FILL[newlines[i]["st"]])

ws = wb.create_sheet("تلاوات القرآن")
table(ws, ["اسم الملف", "السورة", "الآية", "نصّ الآية (الرسم العثماني)", "ملاحظة", "أوّل درس تظهر فيه", "الحالة"],
      [[q["f"], q["sura"], q["aya"], q["text"], q["note"], q["first"], "مسجّل" if q["done"] else "مطلوب"] for q in qs],
      [16, 12, 7, 70, 30, 34, 9], fill=lambda i: DONE if qs[i]["done"] else TODO)

ws = wb.create_sheet("الأغاني")
table(ws, ["اسم الملف", "الصف", "الفصل", "المادّة", "النوع", "الوحدة", "الدرس", "عنوان الأغنية", "المدّة (ثانية)", "الكلمات", "برومبت الموسيقى", "وصف اللحن", "الحالة"],
      [[x["f"], GR[x["g"]], TERM[x["t"]], SUB.get(x["s"], x["s"]), x["kind"], x["unit"], x["lesson"], x["title"], x["dur"], x["lyrics"], x["prompt"], x["tune"], "مسجّل" if x["done"] else "مطلوب"] for x in songs],
      [18, 8, 8, 14, 12, 7, 24, 20, 10, 50, 50, 30, 9], fill=lambda i: DONE if songs[i]["done"] else TODO)

ws = wb.create_sheet("عبارات المديح")
table(ws, ["رقم الملف", "النص", "اللغة", "الصوت", "النبرة", "ملاحظات", "الحالة"],
      [[r[0], r[3], r[4], r[5], r[6], r[7], "مسجّل" if has(r[0]) else "مطلوب"] for r in praise], [12, 30, 14, 26, 30, 40, 9])

ws = wb.create_sheet("انتظر")
table(ws, ["رقم الملف", "الصف", "الفصل", "المادّة", "الدرس", "النص (ممكن يتغيّر)", "أين يظهر", "ليش ننتظر"],
      [[c["fid"], GR[c["g"]], TERM[c["t"]], SUB.get(c["s"], c["s"]), c["lesson"], c["text"], c["where"], "بطاقة بتتحدّث مع فيديو الدرس الجديد"] for c in wait],
      [12, 8, 8, 16, 24, 60, 26, 30], fill=lambda i: GREY)

ws = wb.create_sheet("انلغى")
table(ws, ["رقم الملف", "الصف", "الفصل", "المادّة", "الدرس", "النص", "أين كان", "السبب"],
      [[c["fid"], GR[c["g"]], TERM[c["t"]], SUB.get(c["s"], c["s"]), c["lesson"], c["text"], c["where"],
        "الدرس تجدّد: جمله الجديدة بورقتي ٣ و٤" if c["plan"] == "renewed" else "الفيديو القديم انلغى، بدله فيلم الدرس الجديد"] for c in dropped],
      [12, 8, 8, 16, 24, 60, 26, 34], fill=lambda i: GREY)

path = OUT + "ملف-الصوت-الشامل-بعد-التعديل-الصفوف-١-٤.xlsx"
wb.save(path)
print(path, "now", total_now, "rec", rec_now, "auto", auto_now, "wait", len(wait), "dropped", len(dropped), dropped_enar,
      "films", len(films), "lessonfilm", len(lessonfilm), "newlines", len(newlines), "renewed", renewed)
