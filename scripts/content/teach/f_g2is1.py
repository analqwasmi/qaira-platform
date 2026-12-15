"""Grade 2 Islamic education, term 1: lesson films. Each lesson has its own short story, told by the brother and
sister Karim and Salma (or by the children the book names: Bahaa, Shurooq, Ziad, Shaimaa…), their parents and the
teacher, and every point of the lesson is shown on the Islamic inserts (life/IslInsert.tsx and IslInsert2.tsx: the
Mushaf page with the hard words, the saying on a scroll, the road of a story, the qibla, the good deeds counted
letter by letter…) and on the shared cards, sorting, hub and house inserts. The lines are shorter than in Grade 3.
The Islamic rules of the Grade 3 and 4 films hold: no ayah is ever spoken in a film (the ayahs are shown on the
Mushaf page only, and the reader, the repetition and the memorising steps after the film keep the reciter's voice);
no prophet, angel or companion is drawn or voiced (only named, with emoji cards and road stations); the sayings of
the Prophet ﷺ and the words of the companions are shown on the scroll.
After the film: the Quran reader, the labs, exercises and games (ip2 keeps the reader's instruction cards, the
memorising cards and the texts of the sayings that the child learns by heart)."""
from lib import F, I, Q, S, B, practice
from f_g4sc1 import choice, order, tf
from f_g4ss1 import cards
from f_g4is1 import KEEP, had, mus, path

T = "grade2-islamic-t1/"
ET = lambda e, t, **k: dict(e=e, t=t, **k)


def ip2(add=(), drop=(), keep=()):
    """the Grade 4 Islamic practice (ip): Quran reader steps with their instruction cards, labs, exercises and games;
    keep = more book cards that are texts to say (a saying to learn by heart, a nasheed, a case to judge), not explanation"""
    return practice(add=add, drop=drop, keep_says=KEEP + ("أَحْفَظُ السُّورَةَ", "أَحْفَظُ الْحَدِيثَ") + tuple(keep))


def do(who, say, items, title=None, cols=2, stop=None, dur=None, set="class"):
    return I(who, say, "do", stop=stop, dur=dur, set=set, items=[dict(e=e, t=t, ok=ok) for e, t, ok in items], cols=cols, **({"title": title} if title else {}))


def hub(who, say, c, items, title=None, stop=None, dur=None, set="class"):
    return I(who, say, "hub", stop=stop, dur=dur, set=set, c=dict(e=c[0], t=c[1]), items=cards(*items), **({"title": title} if title else {}))


def house(who, say, items, title=None, stop=None, dur=None, set="class"):
    """the house insert: items (room, emoji, text), room 0 kitchen, 1 bedroom, 2 sitting room, 3 entrance"""
    return I(who, say, "house", stop=stop, dur=dur, set=set, items=[dict(r=r, e=e, t=t) for r, e, t in items], **({"title": title} if title else {}))


def fork(who, say, a, b, items, title=None, stop=None, dur=None, set="class"):
    """two roads: items (emoji, text, 0 for road a | 1 for road b)"""
    return I(who, say, "fork", stop=stop, dur=dur, set=set, a=a, b=b, items=[dict(e=e, t=t, k=k) for e, t, k in items], **({"title": title} if title else {}))


# ================================================================== unit 1
# ------------------------------------------------------------------ u1-01 the pillars of faith: «بيتُ الأعمدةِ الستّة»
# Karim builds a little house of blocks whose roof stands on six columns; Dad takes one away and the roof falls. In class
# the teacher shows the six pillars of faith one by one (Allah, the angels, the books, the messengers, the Last Day and
# the decree) and counts: five pillars of Islam (odd), six of faith (even). At home Karim puts the sixth column back.
F(T + "u1-01-iman.json", "بيتُ الأعمدةِ الستّة", [
    S("home", "boy", "بابا، شوف! بنيت بيت من المكعّبات، وسقفه واقف على ستّ أعمدة!", p="boy:hold", cam="wide", card=("🏛️", "بيتُ الأعمدةِ الستّة")),
    S("home", "dad", "حلو كتير! طيّب، شيل عمود واحد بس… شو صار؟", p="dad:point"),
    S("home", "girl", "وقع السقف! يعني كل عمود مهمّ.", p="girl:think"),
    S("home", "dad", "صح. وإيماننا كمان إله ستّ أركان. والركن يعني الأساس: إذا نقص ركن، ما بيكمل الإيمان.", p="dad:cheer", card=("🧱", "الرُّكْنُ: الأساس")),
    I("teacher", "أركان الإيمان ستّة: الإيمان بالله، والإيمان بالملائكة، وبالكتب السماويّة، وبالرسل، وباليوم الآخر، وبالقدر.", "cards",
      items=cards(("☝️", "الإيمانُ بالله"), ("✨", "الإيمانُ بالملائكة"), ("📚", "الإيمانُ بالكتب"), ("🌟", "الإيمانُ بالرسل"), ("⚖️", "الإيمانُ باليومِ الآخر"), ("📜", "الإيمانُ بالقدر")),
      cols=3, title="أَرْكانُ الإيمانِ سِتّة", dur=14,
      stop=Q("معنى «الرُّكْن»:", ["الأساس", "السقف", "الباب"], 0, id="g2is1-iman-f1")),
    B("teacher", "أوّلاً: منؤمن إنّ الله خلقنا وخلق كل شي، ومنعبده وحده.",
      ["اللهُ تعالى خالقُ كلِّ شيء", "نعبدُ اللهَ وحدَه"], e="☝️", cam="wide"),
    I("teacher", "تانياً: الملائكة. خلقهم الله من نور، بيطيعوا الله دايماً وما بيعصوه، ولكل واحد عمل. جبريل عليه السلام بينزل بالوحي.", "cards",
      items=cards(("✨", "خُلِقوا من نور"), ("💚", "يطيعونَ اللهَ ولا يعصونَه"), ("📩", "جبريلُ عليه السلام ينزلُ بالوحي")), cols=3, title="الملائكة", dur=14,
      stop=Q("الملائكةُ…", ["يطيعونَ اللهَ دائماً", "يعصونَ اللهَ أحياناً"], 0, id="g2is1-iman-f2")),
    I("teacher", "تالتاً: الكتب. الله أنزل القرآن على سيّدنا محمّد صلّى الله عليه وسلّم، والإنجيل على سيّدنا عيسى، والتوراة على سيّدنا موسى عليهما السلام.", "cards",
      items=cards(("📗", "القرآنُ الكريم", "سيّدُنا محمّدٌ ﷺ"), ("📘", "الإنجيل", "سيّدُنا عيسى عليه السلام"), ("📙", "التوراة", "سيّدُنا موسى عليه السلام")),
      cols=3, title="الكتبُ السماويّة", dur=15),
    mus("teacher", "والله وعدنا إنّه بيحفظ القرآن الكريم. شوفوا الآية بالمصحف.",
        T + "u1-01-iman.json", "الحجر", [9], info=[("🛡️", "اللهُ يحفظُ القرآنَ الكريم")], dur=10),
    path("teacher", "رابعاً: الرسل. الله بعتهم ليعلّمونا. منهم: نوح، وإبراهيم، وموسى، وعيسى عليهم السلام، وآخرهم سيّدنا محمّد صلّى الله عليه وسلّم.",
         [("🌟", "نوحٌ عليه السلام"), ("🌟", "إبراهيمُ عليه السلام"), ("🌟", "موسى عليه السلام"), ("🌟", "عيسى عليه السلام"), ("💚", "محمّدٌ ﷺ")], title="من الرسل", dur=16,
         stop=Q("آخرُ الرسل:", ["سيّدُنا محمّدٌ ﷺ", "سيّدُنا نوحٌ عليه السلام"], 0, id="g2is1-iman-f3")),
    B("teacher", "خامساً: اليوم الآخر، يوم القيامة. الله بيحاسب الناس على أعمالهم، والأعمال الصالحة متل الصلاة وبرّ الوالدين بتدخّلنا الجنّة. وسادساً: القدر: كل شي بيصير بعلم الله وتقديره.",
      ["اليومُ الآخرُ: يومُ القيامة، يحاسبُنا اللهُ على أعمالِنا", "الصلاةُ وبرُّ الوالدينِ تُدخلُنا الجنّة", "القدرُ: كلُّ شيءٍ بعلمِ اللهِ وتقديرِه"], e="⚖️", cam="wide", dur=17),
    S("class", "girl", "مِس، أركان الإسلام خمسة، وأركان الإيمان ستّة!", p="girl:think"),
    B("teacher", "صح! والخمسة عدد فردي، والستّة عدد زوجي.",
      ["أركانُ الإسلام: ٥ ← عددٌ فرديّ", "أركانُ الإيمان: ٦ ← عددٌ زوجيّ"], e="🔢", cam="wide"),
    S("home", "boy", "بابا، رجّعت العمود السادس، وصار البيت قوي!", p="boy:cheer", cam="wide", card=("💚", "أؤمنُ بأركانِ الإيمانِ الستّة")),
    S("home", "dad", "برافو كريم! وهيك إيماننا: بنحبّ الله، ومنطيعه.", p="dad:cheer"),
], practice=ip2(add=[
    choice("g2is1-iman-p1", "الركنُ الذي نؤمنُ فيه أنّ اللهَ يحاسبُ الناسَ على أعمالِهم:", ["الإيمانُ باليومِ الآخر", "الإيمانُ بالكتب", "الإيمانُ بالملائكة"]),
    tf("g2is1-iman-p2", "عددُ أركانِ الإسلامِ خمسة، والخمسةُ عددٌ فرديّ", True),
]))


