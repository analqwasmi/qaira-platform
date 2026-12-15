"""Recording script for Grade 3 Arabic, term 1 (same walk and tone rules as g1ar-t1/audio_script.py).

    python3 scripts/content/g3ar-t1/audio_script.py

Writes content/grade3-arabic-t1/audio-script.json and
/mnt/project-files/content/grade3-arabic-t1/audio/سكربت-تسجيل-العربي-الصف-الثالث-الفصل-الأول.xlsx. Ids are ar3-0001...
Praise/retry clips were recorded with Grade 1, so they are not listed again."""
import os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import audio_script as A

A.D = os.path.abspath(os.path.join(HERE, "../../../content/grade3-arabic-t1")) + "/"
A.OUT = "/mnt/project-files/content/grade3-arabic-t1/audio/"
os.makedirs(A.OUT, exist_ok=True)
A.AGE = "٨"
A.PREFIX, A.FNAME, A.SHARED = "ar3-", "سكربت-تسجيل-العربي-الصف-الثالث-الفصل-الأول.xlsx", False
t1_kind = A.lesson_kind
A.lesson_kind = lambda title: "story" if title.startswith("أقرأ") else t1_kind(title)
t1_tone = A.tone_for
def tone_for(where, text, reg, kind, *a, **k):
    """A nasheed card inside a reading lesson: its lines are joined with « ... »."""
    if where == "بطاقة" and text.count(" ... ") >= 2:
        return "منشد/ة", "إنشاد إيقاعي مرح للنشيد كاملاً، بلحن واحد ثابت", "كل سطر شطران بينهما «...»: وقفة قصيرة بين الشطرين، ونفَس بين السطور. الطفل رح يردّد وراك."
    return t1_tone(where, text, reg, kind, *a, **k)
A.tone_for = tone_for
A.TITLE = "سكربت تسجيل الصوت — العربيّة لغتي، الصفّ الثالث، الفصل الأوّل (٢٥ درساً)"
A.EXTRA_INTRO = [
    ("الصفّ الثالث: الطفل عمره ٨ سنين", True),
    ("• نفس الصوت الدافئ، بإيقاع طبيعي أسرع من الصفّ الثاني، وبجمل أطول. القصص أطول، فخلّي فيها تشويق وتلوين بالصوت.", False),
    ("• قصص «أستمع» و«أقرأ» (صاحب الجنّتين، حوت يونس، حلم على تلّ حسبان، برقش الكنز العظيم، في الريف الجميل، شاحنة الخير، بنك من نوع خاصّ، إيمان رائدة الفضاء، أحلام تطير): راوٍ دافئ، وكلام الشخصيّات بعد النقطتين (:) بنبرة الشخصيّة: الغنيّ بتكبّر ثمّ بندم، الحوت بصوت عميق ودود، عبير بحماس ثمّ بحزن ثمّ بعزيمة، القمر بحكمة، الفرخ حبّوب بصوت صغير خائف.", False),
    ("• قصص القرآن (صاحب الجنّتين، نجاة موسى، حوت يونس): بوقار وهدوء ومحبّة، مع «عليه السلام» بنبرة احترام. ما في أيّ آية قرآنيّة بالتسجيل.", False),
    ("• الأساليب: الاستفهام (لماذا ابتلعتُه؟) بنبرة سؤال، والتعجّب (ما أروعَ هذا الكنز!) بإعجاب، والنداء (أيّها الفتى، يا أخي) بمدّ وحنان، والأمر (تعالَوْا يا رفاقي!) بحماس لطيف.", False),
    ("• الأناشيد الخمسة (أدعوك يا ربّي، أرض الأردنّ، كوكب الأرض، الغذاء، كلّنا نبني): كل نشيد ببطاقة وحدة، بلحن ثابت. «أدعوك يا ربّي» بخشوع وهدوء، والباقي بمرح.", False),
    ("• الإملاء والكلمات المفردة: ببطء ووضوح، مع إظهار اللام القمريّة وتشديد الحرف بعد اللام الشمسيّة، ونطق «هذا، ذلك، لكنّ» بمدّ الألف الملفوظة، وعدم نطق الألف بعد واو الجماعة.", False),
    ("", False),
]
A.main()
