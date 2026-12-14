"""Grade 1 Arabic, term 1, units 1-3 (u1-01 … u3-10): lesson films, built like grade 2 (f_g2ar1.py) but shorter and
simpler (age 6). Each lesson has its own little story with the twins' family; the talk is Jordanian, and the letters,
harakat, tanween, the words and the lesson's own texts (the stories heard, the sentences read, the nasheeds) are
sounded and read in Fusha with tashkeel by the narrator over book pages, word spotlights and cards (life/ArInsert.tsx:
tale, page, parse, naskh; EnInsert words; SciInsert cards/sort; IslInsert path). The texts come from the snapshot
g1ar1a_src.json (the lessons' say cards, as built), since the practice removes those cards from the lessons. After
the film: the life film, the book's exercises, tracing, the games and the quiz; no text pages. Units 4-5 of the same
term are in another module (f_g1ar1b.py)."""
import json, os
from lib import F, Q, S
from f_g4sc1 import choice, fill, tf
import f_g4en1 as _en, f_g4ar1 as _ar
from f_g4ar1 import o, RD, ap, _fu

T = "grade1-arabic-t1/"
SRC = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "g1ar1a_src.json")))


# where the film's inserts sit: each shot's set follows the speaker (a kid or the narrator stays where the film is,
# HERE; mum and dad are at home or out with the kids, the teacher in class, the seller in the shop)
HERE = "home"
_HOME = {"teacher": "class", "seller": "shop", "mom": "home", "dad": "home"}
_IN = {"home": {"girl", "boy", "dad", "mom"}, "class": {"girl", "boy", "teacher"}, "street": {"girl", "boy", "dad"},
       "park": {"girl", "boy", "dad"}, "shop": {"girl", "boy", "seller"}}


def at(who, set=None):
    if set: return set
    return HERE if who is None or who in _IN.get(HERE, ()) else _HOME[who]


def W(who, say, items, title=None, stop=None, dur=None, set=None):
    return _en.W(who, say, items, title=title, stop=stop, dur=dur, set=at(who, set))


def SORT(who, say, bins_, items, title=None, stop=None, dur=None, set=None):
    return _en.SORT(who, say, bins_, items, title=title, stop=stop, dur=dur, set=at(who, set))


def CARDS(who, say, items, title=None, cols=None, stop=None, dur=None, set=None):
    return _en.CARDS(who, say, items, title=title, cols=cols, stop=stop, dur=dur, set=at(who, set))


def PATH(who, say, items, title=None, stop=None, dur=None, set=None):
    return _en.PATH(who, say, items, title=title, stop=stop, dur=dur, set=at(who, set))


def PARSE(who, say, lines, title=None, stop=None, dur=None, set=None):
    return _ar.PARSE(who, say, lines, title=title, stop=stop, dur=dur, set=at(who, set))


def NASKH(who, say, words, title=None, letter=None, stop=None, dur=None, set=None):
    return _ar.NASKH(who, say, words, title=title, letter=letter, stop=stop, dur=dur, set=at(who, set))


def PAGE(say, lines, title=None, hl=(), look=None, e=None, stop=None, dur=None, set=None):
    """a book page / poem / board read by the narrator in Fusha"""
    return _ar.PAGE(say, lines, title=title, hl=hl, look=look, e=e, stop=stop, dur=dur, set=at(None, set))


def NAR(say, bg, items=(), cap=None, zoom=None, fx=None, stop=None, dur=None):
    """the lesson's own text, read in Fusha by the narrator over a picture"""
    return _ar.NAR(say, bg, items, cap=cap, zoom=zoom, fx=fx, stop=stop, dur=dur, set=HERE)


def src(rel, title):
    """the lesson's say cards titled `title` (as built), in order"""
    out = [s for s in SRC[T + rel] if s["title"] == title]
    assert out, (rel, title)
    return out


def txt(rel, title):
    return [s["text"] for s in src(rel, title)]


def sp(s, cut=("ردِّد بعدي: ", "اقرأ معي: ", "اسمع: ")):
    """what a card says aloud (its own spoken line when it has one), without the book's «repeat after me» lead"""
    t = s.get("say") or s["text"]
    for c in cut:
        if t.startswith(c): t = t[len(c):]
    return t.strip()


def qid(rel, n):
    return f"g1ar1-{rel[:5]}-f{n}"


def QS(rel, n, prompt, options, answer=0):
    return Q(prompt, options, answer, id=qid(rel, n))


def REP(rel, title="أُرَدِّدُ مُنْتَبِهاً", stop=None, dur=None, set=None, m=None):
    """the lesson's «repeat after me» words in the word spotlight, sounded one by one by the narrator in Fusha;
    m = {word: small line under it}"""
    cs = src(rel, "أُرَدِّدُ مُنْتَبِهاً")
    items = [(c.get("emoji") or "🔤", c["text"].strip(), (m or {}).get(c["text"].strip())) for c in cs]
    say = ". ".join(sp(c) for c in cs) + "."
    return _fu(W(None, say, items, title=title, stop=stop, dur=dur or round(3 + 1.6 * len(items) + (1.5 * len(items) if m else 0)), set=set), None)


def SND(rel, letter, stop=None, set=None, dur=None):
    """the letter with the three harakat (short) and with the three madd letters (long), read by the narrator"""
    a = src(rel, f"أَنْطِقُ {letter} مَعَ الْحَرَكَاتِ")[0]
    b = src(rel, "الْمَقْطَعُ الطَّوِيلُ")[0]
    return PAGE(f"{sp(a)}. {sp(b)}.", [a["text"].strip(), b["text"].strip()], title="قَصِيرٌ وَطَوِيلٌ", e="🎵", stop=stop, dur=dur or 11, set=set)


def SAK(who, say, rel, stop=None, set=None, dur=None, title="أُمَيِّزُ السَّاكِنَ"):
    """the words where the letter carries a sukun: word ← the closed syllable"""
    items = []
    for c in src(rel, title):
        w, s = [x.strip() for x in c["text"].split("←")]
        items.append((c.get("emoji") or "⭕", w, s))
    return CARDS(who, say, items, title=title, cols=len(items), stop=stop, dur=dur or 13, set=set)


def SEN(rel, title="أَقْرَأُ الْجُمْلَةَ", stop=None, set=None, dur=None, e="📖"):
    """the lesson's sentences, read by the narrator"""
    c = src(rel, title)[0]
    lines = [x.strip() for x in c["text"].replace("\n", "   ").split("   ") if x.strip()]
    return PAGE(sp(c), lines, title="أَقْرَأُ", e=e, stop=stop, dur=dur or 4 + 3 * len(lines), set=set)


def SEG(who, say, rows, title="أُحَلِّلُ وَأُرَكِّبُ", stop=None, set=None, dur=None):
    """words cut into syllables, tile by tile: rows = [(syllables, word, emoji)]"""
    lines = [(" ".join(p), ["مقطع"] * len(p), [], " + ".join(p) + " = " + w, e) for p, w, e in rows]
    return PARSE(who, say, lines, title=title, stop=stop, dur=dur or 6 + 4 * len(rows), set=set)


def FORMS(who, say, items, title, stop=None, set=None, dur=None):
    """the shapes of a letter: items = [(emoji of an example, shape, where / example)]"""
    return CARDS(who, say, items, title=title, cols=len(items), stop=stop, dur=dur or 12, set=set)


def WRITE(who, say, letter, words, title, stop=None, set=None, dur=None):
    return NASKH(who, say, words, title=title, letter=letter, stop=stop, dur=dur or 13, set=set)


def NCARDS(say, items, title, cols=None, stop=None, set=None, dur=None):
    """cards read by the narrator in Fusha"""
    return _fu(CARDS(None, say, items, title=title, cols=cols, stop=stop, dur=dur, set=set), None)


def EXIT(lines, stop=None, dur=None):
    """the unit's exit card: what I can do now, read by the narrator"""
    return PAGE("أَنَا أَسْتَطِيعُ: " + "، ".join(lines) + ".", lines, title="بِطَاقَةُ خُرُوجٍ: أَنَا أَسْتَطِيعُ", e="✅", stop=stop, dur=dur or 5 + 3.5 * len(lines))


def POEM(rows, title, e="🎵", stop=None, set=None, dur=None):
    """a nasheed on a poem page, read in full by the narrator: rows = [(first half, second half)]"""
    say = ". ".join(f"{a}، {b}" for a, b in rows) + "."
    return PAGE(say, [f"{a} ... {b}" for a, b in rows], title=title, look="poem", e=e, stop=stop, dur=dur or 6 + 5 * len(rows), set=set)


# ================================================================== unit 1: أسرتي
# ------------------------------------------------------------------ u1-01 listening: «صورةٌ ناقصة»
# Sami takes the family photo and isn't in it. Mum says Bayan did the same in a story and tells «أسرة بيان» (in Fusha
# over the garden, the window and the painting) after showing how we sit to listen; then who, where and what happened,
# the order of events, the title, and «أنا / نحن». Sami takes a new photo with himself in it.
R = "u1-01-listen.json"
P = txt(R, "أُسْرَةُ بَيَانَ")
F(T + R, "صورةٌ ناقصة", [
    S("home", "boy", "يلّا كلّكم اوقفوا جنب بعض! رح أصوّركم صورة حلوة.", p="boy:hold", cam="wide", card=("📸", "صُورَةُ الْأُسْرَةِ")),
    S("home", "girl", "شوفوا الصورة! بابا وماما وأنا... بس وين سامي؟ مش موجود!", p="girl:point"),
    S("home", "mom", "سامي نسي يصوّر حاله، متل بيان بالقصّة! تعالوا اسمعوها.", p="mom:point"),
    CARDS("mom", "بس أوّل إشي، كيف بنقعد وإحنا بنسمع؟ ظهرنا مستقيم، وإيدينا قدّامنا، وعيونّا على اللي بيحكي.",
          [("🧍", "ظَهْرِي مُسْتَقِيمٌ"), ("🙌", "يَدَايَ أَمَامِي"), ("👀", "عَيْنَايَ عَلَى الْمُتَحَدِّثِ")], title="الْجِلْسَةُ الصَّحِيحَةُ", dur=11,
          stop=QS(R, 1, "وأنا أستمعُ، عَيْنايَ:", ["عَلَى الْمُتَحَدِّثِ", "عَلَى اللُّعْبَةِ"])),
    NAR(P[0], "garden", [o("☀️", 1250, 220, 110, "glow"), o("👨‍👩‍👧‍👦", 700, 560, 140, "walk", to=(800, 560)), o("🍇", 1050, 420, 90, "pop", a=0.5, n="الْعِنَبُ")], cap="أسرةُ بيان"),
    NAR(P[1], "garden", [o("🪟", 400, 380, 150, "pop", n="النَّافِذَةُ"), o("👧", 400, 400, 70, "pop", a=0.2, n="بيان"), o("🍇", 950, 330, 90, "sway", a=0.4, n="الْعَرِيشَةُ"),
                         o("👨", 860, 580, 90, "pop", a=0.5), o("👩", 1000, 580, 90, "pop", a=0.55), o("👦", 1140, 600, 80, "pop", a=0.6, n="مازن")],
        stop=QS(R, 2, "مِنْ أينَ رأتْ بيانُ أسرتَها؟", ["مِنَ النَّافِذَةِ", "مِنَ الْبَابِ"])),
    NAR(P[2], "room", [o("👧", 600, 580, 110, "bounce"), o("🖍️", 850, 560, 80, "pop", a=0.3, n="عُلْبَةُ الْأَلْوَانِ"), o("🖼️", 1100, 450, 130, "grow", a=0.5, n="لَوْحَةٌ جَمِيلَةٌ")]),
    NAR(P[3], "garden", [o("👧", 500, 580, 100, "walk", to=(800, 580)), o("🖼️", 600, 470, 90, "walk", to=(900, 470))]),
    NAR(P[4], "garden", [o("👦", 700, 580, 110, "pop", n="مازن"), o("🖼️", 950, 460, 120, "pop"), o("❓", 820, 330, 90, "pop", a=0.4)]),
    NAR(P[5], "garden", [o("😊", 600, 420, 90, "pop"), o("🖼️", 850, 460, 130, "glow", a=0.2), o("👨‍👩‍👧‍👦", 1100, 570, 120, "pop", a=0.6)],
        stop=QS(R, 3, "مَنْ نسيتْ بيانُ أنْ ترسمَ أوّلاً؟", ["نَفْسَهَا", "مَازِنًا"])),
    CARDS("dad", "مين بالقصّة؟ بيان، وأخوها مازن، والأب، والأمّ. ووين كانوا؟ بالحديقة، تحت العريشة.",
          [("👧", "بَيَانُ"), ("👦", "مَازِنٌ"), ("👨", "الْأَبُ"), ("👩", "الْأُمُّ"), ("🍇", "الْحَدِيقَةُ", "تَحْتَ الْعَرِيشَةِ")], title="شَخْصِيَّاتُ الْقِصَّةِ وَمَكَانُهَا", cols=5, dur=12),
    PATH("girl", "وأنا برتّب اللي صار: الأسرة طلعت تقطف عنب، وبيان شافتهم من الشبّاك، ورسمتهم، ومازن سألها: وينك إنتِ؟ فرسمت حالها.",
         [("🍇", "خَرَجَتِ الْأُسْرَةُ"), ("🪟", "رَأَتْهُمْ بَيَانُ"), ("🎨", "رَسَمَتْهُمْ"), ("❓", "سَأَلَهَا مَازِنٌ"), ("😊", "رَسَمَتْ نَفْسَهَا")], title="أَحْدَاثُ الْقِصَّةِ", dur=14),
    PARSE("mom", "بيان قالت: «أنا أحبّ الرسم»، «أنا» لمّا أحكي عن حالي. والأمّ قالت: «نحن أسرة جميلة»، «نحن» عنّي وعن غيري.",
          [("أَنَا أُحِبُّ الرَّسْمَ", ["عَنْ نَفْسِي", "", ""], [0], None, "👧"), ("نَحْنُ أُسْرَةٌ جَمِيلَةٌ", ["عَنِّي وَعَنْ غَيْرِي", "", ""], [0], None, "👨‍👩‍👧‍👦")],
          title="أَنَا وَنَحْنُ", dur=13,
          stop=QS(R, 4, "___ نُحِبُّ أُمَّنَا.", ["نَحْنُ", "أَنَا"])),
    S("home", "dad", "واسم القصّة: «أسرة بيان». عجبتكم؟ كل واحد يحكي رأيه.", p="dad:point", card=("📖", "أُسْرَةُ بَيَانَ")),
    S("home", "boy", "عجبتني! وهلّق رح أصوّر حالي معكم. نحن أسرة جميلة!", p="boy:cheer girl:cheer", card=("🤳", "نَحْنُ أُسْرَةٌ جَمِيلَةٌ")),
], practice=ap(add=[tf("g1ar1-u1-01-x1", "قَطَفَتِ الْأُسْرَةُ الْعِنَبَ فِي الْحَدِيقَةِ", True)]))


# ------------------------------------------------------------------ u1-02 speaking: «بعد العشاء»
# After dinner everyone helps; Sami talks over Layan and learns to wait his turn. Dad shows three pictures of a family
# that helps (the vineyard, the table, the kitchen), the kids tell them in order and say how they help at home; then
# Mum sings the nasheed of the madd letters and the harakat: long «بَا بُو بِي», short «بَ بُ بِ».
R = "u1-02-speak.json"
N = src(R, "أَحْرُفُ الْمَدِّ وَالْحَرَكَاتُ")
F(T + R, "بعد العشاء", [
    S("home", "mom", "خلص العشاء! مين بيساعدني بترتيب المطبخ؟", p="mom:point", cam="wide", card=("🍽️", "بَعْدَ الْعَشَاءِ")),
    S("home", "girl", "أنا بساعدك يا ماما! بلمّ الصحون، و...", p="girl:hold"),
    S("home", "boy", "وأنا بمسح الطاولة! وأنا أشطر منها!", p="boy:point"),
    S("home", "dad", "سامي، ليان ما خلّصت حكيها. منحترم حقّ غيرنا بالحكي، وما منقاطع حدا، ومنستنّى دورنا.", p="dad:point",
      stop=QS(R, 1, "وأنا أتحدّثُ معَ الآخرين:", ["أَنْتَظِرُ دَوْرِي", "أُقَاطِعُهُمْ"])),
    NAR("الصُّورَةُ الْأُولَى: فِي الْبُسْتَانِ، الْأَبُ وَالْأُمُّ وَالْأَوْلَادُ يَقْطِفُونَ الْعِنَبَ مَعًا.", "garden",
        [o("👨", 500, 560, 100, "pop"), o("👩", 680, 560, 100, "pop", a=0.1), o("👧", 860, 590, 80, "pop", a=0.2), o("👦", 1000, 590, 80, "pop", a=0.25), o("🍇", 1200, 420, 100, "sway", a=0.4)], cap="الصورةُ الأولى"),
    NAR("الصُّورَةُ الثَّانِيَةُ: تَجْلِسُ الْأُسْرَةُ حَوْلَ الْمَائِدَةِ، وَتَأْكُلُ طَعَامًا صِحِّيًّا مَعًا.", "kitchen",
        [o("🍽️", 800, 560, 140, "pop"), o("🥗", 650, 520, 80, "pop", a=0.3), o("🍇", 950, 520, 80, "pop", a=0.4), o("👨‍👩‍👧‍👦", 800, 360, 120, "pop", a=0.6)], cap="الصورةُ الثانية",
        stop=QS(R, 2, "أيُّ طعامٍ صحّيّ؟", ["الْعِنَبُ", "الْمَصَّاصَةُ"])),
    NAR("الصُّورَةُ الثَّالِثَةُ: فِي الْمَطْبَخِ، الْأُمُّ تَغْسِلُ الصُّحُونَ، وَالْأَبُ يُنَظِّفُ، وَالْبِنْتُ تُسَاعِدُهُمَا.", "kitchen",
        [o("👩", 520, 560, 100, "pop"), o("🧽", 620, 470, 70, "shake", a=0.2), o("👨", 850, 560, 100, "pop", a=0.3), o("🧹", 950, 520, 80, "sway", a=0.4), o("👧", 1150, 590, 80, "bounce", a=0.6)], cap="الصورةُ الثالثة"),
    PATH("girl", "بحكيها بالترتيب: أوّل إشي قطفوا العنب، بعدين أكلوا مع بعض، وآخر إشي نظّفوا المطبخ. كلّ واحد بالأسرة بيساعد!",
         [("🍇", "تَقْطِفُ الْعِنَبَ"), ("🍽️", "تَأْكُلُ مَعًا"), ("🧽", "تُنَظِّفُ الْمَطْبَخَ")], title="أُرَتِّبُ الصُّوَرَ", dur=12),
    S("home", "boy", "دوري! أنا بساعد أهلي: برتّب سريري، وبلمّ ألعابي عن الأرض.", p="boy:cheer", card=("🛏️", "أُرَتِّبُ سَرِيرِي")),
    S("home", "mom", "برافو! وهلّق نشيد حلو: «أحرف المدّ والحركات». اسمعوا وردّدوا.", p="mom:point"),
    PAGE(" ".join(sp(c) + "." for c in N), [c["text"].strip() for c in N], title="أَحْرُفُ الْمَدِّ وَالْحَرَكَاتُ", e="🎶", dur=22),
    CARDS("mom", "بَا، بُو، بِي: صوت طويل، فيه ألف وواو وياء. وبَ، بُ، بِ: صوت قصير، فيه فتحة وضمّة وكسرة.",
          [("🐍", "بَا", "طَوِيلٌ"), ("🐍", "بُو", "طَوِيلٌ"), ("🐍", "بِي", "طَوِيلٌ"), ("🐜", "بَ", "قَصِيرٌ"), ("🐜", "بُ", "قَصِيرٌ"), ("🐜", "بِ", "قَصِيرٌ")],
          title="مَدٌّ طَوِيلٌ وَمَدٌّ قَصِيرٌ", cols=3, dur=14,
          stop=QS(R, 3, "أيُّها صوتٌ طويل؟", ["بُو", "بُ"])),
    S("home", "girl", "بَا بَ، بُو بُ، بِي بِ! يلّا يا سامي، ننشدها وإحنا بنرتّب.", p="girl:cheer boy:cheer"),
], practice=ap(add=[choice("g1ar1-u1-02-x1", "كم صوتاً للمدِّ الطويل؟", ["ثَلَاثَةٌ", "اثْنَانِ"])]))