# ------------------------------------------------------------------ u1-02 reciting the Quran: «تحدّي الحروف»
# Salma asks Dad why he reads the Quran every morning after Fajr: it is worship that pleases Allah. He starts with the
# isti'adha and the basmala and reads slowly. In class: tartil, the saying about one letter and ten good deeds, counting
# 3 letters → 30 and 10 letters → 100, the reader loved and put forward as imam, his high rank in Paradise, the Awqaf
# memorising centres in Jordan. Karim decides to read a page with Dad every day.
F(T + "u1-02-tilawa.json", "تحدّي الحروف", [
    S("home", "girl", "بابا، كل يوم بعد صلاة الفجر بتقرأ قرآن. ليش؟", p="girl:think", cam="wide", card=("📖", "تحدّي الحروف")),
    S("home", "dad", "لأنّ تلاوة القرآن الكريم عبادة، بنرضي فيها الله.", p="dad:hold", card=("🤲", "تلاوةُ القرآنِ عبادةٌ تُرضي اللهَ تعالى")),
    S("home", "boy", "وكيف بتبلّش القراءة يا بابا؟", p="boy:think"),
    S("home", "dad", "أوّل إشي بقول الاستعاذة، وبعدين البسملة، وبقرأ على مهل.", p="dad:point",
      card=[("🛡️", "الاستعاذة"), ("✨", "البسملة"), ("🐢", "القراءةُ على مَهَل")]),
    mus("teacher", "الله أمرنا نرتّل القرآن. والترتيل يعني نقرأ على مهل. شوفوا الآية بالمصحف.",
        T + "u1-02-tilawa.json", "المزّمّل", [4], words=[("تَرۡتِيلًا", "القراءةُ على مَهَل", 4)], dur=11,
        stop=Q("معنى «التَّرتيل»:", ["القراءةُ على مَهَل", "القراءةُ بسرعة"], 0, id="g2is1-tilawa-f1")),
    had("teacher", "والنبي صلّى الله عليه وسلّم قال: من قرأ حرفاً من كتاب الله فله به حسنة، والحسنة بعشر أمثالها.",
        "مَن قرأَ حرفاً من كتابِ اللهِ فلهُ به حسنة، والحسنةُ بعشرِ أمثالِها", src="رواه الترمذيّ", hl=["حرفاً", "حسنة", "بعشرِ أمثالِها"], dur=12),
    I("teacher", "يلّا نحسب: كلمة قلم فيها تلات حروف. كل حرف بعشر حسنات، يعني تلاتين حسنة!", "hasanat", dur=15,
      stop=Q("قرأتُ كلمةً فيها ٤ أحرف. كم حسنةً لي؟", ["٤٠", "٤", "١٤"], 0, id="g2is1-tilawa-f2")),
    B("teacher", "ولو قرأت عشر حروف؟ عشرة ضرب عشرة: مية حسنة!",
      ["١ حرف ← ١٠ حسنات", "٣ أحرف ← ٣٠ حسنة", "١٠ أحرف ← ١٠٠ حسنة"], e="🔟", cam="wide"),
    I("teacher", "واللي بيقرأ القرآن بيحبّه الناس، وبيقدّموه إمام بالصلاة. وبالآخرة إله درجة عالية بالجنّة، هو واللي بيحفظه.", "cards",
      items=cards(("💗", "يحبُّه الناس"), ("🕌", "يُقدَّمُ إماماً للصلاة"), ("🌟", "درجةٌ عاليةٌ في الجنّة")), cols=3, title="فضلُ قارئِ القرآن", dur=13,
      stop=Q("قارئُ القرآنِ وحافظُه في الآخرة:", ["له درجةٌ عاليةٌ في الجنّة", "ليسَ له أجر"], 0, id="g2is1-tilawa-f3")),
    S("class", "teacher", "وبالأردنّ، وزارة الأوقاف عاملة مراكز لتحفيظ القرآن الكريم بكل مكان.", p="teacher:point", card=("🇯🇴", "مراكزُ تحفيظِ القرآنِ الكريم")),
    S("class", "girl", "أنا بروح على مركز التحفيظ اللي جنب بيتنا!", p="girl:cheer"),
    S("home", "boy", "بابا، من اليوم رح أقرأ معك كل يوم صفحة، وأعدّ حسناتي!", p="boy:hold", cam="wide", card=("📖", "أقرأُ القرآنَ كلَّ يوم")),
    S("home", "dad", "يا سلام! بس تذكّر: على مهل، ومنحترم المصحف.", p="dad:cheer"),
], practice=ip2(add=[
    choice("g2is1-tilawa-p1", "قرأتُ ١٠ أحرف. كم حسنةً لي؟ (الحسنةُ بعشرِ أمثالِها)", ["١٠٠", "١٠", "٢٠"]),
    order("g2is1-tilawa-p2", "رتّبْ ما أفعلُه عندَ تلاوةِ القرآن", ["الاستعاذة", "البسملة", "القراءةُ على مَهَل"]),
]))


