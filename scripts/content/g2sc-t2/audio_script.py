"""Recording script for Grade 2 science, term 2 (same walk and tone rules as g1ar-t1/audio_script.py).

    python3 scripts/content/g2sc-t2/audio_script.py

Clips are t0001...; the virtual labs' lines (intro and every result) are listed like any other line."""
import os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import audio_script as A

A.D = os.path.abspath(os.path.join(HERE, "../../../content/grade2-science-t2")) + "/"
A.OUT = "/mnt/project-files/content/grade2-science-t2/audio/"
os.makedirs(A.OUT, exist_ok=True)
A.AGE = "٧"
A.PREFIX, A.FNAME, A.SHARED = "t", "سكربت-تسجيل-العلوم-الصف-الثاني-الفصل-الثاني.xlsx", False
A.lesson_kind = lambda title: "lesson"
A.TITLE = "سكربت تسجيل الصوت — العلوم، الصفّ الثاني، الفصل الثاني (١٠ دروس)"
A.EXTRA_INTRO = [
    ("خاصّ بالعلوم", True),
    ("• سطور «مختبر» هي جمل المختبرات الافتراضيّة: الطفل بيجرّب بنفسه (يلمس القلب فينبض، يطرق الطبل، يحطّ مادّة قدّام المصباح، يسخّن الجليد…) وبعد كل تجربة بتنقال جملة النتيجة. اقرأها بنبرة اكتشاف وفرح، كأنك بتشاركه الدهشة.", False),
    ("• المصطلحات العلميّة (الهضم، الاهتزاز، الصوت الرفيع والغليظ، الجسم الشفّاف والمعتم، الكتلة، الحجم، الانصهار، التبخّر، التكاثف، التجمّد، الموصل والعازل) اقرأها بوضوح وببطء شوي، لأنّ الطفل بيتعلّمها لأوّل مرّة.", False),
    ("• جمل العادات الصحّيّة (غسل اليدين، شرب الماء، النوم الكافي) بنبرة دافئة ومشجّعة، مش وعظيّة.", False),
    ("• درجات الحرارة تنقرأ بالكلمات: «مئة درجة سيلسيوس»، «خمس درجات تحت الصفر».", False),
    ("", False),
]
A.main()