# ------------------------------------------------------------------ u1-03 madd alif: «سهرةُ سيدو»
# An evening at Grandpa's house by the fire: his cane, the fire, Sami's goal in the yard and Grandma's sweets. Layan
# notices that some words «stretch»: the alif after a fatha makes a long sound. The two shapes (ا, ى), hearing the long
# sound, finding the alif in the word, filling the missing alif and writing it.
R = "u1-03-alif.json"
F(T + R, "سهرةُ سيدو", [
    S("home", "dad", "الليلة سهرتنا عند سيدو بداره! شوفوا النار الدافية.", p="dad:point", cam="wide", card=[("🏠", "دَار"), ("🔥", "نَار")]),
    S("home", "girl", "سيدو بيقول: نااار، داااار... ليش بيمدّ صوته؟", p="girl:think"),
    S("home", "mom", "لأنّ فيها حرف مدّ: الألف! بتخلّي الصوت طويل. اسمعي: بَ قصير، بَا طويل.", p="mom:point", card=[("🐜", "بَ"), ("🐍", "بَا")]),
    PAGE(sp(src(R, "تَذَكَّرْ")[0]), [src(R, "تَذَكَّرْ")[0]["text"]], title="تَذَكَّرْ", hl=["بَا"], e="📌", dur=10,
         stop=QS(R, 1, "أيُّهما صوتٌ طويل؟", ["دَا", "دَ"])),
    FORMS("mom", "والألف إلها شكلين: ألف واقفة، متل بكلمة دار، وألف بتشبه الياء بلا نقط، بتيجي بآخر الكلمة، متل حلوى.",
          [("🏠", "ا", "دَار"), ("🍬", "ى", "حَلْوَى")], title="لِلْأَلِفِ شَكْلَانِ"),
    REP(R),
    S("home", "boy", "وأنا سجّلت هدف بالمرمى! مَرْمَى: آخرها ألف شكلها متل الياء بلا نقط!", p="boy:cheer", card=("🥅", "مَرْمَى"),
      stop=QS(R, 2, "أيُّ كلمةٍ تنتهي بالألف ( ى )؟", ["حَلْوَى", "نَار"])),
    S("home", "dad", "وعصا سيدو: عَ... صَا. وين الألف؟ بآخرها! وبكلمة دار؟ بالنصّ.", p="dad:point", card=[("🦯", "عَصَا"), ("🏠", "دَار")]),
    SORT("girl", "بلعب لعبة: بسمع الكلمة، فيها مدّ الألف ولا لأ؟ نار فيها، فول لأ، بارد فيها، قرد لأ، ومستشفى فيها!",
         [("✅", "فِيهَا الْأَلِفُ"), ("❌", "لَيْسَ فِيهَا")], [("🔥", "نَار", 0), ("🫘", "فُول", 1), ("🧊", "بَارِد", 0), ("🐒", "قِرْد", 1), ("🏥", "مُسْتَشْفَى", 0)],
         title="أَسْمَعُ وَأُمَيِّزُ", dur=14),
    S("home", "mom", "سؤال: «غَزَال» ناقصها ألف: غَزَ... ل. شو بنحطّ؟ ألف واقفة، لأنّها بنصّ الكلمة.", p="mom:point", card=("🦌", "غَزَ_ل"),
      stop=QS(R, 3, "أُكملُ: غَزَ___ل", ["ا", "ى"])),
    WRITE("mom", "ومنكتب الألف من فوق لتحت، خطّ واحد. والألف اللي بتشبه الياء: منبلّش من فوق ومندوّر.", "ا", ["دَار", "نَار", "عَصَا", "حَلْوَى"], title="أَكْتُبُ الْأَلِفَ"),
    S("home", "girl", "سيدو! نااار، داااار، حلوى... صرت أسمع الألف بكل كلمة!", p="girl:cheer boy:cheer"),
], practice=ap(add=[fill("g1ar1-u1-03-x1", "عَصَ___", ["ا", "ى"], prompt="أُكملُ الكلمة بالألف المناسبة")]))


# ------------------------------------------------------------------ u1-04 madd waw: «فطورُ الجمعة»
# Friday breakfast: beans (فول), berries (توت), a cup (كوب), and Sami's toy horn (بوق) that wakes everyone up. The waw
# after a damma makes a long sound; it has one shape and doesn't join the letter after it; hearing it, filling it in and
# writing it (a small head, then the tail down).
R = "u1-04-waw.json"
HERE = "home"
F(T + R, "فطورُ الجمعة", [
    S("home", "boy", "تووووت! صباح الخير! يوم الجمعة، يوم الفطور الطيّب!", p="boy:cheer", cam="wide", card=("🎺", "بُوق")),
    S("home", "mom", "صباح النور! بس شو هالبوق؟ صحّيت كل الجيران! تعالوا افطروا.", p="mom:point"),
    S("home", "girl", "فول، وتوت، وكوب حليب... كلّها فيها صوت ممدود: فُوووول!", p="girl:think", card=[("🫘", "فُول"), ("🫐", "تُوت"), ("☕", "كُوب")]),
    PAGE(sp(src(R, "تَذَكَّرْ")[0]), [src(R, "تَذَكَّرْ")[0]["text"]], title="حَرْفُ الْمَدِّ الْوَاوُ", hl=["بُو"], e="📌", dur=11,
         stop=QS(R, 1, "حرفُ المدِّ الواو يأتي قبلَه حرفٌ حركتُه:", ["الضَّمَّةُ", "الْفَتْحَةُ"])),
    REP(R),
    FORMS("dad", "الواو إلها شكل واحد بس، وما بتمسك بالحرف اللي بعدها. شوفوا: بكلمة فول، الواو ما مسكت اللام.",
          [("🫘", "و", "فُول"), ("🎺", "و", "بُوق")], title="لِلْوَاوِ شَكْلٌ وَاحِدٌ",
          stop=QS(R, 2, "كم شكلاً لحرفِ الواو؟", ["شَكْلٌ وَاحِدٌ", "شَكْلَانِ"])),
    CARDS("mom", "بُ قصيرة، بُو طويلة. فُ قصيرة، فُو طويلة. الضمّة صوت قصير، والواو بتمدّه.",
          [("🐜", "بُ", "قَصِيرٌ"), ("🐍", "بُو", "طَوِيلٌ"), ("🐜", "فُ", "قَصِيرٌ"), ("🐍", "فُو", "طَوِيلٌ")], title="قَصِيرٌ وَطَوِيلٌ", cols=4, dur=12),
    SORT("boy", "بلعب: فيها مدّ الواو ولا لأ؟ زيتون فيها، صابون فيها، نار لأ، نجوم فيها، وحليب لأ!",
         [("✅", "فِيهَا الْوَاوُ"), ("❌", "لَيْسَ فِيهَا")], [("🫒", "زَيْتُون", 0), ("🧼", "صَابُون", 0), ("🔥", "نَار", 1), ("⭐", "نُجُوم", 0), ("🥛", "حَلِيب", 1)],
         title="أَسْمَعُ وَأُمَيِّزُ", dur=14),
    S("home", "dad", "سؤال: «حُوت» ناقصها واو: حُ... ت. وين بنحطّها؟ بالنصّ، بعد الحاء المضمومة.", p="dad:point", card=("🐋", "حُ_ت"),
      stop=QS(R, 3, "أُكملُ: حُ___ت", ["و", "ا"])),
    WRITE("mom", "ومنكتب الواو: راس صغير، بعدين منزّل الذيل لتحت.", "و", ["فُول", "تُوت", "كُوب", "بُوق"], title="أَكْتُبُ الْوَاوَ"),
    S("home", "boy", "تووووت! بُوق، فُول، تُوت... الواو بتمدّ الصوت!", p="boy:cheer girl:cheer"),
], practice=ap(add=[tf("g1ar1-u1-04-x1", "حرفُ الواو يتّصلُ بالحرفِ الذي يأتي بعدَه", False)]))


# ------------------------------------------------------------------ u1-05 madd yaa: «عربةُ التسوّق»
# At the shop, Layan and Sami fill the cart for Grandpa (جدّي): milk, a shirt, juice, a watermelon, figs. The yaa
# after a kasra makes a long sound; its two shapes (ي at the end, يـ at the start and in the middle), always two dots
# below; then the three madd letters with the harakat they follow.
R = "u1-05-yaa.json"
HERE = "shop"
F(T + R, "عربةُ التسوّق", [
    S("shop", "seller", "أهلين يا شباب! شو بدكم اليوم؟", p="seller:wave", cam="wide"),
    S("shop", "girl", "بدنا أغراض لسيدو: حليب، وعصير، وبطّيخة، وتين!", p="girl:point", card=[("🥛", "حَلِيب"), ("🧃", "عَصِير"), ("🍉", "بَطِّيخ")]),
    S("shop", "boy", "حَلِيييب، عَصِيييير... كلها فيها صوت ياء ممدود!", p="boy:think"),
    PAGE(sp(src(R, "تَذَكَّرْ")[0]), [src(R, "تَذَكَّرْ")[0]["text"]], title="حَرْفُ الْمَدِّ الْيَاءُ", hl=["بِي"], e="📌", dur=10,
         stop=QS(R, 1, "حرفُ المدِّ الياء يأتي قبلَه حرفٌ حركتُه:", ["الْكَسْرَةُ", "الضَّمَّةُ"])),
    REP(R),
    FORMS("seller", "والياء إلها شكلين: بآخر الكلمة بذيل بيدوّر، متل جدّي، وبأوّلها ونصّها سنّ صغير، متل حليب. وتحتها دايماً نقطتين.",
          [("👴", "ي", "جَدِّي"), ("🥛", "يـ", "حَلِيب")], title="لِلْيَاءِ شَكْلَانِ",
          stop=QS(R, 2, "كم نقطةً تحتَ الياء؟", ["نُقْطَتَانِ", "نُقْطَةٌ وَاحِدَةٌ"])),
    S("shop", "boy", "وهاد قميص لسيدو! قَمِيص: الياء بالنصّ، يعني يـ.", p="boy:hold", card=("👕", "قَمِيص")),
    SORT("girl", "بفرز: الياء بآخر الكلمة ولا بنصّها؟ أبي وأخي وهاني بالآخر، وتين وفيل وريش بالنصّ.",
         [("ي", "فِي آخِرِ الْكَلِمَةِ"), ("يـ", "فِي وَسَطِهَا")], [("👨", "أَبِي", 0), ("🌿", "تِين", 1), ("👦", "أَخِي", 0), ("🐘", "فِيل", 1), ("🪶", "رِيش", 1), ("🧒", "هَانِي", 0)],
         title="أَيْنَ الْيَاءُ؟", dur=15),
    CARDS("seller", "وهيك صاروا عندكم أحرف المدّ التلاتة: الفتحة بتمدّها الألف، والضمّة بتمدّها الواو، والكسرة بتمدّها الياء.",
          [("ـَ", "الْفَتْحَةُ", "ا  ى"), ("ـُ", "الضَّمَّةُ", "و"), ("ـِ", "الْكَسْرَةُ", "ي  يـ")], title="أَحْرُفُ الْمَدِّ الثَّلَاثَةُ", cols=3, dur=14,
          stop=QS(R, 3, "الكسرةُ يمدُّها حرف:", ["الْيَاءُ", "الْوَاوُ"])),
    WRITE("girl", "وأنا بكتب الياء: بآخر الكلمة ذيل بيدوّر، وبأوّلها ونصّها سنّ صغير، وتحتها نقطتين.", "ي", ["حَلِيب", "قَمِيص", "جَدِّي", "عَصِير"], title="أَكْتُبُ الْيَاءَ"),
    S("shop", "boy", "ا، و، ي! خلصنا أحرف المدّ، وخلصنا أغراض سيدو كمان!", p="boy:cheer girl:cheer seller:cheer"),
], practice=ap(add=[fill("g1ar1-u1-05-x1", "تِ___ن", ["ي", "و"], prompt="أُكملُ الكلمة بحرف المدّ المناسب")]))


# ------------------------------------------------------------------ u1-06 nasheed: «ألبومُ الصور»
# On a rainy afternoon Mum opens the family photo album: Layan's smile with her toy, Mum hugging her, the sisters
# laughing, a trip to Jordan's mountains. Each photo matches a line of «أسرتي»; the narrator sings it line by line and
# then whole; who surrounds the singer, how the sister laughs, and loving Jordan like the family.
R = "u1-06-nasheed.json"
HERE = "home"
L = [c["text"].split("   ") for c in src(R, "أُسْرَتِي")]
L = [(a.strip(), b.strip()) for a, b in L]
F(T + R, "ألبومُ الصور", [
    S("home", "mom", "الدنيا بتشتّي... تعالوا نتفرّج على ألبوم صور العيلة!", p="mom:hold", cam="wide", card=("📔", "أَلْبُومُ الصُّوَرِ")),
    S("home", "girl", "هاي أنا صغيرة مع لعبتي! وبضحك!", p="girl:point"),
    NAR(f"{L[0][0]}، {L[0][1]}.", "room", [o("👧", 700, 560, 130, "bounce"), o("🧸", 950, 590, 90, "pop", a=0.4), o("😊", 700, 330, 80, "pop", a=0.8)], cap="أسرتي"),
    S("home", "mom", "وهاي أنا حاضنتك. الأمّ بتحيط ولادها، وبتخلّي فرحتهم دايمة.", p="mom:point"),
    NAR(f"{L[1][0]}، {L[1][1]}.", "room", [o("👩", 700, 540, 140, "pop"), o("👧", 820, 600, 90, "pop", a=0.3), o("💞", 760, 330, 80, "float", a=0.6)],
        stop=QS(R, 1, "مَنْ تُحيطُ الطفلَ في النشيد؟", ["أُمِّي", "أُخْتِي"])),
    S("home", "boy", "وهاي ليان وأختنا الصغيرة، بيضحكوا نفس الضحكة!", p="boy:point"),
    NAR(f"{L[2][0]}، {L[2][1]}.", "garden", [o("👧", 620, 570, 110, "bounce"), o("👧", 820, 590, 90, "bounce", a=0.3), o("😄", 720, 330, 80, "pop", a=0.6)],
        stop=QS(R, 2, "كيف تضحكُ الأختُ في النشيد؟", ["مِثْلَ ضِحْكَتِي", "بِصَوْتٍ عَالٍ"])),
    S("home", "dad", "وهاي رحلتنا لجبال الأردن. منحبّ بلدنا متل ما منحبّ عيلتنا.", p="dad:point"),
    NAR(f"{L[3][0]}، {L[3][1]}.", "mountain", [o("🇯🇴", 760, 300, 120, "sway"), o("👨‍👩‍👧‍👦", 760, 580, 130, "walk", to=(860, 580))], fx="dawn"),
    POEM(L, "أُسْرَتِي", e="👨‍👩‍👧‍👦",
         stop=QS(R, 3, "نُحِبُّ الأردنَّ كما نُحِبُّ:", ["أُسْرَتَنَا", "لُعْبَتَنَا"])),
    PATH("girl", "وبرتّب النشيد: أوّل إشي بسمتي ولعبتي، بعدين أمّي، بعدين أختي، وآخر إشي أردنّنا.",
         [("😊", "يَا بَسْمَتِي"), ("👩", "أُمِّي مَعِي"), ("👧", "أُخْتِي هُنَا"), ("🇯🇴", "أُرْدُنُّنَا")], title="أُرَتِّبُ النَّشِيدَ", dur=12),
    S("home", "boy", "يلّا ننشدها كلّنا مع بعض! يا بسمتي يا بسمتي!", p="boy:cheer girl:cheer mom:cheer dad:cheer"),
], practice=ap(add=[tf("g1ar1-u1-06-x1", "فِي النَّشِيدِ: الْأُخْتُ تَضْحَكُ مِثْلَ ضِحْكَتِي", True)]))


