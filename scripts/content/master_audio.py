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

recorded = set()
for p in glob.glob(f"{ROOT}/public/lessons/**/*.mp3", recursive=True):
    recorded.add(os.path.basename(p))
def has(fid):
    return f"{fid}.mp3" in recorded or f"{fid}.wav" in recorded or fid in recorded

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
WHO = {"dad": ("الأب", "رجل أردني دافئ، 35–45 سنة، لهجة أردنيّة طبيعيّة"),
       "mom": ("الأم", "امرأة أردنيّة دافئة وحنونة، 30–40 سنة"),
       "teacher": ("المعلّمة", "معلّمة صوتها واضح ولطيف، 30 سنة تقريباً"),
       "boy": ("سامي", "ولد عمره 9 سنين تقريباً، حيوي ومرح"),
       "girl": ("ليان", "بنت عمرها 8 سنين تقريباً، ذكيّة وفرحانة"),
       "seller": ("البيّاع", "رجل أكبر سنّاً، 50–60 سنة، ودود وبشوش")}
EMO_RE = re.compile(r"[\U0001F000-\U0001FFFF☀-➿⬀-⯿️‍♪]")
def lesson_files(d):
    for f in sorted(os.listdir(d)):
        if f.endswith(".json") and os.path.exists(os.path.join(d, f[:-5] + ".sql")): yield f
def title_of(les):
    a = [s for s in les["steps"] if s["type"] in ("anim", "film")]
    return (a[0].get("title", "") if a else les.get("title", "")).replace("فيديو الدرس: ", "").replace("فيديو: ", "").replace("Video: ", "")

films = []
for d in sorted(glob.glob(CONTENT + "grade*-*-t*/")):
    m = re.search(r"grade(\d)-(\w+)-t(\d)/$", d)
    if not m: continue
    g, s, t = int(m[1]), m[2], int(m[3])
    for f in lesson_files(d):
        les = json.load(open(d + f))
        for st in les["steps"]:
            if st["type"] not in ("life", "film"): continue   # «من حياتنا العملية» and the lesson film itself
            shots = st["shots"]
            for i, sh in enumerate(shots):
                if not sh.get("say"): continue
                name, voice = WHO.get(sh.get("who"), ("الراوي", "راوٍ دافئ"))
                poses = " ".join(c.get("pose", "") for c in sh.get("cast", []))
                tone = ("سؤال لطيف للطفل، وقفة صغيرة بعده" if sh.get("stop") else
                        "فرح واحتفال، نهاية حلوة" if i == len(shots) - 1 or "cheer" in poses else
                        "حديث طبيعي كأنه مشهد حقيقي، مش قراءة")
                mixed = bool(re.search(r"[A-Za-z]{2,}", sh["say"]))
                films.append(dict(fid=sh.get("id") or f"lf-{g}-{s}-{t}-{f[:-5]}-{i+1:02d}", g=g, s=s, t=t, lesson=title_of(les), film=st.get("title", ""),
                                  who=name, voice=voice, text=sh["say"], tone=tone,
                                  lang="لهجة أردنيّة + كلمات إنجليزيّة (بلكنة إنجليزيّة سليمة)" if mixed else "لهجة أردنيّة"))
for x in films: x["done"] = has(x["fid"])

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
for x in summary:
    x["n"] = sum(1 for c in clips if (c["g"], c["s"], c["t"]) == (x["g"], x["s"], x["t"]))
    x["rec"] = sum(1 for c in clips if (c["g"], c["s"], c["t"]) == (x["g"], x["s"], x["t"]) and c["done"])

key = lambda c: (c["g"], c["t"], ORDER.index(c["s"]) if c["s"] in ORDER else 9)
clips.sort(key=lambda c: (key(c), c["fid"]))
summary.sort(key=key)

# ---------------------------------------------------------------- workbook
wb = openpyxl.Workbook()
RTL = lambda ws: setattr(ws.sheet_view, "rightToLeft", True)
H = Font(bold=True, color="FFFFFF", size=12); HF = PatternFill("solid", fgColor="1F7A4D")
DONE = PatternFill("solid", fgColor="E3F4E8"); TODO = PatternFill("solid", fgColor="FFF4E0")
thin = Border(bottom=Side(style="thin", color="DDDDDD"))
WR = Alignment(wrap_text=True, vertical="top")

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

