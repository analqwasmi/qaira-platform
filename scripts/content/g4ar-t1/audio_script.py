"""Recording script for Grade 4 Arabic, term 1 (same walk and tone rules as g1ar-t1/audio_script.py).

    python3 scripts/content/g4ar-t1/audio_script.py

Writes content/grade4-arabic-t1/audio-script.json and
/mnt/project-files/content/grade4-arabic-t1/audio/سكربت-تسجيل-العربي-الصف-الرابع-الفصل-الأول.xlsx. Ids are ar4-0001...
Praise/retry clips were recorded with Grade 1, so they are not listed again."""
import os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import audio_script as A

A.D = os.path.abspath(os.path.join(HERE, "../../../content/grade4-arabic-t1")) + "/"
A.OUT = "/mnt/project-files/content/grade4-arabic-t1/audio/"
os.makedirs(A.OUT, exist_ok=True)
A.AGE = "٩"
A.PREFIX, A.FNAME, A.SHARED = "ar4-", "سكربت-تسجيل-العربي-الصف-الرابع-الفصل-الأول.xlsx", False
t1_kind = A.lesson_kind
A.lesson_kind = lambda title: "story" if title.startswith("أقرأ") else t1_kind(title)
t1_tone = A.tone_for
def tone_for(where, text, reg, kind, *a, **k):
    """A nasheed card inside a reading lesson: its lines are joined with « ... »."""
    if where == "بطاقة" and text.count(" ... ") >= 2:
        return "منشد/ة", "إنشاد إيقاعي مرح للنشيد كاملاً، بلحن واحد ثابت", "كل سطر شطران بينهما «...»: وقفة قصيرة بين الشطرين، ونفَس بين السطور. الطفل رح يردّد وراك."
    return t1_tone(where, text, reg, kind, *a, **k)
A.tone_for = tone_for
A.TITLE = "سكربت تسجيل الصوت — العربيّة لغتي، الصفّ الرابع، الفصل الأوّل (٢٥ درساً)"
A.EXTRA_INTRO = [
    ("الصفّ الرابع: الطفل عمره ٩ سنين", True),
    ("• نفس الصوت الدافئ، بإيقاع طبيعي، وجمل أطول من الصفّ الثالث. النصوص أطول، فخلّي فيها تشويق وتلوين بالصوت.", False),
    ("• قصص «أستمع» و«أقرأ» (إبراهيم والأصنام، نملة سليمان، ركن الهوايات، لوحة طارق، ما هو الوطن؟، الزعتر، صحّتنا في غذائنا، سلمى والقمر، النحل): راوٍ دافئ، وكلام الشخصيّات بعد النقطتين (:) بنبرة الشخصيّة: النملة بصوت صغير حريص، القمر بصوت هادئ حكيم، الجدّة بحنان، طارق بفرح وفخر.", False),
    ("• قصص القرآن (إبراهيم، نوح، سليمان): بوقار وهدوء ومحبّة، مع «عليه السلام» بنبرة احترام. ما في أيّ آية قرآنيّة بالتسجيل.", False),
    ("• السلام الملكيّ: بفخر ووقار، كأنك واقف بالطابور الصباحي.", False),
    ("• الأساليب: الاستفهام بنبرة سؤال، والتعجّب (ما أعظمَ خلقَ الله!) بإعجاب، والنداء (يا مليكَ العرب) بمدّ وحنان، والنفي (لم يكنْ يركضُ مثلَهم) بهدوء.", False),
    ("• الأناشيد الخمسة (قصص القرآن، رياضة المشي، على الأردنّ، الغذاء الصحّيّ، أغنية الشتاء): كل نشيد ببطاقة وحدة، بلحن ثابت ومرح.", False),
    ("• الإملاء والكلمات المفردة: ببطء ووضوح؛ انطق «هذا، ذلك، لكنّ، هؤلاء» بمدّ الألف الملفوظة، والتاء المربوطة هاءً عند الوقف.", False),
    ("", False),
]
A.main()
