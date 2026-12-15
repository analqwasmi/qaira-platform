"""Recording script for Grade 2 Arabic, term 1 (same walk and tone rules as g1ar-t1/audio_script.py).

    python3 scripts/content/g2ar-t1/audio_script.py

Writes content/grade2-arabic-t1/audio-script.json and
/mnt/project-files/content/grade2-arabic-t1/audio/سكربت-تسجيل-العربي-الصف-الثاني-الفصل-الأول.xlsx. Ids are ar2-0001...
Praise/retry clips were recorded with Grade 1, so they are not listed again."""
import os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import audio_script as A

A.D = os.path.abspath(os.path.join(HERE, "../../../content/grade2-arabic-t1")) + "/"
A.OUT = "/mnt/project-files/content/grade2-arabic-t1/audio/"
os.makedirs(A.OUT, exist_ok=True)
A.AGE = "٧"
A.PREFIX, A.FNAME, A.SHARED = "ar2-", "سكربت-تسجيل-العربي-الصف-الثاني-الفصل-الأول.xlsx", False
t1_kind = A.lesson_kind
A.lesson_kind = lambda title: "story" if title.startswith("أقرأ") else t1_kind(title)
t1_tone = A.tone_for
def tone_for(where, text, reg, kind, *a, **k):
    """A nasheed card inside a reading lesson: its lines are joined with « ... »."""
    if where == "بطاقة" and text.count(" ... ") >= 2:
        return "منشد/ة", "إنشاد إيقاعي مرح للنشيد كاملاً، بلحن واحد ثابت", "كل سطر شطران بينهما «...»: وقفة قصيرة بين الشطرين، ونفَس بين السطور. الطفل رح يردّد وراك."
    return t1_tone(where, text, reg, kind, *a, **k)
A.tone_for = tone_for
A.TITLE = "سكربت تسجيل الصوت — العربيّة لغتي، الصفّ الثاني، الفصل الأوّل (٢٥ درساً)"
A.EXTRA_INTRO = [
    ("الصفّ الثاني: الطفل عمره ٧ سنين", True),
    ("• نفس الصوت الدافئ، لكن أسرع شوي من الصفّ الأوّل، وبجمل أطول. القصص أطول، فخلّي فيها تشويق وتلوين بالصوت.", False),
    ("• قصص «أستمع» و«أقرأ» (سلمى تعود إلى الوطن، حكايا للوطن، لماذا تغيب الشمس؟، رحلة قطورة، الأرنب النشيط، الغراب وإناء الماء، أحبّ أن أكون، فريق الأحلام، موسى الرضيع، بئر زمزم): راوٍ دافئ، وكلام الشخصيّات بعد النقطتين (:) بنبرة الشخصيّة: الجدّ بهدوء وحكمة، الأم بحنان، الطفل بحماس، السنجاب بمرح ثمّ بخوف، الغراب بإصرار.", False),
    ("• قصص القرآن (موسى الرضيع، رحلة الشتاء والصيف، بئر زمزم): بوقار وهدوء ومحبّة، مع «عليه السلام» بنبرة احترام. ما في أيّ آية قرآنيّة بالتسجيل.", False),
    ("• الأساليب: الاستفهام (كيف نخدمُ الوطن يا جدّي؟) بنبرة سؤال، والنداء (يا صديقاتي) بمدّ وحنان، والنفي (لا يستسلم) بحزم، والتعجّب (ما أطيبَ ماءَ زمزم!) بإعجاب، والنهي (لا تلعبْ في الشارع) بنصيحة لطيفة.", False),
    ("• الأناشيد الخمسة (صباح الخير يا وطني، قطرة الندى، أرنبي الصغير، لكلّ طفل حلم، ناقة صالح): كل نشيد ببطاقة وحدة، بلحن مرح ثابت. «صباح الخير يا وطني» بفخر، و«ناقة صالح» بهدوء.", False),
    ("• الإملاء المنظور والكلمات المفردة: ببطء ووضوح، مع إظهار اللام القمريّة وتشديد الحرف بعد اللام الشمسيّة، وعدم نطق همزة الوصل في وسط الكلام، والوقف على التاء المربوطة هاءً.", False),
    ("", False),
]
A.main()
