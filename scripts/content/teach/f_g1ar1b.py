"""Grade 1 Arabic, term 1, units 4 and 5 (u1-u3 are in f_g1ar1a.py): lesson films, built like Grade 2 (f_g2ar1.py)
but shorter and simpler, for six-year-olds. Each lesson is its own little story with the twins' family; the talk is
Jordanian, and the lesson's own texts (the stories heard, the picture stories, the nasheeds, the sentences read) are
read in Fusha by the narrator over painted story pictures and book pages (life/ArScenes.tsx, life/ArInsert.tsx). The
letters are shown on the Naskh page (the letter's shapes in their circle), the word spotlight (EnInsert words), the
cards and the syllable tiles (parse), and sounded with their tashkeel: the harakat, the sukun, the long syllables
with the madd letters, the shapes at the start and at the end of a word, cutting a word into syllables and putting
them back together. The texts come from the snapshot g1ar1b_src.json (the lessons' say cards as built), because the
practice after the film removes those cards. After the film: the life film, the book's exercises (tracing, ordering,
filling, choosing), reading the sentences aloud, the games and the quiz; no text pages."""
import json, os, re
from lib import F, Q
from lib import S as _S
from f_g4sc1 import bins, choice, fill, tf
from f_g4en1 import W, CARDS, PATH, SORT
from f_g4ar1 import o, NAR as _NAR, PAGE, PARSE, NASKH, RD, ap

T = "grade1-arabic-t1/"
SRC = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "g1ar1b_src.json")))
DIA = re.compile(r"[ً-ْٰـ]")


def S(*a, fu=False, **k):
    """a shot of the twins' family (fu=True: the line is said in Fusha)"""
    s = _S(*a, **k)
    if fu: s["dialect"] = "fu"
    return s


def NAR(say, bg, items=(), dur=None, **k):
    """a story picture read in Fusha (dur from the length of the text when not given)"""
    return _NAR(say, bg, items, dur=dur or round(len(say.split()) * 0.65 + 3), **k)


def cs(rel, title):
    """the lesson's say cards titled `title` (as built)"""
    out = [s for s in SRC[T + rel] if s["title"] == title]
    assert out, (rel, title)
    return out


def txt(rel, title):
    return [s["text"] for s in cs(rel, title)]


def first(rel, start):
    out = [s for s in SRC[T + rel] if s["title"].startswith(start)]
    assert out, (rel, start)
    return out[0]


def plain(w):
    return re.sub(r"[،,.:؛!؟?«»()]", "", DIA.sub("", w))


def sents(rel, title="أَقْرَأُ الْجُمْلَةَ"):
    """the sentences of a «أقرأ الجملة» card, one per line"""
    return [x.strip() for x in re.split(r"\n|\s{2,}", txt(rel, title)[0]) if x.strip()]


def REP(who, lead, rel, title="أُرَدِّدُ مُنْتَبِهاً", stop=None, set="home", n=None):
    """«أردّد منتبهاً»: the lesson's words in the spotlight, said one by one with their tashkeel"""
    its = [(s.get("e"), s["text"], None) for s in cs(rel, "أُرَدِّدُ مُنْتَبِهاً")][:n]
    return W(who, f"{lead} " + "، ".join(w for _, w, _ in its) + ".", its, title=title, stop=stop, set=set, dur=round(len(its) * 1.9 + 5))


def HAR(who, lead, rel, title, stop=None, set="home"):
    """the letter with fatha, damma and kasra, sounded one by one"""
    a = first(rel, "أَنْطِقُ")["text"].split()
    say = f"{lead} مع الفتحة: {a[0]}، ومع الضمّة: {a[1]}، ومع الكسرة: {a[2]}."
    return PARSE(who, say, [(" ".join(a), ["فتحة", "ضمّة", "كسرة"], [0, 1, 2], None, "🔤")], title=title, stop=stop, set=set, dur=12)


def SUK(who, lead, rel, stop=None, set="home", rows=None):
    """«أميّز الساكن»: a word and its first syllable, the letter quiet under its sukun"""
    rs = rows or [(s["text"].split("←")[0].strip(), s["text"].split("←")[1].strip(), s.get("e")) for s in cs(rel, "أُمَيِّزُ السَّاكِنَ")]
    say = f"{lead} " + "، ".join(f"{a}: {b}" for a, b, _ in rs) + "."
    return PARSE(who, say, [(f"{a} ← {b}", ["", "", "ساكن"], [2], None, e) for a, b, e in rs], title="أُمَيِّزُ السَّاكِنَ", stop=stop, set=set, dur=14)


def MAD(who, lead, rel, stop=None, set="home", letter=None):
    """the long syllables with the madd letters, written in Naskh (writing the letter with the madd letters)"""
    a = first(rel, "الْمَقْطَعُ الطَّوِيلُ")["text"].split()
    return NASKH(who, f"{lead} " + "، ".join(a) + ".", a, title="الْمَقْطَعُ الطَّوِيلُ", letter=letter, stop=stop, set=set, dur=12)


def SENT(rel, letter, title="أَقْرَأُ الْجُمْلَةَ", stop=None, set="home"):
    """the lesson's sentences on a book page, read by the narrator; the words with the letter glow"""
    ls = sents(rel, title)
    hl = sorted({plain(w) for l in ls for w in l.split() if letter in plain(w)})
    return PAGE(" ".join(ls), ls, title="أَقْرَأُ", hl=hl, e="📖", stop=stop, set=set, dur=round(len(" ".join(ls).split()) * 0.8 + 5))


def READ(rel, stem, title="أَقْرَأُ الْجُمْلَةَ"):
    """read the lesson's sentences aloud into the microphone"""
    return RD(f"g1ar1-{stem}-rd", "أقرأُ الجملَ بصوتي", [("📖", l) for l in sents(rel, title)])


def FF(rel, title, shots, practice=None):
    """register the film; inserts get a reading time from the length of what is said"""
    for s in shots:
        if s.get("prop") and s["prop"].get("kind") != "card" and not s.get("dur"):
            s["dur"] = round(max(8, len(s["say"].split()) * 0.5 + 5))
    F(T + rel, title, shots, practice=practice)


# ================================================================== unit 4: رسومي المتحرّكة
# ------------------------------------------------------------------ u4-01 listening: «همسةُ سامي»
# Film night at home: Dad plays a story on the smart screen and Sami keeps whispering to Layan, so they miss a line;
# Dad stops: no side talk while we listen. The story «مغامرة خياليّة» is heard in Fusha over the pictures (the screen,
# the glasses, the magic carpet over the sea, the island); then what was in it, real or imaginary, أنتَ and أنتِ.
P = txt("u4-01-listen.json", "مُغَامَرَةٌ خَيَالِيَّةٌ")
FF("u4-01-listen.json", "همسةُ سامي", [
    S("home", "dad", "الليلة عنّا قصّة حلوة على الشاشة الذكيّة! اقعدوا واسمعوا منيح.", p="dad:point", cam="wide", card=("📺", "مُغَامَرَةٌ خَيَالِيَّةٌ")),
    NAR(P[0], "room", [o("📺", 800, 400, 170, "glow"), o("👦", 650, 620, 100, "pop", a=0.2, n="رَاشِدٌ"), o("👧", 950, 620, 100, "pop", a=0.3, n="جَنَى")], cap="مغامرةٌ خياليّة"),
    S("home", "boy", "(بهمس) ليان... بكرا بنلعب طابة بالحديقة؟", p="boy:point"),
    S("home", "dad", "سامي! وإحنا بنسمع ما بنحكي أحاديث جانبيّة مع اللي جنبنا. فاتكم إشي! منرجع نسمع.", p="dad:point",
      stop=Q("وأنا أستمعُ إلى القصّة:", ["لَا أَتَحَدَّثُ مَعَ مَنْ بِجَانِبِي", "أَهْمِسُ مَعَ مَنْ بِجَانِبِي"], 0, id="g1ar1-u4-01-f1")),
    NAR(P[1], "room", [o("🥽", 650, 420, 120, "pop"), o("🥽", 950, 420, 120, "pop", a=0.15), o("🎬", 800, 260, 100, "glow", a=0.5, n="دَاخِلَ الْفِيلْمِ")]),
    NAR(P[2], "sea", [o("🧔", 500, 330, 130, "fly", to=(900, 300), n="السِّنْدِبَادُ"), o("✨", 520, 420, 80, "fly", to=(920, 390), n="بِسَاطٌ سِحْرِيٌّ"), o("👋", 1150, 300, 80, "pop", a=0.6)]),
    NAR(P[3], "sea", [o("🌊", 800, 680, 170, "sway"), o("🦈", 450, 620, 120, "swim", a=0.3, to=(700, 600)), o("🛶", 1150, 600, 110, "sway", a=0.55, n="قَارِبٌ صَغِيرٌ")],
        stop=Q("ماذا رأى الأصدقاءُ فوقَ البحر؟", ["سَمَكَةَ قِرْشٍ وَقَارِبًا صَغِيرًا", "جَمَلًا فِي الصَّحْرَاءِ"], 0, id="g1ar1-u4-01-f2")),
    NAR(P[4], "beach", [o("🏝️", 800, 520, 170, "pop", n="جَزِيرَةٌ وَسَطَ الْبَحْرِ"), o("💪", 520, 330, 90, "pop", a=0.45, n="أَنْتَ شُجَاعٌ"), o("💡", 1080, 330, 90, "glow", a=0.7, n="أَنْتِ ذَكِيَّةٌ")]),
    NAR(P[5], "room", [o("🥽", 800, 360, 110, "fall", to=(800, 560)), o("😄", 620, 520, 100, "bounce", a=0.4), o("😄", 980, 520, 100, "bounce", a=0.45)]),
    SORT("dad", "في القصّة أحداث حقيقيّة بتصير فعلاً: قعدوا قدّام الشاشة ولبسوا النظّارة. وأحداث خياليّة ما بتصير إلّا بالخيال: بساط بيطير، ونزلوا على جزيرة مع السندباد.",
         [("✅", "حَقِيقِيٌّ"), ("✨", "خَيَالِيٌّ")], [("📺", "جَلَسَا أَمَامَ الشَّاشَةِ", 0), ("🧞", "طَارَ بِسَاطٌ سِحْرِيٌّ", 1), ("🥽", "لَبِسَا النَّظَّارَةَ", 0), ("🏝️", "نَزَلَا مَعَ السِّنْدِبَادِ عَلَى جَزِيرَةٍ", 1)],
         title="حَقِيقِيٌّ أَمْ خَيَالِيٌّ؟", set="home",
         stop=Q("«طارَ السندبادُ على بساطٍ سحريّ». هذا حدثٌ:", ["خَيَالِيٌّ", "حَقِيقِيٌّ"], 0, id="g1ar1-u4-01-f3")),
    CARDS("mom", "وشو كان بالقصّة؟ شاشة عرض ذكيّة، وقارب صغير، وجزيرة وسط البحر، وأمواج عالية صوتها قويّ مش هادي. والسندباد بيحبّ المغامرات: هو مغامر.",
          [("📺", "شَاشَةُ عَرْضٍ ذَكِيَّةٌ"), ("🛶", "قَارِبٌ صَغِيرٌ"), ("🏝️", "جَزِيرَةٌ وَسَطَ الْبَحْرِ"), ("🌊", "أَمْوَاجٌ عَالِيَةٌ"), ("🧔", "السِّنْدِبَادُ مُغَامِرٌ")], title="مَاذَا كَانَ فِي الْقِصَّةِ؟", cols=3, set="home"),
    PARSE("mom", "والسندباد قال لراشد: أَنْتَ شجاع، ولجنى: أَنْتِ ذكيّة. منقول «أَنْتَ» للولد، و«أَنْتِ» للبنت.",
          [("أَنْتَ شُجَاعٌ", ["للولد", ""], [0], None, "👦"), ("أَنْتِ ذَكِيَّةٌ", ["للبنت", ""], [0], None, "👧")], title="أَنْتَ وَأَنْتِ", set="home",
          stop=Q("نقولُ لِلَيَانَ: ___ مُنْتَبِهَةٌ.", ["أَنْتِ", "أَنْتَ"], 0, id="g1ar1-u4-01-f4")),
    S("home", "boy", "ليان، أَنْتِ ذكيّة، ما همستي أبداً!", p="boy:point"),
    S("home", "girl", "وأَنْتَ شجاع يا سامي... بس بعد اليوم بتسمع للآخر! عجبتني المغامرة الخياليّة كثير.", p="girl:cheer boy:cheer"),
], practice=ap(add=[RD("g1ar1-u4-01-rd", "أقولُ بصوتي: أَنْتَ للولد، وأَنْتِ للبنت", [("👦", "أَنْتَ شُجَاعٌ"), ("👧", "أَنْتِ ذَكِيَّةٌ")])]))


