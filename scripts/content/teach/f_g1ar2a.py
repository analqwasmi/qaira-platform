"""Grade 1 Arabic, term 2, units 6 and 7 (the other units are in f_g1ar2b.py): lesson films, built like Grade 2
(f_g2ar2.py) with shorter, simpler lines for age 6. Each lesson is its own little story with the twins' family; the
talk is Jordanian, and the lesson's own texts (the stories heard, the picture stories, the texts read, the nasheeds,
the words and sentences of the letter lessons) are read in Fusha by the narrator over painted pictures and book pages
(life/ArScenes.tsx, life/ArInsert.tsx). A new letter is shown with the words/parse/naskh inserts and sounded in Fusha
with its tashkeel: its shapes, the three short vowels, the sukun, the long syllables, the letter it is mixed up with,
cutting words into syllables and building them back, and the lesson's sentences. Prophets are never drawn. The texts
come from a snapshot of the lessons' own cards (g1ar2a_src.json), because the practice after the film removes those
cards. After the film: the life film, reading aloud into the microphone, the book's exercises, the games and the quiz;
no text pages."""
import json, os, re
from lib import B, F, Q
from lib import S as _S
from f_g4en1 import W, CARDS, PATH, SORT
from f_g4ar1 import o, NAR as _NAR, PAGE, PARSE, NASKH, RD, ap

T = "grade1-arabic-t2/"
SRC = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "g1ar2a_src.json")))


def S(*a, fu=False, **k):
    """a shot of the twins' family (fu=True: the line is said in Fusha)"""
    s = _S(*a, **k)
    if fu: s["dialect"] = "fu"
    return s


def fu(s):
    """the letters and words of an insert are sounded in Fusha"""
    s["dialect"] = "fu"
    return s


def NAR(say, bg, items=(), dur=None, **k):
    """a story picture read in Fusha by the narrator, or a character talking over it (who=...)"""
    return _NAR(say, bg, items, dur=dur or round(len(say.split()) * 0.6 + 3), **k)


def cards_(rel, title):
    out = [s for s in SRC[T + rel] if s["title"] == title]
    assert out, (rel, title)
    return out


def txt(rel, title):
    return [s["text"] for s in cards_(rel, title)]


def rep(rel):
    """the words of «أردّد منتبهاً»: [(emoji, word)]"""
    return [(s.get("emoji", "🔤"), s["text"].strip()) for s in cards_(rel, "أُرَدِّدُ مُنْتَبِهاً")]


def sents(rel):
    """the sentences of «أقرأ الجملة»"""
    return [x.strip() for x in re.split(r"\s{2,}", txt(rel, "أَقْرَأُ الْجُمْلَةَ")[0]) if x.strip()]


def row(rel, pre):
    """the syllables of a card whose title starts with `pre` (خَ خُ خِ, خَا خُو خِي)"""
    s = next(s for s in SRC[T + rel] if s["title"].startswith(pre))
    return s["text"].split()


def poem(rel, title="النَّشِيدُ كَامِلاً"):
    """a nasheed in rows of two halves"""
    ls = [l.strip() for l in txt(rel, title)[0].split("\n") if l.strip()]
    return [f"{ls[i]} | {ls[i + 1]}" for i in range(0, len(ls) - 1, 2)], ls


def NSH(rel, show, e="🎵", stop=None, set="class"):
    rows, ls = poem(rel)
    say = ". ".join("، ".join(ls[i:i + 2]) for i in range(0, len(ls) - 1, 2)) + "."
    return PAGE(say, rows, title=show, look="poem", e=e, stop=stop, dur=round(len(say.split()) * 0.75 + 4), set=set)


# ---------------------------------------------------------------- the letter inserts (sounded in Fusha)
def WORDS(who, rel, set, title="أُرَدِّدُ مُنْتَبِهاً", stop=None):
    its = rep(rel)
    return fu(W(who, "، ".join(w for _, w in its) + ".", [(e, w, "") for e, w in its], title=title, set=set, stop=stop, dur=round(len(its) * 1.7 + 3)))


def HAR(who, rel, name, words, set, stop=None):
    a, b, c = row(rel, "أَنْطِقُ")
    return fu(PARSE(who, f"{a}، {b}، {c}. حَرْفُ {name} مَعَ الْفَتْحَةِ وَالضَّمَّةِ وَالْكَسْرَةِ: {'، '.join(words)}.",
                    [(f"{a} {b} {c}", ["فَتْحَةٌ", "ضَمَّةٌ", "كَسْرَةٌ"], [0, 1, 2], "", "🗣️"), (" ".join(words), ["", "", ""], [], "", "")],
                    title="الْحَرَكَاتُ الْقَصِيرَةُ", set=set, stop=stop, dur=15))


def SUK(who, rel, name, set, stop=None):
    its = [(s.get("emoji", ""), *[x.strip() for x in s["text"].split("←")]) for s in cards_(rel, "أُمَيِّزُ السَّاكِنَ")]
    say = " ".join(f"{w}، {p}." for _, w, p in its) + f" حَرْفُ {name} هُنَا سَاكِنٌ."
    return fu(PARSE(who, say, [(f"{w} ← {p}", ["", "", "سُكُونٌ"], [2], "", e) for e, w, p in its], title="السُّكُونُ ( ْ )", set=set, stop=stop, dur=15))


def LONG(who, rel, words, set, stop=None):
    a, b, c = row(rel, "الْمَقْطَعُ الطَّوِيلُ")
    lines = [(f"{a} {b} {c}", ["مَدٌّ بِالْأَلِفِ", "مَدٌّ بِالْوَاوِ", "مَدٌّ بِالْيَاءِ"], [0, 1, 2], "", "🎵")]
    if words: lines.append((" ".join(words), ["", "", ""], [], "", ""))
    say = f"{a}، {b}، {c}: هَذَا هُوَ الْمَقْطَعُ الطَّوِيلُ." + (f" {'، '.join(words)}." if words else "")
    return fu(PARSE(who, say, lines, title="الْمَقْطَعُ الطَّوِيلُ", set=set, stop=stop, dur=13))


def SYL(who, say, items, set, stop=None, title="أُحَلِّلُ وَأُرَكِّبُ"):
    """cutting words into syllables: items = [(syllables separated by spaces, the word, emoji)]"""
    return PARSE(who, say, [(p, ["مَقْطَعٌ"] * len(p.split()), list(range(len(p.split()))), w, e) for p, w, e in items], title=title, set=set, stop=stop, dur=16)


def SENT(rel, hl, set, stop=None, e="📖"):
    ss = sents(rel)
    return PAGE(" ".join(ss), ss, title="أَقْرَأُ الْجُمْلَةَ", hl=hl, e=e, set=set, stop=stop, dur=round(len(" ".join(ss).split()) * 0.75 + 4))


def lp(stem, rel):
    """the practice of a letter lesson: say the words and read the sentences into the microphone, then the book's
    exercises, games and quiz"""
    return ap(add=[RD(f"g1ar2-{stem}-rep", "أُرَدِّدُ مُنْتَبِهاً: أسمعُ الكلمةَ ثمّ أنطقُها", rep(rel)),
                   RD(f"g1ar2-{stem}-read", "أقرأُ الجملَ بصوتي", [("📖", x) for x in sents(rel)])])


def FF(rel, title, shots, practice=None):
    """register the film: stops get ids from the lesson's stem (g1ar2-u6-03-f1 …); inserts a reading time"""
    stem = "-".join(rel.split("-")[:2])
    n = 0
    for s in shots:
        if s.get("prop") and s["prop"].get("kind") != "card" and not s.get("dur"):
            s["dur"] = round(max(8, len(s["say"].split()) * 0.5 + 5))
        if s.get("stop"):
            n += 1
            s["stop"]["id"] = f"g1ar2-{stem}-f{n}"
    F(T + rel, title, shots, practice=practice)


# ================================================================== unit 6: مدرستي
# ------------------------------------------------------------------ u6-01 listening: «يا معلّمتي!»
# In class the teacher tells the story of teacher Salma's calligraphy contest. Sami sharpens his pencil while she
# talks; Layan shows him how we listen. The story is heard in Fusha over the school, then the winners in order, the
# prize, «أنا / نحن», calling with «يا», another title; the twins will write neatly for their own contest.
P = txt("u6-01-listen.json", "مُسَابَقَةُ الْخَطِّ الْعَرَبِيِّ")
FF("u6-01-listen.json", "يا معلّمتي!", [
    S("class", "teacher", "صباح الخير يا أبطال! رح أحكيلكم قصّة عن مسابقة حلوة بالمدرسة.", cam="wide", card=("✍️", "مسابقةُ الخطِّ العربيّ")),
    S("class", "boy", "لحظة معلّمتي، بدّي أبري قلمي...", p="boy:think"),
    S("class", "girl", "سامي! لمّا حدا بيحكي، منطّلع عليه، ومنهزّ راسنا.", p="girl:point",
      stop=Q("وأنا أستمع:", ["أنظرُ إلى المتحدّثِ وأهزُّ رأسي", "أبري قلمي"], 0)),
    NAR(P[0], "school", [o("🏫", 1150, 380, 110, "pop", a=0.02), o("👩‍🏫", 700, 560, 110, "walk", a=0.1, to=(820, 560), n="المعلّمةُ سلمى"), o("😊", 820, 400, 60, "pop", a=0.6, n="مبتسمة")],
        cap="مسابقةُ الخطِّ العربيّ"),
    NAR(P[1] + " " + P[2], "school", [o("👩‍🏫", 560, 560, 100, "pop", n="المعلّمةُ سلمى"), o("📢", 560, 400, 60, "bounce", a=0.1), o("✍️", 820, 420, 70, "pop", a=0.25, n="مسابقةُ الخطّ"),
                                      o("🟩", 1100, 430, 120, "pop", a=0.55, n="أنا أحبُّ مدرستي")],
        stop=Q("أعلنتِ المعلّمةُ عن مسابقةِ:", ["الخطِّ العربيّ", "الرسم"], 0)),
    NAR(P[3], "school", [o("📓", 560, 520, 70, "pop", a=0.1, n="١"), o("📓", 800, 520, 70, "pop", a=0.35, n="٢"), o("📓", 1040, 520, 70, "pop", a=0.6, n="٣"), o("✏️", 800, 380, 60, "float", a=0.2)],
        stop=Q("كتبَ الأطفالُ العبارةَ:", ["ثلاثَ مرّات", "مرّتين"], 0)),
    NAR(P[4] + " " + P[5], "school", [o("🥇", 560, 480, 80, "pop", a=0.05, n="بيان"), o("🥈", 800, 500, 75, "pop", a=0.2, n="غيث"), o("🥉", 1040, 520, 70, "pop", a=0.35, n="جنى"),
                                      o("🎨", 800, 330, 80, "spin", a=0.65, n="عُلَبُ ألوان")]),
    NAR(P[6], "school", [o("🧒", 600, 580, 80, "bounce", a=0.05), o("👧", 760, 585, 80, "bounce", a=0.1), o("👦", 920, 580, 80, "bounce", a=0.15), o("❤️", 760, 400, 80, "glow", a=0.4, n="نحنُ نحبُّكِ!")]),
    PATH("teacher", "مين فاز؟ بيان الأولى، وغيث الثاني، وجنى الثالثة. ثلاث فائزين، وجائزتهم علب ألوان.",
         [("🥇", "بَيَانُ", "المركزُ الأوّل"), ("🥈", "غَيْثٌ", "المركزُ الثاني"), ("🥉", "جَنَى", "المركزُ الثالث"), ("🎨", "عُلَبُ أَلْوَانٍ", "الجائزة")], title="الفائزون",
         stop=Q("مَن فازَ بالمركزِ الأوّل؟", ["بيان", "جنى", "غيث"], 0)),
    PARSE("teacher", "المعلّمة كتبت: أنا أحبّ مدرستي. «أنا» عن واحد. والأطفال قالوا: نحن نحبّك. «نحن» عن أكثر من واحد.",
          [("أَنَا أُحِبُّ مَدْرَسَتِي", ["واحد", "", ""], [0], "", "🙋"), ("نَحْنُ نُحِبُّ مُعَلِّمَتَنَا", ["أكثرُ من واحد", "", ""], [0], "", "👫")], title="أَنَا وَنَحْنُ",
          stop=Q("هتفَ الأطفالُ: ___ نُحِبُّ مُعَلِّمَتَنَا", ["نَحْنُ", "أَنَا"], 0)),
    PARSE("teacher", "ولمّا بدنا ننادي حدا، منقول «يا»: يا أطفال، يا معلّمتي.",
          [("يَا أَطْفَالُ", ["أداة نداء", "منادى"], [0], "", "📢"), ("يَا مُعَلِّمَتِي", ["أداة نداء", "منادى"], [0], "", "👩‍🏫")], title="أُسْلُوبُ النِّدَاءِ",
          stop=Q("___ مُعَلِّمَتِي، نُحِبُّكِ", ["يَا", "فِي", "مِنْ"], 0)),
    S("class", "boy", "يا معلّمتي! عندي عنوان تاني للقصّة: مسابقة الخطّ الجميل!", p="boy:cheer"),
    S("class", "teacher", "حلو! وإحنا كمان رح نعمل مسابقة. كيف بتفوزوا فيها؟", p="teacher:point",
      stop=Q("لأفوزَ في المسابقة:", ["أكتبُ بخطٍّ واضحٍ وجميل", "أكتبُ بسرعةٍ كبيرة"], 0)),
    S("class", "girl", "رح أكتب بخطّ واضح وجميل: أنا أحبّ مدرستي!", p="girl:hold", card=("📓", "أَنَا أُحِبُّ مَدْرَسَتِي")),
    S("class", "boy", "يا معلّمتي، نحن نحبّك!", p="boy:cheer girl:cheer teacher:wave", card=("❤️", "يَا مُعَلِّمَتِي، نَحْنُ نُحِبُّكِ!")),
], practice=ap())