total = len(clips) + len(films) + len(enar); rec = sum(c["done"] for c in clips) + sum(x["done"] for x in films) + sum(x["done"] for x in enar)
fus = sum(1 for c in clips if c["lang"] and "فصحى" in str(c["lang"])); jo = sum(1 for c in clips if c["lang"] and "لهج" in str(c["lang"])); en = sum(1 for c in clips if c["s"] == "english")

ws = wb.active; ws.title = "اقرأني أوّلاً"; RTL(ws); ws.column_dimensions["A"].width = 120
lines = [
    ("القائمة الشاملة لكل التسجيلات الصوتيّة — الصفوف ١ إلى ٤، كل المواد، الفصلين", "t"),
    ("", None),
    (f"المجموع الآن: {total:,} تسجيلاً   ·   مسجّل وجاهز: {rec:,}   ·   باقي: {total - rec:,}", "b"),
    (f"• جمل أفلام «من حياتنا العملية»: {len(films):,} جملة (ورقة «أفلام من حياتنا العملية»)، لكل شخصيّة صوت ثابت.", None),
    (f"• شرح دروس الإنجليزي صار بالعربي: {len(enar):,} جملة جديدة (ورقة «شرح الإنجليزي بالعربي»). شلنا {obsolete:,} جملة إنجليزيّة قديمة ما عادت مستعملة.", None),
    (f"• شرح الدروس: بالفصحى {fus:,}، باللهجة الأردنيّة {jo:,}، بالإنجليزيّة {en - obsolete:,}. وفوقهم {len(quran)} تلاوة قرآن و{len(songs)} أغنية و{len(praise)} عبارة مديح عامّة.", None),
    ("• الملف فيه كل المواد للصفوف ١–٤ بالفصلين الأوّل والثاني. أرقام ملفّات الفصل الأوّل بتبدأ ببادئة المادّة والصف (مثل ar4- أو ma3-) فما بتتعارض مع الفصل الثاني.", None),
    ("• اللون الأخضر = مسجّل وموجود على المنصّة. البرتقالي = لسّا مطلوب.", None),
    ("", None),
    ("طريقة التسجيل", "b"),
    ("١. ملف واحد لكل سطر. اسم الملف = «رقم الملف» بالضبط (مثلاً t0001.mp3 أو .wav). هيك بينربط كل ملف بمكانه تلقائياً.", None),
    ("٢. عمود «الصوت» بيحدّد مين بيقرأ، وعمود «النبرة والمشاعر» بيحدّد الإحساس. «ملاحظات النطق» مهمّة للأسماء والمصطلحات.", None),
    ("٣. الفصحى بتشكيل كامل وبوضوح وبطء مناسب للطفل. اللهجة الأردنيّة طبيعيّة ودافئة كأنك بتحكي مع طفل.", None),
    ("٤. تلاوات القرآن بصوت قارئ متقن (أو من تسجيل قارئ معروف مرخّص)، وما بتنقرأ أي آية ضمن الجمل العاديّة.", None),
    ("٥. ابعثلي الملفّات مضغوطة لكل مادّة أو لكل صف، وأنا بحطّها بمكانها وبحدّث هالقائمة.", None),
    ("", None),
    ("الأوراق", "b"),
    ("• «ملخّص المواد»: كل صف ومادّة وفصل، كم تسجيل، كم مسجّل، ونطاق أرقام الملفّات.", None),
    ("• «كل التسجيلات»: كل سطر مطلوب، مع الصف والمادّة والفصل. استعمل الفلتر بأوّل سطر لتختار صف أو مادّة أو «باقي».", None),
    ("• «أفلام من حياتنا العملية»: كل جملة بالأفلام، مع الشخصيّة والصوت والنبرة. الأصوات: الأب، الأم، المعلّمة، سامي (ولد 9 سنين)، ليان (بنت 8 سنين)، البيّاع. نفس الشخص بيسجّل نفس الشخصيّة بكل الأفلام.", None),
    ("• «شرح الإنجليزي بالعربي»: الشرح باللهجة الأردنيّة، والكلمات والجمل الإنجليزيّة جوّا السطر بتنقرأ بلكنة إنجليزيّة سليمة.", None),
    ("• «تلاوات القرآن» و«الأغاني» و«عبارات المديح».", None),
]
for txt, st in lines:
    ws.append([txt]); c = ws.cell(ws.max_row, 1); c.alignment = Alignment(wrap_text=True, vertical="top")
    if st == "t": c.font = Font(bold=True, size=16, color="1F7A4D")
    elif st == "b": c.font = Font(bold=True, size=13)