# ------------------------------------------------------------------ u4-02 speaking: «الإصبعُ المرفوع»
# In class the teacher shows four pictures of the bear and the bees. Sami shouts his answers without waiting, so the
# teacher shows the rule: raise your hand and wait your turn; then faces that speak (happy, scared, sad). The pictures
# are told in Fusha over the forest and the hive, the class answers and orders them, Layan retells the story with her
# face, and Sami, hand up, tells of a cartoon adventure he saw.
P = [txt("u4-02-speak.json", t)[0] for t in ("الصُّورَةُ الْأُولَى", "الصُّورَةُ الثَّانِيَةُ", "الصُّورَةُ الثَّالِثَةُ", "الصُّورَةُ الرَّابِعَةُ")]
FF("u4-02-speak.json", "الإصبعُ المرفوع", [
    S("class", "teacher", "صباح الخير! اليوم عنّا أربع صور لقصّة الدبّ والنحل. مين بيعرف شو بالصورة الأولى؟", cam="wide", card=("🐻", "الدُّبُّ وَالنَّحْلُ")),
    S("class", "boy", "أنا! أنا! دبّ! دبّ!", p="boy:cheer"),
    S("class", "teacher", "يا سامي، لمّا بدّك تشارك بالنقاش، ارفع إيدك واستنّى دورك. هيك منلتزم بالنظام.", p="teacher:point",
      stop=Q("لأشاركَ في النقاش:", ["أَرْفَعُ يَدِي وَأَنْتَظِرُ دَوْرِي", "أَصْرُخُ قَبْلَ زُمَلَائِي"], 0, id="g1ar1-u4-02-f1")),
    S("class", "boy", "(رافع إيده) طيب... أنا رافع إيدي ومستنّي!", p="boy:hold"),
    NAR(P[0], "forest", [o("🐻", 520, 580, 160, "walk", to=(640, 580)), o("🌳", 1100, 520, 220, "sway"), o("🍯", 1080, 360, 80, "glow", a=0.3, n="خَلِيَّةُ نَحْلٍ"), o("💭", 700, 380, 80, "pop", a=0.6)], set="class", cap="الصورةُ الأولى"),
    NAR(P[1], "hive", [o("🐝", 500, 420, 80, "fly", to=(800, 380)), o("🐝", 450, 520, 70, "fly", a=0.1, to=(760, 480)), o("👑", 1000, 400, 110, "glow", a=0.35, n="الْمَلِكَةُ"), o("🐻", 1250, 620, 90, "pop", a=0.7)], set="class", cap="الصورةُ الثانية"),
    NAR(P[2], "forest", [o("🐻", 800, 580, 160, "shake"), o("🐝", 650, 380, 70, "spin"), o("🐝", 950, 360, 70, "spin", a=0.1), o("😨", 800, 380, 90, "pop", a=0.4)], set="class", cap="الصورةُ الثالثة",
        stop=Q("كيفَ كانَ وجهُ الدبِّ حينَ طارَ النحلُ حولَه؟", ["خَائِفًا 😨", "فَرِحًا 😀"], 0, id="g1ar1-u4-02-f2")),
    NAR(P[3], "forest", [o("🐻", 650, 600, 150, "pop"), o("🙏", 650, 420, 70, "pop", a=0.2), o("🍯", 900, 560, 80, "pop", a=0.5), o("🐝", 1000, 420, 70, "bounce", a=0.55), o("🤝", 820, 330, 90, "glow", a=0.8, n="أَصْدِقَاءُ")], set="class", cap="الصورةُ الرابعة"),
    CARDS("teacher", "وإنتو بتحكوا، خلّوا وجهكم يعبّر: فرحان لمّا صاروا أصحاب، خايف لمّا طار النحل، وزعلان لمّا تعب الدبّ.",
          [("😀", "فَرْحَانُ"), ("😨", "خَائِفٌ"), ("😢", "حَزِينٌ")], title="تَعْبِيرَاتُ الْوَجْهِ"),
    S("class", "girl", "(رافعة إيدها) أستاذة: الدبّ شاف خليّة النحل، وراحت النحلات للملكة. هو بدّه العسل!", p="girl:hold",
      stop=Q("إلى مَن ذهبتِ النحلاتُ؟", ["إِلَى الْمَلِكَةِ", "إِلَى الْبَحْرِ"], 0, id="g1ar1-u4-02-f3")),
    PATH("teacher", "يلّا نرتّب الصور: الدبّ بيشوف الخليّة، النحلات عند الملكة، النحل بيطير حوالين الدبّ، وبالآخر صاروا أصدقاء.",
         [("🍯", "الدبُّ يرى الخليّة"), ("👑", "النحلاتُ عندَ الملكة"), ("🐝", "النحلُ يطيرُ حولَ الدبّ"), ("🤝", "الدبُّ والنحلُ أصدقاء")], title="أُكَوِّنُ قِصَّةً"),
    S("class", "girl", "دوري أحكي القصّة بصوت واضح: الدبّ شاف العسل... 😀 بعدين طار النحل حواليه وخاف كثير! 😨 وآخر إشي اعتذر، وصاروا أصحاب! 😀", p="girl:cheer",
      stop=Q("كيفَ انتهتِ القصّة؟", ["صَارُوا أَصْدِقَاءَ", "تَخَاصَمُوا"], 0, id="g1ar1-u4-02-f4")),
    S("class", "teacher", "رائعة! صوتك واضح ووجهك بيحكي معك. وهلّق مين بيحكيلنا عن مغامرة حلوة شافها برسوم متحرّكة؟", p="teacher:point"),
    S("class", "boy", "(رافع إيده ومستنّي) أنا! شفت كرتون عن ولد طار بصاروخ للقمر، وكان فرحان كثير! 😀", p="boy:cheer girl:cheer"),
], practice=ap(add=[tf("g1ar1-u4-02-tf", "وأنا أتحدّثُ يُعبِّرُ وجهي عن الفرحِ والخوفِ والحزن", True)]))


# ------------------------------------------------------------------ u4-03 the letter ت: «صحنُ الضيوف»
# Mum and the twins fill a plate for the guests in the kitchen: tamr, tuffah, teen, all starting with one sound. Mum
# shows the open ta and its two shapes, the things round us with its sound, the words to repeat, the harakat, the
# sukun and the long syllables; where we write ت and where تـ; Sami's ثلج shows the ta and the tha apart; Dad builds
# words from syllables, and the sentences are read before the guests ring.
R = "u4-03-ta.json"
FF(R, "صحنُ الضيوف", [
    S("home", "mom", "يلّا يا ولاد، ساعدوني بالمطبخ! بدنا نحضّر صحن للضيوف.", p="mom:point", cam="wide", card=("🍽️", "صَحْنُ الضُّيُوفِ")),
    S("home", "girl", "رح أحطّ تَمْر، وتُفّاح، وتِين!", p="girl:hold", card=[("🌴", "تَمْرٌ"), ("🍎", "تُفَّاحٌ"), ("🟢", "تِينٌ")]),
    S("home", "boy", "استنّوا! كلّهم بيبلّشوا بنفس الصوت: تْ... تْ...", p="boy:think"),
    NASKH("mom", "صح! هذا حرف التاء المفتوحة. إله شكلين اثنين: ت، وتـ. اسمعوه: تَمْرٌ، مُتْحَفٌ، بَيْتٌ.", ["تَمْرٌ", "مُتْحَفٌ", "بَيْتٌ"],
          title="حَرْفُ التَّاءِ الْمَفْتُوحَةِ", letter="ت تـ", set="home"),
    CARDS("girl", "وبالمطبخ وحوالينا أشيا كثير فيها صوت التاء: تمر، وتفّاح، وتوت... وحتّى التاج!",
          [("🌴", "تَمْرٌ"), ("🍎", "تُفَّاحٌ"), ("🫐", "تُوتٌ"), ("👑", "تَاجٌ")], title="أَتَعَرَّفُ الْحَرْفَ", cols=4, set="home",
          stop=Q("أيُّ شيءٍ فيه صوتُ التاء؟", ["تِينٌ 🟢", "مَوْزٌ 🍌"], 0, id="g1ar1-u4-03-f1")),
    REP("mom", "ردّدوا ورايا وانتبهوا للتاء:", R),
    HAR("mom", "والتاء بتتغيّر مع الحركات.", R, "أَنْطِقُ التَّاءَ مَعَ الْحَرَكَاتِ",
        stop=Q("اسمعْ: تُ. أيُّ مقطعٍ سمعت؟", ["تَ", "تُ", "تِ"], 1, id="g1ar1-u4-03-f2")),
    SUK("dad", "شو هالريحة الطيّبة؟ وبعرف إشي: لمّا يكون عالتاء سكون، بتسكت التاء:", R),
    MAD("mom", "ومنكتب التاء مع حروف المدّ: الألف والواو والياء، بيصير المقطع طويل:", R, letter="ت تـ",
        stop=Q("أيُّ مقطعٍ طويل؟", ["تَا", "تَ"], 0, id="g1ar1-u4-03-f3")),
    CARDS("mom", "وانتبهوا: بأوّل الكلمة ووسطها منكتب تـ ومنمسك الحرف اللي بعدها: تُفّاحة، زيتون. وبآخر الكلمة منكتب ت: حوت، زيت.",
          [("تـ", "تُفَّاحَةٌ", "أَوَّلَ الْكَلِمَةِ"), ("تـ", "زَيْتُونٌ", "وَسَطَ الْكَلِمَةِ"), ("ت", "حُوتٌ", "آخِرَ الْكَلِمَةِ"), ("ت", "زَيْتٌ", "آخِرَ الْكَلِمَةِ")],
          title="ت أَمْ تـ؟", cols=2, set="home"),
    S("home", "boy", "ماما، والثلج اللي بالفريزر؟ فيه تاء؟", p="boy:hold", card=("❄️", "ثَلْجٌ")),
    CARDS("mom", "لا يا سامي، هذا حرف الثاء! شوف النقاط: التاء فوقها نقطتين، والثاء فوقها تلات نقاط.",
          [("ت", "التَّاءُ", "نُقْطَتَانِ فَوْقَهَا"), ("ث", "الثَّاءُ", "ثَلَاثُ نُقَاطٍ فَوْقَهَا")], title="ت وَ ث", set="home",
          stop=Q("التاءُ تختلفُ عن الثاءِ في:", ["عَدَدِ النِّقَاطِ", "اللَّوْنِ"], 0, id="g1ar1-u4-03-f4")),
    PARSE("dad", "ومنقسّم الكلمة لمقاطع، ومنركّب المقاطع لنصنع كلمة: تِمْـ، سَا، حٌ: تِمْسَاحٌ. تُو، تٌ: تُوتٌ. بُرْ، تُـ، قَا، لٌ: بُرْتُقَالٌ.",
          [("تِمْـ سَا حٌ ← تِمْسَاحٌ", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "🐊"), ("تُو تٌ ← تُوتٌ", ["مقطع", "مقطع", "", ""], [3], None, "🫐"),
           ("بُرْ تُـ قَا لٌ ← بُرْتُقَالٌ", ["مقطع", "مقطع", "مقطع", "مقطع", "", ""], [5], None, "🍊")], title="أَقْرَأُ", set="home"),
    SENT(R, "ت"),
    S("home", "girl", "صحن التمر والتين والتوت جاهز... والجرس رنّ! الضيوف وصلوا!", p="girl:cheer boy:cheer"),
], practice=ap(add=[READ(R, "u4-03")]))


# ------------------------------------------------------------------ u4-04 the letter ة: «حافلةُ المدرسة»
# Dad and the twins wait for the school bus by the traffic light: حافلة، إشارة، شجرة all end in the same sound. Dad
# shows the tied ta, its two shapes, that it comes only at the end of a word, when it stands alone (ة) and when it is
# held (ـة); Sami's ball and their house tell the tied ta from the open one; words built from syllables, the
# sentences read, and the bus comes.
R = "u4-04-ta-marbuta.json"
FF(R, "حافلةُ المدرسة", [
    S("street", "dad", "يلّا نوقف هون جنب الإشارة ونستنّى حافلة المدرسة.", p="dad:point", cam="wide", card=("🚌", "حَافِلَةُ الْمَدْرَسَةِ")),
    S("street", "girl", "بابا: حافلة، إشارة، شجرة... كلّهم آخرهم نفس الصوت!", p="girl:point", card=[("🚌", "حَافِلَةٌ"), ("🚦", "إِشَارَةٌ"), ("🌳", "شَجَرَةٌ")]),
    NASKH("dad", "شاطرة! هاي التاء المربوطة، أخت التاء المفتوحة. إلها شكلين: ة، وـة. وبتيجي بآخر الكلمة بس: فَرَاشَةٌ، سَمَكَةٌ، شَجَرَةٌ.",
          ["فَرَاشَةٌ", "سَمَكَةٌ", "شَجَرَةٌ"], title="التَّاءُ الْمَرْبُوطَةُ", letter="ة ـة", set="street",
          stop=Q("التاءُ المربوطةُ نجدُها:", ["فِي آخِرِ الْكَلِمَةِ فَقَطْ", "فِي أَوَّلِ الْكَلِمَةِ"], 0, id="g1ar1-u4-04-f1")),
    REP("dad", "ردّدوا ورايا، وانتبهوا لآخر الكلمة:", R, set="street",
        stop=Q("أيُّ كلمةٍ تنتهي بتاءٍ مربوطة؟", ["فَرَاشَةٌ 🦋", "قِطَارٌ 🚂"], 0, id="g1ar1-u4-04-f2")),
    W("girl", "وأنا بلفظها بآخر الكلمة: حَافِلَةٌ، صُورَةٌ، حَدِيقَةٌ، دُودَةٌ، حَقِيبَةٌ، فُرْشَاةٌ.",
      [("🚌", "حَافِلَةٌ", None), ("🖼️", "صُورَةٌ", None), ("🏞️", "حَدِيقَةٌ", None), ("🪱", "دُودَةٌ", None), ("🎒", "حَقِيبَةٌ", None), ("🪥", "فُرْشَاةٌ", None)],
      title="أَنْطِقُ التَّاءَ الْمَرْبُوطَةَ", set="street", dur=16),
    CARDS("dad", "وكيف منكتبها؟ بشجرة الراء ما بتمسك اللي بعدها، فمنكتب ة لحالها. وبسمكة الكاف بتمسك اللي بعدها، فمنكتب ـة.",
          [("ة", "شَجَرَةٌ", "بَعْدَ حَرْفٍ لَا يَتَّصِلُ بِمَا بَعْدَهُ"), ("ـة", "سَمَكَةٌ", "بَعْدَ حَرْفٍ يَتَّصِلُ بِهَا")], title="ة أَمْ ـة؟", set="street",
          stop=Q("نكتبُ «وَرْدَ___» بالشكل:", ["ة", "ـة"], 0, id="g1ar1-u4-04-f3")),
    S("street", "boy", "بابا، أنا جايب الكرة! وكرة آخرها متل بيت؟", p="boy:hold", card=[("⚽", "كُرَةٌ"), ("🏠", "بَيْتٌ")]),
    SORT("dad", "لا! بيت آخرها تاء مفتوحة ت، وكرة آخرها تاء مربوطة ة. ونفس الإشي: طالبات ونبات تاء مفتوحة، وفطيرة وحديقة تاء مربوطة.",
         [("ت", "تَاءٌ مَفْتُوحَةٌ"), ("ة", "تَاءٌ مَرْبُوطَةٌ")],
         [("🏠", "بَيْتٌ", 0), ("⚽", "كُرَةٌ", 1), ("👩‍🎓", "طَالِبَاتٌ", 0), ("🥧", "فَطِيرَةٌ", 1), ("🌱", "نَبَاتٌ", 0), ("🏞️", "حَدِيقَةٌ", 1)], title="ت أَمْ ة؟", set="street",
         stop=Q("أيُّ كلمةٍ تنتهي بتاءٍ مفتوحة؟", ["بِنْتٌ", "وَرْدَةٌ"], 0, id="g1ar1-u4-04-f4")),
    PARSE("girl", "ومنركّب المقاطع: صُو، رَ، ةٌ: صُورَةٌ. حَا، فِـ، لَـ، ةٌ: حَافِلَةٌ. مَدْ، رَ، سَـ، ةٌ: مَدْرَسَةٌ.",
          [("صُو رَ ةٌ ← صُورَةٌ", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "🖼️"), ("حَا فِـ لَـ ةٌ ← حَافِلَةٌ", ["مقطع", "مقطع", "مقطع", "مقطع", "", ""], [5], None, "🚌"),
           ("مَدْ رَ سَـ ةٌ ← مَدْرَسَةٌ", ["مقطع", "مقطع", "مقطع", "مقطع", "", ""], [5], None, "🏫")], title="أَقْرَأُ", set="street"),
    SENT(R, "ة", title="أَقْرَأُ الْجُمَلَ", set="street"),
    S("street", "dad", "وهاي الحافلة إجت! حافلة... آخرها تاء مربوطة.", p="dad:point", card=("🚌", "حَافِلَةٌ")),
    S("street", "girl", "مع السلامة يا بابا! رايحين على المدرسة... وكمان آخرها تاء مربوطة!", p="girl:wave boy:cheer"),
], practice=ap(add=[READ(R, "u4-04", "أَقْرَأُ الْجُمَلَ")]))


