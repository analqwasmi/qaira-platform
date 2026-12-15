"""Recording script for Grade 4 science, term 2 (same walk and tone rules as g1ar-t1/audio_script.py).

    python3 scripts/content/g4sc-t2/audio_script.py

Clips are x0001...; the virtual labs' lines (intro and every result) are listed like any other line."""
import os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import audio_script as A

A.D = os.path.abspath(os.path.join(HERE, "../../../content/grade4-science-t2")) + "/"
A.OUT = "/mnt/project-files/content/grade4-science-t2/audio/"
os.makedirs(A.OUT, exist_ok=True)
A.AGE = "٩"
A.PREFIX, A.FNAME, A.SHARED = "x", "سكربت-تسجيل-العلوم-الصف-الرابع-الفصل-الثاني.xlsx", False
A.lesson_kind = lambda title: "lesson"
A.TITLE = "سكربت تسجيل الصوت — العلوم، الصفّ الرابع، الفصل الثاني (١٥ درساً)"
A.EXTRA_INTRO = [
    ("خاصّ بالعلوم", True),
    ("• سطور «مختبر» هي جمل المختبرات الافتراضيّة: الطفل بيجرّب بنفسه (يمرّر ضوء الشمعة من ثقوب الأقراص، يشوف الانعكاس عن المراية والجدار، يحرّك الشمس ويشوف الظل يطول ويقصر، يدوّر الأرض ويحرّكها حول الشمس، يدفع صناديق ويسقّط كرة، يركّب دارة كهربائيّة ويجرّب المواد الموصلة والعازلة، ويشغّل دورة الماء) وبعد كل تجربة بتنقال جملة النتيجة. اقرأها بنبرة اكتشاف وفرح، كأنك بتشاركه الدهشة.", False),
    ("• المصطلحات العلميّة (الانعكاس المنتظم وغير المنتظم، شبه الشفّافة، المعتمة، محور الأرض، الدورة اليوميّة والسنويّة، المدار، الاحتكاك، الجاذبيّة الأرضيّة، طاقة الوضع، التيّار الكهربائيّ، الدارة المغلقة والمفتوحة، الموادّ الموصلة والعازلة، الوقود الأحفوريّ، المياه الجوفيّة، التكاثف) اقرأها بوضوح وببطء شوي، لأنّ الطفل بيتعلّمها لأوّل مرّة.", False),
    ("• جمل السلامة مع الكهرباء بنبرة هادئة وواضحة تطمّن الطفل، مش مخيفة ولا وعظيّة.", False),
    ("• الوحدات: h تنقرأ «ساعة»، cm «سنتيمتر»، g «غرام»، mg/l «ملّيغرام لكلّ لتر». LED تنقرأ «ليد». الكسور مثل ٣ من ٤ تنقرأ «ثلاثة من أربعة».", False),
    ("", False),
]
A.main()