ws = wb.create_sheet("ملخّص المواد")
table(ws, ["الصف", "الفصل", "المادّة", "عدد التسجيلات", "مسجّل", "باقي", "من", "إلى"],
      [[GR[x["g"]], TERM[x["t"]], SUB.get(x["s"], x["s"]), x["n"], x["rec"], x["n"] - x["rec"], x["first"], x["last"]] for x in summary]
      + [["كل الصفوف", "", "أفلام من حياتنا العملية", len(films), sum(x["done"] for x in films), len(films) - sum(x["done"] for x in films), "", ""],
         ["كل الصفوف", "", "شرح الإنجليزي بالعربي", len(enar), 0, len(enar), "", ""],
         ["المجموع", "", "", total, rec, total - rec, "", ""]],
      [10, 10, 22, 14, 10, 10, 10, 10], fill=lambda i: DONE if i < len(summary) and summary[i]["rec"] == summary[i]["n"] else None)

ws = wb.create_sheet("كل التسجيلات")
table(ws, ["رقم الملف", "الصف", "الفصل", "المادّة", "الوحدة", "الدرس", "النص المطلوب قراءته", "اللغة", "الصوت", "النبرة والمشاعر", "ملاحظات النطق", "أين يظهر", "الحالة"],
      [[c["fid"], GR[c["g"]], TERM[c["t"]], SUB.get(c["s"], c["s"]), c["unit"], c["lesson"], c["text"], c["lang"], c["voice"], c["tone"], c["notes"], c["where"], "مسجّل" if c["done"] else "مطلوب"] for c in clips],
      [10, 8, 8, 16, 7, 22, 60, 11, 22, 26, 26, 24, 9], fill=lambda i: DONE if clips[i]["done"] else TODO)

ws = wb.create_sheet("أفلام من حياتنا العملية")
films.sort(key=lambda x: (key(x), x["fid"]))
table(ws, ["رقم الملف", "الصف", "الفصل", "المادّة", "الدرس", "الفيلم", "الشخصيّة", "الصوت", "النص المطلوب قراءته", "اللغة", "النبرة والمشاعر", "الحالة"],
      [[x["fid"], GR[x["g"]], TERM[x["t"]], SUB.get(x["s"], x["s"]), x["lesson"], x["film"], x["who"], x["voice"], x["text"], x["lang"], x["tone"], "مسجّل" if x["done"] else "مطلوب"] for x in films],
      [34, 8, 8, 16, 24, 22, 10, 30, 60, 18, 26, 9], fill=lambda i: DONE if films[i]["done"] else TODO)

ws = wb.create_sheet("شرح الإنجليزي بالعربي")
table(ws, ["رقم الملف", "الصف", "الفصل", "الدرس", "أين يظهر", "النص المطلوب قراءته", "الصوت", "النبرة", "الحالة"],
      [[x["fid"], GR[x["g"]], TERM[x["t"]], x["lesson"], x["where"], x["text"], "المعلّمة: عربي أردني دافئ، والإنجليزي بلكنة سليمة", "شرح لطيف وواضح لطفل، ببطء", "مسجّل" if x["done"] else "مطلوب"] for x in enar],
      [12, 8, 8, 26, 14, 70, 34, 26, 9], fill=lambda i: DONE if enar[i]["done"] else TODO)

ws = wb.create_sheet("تلاوات القرآن")
qs = sorted(quran.values(), key=lambda q: q["f"])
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

path = OUT + "كل-التسجيلات-الصفوف-١-٤-الفصلين.xlsx"
wb.save(path)
print(path, total, rec, len(quran), len(songs), len(praise), "films", len(films), "enar", len(enar), "obsolete", obsolete)
for x in summary: print(x["g"], x["s"], x["t"], x["n"], x["rec"])