# ------------------------------------------------------------------ u4-05 the letter ش: «طباشيرُ الحديقة»
# A sunny morning in the park: Sami brought chalk to draw a tree. Layan hears one sound in شمس، عشب، شجرة، طباشير;
# Dad shows the shin and its two shapes, the things in nature with its sound, the words, the harakat, the sukun and
# the long syllables, where ش and where شـ; Sami draws a sin with no dots, and Dad shows the three dots; the words are
# built and the sentences read on the bench.
R = "u4-05-shin.json"
FF(R, "طباشيرُ الحديقة", [
    S("park", "dad", "شو حلو الجوّ! الشمس طالعة، والعشب أخضر.", p="dad:point", cam="wide", card=[("☀️", "شَمْسٌ"), ("🌿", "عُشْبٌ")]),
    S("park", "boy", "وأنا جبت طباشير! بدّي أرسم شجرة على الرصيف.", p="boy:hold", card=("🖍️", "طَبَاشِيرُ")),
    S("park", "girl", "شمس، عشب، شجرة، طباشير... كلّهم فيهم صوت: شْ شْ!", p="girl:think"),
    NASKH("dad", "صح! هذا حرف الشين. إله شكلين اثنين: ش، وشـ. اسمعوه: شَمْسٌ، عُشْبٌ، رِيشٌ.", ["شَمْسٌ", "عُشْبٌ", "رِيشٌ"],
          title="حَرْفُ الشِّينِ", letter="ش شـ", set="park"),
    CARDS("dad", "وبالطبيعة أشيا كثير فيها صوت الشين: الشمس، والشجرة، والعشب، وريش العصافير.",
          [("☀️", "شَمْسٌ"), ("🌳", "شَجَرَةٌ"), ("🌿", "عُشْبٌ"), ("🪶", "رِيشٌ")], title="أَتَعَرَّفُ الْحَرْفَ", cols=4, set="park",
          stop=Q("أيُّ شيءٍ فيه صوتُ الشين؟", ["رِيشٌ 🪶", "صَخْرَةٌ 🪨"], 0, id="g1ar1-u4-05-f1")),
    REP("dad", "ردّدوا ورايا:", R, set="park"),
    HAR("girl", "وأنا بعرف الشين مع الحركات!", R, "أَنْطِقُ الشِّينَ مَعَ الْحَرَكَاتِ", set="park",
        stop=Q("اسمعْ: شِ. أيُّ مقطعٍ سمعت؟", ["شَ", "شُ", "شِ"], 2, id="g1ar1-u4-05-f2")),
    SUK("dad", "ولمّا يكون عالشين سكون:", R, set="park"),
    MAD("dad", "ومنكتب الشين مع حروف المدّ، فبيصير المقطع طويل:", R, set="park", letter="ش شـ",
        stop=Q("أيُّ مقطعٍ طويل؟", ["شُ", "شُو"], 1, id="g1ar1-u4-05-f3")),
    CARDS("dad", "وبأوّل الكلمة ووسطها منكتب شـ: شُرْطِيّ، خَشَب. وبآخرها منكتب ش: عُشّ، خُفّاش.",
          [("شـ", "شُرْطِيٌّ", "أَوَّلَ الْكَلِمَةِ"), ("شـ", "خَشَبٌ", "وَسَطَ الْكَلِمَةِ"), ("ش", "عُشٌّ", "آخِرَ الْكَلِمَةِ"), ("ش", "خُفَّاشٌ", "آخِرَ الْكَلِمَةِ")],
          title="ش أَمْ شـ؟", cols=2, set="park"),
    S("park", "boy", "شوفوا، كتبت شين على الرصيف!", p="boy:point", card=("🖍️", "س")),
    CARDS("girl", "سامي، هذا سين! الشين بتشبه السين، بس فوقها تلات نقاط.",
          [("س", "السِّينُ", "بِلَا نُقَاطٍ"), ("ش", "الشِّينُ", "ثَلَاثُ نُقَاطٍ فَوْقَهَا")], title="س وَ ش", set="park",
          stop=Q("حرفُ الشينِ فوقَه:", ["ثَلَاثُ نُقَاطٍ", "نُقْطَةٌ وَاحِدَةٌ"], 0, id="g1ar1-u4-05-f4")),
    PARSE("dad", "ومنركّب المقاطع: نَـ، شِيـ، دٌ: نَشِيدٌ. شِبْـ، لٌ: شِبْلٌ. مِشْـ، مِـ، شٌ: مِشْمِشٌ.",
          [("نَـ شِيـ دٌ ← نَشِيدٌ", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "🎵"), ("شِبْـ لٌ ← شِبْلٌ", ["مقطع", "مقطع", "", ""], [3], None, "🦁"),
           ("مِشْـ مِـ شٌ ← مِشْمِشٌ", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "🍑")], title="أَقْرَأُ", set="park"),
    SENT(R, "ش", set="park"),
    S("park", "boy", "زدت تلات نقاط... صار شين! ورسمنا شمس وشجرة بالطباشير.", p="boy:cheer girl:cheer"),
], practice=ap(add=[READ(R, "u4-05")]))


# ------------------------------------------------------------------ u4-06 nasheed: «الكرتون بعد الواجب»
# Sami wants his cartoon right away. Mum asks the twins to hear the nasheed «فيلم الكرتون» first (read in Fusha on a
# poem page, two lines at a time, to be repeated aloud), and they talk it over: the cartoon is lovely and makes us
# laugh, we watch it on the television, it does not keep me from my lesson, when we watch we learn, the teddy bear
# sings, Nahool asks about me. Sami does his homework first, then watches, sitting back from the screen.
NS = txt("u4-06-nasheed.json", "النَّشِيدُ كَامِلاً")[0].split("\n")
ROWS = [f"{NS[i]} | {NS[i + 1]}" for i in range(0, len(NS), 2)]


def NSH(rows, title, e="🎵", stop=None, set="home"):
    """the nasheed on a poem page, two halves a row, read by the narrator in Fusha"""
    say = ". ".join(r.replace(" | ", "، ").replace("..", "،") for r in rows) + "."
    return PAGE(say, rows, title=title, look="poem", e=e, stop=stop, set=set, dur=round(len(say.split()) * 0.75 + 4))


FF("u4-06-nasheed.json", "الكرتون بعد الواجب", [
    S("home", "boy", "ماما، بدّي أحضر الكرتون هلّق! هلّق هلّق!", p="boy:cheer", cam="wide", card=("📺", "فِيلْمُ الْكَرْتُونِ")),
    S("home", "mom", "والواجب يا سامي؟ في نشيد حلو اسمه «فيلم الكرتون». اسمعوه، وردّدوا ورا كل سطرين بصوت عالي.", p="mom:point"),
    NSH(ROWS[:3], "أُنْشِدُ: فِيلْمُ الْكَرْتُونِ", e="📺"),
    S("home", "girl", "صح! الكرتون حلو وبيضحّكنا، ومنحضره على التلفزيون.", p="girl:cheer",
      stop=Q("فيلمُ الكرتونِ في النشيد:", ["جَمِيلٌ يُضْحِكُنِي", "مُخِيفٌ يُبْكِينِي"], 0, id="g1ar1-u4-06-f1")),
    S("home", "mom", "بس سمعتوا شو قال؟ «عن درسي لا يشغلني»: يعني الكرتون ما بيلهّيني عن درسي.", p="mom:point",
      stop=Q("«عَنْ دَرْسِي لَا يُشْغِلُنِي» يعني:", ["الْكَرْتُونُ لَا يُلْهِينِي عَنْ دَرْسِي", "أَتْرُكُ دَرْسِي لِأُشَاهِدَ"], 0, id="g1ar1-u4-06-f2")),
    NSH(ROWS[3:], "أُنْشِدُ: فِيلْمُ الْكَرْتُونِ", e="🧸"),
    S("home", "boy", "وفيه دبدوب بيغنّي! والرسم بيتحرّك!", p="boy:cheer", card=("🧸", "الدَّبْدُوبُ يُغَنِّي")),
    CARDS("mom", "وشو كمان بالنشيد؟ الكرتون رسم بيتحرّك، وحين نشاهد نتعلّم، وإذا ما حضرت يوم، نحول بيسأل عنّي.",
          [("📺", "أَحْضُرُهُ فِي التِّلِفِزْيُونِ"), ("🎨", "رَسْمٌ يَتَحَرَّكُ"), ("🧸", "الدَّبْدُوبُ يُغَنِّي"), ("📚", "حِينَ نُشَاهِدُ نَتَعَلَّمُ"), ("🐝", "نَحُولٌ يَسْأَلُ عَنِّي")],
          title="فِي النَّشِيدِ", cols=3, set="home",
          stop=Q("مَن يسألُ عنّي إذا لم أحضرْ يوماً؟", ["نَحُولٌ", "الْأَسَدُ"], 0, id="g1ar1-u4-06-f3")),
    S("home", "girl", "يلّا نردّد مع بعض: ما أحلى فيلم الكرتون... فهو جميل يضحكني!", p="girl:cheer boy:cheer"),
    S("home", "boy", "خلص، بخلّص واجبي أوّل، وبعدين بحضر الكرتون.", p="boy:hold", card=("📚", "الدَّرْسُ أَوَّلًا")),
    S("home", "mom", "برافو! الكرتون حلو، بس الدرس أوّلاً. وبنقعد بعيد عن الشاشة شوي.", p="mom:cheer girl:cheer boy:cheer"),
], practice=ap(add=[RD("g1ar1-u4-06-rd", "أُنشِدُ معَ كلِّ سطرين بصوتي", [("📺", ROWS[0].replace(" | ", "، ")), ("🛋️", ROWS[1].replace(" | ", "، ")), ("🧸", ROWS[4].replace(" | ", "، "))])]))


# ------------------------------------------------------------------ u4-07 tanwin al-fath: «ورقًا للرسم»
# Art lesson: Layan brought paper (وَرَقًا) and Sami drew a crocodile (تِمْسَاحًا). The teacher hears the end of the
# words: two fathas over the last letter, heard as a nun; the alif that is written and not said; the three tanweens
# on one word; Sami's ball (كُرَةً) takes no alif; words built from syllables and the sentences read.
R = "u4-07-tanwin-fath.json"
L7 = sents(R, "أَقْرَأُ الْجُمَلَ")
FF(R, "ورقًا للرسم", [
    S("class", "teacher", "اليوم حصّة رسم! مين جاب ورق؟", p="teacher:wave", cam="wide"),
    S("class", "girl", "أنا يا معلّمتي! جبت وَرَقًا. وسامي رسم تِمْسَاحًا!", p="girl:hold boy:cheer", card=[("📄", "وَرَقًا"), ("🐊", "تِمْسَاحًا")]),
    NASKH("teacher", "سمعتوا آخر الكلمة؟ منعرف تنوين الضمّ وتنوين الكسر، واليوم تنوين الفتح: بيشبه فتحتين فوق الحرف الأخير. وَرَقًا، قَفَصًا، تِمْسَاحًا.",
          ["وَرَقًا", "قَفَصًا", "تِمْسَاحًا"], title="تَنْوِينُ الْفَتْحِ", letter="ـً",
          stop=Q("تنوينُ الفتحِ يشبهُ:", ["فَتْحَتَيْنِ فَوْقَ الْحَرْفِ الْأَخِيرِ", "كَسْرَتَيْنِ تَحْتَ الْحَرْفِ"], 0, id="g1ar1-u4-07-f1")),
    W("teacher", "وتنوين الفتح منسمعه نون: وَرَقًا منقرأها وَرَقَنْ. ثَوْبًا: ثَوْبَنْ. سَعِيدًا: سَعِيدَنْ. نُجُومًا: نُجُومَنْ.",
      [("📄", "وَرَقًا", "وَرَقَنْ"), ("👕", "ثَوْبًا", "ثَوْبَنْ"), ("😊", "سَعِيدًا", "سَعِيدَنْ"), ("⭐", "نُجُومًا", "نُجُومَنْ")],
      title="أُمَيِّزُ صَوْتَ التَّنْوِينِ", dur=16,
      stop=Q("اسمعْ: ثَوْبًا. ماذا نسمعُ في آخرِها؟", ["نُونًا", "مِيمًا"], 0, id="g1ar1-u4-07-f2")),
    CARDS("teacher", "ومع تنوين الفتح بتيجي ألف ما بنلفظها، ومنرسم التنوين على الحرف اللي قبل الألف: قَفَصًا، التنوين على الصاد.",
          [("🐦", "قَفَصًا", "نَقْرَؤُهَا: قَفَصَنْ"), ("ا", "أَلِفٌ لَا تُلْفَظُ", "التَّنْوِينُ عَلَى الْحَرْفِ قَبْلَهَا")], title="أَلِفٌ لَا تُلْفَظُ",
          stop=Q("الألفُ التي تأتي مع تنوينِ الفتح:", ["لَا تُلْفَظُ", "تُلْفَظُ"], 0, id="g1ar1-u4-07-f3")),
    PARSE("boy", "وأنا بعرف التنوين التلاتة: وَرَقٌ بتنوين الضمّ، وَرَقٍ بتنوين الكسر، وَرَقًا بتنوين الفتح!",
          [("وَرَقٌ وَرَقٍ وَرَقًا", ["تنوين ضمّ", "تنوين كسر", "تنوين فتح"], [2], None, "📄")], title="التَّنْوِينُ الثَّلَاثَةُ", dur=12),
    REP("teacher", "ردّدوا ورايا:", R, set="class"),
    S("class", "boy", "معلّمتي، ورسمت كمان كُرَةً... بس ما في ألف بعدها!", p="boy:hold", card=("⚽", "كُرَةً")),
    CARDS("teacher", "صح يا سامي! إذا الكلمة آخرها ألف مقصورة ى، أو تاء مربوطة ة، أو همزة ء، ما منزيد ألف: عَصًا، هُدًى، كُرَةً، لُعْبَةً.",
          [("🦯", "عَصًا", "ى"), ("✨", "هُدًى", "ى"), ("⚽", "كُرَةً", "ة"), ("🪆", "لُعْبَةً", "ة")], title="أَتَذَكَّرُ", cols=4,
          stop=Q("أيُّ كلمةٍ كُتبَ فيها تنوينُ الفتحِ بلا ألف؟", ["لُعْبَةً", "قَلَمًا"], 0, id="g1ar1-u4-07-f4")),
    PARSE("girl", "ومنركّب المقاطع: صَا، بُو، نًا: صَابُونًا، تلات مقاطع. دَفْـ، تَـ، رًا: دَفْتَرًا.",
          [("صَا بُو نًا ← صَابُونًا", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "🧼"), ("دَفْـ تَـ رًا ← دَفْتَرًا", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "📒")],
          title="أَقْرَأُ"),
    PAGE(" ".join(L7), L7, title="أَقْرَأُ", hl=sorted({plain(w) for l in L7 for w in l.split() if "ً" in w}), e="📖", dur=round(len(" ".join(L7).split()) * 0.8 + 5)),
    S("class", "teacher", "برافو! هلّق بتعرفوا التنوين التلاتة: الضمّ والكسر والفتح.", p="teacher:cheer girl:cheer boy:cheer"),
], practice=ap(add=[READ(R, "u4-07", "أَقْرَأُ الْجُمَلَ")]))