# ------------------------------------------------------------------ u1-07 harakat and sukun: «علاماتُ الكعك»
# Layan and Mum decorate biscuits with letters; Sami asks why the little marks matter. A line above (fatha), a little
# waw above (damma), a line below (kasra), and a little circle on a letter with no haraka (sukun): صَبْ، قُنْ، مِسْ،
# تَمْر، مِلْح.
R = "u1-07-harakat.json"
HERE = "home"
H = {c["title"]: c for c in SRC[T + R]}
F(T + R, "علاماتُ الكعك", [
    S("home", "mom", "يلّا نزيّن الكعك بالحروف! كل حرف إله علامة صغيرة.", p="mom:hold", cam="wide", card=("🍪", "بَ  بُ  بِ")),
    S("home", "boy", "ليش هالعلامات الزغيرة؟ الحرف حلو لحاله!", p="boy:think"),
    S("home", "girl", "لأ! العلامة بتغيّر صوت الحرف: بَ، بُ، بِ... كلّ وحدة صوتها غير!", p="girl:point"),
    NCARDS(f"{sp(H['الْفَتْحَةُ'])}. {sp(H['الضَّمَّةُ'])}. {sp(H['الْكَسْرَةُ'])}.",
           [("⬆️", "ـَ", "بَ  مَ  رَ"), ("🔵", "ـُ", "بُ  مُ  رُ"), ("⬇️", "ـِ", "بِ  مِ  رِ")], "الْفَتْحَةُ وَالضَّمَّةُ وَالْكَسْرَةُ", cols=3, dur=20),
    S("home", "mom", "الفتحة خطّ زغير فوق الحرف، والضمّة واو زغيرة فوقه، والكسرة خطّ زغير تحته.", p="mom:point",
      stop=QS(R, 1, "الكسرةُ خطٌّ صغيرٌ:", ["تَحْتَ الْحَرْفِ", "فَوْقَ الْحَرْفِ"])),
    S("home", "boy", "وهاي الدائرة الزغيرة؟ شو اسمها؟", p="boy:point", card=("⭕", "ـْ")),
    PAGE(sp(H["السُّكُونُ"]), [H["السُّكُونُ"]["text"].strip()], title="السُّكُونُ", e="⭕", dur=10),
    SAK(None, " ".join(sp(c) for c in src(R, "أَسْمَعُ السَّاكِنَ")), R, title="أَسْمَعُ السَّاكِنَ", dur=15,
        stop=QS(R, 2, "أيُّ حرفٍ ساكنٌ في «صَبْ»؟", ["الْبَاءُ", "الصَّادُ"])),
    S("home", "dad", "وعلى الصحن: تَمْر ومِلْح. بتَمْر الميم ساكنة، وبمِلْح اللام ساكنة. صوتها قصير ومتوقّف.", p="dad:point",
      card=[("🌴", "تَمْر"), ("🧂", "مِلْح")]),
    SORT("girl", "بفرز الكعك حسب العلامة: بَ فتحة، مُ ضمّة، رِ كسرة، بْ سكون.",
         [("ـَ", "فَتْحَةٌ"), ("ـُ", "ضَمَّةٌ"), ("ـِ", "كَسْرَةٌ"), ("ـْ", "سُكُونٌ")],
         [("🍪", "بَ", 0), ("🍪", "مُ", 1), ("🍪", "رِ", 2), ("🍪", "بْ", 3), ("🍪", "رَ", 0), ("🍪", "بُ", 1)], title="أُمَيِّزُ الْحَرَكَاتِ", dur=15,
         stop=QS(R, 3, "الضمّةُ شكلُها:", ["وَاوٌ صَغِيرَةٌ فَوْقَ الْحَرْفِ", "دَائِرَةٌ صَغِيرَةٌ"])),
    S("home", "boy", "صار الكعك حروف بحركات! بَ بُ بِ بْ... وهلّق بنوكله!", p="boy:cheer girl:cheer"),
], practice=ap(add=[choice("g1ar1-u1-07-x1", "السُّكونُ يوضعُ على الحرفِ الذي:", ["لَا يَحْمِلُ حَرَكَةً", "يَحْمِلُ فَتْحَةً"])]))


# ------------------------------------------------------------------ u1-08 letter baa: «البابُ والحبل»
# The garden door (باب) is stuck; Dad ties it with a rope (حبل), Bayan's toy owl (بوم) watches, and Sami calls «بابا!».
# The letter baa: its two shapes, the words, baa with the harakat and the madd, baa with a sukun, cutting words into
# syllables (بَابِي، بَابُ، بَابَا), the haraka of the first letter, where the baa is, and writing it.
R = "u1-08-baa.json"
HERE = "home"
F(T + R, "البابُ والحبل", [
    S("home", "dad", "باب الحديقة علّق! جيبولي الحبل بسرعة.", p="dad:point", cam="wide", card=[("🚪", "بَاب"), ("🪢", "حَبْل")]),
    S("home", "boy", "بابا، هاي الحبل! وهاي البومة تبعتي بتتفرّج!", p="boy:hold", card=("🦉", "بُوم")),
    S("home", "girl", "باب، حبل، بوم، بابا... كلها فيها نفس الحرف: الباء!", p="girl:cheer"),
    REP(R),
    FORMS("mom", "حرف الباء إله شكلين: ب، متل بآخر كلمة باب، وبـ، متل بأوّل كلمة بحر.",
          [("🚪", "ب", "بَاب"), ("🌊", "بـ", "بَحْر")], title=src(R, "لَهُ شَكْلانِ")[0]["title"],
          stop=QS(R, 1, "أيُّ كلمةٍ أوّلُها الباء؟", ["بَحْر", "عِنَب"])),
    SND(R, "الْبَاءِ"),
    SAK("dad", "وهون الباء ساكنة: حَبْل، خُبْز، حِبْر. سمعتوا؟ حَبْ... خُبْ... حِبْ.", R,
        stop=QS(R, 2, "في كلمةِ «حَبْل» الباءُ:", ["سَاكِنَةٌ", "مَضْمُومَةٌ"])),
    SEG("girl", "وبقسّم الكلمات: بَا وبِي بتعمل بابي، وبَا وبُ بتعمل بابُ، وبَا وبَا بتعمل بابا.",
        [(["بَا", "بِي"], "بَابِي", "🚪"), (["بَا", "بُ"], "بَابُ", "🚪"), (["بَا", "بَا"], "بَابَا", "👨")],
        stop=QS(R, 3, "كم مقطعاً في «بَابَا»؟", ["مَقْطَعَانِ", "ثَلَاثَةُ مَقَاطِعَ"])),
    CARDS("mom", "شو حركة الباء بأوّل الكلمة؟ بَقَرَة: فتحة. بُرْتُقَال: ضمّة. بِئْر: كسرة.",
          [("🐄", "بَقَرَة", "ـَ"), ("🍊", "بُرْتُقَال", "ـُ"), ("🪣", "بِئْر", "ـِ")], title="حَرَكَةُ الْحَرْفِ الْأَوَّلِ", cols=3, dur=12),
    SORT("boy", "ووين الباء؟ باسل وكتاب: بالأوّل والآخر. كلب: بالآخر. مبراة: بالنصّ.",
         [("⬅️", "فِي أَوَّلِهَا"), ("↔️", "فِي وَسَطِهَا"), ("➡️", "فِي آخِرِهَا")],
         [("👦", "بَاسِل", 0), ("✏️", "مِبْرَاة", 1), ("🐕", "كَلْب", 2), ("☕", "كُوب", 2)], title="أَيْنَ الْبَاءُ؟", dur=14),
    WRITE("dad", "ومنكتب الباء بشكليها، وبعدين مع أحرف المدّ: با، بو، بي.", "ب", ["بَا", "بُو", "بِي", "بَاب"], title="أَكْتُبُ الْبَاءَ"),
    S("home", "girl", "انفتح الباب! شكراً يا بابا! بَ، بُ، بِ، بَا، بُو، بِي!", p="girl:cheer boy:cheer dad:cheer"),
], practice=ap(add=[fill("g1ar1-u1-08-x1", "___ـحْر", ["بَ", "بُو"], prompt="أُكملُ الكلمة")]))


# ------------------------------------------------------------------ u1-09 letter mim: «يومٌ في الملعب»
# At the playground (ملعب), the sun is hot, Mazen scores, Layan brings a lemon drink. The letter mim: its two shapes,
# the words, mim with the harakat and the madd, mim with a sukun (نَمْل، رُمْح، تِمْسَاح), syllables (مَامَا، بُومُ،
# مِيزَان، مَازِن، لَيْمُون), the haraka of mim in ملعب / مفتاح / مصحف, and writing it.
R = "u1-09-mim.json"
HERE = "park"
F(T + R, "يومٌ في الملعب", [
    S("park", "dad", "وصلنا الملعب! الشمس حامية، اشربوا مَي.", p="dad:point", cam="wide", card=[("🏟️", "مَلْعَب"), ("☀️", "شَمْس")]),
    S("park", "boy", "مازن سجّل هدف! وجبنا معنا ليمون بارد!", p="boy:cheer", card=[("👦", "مَازِن"), ("🍋", "لَيْمُون")]),
    S("park", "girl", "ملعب، شمس، مازن، ليمون... كلها فيها حرف الميم!", p="girl:think"),
    REP(R),
    FORMS("dad", "الميم إلها شكلين: م بآخر الكلمة متل قلم، ومـ بأوّلها ونصّها متل ملعب وشمس.",
          [("✏️", "م", "قَلَم"), ("🏟️", "مـ", "مَلْعَب")], title="لِلْمِيمِ شَكْلَانِ",
          stop=QS(R, 1, "أيُّ كلمةٍ آخرُها الميم؟", ["قَلَم", "مَازِن"])),
    SND(R, "الْمِيمِ"),
    SAK("girl", "وهون الميم ساكنة: نَمْل، رُمْح، تِمْسَاح. نَمْ... رُمْ... تِمْ.", R,
        stop=QS(R, 2, "في كلمةِ «نَمْل» الميمُ:", ["سَاكِنَةٌ", "مَكْسُورَةٌ"])),
    SEG("boy", "وبقسّم: مَا ومَا بتعمل ماما، وبُو ومُ بتعمل بومُ، ومِي وزَا ونُ بتعمل ميزان.",
        [(["مَا", "مَا"], "مَامَا", "👩"), (["بُو", "مُ"], "بُومُ", "🦉"), (["مِيـ", "زَا", "نُ"], "مِيزَانُ", "⚖️")],
        stop=QS(R, 3, "مَا + مَا =", ["مَامَا", "بَابَا"])),
    CARDS("dad", "شو حركة الميم بأوّل الكلمة؟ مَلْعَب: فتحة. مُصْحَف: ضمّة. مِفْتَاح: كسرة.",
          [("🏟️", "مَلْعَب", "ـَ"), ("📖", "مُصْحَف", "ـُ"), ("🔑", "مِفْتَاح", "ـِ")], title="حَرَكَةُ الْمِيمِ", cols=3, dur=12),
    SORT("girl", "ووين الميم؟ مقصّ ومسطرة بأوّلها، قمر بنصّها، وهرم وقلم بآخرها.",
         [("⬅️", "فِي أَوَّلِهَا"), ("↔️", "فِي وَسَطِهَا"), ("➡️", "فِي آخِرِهَا")],
         [("✂️", "مِقَصّ", 0), ("🌙", "قَمَر", 1), ("🔺", "هَرَم", 2), ("📏", "مِسْطَرَة", 0), ("✏️", "قَلَم", 2)], title="أَيْنَ الْمِيمُ؟", dur=15),
    WRITE("dad", "ومنكتب الميم بشكليها، وبعدين مع أحرف المدّ: ما، مو، مي.", "م", ["مَا", "مُو", "مِي", "قَلَم"], title="أَكْتُبُ الْمِيمَ"),
    S("park", "boy", "يا سلام! مَ، مُ، مِ، مَا، مُو، مِي! يلّا نلعب كمان!", p="boy:cheer girl:cheer"),
], practice=ap(add=[tf("g1ar1-u1-09-x1", "فِي كَلِمَةِ «شَمْس» الْمِيمُ سَاكِنَةٌ", True)]))


# ------------------------------------------------------------------ u1-10 review: «قطارُ الحروف»
# Sami and Layan build a toy train whose wagons carry the unit's letters; at each «station» they check one thing: the
# madd letters and their harakat, the two shapes of ب، م، ي، ا، syllables, and the words باب، قلم، توت، حليب. The train
# reaches station one with the exit card «أنا أستطيع».
R = "u1-10-review.json"
HERE = "home"
F(T + R, "قطارُ الحروف", [
    S("home", "boy", "تشو تشو! عملت قطار، وكل عربة فيها حرف تعلّمناه!", p="boy:cheer", cam="wide", card=("🚂", "ا  و  ي  ب  م")),
    S("home", "girl", "يلّا نراجعهم! أوّل محطّة: أحرف المدّ.", p="girl:point"),
    NCARDS("أَحْرُفُ الْمَدِّ: الْأَلِفُ، وَالْوَاوُ، وَالْيَاءُ. بَا، بُو، بِي. الْفَتْحَةُ وَالضَّمَّةُ وَالْكَسْرَةُ مَدٌّ قَصِيرٌ: بَ، بُ، بِ.",
           [("🐍", "ا", "بَا"), ("🐍", "و", "بُو"), ("🐍", "ي", "بِي"), ("🐜", "ـَ", "بَ"), ("🐜", "ـُ", "بُ"), ("🐜", "ـِ", "بِ")], "الْمَدُّ الطَّوِيلُ وَالْقَصِيرُ", cols=3, dur=16,
           stop=QS(R, 1, "أيُّ كلمةٍ فيها صوتُ المدّ الواو؟", ["تُوت", "حَلِيب"])),
    S("home", "mom", "المحطّة التانية: الحروف وأشكالها. كل حرف وشكله التاني.", p="mom:point"),
    CARDS("mom", "الباء: ب وبـ. الميم: م ومـ. الياء: ي ويـ. والألف: ا وى.",
          [("🚪", "ب  بـ", "بَاب"), ("✏️", "م  مـ", "قَلَم"), ("🥛", "ي  يـ", "حَلِيب"), ("🍬", "ا  ى", "حَلْوَى")], title="لِكُلِّ حَرْفٍ شَكْلَانِ", cols=4, dur=14,
          stop=QS(R, 2, "ما الشكلُ الآخرُ لحرف «م»؟", ["مـ", "بـ"])),
    _fu(W(None, "بَاب. قَلَم. تُوت. حَلِيب.", [("🚪", "بَاب", None), ("✏️", "قَلَم", None), ("🫐", "تُوت", None), ("🥛", "حَلِيب", None)], title="كَلِمَاتٌ مِنَ الْوَحْدَةِ", dur=10), None),
    S("home", "boy", "المحطّة التالتة: المقاطع! منقسّم ومنركّب.", p="boy:point"),
    SEG("girl", "وأنا بركّب: بَا وبِي بتصير بابي، ومَا ومَا بتصير ماما، وبَا وبَا بتصير بابا.",
        [(["بَا", "بِي"], "بَابِي", "🚪"), (["مَا", "مَا"], "مَامَا", "👩"), (["بَا", "بَا"], "بَابَا", "👨")],
        stop=QS(R, 3, "مَا + مَا =", ["مَامَا", "بَابَا"])),
    S("home", "dad", "وصل القطار المحطّة الأولى! هلّق كل واحد يسأل حاله: شو بقدر أعمل؟", p="dad:cheer", card=("🚉", "الْمَحَطَّةُ الْأُولَى")),
    EXIT(["أَعْرِفُ أَحْرُفَ الْمَدِّ الطَّوِيلِ: ا، و، ي، وَالْمَدَّ الْقَصِيرَ: الْحَرَكَاتِ", "أُجَرِّدُ الْحُرُوفَ: ا، و، ي، ب، م مِنَ الْكَلِمَاتِ",
          "أُحَلِّلُ الْكَلِمَاتِ إِلَى مَقَاطِعَ", "أَرْسُمُ الْحُرُوفَ رَسْمًا صَحِيحًا", "أَتَحَدَّثُ بِوُضُوحٍ وَأَحْتَرِمُ حَقَّ الْآخَرِينَ"]),
    S("home", "girl", "أنا بقدر! واللي مش متأكّد منه، برجع للدرس وبراجعه.", p="girl:cheer boy:cheer"),
], practice=ap(add=[choice("g1ar1-u1-10-x1", "أيُّ حرفٍ له شكلٌ واحد؟", ["و", "ب"])]))


