"""Recording script for Grade 1 science, term 1 (same walk and tone rules as g1ar-t1/audio_script.py).

    python3 scripts/content/g1sc-t1/audio_script.py

Clips are sc1-0001...; the labs' lines are listed like any other line."""
import os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import audio_script as A

A.D = os.path.abspath(os.path.join(HERE, "../../../content/grade1-science-t1")) + "/"
A.OUT = "/mnt/project-files/content/grade1-science-t1/audio/"
os.makedirs(A.OUT, exist_ok=True)
A.PREFIX, A.FNAME, A.SHARED = "sc1-", "سكربت-تسجيل-العلوم-الصف-الأول-الفصل-الأول.xlsx", False
A.lesson_kind = lambda title: "lesson"
A.TITLE = "سكربت تسجيل الصوت — العلوم، الصفّ الأوّل، الفصل الأوّل (١٣ درساً)"
A.EXTRA_INTRO = [
    ("خاصّ بالعلوم", True),
    ("• سطور «مختبر» هي جمل المختبرات: الطفل بيجرّب بإيده (بيبني نبتة، بيغسل إيديه، بيطعم الحيوانات، بيبني سلسلة غذائيّة…) وبعد كل خطوة بتنقال جملة النتيجة. اقرأها بنبرة اكتشاف وفرح.", False),
    ("• المصطلحات (الملامح، المأوى، آكلات العشب، السلسلة الغذائيّة، المحميّة الطبيعيّة) اقرأها بوضوح وببطء شوي.", False),
    ("• أسماء المحميّات: ضانا، برقش، الأزرق، عجلون، الشومري.", False),
    ("", False),
]
if __name__ == "__main__":
    A.main()