# ------------------------------------------------------------------ u4-08 the letter ط: «مطبخُ المطعم»
# The twins visit a restaurant kitchen: the cook (طَبَّاخ) has plates and flour. Layan finds the ta' sound everywhere;
# the cook shows that it has one shape and holds the letter before it and after it, the words, the harakat, the sukun
# and the long syllables; Sami mixes it with a look-alike letter; potatoes (بَطَاطَا) cut into three syllables, words
# built, and the sentences read while the potatoes cook.
R = "u4-08-taa.json"
FF(R, "مطبخُ المطعم", [
    S("shop", "seller", "أهلاً فيكم بمطبخ المطعم! أنا الطبّاخ، وهون الأطباق والطحين.", p="seller:wave", cam="wide",
      card=[("👨‍🍳", "طَبَّاخٌ"), ("🍽️", "أَطْبَاقٌ"), ("🌾", "طَحِينٌ")]),
    S("shop", "girl", "طبّاخ، أطباق، طحين... كلّهم فيهم صوت: طْ طْ!", p="girl:point"),
    NASKH("seller", "صح! هذا حرف الطاء. إله شكل واحد بس: ط. اسمعوه: طَحِينٌ، مِطْرَقَةٌ، مُشْطٌ.", ["طَحِينٌ", "مِطْرَقَةٌ", "مُشْطٌ"],
          title="حَرْفُ الطَّاءِ", letter="ط", set="shop",
          stop=Q("أيُّ شيءٍ في المطبخِ فيه صوتُ الطاء؟", ["أَطْبَاقٌ 🍽️", "مِلْحٌ 🧂"], 0, id="g1ar1-u4-08-f1")),
    REP("seller", "ردّدوا ورايا:", R, set="shop"),
    HAR("boy", "وأنا بعرف الطاء مع الحركات!", R, "أَنْطِقُ الطَّاءَ مَعَ الْحَرَكَاتِ", set="shop",
        stop=Q("اسمعْ: طُ. أيُّ مقطعٍ سمعت؟", ["طَ", "طُ", "طِ"], 1, id="g1ar1-u4-08-f2")),
    SUK("seller", "ولمّا يكون عالطاء سكون:", R, set="shop"),
    MAD("seller", "ومنكتب الطاء مع حروف المدّ، فبيصير المقطع طويل:", R, set="shop", letter="ط",
        stop=Q("أيُّ مقطعٍ طويل؟", ["طِ", "طِي"], 1, id="g1ar1-u4-08-f3")),
    CARDS("seller", "والطاء إلها شكل واحد بأوّل الكلمة ووسطها وآخرها، وبتمسك الحرف اللي قبلها واللي بعدها: طَحِينٌ، مِطْرَقَةٌ، مُشْطٌ.",
          [("ط", "طَحِينٌ", "أَوَّلَ الْكَلِمَةِ"), ("ط", "مِطْرَقَةٌ", "وَسَطَ الْكَلِمَةِ"), ("ط", "مُشْطٌ", "آخِرَ الْكَلِمَةِ")], title="لَهُ شَكْلٌ وَاحِدٌ", set="shop",
          stop=Q("كم شكلاً لحرفِ الطاء؟", ["شَكْلٌ وَاحِدٌ", "شَكْلَانِ"], 0, id="g1ar1-u4-08-f4")),
    S("shop", "boy", "شوفوا، لقيت طاء على علبة الطحين: ظ!", p="boy:point", card=("🌾", "ظ")),
    CARDS("girl", "لا يا سامي، هذا حرف تاني! الطاء ما فوقها نقطة: ط.", [("ط", "الطَّاءُ", "بِلَا نُقْطَةٍ"), ("ظ", "حَرْفٌ آخَرُ", "فَوْقَهُ نُقْطَةٌ")],
          title="أَبْحَثُ عَنِ الطَّاءِ", set="shop"),
    PARSE("seller", "وهاي البطاطا: بَـ، طَا، طَا: تلات مقاطع. ومنركّب: طَ، رِيـ، قٌ: طَرِيقٌ. لَـ، طِيـ، فٌ: لَطِيفٌ. نَـ، شَا، طٌ: نَشَاطٌ.",
          [("بَـ طَا طَا ← بَطَاطَا", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "🥔"), ("طَ رِيـ قٌ ← طَرِيقٌ", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "🛣️"),
           ("لَـ طِيـ فٌ ← لَطِيفٌ", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "😊"), ("نَـ شَا طٌ ← نَشَاطٌ", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "🏃")],
          title="أَقْرَأُ", set="shop", dur=18),
    SENT(R, "ط", set="shop"),
    S("shop", "seller", "والبطاطا استوت! شكراً يا أبطال.", p="seller:hold girl:cheer boy:cheer", card=("🥔", "بَطَاطَا")),
], practice=ap(add=[READ(R, "u4-08")]))


# ------------------------------------------------------------------ u4-09 the letter ج: «رجلُ الثلج»
# Snow in the park: Dad and the twins build a snowman by the bridge and the tree. Layan hears one sound in all three;
# Dad shows the jim and its two shapes, the words, the harakat, the sukun and the long syllables, where ج and where
# جـ; Sami takes a ha' for a jim and Layan shows the dot; the words are built and the sentences read, and the snowman
# gets its hat.
R = "u4-09-jim.json"
FF(R, "رجلُ الثلج", [
    S("park", "dad", "شوفوا الثلج! يلّا نعمل رجل ثلج جنب الجسر.", p="dad:point", cam="wide", card=("☃️", "رَجُلُ الثَّلْجِ")),
    S("park", "girl", "رجل الثلج، والجسر، والشجرة... كلّهم فيهم صوت: جْ جْ!", p="girl:point", card=[("☃️", "رَجُلُ الثَّلْجِ"), ("🌉", "جِسْرٌ"), ("🌲", "شَجَرَةٌ")]),
    NASKH("dad", "صح! هذا حرف الجيم. إله شكلين اثنين: ج، وجـ. اسمعوه: جَمَلٌ، فُجْلٌ، دَرَجٌ.", ["جَمَلٌ", "فُجْلٌ", "دَرَجٌ"],
          title="حَرْفُ الْجِيمِ", letter="ج جـ", set="park",
          stop=Q("أيُّ شيءٍ فيه صوتُ الجيم؟", ["جِسْرٌ 🌉", "مَطَرٌ 🌧️"], 0, id="g1ar1-u4-09-f1")),
    REP("dad", "ردّدوا ورايا:", R, set="park"),
    HAR("girl", "وأنا بعرف الجيم مع الحركات!", R, "أَنْطِقُ الْجِيمَ مَعَ الْحَرَكَاتِ", set="park",
        stop=Q("اسمعْ: جُ. أيُّ مقطعٍ سمعت؟", ["جَ", "جُ", "جِ"], 1, id="g1ar1-u4-09-f2")),
    SUK("dad", "ولمّا يكون عالجيم سكون:", R, set="park"),
    MAD("dad", "ومنكتب الجيم مع حروف المدّ، فبيصير المقطع طويل:", R, set="park", letter="ج جـ",
        stop=Q("أيُّ مقطعٍ طويل؟", ["جَا", "جَ"], 0, id="g1ar1-u4-09-f3")),
    CARDS("dad", "وبأوّل الكلمة ووسطها منكتب جـ: جُبْن، نَجْمَة. وبآخرها منكتب ج: سِيَاج، ثَلْج.",
          [("جـ", "جُبْنٌ", "أَوَّلَ الْكَلِمَةِ"), ("جـ", "نَجْمَةٌ", "وَسَطَ الْكَلِمَةِ"), ("ج", "سِيَاجٌ", "آخِرَ الْكَلِمَةِ"), ("ج", "ثَلْجٌ", "آخِرَ الْكَلِمَةِ")],
          title="ج أَمْ جـ؟", cols=2, set="park"),
    S("park", "boy", "شوفوا، كتبت جيم بالثلج!", p="boy:point", card=("❄️", "ح")),
    CARDS("girl", "سامي، هذا حاء! الجيم بتشبه الحاء، بس الجيم فيها نقطة.", [("ج", "الْجِيمُ", "فِيهِ نُقْطَةٌ"), ("ح", "الْحَاءُ", "بِلَا نُقْطَةٍ")],
          title="ج وَ ح", set="park",
          stop=Q("بِمَ يختلفُ الجيمُ عن الحاء؟", ["الْجِيمُ فِيهِ نُقْطَةٌ", "الْحَاءُ فِيهِ نُقْطَةٌ"], 0, id="g1ar1-u4-09-f4")),
    PARSE("dad", "ومنركّب المقاطع: جَـ، بَـ، لٌ: جَبَلٌ. نُـ، جُو، مٌ: نُجُومٌ. جُبْـ، نٌ: جُبْنٌ. سِـ، رَا، جٌ: سِرَاجٌ.",
          [("جَـ بَـ لٌ ← جَبَلٌ", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "⛰️"), ("نُـ جُو مٌ ← نُجُومٌ", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "✨"),
           ("جُبْـ نٌ ← جُبْنٌ", ["مقطع", "مقطع", "", ""], [3], None, "🧀"), ("سِـ رَا جٌ ← سِرَاجٌ", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "🪔")],
          title="أَقْرَأُ", set="park", dur=18),
    SENT(R, "ج", set="park"),
    S("park", "boy", "زدت النقطة... صارت جيم! ورجل الثلج جاهز.", p="boy:cheer girl:cheer", card=("☃️", "رَجُلُ الثَّلْجِ")),
], practice=ap(add=[READ(R, "u4-09")]))