# ------------------------------------------------------------------ u1-03 al-Fil: «فيلٌ لم يتقدّم»
# In the park Karim says the elephant is the strongest animal and nothing stops it; Dad says one elephant once knelt and
# would not walk on. In class: Abraha wanted to destroy the Kaaba, the qibla built by Ibrahim and Isma'il; the elephant
# knelt by the power of Allah; the ayahs and their hard words on the Mushaf; the year of the elephant; birds' wings and
# feathers; the qibla from Jordan is to the south. Karim: Allah is stronger than everything.
F(T + "u1-03-fil.json", "فيلٌ لم يتقدّم", [
    S("park", "boy", "بابا، الفيل أقوى حيوان! ما في إشي بيوقّفه.", p="boy:point", cam="wide", card=("🐘", "فيلٌ لم يتقدّم")),
    S("park", "dad", "بس في فيل زمان برك على الأرض، وما رضي يمشي! قصّته بسورة الفيل.", p="dad:point"),
    S("park", "girl", "عن جد؟ ليش؟", p="girl:think"),
    path("teacher", "قبل الإسلام، كان في ملك اسمه أبرهة الحبشي. بدّه الناس يزوروا مكانه بدل الكعبة، فقرّر يهدم الكعبة.",
         [("👑", "أبرهةُ الحبشيّ"), ("🏰", "يريدُ أن يزورَ الناسُ مكانَه"), ("🕋", "يقرّرُ هدمَ الكعبة")], title="قبلَ الإسلام", dur=13,
         stop=Q("لماذا جاءَ أبرهةُ إلى مكّة؟", ["ليهدمَ الكعبة", "ليحجّ"], 0, id="g2is1-fil-f1")),
    I("teacher", "والكعبة المشرّفة قبلة المسلمين، بيتوجّهوا إلها بالصلاة من كل مكان. بناها سيّدنا إبراهيم وابنه إسماعيل عليهما السلام.", "qibla", dur=13),
    B("teacher", "جاب أبرهة جيش معه فيلة. ولمّا قرّب على الكعبة، الفيل برك وما رضي يتقدّم. هاي قدرة الله!",
      ["جيشُ أبرهةَ معه فِيَلة", "الفيلُ لم يتقدّمْ نحوَ الكعبة", "هذه قدرةُ اللهِ تعالى"], e="🐘", cam="wide"),
    mus("teacher", "شوفوا أوّل آيتين: الله خلّى خطّتهم بتضليل، يعني خسارة.",
        T + "u1-03-fil.json", "الفيل", [1, 2], words=[("تَضۡلِيلٖ", "خسارة", 2)], dur=10),
    mus("teacher", "وأرسل الله عليهم طير أبابيل، يعني جماعات جماعات، بترميهم بحجارة من سجّيل، يعني طين متحجّر.",
        T + "u1-03-fil.json", "الفيل", [3, 4], words=[("أَبَابِيلَ", "جماعات", 3), ("سِجِّيلٖ", "طينٌ متحجّر", 4)], dur=13,
        stop=Q("معنى «أبابيل»:", ["جماعات", "حجارة", "فِيَلة"], 0, id="g2is1-fil-f2")),
    mus("teacher", "فصاروا كعصف مأكول: متل ورق النبات الناشف اللي أكلته الحيوانات.",
        T + "u1-03-fil.json", "الفيل", [5], words=[("كَعَصۡفٖ مَّأۡكُولِۭ", "كأوراقِ النباتِ الجافّةِ التي أكلَتْها الحيوانات", 5)], dur=11),
    B("teacher", "وبهالسنة، عام الفيل، انولد سيّدنا محمّد صلّى الله عليه وسلّم.",
      ["عامُ الفيل", "وُلِدَ فيه سيّدُنا محمّدٌ ﷺ"], e="🌙", cam="wide",
      stop=Q("ماذا حدثَ في عامِ الفيل؟", ["وُلِدَ سيّدُنا محمّدٌ ﷺ", "بُنِيَتِ الكعبة"], 0, id="g2is1-fil-f3")),
    I("teacher", "والطير خلقلها الله أجنحة بتطير فيها، وذيل، وريش بيدفّيها.", "cards",
      items=cards(("🪽", "الأجنحة", "للطيران"), ("🐦", "الذيل"), ("🪶", "الريش", "للدفء")), cols=3, title="الطيور", dur=10),
    S("class", "girl", "مِس، وإحنا بالأردنّ، وين القبلة؟", p="girl:think"),
    S("class", "teacher", "باتّجاه الجنوب. ورح نلاقيها بالبوصلة بالنشاط.", p="teacher:point", card=("🧭", "القبلةُ في الأردنّ: نحوَ الجنوب")),
    S("park", "boy", "بابا، فهمت: الله أقوى من كل شي، حتّى من الفيل!", p="boy:cheer", cam="wide"),
    S("park", "dad", "صح. ومنحافظ على المساجد ومنحترمها.", p="dad:cheer", card=("🕌", "أؤمنُ بقدرةِ اللهِ وأحافظُ على المساجد")),
], practice=ip2(add=[
    choice("g2is1-fil-p1", "القبلةُ في الأردنّ باتّجاه:", ["الجنوب", "الشمال", "الغرب"]),
    tf("g2is1-fil-p2", "بنى سيّدُنا إبراهيمُ وابنُه إسماعيلُ عليهما السلام الكعبةَ المشرّفة", True),
]))


# ================================================================== unit 2
# ------------------------------------------------------------------ u2-01 ash-Sharh: «موسمُ أبي أحمد»
# Karim is sad: his seeds did not come up. Mum tells the story of their neighbour Abu Ahmad, whose crop was lost when
# the rain was late; Umm Ahmad told him to be patient and to pray, and the next year the rain came. In class: the
# Prophet ﷺ was saddened by the idolaters' harm and the surah was revealed; the ayahs and their words, the chest and
# the back, ease after hardship said twice, striving in worship. Karim waters his seeds and a little leaf appears.
F(T + "u2-01-sharh.json", "موسمُ أبي أحمد", [
    S("home", "boy", "ماما، زرعت بذور بالحوض، وما طلع ولا إشي! زعلان كتير.", p="boy:think", cam="wide", card=("🌱", "موسمُ أبي أحمد")),
    S("home", "mom", "بتعرف جارنا أبو أحمد المزارع؟ السنة الماضية المطر ما نزل بموعده، وراح محصوله.", p="mom:point"),
    S("home", "girl", "يا حرام! وشو عمل؟", p="girl:think"),
    S("home", "mom", "زعل كتير. بس مرته أمّ أحمد قالتله: اصبر، وادعِ الله. والدعاء يعني نطلب من الله.", p="mom:hold",
      card=[("⏳", "الصبر"), ("🤲", "الدعاءُ: الطلبُ من الله")],
      stop=Q("بماذا نصحَتْ أمُّ أحمدَ زوجَها؟", ["بالصبرِ والدعاء", "بتركِ المزرعة"], 0, id="g2is1-sharh-f1")),
    S("home", "mom", "وهالسنة نزل المطر، وصار عنده محصول كبير. الحمد لله!", p="mom:cheer", card=("🌾", "جاءَ الفرجُ بعدَ الضيق")),
    S("class", "teacher", "والنبي صلّى الله عليه وسلّم حزن لمّا المشركين أذوه، فنزلت سورة الشرح تطمّنه.", p="teacher:point", card=("💚", "سورةُ الشرحِ تطمئنُ النبيَّ ﷺ")),
    mus("teacher", "الله شرح صدره، يعني هداه للإسلام. وأزال حزنه، يعني وزره، اللي كان أنقض ظهره، يعني أثقله.",
        T + "u2-01-sharh.json", "الشرح", [1, 2, 3], words=[("نَشۡرَحۡ لَكَ صَدۡرَكَ", "هديناكَ للإسلام", 1), ("وَوَضَعۡنَا عَنكَ وِزۡرَكَ", "أزلْنا حزنَك", 2), ("أَنقَضَ", "أثقلَ", 3)], dur=16,
        stop=Q("معنى «أَنقَضَ»:", ["أثقلَ", "أزالَ", "رفعَ"], 0, id="g2is1-sharh-f2")),
    mus("teacher", "ورفع الله مكانته. وانتبهوا: السورة ذكرت عضوين من جسمنا: الصدر والظهر.",
        T + "u2-01-sharh.json", "الشرح", [4], info=[("🫁", "الصدر"), ("🧍", "الظهر")], dur=11),
    mus("teacher", "وبعدين: بعد العسر، يعني الشدّة، بيجي اليسر. والآية تكرّرت مرّتين، لنتأكّد ونطمئنّ.",
        T + "u2-01-sharh.json", "الشرح", [5, 6], words=[("ٱلۡعُسۡرِ", "الشدّة", 5)], info=[("🔁", "تكرّرتْ مرّتينِ للتأكيد")], dur=12,
        stop=Q("كم مرّةً تكرّرتْ آيةُ العسرِ واليسر؟", ["مرّتين", "مرّةً واحدة", "ثلاثَ مرّات"], 0, id="g2is1-sharh-f3")),
    mus("teacher", "ولمّا نخلّص شغلنا: فانصب، يعني اجتهد بالعبادة. وفارغب، يعني توجّه إلى الله. عمل صالح ورا عمل صالح.",
        T + "u2-01-sharh.json", "الشرح", [7, 8], words=[("فَٱنصَبۡ", "اجتهدْ في العبادة", 7), ("فَٱرۡغَب", "توجّهْ إلى الله", 8)], dur=14),
    B("teacher", "والعسر ضدّه اليسر. وإذا ضاق صدري، بصبر وبدعي الله يشرح صدري، وبستغلّ وقتي بالخير.",
      ["العُسْرُ ضدُّ اليُسْر", "أصبرُ وأدعو اللهَ أن يشرحَ صدري", "أستغلُّ وقتي: عملٌ صالحٌ بعدَ عملٍ صالح"], e="🤲", cam="wide", dur=12),
    S("class", "girl", "مِس، ولو صاحبتي زعلت لأنها ما عرفت تحلّ الواجب؟", p="girl:think"),
    S("class", "teacher", "بتنصحيها تصبر وتحاول، وبتطمّنيها إنّ بعد الضيق فرج.", p="teacher:cheer", card=("🤝", "أنصحُ صديقي بالصبر")),
    S("home", "boy", "ماما! شوفي، طلعت ورقة خضرا صغيرة! صبرت وسقيت كل يوم.", p="boy:cheer", cam="wide", card=("🌱", "الصبرُ والعمل")),
], practice=ip2(add=[
    choice("g2is1-sharh-p1", "معنى «فَٱنصَبۡ»:", ["اجتهدْ في العبادة", "نَمْ", "العبْ"]),
    tf("g2is1-sharh-p2", "نزلتْ سورةُ الشرحِ لتطمئنَ النبيَّ ﷺ بعدَ أذى المشركين", True),
]))


