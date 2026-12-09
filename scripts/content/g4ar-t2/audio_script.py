"""Recording script for Grade 4 Arabic, term 2 (same walk and tone rules as g1ar-t1/audio_script.py).

    python3 scripts/content/g4ar-t2/audio_script.py

Writes content/grade4-arabic-t2/audio-script.json and
/mnt/project-files/content/grade4-arabic-t2/audio/سكربت-تسجيل-العربي-الصف-الرابع-الفصل-الثاني.xlsx. Ids are l0001...
Praise/retry clips were recorded with Grade 1, so they are not listed again."""
import os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import audio_script as A

A.D = os.path.abspath(os.path.join(HERE, "../../../content/grade4-arabic-t2")) + "/"
A.OUT = "/mnt/project-files/content/grade4-arabic-t2/audio/"
os.makedirs(A.OUT, exist_ok=True)
A.AGE = "٩"
A.PREFIX, A.FNAME, A.SHARED = "l", "سكربت-تسجيل-العربي-الصف-الرابع-الفصل-الثاني.xlsx", False
t1_kind = A.lesson_kind
A.lesson_kind = lambda title: "story" if title.startswith("أقرأ") else t1_kind(title)
t1_tone = A.tone_for
def tone_for(where, text, reg, kind, *a, **k):
    """A nasheed card inside a reading lesson: its lines are joined with « ... »."""
    if where == "بطاقة" and text.count(" ... ") >= 2:
        return "منشد/ة", "إنشاد إيقاعي مرح للنشيد كاملاً، بلحن واحد ثابت", "كل سطر شطران بينهما «...»: وقفة قصيرة بين الشطرين، ونفَس بين السطور. الطفل رح يردّد وراك."
    return t1_tone(where, text, reg, kind, *a, **k)
A.tone_for = tone_for
A.TITLE = "سكربت تسجيل الصوت — العربيّة لغتي، الصفّ الرابع، الفصل الثاني (٢٥ درساً)"
A.EXTRA_INTRO = [
    ("الصفّ الرابع: الطفل عمره ٩ سنين", True),
    ("• نفس الصوت الدافئ المرح، بإيقاع طبيعيّ أسرع قليلاً من الصفّ الثالث. النصوص أطول وفيها حوار كثير، فلوّن الصوت لكل شخصيّة.", False),
    ("• القصص: صديق صالح، شهبندر التجّار، الصداقة الثمينة، أروع صديقين، هكذا تحرّكت سناء (بإعجاب بالإرادة)، زياد فوق جبل النورس، أشعب ومرق البطّ، جحا وحميره العشرة، مسرحيّة «جحا العادل» (لكلّ شخصيّة صوتها: جحا، التاجر، الفقير)، البطّتان والسلحفاة، الأسد والفأر، الحصان والذئب، الفيل المغرور، كيس قماش، تعلّم لغة جديدة (بلسان لينا: خجل ثم دهشة وفرح)، الأخطبوط المدهش (بفضول علميّ).", False),
    ("• الطرائف (أشعب وجحا): بخفّة ظلّ وضحكة خفيفة، ووقفة قبل المفارقة.", False),
    ("• الأساليب: التعجّب (ما أذكى الأخطبوط!) بإعجاب، النداء بمدّ، الاستفهام بنبرة سؤال، الأمر بحزم لطيف، النفي (ما، لا) بهدوء.", False),
    ("• الأناشيد: الصديق، بنت الأمل، جحا، أصدقاء البيئة، وكلّ نشيد ببطاقة واحدة بلحن ثابت.", False),
    ("• لا توجد آيات قرآنيّة مسجّلة بصوت الراوي؛ تظهر نصّاً فقط.", False),
    ("• الإملاء والكلمات المفردة: ببطء ووضوح، مع إظهار التاء المربوطة والهمزة المتطرّفة والتنوين، وعدم نطق الألف الفارقة.", False),
    ("", False),
]
if __name__ == "__main__":
    A.main()
