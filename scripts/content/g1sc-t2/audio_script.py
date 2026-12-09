"""Recording script for Grade 1 science, term 2 (same walk and tone rules as g1ar-t1/audio_script.py).

    python3 scripts/content/g1sc-t2/audio_script.py

Clips are s0001...; the virtual labs' lines (intro and every result) are listed like any other line."""
import os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import audio_script as A

A.D = os.path.abspath(os.path.join(HERE, "../../../content/grade1-science-t2")) + "/"
A.OUT = "/mnt/project-files/content/grade1-science-t2/audio/"
os.makedirs(A.OUT, exist_ok=True)
A.PREFIX, A.FNAME, A.SHARED = "s", "سكربت-تسجيل-العلوم-الفصل-الثاني.xlsx", False
A.lesson_kind = lambda title: "lesson"
A.TITLE = "سكربت تسجيل الصوت — العلوم، الصفّ الأوّل، الفصل الثاني (١٢ درساً)"
A.EXTRA_INTRO = [
    ("خاصّ بالعلوم", True),
    ("• سطور «مختبر» هي جمل المختبرات الافتراضيّة: الطفل بيجرّب بنفسه (يدفع سيّارة، يقرّب مغناطيس، يقلّب الفصول…) وبعد كل تجربة بتنقال جملة النتيجة. اقرأها بنبرة اكتشاف وفرح، كأنك بتشاركه الدهشة: «تجاذبَ المغناطيسانِ واقتربا!».", False),
    ("• المصطلحات العلميّة (الكُثبان الرمليّة، شُحّ المياه، التجاذب، التنافر، المادّة الصلبة/السائلة/الغازيّة) اقرأها بوضوح وببطء شوي، لأنّ الطفل بيتعلّمها لأوّل مرّة.", False),
    ("• أسماء الأقطاب N و S تنقرأ «إن» و«إس».", False),
    ("", False),
]
if __name__ == "__main__":
    A.main()
