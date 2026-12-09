"""Recording script for Grade 2 social studies, term 1 (same walk and tone rules as g1ar-t1/audio_script.py).

    python3 scripts/content/g1ss-t1/audio_script.py

Clips are ss2-0001...; the interactive activities' lines (intro and every result) are listed like any other line."""
import os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import audio_script as A

A.D = os.path.abspath(os.path.join(HERE, "../../../content/grade3-social-t1")) + "/"
A.OUT = "/mnt/project-files/content/grade3-social-t1/audio/"
os.makedirs(A.OUT, exist_ok=True)
A.PREFIX, A.FNAME, A.SHARED = "ss3-", "سكربت-تسجيل-الاجتماعيات-الصف-الثالث-الفصل-الأول.xlsx", False
A.lesson_kind = lambda title: "lesson"
A.TITLE = "سكربت تسجيل الصوت — الدراسات الاجتماعيّة، الصفّ الثالث، الفصل الأوّل (١٠ دروس)"
A.EXTRA_INTRO = [
    ("خاصّ بالدراسات الاجتماعيّة", True),
    ("• سطور «نشاط» هي جمل الأنشطة التفاعليّة: الطفل بيرتّب غرفته، بيرمي النفايات بحاوية إعادة التدوير الصحيحة، بيسكّر الحنفيّة ويطفي الضو ويركّب لوح شمسي، بيرسم علم الأردن، وبيصنّف بطاقات. بعد كل حركة صحيحة بتنقال جملة قصيرة: اقرأها بنبرة تشجيع دافية.", False),
    ("• جمل الخطأ والتنبيه («انتظرْ…»، «فكّرْ مرّةً أخرى…») بنبرة لطيفة، بدون أي لوم.", False),
    ("• جمل الوطن والعلم وجلالة الملك عبد الله الثاني ابن الحسين وسموّ وليّ العهد الأمير الحسين اقرأها بفخر واعتزاز هادئ.", False),
    ("• الكلمات الإنجليزيّة في بطاقات المفاهيم (Duty, Responsibility, Opinion…) تنقرأ بنطق إنجليزيّ واضح.", False),
    ("", False),
]
if __name__ == "__main__": A.main()