# ================================================================== unit 2: وطني
# ------------------------------------------------------------------ u2-01 listening: «البلبلُ في القفص»
# At the pet shop Sami wants to buy a bird in a cage; Layan is unsure. Before they buy, the seller tells them the
# story «البلبل يعود إلى وطنه» (read in Fusha over the room, the cage and the forest), after reminding them to look at
# the one who speaks; who and where, sad then happy, the title, the good deed, and «هذا / هذه». Sami decides not to buy.
R = "u2-01-listen.json"
HERE = "shop"
P = txt(R, "الْبُلْبُلُ يَعُودُ إِلَى وَطَنِهِ")
F(T + R, "البلبلُ في القفص", [
    S("shop", "boy", "شوفي هالعصفور بالقفص! بدّي أشتريه وأحطّه بغرفتي!", p="boy:point", cam="wide", card=("🐦", "بُلْبُلٌ")),
    S("shop", "girl", "بس شكله زعلان... ما بيغرّد.", p="girl:think"),
    S("shop", "seller", "قبل ما تشتروا، رح أحكيلكم قصّة. بس طلّعوا عليّ وأنا بحكي، واسمعوني للآخر.", p="seller:point",
      card=("👀", "أَنْظُرُ إِلَى الْمُتَحَدِّثِ"),
      stop=QS(R, 1, "عندما يتحدّثُ أحدٌ:", ["أَنْظُرُ إِلَيْهِ", "أَنْظُرُ إِلَى النَّافِذَةِ"])),
    NAR(P[0], "room", [o("👦", 500, 570, 100, "walk", to=(650, 570), n="رامي"), o("👧", 1050, 570, 100, "pop", a=0.3, n="ريم"), o("🐦", 820, 450, 80, "pop", a=0.6, n="قَفَصٌ")], cap="البلبلُ يعودُ إلى وطنِه"),
    NAR(P[1], "room", [o("🐦", 800, 430, 90, "shake"), o("🌾", 650, 560, 70, "pop", a=0.3, n="حُبُوبٌ"), o("💧", 950, 560, 70, "pop", a=0.4, n="مَاءٌ"), o("😢", 800, 290, 70, "pop", a=0.8)]),
    NAR(P[2], "forest", [o("👧", 500, 580, 100, "pop", n="ريم"), o("🌳", 950, 420, 160, "sway", a=0.3), o("🌳", 1200, 440, 130, "sway", a=0.4)], fx="dawn",
        stop=QS(R, 2, "لماذا كانَ البلبلُ حزيناً؟", ["يَشْتَاقُ إِلَى وَطَنِهِ", "لَا يُحِبُّ الْحُبُوبَ"])),
    NAR(P[3], "forest", [o("🐦", 600, 450, 90, "fly", to=(1150, 260)), o("🎶", 1150, 200, 70, "float", a=1.2), o("🌳", 1250, 450, 150, "sway")]),
    NAR(P[4], "room", [o("👦", 650, 570, 100, "bounce"), o("👧", 900, 570, 100, "bounce", a=0.2), o("❤️", 780, 320, 90, "grow", a=0.5)],
        stop=QS(R, 3, "كيف صارَ البلبلُ في الغابة؟", ["فَرِحًا يُغَرِّدُ", "حَزِينًا"])),
    CARDS("seller", "مين بالقصّة؟ رامي، وأخته ريم، والبلبل. ووين صارت؟ بالبيت، وبعدين بالغابة. واسمها: «البلبل يعود إلى وطنه»، أو «العودة إلى الوطن».",
          [("👦", "رَامِي"), ("👧", "رِيمُ"), ("🐦", "الْبُلْبُلُ"), ("🏠", "الْبَيْتُ"), ("🌳", "الْغَابَةُ")], title="مَنْ؟ وَأَيْنَ؟", cols=5, dur=14),
    S("shop", "girl", "رامي عمل إشي منيح لمّا فتح القفص. كل مخلوق بيحبّ وطنه.", p="girl:point", card=("🕊️", "كُلُّ مَخْلُوقٍ يُحِبُّ وَطَنَهُ")),
    PARSE("seller", "ومنقول «هذا» للمذكّر، و«هذه» للمؤنّث: هذا قفص، هذه غابة، هذه حبوب.",
          [("هَذَا قَفَصٌ", ["لِلْمُذَكَّرِ", ""], [0], None, "🪺"), ("هَذِهِ غَابَةٌ", ["لِلْمُؤَنَّثِ", ""], [0], None, "🌳"), ("هَذِهِ حُبُوبٌ", ["", ""], [0], None, "🌾")],
          title="هَذَا وَهَذِهِ", dur=14),
    S("shop", "boy", "خلص، مش رح أشتريه. أحسن يرجع للغابة ويغرّد! عجبتني القصّة.", p="boy:cheer girl:cheer seller:cheer"),
], practice=ap(add=[choice("g1ar1-u2-01-x1", "___ بُلْبُلٌ.", ["هَذَا", "هَذِهِ"])]))


# ------------------------------------------------------------------ u2-02 speaking: «الأسدُ يحلم»
# In class the teacher shows three pictures about a lion; Sami shouts the answer and learns to raise his hand and ask
# permission. The kids tell the story in order with a clear, confident voice, then each talks about what they love in
# Jordan: the mountains, the sea, the old places.
R = "u2-02-speak.json"
HERE = "class"
F(T + R, "الأسدُ يحلم", [
    S("class", "teacher", "صباح الخير! اليوم عندي تلات صور لأسد. مين بيعرف وين بيعيش الأسد؟", p="teacher:point", cam="wide", card=("🦁", "أَسَدٌ")),
    S("class", "boy", "بالغابة! بالغابة!", p="boy:cheer"),
    S("class", "teacher", "صح، بس يا سامي: قبل ما نحكي، منرفع إيدنا ومنستأذن.", p="teacher:point boy:think", card=("✋", "أَرْفَعُ يَدِي وَأَسْتَأْذِنُ"),
      stop=QS(R, 1, "قبلَ أنْ أتحدّثَ في الصفّ:", ["أَرْفَعُ يَدِي وَأَسْتَأْذِنُ", "أَصْرُخُ بِالْجَوَابِ"])),
    NAR("الصُّورَةُ الْأُولَى: عَائِلَةُ الْأُسُودِ تَعِيشُ فِي الْغَابَةِ، قُرْبَ الْمَاءِ وَالْأَشْجَارِ.", "forest",
        [o("🦁", 600, 560, 130, "pop"), o("🦁", 820, 590, 90, "pop", a=0.3), o("💧", 1100, 620, 90, "pop", a=0.5), o("🌳", 1250, 420, 150, "sway", a=0.6)], cap="الصورةُ الأولى"),
    NAR("الصُّورَةُ الثَّانِيَةُ: أَخَذَ الصَّيَّادُونَ أَسَدًا فِي قَفَصٍ عَلَى شَاحِنَةٍ، بَعِيدًا عَنْ غَابَتِهِ.", "desert",
        [o("🚚", 400, 560, 160, "walk", to=(1100, 560)), o("🦁", 400, 470, 80, "walk", to=(1100, 470)), o("😢", 1250, 320, 70, "pop", a=1.0)], cap="الصورةُ الثانية",
        stop=QS(R, 2, "أينَ وضعَ الصيّادونَ الأسدَ؟", ["فِي قَفَصٍ", "فِي الْغَابَةِ"])),
    NAR("الصُّورَةُ الثَّالِثَةُ: الْأَسَدُ فِي حَدِيقَةِ الْحَيَوَانَاتِ، يَحْلُمُ بِالْعَوْدَةِ إِلَى وَطَنِهِ الْغَابَةِ.", "garden",
        [o("🦁", 700, 570, 130, "pop"), o("💭", 900, 330, 130, "grow", a=0.4), o("🌳", 900, 330, 60, "pop", a=0.8)], cap="الصورةُ الثالثة"),
    S("class", "girl", "ممكن أحكي القصّة يا آنسة؟", p="girl:wave", card=("✋", "أَسْتَأْذِنُ")),
    PATH("girl", "عيلة الأسود كانت عايشة بالغابة. بعدين الصيّادين أخدوا أسد بقفص على شاحنة. وهلّق الأسد بحديقة الحيوانات، بيحلم يرجع لوطنه.",
         [("🌳", "فِي الْغَابَةِ"), ("🚚", "فِي الْقَفَصِ"), ("💭", "يَحْلُمُ بِالْعَوْدَةِ")], title="أُرَتِّبُ الصُّوَرَ", dur=14,
         stop=QS(R, 3, "بماذا يحلمُ الأسد؟", ["بِالْعَوْدَةِ إِلَى وَطَنِهِ", "بِالشَّاحِنَةِ"])),
    S("class", "teacher", "برافو ليان! حكيتي بثقة وبصوت واضح. والأسد بيحبّ وطنه... وإنتو، شو بتحبّوا بوطنكم الأردن؟", p="teacher:cheer"),
    CARDS("boy", "ممكن أحكي؟ أنا بحبّ جبال الأردن، وبحره، وآثاره القديمة!",
          [("⛰️", "الْجِبَالُ"), ("🌊", "الْبَحْرُ"), ("🏛️", "الْآثَارُ")], title="أُحِبُّ وَطَنِي الْأُرْدُنَّ", cols=3, dur=10),
    S("class", "boy", "ورفعت إيدي قبل ما أحكي!", p="boy:cheer girl:cheer teacher:cheer"),
], practice=ap(add=[tf("g1ar1-u2-02-x1", "أَتَحَدَّثُ بِثِقَةٍ وَصَوْتٍ وَاضِحٍ", True)]))


# ------------------------------------------------------------------ u2-03 letter lam: «سفرةُ العشاء»
# Mum and the twins lay out dinner: meat, salt, honey, laban, milk; Sami's ball (بالون) and a crescent moon (هلال) at
# the window. The letter lam: two shapes, the words, lam with the harakat and madd, lam with a sukun (مَلْعَب، بُلْبُل،
# مِلْح), syllables (بِلَالُ، بُلْبُلُ، مَالَ، لَبِيبُ) and writing it.
R = "u2-03-lam.json"
HERE = "home"
F(T + R, "سفرةُ العشاء", [
    S("home", "mom", "يلّا نحضّر السفرة: لحمة، وملح، وعسل، ولبن، وحليب.", p="mom:hold", cam="wide", card=[("🥩", "لَحْم"), ("🍯", "عَسَل"), ("🥣", "لَبَن")]),
    S("home", "girl", "وشوفي من الشبّاك: الهلال طالع! هِلال، لحم، لبن... كلها فيها لام!", p="girl:point", card=("🌙", "هِلَال")),
    REP(R),
    FORMS("mom", "اللام إلها شكلين: ل بآخر الكلمة متل عسل وهلال، ولـ بأوّلها ونصّها متل لحم وحليب.",
          [("🍯", "ل", "عَسَل"), ("🥩", "لـ", "لَحْم")], title="لِلَّامِ شَكْلَانِ",
          stop=QS(R, 1, "أيُّ كلمةٍ آخرُها اللام؟", ["عَسَل", "لَبَن"])),
    SND(R, "اللَّامِ"),
    SAK("boy", "واللام هون ساكنة: مَلْعَب، بُلْبُل، مِلْح. مَلْ... بُلْ... مِلْ.", R,
        stop=QS(R, 2, "في كلمةِ «مِلْح» اللامُ:", ["سَاكِنَةٌ", "مَفْتُوحَةٌ"])),
    S("home", "dad", "وقبل ما نوكل، لعبة المقاطع! مين بيركّب اسم صاحبي بلال؟", p="dad:point"),
    SEG("girl", "بِ ولَا ولُ: بلالُ. بُلْ وبُ ولُ: بلبلُ. مَا ولَ: مالَ. ولَـ وبِيـ وبُ: لبيبُ.",
        [(["بِ", "لَا", "لُ"], "بِلَالُ", "👦"), (["بُلْ", "بُ", "لُ"], "بُلْبُلُ", "🐦"), (["مَا", "لَ"], "مَالَ", "↘️"), (["لَـ", "بِيـ", "بُ"], "لَبِيبُ", "🧒")], dur=20,
        stop=QS(R, 3, "مَا + لَ =", ["مَالَ", "لَامَ"])),
    WRITE("mom", "ومنكتب اللام بشكليها، وبعدين مع أحرف المدّ: لا، لو، لي.", "ل", ["لَا", "لُو", "لِي", "عَسَل"], title="أَكْتُبُ اللَّامَ"),
    S("home", "boy", "وأنا عندي بالون أحمر! بَالُون... فيه لام كمان! يلّا ناكل.", p="boy:cheer girl:cheer", card=("🎈", "بَالُون")),
], practice=ap(add=[tf("g1ar1-u2-03-x1", "فِي كَلِمَةِ «قَلْبٌ» اللَّامُ سَاكِنَةٌ", True)]))


# ------------------------------------------------------------------ u2-04 letter dal: «الدرّاجةُ الجديدة»
# In the yard Sami rides his new bicycle; the rooster (ديك) crows, Dad paints (دِهان) the stairs (دَرَج), a box
# (صندوق) of peaches (دُرّاق). The letter dal: one shape that doesn't join the next letter, the words, dal with the
# harakat and madd, dal with a sukun (مَدْرَسَة، هُدْهُد، قِدْر), syllables (دَلِيلُ، بَلَدِي، دُولَابُ، بِلَادِي، مِيلَادُ),
# and writing it.
R = "u2-04-dal.json"
HERE = "street"
F(T + R, "الدرّاجةُ الجديدة", [
    S("street", "boy", "شوفوا درّاجتي الجديدة! والديك بيصيح: كوكوكو!", p="boy:cheer", cam="wide", card=[("🚲", "دَرَّاجَة"), ("🐓", "دِيك")]),
    S("street", "dad", "انتبه عالدَرَج، لسّا دهانه طري! وجبتلكم صندوق درّاق.", p="dad:point", card=[("🪜", "دَرَج"), ("🪣", "دِهَان"), ("🍑", "دُرَّاق")]),
    S("street", "girl", "درّاجة، ديك، درج، دهان، درّاق... كلها بتبلّش بحرف الدال!", p="girl:think"),
    REP(R),
    FORMS("dad", "الدال إلها شكل واحد بس، وما بتمسك بالحرف اللي بعدها. شوفوا: بكلمة دار، الدال ما مسكت الألف.",
          [("🏠", "د", "دَار"), ("🦁", "د", "أَسَد")], title=src(R, "لَهُ شَكْلٌ وَاحِدٌ")[0]["title"],
          stop=QS(R, 1, "حرفُ الدال:", ["لَهُ شَكْلٌ وَاحِدٌ", "لَهُ شَكْلَانِ"])),
    SND(R, "الدَّالِ"),
    SAK("girl", "والدال هون ساكنة: مَدْرَسَة، هُدْهُد، قِدْر. مَدْ... هُدْ... قِدْ.", R,
        stop=QS(R, 2, "في كلمةِ «قِدْر» الدالُ:", ["سَاكِنَةٌ", "مَضْمُومَةٌ"])),
    S("street", "boy", "والبدر طالع الليلة! بَدْر: الدال ساكنة كمان.", p="boy:point", card=("🌕", "بَدْر")),
    SEG("dad", "يلّا نركّب: دَ ولِي ولُ: دليلُ. بَ ولَ ودِي: بلدي. دُو ولَا وبُ: دولابُ. بِـ ولَا ودِي: بلادي. مِيـ ولَا ودُ: ميلادُ.",
        [(["دَ", "لِي", "لُ"], "دَلِيلُ", "🧭"), (["بَ", "لَ", "دِي"], "بَلَدِي", "🇯🇴"), (["دُو", "لَا", "بُ"], "دُولَابُ", "🗄️"),
         (["بِـ", "لَا", "دِي"], "بِلَادِي", "🏞️"), (["مِيـ", "لَا", "دُ"], "مِيلَادُ", "🎂")], dur=26,
        stop=QS(R, 3, "دُو + لَا + بُ =", ["دُولَابُ", "دَلَالُ"])),
    WRITE("dad", "ومنكتب الدال، وبعدين مع أحرف المدّ: دا، دو، دي.", "د", ["دَا", "دُو", "دِي", "دَار"], title="أَكْتُبُ الدَّالَ"),
    S("street", "boy", "دَ، دُ، دِ، دَا، دُو، دِي! ويلّا لفّة كمان عالدرّاجة!", p="boy:cheer girl:cheer"),
], practice=ap(add=[tf("g1ar1-u2-04-x1", "حرفُ الدال يتّصلُ بالحرفِ الذي بعدَه", False)]))


# ------------------------------------------------------------------ u2-05 letter nun: «ليلةُ النجوم»
# A night out with Dad: stars (نجوم), a lantern (فانوس), the campfire (نيران), half a moon (نصف), ants by the tent.
# The letter nun: two shapes, the words, nun with the harakat and madd, nun with a sukun (مَنْزِل، بُنْدُق، بِنْطَال),
# syllables (نَادِي، نَبِيلُ، نُورَانُ، نَادِرُ، لِينُ) and writing it.
R = "u2-05-nun.json"
HERE = "park"
F(T + R, "ليلةُ النجوم", [
    S("park", "dad", "الليلة رحلة نجوم! ولّعنا النار، وجبنا الفانوس.", p="dad:point", cam="wide", card=[("🔥", "نِيرَان"), ("🏮", "فَانُوس")]),
    S("park", "girl", "شوف النجوم! والقمر نصّه بس... نُجُوم، نِصْف، نِيرَان: كلها بتبلّش بالنون!", p="girl:point", card=[("✨", "نُجُوم"), ("🌗", "نِصْف")]),
    S("park", "boy", "وفي نمل عالأرض! نَمْل!", p="boy:think", card=("🐜", "نَمْل")),
    REP(R),
    FORMS("dad", "النون إلها شكلين: ن بآخر الكلمة متل أذن، ونـ بأوّلها ونصّها متل نمر ومنزل.",
          [("👂", "ن", "أُذُن"), ("🐯", "نـ", "نَمِر")], title="لِلنُّونِ شَكْلَانِ",
          stop=QS(R, 1, "أيُّ كلمةٍ آخرُها النون؟", ["أُذُن", "نَمِر"])),
    SND(R, "النُّونِ"),
    SAK("girl", "والنون هون ساكنة: مَنْزِل، بُنْدُق، بِنْطَال. مَنْ... بُنْ... بِنْ.", R,
        stop=QS(R, 2, "في كلمةِ «مَنْزِل» النونُ:", ["سَاكِنَةٌ", "مَفْتُوحَةٌ"])),
    SEG("dad", "يلّا نركّب أسامي: نَا ودِي: نادي. نَ وبِي ولُ: نبيلُ. نُو ورَا ونُ: نورانُ. لِيـ ونُ: لينُ.",
        [(["نَا", "دِي"], "نَادِي", "👦"), (["نَ", "بِيـ", "لُ"], "نَبِيلُ", "🧒"), (["نُو", "رَا", "نُ"], "نُورَانُ", "👧"), (["لِيـ", "نُ"], "لِينُ", "👧")], dur=22,
        stop=QS(R, 3, "نَا + دِي =", ["نَادِي", "دِينَا"])),
    WRITE("dad", "ومنكتب النون بشكليها، وبعدين مع أحرف المدّ: نا، نو، ني.", "ن", ["نَا", "نُو", "نِي", "أُذُن"], title="أَكْتُبُ النُّونَ"),
    S("park", "boy", "نَ، نُ، نِ، نَا، نُو، نِي... والنجوم بتلمع! أحلى ليلة!", p="boy:cheer girl:cheer dad:cheer"),
], practice=ap(add=[choice("g1ar1-u2-05-x1", "أيُّ كلمةٍ فيها نونٌ ساكنة؟", ["بِنْطَال", "نَمِر"])]))