# ------------------------------------------------------------------ u4-10 review: «الطريقُ إلى المدرسة»
# Dad drives the twins to school, and every letter of the unit they know is one more step on the road: the five
# letters and their shapes, the one-shape ta', the tied ta at the end, tanwin al-fath, «أنتَ / أنتِ», a word cut into
# syllables and a story event, real or imagined. At the gate the twins say what they can do now, and the letter
# train reaches its fourth station.
R = "u4-10-review.json"
FF(R, "الطريقُ إلى المدرسة", [
    S("road", "dad", "يلّا عالمدرسة! وعالطريق بنراجع حروف الوحدة الرابعة: كل حرف بتعرفوه خطوة لقدّام.", p="dad:wave", cam="wide",
      card=[("ت", "تَاءٌ"), ("ة", "تَاءٌ مَرْبُوطَةٌ"), ("ش", "شِينٌ"), ("ط", "طَاءٌ"), ("ج", "جِيمٌ")]),
    PATH("girl", "التاء: ت وتـ. التاء المربوطة: ة وـة. الشين: ش وشـ. الطاء: ط بس. والجيم: ج وجـ.",
         [("ت", "ت  تـ", "التَّاءُ"), ("ة", "ة  ـة", "التَّاءُ الْمَرْبُوطَةُ"), ("ش", "ش  شـ", "الشِّينُ"), ("ط", "ط", "الطَّاءُ"), ("ج", "ج  جـ", "الْجِيمُ")],
         title="الطَّرِيقُ إِلَى الْمَدْرَسَةِ", set="road", dur=14,
         stop=Q("أيُّ حرفٍ له شكلٌ واحد؟", ["ط", "ش", "ج"], 0, id="g1ar1-u4-10-f1")),
    SORT("boy", "شوفوا: شجرة وحافلة آخرهم تاء مربوطة، ونبات وبيت آخرهم تاء مفتوحة.",
         [("ت", "تَاءٌ مَفْتُوحَةٌ"), ("ة", "تَاءٌ مَرْبُوطَةٌ")], [("🌳", "شَجَرَةٌ", 1), ("🌱", "نَبَاتٌ", 0), ("🚌", "حَافِلَةٌ", 1), ("🏠", "بَيْتٌ", 0)],
         title="ت أَمْ ة؟", set="road",
         stop=Q("أيُّ كلمةٍ تنتهي بتاءٍ مربوطة؟", ["حَافِلَةٌ", "بَيْتٌ"], 0, id="g1ar1-u4-10-f2")),
    PARSE("dad", "وهاي بوّابة المدرسة: بَابٌ، بَابٍ، بَابًا. بابًا آخرها تنوين فتح، منسمعه نون، والألف ما بنلفظها.",
          [("بَابٌ بَابٍ بَابًا", ["تنوين ضمّ", "تنوين كسر", "تنوين فتح"], [2], None, "🚪")], title="تَنْوِينُ الْفَتْحِ", set="road", dur=12,
          stop=Q("أيُّ كلمةٍ فيها تنوينُ فتح؟", ["نُجُومًا", "نُجُومٌ"], 0, id="g1ar1-u4-10-f3")),
    PARSE("girl", "وبقسّم كلمة منشار: مِنْـ، شَا، رٌ: مِنْشَارٌ.", [("مِنْـ شَا رٌ ← مِنْشَارٌ", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "🪚")],
          title="أَقْرَأُ", set="road", dur=10),
    S("road", "boy", "بابا، بتذكّر القصّة؟ البساط السحري طار!", p="boy:point", card=("🧞", "طَارَ الْبِسَاطُ السِّحْرِيُّ")),
    SORT("dad", "طار البساط السحري: هذا حدث خيالي. ونزل المطر: هذا حدث حقيقي بيصير فعلاً.",
         [("✅", "حَقِيقِيٌّ"), ("✨", "خَيَالِيٌّ")], [("🧞", "طَارَ الْبِسَاطُ السِّحْرِيُّ", 1), ("🌧️", "نَزَلَ الْمَطَرُ", 0)], title="حَقِيقِيٌّ أَمْ خَيَالِيٌّ؟", set="road",
         stop=Q("«طارَ البساطُ السحريّ». هذا حدثٌ:", ["خَيَالِيٌّ", "حَقِيقِيٌّ"], 0, id="g1ar1-u4-10-f4")),
    PARSE("dad", "ووصلنا! سامي، أَنْتَ شجاع. ليان، أَنْتِ ذكيّة. «أَنْتَ» للولد، و«أَنْتِ» للبنت.",
          [("أَنْتَ شُجَاعٌ", ["للولد", ""], [0], None, "👦"), ("أَنْتِ ذَكِيَّةٌ", ["للبنت", ""], [0], None, "👧")], title="أَنْتَ وَأَنْتِ", set="road", dur=11),
    CARDS("girl", "وقبل ما ننزل: أنا أستطيع أسمع بلا أحاديث جانبيّة، وأفرّق بين الحقيقي والخيالي، وأستخدم أنتَ وأنتِ، وألتزم النظام وأستخدم تعبيرات وجهي، وأتعرّف الحروف ت ة ش ط ج وتنوين الفتح، وأحلّل الكلمات وأركّبها، وأنشد فيلم الكرتون.",
          [("👂", "أَتَجَنَّبُ الْأَحَادِيثَ الْجَانِبِيَّةَ فِي أَثْنَاءِ الِاسْتِمَاعِ"), ("✨", "أَصِفُ الْأَحْدَاثَ حَقِيقِيَّةً وَخَيَالِيَّةً، وَأَسْتَخْدِمُ «أَنْتَ، أَنْتِ»"),
           ("🙋", "أَلْتَزِمُ النِّظَامَ، وَأَسْتَخْدِمُ تَعْبِيرَاتِ وَجْهِي وَأَنَا أَتَحَدَّثُ"), ("🔤", "أَتَعَرَّفُ الْحُرُوفَ: ت، ة، ش، ط، ج، وَتَنْوِينَ الْفَتْحِ"),
           ("📺", "أُحَلِّلُ الْكَلِمَاتِ وَأُرَكِّبُهَا، وَأُنْشِدُ «فِيلْمَ الْكَرْتُونِ»")], title="أَنَا أَسْتَطِيعُ", cols=1, set="road", dur=24),
    S("road", "dad", "وقطار الحروف وصل للمحطّة الرابعة: ت، ة، ش، ط، ج. برافو عليكم يا أبطال!", p="dad:cheer girl:cheer boy:cheer",
      card=("🚂", "ت  ة  ش  ط  ج")),
], practice=ap())


# ================================================================== unit 5: أَلْعَابِي
# ------------------------------------------------------------------ u5-01 listening: «بطاقاتُ الدعوة»
# The twins make invitation cards for their own birthday, and Mum tells them of other twins, Kinan and Abeer (heard in
# Fusha over the pictures). Sami cuts in twice: we wait until the speaker finishes. Then what was in it, «متى» and
# «ماذا», «الذي» and «التي», the close sounds on the card they write, another title and why the family gathers.
R = "u5-01-listen.json"
P = txt(R, "يَوْمُ مِيلَادِ كِنَانٍ وَعَبِيرَ")
FF(R, "بطاقاتُ الدعوة", [
    S("home", "girl", "ماما، عم نعمل بطاقات دعوة لعيد ميلادنا!", p="girl:hold boy:hold", cam="wide", card=("💌", "بِطَاقَةُ دَعْوَةٍ")),
    S("home", "mom", "حلوين! وأنا رح أحكيلكم قصّة عن توأم متلكم: كنان وعبير. اسمعوا منيح.", p="mom:point", card=("🎂", "يَوْمُ مِيلَادِ كِنَانٍ وَعَبِيرَ")),
    NAR(P[0], "room", [o("🏠", 800, 420, 170, "pop"), o("👨‍👩‍👧", 560, 600, 110, "walk", a=0.2, to=(700, 600)), o("🧑‍🤝‍🧑", 1050, 600, 110, "walk", a=0.35, to=(900, 600)), o("🌙", 1250, 220, 80, "glow", a=0.1)],
        fx="eve", cap="فِي الْمَسَاءِ"),
    S("home", "boy", "ماما ماما! وإحنا كمان بدنا كعكة؟ وشمع؟", p="boy:cheer"),
    S("home", "mom", "سامي، لمّا حدا بيحكي ما بنقاطعه. بنستنّى لحتّى يخلّص كلامه، وبعدين بنسأل.", p="mom:point",
      stop=Q("حين يتكلّمُ أحدٌ:", ["أَنْتَظِرُ حَتَّى يُنْهِيَ كَلَامَهُ", "أُقَاطِعُهُ"], 0, id="g1ar1-u5-01-f1")),
    NAR(P[1], "room", [o("🎂", 800, 470, 150, "pop"), o("6️⃣", 800, 260, 110, "glow", a=0.3), o("👦", 600, 600, 100, "bounce", a=0.5, n="كِنَانٌ"), o("👧", 1000, 600, 100, "bounce", a=0.55, n="عَبِيرُ")],
        stop=Q("أتمَّ كنانٌ وعبيرُ عامَهما:", ["السَّادِسَ", "الْعَاشِرَ"], 0, id="g1ar1-u5-01-f2")),
    NAR(P[2], "room", [o("🎂", 800, 470, 170, "pop"), o("🍓", 690, 330, 70, "pop", a=0.3, n="فَوَاكِهُ"), o("🍫", 910, 330, 70, "pop", a=0.45, n="قِطَعُ الشُّوكُولَاتَةِ")]),
    NAR(P[3], "room", [o("🕯️", 800, 420, 120, "glow"), o("💨", 800, 300, 80, "float", a=0.3), o("🎶", 560, 280, 90, "float", a=0.5), o("🎉", 1050, 280, 90, "pop", a=0.6)]),
    NAR(P[4], "room", [o("🎁", 800, 500, 140, "shake"), o("🪆", 800, 330, 110, "grow", a=0.4, n="الدُّمْيَةُ"), o("👧", 560, 580, 100, "bounce", a=0.6, n="عَبِيرُ")]),
    NAR(P[5], "room", [o("🎁", 800, 500, 140, "shake"), o("🚂", 600, 330, 110, "walk", a=0.4, to=(1000, 330), n="الْقِطَارُ"), o("👦", 1100, 580, 100, "bounce", a=0.6, n="كِنَانٌ")],
        stop=Q("ماذا كانتْ هديّةُ كنان؟", ["قِطَارًا", "دُمْيَةً"], 0, id="g1ar1-u5-01-f3")),
    CARDS("mom", "هلّق اسألوا! بـ«متى» منسأل عن الوقت: متى اجتمع الأهل؟ بالمسا. وبـ«ماذا» منسأل عن الشي: ماذا غنّوا؟ عيد ميلاد سعيد. وكانت الكعكة مزيّنة بالفواكه وقطع الشوكولاتة.",
          [("🕰️", "مَتَى؟", "عَنِ الْوَقْتِ: مَتَى اجْتَمَعَ الْأَهْلُ؟ فِي الْمَسَاءِ"), ("❓", "مَاذَا؟", "عَنِ الشَّيْءِ: مَاذَا غَنَّوْا؟ عِيدُ مِيلَادٍ سَعِيدٌ")],
          title="مَتَى؟ وَمَاذَا؟", set="home",
          stop=Q("نسألُ عن الوقتِ بـ:", ["مَتَى", "مَاذَا"], 0, id="g1ar1-u5-01-f4")),
    PARSE("girl", "وعبير قالت: الدمية التي أحبّ، وكنان قال: القطار الذي كنت أحلم به. «الّذي» للمذكّر، و«الّتي» للمؤنّث.",
          [("الْقِطَارُ الَّذِي", ["", "مذكّر"], [1], None, "🚂"), ("الدُّمْيَةُ الَّتِي", ["", "مؤنّث"], [1], None, "🪆")], title="الَّذِي وَالَّتِي", set="home", dur=12),
    CARDS("mom", "وانتبهوا وإنتو بتكتبوا، في حروف أصواتها متقاربة: الأَصْدِقاء بالصاد، وسَريعًا بالسين، وأَحْضَرَ بالضاد مش بالدال.",
          [("صـ", "الْأَصْدِقَاءُ", "صَادٌ لَا سِينٌ"), ("سـ", "سَرِيعًا", "سِينٌ لَا صَادٌ"), ("ض", "أَحْضَرَ", "ضَادٌ لَا دَالٌ")], title="أُمَيِّزُ الْأَصْوَاتَ", set="home"),
    S("home", "boy", "خلصت يا ماما؟ هلّق بسأل: ليش اجتمع الأهل والأصحاب؟", p="boy:think"),
    S("home", "girl", "ليشاركوا التوأم فرحتهم! وبنسمّي القصّة: «يوم ميلادي».", p="girl:cheer", card=("🎉", "يَوْمُ مِيلَادِي")),
    S("home", "mom", "برافو! ويلّا نكتب على البطاقة: تعالوا شاركونا فرحتنا.", p="mom:cheer girl:cheer boy:cheer", card=("💌", "شَارِكُونَا فَرْحَتَنَا")),
], practice=ap(add=[RD("g1ar1-u5-01-rd", "أقولُ بصوتي: الَّذي للمذكّر، والَّتي للمؤنّث",
                       [("🚂", "إِنَّهُ الْقِطَارُ الَّذِي كُنْتُ أَحْلُمُ بِهِ"), ("🪆", "إِنَّهَا الدُّمْيَةُ الَّتِي أُحِبُّ")])]))


# ------------------------------------------------------------------ u5-02 speaking: «لعبةُ العائلة»
# The family is choosing a game to buy, and Sami shouts for a car: in a discussion we speak calmly. Dad shows how
# hands help (big, small, flies) and three pictures of another family at the toy shop (told in Fusha); the twins
# answer where, what and with whom, put the pictures in order and retell them with their hands; Sami, calmly now,
# tells of his favourite toy: what it is, its colour and how he plays with it.
R = "u5-02-speak.json"
P = [txt(R, t)[0] for t in ("الصُّورَةُ الْأُولَى", "الصُّورَةُ الثَّانِيَةُ", "الصُّورَةُ الثَّالِثَةُ")]
FF(R, "لعبةُ العائلة", [
    S("home", "dad", "بكرا رح نشتري لعبة للعيلة كلها. شو رأيكم؟", p="dad:point", cam="wide", card=("🎁", "لُعْبَةٌ لِلْعَائِلَةِ")),
    S("home", "boy", "(بصوت عالي) سيّارة!!! بدّي سيّارة!!!", p="boy:cheer"),
    S("home", "mom", "بهدوء يا سامي. بالنقاش بنحكي بهدوء وما بنعلّي صوتنا، وبنسمع رأي الكلّ.", p="mom:point",
      stop=Q("في المناقشة:", ["أَتَحَدَّثُ بِهُدُوءٍ", "أَرْفَعُ صَوْتِي"], 0, id="g1ar1-u5-02-f1")),
    CARDS("dad", "وإنتو بتحكوا، استخدموا إيديكم لتوضّحوا: لعبة كبيرة هيك، صغيرة هيك، وبتطير هيك!",
          [("👐", "كَبِيرَةٌ"), ("🤏", "صَغِيرَةٌ"), ("✈️", "تَطِيرُ")], title="أُعَبِّرُ بِيَدَيَّ", set="home"),
    S("home", "dad", "تعالوا نتأمّل صور عيلة راحت تشتري لعبة.", p="dad:hold"),
    NAR(P[0], "market", [o("🏪", 800, 380, 160, "pop"), o("🚂", 520, 560, 100, "walk", a=0.3, to=(640, 560), n="قِطَارٌ"), o("🪆", 800, 570, 100, "pop", a=0.45, n="دُمْيَةٌ"),
                         o("🧩", 1080, 570, 100, "pop", a=0.6, n="أُحْجِيَاتٌ")], set="home", cap="الصُّورَةُ الْأُولَى",
        stop=Q("ماذا رأى الطفلانِ في محلِّ الألعاب؟", ["قِطَارًا وَدُمْيَةً وَأُحْجِيَاتٍ", "أَسْمَاكًا وَطُيُورًا"], 0, id="g1ar1-u5-02-f2")),
    NAR(P[1], "market", [o("🧩", 800, 440, 170, "spin"), o("🌈", 800, 250, 110, "glow", a=0.3), o("👧", 560, 590, 100, "bounce", a=0.5), o("👦", 1040, 590, 100, "bounce", a=0.55)],
        set="home", cap="الصُّورَةُ الثَّانِيَةُ"),
    NAR(P[2], "room", [o("🧩", 800, 500, 130, "pop"), o("👨‍👩‍👧‍👦", 800, 330, 140, "pop", a=0.2), o("😄", 560, 520, 90, "bounce", a=0.5), o("😄", 1040, 520, 90, "bounce", a=0.6)],
        set="home", cap="الصُّورَةُ الثَّالِثَةُ",
        stop=Q("ماذا فعلتِ العائلةُ في البيت؟", ["رَكَّبَتِ الْأُحْجِيَةَ وَضَحِكَتْ", "نَامَتْ بَاكِرًا"], 0, id="g1ar1-u5-02-f3")),
    PATH("mom", "يلّا نرتّب الصور: بمحلّ الألعاب، اختاروا الأحجية، ولعبوا مع العيلة.",
         [("🏪", "فِي مَحَلِّ الْأَلْعَابِ"), ("🧩", "اخْتِيَارُ الْأُحْجِيَةِ"), ("👨‍👩‍👧‍👦", "اللَّعِبُ مَعَ الْعَائِلَةِ")], title="أُكَوِّنُ قِصَّةً", set="home"),
    S("home", "girl", "دوري! العيلة راحت على محلّ ألعاب كبير 👐، شافوا قطار ودمية وأحجيات. اختاروا أحجية ملوّنة ليلعبوا فيها كلهم مع بعض، وبالبيت قعدوا حوالين الطاولة وركّبوها وضحكوا!", p="girl:cheer"),
    S("home", "boy", "(بهدوء ورافع إيده) وأنا لعبتي المفضّلة: طيّارة ورقيّة حمرا، صغيرة هيك 🤏، وبتطير هيك ✈️ لمّا أركض فيها بالحديقة!", p="boy:hold",
      stop=Q("حين أتحدّثُ عن لعبتي المفضّلة أذكرُ:", ["مَا هِيَ، وَلَوْنَهَا، وَكَيْفَ أَلْعَبُ بِهَا", "اسْمَ الْمَحَلِّ فَقَطْ"], 0, id="g1ar1-u5-02-f4")),
    S("home", "mom", "برافو يا سامي! حكيت بهدوء ووضّحت بإيديك. ويلّا نشتري أحجية نلعبها كلنا مع بعض.", p="mom:cheer dad:cheer girl:cheer boy:cheer"),
], practice=ap(add=[tf("g1ar1-u5-02-tf", "حينَ أصفُ لعبةً كبيرةً أفتحُ يديَّ 👐، وحينَ أصفُ لعبةً صغيرةً أُقرِّبُ إصبعيَّ 🤏", True)]))


