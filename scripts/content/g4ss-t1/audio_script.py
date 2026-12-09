"""Recording script for Grade 4 social studies, term 1 (same walk and tone rules as g1ar-t1/audio_script.py).

    python3 scripts/content/g1ss-t1/audio_script.py

Clips are ss2-0001...; the interactive activities' lines (intro and every result) are listed like any other line."""
import os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import audio_script as A

A.D = os.path.abspath(os.path.join(HERE, "../../../content/grade4-social-t1")) + "/"
A.OUT = "/mnt/project-files/content/grade4-social-t1/audio/"
os.makedirs(A.OUT, exist_ok=True)
A.PREFIX, A.FNAME, A.SHARED = "ss4-", "سكربت-تسجيل-الاجتماعيات-الصف-الرابع-الفصل-الأول.xlsx", False
A.lesson_kind = lambda title: "lesson"
A.TITLE = "سكربت تسجيل الصوت — الدراسات الاجتماعيّة، الصفّ الرابع، الفصل الأوّل (١٥ درساً)"
A.EXTRA_INTRO = [
    ("خاصّ بالدراسات الاجتماعيّة", True),
    ("• سطور «نشاط» هي جمل الأنشطة التفاعليّة: الطفل بيسحب الممالك القديمة لعواصمها على الخريطة، بيرتّب أحداث على خطّ الزمن، بيلبّس الجدّ والجدّة الأزياء الشعبيّة، بيحرث ويسقي الحقول، بيضوّي المدينة بالطاقة الشمسيّة والرياح، بيوصّل الحيوانات لمحميّاتها، وبيصنّف بطاقات. بعد كل حركة صحيحة بتنقال جملة قصيرة: اقرأها بنبرة تشجيع دافية.", False),
    ("• جمل الخطأ والتنبيه («انتظرْ…»، «فكّرْ مرّةً أخرى…») بنبرة لطيفة، بدون أي لوم.", False),
    ("• جمل الوطن والعلم وجلالة الملك عبد الله الثاني ابن الحسين وسموّ وليّ العهد الأمير الحسين اقرأها بفخر واعتزاز هادئ. وكذلك أسماء ملوك الأردنّ ومعارك الجيش العربيّ (اللطرون، باب الواد، الكرامة) والشهداء.", False),
    ("• الكلمات الإنجليزيّة في بطاقات المفاهيم (Duty, Responsibility, Opinion…) تنقرأ بنطق إنجليزيّ واضح.", False),
    ("", False),
]
if __name__ == "__main__": A.main()