# ------------------------------------------------------------------ u2-02 the truthful and trustworthy: «صندوقُ الرحلة»
# The class chooses Salma to keep the money box of the school trip because she is honest. The teacher tells how the
# Prophet ﷺ settled the quarrel over the Black Stone with his cloak, traded with Khadija's money to Sham and came back
# with profit, and kept the Meccans' deposits. Karim returns a pen he found. After the trip Salma gives back the change.
F(T + "u2-02-amin.json", "صندوقُ الرحلة", [
    S("class", "teacher", "بكرة رحلتنا! مين بيمسك صندوق مصاري الرحلة؟", p="teacher:hold", cam="wide", card=("💰", "صندوقُ الرحلة")),
    S("class", "boy", "سلمى! لأنها صادقة وأمينة.", p="boy:point"),
    S("class", "girl", "شكراً! رح أرجّع كل إشي كامل.", p="girl:hold"),
    S("class", "teacher", "الصدق والأمانة أخلاق حميدة، يعني صفات حلوة. وأحسن من اتّصف فيهم سيّدنا محمّد صلّى الله عليه وسلّم.", p="teacher:point",
      card=("🌟", "الأخلاقُ الحميدة: صفاتٌ حسنة")),
    path("teacher", "قبل البعثة، سيل قوي هدم الكعبة، فرجعت قريش بنتها. ولمّا وصلوا للحجر الأسود، اختلفوا: مين بيحطّه مكانه؟",
         [("🌊", "سيلٌ يهدمُ الكعبة"), ("🧱", "قريشٌ تعيدُ البناء"), ("⚫", "خلافٌ على الحجرِ الأسود")], title="قبلَ البعثة", dur=14,
         stop=Q("على ماذا اختلفتْ قبائلُ قريش؟", ["مَن يضعُ الحجرَ الأسودَ مكانَه", "مَن يسقي الحجّاج"], 0, id="g2is1-amin-f1")),
    B("teacher", "اتّفقوا: أوّل واحد بيدخل المسجد بيحكم بينهم. فدخل سيّدنا محمّد صلّى الله عليه وسلّم، فقالوا: هاد الصادق الأمين، رضينا فيه حكم.",
      ["أوّلُ مَن يدخلُ المسجدَ يحكمُ بينَهم", "«الصادقُ الأمين، رضينا به حَكَماً»"], e="🕋", cam="wide", dur=13),
    path("teacher", "فبسط رداءه، وحطّ الحجر الأسود عليه. كل قبيلة مسكت طرف، ولمّا وصلوا، حطّه بإيديه مكانه.",
         [("🧣", "بسطَ رداءَه"), ("⚫", "وضعَ الحجرَ عليه"), ("🤝", "كلُّ قبيلةٍ تمسكُ طرفاً"), ("🕋", "وضعَه ﷺ بيديه مكانَه")], title="حُكْمُ الصادقِ الأمين", dur=14,
         stop=Q("ماذا فعلتْ كلُّ قبيلة؟", ["أمسكتْ طرفاً من الرداء", "حملتِ الحجرَ وحدَها"], 0, id="g2is1-amin-f2")),
    path("teacher", "والسيّدة خديجة رضي الله عنها اختارته يتاجر بأموالها للشام، لأنّه أمين. فرجع بربح كتير، وبعدين تزوّجها.",
         [("👜", "أموالُ السيّدةِ خديجة"), ("🐪", "تجارةٌ إلى الشام"), ("💰", "يعودُ بربحٍ كثير"), ("💍", "يتزوّجُها ﷺ")], title="أمانتُه ﷺ", dur=14,
         stop=Q("إلى أينَ تاجرَ ﷺ بأموالِ السيّدةِ خديجة؟", ["الشام", "اليمن"], 0, id="g2is1-amin-f3")),
    S("class", "teacher", "وأهل مكّة كانوا يحطّوا مصاريهم وأماناتهم عنده، ويرجّعها كاملة.", p="teacher:point", card=("🔐", "يحفظُ الأماناتِ ويردُّها كاملة")),
    S("class", "boy", "مِس، لقيت هالقلم بالساحة. شو أعمل فيه؟", p="boy:hold"),
    do("teacher", "برجّعه لصاحبه، هيك بتكون أمين. يلّا نشوف: مين صادق وأمين؟",
       [("💵", "أردُّ الباقيَ للبائع", True), ("📝", "أغشُّ في الامتحان", False), ("🗣️", "أقولُ الحقيقة", True), ("🎒", "آخذُ لعبةَ صديقي دونَ إذنِه", False)],
       title="صادقٌ وأمين؟", dur=13),
    S("class", "girl", "مِس، هاد الصندوق. دفعنا للباص، وهاد الباقي كامل.", p="girl:hold", cam="wide", card=("💰", "أردُّ الأمانةَ كاملة")),
    S("class", "teacher", "برافو يا سلمى! منقتدي بسيّدنا محمّد صلّى الله عليه وسلّم بالصدق والأمانة.", p="teacher:cheer"),
], practice=ip2(add=[
    choice("g2is1-amin-p1", "لقّبَتْ قريشٌ سيّدَنا محمّداً ﷺ قبلَ البعثةِ بـ:", ["الصادقِ الأمين", "الملك"]),
    order("g2is1-amin-p2", "رتّبْ أحداثَ تجارتِه ﷺ بأموالِ السيّدةِ خديجة", ["اختارتْه ليتاجرَ بأموالِها", "سافرَ بالتجارةِ إلى الشام", "عادَ بربحٍ كثير", "تزوّجَها ﷺ"]),
]))


