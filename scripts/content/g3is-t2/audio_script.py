"""Recording script for Grade 3 Islamic studies, term 2 (same walk and tone rules as g1ar-t1/audio_script.py).

    python3 scripts/content/g3is-t2/audio_script.py

Narration clips are h0001...; Quran ayahs are listed on their own sheet for a qualified reciter and are never voiced
by the narrator or the device: files SSSAAA.mp3 (surah, ayah), or the given name for part of an ayah."""
import json, os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import audio_script as A

A.D = os.path.abspath(os.path.join(HERE, "../../../content/grade3-islamic-t2")) + "/"
A.OUT = "/mnt/project-files/content/grade3-islamic-t2/audio/"
os.makedirs(A.OUT, exist_ok=True)
A.AGE = "٨"
A.PREFIX, A.FNAME, A.SHARED = "h", "سكربت-تسجيل-التربية-الإسلامية-الصف-الثالث-الفصل-الثاني.xlsx", False
A.lesson_kind = lambda title: "lesson"
A.TITLE = "سكربت تسجيل الصوت — التربية الإسلاميّة، الصفّ الثالث، الفصل الثاني (١٢ درساً)"
A.EXTRA_INTRO = [
    ("الصفّ الثالث: الطفل عمره ٨ سنين", True),
    ("• نفس الصوت الدافئ المرح، بإيقاع طبيعي أسرع شوي من الصفّ الثاني. التحيّات والمديح باللهجة الأردنيّة، والشرح بالفصحى الواضحة.", False),
    ("خاصّ بالتربية الإسلاميّة", True),
    ("• ورقة «تلاوات القرآن الكريم»: الآيات لا يقرأها الراوي أبداً. يسجّلها قارئ متقن برواية حفص عن عاصم، بتلاوة «المعلّم» البطيئة الواضحة (مثل تلاوة الشيخ الحصري المعلّم)، آية في كل ملف، واسم الملف مكتوب بالجدول (مثلاً 087001.mp3 = سورة الأعلى، الآية ١).", False),
    ("• سور هذا الفصل: الأعلى، والشمس، وآيات مقتبسة من العنكبوت وطه والعلق والإسراء والأعراف والنساء. الملفّ اللي آخره -p هو جزء من الآية فقط: من أوّل النصّ المكتوب لآخره.", False),
    ("• الطفل بيسمع الآية وبيردّدها وراء القارئ، فخلّي التلاوة بطيئة ومجوّدة، مع وقفة واضحة بآخر الآية.", False),
    ("• الرمز ﷺ اقرأه كاملاً: «صلّى اللهُ عليهِ وسلّم» بخشوع وحبّ. وعند ذكر الصحابة «رضيَ اللهُ عنه/عنها»، وعند الأنبياء «عليهِ السلام».", False),
    ("• الأحاديث الشريفة (من دلّ على خير فله مثل أجر فاعله، تبسّمك في وجه أخيك لك صدقة، وإذا استنصحك فانصح له): بصوت هادئ ووقور، وبطيء لأنّ الطفل رح يحفظها.", False),
    ("• القصص والحوارات (تسنيم وصندوق الصدقات، قوم ثمود وناقة سيّدنا صالح، السابقون إلى الإسلام، قصّة إسلام سيّدنا حمزة، حوار المعلّمة مع ليث ونداء وزينب وأمير وسلمى): راوٍ دافئ، وكلام الشخصيّات بعد النقطتين (:) بنبرتها. قصّة ثمود وغزوة أُحد بنبرة جادّة غير مخيفة، وقول حمزة «أتشتم محمّداً وأنا على دينه؟» بقوّة وحماس.", False),
    ("", False),
]
NAMES = {87: "الأعلى", 91: "الشمس", 29: "العنكبوت", 20: "طه", 96: "العلق", 17: "الإسراء", 7: "الأعراف", 4: "النساء"}

def quran_sheet(wb, table):
    m = json.load(open(A.D + "manifest.json"))
    files = sorted(m, key=lambda f: (m[f]["unit_no"], m[f]["lesson_no"]))
    seen = {}
    for f in files:
        for s in json.load(open(A.D + f + ".json"))["steps"]:
            ays = s["ayahs"] if s["type"] == "quran" else s["q"]["ayahs"] if s["type"] == "question" and s["q"]["type"] == "recite" else []
            for a in ays:
                name = a.get("audio") or f"{a['s']:03d}{a['a']:03d}"
                if name not in seen:
                    seen[name] = (name + ".mp3", NAMES[a["s"]], a["a"], a["text"], "جزء من الآية فقط: من بداية النصّ المكتوب إلى نهايته" if a.get("audio") else "الآية كاملة",
                                  f"{m[f]['unit_no']}.{m[f]['lesson_no']} {m[f]['title']}")
    rows = sorted(seen.values(), key=lambda r: r[0])
    ws = wb.create_sheet("تلاوات القرآن الكريم", 1)
    table(ws, [("اسم الملف", 14), ("السورة", 12), ("الآية", 8), ("نصّ الآية (الرسم العثماني)", 60), ("ملاحظة", 30), ("أوّل درس تظهر فيه", 30)], rows)
    print(len(rows), "Quran recitation files")
A.EXTRA_SHEETS = [quran_sheet]
A.main()