# ------------------------------------------------------------------ u5-03 the letter ض: «ضفدعُ الحديقة»
# A game with rackets in the garden is stopped by a frog jumping by the pond. Dad shows the dad and its two shapes,
# and why Arabic is called «لغة الضاد»; the words, the harakat, the sukun, the long syllables, where ض and where ضـ;
# Sami writes the frog with a dal and Layan tells ض from د and ص; the words are built and the sentences read.
R = "u5-03-dad.json"
FF(R, "ضفدعُ الحديقة", [
    S("park", "boy", "خذي المضرب يا ليان! يلّا نلعب.", p="boy:hold", cam="wide", card=("🎾", "مِضْرَبٌ")),
    S("park", "girl", "استنّى! شوف: ضفدع نطّ جنب البركة!", p="girl:point", card=("🐸", "ضِفْدَعٌ")),
    NASKH("dad", "ضفدع، مضرب... فيهم حرف الضاد. إله شكلين اثنين: ض، وضـ. اسمعوه: ضِرْسٌ، مِضْرَبٌ، مَرِيضٌ.", ["ضِرْسٌ", "مِضْرَبٌ", "مَرِيضٌ"],
          title="حَرْفُ الضَّادِ", letter="ض ضـ", set="park",
          stop=Q("أيُّ شيءٍ في الحديقةِ فيه صوتُ الضاد؟", ["ضِفْدَعٌ 🐸", "بَطَّةٌ 🦆"], 0, id="g1ar1-u5-03-f1")),
    CARDS("dad", "وبتعرفوا؟ لغتنا العربيّة اسمها «لغة الضاد»، لأنّ حرف الضاد حرف مميّز فيها.",
          [("🗣️", "لُغَةُ الضَّادِ", "اللُّغَةُ الْعَرَبِيَّةُ"), ("ض", "حَرْفٌ مُمَيَّزٌ", "فِي لُغَتِنَا")], title="لُغَةُ الضَّادِ", set="park",
          stop=Q("تُسمّى لغتُنا العربيّةُ «لغةَ الضاد» لأنّ:", ["حَرْفَ الضَّادِ مُمَيَّزٌ فِيهَا", "حُرُوفَهَا قَلِيلَةٌ"], 0, id="g1ar1-u5-03-f2")),
    REP("dad", "ردّدوا ورايا:", R, set="park"),
    HAR("girl", "وأنا بعرف الضاد مع الحركات!", R, "أَنْطِقُ الضَّادَ مَعَ الْحَرَكَاتِ", set="park",
        stop=Q("اسمعْ: ضَ. أيُّ مقطعٍ سمعت؟", ["ضَ", "ضُ", "ضِ"], 0, id="g1ar1-u5-03-f3")),
    SUK("dad", "ولمّا يكون عالضاد سكون:", R, set="park"),
    MAD("dad", "ومنكتب الضاد مع حروف المدّ، فبيصير المقطع طويل:", R, set="park", letter="ض ضـ"),
    CARDS("dad", "وبأوّل الكلمة ووسطها منكتب ضـ: ضِفْدَع، خُضَار. وبآخرها منكتب ض: الأَرْض، بَيْض.",
          [("ضـ", "ضِفْدَعٌ", "أَوَّلَ الْكَلِمَةِ"), ("ضـ", "خُضَارٌ", "وَسَطَ الْكَلِمَةِ"), ("ض", "الْأَرْضُ", "آخِرَ الْكَلِمَةِ"), ("ض", "بَيْضٌ", "آخِرَ الْكَلِمَةِ")],
          title="ض أَمْ ضـ؟", cols=2, set="park"),
    S("park", "boy", "كتبت ضفدع على الرمل: دِفْدَع!", p="boy:point", card=("🐸", "دِفْدَعٌ؟")),
    CARDS("girl", "لا يا سامي! اسمع منيح: ضِفْدَعٌ بالضاد مش بالدال. والضاد بتشبه الصاد، بس الضاد فوقها نقطة.",
          [("ض", "ضِفْدَعٌ", "نُقْطَةٌ فَوْقَهُ"), ("ص", "الصَّادُ", "بِلَا نُقْطَةٍ"), ("د", "دَجَاجٌ", "صَوْتٌ آخَرُ")], title="ض أَمْ د أَمْ ص؟", set="park",
          stop=Q("ضادٌ أم دالٌ؟  ___فْدَعٌ", ["ضِـ", "دِ"], 0, id="g1ar1-u5-03-f4")),
    PARSE("dad", "ومنركّب المقاطع: ضِرْ، سٌ: ضِرْسٌ. نِـ، ضَا، لٌ: نِضَالٌ. ضَـ، بَا، بٌ: ضَبَابٌ. حَا، مِـ، ضٌ: حَامِضٌ.",
          [("ضِرْ سٌ ← ضِرْسٌ", ["مقطع", "مقطع", "", ""], [3], None, "🦷"), ("نِـ ضَا لٌ ← نِضَالٌ", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "👦"),
           ("ضَـ بَا بٌ ← ضَبَابٌ", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "🌫️"), ("حَا مِـ ضٌ ← حَامِضٌ", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "🍋")],
          title="أَقْرَأُ", set="park", dur=18),
    SENT(R, "ض", set="park"),
    S("park", "boy", "ضِفْدَعٌ بالضاد! وهلّق... يلّا نلعب بالمضرب.", p="boy:cheer girl:cheer", card=("🐸", "ضِفْدَعٌ")),
], practice=ap(add=[READ(R, "u5-03")]))


# ------------------------------------------------------------------ u5-04 the letter ع: «حفلةُ العائلة»
# A family party at home: the cake, the flag and the juice all hold one sound. Mum shows the ain and its four shapes
# (alone, at the start, in the middle, at the end), the words, the harakat, the sukun and the long syllables; Sami
# takes a ghayn for an ain on a card; the words are built and the sentences read before the candles.
R = "u5-04-ain.json"
FF(R, "حفلةُ العائلة", [
    S("home", "mom", "الحفلة جاهزة! الكعكة عالطاولة، والعلم معلّق، والعصير بالكاسات.", p="mom:point", cam="wide",
      card=[("🎂", "كَعْكَةٌ"), ("🇯🇴", "عَلَمٌ"), ("🧃", "عَصِيرٌ")]),
    S("home", "girl", "كعكة، علم، عصير... كلّهم فيهم صوت: عْ!", p="girl:point"),
    NASKH("mom", "هذا حرف العين. اسمعوه: عَلَمٌ، ثَعْلَبٌ، شَارِعٌ.", ["عَلَمٌ", "ثَعْلَبٌ", "شَارِعٌ"], title="حَرْفُ الْعَيْنِ", letter="ع", set="home",
          stop=Q("أيُّ شيءٍ في الحفلةِ فيه صوتُ العين؟", ["عَصِيرٌ 🧃", "حَلْوَى 🍬"], 0, id="g1ar1-u5-04-f1")),
    CARDS("mom", "والعين إلها أربع أشكال: لحالها ع متل شراع، وبأوّل الكلمة عـ متل عصير، وبالوسط ـعـ متل شمعة، وبالآخر متّصلة ـع متل ضبع.",
          [("ع", "شِرَاعٌ", "مُنْفَصِلًا"), ("عـ", "عَصِيرٌ", "أَوَّلَ الْكَلِمَةِ"), ("ـعـ", "شَمْعَةٌ", "وَسَطَ الْكَلِمَةِ"), ("ـع", "ضَبُعٌ", "آخِرَ الْكَلِمَةِ مُتَّصِلًا")],
          title="لَهُ أَرْبَعَةُ أَشْكَالٍ", cols=4, set="home",
          stop=Q("كم شكلاً لحرفِ العين؟", ["أَرْبَعَةٌ", "شَكْلَانِ"], 0, id="g1ar1-u5-04-f2")),
    REP("mom", "ردّدوا ورايا:", R, set="home"),
    HAR("boy", "وأنا بعرف العين مع الحركات!", R, "أَنْطِقُ الْعَيْنَ مَعَ الْحَرَكَاتِ", set="home",
        stop=Q("اسمعْ: عُ. أيُّ مقطعٍ سمعت؟", ["عَ", "عُ", "عِ"], 1, id="g1ar1-u5-04-f3")),
    SUK("mom", "ولمّا يكون عالعين سكون:", R, set="home"),
    MAD("mom", "ومنكتب العين مع حروف المدّ، فبيصير المقطع طويل:", R, set="home", letter="ع عـ"),
    S("home", "boy", "ماما، على بطاقة الحفلة في عين: غ!", p="boy:hold", card=("💌", "غ")),
    CARDS("girl", "لا يا سامي، هذا حرف تاني! العين ما فوقها نقطة: ع.", [("ع", "الْعَيْنُ", "بِلَا نُقْطَةٍ"), ("غ", "حَرْفٌ آخَرُ", "فَوْقَهُ نُقْطَةٌ")],
          title="أَبْحَثُ عَنِ الْعَيْنِ", set="home",
          stop=Q("اخترْ شكلَ العينِ المناسب:  شَمْـ___ـةٌ", ["ـعـ", "عـ", "ع"], 0, id="g1ar1-u5-04-f4")),
    PARSE("mom", "ومنركّب المقاطع: عُصْ، فُو، رٌ: عُصْفُورٌ. عِيـ، دَا، نٌ: عِيدَانٌ. عَا، دِ، لٌ: عَادِلٌ. مَلْـ، عَـ، بٌ: مَلْعَبٌ.",
          [("عُصْ فُو رٌ ← عُصْفُورٌ", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "🐦"), ("عِيـ دَا نٌ ← عِيدَانٌ", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "🥢"),
           ("عَا دِ لٌ ← عَادِلٌ", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "👦"), ("مَلْـ عَـ بٌ ← مَلْعَبٌ", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "🏟️")],
          title="أَقْرَأُ", set="home", dur=18),
    SENT(R, "ع", set="home"),
    S("home", "dad", "يلّا نطفي الشمعة! شمعة... فيها عين بالوسط.", p="dad:cheer mom:cheer girl:cheer boy:cheer", card=("🕯️", "شَمْعَةٌ")),
], practice=ap(add=[READ(R, "u5-04")]))