# ------------------------------------------------------------------ u2-03 loving the parents: «كلمةُ حاضر»
# Mum asks Karim for a glass of water and he says "wait, I'm finishing my game"; Salma answers "حاضر". In class the
# saying about the mother three times and then the father, its words, why the mother first, the ayah on kindness to
# parents, the forms and rewards of birr, and the young needing their parents' care. Karim says sorry: "حاضر!"
F(T + "u2-03-walidayn.json", "كلمةُ حاضر", [
    S("home", "mom", "كريم حبيبي، جيبلي كاسة مي لو سمحت.", p="mom:idle", cam="wide", card=("🎮", "كلمةُ «حاضر»")),
    S("home", "boy", "شوي يا ماما، بس أخلّص اللعبة!", p="boy:hold"),
    S("home", "girl", "أنا بجيبها! حاضر يا ماما.", p="girl:hold"),
    S("home", "mom", "الله يرضى عليكِ يا سلمى.", p="mom:cheer"),
    had("teacher", "إجا رجل للنبي صلّى الله عليه وسلّم وسأله: مين أحقّ الناس بحسن صحابتي؟ قال: أمّك، ثمّ أمّك، ثمّ أمّك، ثمّ أبوك.",
        "مَنْ أَحَقُّ النَّاسِ بِحُسْنِ صَحَابَتِي؟ قَالَ: أُمُّكَ، ثُمَّ أُمُّكَ، ثُمَّ أُمُّكَ، ثُمَّ أَبُوكَ", src="رواه البخاريّ", hl=["أُمُّكَ", "أَبُوكَ"], dur=15,
        stop=Q("مَن ذكرَ النبيُّ ﷺ بعدَ الأمِّ ثلاثَ مرّات؟", ["الأب", "الأخ", "الصديق"], 0, id="g2is1-walidayn-f1")),
    B("teacher", "أحقّ يعني أولى. وبحسن صحابتي يعني بمحبّتي واحترامي.",
      ["أَحَقُّ: أَوْلى", "بِحُسْنِ صَحابَتي: بمحبّتي واحترامي"], e="📝", cam="wide"),
    I("teacher", "ليش الأمّ تلات مرّات؟ لأنّها تعبت كتير: حملت، وولدت، وأرضعت، وربّت.", "cards",
      items=cards(("🤰", "الحمل"), ("👶", "الولادة"), ("🍼", "الرضاعة"), ("🏡", "التربية")), cols=4, title="تعبُ الأمّ", dur=12,
      stop=Q("لماذا للأمِّ مكانةٌ عظيمة؟", ["لأنّها حملَتْ وولدَتْ وأرضعَتْ وربَّتْ", "لأنّها تشتري الألعاب"], 0, id="g2is1-walidayn-f2")),
    mus("teacher", "والله أمرنا نحسن لوالدينا، يعني نعاملهم أحسن معاملة. شوفوا الآية.",
        T + "u2-03-walidayn.json", "الإسراء", [23], info=[("💗", "البرُّ: حسنُ المعاملة")], dur=10),
    house("teacher", "وكيف منبرّهم؟ منحترمهم، ومنطيعهم ومنقول حاضر، ومنساعدهم، ومندعيلهم.",
          [(2, "🙇", "أحترمُهما"), (3, "👂", "أطيعُهما: «حاضر»"), (0, "🍽️", "أساعدُهما"), (1, "🤲", "أدعو لهما")], title="صورُ برِّ الوالدين", dur=14,
          stop=Q("من صورِ برِّ الوالدين:", ["الدعاءُ لهما", "رفعُ الصوتِ عليهما"], 0, id="g2is1-walidayn-f3")),
    B("teacher", "واللي بيبرّ والديه، الله بيحبّه، وبيغفرله، وبيزيد رزقه.",
      ["محبّةُ اللهِ تعالى", "المغفرة", "زيادةُ الرزق"], e="🎁", cam="wide"),
    I("teacher", "والصغار، من الناس والحيوانات، بيحتاجوا رعاية أهلهم لحتّى يكبروا.", "cards",
      items=cards(("👶", "الطفل"), ("🐣", "فرخُ الطائر"), ("🐑", "صغيرُ الخروف")), cols=3, title="الصغارُ يحتاجونَ رعايةَ والديهم", dur=10),
    S("home", "boy", "ماما، سامحيني. من هلّق: حاضر! شو بدّك أجيب؟", p="boy:hold", cam="wide", card=("💗", "أبرُّ والديّ")),
    S("home", "mom", "الله يرضى عليك يا حبيبي.", p="mom:cheer"),
    S("home", "boy", "وكل يوم بدعيلكم: يا رب احفظ ماما وبابا.", p="boy:cheer", card=("🤲", "أدعو لوالديّ")),
], practice=ip2(keep=("الْحَدِيثُ الشَّرِيفُ",), add=[
    tf("g2is1-walidayn-p1", "من برِّ الوالدينِ أن أدعوَ لهما", True),
    choice("g2is1-walidayn-p2", "من فضائلِ برِّ الوالدين:", ["محبّةُ اللهِ وزيادةُ الرزق", "التعبُ والحزن"]),
]))


# ================================================================== unit 3
# ------------------------------------------------------------------ u3-01 at-Tin: «حقيبةُ سندباد»
# Salma plays Sindbad with her suitcase: Palestine (figs, olives, al-Aqsa), Mount Tur in Egypt, Makkah for umrah. Mum
# says all these places are in Surat at-Tin. In class: the oaths and the revelation to Isa, Musa and Muhammad ﷺ, man in
# the best form, honoured but lowest if he disobeys, the stages of growth, the reward that never ends, the evergreen
# olive and the fig that drops its leaves. Salma thanks Allah.
F(T + "u3-01-tin.json", "حقيبةُ سندباد", [
    S("home", "girl", "كريم، تعال نلعب لعبة الرحلة: أنا سندباد، وهاي حقيبتي!", p="girl:hold", cam="wide", card=("🧳", "حقيبةُ سندباد")),
    S("home", "boy", "وين أوّل محطّة يا سندباد؟", p="boy:think"),
    path("girl", "أوّل إشي فلسطين: القدس، فيها المسجد الأقصى، ومشهورة بالتين والزيتون. بعدين مصر: جبل الطور. وآخر إشي مكّة المكرّمة، بعمل عمرة.",
         [("🫒", "فلسطين: التينُ والزيتونُ والمسجدُ الأقصى"), ("⛰️", "مصر: جبلُ الطور"), ("🕋", "مكّةُ المكرّمة: العمرة")], title="رحلةُ سندباد", dur=16, set="home",
         stop=Q("بماذا اشتهرتِ القدس؟", ["التينُ والزيتون", "التفّاحُ والموز"], 0, id="g2is1-tin-f1")),
    S("home", "mom", "يا سلام! هالأماكن كلّها بسورة التين. اسألوا المِس عنها.", p="mom:cheer"),
    mus("teacher", "الله أقسم بالتين والزيتون، يعني بأرض فلسطين، اللي نزل فيها الوحي على سيّدنا عيسى عليه السلام.",
        T + "u3-01-tin.json", "التين", [1], info=[("🫒", "فلسطين: الوحيُ إلى عيسى عليه السلام")], dur=11),
    mus("teacher", "وطور سينين: جبل بسيناء، كلّم الله عنده سيّدنا موسى عليه السلام. والبلد الأمين: مكّة، فيها بدأ الوحي على سيّدنا محمّد صلّى الله عليه وسلّم.",
        T + "u3-01-tin.json", "التين", [2, 3], words=[("وَطُورِ سِينِينَ", "جبلٌ في سيناء", 2), ("ٱلۡبَلَدِ ٱلۡأَمِينِ", "مكّةُ المكرّمة", 3)], dur=16,
        stop=Q("«البلدُ الأمين» هو:", ["مكّةُ المكرّمة", "القدس", "مصر"], 0, id="g2is1-tin-f2")),
    mus("teacher", "الله خلق الإنسان ليعبده، وخلقه بأحسن تقويم، يعني بأحسن صورة، وكرّمه وفضّله. بس إذا عصى الله، بيصير أسفل سافلين، يعني أقلّ من غيره.",
        T + "u3-01-tin.json", "التين", [4, 5], words=[("تَقۡوِيمٖ", "صورة", 4), ("أَسۡفَلَ سَٰفِلِينَ", "أقلّ", 5)], dur=17),
    path("teacher", "والإنسان بيكبر بمراحل: جنين ببطن أمّه، رضيع، طفل، شاب، وبعدين شيخ.",
         [("🤰", "جنين"), ("👶", "رضيع"), ("🧒", "طفل"), ("🧑", "شابّ"), ("👴", "شيخ")], title="مراحلُ نموِّ الإنسان", dur=12,
         stop=Q("المرحلةُ التي بعدَ «رضيع»:", ["طفل", "شيخ", "جنين"], 0, id="g2is1-tin-f3")),
    mus("teacher", "واللي آمنوا وعملوا الصالحات، إلهم أجر غير ممنون، يعني ما بينقطع: الجنّة، نعيمها دايم.",
        T + "u3-01-tin.json", "التين", [6], words=[("غَيۡرُ مَمۡنُونٖ", "غيرُ منقطع", 6)], info=[("🌳", "الجنّة: نعيمٌ دائم")], dur=13),
    mus("teacher", "وهاي آخر آيتين بالسورة. رح نسمعهم بالقارئ بعد الفيديو.",
        T + "u3-01-tin.json", "التين", [7, 8], dur=8),
    I("teacher", "وشجرة الزيتون دايمة الخضرة. أمّا شجرة التين، فبيوقع ورقها.", "cards",
      items=cards(("🫒", "الزيتون", "دائمُ الخضرة"), ("🍂", "التين", "متساقطُ الأوراق")), cols=2, title="التينُ والزيتون", dur=10),
    S("class", "boy", "مِس، يعني الصلاة ومساعدة الناس بتدخّلنا الجنّة؟", p="boy:think"),
    S("class", "teacher", "أكيد! كل عمل صالح بيرضي الله.", p="teacher:cheer", card=("🌟", "أعملُ الأعمالَ الصالحة")),
    S("home", "girl", "ماما، الله خلقنا بأحسن صورة وكرّمنا. رح نشكره ونطيعه!", p="girl:cheer", cam="wide", card=("🤲", "أشكرُ اللهَ وأطيعُه")),
], practice=ip2(add=[
    choice("g2is1-tin-p1", "كلّمَ اللهُ تعالى سيّدَنا موسى عليه السلام عندَ:", ["جبلِ الطور", "المسجدِ الأقصى"]),
    tf("g2is1-tin-p2", "شجرةُ الزيتونِ دائمةُ الخضرة", True),
]))