# ------------------------------------------------------------------ u2-06 nasheed: «رحلةٌ في وطني»
# A family car trip across Jordan: green plains, mountains, flowing water, the sands of the desert, flowers by the
# road. Each sight matches a line of «وطني»; the narrator sings it and the kids sing along; the colour of the homeland
# in the nasheed, what is in it, who calls, the order of the lines, and loving the homeland.
R = "u2-06-nasheed.json"
HERE = "home"
V = [c["text"].strip() for c in src(R, "وَطَنِي")]
F(T + R, "رحلةٌ في وطني", [
    S("home", "dad", "يلّا يا ولاد! رحلة بالسيّارة نشوف فيها وطننا الأردن.", p="dad:point", cam="wide", card=("🚗", "رِحْلَةٌ فِي وَطَنِي")),
    S("home", "mom", "وبالطريق رح ننشد نشيد «وطني». اسمعوا وطلّعوا من الشبّاك.", p="mom:point"),
    NAR(f"{V[0]}. {V[1]}.", "field", [o("🇯🇴", 760, 260, 110, "sway"), o("🌿", 450, 600, 100, "sway", a=0.3), o("🌿", 1100, 600, 100, "sway", a=0.4)], cap="وطني"),
    NAR(f"{V[2]}. {V[3]}.", "valley", [o("⛰️", 500, 380, 160, "pop"), o("🏞️", 900, 520, 140, "pop", a=0.3), o("🏜️", 1250, 560, 110, "pop", a=0.6)],
        stop=QS(R, 1, "ماذا في وطني؟", ["سُهُولٌ وَجِبَالٌ", "ثَلْجٌ فَقَطْ"])),
    NAR(f"{V[4]}. {V[5]}.", "garden", [o("🌸", 500, 560, 90, "sway"), o("🌼", 760, 580, 90, "sway", a=0.2), o("🌷", 1000, 560, 90, "sway", a=0.4), o("💚", 760, 300, 90, "grow", a=0.7)],
        stop=QS(R, 2, "مَنْ تُنادي في النشيد؟", ["الْأَزْهَارُ", "الطُّيُورُ"])),
    POEM([(V[0], V[1]), (V[2], V[3]), (V[4], V[5])], "وَطَنِي", e="🇯🇴", dur=24),
    S("home", "girl", "لون وطني بالنشيد أخضر! أخضر أخضر ما أحلاه!", p="girl:cheer", card=("💚", "أَخْضَرُ"),
      stop=QS(R, 3, "ما لونُ وطني في النشيد؟", ["أَخْضَرُ", "أَزْرَقُ"])),
    PATH("boy", "وأنا حافظ الترتيب: وطني ما أغلاه، أخضر ما أحلاه، سهول وجبال، مياه ورمال، الأزهار تنادي، ما أجملها أرض بلادي.",
         [("🇯🇴", "مَا أَغْلَاهُ"), ("🌿", "مَا أَحْلَاهُ"), ("⛰️", "سُهُولٌ وَجِبَالٌ"), ("🏞️", "مِيَاهٌ وَرِمَالٌ"), ("🌸", "الْأَزْهَارُ تُنَادِي"), ("💚", "أَرْضُ بِلَادِي")],
         title="أُرَتِّبُ أَسْطُرَ النَّشِيدِ", dur=16),
    S("home", "dad", "وإنتو، شو بتحبّوا بوطنكم؟", p="dad:think"),
    S("home", "girl", "بحبّ سهوله الخضرا وأزهاره! وطني غالي علينا.", p="girl:cheer boy:cheer mom:cheer dad:cheer"),
], practice=ap(add=[fill("g1ar1-u2-06-x1", "فِيهِ سُهُولٌ فِيهِ ___", ["جِبَالٌ", "رِمَالٌ"], prompt="أُكملُ السطر")]))


# ------------------------------------------------------------------ u2-07 tanween al-damm: «لافتاتُ الصفّ»
# The class labels its things for a «talking classroom»: قَلَمٌ، جَرَسٌ، قَفَصٌ (the class bird). Sami notices the
# teacher reads «قلمُنْ» though no nun is written. Tanween is an extra nun heard, not written, only at the end of words;
# its shape like two dammas; قَلَمُ vs قَلَمٌ; hearing it (مَطَرٌ، جَرَسٌ، قَفَصٌ), syllables (بَلَدٌ، مُنِيبٌ، مَالٌ،
# نَابٌ) and the sentences «نَامَ نَبِيلٌ. نَدِمَ لَبِيبٌ.»
R = "u2-07-tanwin-damm.json"
HERE = "class"
F(T + R, "لافتاتُ الصفّ", [
    S("class", "teacher", "اليوم رح نلزق لافتات على أغراض الصفّ. هاي: قَلَمٌ.", p="teacher:hold", cam="wide", card=("✏️", "قَلَمٌ")),
    S("class", "boy", "آنسة! قرأتيها «قلمُن»، بس ما في نون مكتوبة!", p="boy:think"),
    PAGE("التَّنْوِينُ نُونٌ زَائِدَةٌ، نَسْمَعُهَا فِي آخِرِ الْكَلِمَةِ وَلَا نَكْتُبُهَا. قَلَمٌ نَقْرَؤُهَا: قَلَمُنْ.",
         ["التَّنْوِينُ: نُونٌ زَائِدَةٌ تَلْحَقُ أَوَاخِرَ الْكَلِمَاتِ لَفْظًا لَا كِتَابَةً", "قَلَمٌ  ←  قَلَمُنْ"], title="التَّنْوِينُ", hl=["قَلَمٌ"], e="💡", dur=14,
         stop=QS(R, 1, "التنوينُ نونٌ:", ["نَسْمَعُهَا وَلَا نَكْتُبُهَا", "نَكْتُبُهَا فِي أَوَّلِ الْكَلِمَةِ"])),
    CARDS("teacher", "وتنوين الضمّ شكله متل ضمّتين فوق الحرف الأخير. قَلَمُ بضمّة وحدة، وقَلَمٌ بتنوين: قلمُن.",
          [("ـُ", "قَلَمُ", "ضَمَّةٌ"), ("ـٌ", "قَلَمٌ", "تَنْوِينُ ضَمٍّ")], title="شَكْلُ تَنْوِينِ الضَّمِّ", cols=2, dur=12),
    REP(R),
    SAK(None, " ".join(sp(c) for c in src(R, "أُمَيِّزُ صَوْتَ التَّنْوِينِ")), R, title="أُمَيِّزُ صَوْتَ التَّنْوِينِ", dur=16,
        stop=QS(R, 2, "أيُّ كلمةٍ فيها تنوينُ ضمّ؟", ["جَرَسٌ", "الْجَرَسُ"])),
    S("class", "girl", "وهاي لافتة جرس الصفّ: جَرَسٌ. وقفص عصفورنا: قَفَصٌ. التنوين دايماً بالآخر!", p="girl:point", card=[("🔔", "جَرَسٌ"), ("🐦", "قَفَصٌ")]),
    PAGE("التَّنْوِينُ لَا يَأْتِي إِلَّا فِي نِهَايَةِ الْكَلِمَاتِ.", ["التَّنْوِينُ لَا يَأْتِي إِلَّا فِي نِهَايَةِ الْكَلِمَاتِ"], title="أَتَذَكَّرُ", e="📌", dur=7),
    SEG("teacher", "يلّا نقسّم: بَـ ولَـ ودٌ: بلدٌ. مُـ ونِيـ وبٌ: منيبٌ. مَا ولٌ: مالٌ. نَا وبٌ: نابٌ.",
        [(["بَـ", "لَـ", "دٌ"], "بَلَدٌ", "🏙️"), (["مُـ", "نِيـ", "بٌ"], "مُنِيبٌ", "👦"), (["مَا", "لٌ"], "مَالٌ", "💰"), (["نَا", "بٌ"], "نَابٌ", "🦷")], dur=22,
        stop=QS(R, 3, "نَا + بٌ =", ["نَابٌ", "نَابَ"])),
    SEN(R, title="أَقْرَأُ الْجُمَلَ"),
    S("class", "boy", "صار صفّنا يحكي! قَلَمٌ، جَرَسٌ، قَفَصٌ... وكلها بنون ما بتنكتب!", p="boy:cheer girl:cheer teacher:cheer"),
], practice=ap(add=[choice("g1ar1-u2-07-x1", "أيُّ كلمةٍ فيها تنوينُ ضمّ؟", ["عَسَلٌ", "عَسَلُ"])]))


# ------------------------------------------------------------------ u2-08 letter raa: «رسالةٌ لتيتا»
# At the stationery shop Layan buys paper and colours (أزرق، أحمر) to write a letter (رسالة) to Grandma, with a
# drawing of a giraffe, a sheep and the sea sand. The letter raa: one shape, no joining after it, the words, raa with
# the harakat and madd, raa with a sukun (مَرْكَب، بُرْتُقَال، مِرْسَاة), syllables (رَبَابُ، نُورٌ، نِيرَانٌ، رِيمُ،
# نُورَانُ), the sentence «نَامَ رَامِي.» and writing it.
R = "u2-08-raa.json"
HERE = "shop"
F(T + R, "رسالةٌ لتيتا", [
    S("shop", "girl", "بدّي أكتب رسالة لتيتا وأرسملها رسمة! بدّي ألوان: أزرق وأحمر.", p="girl:point", cam="wide", card=[("✉️", "رِسَالَة"), ("🔵", "أَزْرَق"), ("🔴", "أَحْمَر")]),
    S("shop", "seller", "تفضّلي! وشو رح ترسمي؟", p="seller:hold"),
    S("shop", "boy", "ارسمي زرافة، وخروف، ورمل البحر! كلها فيها راء!", p="boy:cheer", card=[("🦒", "زَرَافَة"), ("🐑", "خَرُوف"), ("🏖️", "رَمْل")]),
    REP(R),
    FORMS("seller", "الراء إلها شكل واحد، وما بتمسك بالحرف اللي بعدها: رمل، سرير.",
          [("🏖️", "ر", "رَمْلٌ"), ("🛏️", "ر", "سَرِيرٌ")], title=src(R, "لَهُ شَكْلٌ وَاحِدٌ")[0]["title"],
          stop=QS(R, 1, "حرفُ الراء:", ["لَا يَتَّصِلُ بِالْحَرْفِ الَّذِي بَعْدَهُ", "لَهُ شَكْلَانِ"])),
    SND(R, "الرَّاءِ"),
    SAK("seller", "والراء هون ساكنة: مَرْكَب، بُرْتُقَال، مِرْسَاة. مَرْ... بُرْ... مِرْ.", R,
        stop=QS(R, 2, "في كلمةِ «مَرْكَبٌ» الراءُ:", ["سَاكِنَةٌ", "مَكْسُورَةٌ"])),
    SEG("girl", "وبكتب أسامي صاحباتي: رَ وبَا وبُ: ربابُ. رِيـ ومُ: ريمُ. نُو ورَا ونُ: نورانُ. ونُو ورٌ: نورٌ. ونِيـ ورَا ونٌ: نيرانٌ.",
        [(["رَ", "بَا", "بُ"], "رَبَابُ", "👧"), (["رِيـ", "مُ"], "رِيمُ", "👧"), (["نُو", "رَا", "نُ"], "نُورَانُ", "👧"), (["نُو", "رٌ"], "نُورٌ", "💡"), (["نِيـ", "رَا", "نٌ"], "نِيرَانٌ", "🔥")], dur=26,
        stop=QS(R, 3, "رِيـ + مُ =", ["رِيمُ", "مِيرُ"])),
    SEN(R),
    WRITE("girl", "ومنكتب الراء، وبعدين مع أحرف المدّ: را، رو، ري.", "ر", ["رَا", "رُو", "رِي", "رَمْلٌ"], title="أَكْتُبُ الرَّاءَ"),
    S("shop", "boy", "صارت الرسالة جاهزة! تيتا رح تفرح كتير!", p="boy:cheer girl:cheer seller:cheer"),
], practice=ap(add=[tf("g1ar1-u2-08-x1", "حرفُ الراء لَهُ شَكْلٌ وَاحِدٌ", True)]))


# ------------------------------------------------------------------ u2-09 letter sin: «في حديقةِ الحيوانات»
# A zoo visit: a squirrel (سنجاب), a turtle (سلحفاة), fish (سمكة) in the pool, the clock (ساعة) for going home. The
# letter sin: two shapes, the words, sin with the harakat and madd, sin with a sukun (رَسْم، بُسْتَان، مِسْطَرَة),
# syllables (رَسَمَ، سَبِيلٌ، سُرُورٌ، سَامِي، سَارِي، نُسُورٌ، سَلْمَى), the sentence «سَامِي وَسَلْمَى مَسْرُورَانِ.»
R = "u2-09-sin.json"
HERE = "park"
F(T + R, "في حديقةِ الحيوانات", [
    S("park", "dad", "وصلنا حديقة الحيوانات! شوفوا السنجاب على الشجرة.", p="dad:point", cam="wide", card=("🐿️", "سِنْجَاب")),
    S("park", "girl", "وهاي سلحفاة بتمشي شوي شوي! وبالبركة سمك!", p="girl:point", card=[("🐢", "سُلَحْفَاة"), ("🐟", "سَمَكَة")]),
    S("park", "boy", "سنجاب، سلحفاة، سمكة... كلها بتبلّش بالسين!", p="boy:cheer"),
    REP(R),
    FORMS("dad", "السين إلها شكلين: س بآخر الكلمة متل عدس، وسـ بأوّلها ونصّها متل سمكة ومسمار.",
          [("🫘", "س", "عَدَسٌ"), ("🐟", "سـ", "سَمَكَةٌ")], title="لِلسِّينِ شَكْلَانِ",
          stop=QS(R, 1, "أيُّ كلمةٍ آخرُها السين؟", ["عَدَسٌ", "سَاعَةٌ"])),
    SND(R, "السِّينِ"),
    SAK("girl", "والسين هون ساكنة: رَسْم، بُسْتَان، مِسْطَرَة. رَسْ... بُسْ... مِسْ.", R,
        stop=QS(R, 2, "في كلمةِ «بُسْتَانٌ» السينُ:", ["سَاكِنَةٌ", "مَضْمُومَةٌ"])),
    S("park", "boy", "وفوق الجبل نسور! نُسُورٌ: نُـ وسُو ورٌ.", p="boy:point", card=("🦅", "نُسُورٌ")),
    SEG("dad", "يلّا نركّب: رَ وسَـ ومَ: رسمَ. سَـ وبِيـ ولٌ: سبيلٌ. سُـ ورُو ورٌ: سرورٌ. سَا ومِي: سامي. سَلْـ ومَى: سلمى.",
        [(["رَ", "سَـ", "مَ"], "رَسَمَ", "🎨"), (["سَـ", "بِيـ", "لٌ"], "سَبِيلٌ", "🚰"), (["سُـ", "رُو", "رٌ"], "سُرُورٌ", "😊"), (["سَا", "مِي"], "سَامِي", "👦"), (["سَلْـ", "مَى"], "سَلْمَى", "👧")], dur=26,
        stop=QS(R, 3, "سَا + رِي =", ["سَارِي", "سَامِي"])),
    SEN(R),
    WRITE("dad", "ومنكتب السين بشكليها، وبعدين مع أحرف المدّ: سا، سو، سي.", "س", ["سَا", "سُو", "سِي", "عَدَسٌ"], title="أَكْتُبُ السِّينَ"),
    S("park", "girl", "الساعة صارت خمسة! يلّا نروّح... كنّا مسرورين متل سامي وسلمى!", p="girl:cheer boy:cheer dad:cheer", card=("⏰", "سَاعَةٌ")),
], practice=ap(add=[fill("g1ar1-u2-09-x1", "سَامِي وَسَلْمَى ___", ["مَسْرُورَانِ", "نَائِمَانِ"], prompt="أُكملُ الجملة")]))