# ------------------------------------------------------------------ u6-02 speaking: «سامي التاني»
# The teacher brings four pictures of a boy called Sami on his first day at a new school; our Sami laughs and talks
# over Layan. Waiting our turn, the four pictures told in Fusha, their order and title, colouring the voice (happy,
# worried, surprised); Sami raises his hand and tells about his own first day.
R = [txt("u6-02-speak.json", t)[0] for t in ("الصُّورَةُ الْأُولَى", "الصُّورَةُ الثَّانِيَةُ", "الصُّورَةُ الثَّالِثَةُ", "الصُّورَةُ الرَّابِعَةُ")]
FF("u6-02-speak.json", "سامي التاني", [
    S("class", "teacher", "معي أربع صور لولد اسمه سامي، بأوّل يوم بمدرسته الجديدة.", cam="wide", card=("🏫", "يومي الأوّلُ في المدرسة")),
    S("class", "girl", "بتوقّع كان خايف شوي، لأنّه ما بيعرف حدا...", p="girl:think"),
    S("class", "boy", "هههه! سامي متلي! أنا بعرف! كان...", p="boy:cheer"),
    S("class", "teacher", "لحظة يا سامي. ليان بتحكي. منستنّى دورنا، ومنرفع إيدنا.", p="teacher:point",
      stop=Q("عندما يتحدّثُ زميلي:", ["أنتظرُ دوري وأرفعُ يدي", "أقاطعُه"], 0)),
    NAR(R[0], "school", [o("🏫", 1150, 400, 120, "pop", a=0.02, n="المدرسةُ الجديدة"), o("👦", 640, 580, 80, "pop", a=0.1, n="سامي"), o("👨‍👩", 480, 585, 90, "pop", a=0.15, n="والداه"),
                         o("😟", 640, 440, 55, "shake", a=0.6, n="قلقاً قليلاً")], who="teacher", fu=True, set="class", cap="الصورةُ ١",
        stop=Q("كيف كانَ سامي أمامَ المدرسةِ الجديدة؟", ["قلقاً", "نعسان"], 0)),
    NAR(R[1], "school", [o("👩‍🏫", 600, 560, 110, "pop", n="المعلّمة"), o("👋", 600, 400, 55, "shake", a=0.2), o("👦", 820, 590, 75, "pop", a=0.25, n="سامي"),
                         o("🧒", 1000, 590, 70, "pop", a=0.5), o("👧", 1120, 595, 70, "pop", a=0.55, n="زملاؤه")], who="teacher", fu=True, set="class", cap="الصورةُ ٢"),
    NAR(R[2], "school", [o("⚽", 700, 600, 60, "bounce", a=0.1), o("👦", 560, 580, 80, "walk", a=0.05, to=(760, 580), n="سامي"), o("🧒", 1000, 585, 75, "walk", a=0.1, to=(880, 585)),
                         o("👧", 1150, 585, 75, "walk", a=0.15, to=(1020, 585), n="أصدقاؤه الجدد")], who="teacher", fu=True, set="class", cap="الصورةُ ٣",
        stop=Q("أين لعبَ سامي في الاستراحة؟", ["في الساحة", "في المسبح"], 0)),
    NAR(R[3], "corner", [o("👦", 700, 580, 90, "walk", a=0.02, to=(820, 580), n="سامي"), o("😀", 820, 430, 60, "pop", a=0.25, n="فرحاً"), o("👩", 1080, 560, 110, "pop", a=0.4, n="أمُّه"),
                         o("💬", 960, 400, 60, "pop", a=0.6)], who="teacher", fu=True, set="class", cap="الصورةُ ٤"),
    PATH("girl", "بالترتيب: سامي قدّام المدرسة، المعلّمة بترحّب فيه، بيلعب بالساحة، وبيرجع عالبيت فرحان. والعنوان: يومي الأوّل في المدرسة.",
         [("🏫", "أمامَ المدرسةِ الجديدة"), ("👩‍🏫", "ترحيبُ المعلّمة"), ("⚽", "اللعبُ في الساحة"), ("🏠", "العودةُ إلى البيت")], title="يَوْمِي الْأَوَّلُ فِي الْمَدْرَسَةِ"),
    CARDS("teacher", "ولمّا نحكي، منلوّن صوتنا: الفرحان صوته عالي ومرح، والخايف صوته واطي، والمتفاجئ صوته بيعلى فجأة.",
          [("😀", "فرحان", "صوتٌ عالٍ مرح"), ("😟", "خائف", "صوتٌ منخفضٌ هادئ"), ("😮", "متفاجئ", "صوتٌ يرتفعُ فجأة")], title="أُلَوِّنُ صَوْتِي",
          stop=Q("أقرأُ «عادَ سامي فرحاً!» بصوتٍ:", ["مرح", "حزين"], 0)),
    S("class", "girl", "وَكَانَ سَامِي قَلِقًا قَلِيلًا.", fu=True, p="girl:think",
      stop=Q("قرأتْ ليانُ «كانَ سامي قلقاً» بصوتٍ:", ["هادئٍ منخفض", "عالٍ مرح"], 0)),
    S("class", "boy", "بسمحيلي يا معلّمتي؟ أنا بأوّل يوم كنت قلقان شوي. بس المعلّمة رحّبت فيّ، ولعبت مع صحاب جداد، ورجعت فرحان!", p="boy:point"),
    S("class", "teacher", "برافو سامي! استنّيت دورك ولوّنت صوتك. وإنتو، احكوا عن أوّل يوم إلكم!", p="teacher:cheer boy:cheer girl:cheer"),
], practice=ap(add=[RD("g1ar2-u6-02-say", "أحكي قصّةَ سامي بصوتي", [("🏫", R[0]), ("👩‍🏫", R[1]), ("⚽", R[2]), ("🏠", R[3])])]))


# ------------------------------------------------------------------ u6-03 the letter kha: «خيمةٌ في الصحراء»
# The family camps in the desert: a tent, a sheep, bread on the fire. Sami calls the sheep «حروف»; Layan shows him the
# dot of the kha. Its two shapes, the words, the vowels, the sukun, the long syllables, kha or haa, syllables, and the
# lesson's sentences; Sami builds a hut of wood like Khaled.
FF("u6-03-kha.json", "خيمةٌ في الصحراء", [
    S("road", "dad", "وصلنا الصحرا! الليلة رح ننام بخيمة.", cam="wide", card=("⛺", "خَيْمَةٌ")),
    NAR("شوفوا: خيمة، وخروف، ونخيل، وخبز عالنار! كلّهم فيهم نفس الصوت: خ!", "desert",
        [o("⛺", 560, 520, 120, "pop", a=0.05, n="خيمة"), o("🐑", 820, 600, 80, "walk", a=0.15, to=(920, 600), n="خروف"), o("🌴", 1200, 470, 110, "sway", a=0.3, n="نخيل"),
         o("🍞", 700, 640, 60, "glow", a=0.5, n="خبز"), o("🔥", 760, 660, 60, "glow", a=0.5)], who="girl", set="park"),
    S("park", "boy", "شوفوا الحروف! حروف أبيض!", p="boy:point"),
    S("park", "girl", "مش حروف يا سامي: خَروف! الخاء إلها نقطة فوق، وصوتها من الحلق: خ.", p="girl:point",
      stop=Q("🐑 اسمُه:", ["خَرُوفٌ", "حَرُوفٌ"], 0)),
    fu(NASKH("dad", "هَذَا حَرْفُ الْخَاءِ. لَهُ شَكْلَانِ: خ، خـ. خَيْمَةٌ، نَخْلَةٌ، كُوخٌ، بِطِّيخٌ.", ["خَيْمَةٌ", "نَخْلَةٌ", "كُوخٌ", "بِطِّيخٌ"], title="حَرْفُ الْخَاءِ: شَكْلَانِ",
             letter="خ خـ", set="park", dur=13)),
    WORDS("dad", "u6-03-kha.json", "park", stop=Q("أيُّ شيءٍ فيه صوتُ الخاء؟", ["🍉 بِطِّيخٌ", "🍎 تُفَّاحٌ"], 0)),
    HAR("dad", "u6-03-kha.json", "الْخَاءِ", ["خَشَبٌ", "خُبْزٌ", "خِزَانَةٌ"], "park", stop=Q("خُبْزٌ: حركةُ الخاء", ["الضمّة", "الفتحة", "الكسرة"], 0)),
    SUK("dad", "u6-03-kha.json", "الْخَاءِ", "park"),
    LONG("dad", "u6-03-kha.json", ["خَالِدٌ", "صُخُورٌ", "بَخِيلٌ"], "park", stop=Q("أيُّ مقطعٍ طويل؟", ["خَا", "خَ"], 0)),
    SORT("girl", "خاء ولّا حاء؟ الخاء بنقطة فوق، والحاء بلا نقطة.", [("☝️", "خ"), ("⭕", "ح")],
         [("🐑", "خَرُوفٌ", 0), ("🍞", "خُبْزٌ", 0), ("⛺", "خَيْمَةٌ", 0), ("🐴", "حِصَانٌ", 1), ("🥛", "حَلِيبٌ", 1)], title="خَاءٌ أَمْ حَاءٌ؟", set="park",
         stop=Q("🐴 ___صَانٌ", ["حِـ", "خِـ"], 0)),
    SYL("dad", "منقسّم الكلمة مقاطع: خَـ، لِيـ، لٌ: خليل. صا، رو، خٌ: صاروخ. ومنركّب: مَخْـ، بَـ، زٌ: مخبز!",
        [("خَـ لِيـ لٌ", "خَلِيلٌ", "👦"), ("صَا رُو خٌ", "صَارُوخٌ", "🚀"), ("مَخْـ بَـ زٌ", "مَخْبَزٌ", "🥖")], "park",
        stop=Q("خَـ + شَـ + بٌ =", ["خَشَبٌ", "شَبَحٌ", "خُشُبٌ"], 0)),
    SENT("u6-03-kha.json", ["خَالِدٌ", "كُوخًا", "الْخَشَبِ", "خَدِيجَةُ", "خَرَزًا", "خَبَزَ", "خَلْدُونُ"], "park"),
    S("park", "boy", "وأنا رح أبني كوخ من الخشب متل خالد!", p="boy:cheer", card=("🛖", "صَنَعَ خَالِدٌ كُوخًا مِنَ الْخَشَبِ")),
    S("park", "dad", "وبعدين منوكل خبز سخن. خيمة، خروف، خبز: خ، خ، خ!", p="dad:cheer girl:cheer boy:cheer"),
], practice=lp("u6-03", "u6-03-kha.json"))


