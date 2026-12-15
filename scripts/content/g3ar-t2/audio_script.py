"""Recording script for Grade 3 Arabic, term 2 (same walk and tone rules as g1ar-t1/audio_script.py).

    python3 scripts/content/g2ar-t2/audio_script.py

Writes content/grade3-arabic-t2/audio-script.json and
/mnt/project-files/content/grade3-arabic-t2/audio/سكربت-تسجيل-العربي-الصف-الثالث-الفصل-الثاني.xlsx. Ids are c0001...
Praise/retry clips were recorded with Grade 1, so they are not listed again."""
import os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import audio_script as A

A.D = os.path.abspath(os.path.join(HERE, "../../../content/grade3-arabic-t2")) + "/"
A.OUT = "/mnt/project-files/content/grade3-arabic-t2/audio/"
os.makedirs(A.OUT, exist_ok=True)
A.AGE = "٨"
A.PREFIX, A.FNAME, A.SHARED = "c", "سكربت-تسجيل-العربي-الصف-الثالث-الفصل-الثاني.xlsx", False
t1_kind = A.lesson_kind
A.lesson_kind = lambda title: "story" if title.startswith("أقرأ") else t1_kind(title)
t1_tone = A.tone_for
def tone_for(where, text, reg, kind, *a, **k):
    """A nasheed card inside a reading lesson: its lines are joined with « ... »."""
    if where == "بطاقة" and text.count(" ... ") >= 2:
        return "منشد/ة", "إنشاد إيقاعي مرح للنشيد كاملاً، بلحن واحد ثابت", "كل سطر شطران بينهما «...»: وقفة قصيرة بين الشطرين، ونفَس بين السطور. الطفل رح يردّد وراك."
    return t1_tone(where, text, reg, kind, *a, **k)
A.tone_for = tone_for
A.TITLE = "سكربت تسجيل الصوت — العربيّة لغتي، الصفّ الثالث، الفصل الثاني (٢٥ درساً)"
A.EXTRA_INTRO = [
    ("الصفّ الثالث: الطفل عمره ٨ سنين", True),
    ("• نفس الصوت الدافئ المرح، بإيقاع طبيعيّ أسرع من الصفّ الثاني. النصوص أطول وفيها حوار كثير، فلوّن الصوت لكل شخصيّة.", False),
    ("• القصص: سلّة في الحديقة، محمّد الأمين ﷺ (بوقار ومحبّة، وبعد «النبيّ» تُقال «صلّى الله عليه وسلّم» كاملة)، الصدق أمانة، يوم من حياة شرطيّة المرور، عريس في معركة الكرامة (بفخر وإجلال للشهيد)، السناجب الثلاثة، فلونة والجزيرة المجهولة (تشويق وخوف ثم أمل)، الصداقة والصديق، البذرة الكنز، نهر الأردنّ (بلسان النهر: هادئ حنون)، الزراعة على السطح، حيلة ذكيّة، أشعب والسمك، أجرك صوت الدراهم، ذكاء جحا (طرافة وضحكة خفيفة).", False),
    ("• الأساليب: الأمر والنهي (أدِّ الأمانة، لا تخنْ) بحزم لطيف، النفي بهدوء، النداء (يا أطفالي، أيّها البحّارة) بمدّ، التمنّي (ليتَ) بحنين، القسم (واللهِ) بجدّيّة، التعجّب (ما أجملَ!) بإعجاب.", False),
    ("• الأناشيد الخمسة: أنا الفتى الأمين، يا جيشنا يا عربي (بحماس وفخر)، قصص الشعوب، فلنزرع (بنشاط)، وكل نشيد ببطاقة وحدة بلحن ثابت.", False),
    ("• الأحاديث الشريفة تُقرأ بوقار وتمهّل. لا توجد آيات قرآنيّة مسجّلة بصوت الراوي: «اقرأ باسم ربّك» و«يا أيّها الذين آمنوا» تظهر نصّاً فقط.", False),
    ("• الإملاء والكلمات المفردة: ببطء ووضوح، مع إظهار همزة القطع والمدّ، وعدم نطق همزة الوصل والألف الفارقة.", False),
    ("", False),
]
if __name__ == "__main__":
    A.main()