# ------------------------------------------------------------------ u5-05 the letter ك: «كعكُ غرفةِ الجلوس»
# Mum brings cake (كَعْك) and cups (كُوب) to the living room, where Layan reads her books (كُتُب) at the desk. Layan
# hears one sound; Mum shows the kaf and its two shapes, the words, the harakat, the sukun and the long syllables,
# where ك and where كـ; Sami takes the qaf of his pen (قَلَم) for a kaf, and Mum shows they differ in shape and sound;
# the words are built and the sentences read over the cake.
R = "u5-05-kaf.json"
FF(R, "كعكُ غرفةِ الجلوس", [
    S("home", "mom", "مين بدّه كعك؟ جبتلكم كعك وكوب حليب لغرفة الجلوس!", p="mom:hold", cam="wide", card=[("🍰", "كَعْكٌ"), ("☕", "كُوبٌ")]),
    S("home", "girl", "أنا! بس استنّي أرجّع الكتب عالمكتب... كعك، كوب، كتب، مكتب: كلّهم فيهم صوت: كْ!", p="girl:point", card=[("📚", "كُتُبٌ"), ("🗄️", "مَكْتَبٌ")]),
    NASKH("mom", "صح! هذا حرف الكاف. إله شكلين اثنين: ك، وكـ. اسمعوه: كَلْبٌ، مَكْتَبٌ، سَمَكٌ.", ["كَلْبٌ", "مَكْتَبٌ", "سَمَكٌ"],
          title="حَرْفُ الْكَافِ", letter="ك كـ", set="home"),
    CARDS("girl", "وبغرفة الجلوس أشيا كثير فيها صوت الكاف: كتب، وكعك، وكرة سامي، وكيس السكاكر!",
          [("📚", "كُتُبٌ"), ("🍰", "كَعْكٌ"), ("⚽", "كُرَةٌ"), ("🛍️", "كِيسٌ")], title="أَتَعَرَّفُ الْحَرْفَ", cols=4, set="home",
          stop=Q("أيُّ شيءٍ فيه صوتُ الكاف؟", ["سَمَكٌ 🐟", "تُفَّاحٌ 🍎"], 0, id="g1ar1-u5-05-f1")),
    REP("mom", "ردّدوا ورايا وانتبهوا للكاف:", R),
    HAR("boy", "وأنا بعرف الكاف مع الحركات!", R, "أَنْطِقُ الْكَافَ مَعَ الْحَرَكَاتِ",
        stop=Q("اسمعْ: كِ. أيُّ مقطعٍ سمعت؟", ["كَ", "كُ", "كِ"], 2, id="g1ar1-u5-05-f2")),
    SUK("mom", "ولمّا يكون عالكاف سكون، بتسكت الكاف:", R),
    MAD("mom", "ومنكتب الكاف مع حروف المدّ، فبيصير المقطع طويل:", R, letter="ك كـ",
        stop=Q("أيُّ مقطعٍ طويل؟", ["كَ", "كَا"], 1, id="g1ar1-u5-05-f3")),
    CARDS("mom", "وبأوّل الكلمة ووسطها منكتب كـ: كَرَز، سَمَكة. وبآخرها منكتب ك: دِيك، سِواك.",
          [("كـ", "كَرَزٌ", "أَوَّلَ الْكَلِمَةِ"), ("كـ", "سَمَكَةٌ", "وَسَطَ الْكَلِمَةِ"), ("ك", "دِيكٌ", "آخِرَ الْكَلِمَةِ"), ("ك", "سِوَاكٌ", "آخِرَ الْكَلِمَةِ")],
          title="ك أَمْ كـ؟", cols=2, set="home"),
    S("home", "boy", "ماما، وقلمي؟ قَلَم فيه كاف؟", p="boy:hold", card=("✏️", "قَلَمٌ")),
    CARDS("mom", "لا يا سامي، هذا حرف القاف! اسمع: قَلَم، كَلْب. الكاف بتختلف عن القاف بالشكل والصوت.",
          [("ك", "كَلْبٌ", "حَرْفُ الْكَافِ"), ("ق", "قَلَمٌ", "حَرْفُ الْقَافِ")], title="ك وَ ق", set="home",
          stop=Q("حرفُ الكافِ يختلفُ عن القافِ في:", ["الشَّكْلِ وَالصَّوْتِ", "اللَّوْنِ فَقَطْ"], 0, id="g1ar1-u5-05-f4")),
    PARSE("mom", "ومنركّب المقاطع: كَا، مِـ، لٌ: كَامِلٌ. كَعْـ، كٌ: كَعْكٌ. كِـ، نَا، نٌ: كِنَانٌ. مَـ، لِـ، كٌ: مَلِكٌ.",
          [("كَا مِـ لٌ ← كَامِلٌ", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "💯"), ("كَعْـ كٌ ← كَعْكٌ", ["مقطع", "مقطع", "", ""], [3], None, "🍰"),
           ("كِـ نَا نٌ ← كِنَانٌ", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "👦"), ("مَـ لِـ كٌ ← مَلِكٌ", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "👑")],
          title="أَقْرَأُ", set="home", dur=18),
    SENT(R, "ك"),
    S("home", "boy", "قلم بالقاف، وكعك بالكاف! يلّا ناكل الكعك.", p="boy:cheer girl:cheer", card=("🍰", "كَعْكٌ")),
], practice=ap(add=[READ(R, "u5-05")]))


# ------------------------------------------------------------------ u5-06 nasheed: «بطّوطة عند البركة»
# Layan takes her toy duck Battouta to the pond in the park; Sami laughs that it never moves. Dad says there is a
# nasheed about a toy duck just like hers: «لعبتي بطّوطة», read in Fusha on a poem page, two lines at a time, to be
# repeated aloud. They talk it over (the pond, the fish that hears her, chasing her, the net, she makes no movement,
# she spreads her wings and gives a laugh), put the first lines in order, and each says what toy they love.
NS5 = txt("u5-06-nasheed.json", "النَّشِيدُ كَامِلاً")[0].split("\n")
ROWS5 = [f"{NS5[i]} | {NS5[i + 1]}" for i in range(0, len(NS5), 2)]
FF("u5-06-nasheed.json", "بطّوطة عند البركة", [
    S("park", "girl", "جبت لعبتي بطّوطة عالبركة! بدها تسبح.", p="girl:hold", cam="wide", card=("🦆", "لُعْبَتِي بَطُّوطَةُ")),
    S("park", "boy", "(بيضحك) بس هاي لعبة يا ليان! ما بتتحرّك أبداً.", p="boy:point"),
    S("park", "dad", "في نشيد حلو عن لعبة متل لعبة ليان، اسمه «لعبتي بطّوطة». اسمعوه، وردّدوا ورا كل سطرين بصوت عالي.", p="dad:point"),
    NSH(ROWS5[:3], "أُنْشِدُ: لُعْبَتِي بَطُّوطَةُ", e="🦆", set="park"),
    S("park", "girl", "بطّوطة بتقعد عندي، وبوخذها عالبركة، بتنطّ وبتسبح وبتغنّي... لحتّى السمكة بتسمع غناها!", p="girl:cheer",
      stop=Q("مَن يسمعُ غناءَ بطّوطة؟", ["السَّمَكَةُ", "الْقِطَّةُ"], 0, id="g1ar1-u5-06-f1")),
    S("park", "boy", "وكل يوم بيلعب معها وبيلحقها: تكّة تكّة!", p="boy:cheer",
      stop=Q("إلى أين يأخذُ الطفلُ بطّوطة؟", ["إِلَى الْبِرْكَةِ", "إِلَى الْمَدْرَسَةِ"], 0, id="g1ar1-u5-06-f2")),
    NSH(ROWS5[3:], "أُنْشِدُ: لُعْبَتِي بَطُّوطَةُ", e="🪶", set="park"),
    NAR("بَطُّوطَةُ لُعْبَةٌ، لَا تُصْدِرُ أَيَّةَ حَرَكَةٍ. تَفْرِدُ رِيشَ جَنَاحَيْهَا، ثُمَّ تُقَدِّمُ ضِحْكَةً.", "pond",
        [o("🦆", 800, 560, 150, "sway"), o("🪶", 660, 430, 80, "float", a=0.4), o("🪶", 940, 430, 80, "float", a=0.45), o("😄", 800, 300, 100, "pop", a=0.75)], set="park", cap="لُعْبَتِي بَطُّوطَةُ"),
    CARDS("dad", "وشو كمان بالنشيد؟ إذا زعلت بتلحقه، فبيحطّ عليها الشبكة. وبيحملها وبيلاعبها وهي ما بتتحرّك، لأنّها لعبة. وبتفرد ريش جناحيها وبتقدّمله ضحكة.",
          [("😤", "إِذَا غَضِبَتْ تَلْحَقُنِي"), ("🥅", "أَحُطُّ عَلَيْهَا الشَّبَكَةَ"), ("🤲", "أَحْمِلُهَا وَأُلَاعِبُهَا"), ("🪶", "تَفْرِدُ رِيشَ جَنَاحَيْهَا"), ("😄", "تُقَدِّمُ لِي ضِحْكَةً")],
          title="فِي النَّشِيدِ", cols=3, set="park",
          stop=Q("ماذا تفردُ بطّوطة؟", ["رِيشَ جَنَاحَيْهَا", "قَدَمَيْهَا"], 0, id="g1ar1-u5-06-f3")),
    PATH("girl", "وأنا بتذكّر أوّل النشيد بالترتيب: تجلس عندي بطّوطة، كي آخذها للبركة، تقفز تسبح وتغنّي، حتّى تسمعها السمكة.",
         [("🦆", NS5[0]), ("🏞️", NS5[1]), ("🎶", NS5[2]), ("🐟", NS5[3])], title="أُرَتِّبُ أَسْطُرَ النَّشِيدِ", set="park",
         stop=Q("أيُّ سطرٍ يأتي أوّلاً؟", [NS5[0], NS5[2]], 0, id="g1ar1-u5-06-f4")),
    S("park", "boy", "يلّا ننشد مع بعض، على الإيقاع: تجلس عندي بطّوطة... كي آخذها للبركة!", p="boy:cheer girl:cheer"),
    S("park", "dad", "حلو! وإنتو، شو اسم لعبتكم المفضّلة؟", p="dad:point"),
    S("park", "boy", "لعبتي المفضّلة الطيّارة الورقيّة، وبحبّها كثير!", p="boy:hold", card=("🪁", "لُعْبَتِي الْمُفَضَّلَةُ")),
    S("park", "girl", "وأنا بحبّ بطّوطة... ما بتتحرّك، بس بتضحّكني!", p="girl:cheer boy:cheer dad:cheer", card=("🦆", "بَطُّوطَةُ")),
], practice=ap(add=[RD("g1ar1-u5-06-rd", "أُنشِدُ معَ كلِّ سطرين بصوتي", [("🦆", ROWS5[0].replace(" | ", "، ")), ("🎶", ROWS5[1].replace(" | ", "، ")), ("🪶", ROWS5[5].replace(" | ", "، "))])]))


# ------------------------------------------------------------------ u5-07 the letter و: «حوضُ الورود»
# Dad and the twins water the roses in the garden with a bucket (دَلْو), and a peacock walks by. The twins know the
# waw as a madd letter (طَاوُوس); today Dad shows the waw that takes the harakat and the sukun, its one shape that does
# not hold the letter after it, the words, the harakat, the sukun and the long syllables; Sami takes a ra for a waw;
# the words are built and read as the roses drink.
R = "u5-07-waw.json"
FF(R, "حوضُ الورود", [
    S("park", "dad", "يلّا نسقي حوض الورود! سامي، جيب الدلو.", p="dad:point", cam="wide", card=[("🌹", "وُرُودٌ"), ("🪣", "دَلْوٌ")]),
    S("park", "girl", "بابا، شوف: طاووس! وورود، ودلو، وورقة شجرة... كلّهم فيهم صوت: و!", p="girl:point", card=[("🦚", "طَاوُوسٌ"), ("🍃", "وَرَقَةٌ")]),
    NASKH("dad", "هذا حرف الواو. إله شكل واحد بس: و، وما بيمسك الحرف اللي بعده. اسمعوه: وَجْهٌ، لَوْزٌ، دَلْوٌ.", ["وَجْهٌ", "لَوْزٌ", "دَلْوٌ"],
          title="حَرْفُ الْوَاوِ", letter="و", set="park",
          stop=Q("أيُّ شيءٍ في الحديقةِ فيه صوتُ الواو؟", ["وُرُودٌ 🌹", "صَبَّارٌ 🌵"], 0, id="g1ar1-u5-07-f1")),
    CARDS("dad", "بتعرفوا الواو حرف مدّ، متل بطاووس. واليوم الواو اللي بتاخد الحركات والسكون: وَرَقة فيها واو مفتوحة، وبلوز واو ساكنة.",
          [("وُو", "طَاوُوسٌ", "حَرْفُ مَدٍّ"), ("وَ", "وَرَقَةٌ", "مُتَحَرِّكٌ"), ("وْ", "لَوْزٌ", "سَاكِنٌ")], title="وَ  وُ  وِ  وْ", set="park"),
    REP("dad", "ردّدوا ورايا:", R, set="park"),
    HAR("girl", "وأنا بعرف الواو مع الحركات!", R, "أَنْطِقُ الْوَاوَ مَعَ الْحَرَكَاتِ", set="park",
        stop=Q("اسمعْ: وِ. أيُّ مقطعٍ سمعت؟", ["وَ", "وُ", "وِ"], 2, id="g1ar1-u5-07-f2")),
    SUK("dad", "ولمّا يكون عالواو سكون:", R, set="park",
        rows=[("لَوْزٌ", "لَوْ", "🌰"), ("مَوْقِدٌ", "مَوْ", "🔥"), ("صَوْتٌ", "صَوْ", "🔊")]),
    MAD("dad", "ومنكتب الواو مع حروف المدّ، فبيصير المقطع طويل:", R, set="park", letter="و",
        stop=Q("أيُّ مقطعٍ طويل؟", ["وَا", "وَ"], 0, id="g1ar1-u5-07-f3")),
    CARDS("dad", "والواو إلها نفس الشكل بأوّل الكلمة ووسطها وآخرها، وما بتمسك اللي بعدها: وَرَقة، لَوْز، دَلْو.",
          [("و", "وَرَقَةٌ", "أَوَّلَ الْكَلِمَةِ"), ("و", "لَوْزٌ", "وَسَطَ الْكَلِمَةِ"), ("و", "دَلْوٌ", "آخِرَ الْكَلِمَةِ")], title="لَهُ شَكْلٌ وَاحِدٌ", set="park"),
    S("park", "boy", "كتبت وَرْدة على الرمل: رَرْدة!", p="boy:point", card=("🌹", "رَرْدَةٌ؟")),
    CARDS("girl", "لا يا سامي! أوّلها واو مش راء: وَرْدَةٌ. الواو إلها راس مدوّر.",
          [("و", "وَرْدَةٌ", "حَرْفُ الْوَاوِ"), ("ر", "رُمَّانٌ", "حَرْفُ الرَّاءِ")], title="و أَمْ ر؟", set="park",
          stop=Q("أكملْ:  ___رْدَةٌ", ["وَ", "رَ"], 0, id="g1ar1-u5-07-f4")),
    PARSE("dad", "ومنركّب المقاطع: وَا، دِي: وَادِي. وِ، شَا، حٌ: وِشَاحٌ. مَوْ، قِـ، دٌ: مَوْقِدٌ. شَوْ، كٌ: شَوْكٌ.",
          [("وَا دِي ← وَادِي", ["مقطع", "مقطع", "", ""], [3], None, "🏞️"), ("وِ شَا حٌ ← وِشَاحٌ", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "🧣"),
           ("مَوْ قِـ دٌ ← مَوْقِدٌ", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "🔥"), ("شَوْ كٌ ← شَوْكٌ", ["مقطع", "مقطع", "", ""], [3], None, "🌵")],
          title="أَقْرَأُ", set="park", dur=18),
    W("girl", "وبقرأ كلمات فيها واو: وِسَادَةٌ، فَرَاوِلَةٌ، طَوِيلٌ، سِوَارٌ.",
      [("🛏️", "وِسَادَةٌ", None), ("🍓", "فَرَاوِلَةٌ", None), ("📏", "طَوِيلٌ", None), ("📿", "سِوَارٌ", None)], title="أَقْرَأُ", set="park", dur=12),
    S("park", "boy", "وَرْدة بالواو! والورود شربت من الدلو.", p="boy:cheer girl:cheer", card=("🌹", "وَرْدَةٌ")),
], practice=ap(add=[RD("g1ar1-u5-07-rd", "أقرأُ الكلماتِ بصوتي", [("🌹", "وُرُودٌ"), ("🪣", "دَلْوٌ"), ("🌰", "لَوْزٌ"), ("🦚", "طَاوُوسٌ")])]))