# ------------------------------------------------------------------ u6-04 the letter dhal: «حقلُ الذرة»
# The family helps in a corn field: corn, seeds, a root. Sami says «زُرة»; Dad shows the tongue tip that comes out
# for the dhal. Its one shape that does not join the next letter, the words, vowels, sukun, long syllables, dhal or
# daal or zay, syllables and the lesson's sentences; the twins sow seeds like Shatha.
FF("u6-04-dhal.json", "حقلُ الذرة", [
    S("park", "dad", "يلّا يا ولاد، اليوم رح نساعد بحقل الذرة!", cam="wide", card=("🌽", "ذُرَةٌ")),
    NAR("بالحقل: ذرة صفرا، وبذور صغار، وجذر تحت التراب، وقنفذ مخبّى!", "field",
        [o("🌽", 560, 500, 100, "sway", a=0.05, n="ذرة"), o("🌰", 800, 640, 50, "fall", a=0.25, n="بذور"), o("🌱", 1000, 620, 70, "grow", a=0.4, n="جذر"),
         o("🦔", 1220, 640, 70, "walk", a=0.6, to=(1120, 640), n="قنفذ")], who="girl", set="park"),
    S("park", "boy", "بحبّ الزُّرة! زُرة، زُرة!", p="boy:cheer"),
    S("park", "dad", "ذُرة يا سامي! طلّع راس لسانك شوي لبرّا: ذَ. هاد حرف الذال.", p="dad:point",
      stop=Q("عندما ننطقُ الذال:", ["نُخرِجُ طرفَ اللسانِ قليلاً", "نُغلِقُ الشفتين"], 0)),
    fu(NASKH("dad", "هَذَا حَرْفُ الذَّالِ. لَهُ شَكْلٌ وَاحِدٌ: ذ، وَلَا يَتَّصِلُ بِالْحَرْفِ الَّذِي بَعْدَهُ. ذَهَبٌ، جَذْرٌ، قُنْفُذٌ، ذَا.", ["ذَهَبٌ", "جَذْرٌ", "قُنْفُذٌ", "ذَا"],
             title="حَرْفُ الذَّالِ: شَكْلٌ وَاحِدٌ", letter="ذ", set="park", dur=14)),
    S("park", "girl", "يعني بـ«ذهب» الذال ما بتمسك بالهاء: ذ، هـ، ب.", p="girl:point",
      stop=Q("حرفُ الذال:", ["لا يتّصلُ بالحرفِ الذي بعده", "يتّصلُ بالحرفِ الذي بعده"], 0)),
    WORDS("dad", "u6-04-dhal.json", "park"),
    HAR("dad", "u6-04-dhal.json", "الذَّالِ", ["ذَهَبٌ", "ذُبَابٌ", "ذِئْبٌ"], "park", stop=Q("ذِئْبٌ: حركةُ الذال", ["الكسرة", "الفتحة", "الضمّة"], 0)),
    SUK("dad", "u6-04-dhal.json", "الذَّالِ", "park"),
    LONG("dad", "u6-04-dhal.json", ["ذَابِلٌ", "بُذُورٌ", "مُذِيعٌ"], "park"),
    SORT("girl", "ذال ولّا دال ولّا زاي؟ الذال نقطة فوق وراس اللسان لبرّا، والدال بلا نقطة، والزاي نقطتها فوق بس شكلها متل الراء.", [("👅", "ذ"), ("⭕", "د"), ("🔹", "ز")],
         [("🌽", "ذُرَةٌ", 0), ("👂", "أُذُنٌ", 0), ("🪙", "ذَهَبٌ", 0), ("🐓", "دِيكٌ", 1), ("🥕", "جَزَرٌ", 2)], title="ذ أَمْ د أَمْ ز؟", set="park",
         stop=Q("🐓 ___يكٌ", ["دِ", "ذِ"], 0)),
    SYL("dad", "منقسّم: جَذْ، رٌ: جذر. ذا، بِـ، لٌ: ذابل. قُنْ، فُـ، ذٌ: قنفذ. ومنركّب: لَـ، ذِيـ، ذٌ: لذيذ!",
        [("جَذْ رٌ", "جَذْرٌ", "🌱"), ("ذَا بِـ لٌ", "ذَابِلٌ", "🥀"), ("قُنْ فُـ ذٌ", "قُنْفُذٌ", "🦔"), ("لَـ ذِيـ ذٌ", "لَذِيذٌ", "😋")], "park",
        stop=Q("ذِ + رَا + عٌ =", ["ذِرَاعٌ", "زِرَاعٌ", "ذُرَةٌ"], 0)),
    SENT("u6-04-dhal.json", ["شَذَى", "بُذُورَ", "مُعَاذٌ", "لَذِيذًا", "جَذَبَ", "الْمُذِيعُ"], "park", stop=Q("ماذا زرعتْ شذى؟", ["بذورَ القمح", "الذرة"], 0)),
    S("park", "girl", "يلّا نزرع بذور متل شذى!", p="girl:cheer", card=("🌰", "زَرَعَتْ شَذَى بُذُورَ الْقَمْحِ")),
    S("park", "boy", "وبعدين منشرب عصير لذيذ! ذُرة، بذور، لذيذ: ذَ، ذَ!", p="boy:cheer girl:cheer dad:wave"),
], practice=lp("u6-04", "u6-04-dhal.json"))


# ------------------------------------------------------------------ u6-05 the letter ghain: «غزالُ الغابة»
# A walk in the forest: a gazelle, a cloud, a branch, a crow. Sami calls the gazelle «عزال»; Layan shows him the dot.
# The four shapes, the words, vowels, sukun, long syllables, ghain or ain, syllables and the lesson's sentences.
FF("u6-05-ghain.json", "غزالُ الغابة", [
    S("park", "dad", "اليوم رحلة عالغابة! شوفوا الشجر العالي.", cam="wide", card=("🌲", "غَابَةٌ")),
    NAR("بالغابة: غزال بيركض، وغيمة بالسما، وغراب على الغصن!", "forest",
        [o("🦌", 1200, 600, 100, "walk", a=0.05, to=(820, 600), n="غزال"), o("☁️", 600, 250, 90, "float", a=0.25, n="غيمة"), o("🌿", 1050, 380, 80, "sway", a=0.45, n="غصن"),
         o("🐦‍⬛", 1050, 320, 60, "pop", a=0.6, n="غراب")], who="boy", set="park"),
    S("park", "boy", "شوفوا العزال! عزال!", p="boy:point"),
    S("park", "girl", "غَزال يا سامي! الغين إلها نقطة فوق، وصوتها من الحلق: غ. أمّا العين بلا نقطة.", p="girl:point",
      stop=Q("🦌 ___زَالٌ", ["غَـ", "عَـ"], 0)),
    fu(NASKH("dad", "هَذَا حَرْفُ الْغَيْنِ. لَهُ أَرْبَعَةُ أَشْكَالٍ: غَيْمَةٌ، بَبَّغَاءُ، صَمْغٌ، دِمَاغٌ.", ["غَيْمَةٌ", "بَبَّغَاءُ", "صَمْغٌ", "دِمَاغٌ"],
             title="حَرْفُ الْغَيْنِ: أَرْبَعَةُ أَشْكَالٍ", letter="غ غـ ـغـ ـغ", set="park", dur=14)),
    S("park", "girl", "بأوّل الكلمة: غـ، وبالنصّ: ـغـ، وبالآخر متّصلة: ـغ، ولحالها: غ.", p="girl:point",
      stop=Q("كم شكلاً لحرفِ الغين؟", ["أربعةُ أشكال", "شكلان"], 0)),
    WORDS("dad", "u6-05-ghain.json", "park"),
    HAR("dad", "u6-05-ghain.json", "الْغَيْنِ", ["غَزَالٌ", "غُصْنٌ", "غِطَاءٌ"], "park", stop=Q("غُصْنٌ: حركةُ الغين", ["الضمّة", "الفتحة", "الكسرة"], 0)),
    SUK("dad", "u6-05-ghain.json", "الْغَيْنِ", "park"),
    LONG("dad", "u6-05-ghain.json", ["غَالِبٌ", "مَشْغُولٌ", "صَغِيرٌ"], "park"),
    SORT("girl", "غين ولّا عين؟ الغين بنقطة، والعين بلا نقطة.", [("☝️", "غ"), ("⭕", "ع")],
         [("🦌", "غَزَالٌ", 0), ("☁️", "غَيْمَةٌ", 0), ("🌿", "غُصْنٌ", 0), ("🍇", "عِنَبٌ", 1), ("👁️", "عَيْنٌ", 1)], title="غَيْنٌ أَمْ عَيْنٌ؟", set="park",
         stop=Q("🍇 ___نَبٌ", ["عِـ", "غِـ"], 0)),
    SYL("dad", "منقسّم: مَغْـ، رِ، بٌ: مغرب. غُـ، صو، نٌ: غصون. غا، لي: غالي. ومنركّب: صَـ، غِيـ، رٌ: صغير!",
        [("مَغْـ رِ بٌ", "مَغْرِبٌ", "🌇"), ("غُـ صُو نٌ", "غُصُونٌ", "🌿"), ("غَا لِي", "غَالِي", "💎"), ("صَـ غِيـ رٌ", "صَغِيرٌ", "🐣")], "park",
        stop=Q("فَـ + رَا + غٌ =", ["فَرَاغٌ", "فَارِغٌ", "غُرَابٌ"], 0)),
    SENT("u6-05-ghain.json", ["غِنَى", "غُرَابًا", "غُصْنِ", "الْغَابَةِ"], "park", stop=Q("ماذا شاهدتْ غِنى على الغصن؟", ["غراباً", "غزالاً"], 0)),
    S("park", "boy", "شوفوا! الغراب طار نحو الغابة، متل قصّة غِنى!", p="boy:point", card=("🐦‍⬛", "طَارَ بَعِيدًا نَحْوَ الْغَابَةِ")),
    S("park", "dad", "غابة، غزال، غيمة، غصن: غ، غ! يومنا كان حلو.", p="dad:cheer girl:cheer boy:cheer"),
], practice=lp("u6-05", "u6-05-ghain.json"))