# ------------------------------------------------------------------ u3-02 Allah the Provider: «قافلةُ النمل»
# Bahaa and his father watch a line of ants carrying grain: they eat and store for the winter, and Allah taught them.
# In class: ar-Razzaq and its ayah; man's provision (food, health, work, money, home, safety, family, friends,
# homeland), earning by work, the senses, the fish of the sea; the bird, the whale and the deer; the names al-Mu'ti,
# al-Mun'im, al-Karim, al-Wahhab; thanking Allah. Bahaa scatters crumbs for the sparrows and wastes nothing.
F(T + "u3-02-razzaq.json", "قافلةُ النمل", [
    S("park", "boy", "بابا، شوف! خطّ نمل طويل، كل نملة حاملة حبّة!", p="boy:point", cam="wide", card=("🐜", "قافلةُ النمل")),
    S("park", "dad", "شاطر يا بهاء. النمل بياكل من الحبّ، وبيخزّن الباقي للشتا.", p="dad:point"),
    S("park", "boy", "ومين علّم النمل وين الحبّ؟", p="boy:think"),
    S("park", "dad", "الله علّمه. الله هو الرزّاق: بيرزق كل المخلوقات.", p="dad:cheer", card=("🤲", "اللهُ الرزّاق"),
      stop=Q("«الرزّاقُ» هو الذي:", ["يرزقُ كلَّ المخلوقات", "يأكلُ كثيراً"], 0, id="g2is1-razzaq-f1")),
    mus("teacher", "والرزّاق اسم من أسماء الله. شوفوا الآية بالمصحف.",
        T + "u3-02-razzaq.json", "الذاريات", [58], info=[("🤲", "الرزّاقُ: اسمٌ من أسماءِ الله")], dur=9),
    hub("teacher", "والله رزق الإنسان كتير: الأكل، والصحّة، والشغل، والمصاري، والبيت، والأمان، والأهل، والأصحاب، والوطن.", ("🧑", "رزقُ الإنسان"),
        [("🍞", "الطعام"), ("💪", "الصحّة"), ("🛠️", "العمل"), ("💰", "المال"), ("🏠", "البيت"), ("🛡️", "الأمان"), ("👨‍👩‍👧", "الأسرة"), ("🤝", "الأصدقاء"), ("🇯🇴", "الوطن")], dur=15),
    I("teacher", "والطبيب والمهندس والمعلّمة بيكسبوا رزقهم بالشغل.", "cards",
      items=cards(("🩺", "الطبيب"), ("👷", "المهندس"), ("👩‍🏫", "المعلّمة")), cols=3, title="أكسبُ رزقي بالعمل", dur=9,
      stop=Q("يحصلُ الإنسانُ على رزقِه بـ:", ["العملِ والسعي", "الكسلِ والنوم"], 0, id="g2is1-razzaq-f2")),
    I("teacher", "وأعطانا عيون منشوف فيها، ودنين منسمع فيها، وإيدين منشتغل فيها.", "cards",
      items=cards(("👀", "العينان", "أرى"), ("👂", "الأذنان", "أسمع"), ("🤲", "اليدان", "أعمل")), cols=3, title="نعمٌ في جسمي", dur=10),
    mus("teacher", "والله سخّر البحر، ومنه منطلع السمك ومناكله. شوفوا الآية.",
        T + "u3-02-razzaq.json", "النحل", [14], info=[("🐟", "السمكُ رزقٌ من البحر")], dur=10),
    I("teacher", "والله بيرزق الحيوانات: الطير بيطعم صغاره بالعشّ، والحوت بياكل بالبحر، والغزال بيشرب من النهر.", "cards",
      items=cards(("🐦", "الطائر", "يُطعمُ صغارَه في العشّ"), ("🐋", "الحوت", "يأكلُ في البحر"), ("🦌", "الغزال", "يشربُ من النهر")), cols=3, title="اللهُ يرزقُ الحيوان", dur=13,
      stop=Q("أينَ يجدُ الحوتُ رزقَه؟", ["في البحر", "في الصحراء"], 0, id="g2is1-razzaq-f3")),
    B("teacher", "ومن أسماء الله كمان: المعطي، والمنعم، والكريم، والوهّاب.",
      ["المُعطي", "المُنعِم", "الكريم", "الوهّاب"], e="🎁", cam="wide"),
    do("teacher", "وكيف منشكر الله على رزقه؟",
       [("🤲", "أقولُ: الحمدُ لله", True), ("🍞", "أحافظُ على النعم", True), ("🗑️", "أرمي الطعامَ الزائد", False), ("🚰", "أُسرفُ في الماء", False)],
       title="أشكرُ اللهَ على رزقِه", dur=11),
    S("park", "boy", "بابا، رح أحطّ فتافيت الخبز للعصافير، وما أرمي ولا لقمة!", p="boy:hold", cam="wide", card=("🐦", "لا أُسرف")),
    S("park", "dad", "الحمد لله على رزقه يا بهاء.", p="dad:cheer", card=("🤲", "الحمدُ لله")),
], practice=ip2(add=[
    choice("g2is1-razzaq-p1", "من أسماءِ اللهِ تعالى:", ["الوهّاب", "البحر", "النمل"]),
    tf("g2is1-razzaq-p2", "أشكرُ اللهَ تعالى على رزقِه، ولا أُسرفُ في الطعام", True),
]))


# ------------------------------------------------------------------ u3-03 the acts of wudu: «شروقُ تتوضّأ»
# Shurooq turns seven and wants to pray with her mother: first wudu, without which prayer is not valid. Mum shows her
# the ten acts in order (intention, «بسم الله», hands, mouth, nose, face, arms, head, ears, feet), three times except
# the head and ears, the whole face washed, and the tap closed so no water is wasted. In class she tells the teacher
# that she also makes wudu before reading the Quran. At home she prays beside her mother.
F(T + "u3-03-wudu.json", "شروقُ تتوضّأ", [
    S("home", "girl", "ماما، صار عمري سبع سنين! بدّي أصلّي معك.", p="girl:cheer", cam="wide", card=("💧", "شروقُ تتوضّأ")),
    S("home", "mom", "يا هلا يا شروق! بس أوّل إشي الوضوء. بدون وضوء ما بتصحّ الصلاة.", p="mom:point", card=("🕌", "الوضوءُ شرطٌ لصحّةِ الصلاة"),
      stop=Q("متى أتوضّأُ للصلاة؟", ["قبلَ الصلاة", "بعدَ الصلاة"], 0, id="g2is1-wudu-f1")),
    S("home", "mom", "واللي بيحسن الوضوء، الله بيغفرله.", p="mom:cheer", card=("🌟", "مَن أحسنَ الوضوءَ غفرَ اللهُ له")),
    path("mom", "أوّل إشي النيّة بقلبي، وبقول: بسم الله. بغسل إيديّ للرسغين، وبتمضمض بإيدي اليمين، وبستنشق باليمين، وبستنثر بالشمال.",
         [("💭", "النيّة"), ("🗣️", "«بسمِ الله»"), ("🖐️", "غسلُ اليدينِ إلى الرسغين"), ("👄", "المضمضةُ باليمين"), ("👃", "الاستنشاقُ والاستنثار")],
         title="أعمالُ الوضوء (١)", dur=17, set="home",
         stop=Q("الاستنثارُ هو:", ["إخراجُ الماءِ من الأنفِ باليدِ اليسرى", "إدخالُ الماءِ إلى الفم"], 0, id="g2is1-wudu-f2")),
    path("mom", "بعدين بغسل وجهي كلّه، وإيدي اليمين للمرفق وبعدها الشمال. بمسح راسي، وبمسح دنيّ، وبغسل رجلي اليمين للكعب وبعدها الشمال.",
         [("😊", "غسلُ الوجه"), ("💪", "غسلُ اليدينِ إلى المرفقين"), ("💆", "مسحُ الرأس"), ("👂", "مسحُ الأذنين"), ("🦶", "غسلُ الرجلينِ إلى الكعبين")],
         title="أعمالُ الوضوء (٢)", dur=17, set="home",
         stop=Q("أغسلُ يديَّ في الوضوءِ إلى:", ["المرفقين", "الكتفين"], 0, id="g2is1-wudu-f3")),
    S("home", "girl", "ماما، كل عضو كم مرّة بغسله؟", p="girl:think"),
    S("home", "mom", "السنّة تلات مرّات، إلّا الراس والدنين مرّة وحدة. وبالترتيب، خطوة بعد خطوة.", p="mom:point",
      card=[("3️⃣", "ثلاثَ مرّات"), ("1️⃣", "الرأسُ والأذنانِ مرّةً واحدة")]),
    S("home", "mom", "وانتبهي: الوجه لازم ينغسل كلّه. إذا ضلّ جزء ناشف، ما بيصحّ الوضوء.", p="mom:point", card=("😊", "أغسلُ الوجهَ كاملاً")),
    S("home", "girl", "ماما، الحنفيّة ضلّت مفتوحة!", p="girl:point"),
    S("home", "mom", "سكّريها! الماء نعمة، والإسراف فيه بيسبّب الجفاف.", p="mom:point", card=("🚰", "لا أُسرفُ في الماء")),
    S("class", "girl", "مِس، تعلّمت الوضوء! وبتوضّأ كمان قبل ما أقرأ القرآن.", p="girl:cheer", cam="wide"),
    B("teacher", "برافو يا شروق! الوضوء بالترتيب، وبدون إسراف.",
      ["أتوضّأُ بالترتيب", "أتوضّأُ قبلَ الصلاةِ وقبلَ قراءةِ القرآن", "لا أُسرفُ في الماء"], e="💧", cam="wide"),
    S("home", "girl", "الله أكبر!", p="girl:idle", cam="wide", card=("🧎", "أصلّي مع أمّي")),
], practice=ip2(add=[
    choice("g2is1-wudu-p1", "أتمضمضُ وأستنشقُ بيدي:", ["اليمنى", "اليسرى"]),
    choice("g2is1-wudu-p2", "كم مرّةً أمسحُ رأسي في الوضوء؟", ["مرّةً واحدة", "ثلاثَ مرّات"]),
]))


