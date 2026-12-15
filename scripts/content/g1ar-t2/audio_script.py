"""Recording script for Grade 1 Arabic, term 2 (same walk and tone rules as g1ar-t1/audio_script.py).

    python3 scripts/content/g1ar-t2/audio_script.py

Writes content/grade1-arabic-t2/audio-script.json and
/mnt/project-files/content/grade1-arabic-t2/audio/سكربت-تسجيل-العربي-الفصل-الثاني.xlsx. Ids are b0001...
Praise/retry clips were recorded with term 1, so they are not listed again."""
import os, re, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import audio_script as A

A.D = os.path.abspath(os.path.join(HERE, "../../../content/grade1-arabic-t2")) + "/"
A.OUT = "/mnt/project-files/content/grade1-arabic-t2/audio/"
os.makedirs(A.OUT, exist_ok=True)
A.PREFIX, A.FNAME, A.SHARED = "b", "سكربت-تسجيل-العربي-الفصل-الثاني.xlsx", False
A.LETTER.update({"خ": "خاء", "ذ": "ذال", "غ": "غين", "ث": "ثاء", "ه": "هاء", "ظ": "ظاء", "ء": "همزة", "أ": "ألِفٌ عليها همزة", "إ": "ألِفٌ تحتها همزة"})
t1_spoken = A.spoken
def spoken(t):
    """A letter form on a tile («خـ»، «ـهـ») is read by the letter's name too."""
    parts = t.strip().split()
    if parts and all(p.replace("ـ", "") in A.LETTER and HARAKA_FREE(p) for p in parts):
        return "، ".join(A.LETTER[p.replace("ـ", "")] for p in parts), True
    return t1_spoken(t)
def HARAKA_FREE(p): return not A.HARAKA.search(p)
A.spoken = spoken
t1_kind = A.lesson_kind
A.lesson_kind = lambda title: "story" if title.startswith("أقرأ") else t1_kind(title)
A.TITLE = "سكربت تسجيل الصوت — العربيّة لغتي، الصفّ الأوّل، الفصل الثاني (٣٦ درساً)"
A.EXTRA_INTRO = [
    ("جديد بالفصل الثاني", True),
    ("• قصص «أقرأ بطلاقة وفهم» (ثوب جدّتي، نجمة من السماء، صديقي الجديد، أدافع عن نفسي): راوٍ دافئ، وكلام الشخصيّات بعد «قال/قالت:» بنبرة الشخصيّة (طفل، طفلة، جدّة، أب، أم). الطفل رح يقلّدك بالقراءة، فاقرأ بطلاقة ووضوح ووقفات صحيحة عند الفواصل.", False),
    ("• أساليب الجمل: التعجّب (ما أجملَ…!) بإعجاب ودهشة، والنداء (يا حنينُ) بمدّ خفيف وحنان، والاستفهام (ماذا…؟) بنبرة سؤال واضحة، والنهي (لا تنسيا…) بحزم لطيف.", False),
    ("• دروس «أكتب»: الإملاء بصوت هادئ وبطيء جداً، كلمة كلمة، مع وضوح الشدّة والتنوين واللام الشمسيّة. في أسئلة «اسمع الكلمة ورتّب مقاطعها» النصّ «اكتب: …» اقرأ الكلمة بوضوح مرّة واحدة بعد وقفة.", False),
    ("• الشدّة: اضغط على الحرف المشدّد بوضوح (جَدْ-دَتِي). اللام الشمسيّة لا تُلفظ (الشَّمْس = أشّمس)، والقمريّة تُلفظ (الْقَمَر).", False),
    ("• الأناشيد الأربعة الجديدة (مدرستي، علم الأردنّ، النجوم، جدّي، كرتي) بلحن مرح وثابت. «علم الأردنّ» بفخر وقوّة، و«النجوم» بهدوء وحلم، و«جدّي» بدفء وحبّ.", False),
    ("", False),
]
if __name__ == "__main__":
    A.main()