# ------------------------------------------------------------------ u6-06 nasheed: «في الطريقِ إلى المدرسة»
# On the way to school Layan misses her friends and sings «مدرستي»; the narrator reads it on a poem page. What we do
# at school, the singing bird at the gate, the teacher who thanks me when I read, the lines in order; at the gate the
# bird is really there, and the twins say what they love most at school.
FF("u6-06-nasheed.json", "في الطريقِ إلى المدرسة", [
    S("street", "dad", "يلّا يا ولاد، عالمدرسة!", cam="wide", card=("🏫", "مَدْرَسَتِي")),
    S("street", "girl", "أنا مشتاقة لصحباتي! بدّي أنشد نشيد مدرستي.", p="girl:cheer"),
    NSH("u6-06-nasheed.json", "أُنْشِدُ: مَدْرَسَتِي", e="🏫", set="street",
        stop=Q("ماذا نفعلُ في المدرسة؟", ["ندرسُ ونرسمُ ونغنّي", "ننامُ ونأكل"], 0)),
    NAR("بالمدرسة بلاقي صحابي. مندرس، ومنرسم، ومنغنّي، وحوالي أحلى ألعابي!", "school",
        [o("🧑‍🤝‍🧑", 560, 580, 100, "bounce", a=0.05, n="أصحابي"), o("📚", 800, 450, 70, "pop", a=0.3, n="ندرسُ"), o("🎨", 980, 450, 70, "pop", a=0.45, n="نرسمُ"),
         o("🎵", 1160, 450, 70, "float", a=0.6, n="نغنّي"), o("⚽", 1100, 620, 60, "bounce", a=0.75, n="ألعابي")], who="girl", set="street",
        stop=Q("مَن يلقى الطفلُ في مدرستِه؟", ["أصحابَه", "جدَّه"], 0)),
    NAR("وبالصبح بطير عليها! والعصفور الشادي، يعني اللي بيغرّد، مستنّينا عند الباب.", "school",
        [o("🌅", 400, 250, 80, "glow", a=0.02, n="في الصبح"), o("👦", 500, 600, 80, "walk", a=0.1, to=(900, 600)), o("🚪", 1150, 520, 120, "pop", a=0.3, n="الباب"),
         o("🐦", 1150, 400, 60, "bounce", a=0.5, n="العصفورُ الشادي"), o("🎶", 1250, 330, 50, "float", a=0.6)], who="boy", set="street",
        stop=Q("مَن ينتظرُ عندَ الباب؟", ["العصفورُ الشادي", "القطّة"], 0)),
    S("street", "dad", "ومين بتشكرك يا ليان؟", p="dad:point"),
    S("street", "girl", "مُعلّمتي بتشكرني لمّا أقرأ بكتابي!", p="girl:hold", card=("📖", "وَمُعَلِّمَتِي تَشْكُرُنِي لَمَّا أَقْرَأُ بِكِتَابِي"),
      stop=Q("متى تشكرُ المعلّمةُ الطفل؟", ["لمّا يقرأُ بكتابِه", "لمّا يلعب"], 0)),
    PATH("girl", "بالترتيب: مدرستي يا مدرستي، فيها ألقى أصحابي، ندرس نرسم ونغنّي، حولي أجمل ألعابي.",
         [("🏫", "مَدْرَسَتِي يَا مَدْرَسَتِي"), ("🧑‍🤝‍🧑", "فِيهَا أَلْقَى أَصْحَابِي"), ("🎨", "نَدْرُسُ نَرْسُمُ وَنُغَنِّي"), ("⚽", "حَوْلِي أَجْمَلُ أَلْعَابِي")], title="أسطرُ النشيد", set="street"),
    S("street", "boy", "فِي الصُّبْحِ أَطِيرُ إِلَيْهَا، مُشْتَاقًا لِلْأَحْبَابِ!", fu=True, p="boy:cheer",
      stop=Q("فِي الصُّبْحِ ___ إِلَيْهَا", ["أَطِيرُ", "أَنَامُ"], 0)),
    S("street", "dad", "وصلنا! والعصفور فعلاً عند الباب. شو أكثر إشي بتحبّوه بمدرستكم؟", p="dad:point"),
    S("street", "girl", "أنا بحبّ القراءة، وسامي بحبّ الرسم والألعاب. مدرستي يا مدرستي!", p="girl:cheer boy:cheer dad:wave"),
], practice=ap(add=[RD("g1ar2-u6-06-sing", "أُنشِدُ النشيدَ بصوتي", [("🏫", r.replace(" | ", "، ")) for r in poem("u6-06-nasheed.json")[0]])]))


# ------------------------------------------------------------------ u6-07 the letter tha: «سوقُ الثياب»
# At the shop Mum's list says a dress and garlic; the seller counts «اثنان». Sami says «توم»; the seller shows the
# tongue tip and the three dots. The two shapes, words, vowels, sukun, long syllables, tha or taa, syllables and the
# lesson's sentences about Thabit's garden.
FF("u6-07-tha.json", "سوقُ الثياب", [
    S("shop", "seller", "أهلين يا حلوين! شو بدكم اليوم؟", cam="wide", card=("🛍️", "سوقُ الثياب")),
    S("shop", "girl", "ماما كاتبة: ثوب إلي، وثوم للطبخ.", p="girl:hold", card=[("👗", "ثَوْبٌ"), ("🧄", "ثُومٌ")]),
    S("shop", "boy", "وأنا بدّي توم كمان!", p="boy:point"),
    S("shop", "seller", "ثُوم يا شاطر، مش توم! طلّع راس لسانك شوي: ثَ. الثاء إلها ثلاث نقاط.", p="seller:point",
      stop=Q("الثاءُ فوقَها:", ["ثلاثُ نقاط", "نقطتان"], 0)),
    fu(NASKH("seller", "هَذَا حَرْفُ الثَّاءِ. لَهُ شَكْلَانِ: ث، ثـ. ثَوْبٌ، ثَلْجٌ، مُثَلَّثٌ، أَثَاثٌ.", ["ثَوْبٌ", "ثَلْجٌ", "مُثَلَّثٌ", "أَثَاثٌ"], title="حَرْفُ الثَّاءِ: شَكْلَانِ",
             letter="ث ثـ", set="shop", dur=13)),
    WORDS("seller", "u6-07-tha.json", "shop", stop=Q("أيُّ شيءٍ فيه صوتُ الثاء؟", ["🦊 ثَعْلَبٌ", "🐰 أَرْنَبٌ"], 0)),
    HAR("seller", "u6-07-tha.json", "الثَّاءِ", ["ثَعْلَبٌ", "ثُومٌ", "ثِيَابٌ"], "shop", stop=Q("ثِيَابٌ: حركةُ الثاء", ["الكسرة", "الفتحة", "الضمّة"], 0)),
    SUK("seller", "u6-07-tha.json", "الثَّاءِ", "shop"),
    LONG("seller", "u6-07-tha.json", ["ثَابِتٌ", "مَنْثُورٌ", "كَثِيرٌ"], "shop"),
    SORT("girl", "ثاء ولّا تاء؟ الثاء ثلاث نقاط وراس اللسان لبرّا، والتاء نقطتين.", [("3️⃣", "ث"), ("2️⃣", "ت")],
         [("🦊", "ثَعْلَبٌ", 0), ("🧄", "ثُومٌ", 0), ("👗", "ثَوْبٌ", 0), ("🍎", "تُفَّاحٌ", 1)], title="ثَاءٌ أَمْ تَاءٌ؟", set="shop",
         stop=Q("🍎 ___فَّاحٌ", ["تُـ", "ثُـ"], 0)),
    SYL("seller", "منقسّم: ثَلْـ، جٌ: ثلج. ثا، لِـ، ثٌ: ثالث. جَـ، را، ثِيـ، مُ: جراثيم. ومنركّب: ثِـ، ما، رٌ: ثمار!",
        [("ثَلْـ جٌ", "ثَلْجٌ", "❄️"), ("ثَا لِـ ثٌ", "ثَالِثٌ", "3️⃣"), ("جَـ رَا ثِيـ مُ", "جَرَاثِيمُ", "🦠"), ("ثِـ مَا رٌ", "ثِمَارٌ", "🍒")], "shop",
        stop=Q("ثَا + بِـ + تٌ =", ["ثَابِتٌ", "ثَالِثٌ", "بَاحِثٌ"], 0)),
    SENT("u6-07-tha.json", ["حَرَثَ", "ثَابِتٌ", "بِمِحْرَاثٍ", "وَثُومًا", "ثَلَاثَ", "ثِمَارِ"], "shop", stop=Q("بماذا حرثَ ثابتٌ البستان؟", ["بمحراثٍ جديد", "بيديه"], 0)),
    S("shop", "seller", "تفضّلوا: ثوب، ورأسين ثوم. اثنين!", p="seller:hold", card=[("👗", "ثَوْبٌ"), ("🧄", "اثْنَانِ")]),
    S("shop", "boy", "شكراً عمّو! ثوب، ثوم، اثنين: ثَ، ثَ!", p="boy:cheer girl:cheer seller:wave"),
], practice=lp("u6-07", "u6-07-tha.json"))


# ------------------------------------------------------------------ u6-08 the letter haa: «منبّهُ هاشم»
# At night Sami sets his alarm clock and Layan watches the crescent from the window. Sami writes «حلال»; Mum shows the
# round haa. The four shapes, words, vowels, sukun, long syllables, haa or haa, syllables, and Hashem's morning.
FF("u6-08-ha.json", "منبّهُ هاشم", [
    S("home", "mom", "يلّا يا ولاد، صار وقت النوم. بكرة مدرسة!", cam="wide", card=("⏰", "مُنَبِّهٌ")),
    NAR("شوفوا من الشبّاك: هلال بالسما! وبالقصص: فهد، وهدهد، ونهر.", "room",
        [o("🌙", 1150, 250, 90, "glow", a=0.05, n="هلال"), o("🐆", 560, 600, 80, "walk", a=0.3, to=(700, 600), n="فهد"), o("🐦", 900, 420, 60, "fly", a=0.45, to=(1000, 380), n="هدهد"),
         o("🌊", 1150, 640, 70, "float", a=0.6, n="نهر")], who="girl", set="home"),
    S("home", "boy", "كتبت «حلال» على ورقة!", p="boy:hold", card=("🌙", "حِلَالٌ")),
    S("home", "mom", "هِلال بالهاء يا سامي! الهاء صوتها خفيف من آخر الحلق: هـ. والحاء أقوى.", p="mom:point",
      stop=Q("🌙 اسمُه:", ["هِلَالٌ", "حِلَالٌ"], 0)),
    fu(NASKH("mom", "هَذَا حَرْفُ الْهَاءِ. لَهُ أَرْبَعَةُ أَشْكَالٍ: هَرَمٌ، سَهْمٌ، مُنَبِّهٌ، مِيَاهٌ.", ["هَرَمٌ", "سَهْمٌ", "مُنَبِّهٌ", "مِيَاهٌ"],
             title="حَرْفُ الْهَاءِ: أَرْبَعَةُ أَشْكَالٍ", letter="هـ ـهـ ـه ه", set="home", dur=14)),
    S("home", "girl", "بأوّل الكلمة: هـ، وبالنصّ: ـهـ، وبالآخر: ـه، ولحالها: ه متل «مياه».", p="girl:point",
      stop=Q("في «مِيَاهٌ» جاءتِ الهاءُ:", ["منفصلةً في آخرِ الكلمة", "في أوّلِ الكلمة"], 0)),
    WORDS("mom", "u6-08-ha.json", "home"),
    HAR("mom", "u6-08-ha.json", "الْهَاءِ", ["هَرَمٌ", "هُدْهُدٌ", "هِلَالٌ"], "home", stop=Q("هُدْهُدٌ: حركةُ الهاء", ["الضمّة", "الفتحة", "الكسرة"], 0)),
    SUK("mom", "u6-08-ha.json", "الْهَاءِ", "home"),
    LONG("mom", "u6-08-ha.json", ["هَاجَرُ", "فُهُودٌ", "زَاهِي"], "home"),
    SORT("boy", "هاء ولّا حاء؟", [("🌙", "ه"), ("🐴", "ح")],
         [("🎁", "هَدِيَّةٌ", 0), ("🌙", "هِلَالٌ", 0), ("📱", "هَاتِفٌ", 0), ("🐴", "حِصَانٌ", 1), ("💻", "حَاسُوبٌ", 1)], title="هَاءٌ أَمْ حَاءٌ؟", set="home",
         stop=Q("🎁 ___ـدِيَّةٌ", ["هَـ", "حَـ"], 0)),
    SYL("mom", "منقسّم: نَـ، هَـ، ضَ: نهض. سُـ، هو، لٌ: سهول. نَـ، بِيـ، هٌ: نبيه. ومنركّب: كَهْـ، فٌ: كهف!",
        [("نَـ هَـ ضَ", "نَهَضَ", "🛏️"), ("سُـ هُو لٌ", "سُهُولٌ", "🌾"), ("نَـ بِيـ هٌ", "نَبِيهٌ", "🧠"), ("كَهْـ فٌ", "كَهْفٌ", "🕳️")], "home",
        stop=Q("هِـ + لَا + لٌ =", ["هِلَالٌ", "هَلَالٌ", "لَهِيبٌ"], 0)),
    SENT("u6-08-ha.json", ["نَهَضَ", "هَاشِمٌ", "فِرَاشِهِ", "وَالِدَتَهُ", "غُرْفَتِهِ", "ذَهَبَ", "وَالِدِهِ", "مَدْرَسَتِهِ"], "home",
         stop=Q("مَن ساعدَ هاشمٌ في ترتيبِ غرفتِه؟", ["والدتَه", "صديقَه"], 0)),
    S("home", "boy", "وأنا بكرة رح أنهض متل هاشم، وأرتّب غرفتي!", p="boy:cheer", card=("⏰", "نَهَضَ هَاشِمٌ مِنْ فِرَاشِهِ")),
    S("home", "mom", "تصبحوا على خير. هلال، منبّه، هدهد: هـ، هـ!", p="mom:wave girl:cheer boy:cheer"),
], practice=lp("u6-08", "u6-08-ha.json"))


