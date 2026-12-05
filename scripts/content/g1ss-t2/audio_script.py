"""Recording script for Grade 1 social studies, term 2 (same walk and tone rules as g1ar-t1/audio_script.py).

    python3 scripts/content/g1ss-t2/audio_script.py

Clips are j0001...; the interactive activities' lines (intro and every result) are listed like any other line."""
import os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import audio_script as A

A.D = os.path.abspath(os.path.join(HERE, "../../../content/grade1-social-t2")) + "/"
A.OUT = "/mnt/project-files/content/grade1-social-t2/audio/"
os.makedirs(A.OUT, exist_ok=True)
A.PREFIX, A.FNAME, A.SHARED = "j", "سكربت-تسجيل-الاجتماعيات-الفصل-الثاني.xlsx", False
A.lesson_kind = lambda title: "lesson"
A.TITLE = "سكربت تسجيل الصوت — الدراسات الاجتماعيّة، الصفّ الأوّل، الفصل الثاني (١٤ درساً)"
A.EXTRA_INTRO = [
    ("خاصّ بالدراسات الاجتماعيّة", True),
    ("• سطور «نشاط» هي جمل الأنشطة التفاعليّة: الطفل بيرتّب يومه، بيحطّ الأشياء بالجهات، بيلمس خريطة الأردنّ، بيشغّل محطّة الطقس، وبيصنّف بطاقات. بعد كل حركة صحيحة بتنقال جملة قصيرة: اقرأها بنبرة تشجيع دافية وواضحة.", False),
    ("• جمل الخطأ («فكّرْ مرّةً أخرى…») بنبرة لطيفة مشجّعة، بدون أي لوم.", False),
    ("• جمل الوطن (حدود الأردنّ، جبال عجلون، سهول إربد، وادي رم، خليج العقبة، نهر اليرموك، الزيّ التراثيّ) اقرأها بفخر واعتزاز هادئ.", False),
    ("• الكلمات الإنجليزيّة في بطاقات المفاهيم (Time, Weather…) تنقرأ بنطق إنجليزيّ واضح.", False),
    ("", False),
]
if __name__ == "__main__": A.main()
