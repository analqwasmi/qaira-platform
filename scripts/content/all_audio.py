"""One recording script for grades 1–4 (both terms, all subjects), merged from the per-grade files.

    python3 scripts/content/grade_audio.py 1   (… 2, 3, 4: refresh each grade first)
    python3 scripts/content/all_audio.py

Reads /mnt/project-files/content/audio-master/grade-0N/ملف-الصوت-الكامل-الصف-….xlsx and writes
/mnt/project-files/content/audio-master/ملف-السكريبت-الشامل-الصفوف-١-٤.xlsx: one sheet per subject with a «الصف» column,
the voices summed over the grades, the summary per grade, the shared clips and the Quran list once each.
Clip numbers stay the per-grade ones (g1-00001 …), so a recording named by its number lands in the right lesson."""
import glob
import openpyxl
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter

DIR = "/mnt/project-files/content/audio-master/"
OUT = DIR + "ملف-السكريبت-الشامل-الصفوف-١-٤.xlsx"
GR = {1: "الأول", 2: "الثاني", 3: "الثالث", 4: "الرابع"}
SUBJ = ["العربي", "الرياضيات", "العلوم", "الإسلامية", "الاجتماعيات", "الإنجليزي"]
HEAD = PatternFill("solid", fgColor="2E7D32")
HFONT = Font(bold=True, color="FFFFFF")
WRAP = Alignment(wrap_text=True, vertical="top")


def rows(wb, name):
    return [list(r) for r in wb[name].iter_rows(values_only=True)]


books = {}
for g in GR:
    path = glob.glob(f"{DIR}grade-0{g}/ملف-الصوت-الكامل-الصف-*.xlsx")[0]
    books[g] = openpyxl.load_workbook(path, read_only=True)

out = openpyxl.Workbook()
out.remove(out.active)


def sheet(title, head, data, widths, wrap_cols=()):
    ws = out.create_sheet(title)
    ws.sheet_view.rightToLeft = True
    ws.append(head)
    for c in ws[1]: c.fill, c.font = HEAD, HFONT
    for r in data: ws.append(r)
    for i, w in enumerate(widths, 1): ws.column_dimensions[get_column_letter(i)].width = w
    for col in wrap_cols:
        for (c,) in ws.iter_rows(min_row=2, min_col=col, max_col=col):
            c.alignment = WRAP
    ws.freeze_panes = "A2"
    ws.auto_filter.ref = ws.dimensions
    return ws


# ---------------------------------------------------------------- subject sheets (the script itself)
subj_rows, total = {}, 0
for s in SUBJ:
    head, data = None, []
    for g in GR:
        r = rows(books[g], s)
        head = ["الصف"] + r[0]
        data += [[GR[g]] + x for x in r[1:] if x[0]]
    subj_rows[s] = (head, data)
    total += len(data)

# ---------------------------------------------------------------- voices, summed over the grades
voices = {}
for g in GR:
    for name, where, desc, n, mins in rows(books[g], "الشخصيّات والأصوات")[1:]:
        if not name: continue
        v = voices.setdefault(name, [name, where, desc, 0, 0])
        v[3] += n or 0
        v[4] += mins or 0
minutes = sum(v[4] for v in voices.values())

# ---------------------------------------------------------------- summary per grade
summ = []
for g in GR:
    r = rows(books[g], "الملخّص")
    summ += [[GR[g]] + x for x in r[1:] if x[0] and x[0] != "المجموع"]
num = lambda i: sum((x[i] or 0) for x in summ if isinstance(x[i], (int, float)))
summ.append(["المجموع", "", ""] + [num(i) for i in range(3, len(summ[0]))])

# ---------------------------------------------------------------- shared clips and the Quran, once each
shared, seen = [], set()
for g in GR:
    for x in rows(books[g], "مشترك لكل الدروس")[1:]:
        if x[0] and x[0] not in seen:
            seen.add(x[0]); shared.append(x)
quran, qseen = [], set()
for g in GR:
    name = next((n for n in books[g].sheetnames if n.startswith("القرآن")), None)
    if not name: continue
    for x in rows(books[g], name)[1:]:
        if x[0] and x[0] not in qseen:
            qseen.add(x[0]); quran.append(x)
quran.sort(key=lambda x: str(x[0]))