# ------------------------------------------------------------------ u6-09 the letter dha: «ظِلالُ المزرعة»
# A hot noon at a farm: the twins sit in the shade, look at the barn through binoculars, and Dad tells them about
# Dana. Sami says «ضِلال»; Dad shows the tongue tip. The one shape that joins both sides, words, vowels, sukun, long
# syllables, dha or daad, syllables, and the sentences about Dhilal and Dhafira in Dana.
FF("u6-09-zha.json", "ظِلالُ المزرعة", [
    S("park", "dad", "الشمس حامية! تعالوا نقعد بظلّ الشجر بالمزرعة.", cam="wide", card=("🌳", "ظِلَالٌ")),
    NAR("بالمزرعة: ظلال الشجر، وحظيرة الخراف، وناظور بنشوف فيه بعيد!", "field",
        [o("☀️", 1250, 230, 90, "glow", a=0.02), o("🌳", 560, 500, 130, "sway", a=0.1, n="ظِلال"), o("🛖", 1000, 520, 110, "pop", a=0.35, n="حظيرة"),
         o("🔭", 760, 620, 70, "pop", a=0.6, n="ناظور")], who="girl", set="park"),
    S("park", "boy", "بحبّ الضِّلال!", p="boy:cheer"),
    S("park", "dad", "ظِلال يا سامي! طلّع راس لسانك شوي: ظَ. الظاء متل الطاء بس فوقها نقطة.", p="dad:point",
      stop=Q("عندما ننطقُ الظاء:", ["نُخرِجُ طرفَ اللسانِ قليلاً", "نُغلِقُ الفم"], 0)),
    fu(NASKH("dad", "هَذَا حَرْفُ الظَّاءِ. لَهُ شَكْلٌ وَاحِدٌ: ظ. يَتَّصِلُ بِمَا قَبْلَهُ وَمَا بَعْدَهُ، وَلَا يَتَغَيَّرُ شَكْلُهُ. ظَرْفٌ، عَظْمٌ، مِظَلَّةٌ، حَافِظٌ.",
             ["ظَرْفٌ", "عَظْمٌ", "مِظَلَّةٌ", "حَافِظٌ"], title="حَرْفُ الظَّاءِ: شَكْلٌ وَاحِدٌ", letter="ظ", set="park", dur=16)),
    WORDS("dad", "u6-09-zha.json", "park", stop=Q("أيُّ شيءٍ فيه صوتُ الظاء؟", ["🔭 نَاظُورٌ", "📷 كَامِيرَا"], 0)),
    HAR("dad", "u6-09-zha.json", "الظَّاءِ", ["ظَرْفٌ", "ظُفْرٌ", "ظِلَالٌ"], "park", stop=Q("ظُفْرٌ: حركةُ الظاء", ["الضمّة", "الفتحة", "الكسرة"], 0)),
    SUK("dad", "u6-09-zha.json", "الظَّاءِ", "park"),
    LONG("dad", "u6-09-zha.json", ["ظَافِرٌ", "مَحْظُوظٌ", "نَظِيفٌ"], "park"),
    SORT("girl", "ظاء ولّا ضاد؟ بالظاء منطلّع راس اللسان.", [("👅", "ظ"), ("🐸", "ض")],
         [("✉️", "ظَرْفٌ", 0), ("🌳", "ظِلَالٌ", 0), ("🦴", "عَظْمٌ", 0), ("🐸", "ضِفْدَعٌ", 1)], title="ظَاءٌ أَمْ ضَادٌ؟", set="park",
         stop=Q("🐸 ___فْدَعٌ", ["ضِـ", "ظِـ"], 0)),
    SYL("dad", "منقسّم: حا، فِـ، ظٌ: حافظ. ظَـ، ريـ، فٌ: ظريف. حَـ، ظِيـ، رَ، ةٌ: حظيرة. ومنركّب: نا، ظو، رٌ: ناظور!",
        [("حَا فِـ ظٌ", "حَافِظٌ", "📘"), ("ظَـ رِيـ فٌ", "ظَرِيفٌ", "😄"), ("حَـ ظِيـ رَ ةٌ", "حَظِيرَةٌ", "🛖"), ("نَا ظُو رٌ", "نَاظُورٌ", "🔭")], "park",
        stop=Q("نَـ + ظِيـ + فٌ =", ["نَظِيفٌ", "ظَرِيفٌ", "نَحِيفٌ"], 0)),
    SENT("u6-09-zha.json", ["ظِلَالُ", "وَظَافِرَةُ", "ظَافِرَةُ", "ظَبْيًا", "مَنْظَرَ"], "park", stop=Q("ماذا شاهدتْ ظافرةُ في ضانا؟", ["ظبياً جميلاً", "ضفدعاً"], 0)),
    S("park", "dad", "ضانا محميّة طبيعيّة ببلدنا الأردنّ. بنزورها مرّة ومنشوف الظبي!", p="dad:point", card=("🦌", "ضَانَا: مَحْمِيَّةٌ فِي الْأُرْدُنِّ")),
    S("park", "girl", "وأنا رح أرسم منظر الغروب متل ظلال! ظِلال، ناظور، ظبي: ظَ، ظَ!", p="girl:cheer boy:cheer dad:wave"),
], practice=lp("u6-09", "u6-09-zha.json"))


# ------------------------------------------------------------------ u6-10 the hamza: «إبريقُ الماء»
# In the living room Mum pours water from the jug, Sami holds his toy rabbit, Layan points to her ear. Where the hamza
# sits (on the alif, under it with a kasra, alone on the line), the words, vowels, sukun, long syllables, a sort by
# shape, syllables and Usama's zoo trip; Sami wants to see the lions.
FF("u6-10-hamza.json", "إبريقُ الماء", [
    S("home", "mom", "مين عطشان؟ صبّيت ماء من الإبريق.", cam="wide", card=[("🫖", "إِبْرِيقٌ"), ("💧", "مَاءٌ")]),
    S("home", "boy", "أنا! وأرنبي كمان عطشان!", p="boy:hold", card=("🐰", "أَرْنَبٌ")),
    S("home", "girl", "أرنب، إبريق، ماء: كلّهم فيهم نفس الصوت: أَ، إِ، ءٌ. هاي الهمزة!", p="girl:point",
      stop=Q("أيُّ شيءٍ فيه صوتُ الهمزة؟", ["🐰 أَرْنَبٌ", "🐱 قِطَّةٌ"], 0)),
    fu(NASKH("mom", "هَذِهِ الْهَمْزَةُ. لَهَا ثَلَاثَةُ أَشْكَالٍ: أ فَوْقَ الْأَلِفِ، إ تَحْتَ الْأَلِفِ، ء وَحْدَهَا. أَسَدٌ، إِشَارَةٌ، سَمَاءٌ، رَأْسٌ.",
             ["أَسَدٌ", "إِشَارَةٌ", "سَمَاءٌ", "رَأْسٌ"], title="الْهَمْزَةُ: ثَلَاثَةُ أَشْكَالٍ", letter="أ إ ء", set="home", dur=16)),
    S("home", "mom", "لمّا تكون الهمزة مكسورة، منكتبها تحت الألف: إِشارة، إِبريق.", p="mom:point",
      stop=Q("🚦 ___شَارَةٌ", ["إِ", "أَ", "ء"], 0)),
    WORDS("mom", "u6-10-hamza.json", "home"),
    HAR("mom", "u6-10-hamza.json", "الْهَمْزَةِ", ["أَرْنَبٌ", "أُذُنٌ", "إِشَارَةٌ"], "home", stop=Q("أُذُنٌ: حركةُ الهمزة", ["الضمّة", "الفتحة", "الكسرة"], 0)),
    SUK("mom", "u6-10-hamza.json", "الْهَمْزَةِ", "home"),
    LONG("mom", "u6-10-hamza.json", [], "home", stop=Q("أيُّ مقطعٍ طويل؟", ["آ", "أَ"], 0)),
    SORT("boy", "يلّا أفرز حسب شكل الهمزة: فوق الألف، تحت الألف، ولّا لحالها؟", [("⬆️", "أ"), ("⬇️", "إ"), ("➖", "ء")],
         [("🐰", "أَرْنَبٌ", 0), ("👂", "أُذُنٌ", 0), ("🫖", "إِبْرِيقٌ", 1), ("🚦", "إِشَارَةٌ", 1), ("💧", "مَاءٌ", 2), ("🌌", "سَمَاءٌ", 2)], title="أَيْنَ الْهَمْزَةُ؟", set="home",
         stop=Q("🌌 سَمَا___", ["ء", "أ", "إ"], 0)),
    SYL("mom", "منقسّم: ما، ءٌ: ماء. سَـ، أَ، لَ: سأل. إِسْـ، عا، فٌ: إسعاف. ومنركّب: كَأْ، سٌ: كأس!",
        [("مَا ءٌ", "مَاءٌ", "💧"), ("سَـ أَ لَ", "سَأَلَ", "❓"), ("إِسْـ عَا فٌ", "إِسْعَافٌ", "🚑"), ("كَأْ سٌ", "كَأْسٌ", "🥛")], "home",
        stop=Q("إِمْـ + لَا + ءٌ =", ["إِمْلَاءٌ", "إِنَاءٌ", "أَمْلَاكٌ"], 0)),
    SENT("u6-10-hamza.json", ["أُسَامَةُ", "أُسْرَتِهِ", "إِلَى", "أَقْفَاصًا", "أُسُودٌ"], "home", stop=Q("ماذا شاهدَ أسامةُ في الأقفاص؟", ["أسوداً ونموراً", "أسماكاً"], 0)),
    S("home", "boy", "ماما، بدّي أروح على حديقة الحيوان وأشوف الأسود متل أسامة!", p="boy:cheer"),
    S("home", "mom", "إن شاء الله! أرنب، إبريق، ماء: أ، إ، ء!", p="mom:cheer girl:cheer boy:cheer"),
], practice=lp("u6-10", "u6-10-hamza.json"))