# ------------------------------------------------------------------ u2-10 review: «مسابقةُ الحروف»
# A letters contest in class, boys' team against girls' team: which letters of the unit have two shapes and which one
# (د، ر), tanween al-damm (أَسَدٌ، قَلَمٌ، جَرَسٌ), building بِلَادِي and سَامِي, reading «نَامَ رَامِي». Both teams win;
# the train reaches station two and each child reads the exit card.
R = "u2-10-review.json"
HERE = "class"
F(T + R, "مسابقةُ الحروف", [
    S("class", "teacher", "اليوم مسابقة! فريق الأولاد ضدّ فريق البنات. حروفنا: ل، د، ن، ر، س.", p="teacher:point", cam="wide", card=("🏆", "ل  د  ن  ر  س")),
    S("class", "teacher", "أوّل سؤال: مين من هالحروف إله شكلين، ومين إله شكل واحد؟", p="teacher:think"),
    SORT("girl", "اللام والنون والسين إلهم شكلين. والدال والراء شكل واحد، وما بيمسكوا الحرف اللي بعدهم!",
         [("✌️", "لَهُ شَكْلَانِ"), ("☝️", "لَهُ شَكْلٌ وَاحِدٌ")], [("🔤", "ل  لـ", 0), ("🔤", "د", 1), ("🔤", "ن  نـ", 0), ("🔤", "ر", 1), ("🔤", "س  سـ", 0)],
         title="أَشْكَالُ الْحُرُوفِ", dur=15,
         stop=QS(R, 1, "أيُّ حرفٍ له شكلٌ واحد؟", ["د", "ن"])),
    S("class", "boy", "دورنا! تنوين الضمّ: أَسَدٌ، قَلَمٌ، جَرَسٌ. منسمع نون بالآخر وما منكتبها!", p="boy:cheer", card=[("🦁", "أَسَدٌ"), ("✏️", "قَلَمٌ"), ("🔔", "جَرَسٌ")],
      stop=QS(R, 2, "أيُّ كلمةٍ فيها تنوينُ ضمّ؟", ["أَسَدٌ", "الْأَسَدُ"])),
    SEG("teacher", "سؤال المقاطع: بِـ ولَا ودِي: بلادي. وسَا ومِي: سامي.",
        [(["بِـ", "لَا", "دِي"], "بِلَادِي", "🏞️"), (["سَا", "مِي"], "سَامِي", "👦")], dur=12,
        stop=QS(R, 3, "سَا + مِي =", ["سَامِي", "رَامِي"])),
    PAGE("نَامَ رَامِي.", ["نَامَ رَامِي."], title="أَقْرَأُ", e="📖", dur=6),
    S("class", "teacher", "تعادل! الفريقين ربحوا. وقطار الحروف وصل المحطّة التانية!", p="teacher:cheer", card=("🚂", "الْمَحَطَّةُ الثَّانِيَةُ")),
    S("class", "teacher", "وهلّق بطاقة الخروج: كل واحد يسأل حاله بصدق، شو بقدر أعمل؟", p="teacher:point"),
    EXIT(["أَنْظُرُ إِلَى الْمُتَحَدِّثِ، وَأَسْتَأْذِنُ قَبْلَ التَّحَدُّثِ", "أَتَعَرَّفُ الْحُرُوفَ: ل، د، ن، ر، س، وَأَنْطِقُهَا مَعَ الْحَرَكَاتِ وَالْمَدِّ",
          "أَتَعَرَّفُ تَنْوِينَ الضَّمِّ", "أُحَلِّلُ الْكَلِمَاتِ إِلَى مَقَاطِعَ وَأُرَكِّبُهَا", "أُنْشِدُ نَشِيدَ «وَطَنِي»", "أَرْسُمُ الْحُرُوفَ رَسْمًا صَحِيحًا"]),
    S("class", "girl", "أنا بقدر! وطني وطني ما أغلاه!", p="girl:cheer boy:cheer teacher:cheer"),
], practice=ap(add=[choice("g1ar1-u2-10-x1", "أيُّ حرفٍ لا يتّصلُ بما بعدَه؟", ["ر", "س"])]))


# ================================================================== unit 3: النظافة
# ------------------------------------------------------------------ u3-01 listening: «الورقةُ على الرصيف»
# Walking home, Sami drops a candy wrapper; Dad stops, and on the bench tells «نظافة الشارع» (in Fusha over the
# neighbours' street on a Friday morning) after asking them to listen quietly without interrupting; when and who, the
# black bag, the title, the good deed, and «هو / هي». Sami picks up his wrapper.
R = "u3-01-listen.json"
HERE = "street"
P = txt(R, "نَظَافَةُ الشَّارِعِ")
F(T + R, "الورقةُ على الرصيف", [
    S("street", "boy", "خلصت الحلوى! برمي الورقة هون...", p="boy:hold", cam="wide", card=("🍬", "؟")),
    S("street", "dad", "استنّى يا سامي! تعالوا نقعد، بدّي أحكيلكم قصّة. بس اسمعوا بهدوء، وما حدا يقاطع.", p="dad:point",
      card=("🤫", "أَسْتَمِعُ بِهُدُوءٍ"),
      stop=QS(R, 1, "وأنا أستمع:", ["لَا أُقَاطِعُ الْمُتَحَدِّثَ", "أُقَاطِعُ الْمُتَحَدِّثَ"])),
    NAR(P[0], "town", [o("☀️", 1250, 200, 100, "glow"), o("🏘️", 750, 430, 170, "pop"), o("👨‍👩‍👧‍👦", 750, 600, 110, "walk", to=(850, 600), a=0.4)], fx="dawn", cap="نظافةُ الشارع"),
    NAR(P[1], "town", [o("👨", 500, 570, 100, "pop", n="أَبِي"), o("🧹", 600, 590, 80, "sway", a=0.2), o("👩", 950, 570, 100, "pop", a=0.4, n="أُمِّي"), o("🌳", 1150, 450, 130, "sway", a=0.5), o("💧", 1060, 520, 60, "fall", a=0.7)]),
    NAR(P[2], "town", [o("👧", 600, 580, 100, "pop", n="حنين"), o("🍂", 800, 610, 60, "fall", a=0.3), o("🍂", 900, 600, 55, "fall", a=0.5), o("🛍️", 1050, 590, 90, "pop", a=0.7, n="كِيسٌ أَسْوَدُ")],
        stop=QS(R, 2, "ما لونُ الكيس؟", ["أَسْوَدُ", "أَحْمَرُ"])),
    NAR(P[3], "town", [o("👦", 600, 580, 100, "pop", n="شريف"), o("🪵", 850, 620, 80, "walk", to=(1150, 620), a=0.3)]),
    NAR(P[4], "town", [o("✨", 750, 300, 110, "glow"), o("🏘️", 750, 450, 160, "pop"), o("😊", 600, 600, 70, "bounce", a=0.4), o("😊", 900, 600, 70, "bounce", a=0.5)],
        stop=QS(R, 3, "متى نظّفَ الجيرانُ الشارع؟", ["صَبَاحَ يَوْمِ الْجُمُعَةِ", "لَيْلَةَ السَّبْتِ"])),
    CARDS("dad", "مين نظّف؟ الأب كنس الرصيف، والأم سقت الشجر، وحنين جمعت الورق بكيس أسود، وشريف شال العيدان المكسورة.",
          [("👨", "أَبِي", "كَنَسَ الرَّصِيفَ"), ("👩", "أُمِّي", "سَقَتِ الْأَشْجَارَ"), ("👧", "حَنِينُ", "جَمَعَتِ الْأَوْرَاقَ"), ("👦", "شَرِيفٌ", "أَزَالَ الْعِيدَانَ")],
          title="مَنْ؟ وَمَاذَا فَعَلَ؟", cols=4, dur=15),
    S("street", "girl", "اسمها «نظافة الشارع». والجيران عملوا إشي منيح لمّا تعاونوا مع بعض.", p="girl:point", card=("🤝", "سُلُوكٌ إِيجَابِيٌّ")),
    PARSE("dad", "ومنقول عن شريف: هو، وعن أبي: هو. ومنقول عن حنين: هي، وعن أمّي: هي.",
          [("شَرِيفٌ ← هُوَ", ["", "لِلْمُذَكَّرِ"], [1], None, "👦"), ("أَبِي ← هُوَ", ["", "لِلْمُذَكَّرِ"], [1], None, "👨"),
           ("حَنِينُ ← هِيَ", ["", "لِلْمُؤَنَّثِ"], [1], None, "👧"), ("أُمِّي ← هِيَ", ["", "لِلْمُؤَنَّثِ"], [1], None, "👩")],
          title="هُوَ وَهِيَ", dur=15),
    S("street", "boy", "خلص، بحطّ الورقة بالسلّة! أنا كمان بدّي شارعنا نظيف. عجبتني القصّة.", p="boy:cheer girl:cheer dad:cheer", card=("🗑️", "سَلَّةُ الْمُهْمَلَاتِ")),
], practice=ap(add=[choice("g1ar1-u3-01-x1", "نقولُ عن «شَرِيفٌ»:", ["هُوَ", "هِيَ"])]))


# ------------------------------------------------------------------ u3-02 speaking: «غرفةُ سامي»
# Sami's room is a mess and he shouts that he's tired; Mum shows three pictures of children who keep things clean and
# reminds him to speak to his listeners with a clear voice and polite words. The twins describe the pictures (cleaning
# the house, the schoolyard, the bedroom with the vacuum) and say how they help: tidy the bed, collect the toys.
R = "u3-02-speak.json"
HERE = "home"
F(T + R, "غرفةُ سامي", [
    S("home", "mom", "سامي! شو هالغرفة؟ ألعاب بكل مكان!", p="mom:point", cam="wide", card=("🧸", "؟")),
    S("home", "boy", "أنا تعبااان! مش رح أرتّب!", p="boy:think"),
    S("home", "mom", "لمّا نحكي، منحترم اللي بيسمعونا: بصوت واضح، وكلام مهذّب، بلا صريخ.", p="mom:point", card=("🙂", "أَحْتَرِمُ الْمُسْتَمِعِينَ"),
      stop=QS(R, 1, "وأنا أتحدّثُ أمامَ زملائي:", ["أَتَحَدَّثُ بِكَلَامٍ مُهَذَّبٍ", "أَصْرُخُ"])),
    S("home", "mom", "تعالوا شوفوا هالصور، وكل واحد يحكي شو فيها.", p="mom:hold"),
    NAR("الصُّورَةُ الْأُولَى: الْأَطْفَالُ يَتَعَاوَنُونَ عَلَى تَنْظِيفِ الْبَيْتِ: هَذِهِ تَكْنُسُ، وَهَذَا يَمْسَحُ الْغُبَارَ.", "room",
        [o("👧", 550, 580, 100, "pop"), o("🧹", 650, 600, 80, "sway", a=0.2), o("👦", 950, 580, 100, "pop", a=0.4), o("🧽", 1050, 500, 70, "shake", a=0.6)], cap="الصورةُ الأولى"),
    NAR("الصُّورَةُ الثَّانِيَةُ: الطُّلَّابُ يُنَظِّفُونَ سَاحَةَ الْمَدْرَسَةِ، وَيَضَعُونَ النُّفَايَاتِ فِي سَلَّةِ الْمُهْمَلَاتِ.", "school",
        [o("🧒", 500, 580, 90, "walk", to=(800, 580)), o("🗑️", 950, 590, 100, "pop", a=0.3), o("🧃", 800, 520, 50, "fall", a=0.8)], cap="الصورةُ الثانية",
        stop=QS(R, 2, "أينَ يضعُ الطلّابُ النفايات؟", ["فِي سَلَّةِ الْمُهْمَلَاتِ", "تَحْتَ الشَّجَرَةِ"])),
    NAR("الصُّورَةُ الثَّالِثَةُ: الْوَلَدُ يُنَظِّفُ غُرْفَةَ نَوْمِهِ بِالْمِكْنَسَةِ الْكَهْرَبَائِيَّةِ.", "room",
        [o("👦", 650, 580, 110, "pop"), o("🛏️", 1050, 560, 140, "pop", a=0.3), o("🔌", 800, 620, 60, "pop", a=0.5)], cap="الصورةُ الثالثة",
        stop=QS(R, 3, "بماذا ينظّفُ الولدُ غرفتَه؟", ["بِالْمِكْنَسَةِ الْكَهْرَبَائِيَّةِ", "بِالْمَاءِ فَقَطْ"])),
    S("home", "girl", "بالصورة الأولى ولاد بنظّفوا البيت: هاي بتكنس، وهاد بيمسح الغبرة. وبالتانية طلّاب بحطّوا الزبالة بالسلّة.", p="girl:point"),
    CARDS("boy", "آسف يا ماما. وأنا بساعدكم: برتّب سريري، وبجمع ألعابي، وبكنس غرفتي.",
          [("🛏️", "أُرَتِّبُ سَرِيرِي"), ("🧸", "أَجْمَعُ أَلْعَابِي"), ("🧹", "أَكْنُسُ الْغُرْفَةَ")], title="أُسَاعِدُ أَهْلِي", cols=3, dur=12),
    S("home", "mom", "هيك الحكي الحلو! بصوت واضح وكلام مهذّب.", p="mom:cheer"),
    S("home", "boy", "صارت غرفتي نظيفة! منحبّ النظافة!", p="boy:cheer girl:cheer mom:cheer"),
], practice=ap(add=[tf("g1ar1-u3-02-x1", "أَتَحَدَّثُ بِصَوْتٍ وَاضِحٍ أَمَامَ زُمَلَائِي", True)]))


# ------------------------------------------------------------------ u3-03 letter fa: «عندَ بائعِ الخضار»
# At the vegetable seller's: radish (فجل), mushrooms (فطر), a lantern (فانوس) for Ramadan, and a butterfly (فراشة)
# that lands on the scale. The letter fa: three shapes (ف at the end, فـ at the start, ـفـ in the middle), the words,
# fa with the harakat and madd, fa with a sukun (دَفْتَر، سُفْيَان، مِفْتَاح), syllables (فَادِي، رَفِيفُ، فَارِسُ، مُفِيدُ،
# فَلَافِلُ in four), the sentences «سَافَرَ فِرَاسٌ. دَرَسَ مُنِيفٌ.» and writing it.
R = "u3-03-fa.json"
HERE = "shop"
F(T + R, "عندَ بائعِ الخضار", [
    S("shop", "seller", "أهلاً! عندي فجل طازة، وفطر، وفوانيس حلوة.", p="seller:point", cam="wide", card=[("🥬", "فُجْل"), ("🍄", "فُطْر"), ("🏮", "فَانُوس")]),
    S("shop", "girl", "شوف! فراشة قعدت عالفجل! فَرَاشَة، فُجْل، فُطْر... كلها فيها فاء!", p="girl:point", card=("🦋", "فَرَاشَة")),
    REP(R),
    FORMS("seller", "الفاء إلها تلات أشكال: ف بآخر الكلمة متل هاتف، وفـ بأوّلها متل فراشة، وـفـ بنصّها متل عصفور.",
          [("📱", "ف", "هَاتِفٌ"), ("🦋", "فـ", "فَرَاشَةٌ"), ("🐦", "ـفـ", "عُصْفُورٌ")], title="لِلْفَاءِ ثَلَاثَةُ أَشْكَالٍ",
          stop=QS(R, 1, "كم شكلاً لحرف الفاء؟", ["ثَلَاثَةُ أَشْكَالٍ", "شَكْلَانِ"])),
    SND(R, "الْفَاءِ"),
    SAK("girl", "والفاء هون ساكنة: دَفْتَر، سُفْيَان، مِفْتَاح. دَفْ... سُفْ... مِفْ.", R,
        stop=QS(R, 2, "في كلمةِ «دَفْتَرٌ» الفاءُ:", ["سَاكِنَةٌ", "مَفْتُوحَةٌ"])),
    S("shop", "boy", "وأنا جوعان! بدّي فلافل! فَـ، لَا، فِـ، لُ: أربع مقاطع!", p="boy:cheer", card=("🧆", "فَلَافِلُ")),
    SEG("seller", "يلّا نركّب: فَا ودِي: فادي. رَ وفِيـ وفُ: رفيفُ. فَا ورِ وسُ: فارسُ. مُـ وفِيـ ودُ: مفيدُ. وفَـ ولَا وفِـ ولُ: فلافلُ.",
        [(["فَا", "دِي"], "فَادِي", "👦"), (["رَ", "فِيـ", "فُ"], "رَفِيفُ", "👧"), (["فَا", "رِ", "سُ"], "فَارِسُ", "🏇"), (["مُـ", "فِيـ", "دُ"], "مُفِيدُ", "👍"), (["فَـ", "لَا", "فِـ", "لُ"], "فَلَافِلُ", "🧆")], dur=28,
        stop=QS(R, 3, "كم مقطعاً في «فَلَافِلُ»؟", ["أَرْبَعَةُ مَقَاطِعَ", "مَقْطَعَانِ"])),
    SEN(R),
    WRITE("seller", "ومنكتب الفاء بأشكالها التلاتة، وبعدين مع أحرف المدّ: فا، فو، في.", "ف", ["فَا", "فُو", "فِي", "هَاتِفٌ"], title="أَكْتُبُ الْفَاءَ"),
    S("shop", "girl", "طارت الفراشة! فَ، فُ، فِ، فَا، فُو، فِي... ويلّا عالفلافل!", p="girl:cheer boy:cheer seller:cheer"),
], practice=ap(add=[fill("g1ar1-u3-03-x1", "عُصْـ___ـورٌ", ["ف", "ـفـ"], answer=1, prompt="أختارُ شكلَ الفاء المناسب")]))


