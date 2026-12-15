"""Recording script for Grade 4 science, term 1 (same walk and tone rules as g1ar-t1/audio_script.py).

    python3 scripts/content/g4sc-t1/audio_script.py

Clips are sc4-0001...; the labs' lines are listed like any other line."""
import os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import audio_script as A

A.D = os.path.abspath(os.path.join(HERE, "../../../content/grade4-science-t1")) + "/"
A.OUT = "/mnt/project-files/content/grade4-science-t1/audio/"
os.makedirs(A.OUT, exist_ok=True)
A.PREFIX, A.FNAME, A.SHARED = "sc4-", "سكربت-تسجيل-العلوم-الصف-الرابع-الفصل-الأول.xlsx", False
A.lesson_kind = lambda title: "lesson"
A.TITLE = "سكربت تسجيل الصوت — العلوم، الصفّ الرابع، الفصل الأوّل (٩ دروس)"
A.EXTRA_INTRO = [
    ("خاصّ بالعلوم", True),
    ("• سطور «مختبر» هي جمل المختبرات: الطفل بيجرّب بإيده (بيمشّي الحيوانات بمفتاح التصنيف، بينقل حبوب اللقاح بالنحلة ويزرع البذرة، بيرتّب دورة حياة الضفدع، بيراقب عفن الخبز، بيوزن بالميزان الإلكتروني وبيغمر حجر بالمخبار، بيذوّب الجليد وبيشعل الشمعة) وبعد كل خطوة بتنقال جملة النتيجة. اقرأها بنبرة اكتشاف وفرح.", False),
    ("• المصطلحات (التصنيف، المملكة، الخليّة، وحيد الخليّة، عديد الخلايا، مفتاح التصنيف، الطلائعيّات، الفطريّات، مغطّاة البذور، معرّاة البذور، المئبر، الميسم، المبيض، التكاثر الخضريّ، الدرنة، البصلة، الافتراس، التنافس، التعايش، التقايض، المحلِّلات، الكتلة، الحجم، التغيّر الفيزيائيّ، التغيّر الكيميائيّ) اقرأها بوضوح وببطء شوي.", False),
    ("• الوحدات: g تُقرأ «غرام»، kg «كيلوغرام»، mL «مليلتر»، سم³ «سنتيمتر مكعّب».", False),
    ("", False),
]
if __name__ == "__main__":
    A.main()