# ================================================================== unit 7: وطني
# ------------------------------------------------------------------ u7-01 listening: «قصّةٌ من المكتبة»
# The teacher reads Reem's story from the school library; Sami cannot sit still. Sitting properly, the story heard in
# Fusha over the library, how things were (quiet, tidy, bright, seven-pointed), asking with «كم / أين», «هذا / هذه»,
# another title; the twins will go to the library to ask for more stories about the homeland.
P = txt("u7-01-listen.json", "فِي مَكْتَبَةِ الْمَدْرَسَةِ")
FF("u7-01-listen.json", "قصّةٌ من المكتبة", [
    S("class", "teacher", "يلّا يا أبطال، رح أحكيلكم قصّة ريم بمكتبة المدرسة.", cam="wide", card=("📚", "فِي مَكْتَبَةِ الْمَدْرَسَةِ")),
    S("class", "boy", "لحظة... بدّي أقعد هيك... لا، هيك...", p="boy:think"),
    S("class", "girl", "سامي، اقعد قعدة صحيحة، وبلاش حركة زايدة، وركّز لآخر القصّة.", p="girl:point",
      stop=Q("وأنا أستمع:", ["أجلسُ جلسةً صحيحةً وأتجنّبُ الحركةَ الزائدة", "أتحرّكُ كثيراً"], 0)),
    NAR(P[0], "library", [o("👧", 500, 590, 90, "walk", a=0.05, to=(720, 590), n="ريم"), o("🧒", 380, 595, 75, "walk", a=0.08, to=(600, 595)), o("👦", 300, 600, 75, "walk", a=0.1, to=(520, 600), n="صفُّها"),
                          o("📚", 1150, 420, 90, "pop", a=0.5, n="مكتبةُ المدرسة")], cap="فِي مَكْتَبَةِ الْمَدْرَسَةِ",
        stop=Q("إلى أين ذهبتْ ريم؟", ["مكتبةِ المدرسة", "المختبر"], 0)),
    NAR(P[1], "library", [o("🤫", 600, 400, 70, "pop", a=0.05, n="هادئة"), o("📚", 900, 420, 70, "pop", a=0.35), o("📚", 1050, 420, 70, "pop", a=0.4), o("✨", 980, 330, 50, "spin", a=0.6, n="رفوفٌ نظيفة")]),
    NAR(P[2] + " " + P[3], "library", [o("📖", 560, 480, 100, "pop", a=0.02, n="علمُ بلادي"), o("🇯🇴", 900, 380, 110, "sway", a=0.3), o("⬛", 760, 600, 50, "pop", a=0.6), o("⬜", 880, 600, 50, "pop", a=0.68),
                                      o("🟩", 1000, 600, 50, "pop", a=0.76), o("🟥", 1120, 600, 50, "pop", a=0.84, n="أربعةُ ألوان")],
        stop=Q("كم لوناً في علمِ الأردنّ؟", ["أربعة", "ثلاثة"], 0)),
    NAR(P[4], "library", [o("🇯🇴", 700, 450, 130, "sway", a=0.02), o("⭐", 1050, 400, 90, "spin", a=0.3, n="سُباعيّة"), o("7️⃣", 1050, 560, 60, "pop", a=0.6, n="سبعةُ رؤوس")]),
    NAR(P[5] + " " + P[6], "library", [o("👧", 560, 580, 90, "pop", n="ريم"), o("❓", 560, 420, 60, "pop", a=0.1), o("👩‍💼", 900, 560, 100, "pop", a=0.2, n="أمينةُ المكتبة"),
                                      o("👉", 1050, 420, 60, "pop", a=0.5), o("📚", 1200, 430, 80, "glow", a=0.55, n="رفٌّ قريب"), o("😊", 560, 330, 60, "glow", a=0.8, n="ما أجملَ علمَ بلادي!")]),
    CARDS("teacher", "كيف كانت الأشياء بالقصّة؟ المكتبة هادية، والرفوف نظيفة، وألوان العلم زاهية، والنجمة سباعيّة.",
          [("📚", "الْمَكْتَبَةُ", "هَادِئَةٌ"), ("🗄️", "الرُّفُوفُ", "نَظِيفَةٌ"), ("🎨", "أَلْوَانُ الْعَلَمِ", "زَاهِيَةٌ"), ("⭐", "النَّجْمَةُ", "سُبَاعِيَّةٌ")], title="كَيْفَ كَانَتْ؟", cols=2,
          stop=Q("كانتِ المكتبةُ:", ["هادئة", "مزعجة"], 0)),
    PARSE("teacher", "منسأل بـ«كم» عن العدد، وبـ«أين» عن المكان.",
          [("كَمْ لَوْنًا فِي الْعَلَمِ ؟", ["عن العدد", "", "", "", ""], [0], "", "🔢"), ("أَيْنَ الْكُتُبُ ؟", ["عن المكان", "", ""], [0], "", "📍")], title="كَمْ؟ أَيْنَ؟",
          stop=Q("___ تُنَظَّمُ الْكُتُبُ فِي الْمَكْتَبَةِ؟", ["أَيْنَ", "كَمْ"], 0)),
    PARSE("teacher", "ومنقول «هذا» للولد والمذكّر، و«هذه» للبنت والمؤنّث.",
          [("هَذَا كِتَابٌ", ["للمذكّر", ""], [0], "", "📕"), ("هَذِهِ قِصَّةٌ", ["للمؤنّث", ""], [0], "", "📖")], title="هَذَا وَهَذِهِ",
          stop=Q("___ مُعَلِّمَتِي.", ["هَذِهِ", "هَذَا"], 0)),
    S("class", "boy", "آخر جملة كانت: ما أجمل علم بلادي! وعنوان تاني للقصّة: علم الأردنّ.", p="boy:cheer"),
    S("class", "girl", "وأنا رح أروح عالمكتبة وأسأل: أين أجد قصصاً عن وطني؟", p="girl:cheer boy:cheer teacher:wave", card=("🇯🇴", "مَا أَجْمَلَ عَلَمَ بِلَادِي!")),
], practice=ap())


# ------------------------------------------------------------------ u7-02 speaking: «أعلامٌ على الشرفة»
# Dad brings small flags for Flag Day; Layan asks leave and says how she feels when she sees the flag high, Sami
# shouts over her. The four pictures told in Fusha, their order and title, speaking with confidence; Sami asks leave
# and tells how he feels saluting the flag in the morning line.
R = [txt("u7-02-speak.json", t)[0] for t in ("الصُّورَةُ الْأُولَى", "الصُّورَةُ الثَّانِيَةُ", "الصُّورَةُ الثَّالِثَةُ", "الصُّورَةُ الرَّابِعَةُ")]
FF("u7-02-speak.json", "أعلامٌ على الشرفة", [
    S("home", "dad", "جبتلكم أعلام صغار! يوم العلم قرّب.", p="dad:hold", cam="wide", card=("🇯🇴", "أَعْلَامٌ صَغِيرَةٌ")),
    S("home", "girl", "بابا، بسمحلي أحكي رأيي؟ لمّا بشوف علمنا مرفوع عالي، متل الشبّ اللي رافعه على قمّة الجبل، بحسّ بفخر!", p="girl:point"),
    S("home", "boy", "وأنا! وأنا! أنا كمان...", p="boy:cheer"),
    S("home", "mom", "استأذن يا سامي قبل ما تحكي رأيك، متل أختك.", p="mom:point",
      stop=Q("قبلَ أن أُبديَ رأيي:", ["أستأذن", "أصرخ"], 0)),
    NAR(R[0], "corner", [o("👨", 560, 560, 110, "pop", a=0.02, n="الأب"), o("🇯🇴", 760, 430, 60, "sway", a=0.3), o("🇯🇴", 860, 430, 60, "sway", a=0.35), o("🇯🇴", 960, 430, 60, "sway", a=0.4, n="أعلامٌ صغيرة"),
                         o("👧", 1100, 590, 80, "bounce", a=0.55), o("👦", 1230, 595, 80, "bounce", a=0.6, n="فرحوا")], cap="الصورةُ ١",
        stop=Q("ماذا اشترى الأبُ لأبنائه؟", ["أعلاماً", "بالونات"], 0)),
    NAR(R[1], "town", [o("🏠", 800, 470, 160, "pop", a=0.02, n="الشرفة"), o("👨‍👩‍👧‍👦", 800, 440, 90, "pop", a=0.2, n="الأسرة"), o("🇯🇴", 700, 360, 60, "sway", a=0.35), o("🇯🇴", 900, 360, 60, "sway", a=0.4)],
        cap="الصورةُ ٢"),
    NAR(R[2], "corner", [o("📺", 1100, 420, 120, "glow", a=0.02, n="التلفاز"), o("🇯🇴", 1100, 400, 60, "sway", a=0.3, n="يومُ العلم"), o("🎉", 1250, 300, 60, "pop", a=0.5),
                         o("👨‍👩‍👧‍👦", 620, 590, 100, "pop", a=0.2)], cap="الصورةُ ٣"),
    NAR(R[3], "school", [o("🇯🇴", 800, 300, 100, "sway", a=0.02, n="العلم"), o("🧒", 560, 600, 70, "pop", a=0.2), o("👧", 680, 600, 70, "pop", a=0.25), o("👦", 920, 600, 70, "pop", a=0.3),
                         o("🧒", 1040, 600, 70, "pop", a=0.35, n="الطابور"), o("🫡", 800, 470, 60, "pop", a=0.6, n="يُحيّونَ العلم")], cap="الصورةُ ٤",
        stop=Q("ماذا فعلَ الطلّابُ في الطابور؟", ["حيّوا العلم", "لعبوا الكرة"], 0)),
    PATH("mom", "بالترتيب: الأب اشترى الأعلام، الأسرة لوّحت عالشرفة، شافوا الاحتفال عالتلفاز، والطلّاب حيّوا العلم. والعنوان: نحبّ علمنا.",
         [("🇯🇴", "شراءُ الأعلام"), ("🏠", "التلويحُ على الشرفة"), ("📺", "مشاهدةُ الاحتفال"), ("🫡", "تحيّةُ العلمِ في المدرسة")], title="نُحِبُّ عَلَمَنَا", set="home"),
    CARDS("mom", "ولمّا نحكي قدّام صحابنا: منحكي بثقة وجرأة، وصوتنا واضح، ومنطّلع على اللي بيسمعونا.",
          [("🦁", "بثقةٍ وجرأة"), ("🔊", "صوتي واضح"), ("👀", "أنظرُ إلى المستمعين")], title="أَتَحَدَّثُ بِثِقَةٍ", set="home",
          stop=Q("أتحدّثُ أمامَ زملائي:", ["بثقةٍ وصوتٍ واضح", "بصوتٍ لا يُسمَع"], 0)),
    S("home", "boy", "بسمحولي أحكي؟ لمّا بحيّي العلم بالطابور، بحسّ إنّي قويّ وفخور!", p="boy:point"),
    S("home", "dad", "برافو! استأذنت، وحكيت بثقة. يلّا عالشرفة نلوّح بالأعلام!", p="dad:cheer girl:cheer boy:cheer mom:wave"),
], practice=ap(add=[RD("g1ar2-u7-02-say", "أحكي قصّةَ يومِ العلمِ بصوتي", [("🇯🇴", R[0]), ("🏠", R[1]), ("📺", R[2]), ("🫡", R[3])])]))