# ------------------------------------------------------------------ u3-04 letter sad: «رحلةُ الصيد»
# A trip with Dad: Sami's fishing rod (صنّارة) on the rocks (صخور), a horse (حصان) near the desert (صحراء), juice
# (عصير) and Layan's woollen (صوف) hat. The letter sad: two shapes, the words, sad with the harakat and madd, sad with
# a sukun (مَصْرُوف، عُصْفُور، حِصْن), telling sad from sin (س / ص), syllables (بَصَلٌ، رَصِيفٌ، صُنْبُورٌ، صِلْصَالُ،
# صَابِرٌ، صَامِدٌ), the sentences «صَامَ مَنْصُورٌ. صَادَ نَاصِرٌ.» and writing it.
R = "u3-04-sad.json"
HERE = "park"
F(T + R, "رحلةُ الصيد", [
    S("park", "dad", "وصلنا عالصخور جنب الميّ! جهّزوا الصنّارة.", p="dad:point", cam="wide", card=[("🎣", "صِنَّارَة"), ("🪨", "صُخُور")]),
    S("park", "girl", "وشوفوا الحصان هناك! وأنا لابسة طاقية صوف.", p="girl:point", card=[("🐴", "حِصَان"), ("🧶", "صُوف")]),
    S("park", "boy", "صنّارة، صخور، حصان، صوف، عصير... كلها فيها صاد!", p="boy:cheer", card=("🧃", "عَصِير")),
    REP(R),
    FORMS("dad", "الصاد إلها شكلين: ص بآخر الكلمة متل قميص، وصـ بأوّلها ونصّها متل صحراء وعصير.",
          [("👕", "ص", "قَمِيصٌ"), ("🏜️", "صـ", "صَحْرَاءُ")], title="لِلصَّادِ شَكْلَانِ",
          stop=QS(R, 1, "أيُّ كلمةٍ آخرُها الصاد؟", ["قَمِيصٌ", "صُوفٌ"])),
    SND(R, "الصَّادِ"),
    CARDS("girl", "بس انتبهوا: الصاد مش السين! اسمعوا: سَ، صَ. سَمَكَة بالسين، وصَحْرَاء بالصاد.",
          [("🐟", "سَ", "سَمَكَةٌ"), ("🏜️", "صَ", "صَحْرَاءُ")], title="أُمَيِّزُ: س  ص", cols=2, dur=11,
          stop=QS(R, 2, "أيُّ كلمةٍ فيها حرفُ الصاد؟", ["صُخُورٌ", "سَاعَةٌ"])),
    SAK("dad", "والصاد هون ساكنة: مَصْرُوف، عُصْفُور، حِصْن. مَصْ... عُصْ... حِصْ.", R),
    SEG("boy", "وبركّب: بَـ وصَـ ولٌ: بصلٌ. رَ وصِيـ وفٌ: رصيفٌ. صُنْـ وبُو ورٌ: صنبورٌ. صِلْـ وصَا ولُ: صلصالُ. صَا وبِـ ورٌ: صابرٌ. صَا ومِـ ودٌ: صامدٌ.",
        [(["بَـ", "صَـ", "لٌ"], "بَصَلٌ", "🧅"), (["رَ", "صِيـ", "فٌ"], "رَصِيفٌ", "🛣️"), (["صُنْـ", "بُو", "رٌ"], "صُنْبُورٌ", "🚰"),
         (["صِلْـ", "صَا", "لُ"], "صِلْصَالُ", "🟫"), (["صَا", "بِـ", "رٌ"], "صَابِرٌ", "👦"), (["صَا", "مِـ", "دٌ"], "صَامِدٌ", "💪")], dur=30,
        stop=QS(R, 3, "صَا + بِـ + رٌ =", ["صَابِرٌ", "صَامِدٌ"])),
    SEN(R),
    WRITE("dad", "ومنكتب الصاد بشكليها، وبعدين مع أحرف المدّ: صا، صو، صي.", "ص", ["صَا", "صُو", "صِي", "قَمِيصٌ"], title="أَكْتُبُ الصَّادَ"),
    S("park", "boy", "صِدت سمكة! صادَ سامي... متل ما صادَ ناصر!", p="boy:cheer girl:cheer dad:cheer"),
], practice=ap(add=[choice("g1ar1-u3-04-x1", "المسْ حرفَ الصاد:", ["ص", "س"])]))


# ------------------------------------------------------------------ u3-05 letter qaf: «حقيبةُ المدرسة»
# The first school morning of the week: Layan packs her bag (حقيبة) with a pen (قلم) and paper (ورق); Sami brings his
# hat (قبعة) and coins (نقود); in class a picture of a falcon (صقر) with its beak (منقار). The letter qaf: three shapes,
# the words, qaf with the harakat and madd, qaf with a sukun (سَقْف، لُقْمَة، مِقْلَاة), syllables (قِرْدٌ، صَدِيقٌ، رَقِيبٌ،
# قَمِيصٌ، سُوقٌ، صُنْدُوقٌ، قَادِمٌ), the sentences «قَامَ فَارُوقُ. قَالَ قَاسِمٌ.» and writing it.
R = "u3-05-qaf.json"
HERE = "class"
F(T + R, "حقيبةُ المدرسة", [
    S("class", "girl", "جبت بحقيبتي قلم وورق! وسامي جاب قبّعته ونقود.", p="girl:hold", cam="wide", card=[("👜", "حَقِيبَة"), ("✏️", "قَلَم"), ("📄", "وَرَق")]),
    S("class", "teacher", "وشوفوا هالصورة: صقر! وهاد منقاره، يعني فمّه.", p="teacher:point", card=[("🦅", "صَقْر"), ("👄", "مِنْقَار")]),
    S("class", "boy", "قلم، ورق، حقيبة، صقر... كلها فيها قاف!", p="boy:cheer"),
    REP(R),
    FORMS("teacher", "القاف إلها تلات أشكال: ق بآخر الكلمة متل ورق، وقـ بأوّلها متل قلم، وـقـ بنصّها متل حقيبة.",
          [("📄", "ق", "وَرَقٌ"), ("✏️", "قـ", "قَلَمٌ"), ("👜", "ـقـ", "حَقِيبَةٌ")], title="لِلْقَافِ ثَلَاثَةُ أَشْكَالٍ",
          stop=QS(R, 1, "في كلمةِ «حَقِيبَةٌ» القافُ:", ["فِي الْوَسَطِ", "فِي الْآخِرِ"])),
    SND(R, "الْقَافِ"),
    SAK("teacher", "والقاف هون ساكنة: سَقْف، لُقْمَة، مِقْلَاة. سَقْ... لُقْ... مِقْ.", R,
        stop=QS(R, 2, "في كلمةِ «سَقْفٌ» القافُ:", ["سَاكِنَةٌ", "مَضْمُومَةٌ"])),
    SEG("girl", "وبركّب: قِرْ ودٌ: قردٌ. صَـ ودِيـ وقٌ: صديقٌ. قَـ ومِيـ وصٌ: قميصٌ. سُو وقٌ: سوقٌ. صُنْـ ودُو وقٌ: صندوقٌ. قَا ودِ ومٌ: قادمٌ.",
        [(["قِرْ", "دٌ"], "قِرْدٌ", "🐒"), (["صَـ", "دِيـ", "قٌ"], "صَدِيقٌ", "🤝"), (["قَـ", "مِيـ", "صٌ"], "قَمِيصٌ", "👕"),
         (["سُو", "قٌ"], "سُوقٌ", "🛒"), (["صُنْـ", "دُو", "قٌ"], "صُنْدُوقٌ", "📦"), (["قَا", "دِ", "مٌ"], "قَادِمٌ", "🚶")], dur=30,
        stop=QS(R, 3, "سُو + قٌ =", ["سُوقٌ", "قُوسٌ"])),
    S("class", "boy", "ورَقِيب: رَ وقِيـ وبٌ!", p="boy:point", card=("👮", "رَقِيبٌ")),
    SEN(R),
    WRITE("teacher", "ومنكتب القاف بأشكالها التلاتة، وبعدين مع أحرف المدّ: قا، قو، قي.", "ق", ["قَا", "قُو", "قِي", "وَرَقٌ"], title="أَكْتُبُ الْقَافَ"),
    S("class", "girl", "قَ، قُ، قِ، قَا، قُو، قِي! حقيبتي جاهزة للدرس الجاي!", p="girl:cheer boy:cheer teacher:cheer"),
], practice=ap(add=[choice("g1ar1-u3-05-x1", "فَمُ الْعُصْفُورِ:", ["مِنْقَارٌ", "قَلَمٌ"])]))


# ------------------------------------------------------------------ u3-06 nasheed: «الفتى النظيف»
# Sami gets ready for a visit: washes, puts on tidy clothes, and wipes the dust off the family cat, Rabab. Layan says he
# looks like Sharif in the nasheed; the narrator sings «الفتى النظيف» over his morning; what's Sharif's name, his cat,
# what he wipes, how his clothes are, the order of the lines, and loving cleanliness.
R = "u3-06-nasheed.json"
HERE = "home"
N = [tuple(x.strip() for x in c["text"].split("\n")) for c in src(R, "الْفَتَى النَّظِيفُ")]
F(T + R, "الفتى النظيف", [
    S("home", "mom", "يلّا يا سامي، رايحين نزور تيتا. جهّز حالك!", p="mom:point", cam="wide"),
    S("home", "boy", "جاهز! غسلت، ولبست أواعي مرتّبة، ومسحت الغبرة عن القطّة رباب!", p="boy:cheer", card=("🐈", "رَبَابُ")),
    S("home", "girl", "صرت متل شريف بنشيد «الفتى النظيف»! اسمعوا:", p="girl:point"),
    NAR(f"{N[0][0]}، {N[0][1]}. {N[1][0]}، {N[1][1]}.", "room", [o("👦", 750, 570, 130, "bounce"), o("✨", 750, 320, 80, "glow", a=0.5)], cap="الفتى النظيف",
        stop=QS(R, 1, "ما اسمُ الفتى النظيف؟", ["شَرِيفٌ", "فِرَاسٌ"])),
    NAR(f"{N[2][0]}، {N[2][1]}. {N[3][0]}، {N[3][1]}.", "room", [o("👕", 550, 500, 110, "pop"), o("🧽", 850, 520, 80, "shake", a=0.4), o("🐈", 1000, 590, 110, "pop", a=0.6, n="رَبَابُ")],
        stop=QS(R, 2, "ماذا يمسحُ شريفٌ عن قطّتِه؟", ["الْغُبَارَ", "الْمَاءَ"])),
    NAR(f"{N[4][0]}، {N[4][1]}. {N[5][0]}، {N[5][1]}.", "room", [o("👦", 750, 570, 120, "bounce"), o("❓", 950, 320, 80, "pop", a=0.3), o("🎶", 600, 300, 80, "float", a=0.6)]),
    POEM(N, "الْفَتَى النَّظِيفُ", e="🧼", dur=34,
         stop=QS(R, 3, "كيف ثيابُ شريف؟", ["مُرَتَّبَةٌ", "غَيْرُ مُرَتَّبَةٍ"])),
    PATH("girl", "وبرتّب النشيد: اسمي شريف، أدور بينكم، في الليل والنهار، أمسح الغبار، هل تعرفونني، فردّدوا معي.",
         [("👦", "اسْمِي أَنَا شَرِيفْ"), ("🚶", "أَدُورُ بَيْنَكُمْ"), ("🌗", "فِي اللَّيْلِ وَالنَّهَارْ"), ("🧽", "وَأَمْسَحُ الْغُبَارْ"), ("❓", "هَلْ تَعْرِفُونَنِي"), ("🎶", "فَرَدِّدُوا مَعِي")],
         title="أُرَتِّبُ أَسْطُرَ النَّشِيدِ", dur=16),
    S("home", "dad", "النظافة حلوة: نظافة الجسم، والأواعي، والبيت. برافو يا سامي!", p="dad:cheer"),
    S("home", "boy", "أنا الفتى النظيف! فردّدوا معي: اسمي أنا سامي!", p="boy:cheer girl:cheer mom:cheer dad:cheer"),
], practice=ap(add=[fill("g1ar1-u3-06-x1", "عَنْ قِطَّتِي ___", ["رَبَابْ", "شَرِيفْ"], prompt="أُكملُ السطر")]))


# ------------------------------------------------------------------ u3-07 tanween al-kasr: «نزهةٌ في البستان»
# A walk in the orchard with Dad: they pick cucumbers and lemons, sit near a gate and a mountain. Layan hears «بابِن»
# in «بِبَابٍ». Tanween al-kasr: two kasras under the last letter, heard as a nun; بَابِ vs بَابٍ; the words خِيَارٍ،
# عَدَسٍ، هَاتِفٍ، لَيْمُونٍ; hearing it (بَابٍ، رَغِيفٍ، جَبَلٍ); damm above, kasr below (قَلَمٌ / قَلَمٍ); syllables (صَدِيقٍ،
# مَنْصُورٍ، مِنْقَارٍ، رَمْلٍ); the sentences.
R = "u3-07-tanwin-kasr.json"
HERE = "park"
F(T + R, "نزهةٌ في البستان", [
    S("park", "dad", "وصلنا البستان! هون في خيار وليمون. وشوفوا الجبل هناك!", p="dad:point", cam="wide", card=[("🥒", "خِيَار"), ("🍋", "لَيْمُون"), ("⛰️", "جَبَل")]),
    S("park", "girl", "بابا قال: «مَرَرْنا بِبابٍ قَدِيمٍ»... سمعت «بابِن»، بس ما في نون!", p="girl:think", card=("🚪", "بَابٍ")),
    S("park", "dad", "شاطرة! هاد تنوين الكسر. بنسمعه نون، وشكله كسرتين تحت الحرف الأخير.", p="dad:point"),
    PAGE(sp(src(R, "شَكْلُ تَنْوِينِ الْكَسْرِ")[0]).replace("تنوينُ الكسر يشبهُ كسرتين تحتَ الحرفِ الأخير", "تَنْوِينُ الْكَسْرِ يُشْبِهُ كَسْرَتَيْنِ تَحْتَ الْحَرْفِ الْأَخِيرِ")
         .replace("نسمعُه نوناً: بَابٍ نقرؤُها بَابِنْ.", "نَسْمَعُهُ نُونًا: بَابٍ نَقْرَؤُهَا بَابِنْ."),
         ["تَنْوِينُ الْكَسْرِ  ـٍ  كَسْرَتَانِ تَحْتَ الْحَرْفِ الْأَخِيرِ", "بَابٍ  ←  بَابِنْ"], title="شَكْلُ تَنْوِينِ الْكَسْرِ", hl=["بَابٍ"], e="✌️", dur=12,
         stop=QS(R, 1, "تنوينُ الكسرِ يكونُ:", ["تَحْتَ الْحَرْفِ الْأَخِيرِ", "فَوْقَ الْحَرْفِ الْأَخِيرِ"])),
    CARDS("dad", "بابِ بكسرة وحدة، وبابٍ بتنوين كسر: بابِن. وتنوين الضمّ فوق: قلمٌ، وتنوين الكسر تحت: قلمٍ.",
          [("🚪", "بَابِ", "كَسْرَةٌ"), ("🚪", "بَابٍ", "تَنْوِينُ كَسْرٍ"), ("✏️", "قَلَمٌ", "تَنْوِينُ ضَمٍّ فَوْقُ"), ("✏️", "قَلَمٍ", "تَنْوِينُ كَسْرٍ تَحْتُ")],
          title="أُمَيِّزُ", cols=4, dur=15,
          stop=QS(R, 2, "أيُّ كلمةٍ فيها تنوينُ كسر؟", ["قَلَمٍ", "قَلَمٌ"])),
    REP(R),
    SAK(None, " ".join(sp(c) for c in src(R, "أُمَيِّزُ صَوْتَ التَّنْوِينِ")), R, title="أُمَيِّزُ صَوْتَ التَّنْوِينِ", dur=16),
    SEG("girl", "وبقسّم: صَـ ودِيـ وقٍ: صديقٍ. مَنْـ وصُو ورٍ: منصورٍ. مِنْـ وقَا ورٍ: منقارٍ. رَمْـ ولٍ: رملٍ.",
        [(["صَـ", "دِيـ", "قٍ"], "صَدِيقٍ", "🤝"), (["مَنْـ", "صُو", "رٍ"], "مَنْصُورٍ", "👦"), (["مِنْـ", "قَا", "رٍ"], "مِنْقَارٍ", "🐦"), (["رَمْـ", "لٍ"], "رَمْلٍ", "🏖️")], dur=22,
        stop=QS(R, 3, "كم مقطعاً في «صَدِيقٍ»؟", ["ثَلَاثَةُ مَقَاطِعَ", "مَقْطَعَانِ"])),
    SEN(R, title="أَقْرَأُ الْجُمَلَ"),
    S("park", "boy", "وأنا رسمت البستان بقلمٍ من رصاصٍ! بنسمع النون... وما منكتبها!", p="boy:cheer girl:cheer dad:cheer", card=("✏️", "بِقَلَمٍ مِنْ رَصَاصٍ")),
], practice=ap(add=[tf("g1ar1-u3-07-x1", "تَنْوِينُ الْكَسْرِ يُشْبِهُ كَسْرَتَيْنِ", True)]))


