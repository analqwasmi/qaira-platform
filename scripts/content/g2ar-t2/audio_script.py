"""Recording script for Grade 2 Arabic, term 2 (same walk and tone rules as g1ar-t1/audio_script.py).

    python3 scripts/content/g2ar-t2/audio_script.py

Writes content/grade2-arabic-t2/audio-script.json and
/mnt/project-files/content/grade2-arabic-t2/audio/سكربت-تسجيل-العربي-الصف-الثاني-الفصل-الثاني.xlsx. Ids are k0001...
Praise/retry clips were recorded with Grade 1, so they are not listed again."""
import os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import audio_script as A

A.D = os.path.abspath(os.path.join(HERE, "../../../content/grade2-arabic-t2")) + "/"
A.OUT = "/mnt/project-files/content/grade2-arabic-t2/audio/"
os.makedirs(A.OUT, exist_ok=True)
A.AGE = "٧"
A.PREFIX, A.FNAME, A.SHARED = "k", "سكربت-تسجيل-العربي-الصف-الثاني-الفصل-الثاني.xlsx", False
t1_kind = A.lesson_kind
A.lesson_kind = lambda title: "story" if title.startswith("أقرأ") else t1_kind(title)
t1_tone = A.tone_for
def tone_for(where, text, reg, kind, *a, **k):
    """A nasheed card inside a reading lesson: its lines are joined with « ... »."""
    if where == "بطاقة" and text.count(" ... ") >= 2:
        return "منشد/ة", "إنشاد إيقاعي مرح للنشيد كاملاً، بلحن واحد ثابت", "كل سطر شطران بينهما «...»: وقفة قصيرة بين الشطرين، ونفَس بين السطور. الطفل رح يردّد وراك."
    return t1_tone(where, text, reg, kind, *a, **k)
A.tone_for = tone_for
A.TITLE = "سكربت تسجيل الصوت — العربيّة لغتي، الصفّ الثاني، الفصل الثاني (٢٥ درساً)"
A.EXTRA_INTRO = [
    ("الصفّ الثاني: الطفل عمره ٧ سنين", True),
    ("• نفس الصوت الدافئ، لكن أسرع شوي من الصفّ الأوّل، وبجمل أطول. القصص أطول، فخلّي فيها تشويق وتلوين بالصوت.", False),
    ("• قصص «أستمع» و«أقرأ» (على شاطئ العقبة، المفرق عروس الصحراء، التطبيق الجديد، قرص الخبز، منصور ورياضة الجمباز، الصبيّ والذئب...): راوٍ دافئ، وكلام الشخصيّات بعد النقطتين (:) بنبرة الشخصيّة: الأب بهدوء وحكمة، الأم بحنان وحزم، الطفل بحماس، الثعلب بصوت ناعم ماكر، الجرو مندفع.", False),
    ("• الأساليب: التعجّب (ما أجملَكَ يا وطني!) بإعجاب، والاستفهام (أتسمحُ لي بالدخول؟) بنبرة سؤال، والنداء (أيّها البطل) بمدّ وحنان، والتوكيد (ذئبٌ!... ذئبٌ!) بصراخ وخوف حقيقيّ.", False),
    ("• الأناشيد الخمسة (الكرك الشمّاء، مع التلفاز، اقرأ... اقرأ، تمارين الصباح، الصدق من الإيمان): كل نشيد ببطاقة وحدة، بلحن مرح ثابت. «الكرك الشمّاء» بفخر، و«تمارين الصباح» بنشاط، و«الصدق من الإيمان» بهدوء ووقار.", False),
    ("• الإملاء المنظور والكلمات المفردة: ببطء ووضوح، مع إظهار التنوين وهمزة القطع (أ، إ) وعدم نطق همزة الوصل في وسط الكلام.", False),
    ("", False),
]
A.main()