# ------------------------------------------------------------------ u7-03 the shadda: «سنانٌ صغيرة»
# The teacher writes «جَدَّتِي» on the board; Sami asks about the little teeth over the daal. Two letters, the first
# still and the second moving; hearing the doubled letter in words, the vowel on the shadda, finding it, syllables.
FF("u7-03-shadda.json", "سنانٌ صغيرة", [
    B("teacher", "شوفوا على اللوح: جدّتي. في علامة صغيرة فوق الدال.", ["جَدَّتِي"], e="👵", cam="wide"),
    S("class", "boy", "شكلها متل سنان صغار!", p="boy:point"),
    B("teacher", "اسمها الشدّة. الحرف المشدّد هو حرفين: الأوّل ساكن والتاني متحرّك. بْ وبَ بيصيروا بَّ.", ["بْ + بَ = بَّ", "دْ + دَ = دَّ"], e="✨",
      stop=Q("الحرفُ المشدّدُ حرفان:", ["الأوّلُ ساكنٌ والثاني متحرّك", "كلاهما ساكن"], 0)),
    fu(SYL("teacher", "جَدْ، دَ، تِي: جَدَّتِي. سَبْ، بُو، رَةٌ: سَبُّورَةٌ. قِطْ، طَةٌ: قِطَّةٌ.",
           [("جَدْ دَ تِي", "جَدَّتِي", "👵"), ("سَبْ بُو رَةٌ", "سَبُّورَةٌ", "🟩"), ("قِطْ طَةٌ", "قِطَّةٌ", "🐱")], "class", title="أَسْمَعُ الْحَرْفَ الْمُشَدَّدَ",
           stop=Q("أين الشدّةُ في «جَدَّتِي»؟", ["على الدال", "على التاء"], 0))),
    S("class", "girl", "يعني بقِطّة بسمع الطاء مرّتين: قِطْ، طَة!", p="girl:point"),
    fu(W("teacher", "جَدَّتِي، سَبُّورَةٌ، مُعَلِّمَتِي، قِطَّةٌ، الْكُرْسِيُّ، نُطَرِّزُ، بِطِّيخٌ، تُفَّاحٌ.",
         [("👵", "جَدَّتِي", "دْ + دَ"), ("🟩", "سَبُّورَةٌ", "بْ + بُ"), ("👩‍🏫", "مُعَلِّمَتِي", "لْ + لِ"), ("🐱", "قِطَّةٌ", "طْ + طَ"), ("🪑", "الْكُرْسِيُّ", "يْ + يُ"),
          ("🧵", "نُطَرِّزُ", "رْ + رِ"), ("🍉", "بِطِّيخٌ", "طْ + طِ"), ("🍎", "تُفَّاحٌ", "فْ + فَ")], title="أُرَدِّدُ مُنْتَبِهاً", dur=17)),
    fu(PARSE("teacher", "الْفَتْحَةُ فَوْقَ الشَّدَّةِ: رُمَّانٌ. وَالضَّمَّةُ فَوْقَهَا: الْمِقَصُّ. وَالْكَسْرَةُ تَحْتَهَا: نُغَنِّي.",
             [("رُمَّانٌ", ["فتحةٌ فوقَ الشدّة"], [0], "", "🍎"), ("الْمِقَصُّ", ["ضمّةٌ فوقَ الشدّة"], [0], "", "✂️"), ("نُغَنِّي", ["كسرةٌ تحتَ الشدّة"], [0], "", "🎤")],
             title="الشَّدَّةُ مَعَ الْحَرَكَاتِ", stop=Q("نُغَنّي: حركةُ النونِ المشدّدة", ["نُغَنِّي", "نُغَنَّي"], 0))),
    SORT("boy", "يلّا أدوّر على الشدّة: دبّ، هيّا، بطّة، نجّار فيهم شدّة. كرة وسمك وقال ما فيهم.", [("✨", "فيها شدّة"), ("➖", "بلا شدّة")],
         [("🐻", "دُبٌّ", 0), ("👋", "هَيَّا", 0), ("🦆", "بَطَّةٌ", 0), ("🪚", "نَجَّارٌ", 0), ("⚽", "كُرَةٌ", 1), ("🐟", "سَمَكٌ", 1), ("💬", "قَالَ", 1)], title="أَيْنَ الشَّدَّةُ؟",
         stop=Q("أيُّ كلمةٍ فيها شدّة؟", ["سَيَّارَةٌ", "سَمَكٌ"], 0)),
    SYL("teacher", "ومنقسّم ومنركّب: فَلْـ، لا، حٌ: فلّاح. تُفْـ، فا، حٌ: تفّاح. مُـ، حَمْـ، مَـ، دٌ: محمّد.",
        [("فَلْـ لَا حٌ", "فَلَّاحٌ", "👨‍🌾"), ("تُفْـ فَا حٌ", "تُفَّاحٌ", "🍎"), ("مُـ حَمْـ مَـ دٌ", "مُحَمَّدٌ", "👦")], "class",
        stop=Q("سَلْـ + لَـ + ةٌ =", ["سَلَّةٌ", "سَلَمٌ", "سُلَّمٌ"], 0)),
    S("class", "teacher", "برافو! الشدّة: حرفين، أوّلهم ساكن والتاني متحرّك.", p="teacher:cheer girl:cheer boy:cheer", card=("✨", "دْ + دَ = دَّ")),
], practice=ap(add=[RD("g1ar2-u7-03-rep", "أُرَدِّدُ: أسمعُ الحرفَ المشدّدَ وأنطقُه", [("👵", "جَدَّتِي"), ("🟩", "سَبُّورَةٌ"), ("👩‍🏫", "مُعَلِّمَتِي"), ("🐱", "قِطَّةٌ"),
                                                                                          ("🪑", "الْكُرْسِيُّ"), ("🧵", "نُطَرِّزُ")])]))


# ------------------------------------------------------------------ u7-04 reading: «ثوبُ جدّتي»
# Mum shows a picture of a grandmother embroidering a dress with her two grandchildren; the twins guess what she
# embroiders. The story «ثوب جدّتي» read in Fusha over the picture, the characters, the words and their meanings, the
# exclamation; the twins sing «رفرف يا علم الأردنّ».
P = [txt("u7-04-read.json", f"ثَوْبُ جَدَّتِي ({i})")[0] for i in range(1, 5)]
FF("u7-04-read.json", "ثوبُ جدّتي", [
    S("home", "mom", "شوفوا الصورة: جدّة بتطرّز ثوب، وحواليها حفيدها وحفيدتها. شو بتتوقّعوا بتطرّز؟", p="mom:point", cam="wide", card=("🧵", "جَدَّةٌ تُطَرِّزُ ثَوْبًا"),
      stop=Q("أتوقّعُ أنّ القصّةَ عن:", ["ثوبِ الجدّة", "مباراةِ كرة"], 0)),
    S("home", "girl", "يمكن بتطرّز وردات؟", p="girl:think"),
    S("home", "boy", "لا، بتوقّع علم!", p="boy:point"),
    NAR(P[0], "corner", [o("👵", 820, 540, 120, "pop", a=0.02, n="الجدّة"), o("🧵", 960, 470, 60, "spin", a=0.2), o("👗", 960, 600, 90, "pop", a=0.25, n="ثوبُها"), o("🇯🇴", 960, 600, 45, "glow", a=0.5),
                         o("👦", 500, 600, 80, "pop", a=0.1, n="رامي"), o("👧", 1250, 600, 80, "pop", a=0.12, n="ريم")], cap="ثَوْبُ جَدَّتِي",
        stop=Q("بماذا تطرّزُ الجدّةُ ثوبَها؟", ["بعلمِ الأردنّ", "بالأزهار"], 0)),
    NAR(P[1], "corner", [o("👦", 520, 590, 90, "pop", n="رامي"), o("😍", 520, 440, 60, "pop", a=0.1, n="ما أجملَ!"), o("🎨", 800, 420, 70, "spin", a=0.3), o("👵", 1100, 560, 110, "pop", a=0.6),
                         o("🇯🇴", 1100, 400, 70, "sway", a=0.75, n="علمُ وطنِنا")]),
    NAR(P[2], "corner", [o("👧", 520, 590, 90, "pop", n="ريم"), o("❓", 520, 440, 60, "pop", a=0.1), o("👵", 1100, 560, 110, "pop", a=0.5), o("❤️", 1100, 400, 70, "glow", a=0.65, n="فخرٌ وحبّ")],
        stop=Q("لماذا زيّنتِ الجدّةُ ثوبَها بالعلم؟", ["لأنّه رمزُ فخرِنا وحبِّنا لوطنِنا", "لأنّ الثوبَ قديم"], 0)),
    NAR(P[3], "corner", [o("👗", 800, 520, 120, "glow", a=0.02, n="صارَ أحلى"), o("👧", 520, 590, 80, "bounce", a=0.2), o("👦", 1100, 590, 80, "bounce", a=0.45), o("🎶", 960, 380, 60, "float", a=0.5),
                         o("🇯🇴", 800, 330, 80, "sway", a=0.6, n="رفرفْ يا علمَ بلادي")]),
    CARDS("mom", "شخصيّات القصّة: الجدّة، ورامي، وريم.", [("👵", "الْجَدَّةُ"), ("👦", "رَامِي"), ("👧", "رِيمُ")], title="شَخْصِيَّاتُ الْقِصَّةِ", set="home"),
    W("mom", "كلمات القصّة: علم، ثوب، تطرّز، نغنّي. وفخرنا يعني عزّنا، ورفرف يعني تحرّك.",
      [("🇯🇴", "عَلَمٌ", ""), ("👗", "ثَوْبٌ", ""), ("🧵", "تُطَرِّزُ", ""), ("🎶", "نُغَنِّي", ""), ("💪", "فَخْرُنَا", "عِزُّنَا"), ("🇯🇴", "رَفْرِفْ", "تَحَرَّكْ")], title="كَلِمَاتُ الْقِصَّةِ", set="home",
      stop=Q("معنى «رَفْرِفْ»:", ["تَحَرَّكْ", "قِفْ"], 0)),
    PARSE("mom", "لمّا نتعجّب من الإشي الحلو منقول: ما أجمل! ومنحطّ بالآخر علامة التعجّب.",
          [("مَا أَجْمَلَ هَذَا الثَّوْبَ !", ["", "", "", "", "علامة تعجّب"], [0, 1, 4], "", "👗"), ("مَا أَجْمَلَ هَذِهِ الْأَلْوَانَ !", ["", "", "", "", "علامة تعجّب"], [0, 1, 4], "", "🎨")],
          title="أُسْلُوبُ التَّعَجُّبِ", set="home",
          stop=Q("أيُّ جملةٍ فيها تعجّب؟", ["مَا أَحْلَى ثَوْبَ جَدَّتِي!", "هَذَا ثَوْبُ جَدَّتِي."], 0)),
    S("home", "girl", "مَا أَجْمَلَ عَلَمَ بِلَادِي!", fu=True, p="girl:cheer"),
    S("home", "boy", "هَيَّا نُغَنِّي: رَفْرِفْ يَا عَلَمَ الْأُرْدُنِّ، رَفْرِفْ يَا عَلَمَ بِلَادِي!", fu=True, p="boy:cheer girl:cheer mom:wave"),
], practice=ap(add=[RD("g1ar2-u7-04-read", "أقرأُ القصّةَ بصوتي", [("🧵", P[0]), ("👗", P[1]), ("❓", P[2]), ("🎶", P[3])])]))


# ------------------------------------------------------------------ u7-05 nasheed: «علمٌ في الساحة»
# Flag-raising in the school yard: the class stands straight and sings «علم الأردنّ», read on a poem page. Where the
# flag flies, where it lives (in my heart), what is in it, the lines in order, «ما أحلاه! ما أغلاه!» and the last line.
FF("u7-05-nasheed.json", "علمٌ في الساحة", [
    S("class", "teacher", "يلّا يا أبطال، وقفوا منتصبين. اليوم منشد لعلمنا بصوت قوي وفخور!", cam="wide", card=("🇯🇴", "عَلَمُ الْأُرْدُنِّ")),
    NSH("u7-05-nasheed.json", "أُنْشِدُ: عَلَمُ الْأُرْدُنِّ", e="🇯🇴",
        stop=Q("أين يخفقُ علمُ الأردنّ؟", ["في العالي", "في البحر"], 0)),
    NAR("شوفوا العلم بالساحة: بيخفق فوق بالعالي، يعني بيرفرف مع الهوا.", "school",
        [o("🇯🇴", 800, 280, 110, "sway", a=0.02, n="في العالي"), o("💨", 1000, 300, 60, "float", a=0.3), o("🧒", 600, 610, 70, "pop", a=0.4), o("👧", 720, 610, 70, "pop", a=0.45),
         o("👦", 880, 610, 70, "pop", a=0.5), o("🫡", 1000, 610, 60, "pop", a=0.6)], who="teacher", set="class"),
    S("class", "girl", "وأنا بحبّه كثير. هو في قلبي!", p="girl:cheer", card=("❤️", "هُوَ فِي قَلْبِي أَنَا أَهْوَاهُ"),
      stop=Q("أين علمُ الأردنّ؟", ["في قلبي", "في حقيبتي"], 0)),
    CARDS("teacher", "وشو في علمنا؟ فيه الألوان الحلوة، وفيه البسمة والقوّة.", [("🎨", "الْأَلْوَانُ الْحُلْوَةُ"), ("😊", "الْبَسْمَةُ"), ("💪", "الْقُوَّةُ")], title="فِيهِ...",
          stop=Q("ماذا في علمِ الأردنّ؟", ["الألوانُ الحلوة", "الأشجار"], 0)),
    S("class", "boy", "مَا أَحْلَاهُ! مَا أَغْلَاهُ!", fu=True, p="boy:cheer"),
    PATH("boy", "بالترتيب: علم الأردنّ الغالي، دوماً يخفق في العالي، ما أحلاه ما أغلاه، هو في قلبي أنا أهواه.",
         [("🇯🇴", "عَلَمُ الْأُرْدُنِّ الْغَالِي"), ("⬆️", "دَوْمًا يَخْفِقُ فِي الْعَالِي"), ("😍", "مَا أَحْلَاهُ! مَا أَغْلَاهُ!"), ("❤️", "هُوَ فِي قَلْبِي أَنَا أَهْوَاهُ")], title="أسطرُ النشيد"),
    S("class", "teacher", "ومنختم: سأعيش العمر أغنّي، عشت عزيزاً يا...؟", p="teacher:point",
      stop=Q("عِشْتَ عَزِيزًا يَا ___", ["وَطَنِي", "صَدِيقِي"], 0)),
    S("class", "girl", "سَأَعِيشُ الْعُمْرَ أُغَنِّي، عِشْتَ عَزِيزًا يَا وَطَنِي!", fu=True, p="girl:cheer boy:cheer teacher:wave"),
    S("class", "teacher", "برافو! أنشدتوا لعلم بلادكم بفخر.", p="teacher:cheer girl:cheer boy:cheer"),
], practice=ap(add=[RD("g1ar2-u7-05-sing", "أُنشِدُ النشيدَ بصوتي", [("🇯🇴", r.replace(" | ", "، ")) for r in poem("u7-05-nasheed.json")[0]])]))


