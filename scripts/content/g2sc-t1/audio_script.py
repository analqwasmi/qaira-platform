"""Recording script for Grade 1 science, term 1 (same walk and tone rules as g1ar-t1/audio_script.py).

    python3 scripts/content/g2sc-t1/audio_script.py

Clips are sc2-0001...; the labs' lines are listed like any other line."""
import os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import audio_script as A

A.D = os.path.abspath(os.path.join(HERE, "../../../content/grade2-science-t1")) + "/"
A.OUT = "/mnt/project-files/content/grade2-science-t1/audio/"
os.makedirs(A.OUT, exist_ok=True)
A.PREFIX, A.FNAME, A.SHARED = "sc2-", "سكربت-تسجيل-العلوم-الصف-الثاني-الفصل-الأول.xlsx", False
A.lesson_kind = lambda title: "lesson"
A.TITLE = "سكربت تسجيل الصوت — العلوم، الصفّ الثاني، الفصل الأوّل (٩ دروس)"
A.EXTRA_INTRO = [
    ("خاصّ بالعلوم", True),
    ("• سطور «مختبر» هي جمل المختبرات: الطفل بيجرّب بإيده (بيزرع عدس، بيدوّر بالعدسة المكبّرة، بينفخ على الرمل، بيبعّد الكرات…) وبعد كل خطوة بتنقال جملة النتيجة. اقرأها بنبرة اكتشاف وفرح.", False),
    ("• المصطلحات (التكاثر، الاستجابة، الوراثة، المأوى، التكيّف، التمويه، التجوية، التعرية) اقرأها بوضوح وببطء شوي.", False),
    ("• أسماء الأماكن: محميّة الشومري، الأزرق، وادي رم، العقبة، وادي الموجب.", False),
    ("", False),
]
if __name__ == "__main__":
    A.main()