# ================================================================== unit 4
# ------------------------------------------------------------------ u4-01 my sister: «أخي سندي»
# Salma's drawing did not win the school contest and Karim comforts her. In class: the family, what makes love grow,
# the saying about three daughters or sisters, respect, polite words and help, congratulating and consoling, never
# harming a sister. Dad visits his own sister every Friday. Next week Salma's drawing wins and Karim congratulates her.
F(T + "u4-01-ukhti.json", "أخي سندي", [
    S("home", "girl", "ماما، رسمتي ما فازت بالمسابقة…", p="girl:think", cam="wide", card=("🎨", "أخي سندي")),
    S("home", "boy", "ولا يهمّك يا سلمى! رسمتك حلوة كتير، وبساعدك بالمرّة الجاي.", p="boy:point", card=("🤗", "أواسي أختي إذا حزنتْ")),
    S("home", "mom", "الله يخلّيكم لبعض! هيك الإخوة.", p="mom:cheer"),
    hub("teacher", "الأسرة: الأب، والأمّ، والإخوة، والأخوات. ومنحبّ بعض أكتر لمّا نساعد بعض ونحكي بأدب.", ("🏠", "الأسرة"),
        [("👨", "الأب"), ("👩", "الأمّ"), ("👦", "الإخوة"), ("👧", "الأخوات")], dur=12,
        stop=Q("ماذا يزيدُ المحبّةَ بينَ الإخوة؟", ["المساعدةُ والكلامُ المهذّب", "الصراخُ والشجار"], 0, id="g2is1-ukhti-f1")),
    had("teacher", "والنبي صلّى الله عليه وسلّم قال: من كان له تلات بنات أو تلات أخوات، فأحسن إليهنّ، دخل الجنّة.",
        "مَن كانَ لهُ ثلاثُ بناتٍ أو ثلاثُ أخواتٍ، فأحسنَ إليهنَّ دخلَ الجنّة", src="رواه الترمذيّ", hl=["أخواتٍ", "فأحسنَ", "الجنّة"], dur=12),
    I("teacher", "وكيف بحسن لأختي؟ بحترمها، وبكلّمها بأدب، وبساعدها.", "cards",
      items=cards(("🙇", "أحترمُها"), ("🗣️", "أكلّمُها بأدب"), ("🤝", "أساعدُها")), cols=3, title="أُحسنُ إلى أختي", dur=10,
      stop=Q("كيفَ أُحسنُ إلى أختي؟", ["أحترمُها وأساعدُها", "أسخرُ منها"], 0, id="g2is1-ukhti-f2")),
    B("teacher", "وهيك بيرضى الله، وبيرضوا الوالدين، وبتحبّني أختي.",
      ["رضا اللهِ تعالى", "رضا الوالدين", "محبّةُ أختي"], e="💗", cam="wide"),
    fork("teacher", "يلّا نختار الطريق الصح: بهنّيها إذا نجحت، وبواسيها إذا حزنت، وما بأذيها أبداً.", "سلوكٌ صحيح", "سلوكٌ خاطئ",
         [("🎉", "أهنّئُها بنجاحِها", 0), ("😠", "أؤذيها", 1), ("🤗", "أواسيها إذا حزنتْ", 0), ("😝", "أسخرُ منها", 1), ("🚗", "أزورُها", 0)], title="أنا وأختي", dur=15,
         stop=Q("إيذاءُ الأخت:", ["حرامٌ لا يجوز", "لا بأسَ به"], 0, id="g2is1-ukhti-f3")),
    S("home", "dad", "ولمّا تكبروا، ضلّكم زوروا بعض. أنا بزور عمّتكم كل جمعة.", p="dad:point", card=("🚗", "أزورُ أختي")),
    S("class", "boy", "سلمى! رسمتك فازت بمعرض المدرسة! مبروك، فرحتلك كتير!", p="boy:cheer", cam="wide", card=("🎉", "أهنّئُ أختي بنجاحِها")),
    S("home", "boy", "يا رب احفظ أختي سلمى.", p="boy:idle", card=("🤲", "أدعو لأختي")),
    S("home", "girl", "وأنا بحبّك كتير يا أحلى أخ!", p="girl:cheer", cam="wide", card=("💗", "المحبّةُ والاحترام")),
], practice=ip2(add=[
    tf("g2is1-ukhti-p1", "زيارةُ الأختِ من الإحسانِ إليها", True),
    choice("g2is1-ukhti-p2", "نجحتْ أختي، فأقولُ لها:", ["مبروك، فرحتُ لكِ", "لا يهمّني"]),
]))