# ------------------------------------------------------------------ u3-08 letter ha: «في مزرعةِ عمّي محمود»
# The family rides the bus (حافلة) to uncle Mahmoud's farm: a horse (حصان), pigeons (حمامة) pecking grains (حبوب),
# the wheat he harvested and ground into flour (طحين), a plate (صحن) of meat (لحم) at lunch. The letter ha: two shapes,
# the words, ha with the harakat and madd, ha with a sukun (لَحْم، مُحْسِن، رِحْلَة), the haraka of the first letter,
# syllables (صَحْنٌ، حَمَامُ، بَحْرٌ، حُسَامُ، مَالِحُ، مِفْتَاحٌ), the sentences «حَصَدَ مَحْمُودٌ. حَرَسَ حَسَنٌ الْمَرْمَى.»,
# where the ha is, and writing it.
R = "u3-08-ha.json"
HERE = "park"
F(T + R, "في مزرعةِ عمّي محمود", [
    S("park", "dad", "وصلنا مزرعة عمّي محمود بالحافلة! شوفوا الحصان.", p="dad:point", cam="wide", card=[("🚌", "حَافِلَة"), ("🐴", "حِصَان")]),
    S("park", "girl", "والحمام بياكل حبوب! حافلة، حصان، حمامة، حبوب... كلها فيها نفس الحرف!", p="girl:point", card=[("🕊️", "حَمَامَة"), ("🌾", "حُبُوب")]),
    S("park", "dad", "هاد حرف الحاء! صوته من الحلق: حححح. انتبهوا: مش الخاء ولا الجيم.", p="dad:point", card=[("✅", "ح"), ("❌", "خ"), ("❌", "ج")],
      stop=QS(R, 1, "أيُّ حرفٍ هو الحاء؟", ["ح", "خ"])),
    REP(R),
    FORMS("dad", "الحاء إلها شكلين: ح بآخر الكلمة متل تمساح، وحـ بأوّلها ونصّها متل حمامة وطحين.",
          [("🐊", "ح", "تِمْسَاحٌ"), ("🕊️", "حـ", "حَمَامَةٌ")], title=src(R, "لَهُ شَكْلانِ")[0]["title"],
          stop=QS(R, 2, "أيُّ كلمةٍ آخرُها الحاء؟", ["تِمْسَاحٌ", "حُوتٌ"])),
    SND(R, "الْحَاءِ"),
    SAK("girl", "والحاء هون ساكنة: لَحْم، مُحْسِن، رِحْلَة. لَحْ... مُحْ... رِحْ.", R,
        stop=QS(R, 3, "في كلمةِ «رِحْلَةٌ» الحاءُ:", ["سَاكِنَةٌ", "مَكْسُورَةٌ"])),
    CARDS("dad", "شو حركة الحاء بأوّل الكلمة؟ حَمَامَة: فتحة. حُبُوب: ضمّة. حِصَان: كسرة.",
          [("🕊️", "حَمَامَةٌ", "ـَ"), ("🌾", "حُبُوبٌ", "ـُ"), ("🐴", "حِصَانٌ", "ـِ")], title="حَرَكَةُ الْحَاءِ", cols=3, dur=12),
    S("park", "boy", "وعمّي محمود حصد القمح، وطحنه وصار طحين للخبز! وحسن ابنه حارس مرمى.", p="boy:cheer", card=[("🌾", "حَصَدَ"), ("🥣", "طَحِين"), ("🥅", "الْمَرْمَى")]),
    SEN(R),
    SEG("girl", "وعالغدا صحن لحمة! صَحْـ ونٌ: صحنٌ. حَـ ومَا ومُ: حمامُ. بَحْـ ورٌ: بحرٌ. حُـ وسَا ومُ: حسامُ. مَا ولِـ وحُ: مالحُ. مِفْـ وتَا وحٌ: مفتاحٌ.",
        [(["صَحْـ", "نٌ"], "صَحْنٌ", "🍽️"), (["حَـ", "مَا", "مُ"], "حَمَامُ", "🕊️"), (["بَحْـ", "رٌ"], "بَحْرٌ", "🌊"),
         (["حُـ", "سَا", "مُ"], "حُسَامُ", "👦"), (["مَا", "لِـ", "حُ"], "مَالِحُ", "🧂"), (["مِفْـ", "تَا", "حٌ"], "مِفْتَاحٌ", "🔑")], dur=30,
        stop=QS(R, 4, "حُـ + سَا + مُ =", ["حُسَامُ", "حَمَامُ"])),
    SORT("boy", "ووين الحاء؟ حوت وحصان بأوّلها، طحين وممحاة بنصّها، وتمساح وبلح بآخرها.",
         [("⬅️", "فِي أَوَّلِهَا"), ("↔️", "فِي وَسَطِهَا"), ("➡️", "فِي آخِرِهَا")],
         [("🐋", "حُوتٌ", 0), ("🥣", "طَحِينٌ", 1), ("🐊", "تِمْسَاحٌ", 2), ("🐴", "حِصَانٌ", 0), ("✏️", "مِمْحَاةٌ", 1), ("🌴", "بَلَحٌ", 2)], title="أَيْنَ الْحَاءُ؟", dur=15),
    WRITE("dad", "ومنكتب الحاء بشكليها، وبعدين مع أحرف المدّ: حا، حو، حي.", "ح", ["حَا", "حُو", "حِي", "تِمْسَاحٌ"], title="أَكْتُبُ الْحَاءَ"),
    S("park", "girl", "حَ، حُ، حِ، حَا، حُو، حِي! شكراً عمّي محمود، رحلة حلوة!", p="girl:cheer boy:cheer dad:cheer"),
], practice=ap(add=[choice("g1ar1-u3-08-x1", "أيُّ كلمةٍ أوّلُها الحاء؟", ["حِصَانٌ", "تِمْسَاحٌ"])]))


# ------------------------------------------------------------------ u3-09 letter zay: «فطورٌ بالزيت والزبدة»
# A morning breakfast: oil (زيت), butter (زبدة), bananas (موز) weighed on the scale (ميزان), a loose button (زرّ) on
# Layan's jumper; Sami brings news that his friend Ramez won the race. The letter zay: one shape that doesn't join
# the next letter, like the raa with a dot above, the words, zay with the harakat and madd, the haraka of the first
# letter, zay with a sukun (مَزْرَعَة، حُزْن، رِزْق), the sentence «فَازَ رَامِزٌ وَفَرِحَ مَازِنٌ.», syllables (رَامِزٌ،
# مِيزَانٌ، زَبِيبٌ، زَمِيلُ، زِلْزَالُ، حِزَامُ), where the zay is, and writing it; then off to see the giraffe at the zoo.
R = "u3-09-zay.json"
HERE = "home"
F(T + R, "فطورٌ بالزيت والزبدة", [
    S("home", "mom", "الفطور جاهز: زيت وزعتر، وزبدة، وموز!", p="mom:hold", cam="wide", card=[("🫒", "زَيْت"), ("🧈", "زُبْدَة"), ("🍌", "مَوْز")]),
    S("home", "boy", "وأنا بدّي أوزن الموز عالميزان!", p="boy:hold", card=("⚖️", "مِيزَان")),
    S("home", "girl", "زيت، زبدة، موز، ميزان... كلها فيها حرف الزاي!", p="girl:think"),
    REP(R),
    FORMS("mom", "الزاي إلها شكل واحد، وما بتمسك بالحرف اللي بعدها: بكلمة زيت، الزاي ما مسكت الياء.",
          [("🫒", "ز", "زَيْتٌ"), ("🍌", "ز", "مَوْزٌ")], title=src(R, "لَهُ شَكْلٌ وَاحِدٌ")[0]["title"],
          stop=QS(R, 1, "حرفُ الزاي:", ["لَهُ شَكْلٌ وَاحِدٌ", "لَهُ شَكْلَانِ"])),
    CARDS("girl", "والزاي بتشبه الراء! بس الراء ما فوقها إشي، والزاي فوقها نقطة.",
          [("🏖️", "ر", "رَمْلٌ"), ("🫒", "ز", "زَيْتٌ")], title="أُمَيِّزُ: ر  ز", cols=2, dur=11,
          stop=QS(R, 2, "أيُّ حرفٍ هو الزاي؟", ["ز", "ر"])),
    SND(R, "الزَّايِ"),
    CARDS("mom", "شو حركة الزاي بأوّل الكلمة؟ زَيْت: فتحة. زُبْدَة: ضمّة. وزِرّ، متل زرّ كنزتك يا ليان: كسرة.",
          [("🫒", "زَيْتٌ", "ـَ"), ("🧈", "زُبْدَةٌ", "ـُ"), ("🔘", "زِرٌّ", "ـِ")], title="حَرَكَةُ الزَّايِ", cols=3, dur=12),
    SAK("dad", "والزاي هون ساكنة: مَزْرَعَة، حُزْن، رِزْق. مَزْ... حُزْ... رِزْ.", R,
        stop=QS(R, 3, "في كلمةِ «مَزْرَعَةٌ» الزايُ:", ["سَاكِنَةٌ", "مَفْتُوحَةٌ"])),
    S("home", "boy", "بابا! صاحبي رامز فاز بالسباق، وصاحبنا مازن فرح كتير!", p="boy:cheer", card=[("🏅", "رَامِزٌ"), ("😊", "مَازِنٌ")]),
    SEN(R),
    SEG("girl", "وبركّب: رَا ومِـ وزٌ: رامزٌ. مِيـ وزَا ونٌ: ميزانٌ. زَ وبِيـ وبٌ: زبيبٌ. زَ ومِيـ ولُ: زميلُ. زِلْـ وزَا ولُ: زلزالُ. حِـ وزَا ومُ: حزامُ.",
        [(["رَا", "مِـ", "زٌ"], "رَامِزٌ", "🏅"), (["مِيـ", "زَا", "نٌ"], "مِيزَانٌ", "⚖️"), (["زَ", "بِيـ", "بٌ"], "زَبِيبٌ", "🍇"),
         (["زَ", "مِيـ", "لُ"], "زَمِيلُ", "🤝"), (["زِلْـ", "زَا", "لُ"], "زِلْزَالُ", "🌋"), (["حِـ", "زَا", "مُ"], "حِزَامُ", "🥋")], dur=30,
        stop=QS(R, 4, "حِـ + زَا + مُ =", ["حِزَامُ", "مِيزَانُ"])),
    SORT("boy", "ووين الزاي؟ زيت وزرافة بأوّلها، ميزان وحلزون بنصّها، وموز وخبز بآخرها.",
         [("⬅️", "فِي أَوَّلِهَا"), ("↔️", "فِي وَسَطِهَا"), ("➡️", "فِي آخِرِهَا")],
         [("🫒", "زَيْتٌ", 0), ("⚖️", "مِيزَانٌ", 1), ("🍌", "مَوْزٌ", 2), ("🦒", "زَرَافَةٌ", 0), ("🐌", "حَلَزُونٌ", 1), ("🍞", "خُبْزٌ", 2)], title="أَيْنَ الزَّايُ؟", dur=15),
    WRITE("mom", "ومنكتب الزاي متل الراء، وفوقها نقطة. وبعدين مع أحرف المدّ: زا، زو، زي.", "ز", ["زَا", "زُو", "زِي", "مَوْزٌ"], title="أَكْتُبُ الزَّايَ"),
    S("home", "girl", "زَ، زُ، زِ، زَا، زُو، زِي! وبعد الفطور، منروح نشوف الزرافة والغزلان؟", p="girl:cheer boy:cheer mom:cheer", card=[("🦒", "زَرَافَة"), ("🦌", "غِزْلَان")]),
], practice=ap(add=[choice("g1ar1-u3-09-x1", "أيُّ كلمةٍ فيها حرفُ الزاي؟", ["زَبِيبٌ", "رَبَابُ"])]))


# ------------------------------------------------------------------ u3-10 review: «يومُ النظافة في الصفّ»
# Cleaning day in class: while the children tidy, the teacher reviews the unit: the letters ف ص ق ح ز and their
# shapes (one shape for ز; ـفـ ـقـ ـحـ in the middle of a word), telling them apart by sound, tanween al-kasr on the
# board (بَابٍ، جَبَلٍ، رَغِيفٍ), «هو / هي», building صُنْدُوقٌ and فَارِسٌ, reading «فَازَ رَامِزٌ», the nasheed. The letter
# train reaches station three and each child reads the exit card.
R = "u3-10-review.json"
HERE = "class"
N6 = [tuple(x.strip() for x in c["text"].split("\n")) for c in src("u3-06-nasheed.json", "الْفَتَى النَّظِيفُ")]
F(T + R, "يومُ النظافة في الصفّ", [
    S("class", "teacher", "اليوم يوم النظافة! منرتّب صفّنا، ومنراجع حروف الوحدة: ف، ص، ق، ح، ز.", p="teacher:point", cam="wide", card=("🧹", "ف  ص  ق  ح  ز")),
    S("class", "boy", "أنا بكنس! وإنتِ يا آنسة، احكي حرف، وأنا بعرفه من صوته!", p="boy:cheer"),
    NCARDS("الْفَاءُ: ف، فـ، ـفـ. الصَّادُ: ص، صـ. الْقَافُ: ق، قـ، ـقـ. الْحَاءُ: ح، حـ. الزَّايُ: ز، لَهُ شَكْلٌ وَاحِدٌ.",
           [("🦋", "ف  فـ  ـفـ", "فَرَاشَةٌ"), ("🏜️", "ص  صـ", "صَحْرَاءُ"), ("✏️", "ق  قـ  ـقـ", "قَلَمٌ"), ("🕊️", "ح  حـ", "حَمَامَةٌ"), ("🫒", "ز", "زَيْتٌ")],
           "حُرُوفُ الْوَحْدَةِ الثَّالِثَةِ", cols=5, dur=18,
           stop=QS(R, 1, "أيُّ حرفٍ له شكلٌ واحدٌ ولا يتّصلُ بما بعدَه؟", ["ز", "ق"])),
    CARDS("girl", "وأنا بمسح الرفّ، ولقيت كلمات الحرف فيها بالنصّ: ـفـ متل عصفور، ـقـ متل حقيبة، ـحـ متل طحين.",
          [("🐦", "ـفـ", "عُصْفُورٌ"), ("👜", "ـقـ", "حَقِيبَةٌ"), ("🥣", "ـحـ", "طَحِينٌ")], title="فِي وَسَطِ الْكَلِمَةِ", cols=3, dur=13),
    CARDS("teacher", "وانتبهوا للحروف اللي بتتشابه بالصوت: فاء وقاف، سين وصاد، حاء وخاء، زاي وراء.",
          [("🦋", "ف", "ق"), ("🏜️", "ص", "س"), ("🕊️", "ح", "خ"), ("🫒", "ز", "ر")], title="أَسْمَعُ وَأُمَيِّزُ", cols=4, dur=13),
    S("class", "girl", "وعاللوح كلمات فيها كسرتين تحت آخر حرف!", p="girl:point", card=[("🚪", "بَابٍ"), ("⛰️", "جَبَلٍ"), ("🫓", "رَغِيفٍ")]),
    NCARDS("بَابٍ، جَبَلٍ، رَغِيفٍ: فِيهَا تَنْوِينُ الْكَسْرِ، كَسْرَتَانِ تَحْتَ الْحَرْفِ الْأَخِيرِ، نَسْمَعُهُ نُونًا: بَابِنْ.",
           [("🚪", "بَابٍ", "بَابِنْ"), ("⛰️", "جَبَلٍ", "جَبَلِنْ"), ("🫓", "رَغِيفٍ", "رَغِيفِنْ")], "تَنْوِينُ الْكَسْرِ  ـٍ", cols=3, dur=14,
           stop=QS(R, 2, "أيُّ كلمةٍ فيها تنوينُ كسر؟", ["جَبَلٍ", "جَبَلٌ"])),
    S("class", "teacher", "بتتذكّروا قصّة «نظافة الشارع»؟ شريف شال العيدان، وحنين جمعت الورق.", p="teacher:point"),
    PARSE("boy", "شريف: منقول هو. وحنين: منقول هي. وأمّي: هي، وأبي: هو.",
          [("شَرِيفٌ ← هُوَ", ["", "لِلْمُذَكَّرِ"], [1], None, "👦"), ("حَنِينُ ← هِيَ", ["", "لِلْمُؤَنَّثِ"], [1], None, "👧"),
           ("أُمِّي ← هِيَ", ["", "لِلْمُؤَنَّثِ"], [1], None, "👩"), ("أَبِي ← هُوَ", ["", "لِلْمُذَكَّرِ"], [1], None, "👨")],
          title="هُوَ وَهِيَ", dur=14,
          stop=QS(R, 3, "نقولُ عن «أُمِّي»:", ["هِيَ", "هُوَ"])),
    SEG("teacher", "وهلّق الألعاب بالصندوق: صُنْـ ودُو وقٌ: صندوقٌ. وهاي صورة فارس عحصانه: فَا ورِ وسٌ: فارسٌ.",
        [(["صُنْـ", "دُو", "قٌ"], "صُنْدُوقٌ", "📦"), (["فَا", "رِ", "سٌ"], "فَارِسٌ", "🏇")], dur=13,
        stop=QS(R, 4, "فَا + رِ + سٌ =", ["فَارِسٌ", "سَافِرٌ"])),
    PAGE("فَازَ رَامِزٌ وَفَرِحَ مَازِنٌ.", ["فَازَ رَامِزٌ وَفَرِحَ مَازِنٌ."], title="أَقْرَأُ", e="📖", dur=6),
    S("class", "boy", "صار صفّنا نظيف! يلّا ننشد متل شريف:", p="boy:cheer"),
    PAGE(f"{N6[0][0]}، {N6[0][1]}. {N6[1][0]}، {N6[1][1]}.", [f"{a} ... {b}" for a, b in N6[:2]], title="الْفَتَى النَّظِيفُ", look="poem", e="🧼", dur=12),
    S("class", "teacher", "وقطار الحروف وصل المحطّة التالتة! وهلّق بطاقة الخروج: كل واحد يسأل حاله بصدق.", p="teacher:cheer", card=("🚂", "الْمَحَطَّةُ الثَّالِثَةُ")),
    EXIT(["أَسْتَمِعُ بِهُدُوءٍ وَلَا أُقَاطِعُ، وَأَحْتَرِمُ الْمُسْتَمِعِينَ", "أَتَعَرَّفُ الْحُرُوفَ: ف، ص، ق، ح، ز، وَأَنْطِقُهَا مَعَ الْحَرَكَاتِ وَالْمَدِّ",
          "أَتَعَرَّفُ تَنْوِينَ الْكَسْرِ", "أَسْتَخْدِمُ «هُوَ، هِيَ»", "أُنْشِدُ نَشِيدَ «الْفَتَى النَّظِيفِ»", "أُحَافِظُ عَلَى نَظَافَةِ بَيْتِي وَشَارِعِي وَمَدْرَسَتِي"]),
    S("class", "girl", "أنا بقدر! واللي مش متأكّدة منه، برجع للدرس وبراجعه.", p="girl:cheer boy:cheer teacher:cheer"),
], practice=ap(add=[choice("g1ar1-u3-10-x1", "أيُّ حرفٍ له ثلاثةُ أشكال؟", ["ف", "ز"])]))
