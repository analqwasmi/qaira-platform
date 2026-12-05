"""Recording script for Grade 3 science, term 2 (same walk and tone rules as g1ar-t1/audio_script.py).

    python3 scripts/content/g3sc-t2/audio_script.py

Clips are u0001...; the virtual labs' lines (intro and every result) are listed like any other line."""
import os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import audio_script as A

A.D = os.path.abspath(os.path.join(HERE, "../../../content/grade3-science-t2")) + "/"
A.OUT = "/mnt/project-files/content/grade3-science-t2/audio/"
os.makedirs(A.OUT, exist_ok=True)
A.AGE = "٨"
A.PREFIX, A.FNAME, A.SHARED = "u", "سكربت-تسجيل-العلوم-الصف-الثالث-الفصل-الثاني.xlsx", False
A.lesson_kind = lambda title: "lesson"
A.TITLE = "سكربت تسجيل الصوت — العلوم، الصفّ الثالث، الفصل الثاني (٩ دروس)"
A.EXTRA_INTRO = [
    ("خاصّ بالعلوم", True),
    ("• سطور «مختبر» هي جمل المختبرات الافتراضيّة: الطفل بيجرّب بنفسه (يشوف جُسيمات المادّة، يوزن التفّاحة بالعيارات، يفصل المخاليط بالمغناطيس والغربال، يكتشف الجبل والوادي، يصنع أحفورة، يعبر الشارع بأمان…) وبعد كل تجربة بتنقال جملة النتيجة. اقرأها بنبرة اكتشاف وفرح، كأنك بتشاركه الدهشة.", False),
    ("• المصطلحات العلميّة (الجُسيمات، الكتلة، المخلوط المتجانس وغير المتجانس، الترشيح، القارّة، الغلاف الجوّيّ، الأحفورة، الآثار الأحفوريّة، الكهرمان، مصادر الخطر، السلوك السليم) اقرأها بوضوح وببطء شوي، لأنّ الطفل بيتعلّمها لأوّل مرّة.", False),
    ("• جمل السلامة (مصادر الخطر، عبور الشارع، الحريق) بنبرة هادئة وواضحة تطمّن الطفل، مش مخيفة ولا وعظيّة.", False),
    ("• الوحدات: g تنقرأ «غرام»، kg «كيلوغرام»، mL «ملّيلتر»، cm «سنتيمتر». GPS تنقرأ بالإنجليزي «جي بي إس».", False),
        ("", False),
]
A.main()