# ------------------------------------------------------------------ u4-02 truthfulness: «زيارةُ زياد»
# Ziad comes home late and tells his mother the truth: he visited his sick classmate after school. She thanks him for
# his honesty, says he should have asked permission first, and hugs him. In class: what truthfulness is, the saying
# that it leads to righteousness and Paradise, its words, why it matters, the opposites, truthful even when joking,
# choosing truthful friends. Ziad and his mother plan the next visit together.
F(T + "u4-02-sidq.json", "زيارةُ زياد", [
    S("home", "mom", "زياد! وين كنت؟ قلقت عليك كتير!", p="mom:think", cam="wide", card=("🏠", "زيارةُ زياد")),
    S("home", "boy", "بصراحة يا ماما: رحت أزور زميلي المريض بعد المدرسة.", p="boy:idle", card=("🗣️", "قالَ الحقيقة")),
    S("home", "mom", "بارك الله فيك على صدقك. بس كان لازم تستأذن منّي قبل ما تروح، لحتّى ما أقلق.", p="mom:hold", card=("🙋", "أستأذنُ قبلَ أن أذهب"),
      stop=Q("ماذا كانَ على زيادٍ أن يفعلَ قبلَ الزيارة؟", ["أن يستأذنَ أمَّه", "أن ينامَ مبكّراً"], 0, id="g2is1-sidq-f1")),
    S("home", "boy", "معك حق يا ماما. سامحيني.", p="boy:think"),
    B("teacher", "زياد صدق. والصدق يعني نقول الحقيقة. واللي بيقول الحقيقة اسمه: صادق.",
      ["الصِّدقُ: قولُ الحقيقة", "مَن يقولُ الحقيقةَ: صادق"], e="🗣️", cam="wide"),
    had("teacher", "والنبي صلّى الله عليه وسلّم قال: إنّ الصدق يهدي إلى البرّ، وإنّ البرّ يهدي إلى الجنّة.",
        "إِنَّ الصِّدْقَ يَهْدِي إِلَى الْبِرِّ، وَإِنَّ الْبِرَّ يَهْدِي إِلَى الْجَنَّةِ", src="رواه البخاريّ", hl=["الصِّدْقَ", "الْبِرِّ", "الْجَنَّةِ"], dur=12),
    B("teacher", "يهدي يعني يدلّ. والبرّ يعني الخير.",
      ["يَهْدي: يَدُلُّ", "البِرّ: الخير"], e="📝", cam="wide",
      stop=Q("معنى «يَهْدي»:", ["يدلُّ", "يأكلُ"], 0, id="g2is1-sidq-f2")),
    path("teacher", "يعني الصدق بيدلّ على الخير، والخير بيدلّ على الجنّة.",
         [("🗣️", "الصدق"), ("🌿", "البِرّ: الخير"), ("🌳", "الجنّة")], title="طريقُ الصادق", dur=10,
         stop=Q("إلى أينَ يدلُّ البِرّ؟", ["إلى الجنّة", "إلى النار"], 0, id="g2is1-sidq-f3")),
    I("teacher", "والصادق بيحبّه الله ورسوله صلّى الله عليه وسلّم، وبيحبّوه الناس، وبيدخل الجنّة.", "cards",
      items=cards(("💚", "يحبُّه اللهُ ورسولُه ﷺ"), ("🤝", "يحبُّه الناس"), ("🌳", "يدخلُ الجنّة")), cols=3, title="أهمّيّةُ الصدق", dur=11),
    B("teacher", "والصدق ضدّه الكذب، والخير ضدّه الشرّ.",
      ["الصِّدقُ ✕ الكذب", "الخيرُ ✕ الشرّ"], e="↔️", cam="wide"),
    S("class", "boy", "مِس، ولو بمزح، بقدر أكذب؟", p="boy:think"),
    S("class", "teacher", "لا. المسلم بيصدق حتّى لو بمزح. ومنختار أصحاب صادقين.", p="teacher:point", card=("😊", "أصدقُ حتّى وأنا أمزح")),
    S("home", "boy", "ماما، بكرة بستأذن، ومنروح سوا نزور زميلي.", p="boy:cheer", cam="wide"),
    S("home", "mom", "اتّفقنا يا صادق!", p="mom:cheer", card=("💗", "أقولُ الحقيقةَ دائماً")),
], practice=ip2(keep=("الْحَدِيثُ الشَّرِيفُ",), add=[
    choice("g2is1-sidq-p1", "الصدقُ ضدُّ:", ["الكذب", "الخير"]),
    tf("g2is1-sidq-p2", "أختارُ أصدقاءَ صادقين", True),
]))


# ------------------------------------------------------------------ u4-03 a clean home: «يومُ التنظيفِ الكبير»
# Friday is cleaning day, but Shaimaa and her brother sit in front of the TV while their parents clean; Dad calls them
# and they get up to help. In class: Islam and the cleanliness of body, clothes and place, the saying about the yards,
# its rewards, cousin Faisal's muddy shoes, Aisha's words about the Prophet ﷺ mending his sandal and working at home,
# the daily tasks, «إنّ الله جميل يحبّ الجمال», germs. Shaimaa's room is tidy and the house shines.
F(T + "u4-03-clean.json", "يومُ التنظيفِ الكبير", [
    S("home", "mom", "اليوم الجمعة: يوم التنظيف الكبير! مين بيساعد؟", p="mom:hold", cam="wide", card=("🧹", "يومُ التنظيفِ الكبير")),
    S("home", "girl", "شوي يا ماما، أنا وأخوي بنتفرّج عالتلفاز.", p="girl:idle"),
    S("home", "dad", "يا شيماء، إحنا بننظّف، وإنتو قاعدين؟", p="dad:point"),
    S("home", "boy", "معك حق بابا! يلّا نساعد.", p="boy:cheer", card=("🤝", "أساعدُ والديّ"),
      stop=Q("ماذا يفعلُ الأبناءُ حينَ ينظّفُ الوالدانِ البيت؟", ["يساعدونَهما", "يشاهدونَ التلفاز"], 0, id="g2is1-clean-f1")),
    I("teacher", "الإسلام دين النظافة: نظافة الجسم، والملابس، والمكان.", "cards",
      items=cards(("🚿", "نظافةُ الجسم"), ("👕", "نظافةُ الملابس"), ("🏠", "نظافةُ المكان")), cols=3, title="الإسلامُ دينُ النظافة", dur=9),
    had("teacher", "والنبي صلّى الله عليه وسلّم قال: نظّفوا أفنيتكم. والأفنية يعني ساحات البيوت.",
        "نظّفوا أفنيتَكم", src="رواه الترمذيّ", hl=["نظّفوا", "أفنيتَكم"], dur=10,
        stop=Q("معنى «أفنيتَكم»:", ["ساحاتُ بيوتِكم", "ملابسُكم"], 0, id="g2is1-clean-f2")),
    B("teacher", "ولمّا ننظّف بيوتنا: منكسب الصحّة، والأجر، ورضا الله.",
      ["الصحّة", "الأجرُ والثواب", "رضا اللهِ تعالى"], e="✨", cam="wide"),
    S("home", "boy", "يا فيصل! فتت عالبيت بصبّاطك الوسخان، وصار في طين عالأرض!", p="boy:point"),
    S("home", "mom", "يا فيصل حبيبي، نظّف حذاءك قبل ما تفوت.", p="mom:point", card=("👟", "أنظّفُ حذائي قبلَ الدخول")),
    had("teacher", "وسألوا السيّدة عائشة رضي الله عنها: النبي صلّى الله عليه وسلّم كان يشتغل ببيته؟ قالت: نعم، كان يخصف نعله، يعني يصلّح حذاءه، ويخيط ثوبه.",
        "نعم، كانَ رسولُ اللهِ ﷺ يخصفُ نعلَه، ويخيطُ ثوبَه، ويعملُ في بيتِهِ كما يعملُ أحدُكم في بيتِه", head="قالتِ السيّدةُ عائشةُ رضيَ اللهُ عنها",
        hl=["يخصفُ نعلَه", "يخيطُ ثوبَه"], dur=15,
        stop=Q("معنى «يخصفُ نعلَه»:", ["يصلحُ حذاءَه", "يغسلُ يديه"], 0, id="g2is1-clean-f3")),
    house("teacher", "وإحنا كمان منشتغل ببيتنا: بنرتّب السرير، ومنفتح الشبّاك للهوا، ومنمسح الغبار، ومنغسل الصحون، ومنجمع ورق الشجر من الساحة.",
          [(1, "🛏️", "أرتّبُ سريري"), (1, "🪟", "أفتحُ النافذةَ للتهوية"), (2, "🧹", "أمسحُ الغبار"), (0, "🍽️", "أغسلُ الصحون"), (3, "🍂", "أجمعُ أوراقَ الشجرِ من الساحة")],
          title="مهامّي في البيت", dur=16),
    had("teacher", "والنبي صلّى الله عليه وسلّم قال: إنّ الله جميل يحبّ الجمال.",
        "إنّ اللهَ جميلٌ يحبُّ الجمال", src="رواه مسلم", hl=["جميلٌ", "الجمال"], dur=8),
    I("teacher", "والوسخ فيه جراثيم صغيرة ما منشوفها، بتسبّب الأمراض. والنظافة بتحمينا.", "cards",
      items=cards(("🦠", "الجراثيمُ تسبّبُ الأمراض"), ("🧼", "النظافةُ تحمينا")), cols=2, title="النظافةُ والصحّة", dur=10),
    S("home", "girl", "خلّصت غرفتي: الألعاب بالصندوق، والملابس بسلّة الغسيل!", p="girl:cheer", cam="wide", card=("🧸", "أرتّبُ غرفتي")),
    S("home", "dad", "بارك الله فيكم! بيتنا صار يلمع.", p="dad:cheer", card=("✨", "بيتي نظيف")),
], practice=ip2(add=[
    choice("g2is1-clean-p1", "ممَّ يحمينا تنظيفُ المنزل؟", ["الأمراض", "المطر"]),
    tf("g2is1-clean-p2", "كانَ رسولُ اللهِ ﷺ يعملُ في بيتِه", True),
]))
