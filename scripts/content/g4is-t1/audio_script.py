"""Recording script for Grade 4 Islamic studies, term 1 (same walk and tone rules as g1ar-t1/audio_script.py).

    python3 scripts/content/g4is-t1/audio_script.py

Narration clips are is3-0001...; Quran ayahs are listed on their own sheet for a qualified reciter and are never voiced
by the narrator or the device: files SSSAAA.mp3 (surah, ayah), or the given name for part of an ayah."""
import json, os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import audio_script as A

A.D = os.path.abspath(os.path.join(HERE, "../../../content/grade4-islamic-t1")) + "/"
A.OUT = "/mnt/project-files/content/grade4-islamic-t1/audio/"
os.makedirs(A.OUT, exist_ok=True)
A.PREFIX, A.FNAME, A.SHARED = "is4-", "سكربت-تسجيل-التربية-الإسلامية-الصف-الرابع-الفصل-الأول.xlsx", False
A.lesson_kind = lambda title: "lesson"
A.TITLE = "سكربت تسجيل الصوت — التربية الإسلاميّة، الصفّ الرابع، الفصل الأوّل (٢٢ درساً)"
A.AGE = "٩"
A.EXTRA_INTRO = [
    ("خاصّ بالتربية الإسلاميّة", True),
    ("• ورقة «تلاوات القرآن الكريم»: الآيات لا يقرأها الراوي أبداً. يسجّلها قارئ متقن برواية حفص عن عاصم، بتلاوة «المعلّم» البطيئة الواضحة (مثل تلاوة الشيخ الحصري المعلّم)، آية في كل ملف، واسم الملف مكتوب بالجدول (مثلاً 112001.mp3 = سورة الإخلاص، الآية ١).", False),
    ("• الطفل بيسمع الآية وبيردّدها وراء القارئ، فخلّي التلاوة بطيئة ومجوّدة، مع وقفة واضحة بآخر الآية.", False),
    ("• الرمز ﷺ اقرأه كاملاً: «صلّى اللهُ عليهِ وسلّم» بخشوع وحبّ. وعند ذكر الصحابة «رضيَ اللهُ عنه».", False),
    ("• الأحاديث الشريفة («الكلمةُ الطيّبةُ صدقة» و«لا تدخلونَ الجنّةَ حتّى تؤمنوا… أفشوا السلامَ بينَكم») والأدعية (دعاء النوم ودعاء الاستيقاظ) بصوت هادئ ووقور، وبطيء لأنّ الطفل رح يحفظها.", False),
    ("• جمل الأنشطة التفاعليّة (الاستعداد للصلاة، صندوق سيّدنا موسى في النهر، الاستعداد للنوم، تنظيف الطريق) قصيرة: اقرأها بنبرة تشجيع دافية، وجمل التنبيه بلطف بدون لوم.", False),
    ("• آية الكرسيّ (البقرة ٢٥٥) يسجّلها القارئ نفسه مثل باقي الآيات، والراوي ما بيقرأها أبداً.", False),
    ("• الاستعاذة والبسملة بنطق سليم وخشوع، لأنّ الطفل بيتعلّم يقولهن قبل التلاوة.", False),
    ("", False),
]
NAMES = {1: "الفاتحة", 2: "البقرة", 62: "الجمعة", 68: "القلم", 86: "الطارق", 13: "الرعد", 14: "إبراهيم", 15: "الحجر", 16: "النحل", 17: "الإسراء", 24: "النور", 26: "الشعراء", 55: "الرحمن", 96: "العلق", 97: "القدر"}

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
if __name__ == "__main__":
    A.main()
