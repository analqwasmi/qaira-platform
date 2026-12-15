"""Recording script for Grade 2 social studies, term 2 (same walk and tone rules as g1ar-t1/audio_script.py).

    python3 scripts/content/g2ss-t2/audio_script.py

Clips are d0001...; the interactive activities' lines (intro and every result) are listed like any other line."""
import os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import audio_script as A

A.D = os.path.abspath(os.path.join(HERE, "../../../content/grade2-social-t2")) + "/"
A.OUT = "/mnt/project-files/content/grade2-social-t2/audio/"
os.makedirs(A.OUT, exist_ok=True)
A.AGE = "٧"
A.PREFIX, A.FNAME, A.SHARED = "d", "سكربت-تسجيل-الاجتماعيات-الصف-الثاني-الفصل-الثاني.xlsx", False
A.lesson_kind = lambda title: "lesson"
A.TITLE = "سكربت تسجيل الصوت — الدراسات الاجتماعيّة، الصفّ الثاني، الفصل الثاني (١٣ درساً)"
A.EXTRA_INTRO = [
    ("خاصّ بالدراسات الاجتماعيّة", True),
    ("• سطور «نشاط» هي جمل الأنشطة التفاعليّة: الطفل بيرتّب بطاقات على خطّ الزمن (من الأقدم للأحدث)، بيدّخر بالحصّالة، بيوقّف هدر المي والكهربا بالبيت، بيلمس قارّات العالم ومحيطاته، وبيصنّف بطاقات. بعد كل حركة صحيحة بتنقال جملة قصيرة: اقرأها بنبرة تشجيع دافية وواضحة.", False),
    ("• جمل الخطأ («فكّرْ مرّةً أخرى…») بنبرة لطيفة مشجّعة، بدون أي لوم.", False),
    ("• جمل الوطن (إنجازات وطني، صُنع في الأردنّ، جبال عجلون، سهول إربد، وادي رم، البحر الميّت، واحة الأزرق، خليج العقبة) اقرأها بفخر واعتزاز هادئ.", False),
    ("• الكلمات الإنجليزيّة في بطاقات المفاهيم (Evolution, Money, Map…) تنقرأ بنطق إنجليزيّ واضح.", False),
    ("• جمل خطّ الزمن («أوّلاً… ثمّ… وأخيراً…») اقرأها كأنك بتحكي حكاية، بإيقاع متدرّج.", False),
    ("• أسماء العملات (خمسة قروش، ربع دينار، نصف دينار، دينار) بوضوح، وأرقامها بالكلمات.", False),
    ("", False),
]
A.main()
