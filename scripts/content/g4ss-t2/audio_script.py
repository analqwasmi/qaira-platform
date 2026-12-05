"""Recording script for Grade 4 social studies, term 2 (same walk and tone rules as g1ar-t1/audio_script.py).

    python3 scripts/content/g4ss-t2/audio_script.py

Clips are y0001...; the interactive activities' lines (intro and every result) are listed like any other line."""
import os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import audio_script as A

A.D = os.path.abspath(os.path.join(HERE, "../../../content/grade4-social-t2")) + "/"
A.OUT = "/mnt/project-files/content/grade4-social-t2/audio/"
os.makedirs(A.OUT, exist_ok=True)
A.AGE = "٩"
A.PREFIX, A.FNAME, A.SHARED = "y", "سكربت-تسجيل-الاجتماعيات-الصف-الرابع-الفصل-الثاني.xlsx", False
A.lesson_kind = lambda title: "lesson"
A.TITLE = "سكربت تسجيل الصوت — الدراسات الاجتماعيّة، الصفّ الرابع، الفصل الثاني (١٣ درساً)"
A.EXTRA_INTRO = [
    ("خاصّ بالدراسات الاجتماعيّة", True),
    ("• سطور «نشاط» هي جمل الأنشطة التفاعليّة: الطفل بيلمس الشمس والكواكب الثمانية، بيدوّر الأرض حوالين حالها وحوالين الشمس ليشوف الليل والنهار والفصول، بيلمس المناطق الحراريّة، بيقلّب بين الخريطة الطبيعيّة والسياسيّة، بيلمس عناصر الخريطة، بيحطّ مدن الأردنّ على الجهات الثمانية، وبيلمس دول بلاد الشام والعراق وشبه الجزيرة العربيّة. بعد كل لمسة بتنقال جملة قصيرة: اقرأها بنبرة تشجيع دافية وواضحة.", False),
    ("• جمل الفضاء والكواكب اقرأها بدهشة وفضول، كأنك بتكتشف الكون مع الطفل.", False),
    ("• جمل الدول العربيّة وعواصمها وحضاراتها اقرأها بفخر واعتزاز هادئ، وانطق أسماء الحضارات والآثار (الأنباط، أوغاريت، تدمر، دلمون، مجان، أم النار، فيلكا، مدائن صالح) بوضوح وتأنٍّ.", False),
    ("• جمل الخطأ («ليس هذا اتّجاهَه…») بنبرة لطيفة مشجّعة، بدون أي لوم.", False),
    ("• الكلمات الإنجليزيّة في بطاقات المفاهيم (Solar System, Thermal Zones, Map, Compass…) تنقرأ بنطق إنجليزيّ واضح.", False),
    ("", False),
]
A.main()
