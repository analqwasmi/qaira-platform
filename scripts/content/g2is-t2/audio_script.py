"""Recording script for Grade 2 Islamic studies, term 2 (same walk and tone rules as g1ar-t1/audio_script.py).

    python3 scripts/content/g2is-t2/audio_script.py

Narration clips are r0001...; Quran ayahs are listed on their own sheet for a qualified reciter and are never voiced
by the narrator or the device: files SSSAAA.mp3 (surah, ayah), or the given name for part of an ayah."""
import json, os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import audio_script as A

A.D = os.path.abspath(os.path.join(HERE, "../../../content/grade2-islamic-t2")) + "/"
A.OUT = "/mnt/project-files/content/grade2-islamic-t2/audio/"
os.makedirs(A.OUT, exist_ok=True)
A.AGE = "٧"
A.PREFIX, A.FNAME, A.SHARED = "r", "سكربت-تسجيل-التربية-الإسلامية-الصف-الثاني-الفصل-الثاني.xlsx", False
A.lesson_kind = lambda title: "lesson"
A.TITLE = "سكربت تسجيل الصوت — التربية الإسلاميّة، الصفّ الثاني، الفصل الثاني (١٢ درساً)"
A.EXTRA_INTRO = [
    ("الصفّ الثاني: الطفل عمره ٧ سنين", True),
    ("• نفس الصوت الدافئ المرح، أسرع شوي من الصفّ الأوّل. التحيّات والمديح باللهجة الأردنيّة، والشرح بالفصحى الواضحة.", False),
    ("خاصّ بالتربية الإسلاميّة", True),
    ("• ورقة «تلاوات القرآن الكريم»: الآيات لا يقرأها الراوي أبداً. يسجّلها قارئ متقن برواية حفص عن عاصم، بتلاوة «المعلّم» البطيئة الواضحة (مثل تلاوة الشيخ الحصري المعلّم)، آية في كل ملف، واسم الملف مكتوب بالجدول (مثلاً 110001.mp3 = سورة النصر، الآية ١).", False),
    ("• سور هذا الفصل: النصر، وقريش، والمسد، والماعون، وآيات مقتبسة من الغاشية والنساء وإبراهيم والقلم والزمر. الملفّ اللي آخره -p هو جزء من الآية فقط: من أوّل النصّ المكتوب لآخره.", False),
    ("• الطفل بيسمع الآية وبيردّدها وراء القارئ، فخلّي التلاوة بطيئة ومجوّدة، مع وقفة واضحة بآخر الآية.", False),
    ("• الرمز ﷺ اقرأه كاملاً: «صلّى اللهُ عليهِ وسلّم» بخشوع وحبّ. وعند ذكر الصحابة «رضيَ اللهُ عنه/عنها»، وعند الأنبياء «عليهِ السلام».", False),
    ("• الأحاديث الشريفة (من كان يؤمن بالله واليوم الآخر فلا يؤذِ جاره، إنّ الله يحبّ إذا عمل أحدكم عملاً أن يتقنه، البرّ حسن الخلق، خير الأصحاب عند الله خيرهم لصاحبه): بصوت هادئ ووقور، وبطيء لأنّ الطفل رح يحفظها.", False),
    ("• القصص (زيد وسارة وشجرة العنب، شيرين والأذان، التاجر حسّام، رزان والتلفاز، يوسف وزياد في السباق، مرام وهبة): راوٍ دافئ، وكلام الشخصيّات بعد النقطتين (:) بنبرتها. قصّة أبي لهب بنبرة جادّة غير مخيفة.", False),
    ("• نشيد «صلاتي» بصوت منشد/ة بلحن هادئ مرح، وبيت أحمد شوقي «قُمْ للمعلّمِ...» بإلقاء شعريّ فخور.", False),
    ("", False),
]
NAMES = {110: "النصر", 106: "قريش", 111: "المسد", 107: "الماعون", 88: "الغاشية", 4: "النساء", 14: "إبراهيم", 68: "القلم", 39: "الزمر"}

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
