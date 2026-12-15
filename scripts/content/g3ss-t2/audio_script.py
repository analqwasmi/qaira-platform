"""Recording script for Grade 3 social studies, term 2 (same walk and tone rules as g1ar-t1/audio_script.py).

    python3 scripts/content/g3ss-t2/audio_script.py

Clips are v0001...; the interactive activities' lines (intro and every result) are listed like any other line."""
import os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import audio_script as A

A.D = os.path.abspath(os.path.join(HERE, "../../../content/grade3-social-t2")) + "/"
A.OUT = "/mnt/project-files/content/grade3-social-t2/audio/"
os.makedirs(A.OUT, exist_ok=True)
A.AGE = "٨"
A.PREFIX, A.FNAME, A.SHARED = "v", "سكربت-تسجيل-الاجتماعيات-الصف-الثالث-الفصل-الثاني.xlsx", False
A.lesson_kind = lambda title: "lesson"
A.TITLE = "سكربت تسجيل الصوت — الدراسات الاجتماعيّة، الصفّ الثالث، الفصل الثاني (٩ دروس)"
A.EXTRA_INTRO = [
    ("خاصّ بالدراسات الاجتماعيّة", True),
    ("• سطور «نشاط» هي جمل الأنشطة التفاعليّة: الطفل بيرتّب مراحل التجارة ورحلة الحليب والقمح على خطّ زمني، بيتسوّق بعشر دنانير كمستهلك ذكي، بيستكشف معالم سطح الأرض بصورة، بيحوّل سلوكات بتضرّ البيئة لسلوكات إيجابيّة، بيحطّ صور على الجهات الثمانية، وبيلمس عناصر الخريطة والمواقع الأثريّة على خريطة الأردنّ. بعد كل حركة صحيحة بتنقال جملة قصيرة: اقرأها بنبرة تشجيع دافية وواضحة.", False),
    ("• جمل الخطأ («فكّرْ مرّةً أخرى…») وجمل السلع غير الضروريّة («…أؤجّلُها») بنبرة لطيفة مشجّعة، بدون أي لوم.", False),
    ("• جمل الوطن (البحر الميّت، وادي رم، خليج العقبة، البترا، جرش، قلعة الكرك، صُنع في الأردنّ) اقرأها بفخر واعتزاز هادئ.", False),
    ("• جمل «أنا حارس البيئة» بعد كل إصلاح بنبرة فرح وارتياح، كأن البيئة رجعت تتنفّس.", False),
    ("• الكلمات الإنجليزيّة في بطاقات المفاهيم (Trade, Production, Map…) تنقرأ بنطق إنجليزيّ واضح.", False),
    ("• جمل خطّ الزمن («أوّلاً… ثمّ… وأخيراً…») اقرأها كأنك بتحكي حكاية، بإيقاع متدرّج.", False),
    ("", False),
]
A.main()