# ------------------------------------------------------------------ u5-08 the letter ي: «فطورُ يوم الجمعة»
# Friday breakfast in the kitchen: eggs (بَيْض), tea (شَاي), a lemon (لَيْمُون) and a pumpkin (يَقْطِين) on the table.
# Layan hears one sound; Mum shows the ya and its two shapes, that it takes the harakat and the sukun, the words, the
# harakat, the sukun and the long syllables, where ي and where يـ; Sami takes a ba for a ya and Layan counts the dots;
# the words are built and read before they eat.
R = "u5-08-ya.json"
FF(R, "فطورُ يوم الجمعة", [
    S("home", "mom", "فطور يوم الجمعة جاهز! بيض، وشاي، وليمون.", p="mom:point", cam="wide", card=[("🥚", "بَيْضٌ"), ("🍵", "شَايٌ"), ("🍋", "لَيْمُونٌ")]),
    S("home", "girl", "بيض، شاي، ليمون، ويقطين عالرفّ... كلّهم فيهم صوت: يْ!", p="girl:point", card=("🎃", "يَقْطِينٌ")),
    NASKH("mom", "هذا حرف الياء. إله شكلين اثنين: ي، ويـ. اسمعوه: يَدٌ، بَيْضٌ، شَايٌ.", ["يَدٌ", "بَيْضٌ", "شَايٌ"],
          title="حَرْفُ الْيَاءِ", letter="ي يـ", set="home",
          stop=Q("أيُّ شيءٍ في المطبخِ فيه صوتُ الياء؟", ["بَيْضٌ 🥚", "خُبْزٌ 🍞"], 0, id="g1ar1-u5-08-f1")),
    CARDS("mom", "والياء متل الواو: بتعرفوها حرف مدّ، متل بيقطين. وكمان بتاخد الحركات والسكون: يَد فيها ياء مفتوحة، وبيض ياء ساكنة.",
          [("ـيـ", "يَقْطِينٌ", "حَرْفُ مَدٍّ"), ("يَ", "يَدٌ", "مُتَحَرِّكٌ"), ("يْ", "بَيْضٌ", "سَاكِنٌ")], title="يَ  يُ  يِ  يْ", set="home"),
    REP("mom", "ردّدوا ورايا:", R),
    HAR("boy", "وأنا بعرف الياء مع الحركات!", R, "أَنْطِقُ الْيَاءَ مَعَ الْحَرَكَاتِ",
        stop=Q("اسمعْ: يِ. أيُّ مقطعٍ سمعت؟", ["يَ", "يُ", "يِ"], 2, id="g1ar1-u5-08-f2")),
    SUK("mom", "ولمّا يكون عالياء سكون:", R),
    MAD("mom", "ومنكتب الياء مع حروف المدّ، فبيصير المقطع طويل:", R, letter="ي يـ",
        stop=Q("أيُّ مقطعٍ طويل؟", ["يِي", "يِ"], 0, id="g1ar1-u5-08-f3")),
    CARDS("mom", "وبأوّل الكلمة ووسطها منكتب يـ: يَد، بَيْض. وبآخرها منكتب ي: شاي، ناي.",
          [("يـ", "يَدٌ", "أَوَّلَ الْكَلِمَةِ"), ("يـ", "بَيْضٌ", "وَسَطَ الْكَلِمَةِ"), ("ي", "شَايٌ", "آخِرَ الْكَلِمَةِ"), ("ي", "نَايٌ", "آخِرَ الْكَلِمَةِ")],
          title="ي أَمْ يـ؟", cols=2, set="home"),
    S("home", "boy", "ماما، كتبت يَد عالورقة: بـد!", p="boy:hold", card=("✋", "بـد؟")),
    CARDS("girl", "لا يا سامي، هذا باء! الياء تحتها نقطتين، والباء تحتها نقطة وحدة.",
          [("يـ", "يَدٌ", "نُقْطَتَانِ تَحْتَهَا"), ("بـ", "بَيْتٌ", "نُقْطَةٌ تَحْتَهَا")], title="يـ وَ بـ", set="home",
          stop=Q("اخترْ شكلَ الياءِ المناسب:  ___دٌ", ["يـ", "ي"], 0, id="g1ar1-u5-08-f4")),
    PARSE("mom", "ومنركّب المقاطع: صَيْـ، فٌ: صَيْفٌ. يَا، سَـ، مِيـ، نٌ: يَاسَمِينٌ. ضُـ، يُو، فٌ: ضُيُوفٌ. يَلْـ، عَـ، بُ: يَلْعَبُ.",
          [("صَيْـ فٌ ← صَيْفٌ", ["مقطع", "مقطع", "", ""], [3], None, "☀️"), ("يَا سَـ مِيـ نٌ ← يَاسَمِينٌ", ["مقطع", "مقطع", "مقطع", "مقطع", "", ""], [5], None, "🌼"),
           ("ضُـ يُو فٌ ← ضُيُوفٌ", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "👨‍👩‍👧"), ("يَلْـ عَـ بُ ← يَلْعَبُ", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "⚽")],
          title="أَقْرَأُ", set="home", dur=18),
    W("girl", "وبقرأ كلمات فيها ياء: يَنْبُوعٌ، مَصْيَفٌ، يَاقُوتٌ، سُيُوفٌ.",
      [("⛲", "يَنْبُوعٌ", None), ("🏖️", "مَصْيَفٌ", None), ("💎", "يَاقُوتٌ", None), ("⚔️", "سُيُوفٌ", None)], title="أَقْرَأُ", set="home", dur=12),
    S("home", "dad", "يلّا عالفطور! بيض وشاي... وكلّ إيد بتغسل قبل الأكل.", p="dad:cheer mom:cheer girl:cheer boy:cheer", card=("✋", "يَدٌ")),
], practice=ap(add=[RD("g1ar1-u5-08-rd", "أقرأُ الكلماتِ بصوتي", [("✋", "يَدٌ"), ("🥚", "بَيْضٌ"), ("🍵", "شَايٌ"), ("🍋", "لَيْمُونٌ")])]))


# ------------------------------------------------------------------ u5-09 review: «آخرُ يومٍ في الفصل»
# The last day of the first term: the class makes a farewell party and the teacher plays a letter-hearing game with
# the five letters of the unit and their shapes, the ones that look or sound alike, «الذي / التي», «ماذا / متى», a word
# cut and built; the twins say what they can do now, the letter train reaches its last station of the term, and the
# teacher says goodbye until the next term.
R = "u5-09-review.json"
FF(R, "آخرُ يومٍ في الفصل", [
    S("class", "teacher", "اليوم آخر يوم بالفصل الأوّل! وقبل الحفلة، بنلعب ونراجع حروف الوحدة الخامسة.", p="teacher:wave", cam="wide",
      card=[("ض", "ضَادٌ"), ("ع", "عَيْنٌ"), ("ك", "كَافٌ"), ("و", "وَاوٌ"), ("ي", "يَاءٌ")]),
    PATH("girl", "الضاد: ض وضـ. العين: ع وعـ وـعـ وـع. الكاف: ك وكـ. الواو: و بس. والياء: ي ويـ.",
         [("ض", "ض  ضـ", "الضَّادُ"), ("ع", "ع  عـ  ـعـ  ـع", "الْعَيْنُ"), ("ك", "ك  كـ", "الْكَافُ"), ("و", "و", "الْوَاوُ"), ("ي", "ي  يـ", "الْيَاءُ")],
         title="قِطَارُ الْحُرُوفِ", dur=14,
         stop=Q("أيُّ حرفٍ له أربعةُ أشكال؟", ["ع", "ك", "و"], 0, id="g1ar1-u5-09-f1")),
    S("class", "teacher", "لعبة السمع! بقول كلمة، وإنتو بتلاقوا حرفها: ضِفْدَعٌ.", p="teacher:point", card=("🐸", "ضِفْدَعٌ")),
    CARDS("boy", "ضفدع بالضاد! مش بالدال، ومش بالصاد. والعين مش الغين، والكاف مش القاف، والواو مش الراء، والياء مش الباء.",
          [("ض", "ضِفْدَعٌ", "لَا د، لَا ص"), ("ع", "عَسَلٌ", "لَا غ"), ("ك", "كَلْبٌ", "لَا ق"), ("و", "وَرْدَةٌ", "لَا ر"), ("ي", "يَدٌ", "لَا ب")],
          title="أَسْمَعُ وَأُمَيِّزُ", cols=3,
          stop=Q("اسمعْ: كَلْبٌ. أيُّ حرفٍ في أوّلِها؟", ["ك", "ق", "ل"], 0, id="g1ar1-u5-09-f2")),
    SUK("teacher", "وبنميّز الساكن والمدّ: بَيْضٌ: بَيْ، الياء ساكنة. لَوْزٌ: لَوْ، الواو ساكنة. ثَعْلَبٌ: ثَعْ، العين ساكنة.", R, set="class",
        rows=[("بَيْضٌ", "بَيْ", "🥚"), ("لَوْزٌ", "لَوْ", "🌰"), ("ثَعْلَبٌ", "ثَعْ", "🦊")]),
    PARSE("girl", "وبقسّم عُصْفُورٌ: عُصْ، فُو، رٌ. وبركّب: كِـ، نَا، نٌ: كِنَانٌ.",
          [("عُصْ فُو رٌ ← عُصْفُورٌ", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "🐦"), ("كِـ نَا نٌ ← كِنَانٌ", ["مقطع", "مقطع", "مقطع", "", ""], [4], None, "👦")],
          title="أَقْرَأُ", dur=12),
    S("class", "boy", "أستاذة، جبت هديّة للحفلة! ماذا فيها؟ خمّنوا!", p="boy:hold", card=("🎁", "مَاذَا فِيهَا؟")),
    CARDS("teacher", "سؤال حلو! بـ«ماذا» منسأل عن الشي، وبـ«متى» منسأل عن الوقت: متى الحفلة؟ بعد الحصّة.",
          [("❓", "مَاذَا؟", "عَنِ الشَّيْءِ"), ("🕰️", "مَتَى؟", "عَنِ الْوَقْتِ")], title="مَاذَا؟ وَمَتَى؟",
          stop=Q("نسألُ عن الشيءِ بـ:", ["مَاذَا", "مَتَى"], 0, id="g1ar1-u5-09-f3")),
    PARSE("girl", "وأنا جبت دميتي: إنّها اللعبة الّتي أحبّها. وسامي جاب قطاره: إنّه القطار الّذي يحبّه. «الّذي» للمذكّر، و«الّتي» للمؤنّث.",
          [("اللُّعْبَةُ الَّتِي أُحِبُّهَا", ["", "مؤنّث", ""], [1], None, "🪆"), ("الْقِطَارُ الَّذِي يُحِبُّهُ", ["", "مذكّر", ""], [1], None, "🚂")],
          title="الَّذِي وَالَّتِي", dur=13,
          stop=Q("إِنَّهَا اللُّعْبَةُ ___ أُحِبُّهَا", ["الَّتِي", "الَّذِي"], 0, id="g1ar1-u5-09-f4")),
    CARDS("girl", "وقبل الحفلة: أنا أستطيع أسمع بلا ما أقاطع، وأسأل بماذا ومتى وأستخدم الّذي والّتي، وأحكي بهدوء وأستخدم إيديّ، وأتعرّف الحروف ض ع ك و ي متحرّكة وساكنة ومع المدّ، وأحلّل الكلمات وأركّبها وأنشد لعبتي بطّوطة.",
          [("👂", "أَتَجَنَّبُ مُقَاطَعَةَ الْمُتَحَدِّثِ فِي أَثْنَاءِ الِاسْتِمَاعِ"), ("❓", "أَسْأَلُ بِـ «مَاذَا، مَتَى»، وَأَسْتَخْدِمُ «الَّذِي، الَّتِي»"),
           ("🤲", "أَلْتَزِمُ الْهُدُوءَ، وَأَتَحَدَّثُ مُسْتَخْدِمًا يَدَيَّ"), ("🔤", "أَتَعَرَّفُ الْحُرُوفَ: ض، ع، ك، و، ي، مُتَحَرِّكَةً وَسَاكِنَةً وَمَعَ الْمَدِّ"),
           ("🦆", "أُحَلِّلُ الْكَلِمَاتِ وَأُرَكِّبُهَا، وَأُنْشِدُ «لُعْبَتِي بَطُّوطَةُ»")], title="أَنَا أَسْتَطِيعُ", cols=1, dur=24),
    CARDS("teacher", "وقطار الحروف وصل لآخر محطّة بالفصل الأوّل! شوفوا كل الحروف اللي تعلّمتوها.",
          [("①", "ا و ي ب م"), ("②", "ل د ن ر س"), ("③", "ف ص ق ح ز"), ("④", "ت ة ش ط ج"), ("⑤", "ض ع ك و ي")], title="قِطَارُ الْحُرُوفِ", cols=1, dur=14),
    S("class", "teacher", "خلّصنا الفصل الأوّل بحمد الله! فخورة فيكم يا أبطال، ومنلتقي بالفصل الجاي.", p="teacher:cheer girl:cheer boy:cheer",
      card=("🎓", "مَعَ السَّلَامَةِ")),
    S("class", "boy", "يلّا عالحفلة! مع السلامة يا معلّمتي!", p="boy:wave girl:wave"),
], practice=ap())