# ------------------------------------------------------------------ u7-06 writing: «سيّارةُ سامي»
# Sami labels his toy car «سَيَارَةٌ» without the shadda. Mum shows how to draw the shadda and put the vowel on it or
# under it; right or wrong spellings, dictation by syllables, the copied dictation, the handwriting words and the
# sentence; Sami writes his label again.
D = txt("u7-06-write.json", "الْإِمْلَاءُ الْمَنْقُولُ")[0]
D = [x.strip() for x in re.split(r"\s{2,}", D) if x.strip()]
H = txt("u7-06-write.json", "أُحَسِّنُ خَطِّي")[0].split()
J = txt("u7-06-write.json", "أَكْتُبُ جُمْلَةً بِخَطٍّ جَمِيلٍ")[0].strip()
FF("u7-06-write.json", "سيّارةُ سامي", [
    S("home", "boy", "كتبت اسم لعبتي: سيارة!", p="boy:hold", cam="wide", card=("🚗", "سَيَارَةٌ")),
    S("home", "girl", "نسيت إشي! بنقول سَيْ، يا، رة: الياء مشدّدة!", p="girl:point",
      stop=Q("الكتابةُ الصحيحة:", ["سَيَّارَةٌ", "سَيَارَةٌ"], 0)),
    NASKH("mom", "منرسم الشدّة فوق الحرف، متل رقم ثلاثة صغير نايم. سيّارة، صبّار، نغنّي.", ["سَيَّارَةٌ", "صَبَّارٌ", "نُغَنِّي"], title="أَرْسُمُ الشَّدَّةَ", letter="ـّ", set="home"),
    PARSE("mom", "وبعدين منحطّ الحركة: الفتحة والضمّة فوق الشدّة، والكسرة تحتها. ومع التنوين: سيّارةٌ، صبّارٌ.",
          [("سَيَّارَةٌ", ["فتحةٌ فوقَ الشدّة"], [0], "", "🚗"), ("الْأُرْدُنُّ", ["ضمّةٌ فوقَ الشدّة"], [0], "", "🇯🇴"), ("نُغَنِّي", ["كسرةٌ تحتَ الشدّة"], [0], "", "🎤")],
          title="الشَّدَّةُ وَالْحَرَكَةُ", set="home",
          stop=Q("أين الكسرةُ في «نُغَنِّي»؟", ["تحتَ الشدّة", "فوقَ الشدّة"], 0)),
    SORT("girl", "يلّا نفرز: الصحّ فيه شدّة، والغلط نسي الشدّة.", [("✅", "صحيحة"), ("❌", "خاطئة")],
         [("👩‍🏫", "مُعَلِّمَةٌ", 0), ("👩‍🏫", "مُعَلِمَةٌ", 1), ("🌵", "صَبَّارٌ", 0), ("🌵", "صَبَارٌ", 1), ("🪚", "نَجَّارٌ", 0), ("🦆", "بَطَةٌ", 1)], title="صَحِيحَةٌ أَمْ خَاطِئَةٌ؟", set="home",
         stop=Q("اختر الكتابةَ الصحيحة:", ["قِطَّةٌ", "قِطَةٌ"], 0)),
    fu(SYL("mom", "تُـ، طَرْ، رِ، زُ: تُطَرِّزُ. نُـ، غَنْ، نِي: نُغَنِّي. طَبْ، بَا، خٌ: طَبَّاخٌ.",
           [("تُـ طَرْ رِ زُ", "تُطَرِّزُ", "🧵"), ("نُـ غَنْ نِي", "نُغَنِّي", "🎤"), ("طَبْ بَا خٌ", "طَبَّاخٌ", "👨‍🍳")], "home", title="أَسْمَعُ وَأَكْتُبُ")),
    PAGE(" ".join(D), D, title="الْإِمْلَاءُ الْمَنْقُولُ", hl=["جَدَّتَهَا", "تُطَرِّزُ", "الْأُرْدُنِّ", "هَيَّا", "نُغَنِّي"], e="📝", set="home",
         stop=Q("كم كلمةً فيها شدّة في «شَاهَدَتْ رِيمُ جَدَّتَهَا تُطَرِّزُ ثَوْبَهَا»؟", ["كلمتان", "ثلاثُ كلمات"], 0)),
    fu(NASKH("mom", "، ".join(H) + ".", H[:4], title="أُحَسِّنُ خَطِّي", set="home", dur=12)),
    fu(NASKH("mom", J, [J], title="أَكْتُبُ جُمْلَةً بِخَطٍّ جَمِيلٍ", set="home", dur=9)),
    S("home", "boy", "كتبتها من جديد: سَيَّارَة، بالشدّة فوق الياء!", p="boy:hold", card=("🚗", "سَيَّارَةٌ")),
    S("home", "mom", "برافو! الشدّة فوق الحرف، والكسرة تحتها. خطّك صار أحلى!", p="mom:cheer boy:cheer girl:cheer"),
], practice=ap(add=[RD("g1ar2-u7-06-read", "أقرأُ الإملاءَ المنقولَ بصوتي", [("🧵", D[0]), ("🇯🇴", D[1])] if len(D) > 1 else [("🧵", D[0])])]))


# ------------------------------------------------------------------ u7-07 language: «شو عملت ليان؟»
# Layan fell asleep early; Dad asks Sami what she did today, and Sami says «استيقظ ليان». Mum: for a girl the verb
# ends in a still taa. Layan's day in Fusha, the verbs with «تْ», turning verbs to the feminine, a sort, and three
# sentences about Mum; Dad is a man: «عَمِلَ» without the taa.
V = txt("u7-07-language.json", "تَاءُ التَّأْنِيثِ السَّاكِنَةُ ( تْ )")[0].split()
FF("u7-07-language.json", "شو عملت ليان؟", [
    S("home", "dad", "وين ليان؟ نامت بكّير! سامي، شو عملت أختك اليوم؟", cam="wide", only=("boy", "dad", "mom")),
    S("home", "boy", "استيقظ ليان بكّير، وأكل ليان...", p="boy:think", cam="close", only=("boy", "dad", "mom")),
    S("home", "mom", "ليان بنت يا سامي! منقول: استيقظتْ، أكلتْ. بنزيد تاء ساكنة بآخر الفعل.", p="mom:point", only=("boy", "dad", "mom"),
      stop=Q("نقولُ عن ليان:", ["أَكَلَتْ", "أَكَلَ"], 0)),
    NAR("اسْتَيْقَظَتْ لَيَانُ مِنَ النَّوْمِ. أَكَلَتْ فُطُورَهَا. دَرَسَتْ دُرُوسَهَا. لَعِبَتْ بِالطَّوْقِ. نَظَّفَتْ غُرْفَتَهَا. نَامَتْ مُبَكِّرَةً.", "room",
        [o("⏰", 420, 360, 70, "shake", a=0.02, b=0.18, n="اسْتَيْقَظَتْ"), o("🍽️", 620, 460, 70, "pop", a=0.17, b=0.34, n="أَكَلَتْ"), o("📚", 820, 360, 70, "pop", a=0.33, b=0.5, n="دَرَسَتْ"),
         o("🤸‍♀️", 1020, 470, 80, "bounce", a=0.49, b=0.66, n="لَعِبَتْ"), o("🧹", 1200, 360, 70, "sway", a=0.65, b=0.82, n="نَظَّفَتْ"), o("😴", 800, 560, 90, "glow", a=0.81, n="نَامَتْ")],
        who="boy", fu=True, set="home", cap="يَوْمُ لَيَانَ"),
    fu(W("mom", "، ".join(V) + ". فِي آخِرِ كُلِّ فِعْلٍ تَاءٌ سَاكِنَةٌ.",
         list(zip(["⏰", "🍽️", "📚", "🤸‍♀️", "🧹", "😴"], V, ["تْ"] * len(V))), title="تَاءُ التَّأْنِيثِ السَّاكِنَةُ ( تْ )", set="home", dur=14,
         stop=Q("في آخرِ «أَكَلَتْ»:", ["تاءٌ ساكنة", "نون"], 0))),
    PARSE("mom", "منحوّل الفعل للبنت: نجح، نجحتْ. شرب، شربتْ. كتب، كتبتْ. سافر، سافرتْ.",
          [("نَجَحَ ← نَجَحَتْ", ["", "", "تْ"], [2], "", "🏆"), ("شَرِبَ ← شَرِبَتْ", ["", "", "تْ"], [2], "", "🥛"), ("كَتَبَ ← كَتَبَتْ", ["", "", "تْ"], [2], "", "✍️"),
           ("سَافَرَ ← سَافَرَتْ", ["", "", "تْ"], [2], "", "✈️")], title="لِلْبِنْتِ", set="home",
          stop=Q("كَتَبَ ← ؟", ["كَتَبَتْ", "كَاتِبٌ"], 0)),
    SORT("boy", "يلّا أفرز: حضرتْ وقامتْ وقرأتْ فيهم تاء ساكنة. حضر وقال وأكل ما فيهم.", [("👧", "فيه تاءُ التأنيث"), ("👦", "بلا تاء")],
         [("🙋‍♀️", "حَضَرَتْ", 0), ("🧍‍♀️", "قَامَتْ", 0), ("📖", "قَرَأَتْ", 0), ("🙋‍♂️", "حَضَرَ", 1), ("💬", "قَالَ", 1), ("🍽️", "أَكَلَ", 1)], title="أُفَرِّزُ الْأَفْعَالَ", set="home",
         stop=Q("أيُّ فعلٍ فيه تاءُ التأنيثِ الساكنة؟", ["قَامَتْ", "قَالَ"], 0)),
    S("home", "mom", "هلّق احكي عنّي ثلاث جمل، وكل فعل بآخره تاء ساكنة.", p="mom:point", only=("boy", "dad", "mom")),
    S("home", "boy", "قَرَأَتْ أُمِّي قِصَّةً. طَبَخَتْ أُمِّي غَدَاءً لَذِيذًا. نَظَّفَتْ أُمِّي الْمَطْبَخَ.", fu=True, p="boy:point", only=("boy", "dad", "mom"),
      card=("👩", "قَرَأَتْ أُمِّي قِصَّةً")),
    S("home", "dad", "برافو! وأنا؟ أنا زلمة: منقول قرأ أبي الجريدة، بلا تاء.", p="dad:cheer", only=("boy", "dad", "mom"),
      stop=Q("___ الْمُعَلِّمَةُ الدَّرْسَ.", ["شَرَحَتْ", "شَرَحَ"], 0)),
    S("home", "boy", "يعني التاء الساكنة للبنت والمرأة: ليان نامتْ، وأنا كمان رح نام!", p="boy:cheer dad:wave mom:cheer", cam="wide", only=("boy", "dad", "mom")),
], practice=ap(add=[RD("g1ar2-u7-07-say", "أقولُ جملاً عن أختي أو أمّي", [("📖", "قَرَأَتْ أُخْتِي قِصَّةً."), ("🍲", "طَبَخَتْ أُمِّي غَدَاءً لَذِيذًا."), ("🧹", "نَظَّفَتْ أُمِّي الْمَطْبَخَ.")])]))
