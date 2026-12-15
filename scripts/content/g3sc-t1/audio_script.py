"""Recording script for Grade 3 science, term 1 (same walk and tone rules as g1ar-t1/audio_script.py).

    python3 scripts/content/g3sc-t1/audio_script.py

Clips are sc3-0001...; the labs' lines are listed like any other line."""
import os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import audio_script as A

A.D = os.path.abspath(os.path.join(HERE, "../../../content/grade3-science-t1")) + "/"
A.OUT = "/mnt/project-files/content/grade3-science-t1/audio/"
os.makedirs(A.OUT, exist_ok=True)
A.PREFIX, A.FNAME, A.SHARED = "sc3-", "سكربت-تسجيل-العلوم-الصف-الثالث-الفصل-الأول.xlsx", False
A.lesson_kind = lambda title: "lesson"
A.TITLE = "سكربت تسجيل الصوت — العلوم، الصفّ الثالث، الفصل الأوّل (١٠ دروس)"
A.EXTRA_INTRO = [
    ("خاصّ بالعلوم", True),
    ("• سطور «مختبر» هي جمل المختبرات: الطفل بيجرّب بإيده (بيرتّب دورة حياة الدجاجة، بيرسم شبكة غذائية، بيسكب ماء، بيوزن بميزان الكفّتين، بيهزّ الغربال، بيعلّق أشياء بالميزان النابضي، بيحرّك السيسو، بيرفع العلم بالبكرة) وبعد كل خطوة بتنقال جملة النتيجة. اقرأها بنبرة اكتشاف وفرح.", False),
    ("• المصطلحات (دورة الحياة، السلوك الفطريّ، السلوك المتعلَّم، النظام البيئيّ، المنتجات، المستهلكات، المحلِّلات، الكتلة، المخلوط المتجانس، الجاذبيّة الأرضيّة، الوزن، نيوتن، الرافعة، البكرة، البرغي) اقرأها بوضوح وببطء شوي.", False),
    ("• الوحدات: g تُقرأ «غرام»، kg «كيلوغرام»، mL «مليلتر»، N «نيوتن».", False),
    ("", False),
]
if __name__ == "__main__":
    A.main()
