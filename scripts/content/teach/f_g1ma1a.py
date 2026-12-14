"""Grade 1 maths, term 1, units 0-2 (numbers to 10, two-place numbers, counting and comparing): lesson films
(«فيديو الدرس») and the practice after them. Units 3-5 are in f_g1ma1b.py."""
from lib import B as _B, F as _F, M as _M, Q, S, practice, q, say

T1 = "grade1-math-t1/"


def _est(text):
    return 1.4 + len(text.split()) * 0.48


def _need(s):
    """seconds the maths shot needs to play out its animation"""
    k = s["kind"]
    if k == "digit": return 4 + s["n"] * 0.45
    if k == "count": return 2 + s["n"] * 0.55
    if k == "frame": return 2 + s["n"] * 0.4
    if k == "line": return 2.6 + len(s["jumps"]) * 0.9
    if k == "blocks": return 2.8 + (s["n"] // 10) * 0.45 + (s["n"] % 10) * 0.35
    if k == "chart": return 2.4 + len(s["jumps"]) * 1.2
    if k == "seq": return 2.2 + len(s["seq"]["seq"]) * 0.7
    if k == "shapes": return 2.4 + len(s["row"]) * 0.35
    if k == "cmp": return 3 + (s["a"] + s["b"]) * 0.25
    return 4


def M(who, text, scene, dur=None, **k):
    """a maths scene over the set: it stays until its animation has played out"""
    return _M(who, text, scene, dur=dur or max(6, round(_est(text) + 1.5), round(_need(scene) + 0.5)), **k)


def B(who, text, lines, dur=None, **k):
    """a board: the children get time to read its lines too"""
    return _B(who, text, lines, dur=dur or max(7, round(_est(text) + 1.2 * len(lines))), **k)


def F(stem, title, shots, practice=None):
    _F(T1 + stem + ".json", title, shots, practice=practice)


def ids(stem):
    """question-stop and exercise makers whose ids are g1ma1-<stem>-f1, -f2 … and g1ma1-<stem>-p1, -p2 …"""
    c = [0, 0]

    def st(prompt, options, answer=0):
        c[0] += 1
        return Q(prompt, options, answer, id=f"g1ma1-{stem}-f{c[0]}")

    def ex(**k):
        c[1] += 1
        return q(id=f"g1ma1-{stem}-p{c[1]}", **k)
    return st, ex


def _t(text):
    return {"text": text} if text else {}


opts = lambda *xs: [dict(text=str(x)) for x in xs]
digit = lambda n, word, e: dict(kind="digit", n=n, word=word, emoji=e)                       # a numeral drawn, then counted
count = lambda n, e, text=None: dict(kind="count", n=n, emoji=e, **_t(text))                  # pictures popping with a count
frame = lambda n, e=None, text=None: dict(kind="frame", n=n, **({"emoji": e} if e else {}), **_t(text))   # ten-frame(s)
line = lambda lo, hi, start, jumps=(), text=None: dict(kind="line", min=lo, max=hi, start=start, jumps=list(jumps), **_t(text))
pos = lambda e, where, prop, text: dict(kind="pos", emoji=e, where=where, prop=prop, text=text)  # position words
blocks = lambda n: dict(kind="blocks", n=n)                                                   # tens rods and ones cubes
chart = lambda start, jumps, text=None: dict(kind="chart", start=start, jumps=list(jumps), **_t(text))   # the 0-99 chart
seq = lambda s, hide=None, rule=None: dict(kind="seq", seq=dict(seq=list(s), **({"hide": list(hide)} if hide else {}), **({"rule": rule} if rule else {})))
row = lambda items, text=None: dict(kind="shapes", row=[dict(e=e, size="m") for e in items], **_t(text))
cmp = lambda a, b, e: dict(kind="cmp", a=a, b=b, emoji=e)                                     # small groups compared


# ================================================================== unit 0: الأعداد حتى 10

# ------------------------------------------------------------------ u0-01 position and direction: «وين الدبدوب؟»
# Layan has lost her teddy and the twins search the house. In class the owl plays the position game (above, under,
# in front of, behind a box or table), the monkey stands right and left of the tree, arrows and road signs show
# forward, right and left. At home Layan finds the teddy behind the box and Sami walks forward, then right, to fetch it.
st, ex = ids("u0-01-position")
F("u0-01-position", "وين الدبدوب؟", [
    S("home", "girl", "وين دبدوبي؟ كان معي الصبح!", card=("🧸", "وين الدبدوب؟"), p="girl:think", cam="push", at=470),
    S("home", "boy", "مش فوق الكنباية… ولا تحت الطاولة!", p="boy:point"),
    S("home", "mom", "بكرة المعلّمة بتعلّمكم كلمات بتساعدكم تدوّروا.", p="mom:point"),
    B("teacher", "صباح الخير! اليوم منلعب مع البومة لعبة المواقع.",
      ["الْمَوْقِعُ وَالِاتِّجاهُ", "فَوْقَ · تَحْتَ · أَمامَ · خَلْفَ"], e="🦉", p="teacher:wave", cam="wide"),
    M("teacher", "شوفوا: البومة فوق الصندوق.", pos("🦉", "above", "box", "فَوْقَ")),
    M("teacher", "وهلّق البومة تحت الطاولة.", pos("🦉", "under", "table", "تَحْتَ")),
    M("teacher", "البومة قدّام الصندوق. منشوفها كلّها.", pos("🦉", "front", "box", "أَمامَ")),
    M("teacher", "وهون البومة خلف الصندوق. ما منشوف منها إلّا شوي!", pos("🦉", "behind", "box", "خَلْفَ"),
      stop=st("البومةُ لا نرى منها إلّا قليلاً. أينَ هي؟", ["خَلْفَ الصُّندوق", "أَمامَ الصُّندوق", "فَوْقَ الصُّندوق"])),
    B("teacher", "وفي كمان اتّجاهين: اليمين واليسار. السهم بيدلّنا.", ["➡️ إلى الْيَمينِ", "⬅️ إلى الْيَسارِ"], e="🧭"),
    M("teacher", "القرد على يمين الشجرة.", pos("🐒", "right", "tree", "يَمينَ الشَّجَرَةِ")),
    M("teacher", "وهلّق القرد على يسار الشجرة.", pos("🐒", "left", "tree", "يَسارَ الشَّجَرَةِ"),
      stop=st("أينَ القردُ الآن؟", ["على يَسارِ الشَّجرة", "على يَمينِ الشَّجرة", "فَوْقَ الشَّجرة"])),
    S("class", "boy", "يا مِس، وإشارات الشارع كمان بتقلّنا لوين نروح!", p="boy:point"),
    B("teacher", "صح! هاي لقدّام، وهاي لليمين، وهاي لليسار.", ["⬆️ إلى الْأَمامِ", "↱ إلى الْيَمينِ", "↰ إلى الْيَسارِ"], e="🚦",
      stop=st("الإشارةُ ⬆ تدلُّ على الاتّجاه:", ["إلى الأمام", "إلى اليمين", "إلى اليسار"])),
    B("teacher", "تذكّروا: الكتاب فوق الطاولة، والشنطة تحتها. وبنمشي لقدّام، ولليمين، ولليسار.",
      ["📘 فَوْقَ الطّاوِلَةِ · 🎒 تَحْتَها", "أَمامَ · خَلْفَ · يَمينَ · يَسارَ"], e="⭐"),
    S("home", "girl", "ماما! لقيته! الدبدوب كان خلف الصندوق.", card=("🧸", "خَلْفَ الصُّندوق"), p="girl:cheer"),
    S("home", "boy", "وأنا بمشي لقدّام، وبعدين لليمين، وبجيبه!", p="boy:cheer girl:cheer"),
], practice=practice(add=[
    say("وَيْنَ الدَّبْدوبُ؟", "أُحدّدُ الموقعَ، ثمّ الاتّجاه.", "🧸"),
    ex(type="position", prompt="أين الدبدوب بالنسبة إلى الصندوق؟", scene="box", emoji="🧸", answer="behind"),
    ex(type="choice", answer=0, prompt="القردُ يتّجهُ ⬅️. إلى أين يتّجه؟", options=opts("إلى اليسار", "إلى اليمين")),
]))


# ------------------------------------------------------------------ u0-02 numbers 1, 2, 3: «العدسة السحريّة»
# In the park Dad gives the twins a magnifying glass: one ladybird, two bees, three butterflies. In class the teacher
# draws 1, 2 and 3 with their words, counts them, fills the ten-frame, shows how to trace and read them in order.
# Back in the park Layan writes the three numbers in her notebook.
st, ex = ids("u0-02-numbers-1-3")
F("u0-02-numbers-1-3", "العدسة السحريّة", [
    S("park", "dad", "خدوا العدسة! مين بيلاقي حشرات بالحديقة؟", card=("🔍", "العدسة"), cam="wide"),
    S("park", "girl", "شوفوا! دعسوقة وحدة على الورقة.", card=("🐞", "1"), p="girl:point"),
    S("park", "boy", "وأنا شايف نحلتين، وتلات فراشات!", card=[("🐝", "2"), ("🦋", "3")], p="boy:cheer"),
    S("park", "dad", "حلو! بس كيف منكتب هالأعداد؟", p="dad:point",
      stop=st("كم فراشةً رأى سامي؟", [3, 2, 1])),
    B("teacher", "صباح الخير! اليوم منتعلّم الأعداد: واحد، اتنين، تلاتة.", ["1 ، 2 ، 3", "واحِدٌ · اثْنانِ · ثَلاثَةٌ"],
      e="🔢", p="teacher:wave", cam="wide"),
    M("teacher", "هاد العدد واحد. منعدّ: واحد.", digit(1, "واحد", "🐞")),
    M("teacher", "وهاد العدد اتنين. منعدّ: واحد، اتنين.", digit(2, "اثنان", "🐝")),
    M("teacher", "وهاد العدد تلاتة: واحد، اتنين، تلاتة.", digit(3, "ثلاثة", "🦋")),
    M("teacher", "بإطار العشرة منحطّ كل نقطة بمربّع. هون في…", frame(3),
      stop=st("كم نقطةً في إطارِ العشرة؟", [3, 2, 1])),
    S("class", "girl", "يا مِس، كيف منكتب الاتنين؟", p="girl:think"),
    B("teacher", "منمرّر القلم على العدد على مهلنا، ومنقرأه.", ["✏️ 1   2   3", "أُمَرِّرُ قَلَمي عَلى الْعَدَدِ"], e="✍️"),
    M("teacher", "ومنقرأ الأعداد بالترتيب: واحد، اتنين، تلاتة.", seq([1, 2, 3]), title="1 ، 2 ، 3",
      stop=st("أينَ العددُ ثلاثة؟", ["3", "1", "2"])),
    S("park", "girl", "كتبت بدفتري: 1 دعسوقة، 2 نحلة، 3 فراشات.", card=[("🐞", "1"), ("🐝", "2"), ("🦋", "3")], p="girl:cheer"),
    S("park", "dad", "يا سلام! عدّيتي، وقريتي، وكتبتي.", p="dad:cheer girl:cheer boy:cheer"),
], practice=practice(add=[
    say("الْعَدَسَةُ السِّحْرِيَّةُ", "أعدُّ الحشراتِ، ثمّ أختارُ العدد.", "🔍"),
    ex(type="count", prompt="كم دعسوقة؟", emoji="🐞", n=2, options=[2, 1, 3], latin=True),
]))


# ------------------------------------------------------------------ u0-03 numbers 4 and 5: «ورد لماما»
# At the flower shop Layan picks four red roses and Sami five yellow daisies. In class: 4 and 5 drawn and counted,
# five is one more than four, the ten-frame (five fills the first row), tracing and reading, an apple on each of five
# leaves. At home Mum counts her flowers.
st, ex = ids("u0-03-numbers-4-5")
F("u0-03-numbers-4-5", "ورد لماما", [
    S("shop", "seller", "أهلين! بدكم ورد لماما؟", card=("💐", "ورد"), cam="wide"),
    S("shop", "girl", "بدّي ورد أحمر: واحد، اتنين، تلاتة، أربعة.", card=("🌹", "4"), p="girl:point"),
    S("shop", "boy", "وأنا أخدت ورد أصفر… كم صار معي؟", card=("🌼", "🌼🌼🌼🌼🌼"), p="boy:think"),
    S("shop", "seller", "عدّه منيح يا سامي!", p="seller:point",
      stop=st("كم زهرةً صفراءَ مع سامي؟ 🌼🌼🌼🌼🌼", [5, 4, 3])),
    B("teacher", "صباح الخير! اليوم منتعلّم عددين: أربعة وخمسة.", ["4 ، 5", "أَرْبَعَةٌ · خَمْسَةٌ"], e="🌷", p="teacher:wave", cam="wide"),
    M("teacher", "هاد العدد أربعة. منعدّ: واحد، اتنين، تلاتة، أربعة.", digit(4, "أربعة", "🌹")),
    M("teacher", "وهاد العدد خمسة: واحد، اتنين، تلاتة، أربعة، خمسة.", digit(5, "خمسة", "🌼")),
    S("class", "boy", "الخمسة أكتر من الأربعة بواحد!", p="boy:cheer"),
    M("teacher", "بإطار العشرة: أربع نقاط، وفي مربّع فاضي بالصفّ.", frame(4),
      stop=st("كم نقطةً في الإطار؟", [4, 5, 3])),
    M("teacher", "ولمّا نزيد وحدة بتصير خمسة: الصفّ الأوّل امتلى!", frame(5)),
    B("teacher", "منكتب الأربعة والخمسة: منمرّر القلم على العدد، ومنقرأه.", ["✏️ 4   5", "أَرْبَعَةٌ ، خَمْسَةٌ"], e="✍️"),
    B("teacher", "عندي خمس ورقات، وبدّي أحطّ تفّاحة على كل ورقة.", ["📄 📄 📄 📄 📄", "🍏 عَلى كُلِّ وَرَقَةٍ"], e="🍏",
      stop=st("كم تفاحةً نحتاجُ لنضعَ تفاحةً على كلِّ ورقة من الأوراقِ الخمس؟", [5, 4, 1])),
    S("home", "girl", "ماما! جبنالك أربع وردات حمر، وخمسة صفر.", card=[("🌹", "4"), ("🌼", "5")], p="girl:cheer"),
    S("home", "mom", "يسلموا! أربعة… وخمسة. شاطرين!", p="mom:cheer girl:cheer boy:cheer"),
], practice=practice(add=[
    say("وَرْدٌ لِماما", "أعدُّ الورد، ثمّ أختارُ العدد.", "💐"),
    ex(type="count", prompt="كم وردة؟", emoji="🌹", n=4, options=[4, 5, 3], latin=True),
]))


# ------------------------------------------------------------------ u0-04 zero: «بطّات البحيرة»
# Three ducks swim on the park pond and leave one by one until none is left. In class: three birds leave the cage
# one by one, the empty cage has zero birds and 0 is written; an empty basket holds zero apples; take everything out to
# make zero; writing 0. The ducks come back.
st, ex = ids("u0-04-zero")
F("u0-04-zero", "بطّات البحيرة", [
    S("park", "dad", "شوفوا البحيرة: فيها تلات بطّات.", card=("🦆", "3"), cam="wide"),
    S("park", "girl", "بطّة سبحت بعيد… ضلّ اتنين.", card=("🦆", "2"), p="girl:point"),
    S("park", "boy", "وكمان وحدة راحت… ضلّت وحدة بس!", card=("🦆", "1"), p="boy:point"),
    S("park", "dad", "وهلّق راحت الأخيرة. كم بطّة ضلّ؟", p="dad:point",
      stop=st("كم بطّةً بقيت في البحيرة؟", [0, 1, 3])),
    S("park", "girl", "ولا وحدة! شو منسمّي هالعدد؟", p="girl:think"),
    B("teacher", "صباح الخير! لمّا ما يكون في ولا إشي، منقول: صفر.", ["الصِّفْرُ = لا شَيْءَ", "0"], e="0️⃣", p="teacher:wave", cam="wide"),
    M("teacher", "بالقفص تلات عصافير.", count(3, "🐦")),
    M("teacher", "طار عصفور، ضلّ عصفورين. وطار كمان واحد…", count(1, "🐦", "1")),
    M("teacher", "وطار الأخير. القفص فاضي: عدد العصافير صفر، ومنكتبه هيك.", digit(0, "صفر", "🐦")),
    S("class", "boy", "يعني السلّة الفاضية فيها صفر تفّاحات!", p="boy:cheer",
      stop=st("كم تفاحةً في السلّةِ الفارغة؟", [0, 1, 10])),
    B("teacher", "بالكاسة تلات أقلام. شو منعمل ليصير عددهم صفر؟", ["✏️✏️✏️ في الْكَأْسِ", "كَيْفَ يُصْبِحُ الْعَدَدُ صِفْراً؟"], e="🥤"),
    S("class", "girl", "منطلّع الأقلام كلّها!", p="girl:point",
      stop=st("في الكأسِ 3 أقلام. كيف يصبحُ عددُها صفراً؟", ["أُخرِجُ الأقلامَ كلَّها", "أُخرِجُ قلماً واحداً", "أضعُ قلماً آخر"])),
    B("teacher", "ومنكتب الصفر: دائرة صغيرة مسكّرة.", ["✏️ 0", "صِفْرٌ"], e="✍️"),
    S("park", "boy", "بابا! رجعوا البطّات: تلاتة!", card=("🦆", "3"), p="boy:cheer"),
    S("park", "dad", "وإذا راحوا كلّهم، بنعرف: صفر بطّات.", p="dad:cheer girl:cheer boy:cheer"),
], practice=practice(add=[
    say("بَطّاتُ الْبُحَيْرَةِ", "الصفرُ يعني: لا شيء.", "🦆"),
    ex(type="count", prompt="كم بطّةً في البحيرةِ الفارغة؟", emoji="🦆", n=0, options=[0, 1, 2], latin=True),
]))


# ------------------------------------------------------------------ u0-05 numbers 6, 7, 8: «موقف السيّارات»
# In the car park the twins count six red cars and seven blue ones, and the taxis are many. In class: 6, 7 and 8
# drawn and counted, the ten-frame (five and one, five and two, five and three), tracing and reading, completing a
# drawing to six faces. On the street Sami counts eight taxis.
st, ex = ids("u0-05-numbers-6-8")
F("u0-05-numbers-6-8", "موقف السيّارات", [
    S("street", "dad", "شوفوا موقف السيّارات! بتقدروا تعدّوا الحمرا؟", card=("🅿️", "موقف"), cam="wide"),
    S("street", "girl", "واحد، اتنين، تلاتة، أربعة، خمسة، ستّة! ستّ سيّارات حمرا.", card=("🚗", "6"), p="girl:point"),
    S("street", "boy", "والزرقا سبعة، والتاكسيات… كتير!", card=[("🚙", "7"), ("🚕", "؟")], p="boy:think"),
    B("teacher", "صباح الخير! اليوم الأعداد: ستّة، سبعة، تمانية.", ["6 ، 7 ، 8", "سِتَّةٌ · سَبْعَةٌ · ثَمانِيَةٌ"], e="🚗", p="teacher:wave", cam="wide"),
    M("teacher", "هاد العدد ستّة. عدّوا معي النجوم لستّة.", digit(6, "ستة", "⭐")),
    M("teacher", "وهاد سبعة: بعد الستّة بيجي سبعة.", digit(7, "سبعة", "⭐")),
    M("teacher", "وهاد تمانية. عدّوا: … ستّة، سبعة، تمانية!", digit(8, "ثمانية", "⭐")),
    M("teacher", "بإطار العشرة: خمسة بالصفّ الأوّل، وواحد بالتاني. هاي ستّة.", frame(6)),
    M("teacher", "وهون: خمسة بالصفّ الأوّل، وتلاتة بالتاني.", frame(8),
      stop=st("كم نقطةً في الإطار؟", [8, 7, 6])),
    S("class", "girl", "والسبعة: خمسة واتنين!", p="girl:cheer",
      stop=st("سبعةٌ في إطارِ العشرة: 5 في الصفِّ الأوّل، وكم في الصفِّ الثاني؟", [2, 1, 3])),
    B("teacher", "منكتب ستّة وسبعة وتمانية، ومنقرأها بالترتيب.", ["✏️ 6   7   8", "سِتَّةٌ ، سَبْعَةٌ ، ثَمانِيَةٌ"], e="✍️"),
    B("teacher", "رسمت أربع وجوه، وبدّي يصيروا ستّة. كم وجه برسم كمان؟", ["🙂 🙂 🙂 🙂", "أُكْمِلُ إلى 6"], e="🙂",
      stop=st("كم وجهاً أرسمُ ليصبحَ عددُ الوجوهِ 6؟", [2, 1, 3])),
    S("street", "boy", "بابا، عدّيت التاكسيات: تمانية!", card=("🚕", "8"), p="boy:cheer"),
    S("street", "dad", "ستّة حمرا، وسبعة زرقا، وتمانية تاكسي. شاطرين!", p="dad:cheer girl:cheer boy:cheer"),
], practice=practice(add=[
    say("مَوْقِفُ السَّيّاراتِ", "أعدُّ السيّارات، ثمّ أختارُ العدد.", "🅿️"),
    ex(type="count", prompt="كم سيّارة أجرة؟", emoji="🚕", n=8, options=[8, 7, 6], latin=True),
    ex(type="order", prompt="رتّبِ الأعدادَ من الأصغرِ إلى الأكبر", items=["6", "7", "8"]),
]))


# ------------------------------------------------------------------ u0-06 numbers 9 and 10: «سمكة جديدة»
# Dad brings a new fish for the aquarium that holds nine fish. In class: 9 and 10 drawn and counted (10 is written
# with two digits), the ten-frame with one empty box, then full; ten fingers; the missing numbers 6 … 10; tracing and
# reading. At home the aquarium has ten fish: nine and one more.
st, ex = ids("u0-06-numbers-9-10")
F("u0-06-numbers-9-10", "سمكة جديدة", [
    S("home", "dad", "جبتلكم سمكة جديدة للحوض!", card=("🐠", "سمكة جديدة"), cam="wide"),
    S("home", "girl", "قبل ما نحطّها، خلّيني أعدّ… تسعة. بالحوض تسع سمكات.", card=("🐟", "9"), p="girl:point"),
    S("home", "boy", "وهلّق مع الجديدة؟", p="boy:think",
      stop=st("في الحوضِ 9 سمكات، وأضفنا سمكةً واحدة. كم صارت؟", [10, 9, 8])),
    B("teacher", "صباح الخير! اليوم العددين: تسعة وعشرة.", ["9 ، 10", "تِسْعَةٌ · عَشَرَةٌ"], e="🐟", p="teacher:wave", cam="wide"),
    M("teacher", "هاد العدد تسعة. عدّوا السمكات معي.", digit(9, "تسعة", "🐟")),
    M("teacher", "وهاد عشرة. العشرة منكتبها برقمين: واحد وصفر.", digit(10, "عشرة", "🐠")),
    M("teacher", "بإطار العشرة: تسعة… في مربّع واحد فاضي.", frame(9)),
    M("teacher", "وعشرة: الإطار كلّه مليان!", frame(10),
      stop=st("إطارُ العشرة كلُّه ممتلئ. كم نقطةً فيه؟", [10, 9, 5])),
    S("class", "girl", "وأصابع إيديّ عشرة كمان!", p="girl:cheer"),
    M("teacher", "وفي عدد ضايع: ستّة، سبعة، تمانية… شو بعدها؟", seq([6, 7, 8, 9, 10], hide=[3]), title="أَجِدُ الْعَدَدَ الْمَفْقودَ",
      stop=st("6 ، 7 ، 8 ، ؟ ، 10", [9, 5, 7])),
    B("teacher", "منكتب تسعة وعشرة: منمرّر القلم، ومنقرأ بصوت عالي.", ["✏️ 9   10", "تِسْعَةٌ ، عَشَرَةٌ"], e="✍️"),
    S("home", "boy", "عدّيت: عشر سمكات بالحوض!", card=("🐠", "10"), p="boy:cheer"),
    S("home", "mom", "صح! عشرة يعني تسعة وزيادة واحد.", p="mom:cheer girl:cheer boy:cheer"),
], practice=practice(add=[
    say("سَمَكَةٌ جَديدَةٌ", "أعدُّ السمكات، ثمّ أكملُ الأعداد.", "🐠"),
    ex(type="count", prompt="كم سمكة؟", emoji="🐟", n=9, options=[9, 10, 8], latin=True),
    ex(type="missing", prompt="أكملِ الأعداد", seq=[5, 6, 7, 8, 9, 10], hide=[1, 4]),
]))


# ------------------------------------------------------------------ u0-07 ordinal numbers: «مزرعة سامي»
# Sami lines up his toy animals at the barn door: which one goes in first? In class: first to tenth along a line of
# children, the ordinal number tells the place in a line, before the fifth comes the fourth, Lana's mistake (the
# first is the nearest to the flower). At home the animals go in one by one.
st, ex = ids("u0-07-ordinal")
F("u0-07-ordinal", "مزرعة سامي", [
    S("home", "boy", "عملت مزرعة! الحيوانات واقفة بالدور قدّام باب الحظيرة.", card=[("🚪", "الباب"), ("🐄", "؟"), ("🐑", "؟"), ("🐴", "؟")], cam="wide"),
    S("home", "girl", "مين أوّل واحد بيفوت؟", p="girl:think"),
    S("home", "dad", "الأوّل هو الأقرب للباب.", p="dad:point",
      stop=st("🚪 🐄 🐑 🐴 — مَن الأوّل؟", ["🐄 البقرة", "🐑 الخروف", "🐴 الحصان"])),
    B("teacher", "صباح الخير! العدد الترتيبي بيقلّنا وين مكان الإشي بالصفّ.", ["الْعَدُّ التَّرْتيبِيُّ", "الْأَوَّلُ ، الثّاني ، الثّالِثُ …"],
      e="🚌", p="teacher:wave", cam="wide"),
    M("teacher", "شوفوا الصفّ: الأوّل، التاني، التالت.", row(["🧒", "👧", "👦"], "الْأَوَّلُ · الثّاني · الثّالِثُ")),
    M("teacher", "الرابع، الخامس، السادس، السابع.", row(["👧", "🧒", "👦", "👧"], "الرّابِعُ · الْخامِسُ · السّادِسُ · السّابِعُ")),
    M("teacher", "التامن، التاسع، العاشر.", row(["🧒", "👦", "👧"], "الثّامِنُ · التّاسِعُ · الْعاشِرُ"),
      stop=st("مَن يأتي بعدَ الأوّلِ مباشرة؟", ["الثاني", "الثالث", "العاشر"])),
    B("teacher", "واللي قبل الخامس مباشرة؟ الرابع!", ["… الرّابِعُ ، الْخامِسُ …"], e="🔢",
      stop=st("ما ترتيبُ الذي يقعُ بعدَ الخامسِ مباشرة؟", ["السادس", "الرابع", "الثالث"])),
    B("teacher", "لانا لازم تحوّط الفراشة الأولى. حوّطت الفراشة الأبعد عن الزهرة!", ["🌸 🦋 🦋 🦋 🦋 🦋", "أَيْنَ الْأُولى؟"], e="🔎"),
    S("class", "girl", "غلط! الأولى هي الأقرب للزهرة.", p="girl:point"),
    B("teacher", "تذكّروا: منبدأ العدّ من الأقرب للبداية: الأوّل، التاني… لحدّ العاشر.", ["الْأَوَّلُ = الْأَقْرَبُ إلى الْبِدايَةِ"], e="⭐"),
    M("dad", "عدّوا من الباب: البقرة الأولى، الخروف التاني، الحصان التالت…",
      row(["🚪", "🐄", "🐑", "🐴", "🦆", "🐐", "🐇", "🐥", "🐓", "🐘", "🐝"]), set="home",
      stop=st("🚪 🐄 🐑 🐴 🦆 — ما ترتيبُ الحصان؟", ["الثالث", "الثاني", "الرابع"])),
    S("home", "boy", "والنحلة آخر وحدة: العاشرة!", card=("🐝", "الْعاشِرُ"), p="boy:cheer"),
    S("home", "dad", "صح! وكل الحيوانات فاتت بالترتيب.", p="dad:cheer girl:cheer boy:cheer"),
], practice=practice(add=[
    say("مَزْرَعَةُ سامي", "الأوّلُ هو الأقربُ إلى الباب.", "🚪"),
    ex(type="choice", answer=0, prompt="🚪 🐄 🐑 🐴 🦆 🐐 — أيّ حيوانٍ هو الخامس؟", options=opts("🐐", "🦆", "🐴")),
]))


# ------------------------------------------------------------------ u0-08 game, number train: «قطار الأعداد»
# In class the teacher sets up the game: a train of carriages numbered 0 to 10; draw a card, read its number aloud,
# find it on the train and colour the carriage. The twins draw seven, zero, eight and ten, and find a missing carriage.
st, ex = ids("u0-08-game-train")
F("u0-08-game-train", "قطار الأعداد", [
    B("teacher", "اليوم منلعب «قطار الأعداد»! القطار فيه عربات، وعلى كل عربة عدد.", ["🚂 قِطارُ الْأَعْدادِ", "0 ، 1 ، 2 … 10"],
      e="🚂", p="teacher:wave", cam="wide"),
    M("teacher", "العربات بالترتيب من صفر لعشرة. عدّوا معي!", line(0, 10, 0, [1] * 10)),
    B("teacher", "منسحب بطاقة، منقرأ العدد بصوت عالي، ومندوّر عليه بالقطار ومنلوّن عربته.",
      ["① أَسْحَبُ بِطاقَةً", "② أَقْرَأُ الْعَدَدَ", "③ أَجِدُهُ في الْقِطارِ"], e="🎴"),
    S("class", "girl", "سحبت: سبعة!", card=("🎴", "سبعة"), p="girl:point"),
    S("class", "boy", "سبعة هي العربة اللي بعد الستّة!", p="boy:point",
      stop=st("البطاقة: سبعة. أيُّ عربةٍ ألوّن؟", ["🚃 7", "🚃 1", "🚃 10"])),
    S("class", "boy", "دوري: صفر! وين الصفر؟", card=("🎴", "صفر"), p="boy:think"),
    S("class", "girl", "الصفر أوّل عربة، قبل الواحد.", p="girl:point",
      stop=st("البطاقة: صفر. أيُّ عربةٍ ألوّن؟", ["🚃 0", "🚃 6", "🚃 8"])),
    S("class", "girl", "سحبت تمانية.", card=("🎴", "ثمانية")),
    M("teacher", "شوفوا الخطّ: التمانية بعد السبعة وقبل التسعة.", line(0, 10, 8, text="8")),
    S("class", "boy", "وأنا: عشرة! آخر عربة.", card=("🎴", "عشرة"), p="boy:cheer",
      stop=st("أيُّ عربةٍ هي الأخيرة في القطار؟", ["🚃 10", "🚃 9", "🚃 0"])),
    M("teacher", "وإذا عربة رقمها ممحي؟ منعرفه من اللي قبلها واللي بعدها.", seq([0, 1, 2, 3, 4, 5], hide=[2]), title="أَيُّ عَرَبَةٍ؟",
      stop=st("0 ، 1 ، ؟ ، 3", [2, 4, 1])),
    B("teacher", "برافو! كل ما لوّنتوا عربة، قرّبتوا من نهاية اللعبة.", ["🚃 نُلَوِّنُ الْقِطارَ كُلَّهُ"], e="🎉"),
    S("class", "girl", "لوّنّا القطار كلّه من صفر لعشرة!", p="girl:cheer boy:cheer"),
], practice=practice())


# ------------------------------------------------------------------ u0-09 unit review: «لعبة الكنز»
# Mum hides a treasure and each clue brings back one idea of the unit: under the table, counting seven stars, the
# empty box is zero, the full ten-frame, the second in a race, a missing number. In class the teacher sums up.
st, ex = ids("u0-09-unit-test")
F("u0-09-unit-test", "لعبة الكنز", [
    S("home", "mom", "عملتلكم لعبة كنز! كل ورقة فيها سؤال من وحدة الأعداد.", card=("🗺️", "لُعْبَةُ الْكَنْزِ"), cam="wide"),
    S("home", "girl", "الورقة الأولى: وين الهديّة؟", card=("📜", "فوقَ أم تحتَ؟"), p="girl:point"),
    M("mom", "شوفوا: الهديّة تحت الطاولة.", pos("🎁", "under", "table", "تَحْتَ"), set="home",
      stop=st("أينَ الهديّة؟", ["تحتَ الطاولة", "فوقَ الطاولة", "خلفَ الطاولة"])),
    S("home", "boy", "الورقة التانية: عدّوا النجوم!", card=("📜", "كم نجمة؟"), p="boy:point"),
    M("mom", "عدّوا معي النجوم.", count(7, "⭐"), set="home",
      stop=st("كم نجمة؟", [7, 6, 8])),
    S("home", "girl", "التالتة: علبة فاضية! يعني فيها… صفر.", card=("📦", "0"), p="girl:cheer"),
    M("dad", "وهاد إطار العشرة مليان: عشر فراولات.", frame(10, "🍓"), set="home"),
    S("home", "boy", "الرابعة: مين التاني بالسباق؟", card=[("🏁", "النهاية"), ("🐢", "؟"), ("🐇", "؟"), ("🐌", "؟")], p="boy:think",
      stop=st("🏁 🐢 🐇 🐌 — ما ترتيبُ الأرنب؟", ["الثاني", "الأوّل", "الثالث"])),
    M("dad", "والخامسة: في عدد ضايع بالصفّ.", seq([4, 5, 6, 7, 8], hide=[2]), title="أَجِدُ الْعَدَدَ الْمَفْقودَ", set="home",
      stop=st("4 ، 5 ، ؟ ، 7 ، 8", [6, 3, 9])),
    S("home", "girl", "لقينا الكنز! كتاب قصص جديد!", card=("🎁", "📚"), p="girl:cheer boy:cheer"),
    B("teacher", "برافو! بالوحدة التمهيدية تعلّمنا: المواقع، والأعداد من صفر لعشرة، والعدّ الترتيبي.",
      ["فَوْقَ · تَحْتَ · أَمامَ · خَلْفَ · يَمينَ · يَسارَ", "0 ، 1 ، 2 … 10", "الْأَوَّلُ … الْعاشِرُ"], e="🏆", cam="wide", dur=12),
    S("class", "boy", "وجاهزين للاختبار!", p="boy:cheer girl:cheer"),
], practice=practice())


# ================================================================== unit 1: الأعداد ضمن منزلتين

# ------------------------------------------------------------------ u1-01 tens: «عقد الخرز»
# At the bead shop beads come on strings of ten; Layan wants six strings for a necklace for Mum. In class: ten ones
# make one ten (the ten-frame, the rod), four tens are forty, counting in tens to ninety, tens end in zero, seventy
# cubes are seven tens. The seller counts the six strings: sixty beads.
st, ex = ids("u1-01-tens")
F("u1-01-tens", "عقد الخرز", [
    S("shop", "seller", "أهلين! الخرز عندي بخيطان: بكل خيط عشر خرزات.", card=("📿", "10"), cam="wide"),
    S("shop", "girl", "بدّي أعمل عقد لماما. بدّي ستّ خيطان.", card=("📿", "6 خيطان"), p="girl:point"),
    S("shop", "boy", "ستّ خيطان… كم خرزة يعني؟ هيك كتير!", p="boy:think"),
    B("teacher", "صباح الخير! كل عشر آحاد مع بعض منسمّيهم: عشرة.", ["10 آحادٍ = 1 عَشَرَةٌ"], e="🟩", p="teacher:wave", cam="wide"),
    M("teacher", "منعبّي إطار العشرة: عشر مكعّبات. هاي عشرة وحدة.", frame(10, "🟩")),
    M("teacher", "ومنلزقهم عمود واحد: العمود عشرة.", blocks(10)),
    M("teacher", "هاي أربع عشرات. منعدّ بالعشرات: عشرة، عشرين، تلاتين، أربعين.", blocks(40),
      stop=st("4 عشرات = …", [40, 4, 14])),
    B("teacher", "ومنعدّ بالعشرات لحدّ تسعين.", ["10 ، 20 ، 30 ، 40 ، 50", "60 ، 70 ، 80 ، 90"], e="🔢", dur=10),
    S("class", "boy", "كلّهم آخرهم صفر!", p="boy:point",
      stop=st("أيُّ عددٍ من العشرات؟", [50, 15, 5])),
    B("teacher", "سبعين مكعّب: كم عشرة؟ منجمع كل عشرة مع بعض، ومنعدّ المجموعات.", ["70 = ؟ عَشَراتٍ"], e="🧱"),
    S("class", "girl", "سبع عشرات!", p="girl:cheer",
      stop=st("6 خيوط، في كلِّ خيطٍ 10 خرزات. كم خرزة؟", [60, 16, 6])),
    S("shop", "seller", "ستّ خيطان: عشرة، عشرين، تلاتين، أربعين، خمسين، ستّين خرزة.", card=("📿", "60")),
    S("shop", "girl", "يا سلام! عدّيتهم بالعشرات بسرعة.", p="girl:cheer boy:cheer seller:cheer"),
], practice=practice(add=[
    say("عِقْدُ الْخَرَزِ", "أعدُّ بالعشرات.", "📿"),
    ex(type="missing", prompt="أعدُّ بالعشرات", seq=[10, 20, 30, 40, 50, 60], hide=[2, 4]),
    ex(type="number", prompt="9 عشرات = …", answer=90),
]))


# ------------------------------------------------------------------ u1-02 ones and tens: «ملصقات سامي»
# Sami has two sheets of ten stickers and four loose ones. In class: group ten ones into a ten, what is left are ones
# (15 stars: one ten, five left), 38 = 3 tens and 8 ones, count the rods then the loose cubes, a number of 4 tens and
# 6 ones. At home Dad shows Sami's stickers as 24.
st, ex = ids("u1-02-ones-tens")
F("u1-02-ones-tens", "ملصقات سامي", [
    S("home", "boy", "عندي ملصقات: لوحين، بكل لوح عشرة، وأربعة لحالهم.", card=[("📄", "10"), ("📄", "10"), ("⭐", "4")], cam="wide"),
    S("home", "girl", "كم ملصق معك؟", p="girl:think"),
    S("home", "dad", "اسألوا المعلّمة: كيف منعرف العشرات والآحاد.", p="dad:point"),
    B("teacher", "صباح الخير! منجمع كل عشر آحاد بعشرة، واللي بيضلّ لحاله اسمه آحاد.", ["10 آحادٍ = عَشَرَةٌ", "الْباقي = آحادٌ"],
      e="⭐", p="teacher:wave", cam="wide"),
    M("teacher", "عدّوا النجوم: عشرة بالإطار الأوّل… وخمسة ضلّوا.", frame(15, "⭐"),
      stop=st("15 نجمة: كم عشرةً فيها؟", [1, 5, 15])),
    M("teacher", "وهاد العدد تمانية وتلاتين: تلات أعمدة عشرات، وتمان مكعّبات آحاد.", blocks(38)),
    S("class", "boy", "منعدّ الأعمدة: تلاتة. ومنعدّ المكعّبات: تمانية!", p="boy:point",
      stop=st("38 = … عشرات و 8 آحاد", [3, 8, 30])),
    B("teacher", "كيف منعرف؟ منعدّ الأعمدة أوّل، وبعدين المكعّبات اللي لحالها.", ["① أَعُدُّ الْأَعْمِدَةَ: عَشَراتٌ", "② أَعُدُّ الْمُكَعَّباتِ: آحادٌ"], e="🧱"),
    M("teacher", "وهاد: عمود واحد وخمس مكعّبات: خمسطعش.", blocks(15)),
    B("teacher", "لغز: عدد فيه أربع عشرات وستّ آحاد. شو هو؟", ["4 عَشَراتٍ و 6 آحادٍ = ؟"], e="🧩",
      stop=st("4 عشرات و 6 آحاد = …", [46, 64, 10])),
    S("class", "girl", "ستّة وأربعين!", p="girl:cheer"),
    M("dad", "وملصقات سامي: لوحين يعني عشرتين، وأربع آحاد.", blocks(24), set="home"),
    S("home", "boy", "يعني معي أربعة وعشرين ملصق!", p="boy:cheer",
      stop=st("عشرتان و 4 آحاد = …", [24, 42, 6])),
    S("home", "dad", "برافو! العشرات بالألواح، والآحاد لحالها.", p="dad:cheer girl:cheer boy:cheer"),
], practice=practice(add=[
    say("مُلْصَقاتُ سامي", "أعدُّ العشرات، ثمّ الآحاد.", "⭐"),
    ex(type="number", prompt="كم عشرةً في 46؟", answer=4, model=46),
    ex(type="number", prompt="اكتبِ العدد", answer=24, model=24),
]))


# ------------------------------------------------------------------ u1-03 modelling two-place numbers: «عصير الرحلة»
# The class trip needs 36 juice boxes; the shop sells cartons of ten and single boxes. In class: build numbers with
# rods and cubes, the tens digit tells the rods and the ones digit the cubes (73, 49), Salma's mistake (2 rods and
# 3 cubes are 23, not 32). At the shop: three cartons and six boxes.
st, ex = ids("u1-03-modeling")
F("u1-03-modeling", "عصير الرحلة", [
    S("shop", "seller", "العصير عندي بكراتين: بكل كرتونة عشرة، وفي علب لحالها.", card=[("📦", "10"), ("🧃", "1")], cam="wide"),
    S("shop", "boy", "بدنا 36 علبة لرحلة المدرسة. كم كرتونة ناخد؟", card=("🧃", "36"), p="boy:think"),
    S("shop", "girl", "خلّينا نسأل المعلّمة كيف منمثّل العدد.", p="girl:point"),
    B("teacher", "صباح الخير! منمثّل العدد بأعمدة ومكعّبات: العمود عشرة، والمكعّب واحد.", ["▮ عَمودٌ = 10", "▪ مُكَعَّبٌ = 1"],
      e="🧱", p="teacher:wave", cam="wide"),
    M("teacher", "هاد 73: الرقم سبعة بيقلّنا سبع أعمدة، والتلاتة بيقلّنا تلات مكعّبات.", blocks(73)),
    S("class", "girl", "يعني رقم العشرات بيحكيلنا كم عمود!", p="girl:cheer",
      stop=st("كم عموداً نحتاجُ لتمثيلِ 73؟", [7, 3, 73])),
    M("teacher", "وهاد 49: أربع أعمدة، وتسع مكعّبات.", blocks(49),
      stop=st("49: كم مكعّباً منفرداً؟", [9, 4, 13])),
    B("teacher", "سلمى بدها تمثّل 32. عملت عمودين وتلات مكعّبات. صح؟", ["32 ؟", "▮▮  ▪▪▪"], e="🔎"),
    M("teacher", "شوفوا شو طلع معها: عمودين وتلات مكعّبات هاد 23!", blocks(23)),
    S("class", "boy", "لازم تلات أعمدة ومكعّبين!", p="boy:point",
      stop=st("كيف نمثّلُ 32؟", ["3 أعمدة و 2 مكعّبان", "2 عمودان و 3 مكعّبات", "32 عموداً"])),
    M("teacher", "صح: هيك 32.", blocks(32)),
    M("seller", "تلات كراتين، وستّ علب لحالها: 36 علبة!", blocks(36), set="shop"),
    S("shop", "girl", "تلات عشرات وستّ آحاد. صرنا مهندسين!", p="girl:cheer boy:cheer seller:cheer"),
], practice=practice(add=[
    say("عَصيرُ الرِّحْلَةِ", "أبني العددَ بالأعمدةِ والمكعّبات.", "🧃"),
    ex(type="blocks", prompt="كوِّن العدد 36", target=36),
]))


# ------------------------------------------------------------------ u1-04 place value: «بيت رقم 52»
# Dad and the twins look for a friend's house, number 52: why is the 5 worth more than the 2? In class: the number's
# house has the tens place and the ones place (52, 42), each digit's value, the expanded form 42 = 40 + 2, 27 = 20 + 7,
# Omar models 45 with four rods and five cubes. On the street Sami reads 52 = 50 + 2.
st, ex = ids("u1-04-place-value")
F("u1-04-place-value", "بيت رقم 52", [
    S("street", "dad", "بيت صاحبكم رقمه 52. دوّروا عليه!", card=("🏠", "52"), cam="wide"),
    S("street", "girl", "لقيته! على الباب خمسة واتنين.", p="girl:point"),
    S("street", "boy", "بس ليش الخمسة قيمتها أكبر من الاتنين؟", p="boy:think"),
    B("teacher", "صباح الخير! العدد إله بيت فيه منزلتين: منزلة العشرات، ومنزلة الآحاد.", ["الْعَشَراتُ | الْآحادُ", "5 | 2"],
      e="🏠", p="teacher:wave", cam="wide"),
    M("teacher", "52: الخمسة بالعشرات، يعني خمس أعمدة: خمسين. والاتنين بالآحاد: اتنين بس.", blocks(52),
      stop=st("ما قيمةُ الرقمِ 5 في 52؟", [50, 5, 52])),
    M("teacher", "وهاد 42: الأربعة بمنزلة العشرات، قيمتها أربعين. والاتنين قيمته اتنين.", blocks(42)),
    B("teacher", "ومنكتب العدد بالصورة التحليلية: 42 = 40 + 2.", ["42 = 40 + 2", "الصّورَةُ التَّحْليلِيَّةُ"], e="➕"),
    S("class", "girl", "يعني 52 = 50 + 2!", p="girl:cheer",
      stop=st("52 = 50 + …", [2, 5, 20])),
    B("teacher", "و27؟ الاتنين بمنزلة العشرات وقيمته عشرين، والسبعة بالآحاد وقيمتها سبعة.", ["27 = 20 + 7"], e="🔢"),
    B("teacher", "عمر مثّل 45 بأربع أعمدة وخمس مكعّبات. صح ولّا غلط؟", ["▮▮▮▮  ▪▪▪▪▪ = 45 ؟"], e="🔎",
      stop=st("4 عشرات و 5 آحاد = 45", ["صح", "خطأ"])),
    S("class", "boy", "صح! الأربعة عشرات قيمتها أربعين، والخمسة آحاد.", p="boy:point"),
    S("street", "boy", "بابا! بيت 52 يعني خمسين واتنين.", card=("🏠", "52 = 50 + 2"), p="boy:cheer"),
    S("street", "dad", "مضبوط! والخمسة قيمتها أكبر لأنها بمنزلة العشرات.", p="dad:cheer girl:cheer boy:cheer"),
], practice=practice(add=[
    say("بَيْتٌ رَقْمُهُ 52", "أجدُ قيمةَ الرقمِ من منزلتِه.", "🏠"),
    ex(type="choice", answer=0, prompt="ما قيمةُ الرقمِ 7 في 73؟", options=opts("70", "7", "3")),
    ex(type="number", prompt="أكمل", answer=30, expr="37 = ? + 7"),
]))


# ------------------------------------------------------------------ u1-05 reading and writing numbers: «قمصان الملعب»
# On sports day Sami wears 42 and Layan 24: same digits, which is which? In class: read the ones first, then the
# tens (75, 21, 53, 94), 42 and 24 differ by the places, write a number heard in words (79), Ali's mistake (5 tens and
# 8 ones is fifty-eight). Dad calls player 42.
st, ex = ids("u1-05-read-write")
F("u1-05-read-write", "قمصان الملعب", [
    S("park", "dad", "يوم الرياضة! كل لاعب إله رقم على قميصه.", card=[("👕", "42"), ("👕", "24")], cam="wide"),
    S("park", "boy", "رقمي 42. بقراه: أربعة… وعشرين؟", p="boy:think"),
    S("park", "girl", "ورقمي 24. نفس الأرقام! مين الصح؟", p="girl:think"),
    B("teacher", "صباح الخير! لنقرأ عدد من منزلتين: منقرأ الآحاد أوّل، وبعدين العشرات.", ["① الْآحادُ", "② الْعَشَراتُ"],
      e="🔤", p="teacher:wave", cam="wide"),
    M("teacher", "75: الآحاد خمسة، والعشرات سبعين: خمسة وسبعين.", blocks(75)),
    B("teacher", "21 واحد وعشرين، 53 تلاتة وخمسين، 94 أربعة وتسعين.",
      ["21 واحِدٌ وَعِشْرونَ", "53 ثَلاثَةٌ وَخَمْسونَ", "94 أَرْبَعَةٌ وَتِسْعونَ"], e="📖"),
    S("class", "boy", "يعني 42: الآحاد اتنين… اتنين وأربعين!", p="boy:cheer",
      stop=st("كيف نقرأُ العدد 42؟", ["اثنان وأربعون", "أربعة وعشرون", "أربعون"])),
    S("class", "girl", "و24 أربعة وعشرين. الأرقام نفسها، بس منازلها مختلفة.", p="girl:point"),
    B("teacher", "وبالعكس: إذا سمعنا العدد منكتبه بالأرقام. تسعة وسبعين: العشرات سبعة والآحاد تسعة.", ["تِسْعَةٌ وَسَبْعونَ = 79"], e="✏️",
      stop=st("ستّة وثلاثون = …", [36, 63, 9])),
    B("teacher", "علي قال: خمس عشرات وتمان آحاد بتنقرأ خمسة وتمانين. صح؟", ["5 عَشَراتٍ و 8 آحادٍ", "خَمْسَةٌ وَثَمانونَ ؟"], e="🔎"),
    S("class", "girl", "غلط! الآحاد تمانية: تمانية وخمسين.", p="girl:point",
      stop=st("3 عشرات و 7 آحاد تُقرأ:", ["سبعة وثلاثون", "ثلاثة وسبعون"])),
    S("park", "dad", "اللاعب رقم اتنين وأربعين!", card=("👕", "42"), p="dad:point"),
    S("park", "boy", "هاد أنا! الآحاد أوّل، وبعدين العشرات.", p="boy:cheer girl:cheer"),
], practice=practice(add=[
    say("قُمْصانُ الْمَلْعَبِ", "أقرأُ الآحادَ أوّلاً، ثمّ العشرات.", "👕"),
    ex(type="choice", answer=0, prompt="أيُّ عددٍ يُقرأُ «ستّة وعشرون»؟", options=opts("26", "62", "60")),
    ex(type="number", prompt="اكتبْ بالأرقام: واحد وتسعون", answer=91),
]))


# ------------------------------------------------------------------ u1-06 even and odd numbers: «جوز كرز»
# Cherries hang in pairs: Layan's eight make four pairs, Sami's nine leave one alone. In class: model a number with
# cubes and make pairs; nothing left means even (4, 6), one left means odd (3, 9); even numbers end in 0, 2, 4, 6, 8
# and odd ones in 1, 3, 5, 7, 9; a number from 17 to 20. At home: ten cherries are even.
st, ex = ids("u1-06-even-odd")
F("u1-06-even-odd", "جوز كرز", [
    S("home", "mom", "جبتلكم كرز! الكرز بيجي جوز جوز على عود واحد.", card=("🍒", "جوز = 2"), cam="wide"),
    S("home", "girl", "أنا معي تمانية: أربع جوزات، وما ضلّ ولا وحدة لحالها.", card=("🍒", "8"), p="girl:cheer"),
    S("home", "boy", "وأنا معي تسعة… ضلّت كرزة بلا جوز!", card=("🍒", "9"), p="boy:think"),
    B("teacher", "صباح الخير! الأعداد نوعين: زوجية وفردية.", ["الزَّوْجِيُّ: كُلُّهُ أَزْواجٌ", "الْفَرْدِيُّ: يَبْقى واحِدٌ وَحْدَهُ"],
      e="👫", p="teacher:wave", cam="wide"),
    M("teacher", "أربع مكعّبات: منعمل أزواج، اتنين واتنين. ما ضلّ إشي: أربعة زوجي.", row(["🟩🟩", "🟩🟩"], "4 زَوْجِيٌّ")),
    M("teacher", "تلاتة: جوز، وواحد لحاله. تلاتة فردي.", row(["🟥🟥", "🟥"], "3 فَرْدِيٌّ")),
    M("teacher", "وستّة؟ تلات أزواج، وما بيضلّ إشي.", row(["🟦🟦", "🟦🟦", "🟦🟦"], "6 = 3 أَزْواجٍ"),
      stop=st("العدد 6:", ["زوجيّ", "فرديّ"])),
    S("class", "boy", "يعني كرزاتي التسعة: أربع أزواج وواحدة لحالها!", p="boy:point",
      stop=st("العدد 9:", ["فرديّ", "زوجيّ"])),
    B("teacher", "والسرّ بآخر رقم: الزوجي آخره صفر أو اتنين أو أربعة أو ستّة أو تمانية.", ["زَوْجِيٌّ: 0 ، 2 ، 4 ، 6 ، 8", "فَرْدِيٌّ: 1 ، 3 ، 5 ، 7 ، 9"], e="🔑"),
    B("teacher", "اختاروا عدد من 17 لـ20. مثلاً 18: تسع أزواج، يعني زوجي.", ["17 ، 18 ، 19 ، 20", "18 = 9 أَزْواجٍ"], e="🧩"),
    S("class", "girl", "و17: بيضلّ واحد بلا جوز. فردي!", p="girl:cheer",
      stop=st("العدد 17:", ["فرديّ", "زوجيّ"])),
    S("home", "girl", "ماما، صار معي عشر كرزات: خمس أزواج. زوجي!", card=("🍒", "10"), p="girl:cheer"),
    S("home", "mom", "وسامي أكل كرزة، ضلّ معه تمانية: زوجي كمان!", p="mom:cheer girl:cheer boy:cheer"),
], practice=practice(add=[
    say("جَوْزُ كَرَزٍ", "أكوّنُ أزواجاً: هل يبقى واحد؟", "🍒"),
    ex(type="choice", answer=0, prompt="العدد 13: زوجيّ أم فرديّ؟", options=opts("فرديّ", "زوجيّ")),
    ex(type="choice", answer=0, prompt="العدد 20: زوجيّ أم فرديّ؟", options=opts("زوجيّ", "فرديّ")),
]))


# ------------------------------------------------------------------ u1-07 the number chart: «صناديق البريد»
# The building's mailboxes are in rows of ten: theirs is 46, what is beside it and under it? In class: the chart
# 0-99, right adds one and left takes one (74), down adds ten and up takes ten (46), 52 and ten more, filling the
# gaps, Layla's 51 stars and her sister's twenty fewer. The twins find 47 and 56.
st, ex = ids("u1-07-hundred-chart")
F("u1-07-hundred-chart", "صناديق البريد", [
    S("street", "dad", "شوفوا صناديق البريد بالعمارة: مرتّبة صفوف، بكل صفّ عشرة.", card=("📬", "صفوفٌ من 10"), cam="wide"),
    S("street", "girl", "صندوقنا 46. واللي جنبه شو رقمه؟", card=("📬", "46"), p="girl:point"),
    S("street", "boy", "واللي تحته؟ قدّيش رقمه؟", p="boy:think"),
    B("teacher", "صباح الخير! هاي لوحة الأعداد من صفر لـ99. إلها أسرار!", ["لَوْحَةُ الْأَعْدادِ", "0 ← 99"], e="🔢", p="teacher:wave", cam="wide"),
    M("teacher", "على يمين 74: خمسة وسبعين. بيزيد واحد.", chart(74, [1], "74 + 1 = 75")),
    M("teacher", "وعلى يساره: تلاتة وسبعين. بيقلّ واحد.", chart(74, [-1], "74 − 1 = 73"),
      stop=st("العددُ على يسارِ 74:", [73, 75, 64])),
    M("teacher", "وتحت 46: ستّة وخمسين. بيزيد عشرة.", chart(46, [10], "46 + 10 = 56")),
    M("teacher", "وفوقه: ستّة وتلاتين. بيقلّ عشرة.", chart(46, [-10], "46 − 10 = 36"),
      stop=st("العددُ فوقَ 46:", [36, 56, 45])),
    S("class", "girl", "يعني 52 وزيادة عشرة: بننزل صفّ: 62!", p="girl:cheer"),
    M("teacher", "وإذا في مربّعات فاضية؟ منكمّل: 36، 37، 38، 39، 40.", seq([36, 37, 38, 39, 40], hide=[1, 3]), title="أُكْمِلُ"),
    B("teacher", "مع ليلى 51 نجمة، وأختها معها أقلّ بعشرين. منطلع صفّين لفوق.", ["51 ، ثُمَّ صَفّانِ إلى الْأَعْلى"], e="⭐"),
    M("teacher", "51، بعدين 41، بعدين 31.", chart(51, [-10, -10], "31"),
      stop=st("51 ثمّ صفّان إلى الأعلى:", [31, 41, 49])),
    S("street", "girl", "صندوقنا 46، واللي جنبه 47، واللي تحته 56!", card=[("📬", "46"), ("📬", "47"), ("📬", "56")], p="girl:cheer"),
    S("street", "dad", "صح! يمين بيزيد واحد، وتحت بيزيد عشرة.", p="dad:cheer girl:cheer boy:cheer"),
], practice=practice(add=[
    say("صَناديقُ الْبَريدِ", "يمينٌ ويسارٌ: واحد. تحتٌ وفوقٌ: عشرة.", "📬"),
    ex(type="hundred", prompt="المس العددَ الذي تحتَ 46", answer=56, mark=[46]),
    ex(type="hundred", prompt="المس العددَ الذي على يمينِ 46", answer=47, mark=[46]),
]))


# ------------------------------------------------------------------ u1-08 game, help the fisherman: «أساعد الصيّاد»
# The teacher sets up the game: fish in a lake each carry a question; roll the die and answer the question on the fish
# with that number. The twins answer tens in 63, read 85, the model of 47 and the ones in 29.
st, ex = ids("u1-08-game-fisher")
F("u1-08-game-fisher", "أساعد الصيّاد", [
    B("teacher", "اليوم منلعب «أساعد الصيّاد»! بالبحيرة سمكات ملوّنة، وعلى كل سمكة سؤال.", ["🎣 أُساعِدُ الصَّيّادَ", "🐟 عَلى كُلِّ سَمَكَةٍ سُؤالٌ"],
      e="🎣", p="teacher:wave", cam="wide"),
    B("teacher", "منرمي النرد، ومنحلّ سؤال السمكة اللي عليها نفس الرقم. إذا جاوبنا صح، منصطادها.",
      ["🎲 أَرْمي حَجَرَ النَّرْدِ", "🐟 أَحُلُّ سُؤالَ السَّمَكَةِ"], e="🎲"),
    S("class", "boy", "رميت: تلاتة! السمكة تلاتة بتسأل: كم عشرة في 63؟", card=("🐟", "كم عشرة في 63؟"), p="boy:point"),
    M("teacher", "63: ستّ أعمدة، وتلات مكعّبات.", blocks(63),
      stop=st("كم عشرةً في 63؟", [6, 3, 60])),
    S("class", "girl", "دوري: خمسة! السمكة بتقول: اقرأ 85.", card=("🐠", "85"), p="girl:point"),
    S("class", "boy", "الآحاد أوّل: خمسة وتمانين!", p="boy:cheer",
      stop=st("كيف نقرأُ العدد 85؟", ["خمسة وثمانون", "ثمانية وخمسون"])),
    S("class", "girl", "رميت واحد: اكتب العدد اللي بيمثّله النموذج.", card=("🐡", "؟"), p="girl:think"),
    M("teacher", "شوفوا النموذج: أربع أعمدة، وسبع مكعّبات.", blocks(47),
      stop=st("ما العددُ الذي يمثّلُه النموذج؟", [47, 74, 11])),
    S("class", "boy", "السمكة ستّة: كم آحاد في 29؟", card=("🐟", "29"), p="boy:think",
      stop=st("كم آحاداً في 29؟", [9, 2, 29])),
    B("teacher", "برافو يا صيّادين! تذكّروا: العشرات أعمدة، والآحاد مكعّبات، ومنقرأ الآحاد أوّل.",
      ["▮ عَشَراتٌ · ▪ آحادٌ", "أَقْرَأُ الْآحادَ ثُمَّ الْعَشَراتِ"], e="🏆"),
    S("class", "girl", "صدنا كل السمك! يلّا نلعب كمان مرّة.", p="girl:cheer boy:cheer"),
], practice=practice())


# ------------------------------------------------------------------ u1-09 unit review: «عدد اليوم»
# At home Dad plays «number of the day»: the twins say all they know about 54 (tens and ones, 54 = 50 + 4, even,
# the chart around it), count in tens, then 37 (reading, the value of 3, odd). In class the teacher sums up the unit.
st, ex = ids("u1-09-unit-test")
F("u1-09-unit-test", "عدد اليوم", [
    S("home", "dad", "يلّا نلعب «عدد اليوم»! بختار عدد، وانتو بتحكولي كل إشي عنه.", card=("🎯", "عَدَدُ الْيَوْمِ"), cam="wide"),
    S("home", "dad", "عدد اليوم: أربعة وخمسين.", card=("🎯", "54"), p="dad:point"),
    M("dad", "54: خمس أعمدة عشرات، وأربع مكعّبات آحاد.", blocks(54), set="home",
      stop=st("كم عشرةً في 54؟", [5, 4, 50])),
    S("home", "girl", "ومنكتبه: 54 = 50 + 4.", card=("➕", "54 = 50 + 4"), p="girl:point"),
    S("home", "boy", "و54 زوجي، لأنّ آخره أربعة!", p="boy:cheer",
      stop=st("العدد 54:", ["زوجيّ", "فرديّ"])),
    M("mom", "وعلى لوحة الأعداد: تحت 54 منلاقي 64. بيزيد عشرة.", chart(54, [10], "54 + 10 = 64"), set="home"),
    S("home", "mom", "وبالعشرات: عشرة، عشرين، تلاتين… لحدّ تسعين.", card=("🔢", "10 ، 20 ، 30 … 90"), p="mom:point"),
    S("home", "dad", "عدد جديد: 37. اقرأوه.", card=("🎯", "37"), p="dad:point"),
    S("home", "girl", "الآحاد أوّل: سبعة وتلاتين. والتلاتة قيمتها تلاتين.", p="girl:cheer",
      stop=st("ما قيمةُ الرقمِ 3 في 37؟", [30, 3, 7])),
    S("home", "boy", "و37 فردي، بيضلّ واحد بلا جوز.", p="boy:point"),
    B("teacher", "برافو! بالوحدة الأولى تعلّمنا: العشرات والآحاد، والقيمة المنزلية، والقراءة، والزوجي والفردي، ولوحة الأعداد.",
      ["10 آحادٍ = عَشَرَةٌ", "54 = 50 + 4", "أَقْرَأُ الْآحادَ ثُمَّ الْعَشَراتِ"], e="🏆", cam="wide", dur=13),
    S("class", "girl", "جاهزين لاختبار نهاية الوحدة!", p="girl:cheer boy:cheer"),
], practice=practice())


# ================================================================== unit 2: مقارنة الأعداد وترتيبها

# ------------------------------------------------------------------ u2-01 counting on and back: «صفحات القصّة»
# Layan's story book is missing pages after 32. In class: the kangaroo hops on the number line, counting on from 5 to
# 10 (left to right) and back from 40 to 30 (right to left), the rocket countdown, the missing pages 33, 34, 35.
# At home Layan finds the pages.
st, ex = ids("u2-01-count-on-back")
F("u2-01-count-on-back", "صفحات القصّة", [
    S("home", "girl", "ماما! قصّتي ناقصها صفحات!", card=("📖", "30 ، 31 ، 32 ، ؟"), p="girl:think", cam="push", at=470),
    S("home", "mom", "خلّينا نعدّ الصفحات بالترتيب لنعرف شو الناقص.", p="mom:point"),
    S("home", "boy", "بعد 32 بيجي… تلاتة وتلاتين؟", p="boy:think"),
    B("teacher", "صباح الخير! الكنغر بينطّ على خطّ الأعداد: لقدّام منعدّ تصاعدياً، ولورا منعدّ تنازلياً.",
      ["تَصاعُدِيّاً: الْعَدَدُ يَكْبَرُ", "تَنازُلِيّاً: الْعَدَدُ يَصْغُرُ"], e="🦘", p="teacher:wave", cam="wide"),
    M("teacher", "من خمسة لعشرة: ستّة، سبعة، تمانية، تسعة، عشرة. من اليسار لليمين.", line(5, 15, 5, [1] * 5, "5 → 10")),
    S("class", "boy", "كل نطّة بتزيد واحد!", p="boy:cheer",
      stop=st("أعدُّ تصاعديّاً: 5 ، 6 ، 7 ، …", [8, 6, 4])),
    M("teacher", "وهلّق لورا: من أربعين لتلاتين. تسعة وتلاتين، تمانية وتلاتين… لحدّ تلاتين.", line(30, 40, 40, [-1] * 10, "40 → 30")),
    S("class", "girl", "من اليمين لليسار، والعدد بيصغر!", p="girl:point",
      stop=st("أعدُّ تنازليّاً: 40 ، 39 ، 38 ، …", [37, 39, 41])),
    B("teacher", "متل الصاروخ: عشرة، تسعة، تمانية… واحد، انطلق!", ["10 ، 9 ، 8 ، 7 ، 6", "5 ، 4 ، 3 ، 2 ، 1 🚀"], e="🚀"),
    B("teacher", "وصفحات القصّة الناقصة؟ منعدّ تصاعدياً من 32.", ["30 ، 31 ، 32 ، ؟ ، ؟ ، ؟ ، 36"], e="📖"),
    M("teacher", "تلاتة وتلاتين، أربعة وتلاتين، خمسة وتلاتين… وبعدها 36.", seq([30, 31, 32, 33, 34, 35, 36], hide=[3, 4, 5]), title="أَعُدُّ تَصاعُدِيّاً",
      stop=st("30 ، 31 ، 32 ، ؟", [33, 23, 31])),
    S("home", "girl", "لقيت الصفحات: 33، 34، 35!", card=("📖", "33 ، 34 ، 35"), p="girl:cheer"),
    S("home", "mom", "برافو! عدّيتي تصاعدي متل الكنغر.", p="mom:cheer girl:cheer boy:cheer"),
], practice=practice(add=[
    say("صَفَحاتُ الْقِصَّةِ", "أعدُّ تصاعديّاً وتنازليّاً.", "📖"),
    ex(type="missing", prompt="أعدُّ تنازليّاً", seq=[25, 24, 23, 22, 21, 20], hide=[2, 4]),
]))


# ------------------------------------------------------------------ u2-02 skip counting: «ضفدع البركة»
# A frog in the park pond hops from stone 2 to 4 to 6. In class: skip counting on the number line by twos (to 14),
# fives (to 15) and tens (to 20); eyes in twos and fingers in fives; a pattern that grows by ten (23, 33, 43). Back at
# the pond the frog reaches 10 in five hops.
st, ex = ids("u2-02-skip-count")
F("u2-02-skip-count", "ضفدع البركة", [
    S("park", "dad", "شوفوا الضفدع! بينطّ على الحجار، وكل نطّة بتتخطّى حجر.", card=("🐸", "🪨 🪨 🪨"), cam="wide"),
    S("park", "boy", "نطّ على الحجر اتنين، بعدين أربعة، بعدين ستّة!", card=("🐸", "2 ، 4 ، 6"), p="boy:point"),
    S("park", "girl", "يعني ما بيمشي واحد واحد. بينطّ اتنين اتنين!", p="girl:cheer",
      stop=st("الضفدعُ يقفز: 2 ، 4 ، 6 ، …", [8, 7, 10])),
    B("teacher", "صباح الخير! العدّ القفزي: منقفز بالاتنين، أو بالخمسة، أو بالعشرة.", ["بِالِاثْنَيْناتِ", "بِالْخَمْساتِ", "بِالْعَشَراتِ"],
      e="🐸", p="teacher:wave", cam="wide"),
    M("teacher", "بالاتنين: اتنين، أربعة، ستّة، تمانية، عشرة، اتنعش، أربعطعش.", line(0, 14, 0, [2] * 7, "2 ، 4 ، 6 …")),
    M("teacher", "بالخمسة: خمسة، عشرة، خمسطعش. كل قفزة خمس خطوات.", line(0, 15, 0, [5] * 3, "5 ، 10 ، 15"),
      stop=st("5 ، 10 ، 15 ، …", [20, 16, 25])),
    M("teacher", "وبالعشرة: عشرة، عشرين.", line(0, 20, 0, [10, 10], "10 ، 20")),
    S("class", "boy", "يا مِس، العيون منعدّها بالاتنين!", p="boy:point"),
    B("teacher", "صح! تلات أولاد: اتنين، أربعة، ستّة عيون. والإيد خمس أصابع: منعدّها بالخمسة.", ["👀 2 ، 4 ، 6", "🖐️ 5 ، 10 ، 15"], e="👀",
      stop=st("كم إصبعاً في 3 أيادٍ؟ (أعدُّ بالخمسات)", [15, 10, 3])),
    B("teacher", "لغز: 23، 33، 43… شو بعدها؟ الأعداد بتزيد عشرة.", ["23 ، 33 ، 43 ، ؟"], e="🧩",
      stop=st("23 ، 33 ، 43 ، …", [53, 44, 50])),
    S("class", "girl", "53! رقم العشرات بيكبر، والآحاد بيضلّ نفسه.", p="girl:cheer"),
    S("park", "boy", "بابا، الضفدع وصل للحجر عشرة بخمس نطّات!", card=("🐸", "10"), p="boy:cheer"),
    S("park", "dad", "مضبوط: اتنين، أربعة، ستّة، تمانية، عشرة.", p="dad:cheer girl:cheer boy:cheer"),
], practice=practice(add=[
    say("ضِفْدَعُ الْبِرْكَةِ", "أقفزُ بالاثنينات والخمسات والعشرات.", "🐸"),
    ex(type="missing", prompt="أعدُّ بالخمسات", seq=[30, 35, 40, 45, 50], hide=[2, 4]),
    ex(type="missing", prompt="أعدُّ بالاثنينات", seq=[4, 6, 8, 10, 12], hide=[1, 3]),
]))


# ------------------------------------------------------------------ u2-03 before, after and between: «السيّارة الضايعة»
# Sami lines up his toy race cars 14, 15, ?, 17, 18: one is missing. In class: the number after is one more, the
# number before is one less, the number between is in the middle (on the number line: before on the left, after on
# the right), Rami's mistake about 90, between 66 and 68. Sami finds car 16.
st, ex = ids("u2-03-before-after")
F("u2-03-before-after", "السيّارة الضايعة", [
    S("home", "boy", "صفّيت سيّاراتي للسباق، بس في وحدة ضايعة!", card=[("🏎️", "14"), ("🏎️", "15"), ("❓", "؟"), ("🏎️", "17"), ("🏎️", "18")], cam="wide"),
    S("home", "girl", "رقمها بين 15 و17.", p="girl:point",
      stop=st("ما رقمُ السيّارةِ الضائعة؟ 14 ، 15 ، ؟ ، 17", [16, 13, 19])),
    S("home", "dad", "صح. اسألوا المعلّمة عن السابق والتالي.", p="dad:point"),
    B("teacher", "صباح الخير! العدد التالي بيزيد واحد، والسابق بيقلّ واحد، واللي بين عددين بيكون بالنصّ.",
      ["التّالي: يَزيدُ 1", "السّابِقُ: يَقِلُّ 1", "بَيْنَ: في الْوَسَطِ"], e="🏎️", p="teacher:wave", cam="wide"),
    M("teacher", "التالي لـستّطعش: منقفز خطوة لليمين: سبعطعش.", line(10, 20, 16, [1], "التّالي لـ 16 = 17")),
    M("teacher", "والسابق لعشرين: خطوة لليسار: تسعطعش.", line(10, 20, 20, [-1], "السّابِقُ لـ 20 = 19"),
      stop=st("العددُ السابقُ للعدد 20:", [19, 21, 10])),
    M("teacher", "واللي بين إحدعش وتلطّعش: اتنعش، بالنصّ.", line(10, 20, 11, [1, 1], "11 ، 12 ، 13")),
    S("class", "boy", "يعني السابق على اليسار، والتالي على اليمين!", p="boy:cheer"),
    B("teacher", "رامي قال: السابق لـ90 هو 91. صح؟", ["السّابِقُ لِـ 90 = 91 ؟"], e="🔎"),
    S("class", "girl", "غلط! 91 هو التالي. السابق 89.", p="girl:point",
      stop=st("العددُ التالي للعدد 90:", [91, 89, 80])),
    B("teacher", "تمرين: شو العدد اللي بين 66 و68؟", ["66 ، ؟ ، 68"], e="🧩",
      stop=st("66 ، ؟ ، 68", [67, 65, 69])),
    S("home", "boy", "لقيت السيّارة 16 تحت الكنباية!", card=("🏎️", "16"), p="boy:cheer"),
    S("home", "girl", "سابقها 15، وتاليها 17. يلّا السباق!", p="girl:cheer boy:cheer"),
], practice=practice(add=[
    say("السَّيّارَةُ الضّائِعَةُ", "التالي يزيدُ واحداً، والسابقُ يقلُّ واحداً.", "🏎️"),
    ex(type="number", prompt="اكتبِ العددَ التالي", answer=40, expr="39 , ?"),
    ex(type="number", prompt="اكتبِ العددَ السابق", answer=59, expr="? , 60"),
]))


# ------------------------------------------------------------------ u2-04 comparing numbers: «قناني الكلل»
# Sami has 26 marbles and Layan 23: the tens are the same, who has more? In class: the crocodile's mouth opens to the
# bigger number (6 > 3, 2 < 5, 4 = 4), the symbols > < =, compare the tens first and the ones if the tens are equal
# (26 > 23, 57 < 61). At home Layan finds three more marbles and they are equal.
st, ex = ids("u2-04-compare")
F("u2-04-compare", "قناني الكلل", [
    S("home", "boy", "بقنينتي 26 كلّة!", card=("🟢", "26"), p="boy:cheer", cam="push", at=470),
    S("home", "girl", "وأنا معي 23. العشرين نفسها… مين أكتر؟", card=("🔵", "23"), p="girl:think"),
    S("home", "mom", "قارنوا! بتعرفوا رموز المقارنة؟", p="mom:point"),
    B("teacher", "صباح الخير! منقارن عددين برموز: أكبر من، أصغر من، يساوي.", ["> أَكْبَرُ مِنْ", "< أَصْغَرُ مِنْ", "= يُساوي"],
      e="🐊", p="teacher:wave", cam="wide"),
    M("teacher", "ستّة وتلاتة: التمساح بيفتح تمّه على الأكبر. ستّة أكبر من تلاتة.", cmp(6, 3, "🟢")),
    M("teacher", "اتنين وخمسة: اتنين أصغر من خمسة.", cmp(2, 5, "🔵"),
      stop=st("2 ؟ 5", ["<", ">", "="])),
    M("teacher", "وأربعة وأربعة: متساويين.", cmp(4, 4, "🟣")),
    B("teacher", "وبالأعداد الكبيرة: منقارن العشرات أوّل. إذا تساوت، منقارن الآحاد.", ["① الْعَشَراتُ", "② الْآحادُ"], e="🔍"),
    B("teacher", "26 و23: العشرات اتنين واتنين. الآحاد ستّة أكبر من تلاتة.", ["26 > 23"], e="🐊"),
    S("class", "boy", "يعني أنا معي أكتر!", p="boy:cheer",
      stop=st("26 ؟ 23", [">", "<", "="])),
    B("teacher", "و57 و61: العشرات خمسة أصغر من ستّة. يعني 57 أصغر.", ["57 < 61"], e="🔍",
      stop=st("57 ؟ 61", ["<", ">", "="])),
    S("home", "girl", "سامي معه 26، وأنا 23: 26 أكبر من 23.", card=("🐊", "26 > 23"), p="girl:point"),
    S("home", "mom", "وإذا لقيتي تلات كلل كمان، بيصير معك 26: متساويين!", card=("🟰", "26 = 26"), p="mom:cheer girl:cheer boy:cheer"),
], practice=practice(add=[
    say("قَناني الْكُلَلِ", "أقارنُ العشراتِ أوّلاً، ثمّ الآحاد.", "🐊"),
    ex(type="compare", prompt="قارن", a=48, b=43, symbols=True),
    ex(type="compare", prompt="قارن", a=29, b=72, symbols=True),
]))


# ------------------------------------------------------------------ u2-05 ordering numbers: «صورة الفريق»
# For the team photo the players must stand by shirt number, smallest to biggest: 72, 57, 59. In class: compare the
# tens first, then the ones (35, 26, 29), ascending 26, 29, 35 and descending 35, 29, 26, Lamia's mistake (when the
# tens are equal compare the ones: 61, 64, 68). The team lines up 57, 59, 72.
st, ex = ids("u2-05-ordering")
F("u2-05-ordering", "صورة الفريق", [
    S("park", "dad", "صورة الفريق! بدّي اللاعبين بالترتيب حسب أرقام قمصانهم، من الأصغر للأكبر.", card=[("👕", "72"), ("👕", "57"), ("👕", "59")], cam="wide"),
    S("park", "boy", "72 أكبر واحد، لأنّ عشراته سبعة.", p="boy:point"),
    S("park", "girl", "و57 و59؟ نفس العشرات!", p="girl:think"),
    B("teacher", "صباح الخير! لنرتّب أعداد: منقارن العشرات أوّل، وإذا تساوت منقارن الآحاد.", ["35 ، 26 ، 29", "① الْعَشَراتُ  ② الْآحادُ"],
      e="👕", p="teacher:wave", cam="wide"),
    B("teacher", "35 عشراته تلاتة: هو الأكبر. 26 و29 عشراتهم اتنين.", ["35: 3 عَشَراتٍ", "26 ، 29: عَشَرَتانِ"], e="🔍"),
    B("teacher", "منقارن الآحاد: تسعة أكبر من ستّة. يعني 29 أكبر من 26.", ["29 > 26"], e="🐊",
      stop=st("أيُّهما أكبر؟", [29, 26])),
    B("teacher", "تصاعدياً من الأصغر للأكبر: 26، 29، 35. وتنازلياً من الأكبر للأصغر: 35، 29، 26.",
      ["تَصاعُدِيّاً: 26 ، 29 ، 35", "تَنازُلِيّاً: 35 ، 29 ، 26"], e="↕️",
      stop=st("أوّلُ عددٍ في الترتيبِ التنازليّ: 26 ، 35 ، 29", [35, 26, 29])),
    B("teacher", "لمياء قالت: منقارن العشرات بس. شوفوا: 64، 61، 68.", ["64 ، 61 ، 68", "الْعَشَراتُ مُتَساوِيَةٌ!"], e="🔎"),
    S("class", "girl", "غلط! العشرات متساوية، لازم نقارن الآحاد: 61، 64، 68.", p="girl:point",
      stop=st("أصغرُ عدد: 64 ، 61 ، 68", [61, 64, 68])),
    M("teacher", "صح! هيك الترتيب التصاعدي.", seq([61, 64, 68]), title="تَصاعُدِيّاً"),
    S("park", "girl", "يلّا: 57، بعدين 59، بعدين 72!", card=[("👕", "57"), ("👕", "59"), ("👕", "72")], p="girl:point"),
    S("park", "dad", "ترتيب تصاعدي ممتاز! ابتسموا للصورة!", card=("📸", "57 ، 59 ، 72"), p="dad:cheer girl:cheer boy:cheer"),
], practice=practice(add=[
    say("صورَةُ الْفَريقِ", "أقارنُ العشراتِ، ثمّ الآحاد، ثمّ أرتّب.", "👕"),
    ex(type="order", prompt="رتّب تصاعدياً: 72 ، 57 ، 59", items=["57", "59", "72"]),
    ex(type="order", prompt="رتّب تنازلياً: 33 ، 38 ، 30", items=["38", "33", "30"]),
]))


# ------------------------------------------------------------------ u2-06 estimating: «مرطبان الحلوى»
# The shop runs a contest: guess how many sweets are in the jar. Counting one by one is too slow. In class: an
# estimate is about how many; circle ten, then see about how many tens (30 flowers, 20 butterflies). At the shop the
# twins circle ten and guess about fifty; there are 48.
st, ex = ids("u2-06-estimate")
F("u2-06-estimate", "مرطبان الحلوى", [
    S("shop", "seller", "مسابقة! اللي بيقدّر كم حبّة حلوى بالمرطبان، بياخد هديّة.", card=("🫙", "كم حبّة؟"), cam="wide"),
    S("shop", "boy", "خلّيني أعدّهم وحدة وحدة… واحد، اتنين…", p="boy:think"),
    S("shop", "girl", "هيك بنضلّ لبكرة! بدنا نقدّر بسرعة.", p="girl:point"),
    B("teacher", "صباح الخير! التقدير يعني: تقريباً كم، بدون ما نعدّ كل وحدة.", ["التَّقْديرُ: كَمْ تَقْريباً؟"], e="🫙", p="teacher:wave", cam="wide"),
    M("teacher", "أوّل إشي منحوّط عشرة.", frame(10, "🌸")),
    M("teacher", "وبعدين منشوف: كم عشرة تقريباً بالمجموعة كلّها؟ تلات عشرات: تقريباً تلاتين.", frame(30, "🌸", "30 تَقْريباً")),
    S("class", "boy", "يعني ما عدّينا كل وردة، بس عرفنا تقريباً!", p="boy:cheer",
      stop=st("التقديرُ هو:", ["عددٌ قريبٌ من العددِ الحقيقيّ", "عدُّ كلِّ شيءٍ واحداً واحداً"])),
    S("class", "girl", "منحطّ العشرة جنب الباقي، ومنقارن.", p="girl:point"),
    M("teacher", "جرّبوا: هاي الفراشات. حوّطوا عشرة، وشوفوا كم عشرة تقريباً.", frame(20, "🦋"),
      stop=st("كم فراشةً تقريباً؟", ["20 تقريباً", "50 تقريباً"])),
    S("shop", "girl", "حوّطت عشر حبّات… والمرطبان فيه تقريباً خمس مجموعات قدّها!", card=("🍬", "5 عَشَراتٍ"), p="girl:point"),
    S("shop", "boy", "يعني تقريباً خمسين!", p="boy:cheer",
      stop=st("5 مجموعاتٍ من 10 تقريباً:", ["50 تقريباً", "10 تقريباً", "5 تقريباً"])),
    S("shop", "seller", "عدّيناهم: 48! قريب كتير من خمسين. الهديّة إلكم!", card=("🎁", "48"), p="seller:cheer girl:cheer boy:cheer"),
], practice=practice(add=[
    say("مَرْطَبانُ الْحَلْوى", "أحوّطُ عشرة، ثمّ أقدّر.", "🫙"),
    ex(type="choice", answer=0, prompt="قدّرْ عددَ الحلوى 🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬",
       options=opts("40 تقريباً", "10 تقريباً")),
]))


# ------------------------------------------------------------------ u2-07 game, the missing number: «العدد المفقود»
# The teacher sets up the board game: counters at the start, draw a card, move that many squares and write the
# missing number on the square while a partner checks. The twins meet counting on, skip counting by twos and fives
# and counting back.
st, ex = ids("u2-07-game-missing")
F("u2-07-game-missing", "العدد المفقود", [
    B("teacher", "اليوم منلعب «العدد المفقود»! منحطّ القرصين عند البداية.", ["❓ الْعَدَدُ الْمَفْقودُ", "🏁 الْبِدايَةُ"],
      e="🎲", p="teacher:wave", cam="wide"),
    B("teacher", "منسحب بطاقة، ومنتحرّك بعددها. وبالمربّع في عدد مفقود: منكتبه، وزميلنا بيتأكّد.",
      ["① أَسْحَبُ بِطاقَةً", "② أَتَحَرَّكُ", "③ أَكْتُبُ الْعَدَدَ الْمَفْقودَ"], e="🎴"),
    S("class", "girl", "سحبت تلاتة: واحد، اتنين، تلاتة. المربّع: 46، 47، ؟", card=("🟦", "46 ، 47 ، ؟"), p="girl:point"),
    S("class", "boy", "العدد التالي: تمانية وأربعين!", p="boy:cheer",
      stop=st("46 ، 47 ، ؟", [48, 45, 49])),
    S("class", "boy", "دوري: سحبت اتنين. المربّع: 22، 24، ؟، 28.", card=("🟩", "22 ، 24 ، ؟ ، 28"), p="boy:think"),
    M("teacher", "هاد عدّ قفزي بالاتنين: 22، 24، 26، 28.", line(20, 30, 22, [2, 2, 2], "22 ، 24 ، 26 ، 28"),
      stop=st("22 ، 24 ، ؟ ، 28", [26, 25, 27])),
    S("class", "girl", "مربّعي: 50، 55، ؟، 65.", card=("🟨", "50 ، 55 ، ؟ ، 65"), p="girl:think"),
    S("class", "boy", "بالخمسات: ستّين!", p="boy:point",
      stop=st("50 ، 55 ، ؟ ، 65", [60, 56, 70])),
    S("class", "girl", "والأخير: 73، ؟، 71… لورا!", card=("🟥", "73 ، ؟ ، 71"), p="girl:point"),
    S("class", "boy", "تنازلي: اتنين وسبعين.", p="boy:cheer"),
    B("teacher", "شاطرين! شوفوا كيف بتتغيّر الأعداد: واحد واحد، أو اتنين، أو خمسة، لقدّام أو لورا.",
      ["+1 · +2 · +5 · +10", "تَصاعُدِيّاً أَوْ تَنازُلِيّاً"], e="🏁"),
    S("class", "girl", "وصلت النهاية أوّل!", p="girl:cheer boy:cheer"),
], practice=practice())


# ------------------------------------------------------------------ u2-08 unit review: «مسابقة الحديقة»
# Dad runs a review contest in the park: counting in twos and tens, 34 and 38 acorns compared, ordering 89, 65, 90
# from the biggest, before and after 57, estimating leaves. In class the teacher sums up the unit.
st, ex = ids("u2-08-unit-test")
F("u2-08-unit-test", "مسابقة الحديقة", [
    S("park", "dad", "مسابقة مراجعة بالحديقة! كل جواب صح إله نجمة.", card=("⭐", "مُسابَقَةٌ"), cam="wide"),
    M("dad", "أوّل سؤال: عدّوا بالاتنين لعشرة. اتنين، أربعة، ستّة، تمانية، عشرة.", line(0, 10, 0, [2] * 5, "2 ، 4 ، 6 ، 8 ، 10"), set="park"),
    S("park", "boy", "وبالعشرات: عشرة، عشرين، تلاتين…", p="boy:cheer",
      stop=st("10 ، 20 ، 30 ، …", [40, 31, 35])),
    S("park", "girl", "جمعت 34 حبّة بلّوط، وسامي 38. مين أكتر؟", card=[("🌰", "34"), ("🌰", "38")], p="girl:think"),
    S("park", "boy", "العشرات متساوية، والآحاد تمانية أكبر من أربعة: أنا!", p="boy:cheer",
      stop=st("34 ؟ 38", ["<", ">", "="])),
    S("park", "dad", "رتّبوا هالأعداد من الأكبر للأصغر: 89، 65، 90.", card=[("🃏", "89"), ("🃏", "65"), ("🃏", "90")], p="dad:point"),
    S("park", "girl", "تسعين، بعدين تسعة وتمانين، بعدين خمسة وستّين.", p="girl:point",
      stop=st("أكبرُ عدد: 89 ، 65 ، 90", [90, 89, 65])),
    S("park", "boy", "والعدد التالي لـ57؟ تمانية وخمسين! والسابق ستّة وخمسين.", card=("🔢", "56 ، 57 ، 58"), p="boy:point"),
    S("park", "dad", "وآخر سؤال: كم ورقة على الغصن تقريباً؟ منحوّط عشرة ومنقدّر.", card=("🍃", "كم تقريباً؟"), p="dad:point"),
    B("teacher", "برافو! بالوحدة التانية تعلّمنا: العدّ لقدّام ولورا، والعدّ القفزي، والسابق والتالي، والمقارنة، والترتيب، والتقدير.",
      ["2 ، 4 ، 6 · 5 ، 10 ، 15 · 10 ، 20 ، 30", "أُقارِنُ الْعَشَراتِ ثُمَّ الْآحادَ", "التّالي +1 · السّابِقُ −1"], e="🏆", cam="wide", dur=14),
    S("class", "girl", "وجاهزين لاختبار نهاية الوحدة!", p="girl:cheer boy:cheer"),
], practice=practice())