# ---------------------------------------------------------------- guide
guide = [
    "ملف السكريبت الشامل: الصفوف من الأول للرابع، الفصلين، كل المواد",
    f"فيه كل جملة بتنسمع بالدروس الجديدة: {total:,} مقطع (حوالي {minutes // 60} ساعة و{minutes % 60} دقيقة كلام).",
    "كل مادّة بورقة لحالها، وعمود «الصف» بيقول لأيّ صف. فلتر عمود «الصف» أو «الشخصيّة» عشان تسجّل جزء جزء.",
    "كل درس فيه ٣ أجزاء: «فيديو الدرس» (الشرح كقصّة)، «من حياتنا العملية» (فيلم قصير)، و«البطاقات والتمارين» (الترحيب والأسئلة والخيارات والأنشطة والاختبار).",
    "",
    "كيف تسجّل",
    "١. كل مقطع بملف لحاله، واسم الملف هو «رقم الملف» بالضبط، مثل g1-00001.mp3 أو g4-00123.mp3 (أي صيغة: mp3 أو m4a أو wav).",
    "٢. نفس الشخص لنفس الشخصيّة بكل الصفوف والدروس. شوف ورقة «الشخصيّات والأصوات».",
    "٣. مكان هادي، نفس المايك ونفس البُعد عنه، نصّ ثانية سكوت قبل وبعد، بدون موسيقى أو مؤثّرات.",
    "٤. اقرأ النصّ متل ما هو. عمود «النبرة والإحساس» بيقول كيف، وعمود «ملاحظات اللفظ» فيه تنبيهات اللفظ (الأرقام، الفراغات، الكلمات الإنجليزيّة).",
    "٥. الأفلام حوار طبيعي مش قراءة: الشخصيّات بتحكي أردني، والراوية بتقرأ بالفصحى لمّا عمود «اللغة» بيقول «فصحى».",
    "٦. ممنوع تسجيل أي آية قرآنيّة ضمن هالجمل. الآيات بصوت القارئ (ورقة «القرآن الكريم» اختياريّة).",
    "",
    "كيف تبعت التسجيلات",
    "ارفع الملفّات بالثريد (لو كثيرة، اضغطها zip). بحطّ كل ملف بمكانه تلقائياً حسب رقمه، وبوحّد مستوى الصوت وبقصّ السكوت الزايد.",
    "مش لازم تخلّص الكل مرّة وحدة: ابعت على دفعات (مثلاً صف صف أو مادّة مادّة). اللي ما انسجّل بيضلّ يشتغل بالصوت الآلي لحدّ ما يوصل تسجيله.",
    "",
    "الأولويّة المقترحة",
    "١) «فيديو الدرس» لأنه الشرح الأساسي، بعدين ٢) «البطاقات والتمارين»، بعدين ٣) «من حياتنا العملية».",
    "",
    "عمود الحالة",
    "مطلوب: ما إله صوت لسّا.  صوت آلي مؤقّت: في صوت آلي، وتسجيلك بيحلّ محلّه.  مسجّل: وصل تسجيله.  أعِد التسجيل: النصّ تغيّر بعد ما انسجّل.",
    "",
    "ملاحظة: الجملة المكرّرة مكتوبة مرّة وحدة بكل صف، بأوّل مكان بتظهر فيه، وعمود «تتكرّر» بيقول بكم مكان بتنسمع.",
]
ws = out.create_sheet("اقرأني أوّلاً")
ws.sheet_view.rightToLeft = True
ws.column_dimensions["A"].width = 140
for line in guide:
    ws.append([line])
for c in (ws["A1"], ws["A6"], ws["A14"], ws["A18"], ws["A21"]): c.font = Font(bold=True, size=13 if c.row > 1 else 15)
for (c,) in ws.iter_rows(min_row=2): c.alignment = WRAP

sheet("الشخصيّات والأصوات", ["الشخصيّة", "وين بتظهر", "وصف الصوت", "عدد المقاطع", "دقائق تقريباً"],
      list(voices.values()), [22, 30, 70, 14, 14], wrap_cols=(3,))
sheet("الملخّص", ["الصف"] + rows(books[1], "الملخّص")[0], summ, [10, 20, 10, 8, 12, 16, 18, 12, 10, 16, 10, 14])
for s in SUBJ:
    head, data = subj_rows[s]
    sheet(s, head, data, [8, 11, 8, 22, 30, 18, 22, 14, 14, 60, 34, 26, 8, 12], wrap_cols=(10, 11))
sheet("مشترك لكل الدروس", rows(books[1], "مشترك لكل الدروس")[0], shared, [12, 16, 12, 40, 30, 30, 12], wrap_cols=(4,))
qname = next(n for n in books[1].sheetnames if n.startswith("القرآن"))
sheet(qname, rows(books[1], qname)[0], quran, [12, 16, 8, 70, 12], wrap_cols=(4,))

out.save(OUT)
print(OUT)
print("clips", total, "minutes", minutes, {s: len(subj_rows[s][1]) for s in SUBJ}, "shared", len(shared), "quran", len(quran))
