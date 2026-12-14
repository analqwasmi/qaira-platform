"""Grade 1 maths, term 1, units 3-5 (addition, subtraction, data): lesson films («فيديو الدرس») and the practice after
them. Units 0-2 are in f_g1ma1a.py."""
from lib import B as _B, F, M as _M, Q, S, practice, q, say


def _est(text):
    return 1.4 + len(text.split()) * 0.48


def M(who, text, scene, dur=None, **k):
    """a maths scene: it stays at least 10 s, so the animation plays out"""
    return _M(who, text, scene, dur=dur or max(10, round(_est(text) + 2)), **k)


def B(who, text, lines, dur=None, **k):
    """a board: the children get time to read its lines too"""
    return _B(who, text, lines, dur=dur or max(8, round(_est(text) + 1.5 * len(lines))), **k)


def _t(text):
    return {"text": text} if text else {}


def line(lo, hi, start, n, text=None):
    """n hops of one on a number line from start (n < 0: back)"""
    return dict(kind="line", min=lo, max=hi, start=start, jumps=[1 if n > 0 else -1] * abs(n), **_t(text))


eq = lambda a, b, e, op="+": dict(kind="eq", a=a, b=b, op=op, emoji=e)                        # two groups joined / taken away
train = lambda a, b, text=None, ten=False: dict(kind="train", a=a, b=b, **({"ten": True} if ten else {}), **_t(text))   # red and green cubes
sort_ = lambda items, answer, sample=None, text=None: dict(kind="sort", sort=dict(items=items, answer=answer, **({"sample": sample} if sample else {})), **_t(text))
spin = lambda parts, at=0: dict(kind="spin", spin=dict(parts=[dict(c=c, t=t) for c, t in parts], at=at))


def pict(title, rows, sym=None, key=None):
    """a data table (no sym) or a pictograph (one sym for each one, with its key)"""
    return dict(kind="pict", chart=dict(title=title, rows=[dict(e=e, t=t, n=n) for e, t, n in rows], **({"sym": sym} if sym else {}), **({"key": key} if key else {})))


sh = lambda shape, color, size="m": dict(shape=shape, color=color, size=size)
em = lambda e, size="m": dict(e=e, size=size)
RED, BLUE, YELLOW, GREEN, ORANGE, PURPLE, SKY, PINK, NAVY = "#e63946", "#2f6fde", "#ffc61a", "#2fbf5b", "#ff8c1a", "#8e44ad", "#38b6ff", "#ff4fa3", "#1d3b8f"
num = lambda prompt, expr, answer, id: q(type="number", prompt=prompt, expr=expr, answer=answer, id=id)
choice = lambda prompt, opts, answer, id: q(type="choice", prompt=prompt, options=[dict(text=str(o)) for o in opts], answer=answer, id=id)


# ================================================================== unit 3: الجمع

# ------------------------------------------------------------------ u3-01 adding on the number line: «حجارة الوادي»
# In the park the twins hop on numbered stones across a stream: Sami stands on 5 and hops 3 times. In class: add on
# the number line by counting on (5 + 3 = 8), start with the bigger number (3 + 8: from 8, 9, 10, 11), finger on the
# bigger number and hop the other; Rana's 13 + 6 stars. Back in the park Layan hops from 8 four times.
st = "u3-01-add-number-line"
F(f"grade1-math-t1/{st}.json", "حجارة الوادي", [
    S("park", "dad", "شوفوا الحجارة بالمي! على كل حجر رقم.", card=("🪨", "0 ، 1 ، 2 ، 3 …"), cam="wide"),
    S("park", "boy", "أنا واقف على حجر خمسة. رح أنطّ تلات نطّات!", card=("🪨", "5"), p="boy:cheer"),
    S("park", "girl", "وين رح توصل؟", p="girl:think"),
    B("teacher", "صباح الخير! اليوم منجمع على خطّ الأعداد، متل النطّ على الحجارة.",
      ["الْجَمْعُ عَلى خَطِّ الْأَعْدادِ", "5 + 3 = ؟"], e="🦘", p="teacher:wave", cam="wide"),
    M("teacher", "منبدأ من خمسة، ومننطّ لقدّام تلات نطّات: ستّة، سبعة، تمانية.", line(0, 10, 5, 3, "5 + 3 = 8"), title="5 + 3 = 8",
      stop=Q("5 + 3 = …", [8, 7, 9], 0, id=f"g1ma1-{st}-f1")),
    S("class", "boy", "يعني وصلت لحجر تمانية!", p="boy:cheer"),
    B("teacher", "وهلّق 3 + 8. من وين منبدأ؟ من العدد الأكبر: تمانية.", ["3 + 8 = ؟", "أَبْدَأُ بِالْعَدَدِ الْأَكْبَرِ: 8"], e="💡"),
    M("teacher", "حطّوا إصبعكم على تمانية، ونطّوا تلاتة: تسعة، عشرة، إحدعش.", line(5, 15, 8, 3, "8 + 3 = 11"), title="3 + 8 = 11"),
    S("class", "girl", "من التمانية نطّينا تلات نطّات بس. أسرع!", p="girl:point",
      stop=Q("لِأَجِدَ 2 + 9، أَبْدَأُ بِالْعَدَدِ:", [9, 2], 0, id=f"g1ma1-{st}-f2")),
    B("teacher", "مسألة: مع رنا 13 نجمة، وأختها أعطتها 6 كمان. كم نجمة صار معها؟", ["⭐ 13 + 6 = ؟"], e="⭐"),
    M("teacher", "منبدأ من 13، ومننطّ ستّ نطّات: 14، 15، 16، 17، 18، 19.", line(10, 20, 13, 6, "13 + 6 = 19"), title="13 + 6",
      stop=Q("13 + 6 = …", [19, 18, 7], 0, id=f"g1ma1-{st}-f3")),
    B("teacher", "تذكّروا: إصبعي على العدد الأكبر، وبنطّ لقدّام بعدد التاني.",
      ["أَبْدَأُ بِالْعَدَدِ الْأَكْبَرِ", "أَعُدُّ تَصاعُدِيّاً بِعَدَدِ الْآخَرِ"], e="⭐"),
    S("park", "girl", "بابا، أنا على تمانية. بنطّ أربعة: تسعة، عشرة، إحدعش، اتنعش!", card=("🪨", "8 + 4 = 12"), p="girl:cheer"),
    S("park", "dad", "برافو! بلّشتِ بالعدد الأكبر.", p="dad:cheer girl:cheer boy:cheer"),
], practice=practice(add=[
    say("أَجْمَعُ بِالْقَفْزِ", "أَبْدَأُ بِالْعَدَدِ الْأَكْبَرِ، ثُمَّ أَعُدُّ تَصاعُدِيّاً.", "🦘"),
    q(type="numberline", prompt="6 + 9 = ؟ (أَبْدَأُ بِالْعَدَدِ الْأَكْبَرِ)", min=5, max=20, answer=15, start=9, id=f"g1ma1-{st}-p1"),
]))


# ------------------------------------------------------------------ u3-02 doubles: «بوظة بطابقين»
# At the ice-cream shop every cone has two scoops: two cones make 2 + 2 = 4. In class: a double adds a number to
# itself (3 + 3 = 6 strawberries, 6 + 6 = 12 buttons, 4 + 4 = 8 cubes, 7 + 7 = 14), Rami's slip with the egg tray
# (3 + 3, not 2 + 4), doubles around us (two hands). Back at the shop: two cones of three scoops.
st = "u3-02-doubles"
F(f"grade1-math-t1/{st}.json", "بوظة بطابقين", [
    S("shop", "seller", "أهلين! بوظة بطابقين: بكل قمع كرتين.", card=[("🍦", "2"), ("🍦", "2")], cam="wide"),
    S("shop", "girl", "بدّي قمعين! كم كرة صار معي؟", p="girl:think"),
    S("shop", "boy", "كرتين وكرتين… أربعة!", p="boy:cheer",
      stop=Q("في كُلِّ قُمْعٍ كُرَتانِ. كَمْ كُرَةً في الْقُمْعَيْنِ؟", [4, 2, 3], 0, id=f"g1ma1-{st}-f1")),
    B("teacher", "صباح الخير! لمّا نجمع العدد مع حاله، اسمه الضِّعف.", ["الضِّعْفُ: أُضيفُ الْعَدَدَ إِلى نَفْسِهِ", "2 + 2 = 4"], e="🍦", p="teacher:wave", cam="wide"),
    M("teacher", "تلات فراولات، وتلات فراولات كمان: ستّة. ضعف التلاتة ستّة.", eq(3, 3, "🍓"), title="ضِعْفُ 3"),
    M("teacher", "ستّ أزرار، وستّ أزرار كمان: اتنعش.", eq(6, 6, "🔘"), title="ضِعْفُ 6",
      stop=Q("ضِعْفُ الْعَدَدِ 6 هُوَ:", [12, 6, 10], 0, id=f"g1ma1-{st}-f2")),
    M("teacher", "أربع مكعّبات حمرا، وأربعة خضرا: تمانية.", train(4, 4, "4 + 4 = 8"), title="ضِعْفُ 4"),
    S("class", "girl", "وضعف السبعة؟ سبعة وسبعة: أربعطعش!", p="girl:point"),
    B("teacher", "رامي شاف طبق بيض: صفّين، بكل صفّ تلات بيضات. كتب 2 + 4 = 6. وين الغلط؟",
      ["🥚🥚🥚", "🥚🥚🥚", "2 + 4 = 6 ؟"], e="🔎"),
    S("class", "boy", "الصفّين متل بعض: تلاتة وتلاتة! لازم 3 + 3 = 6.", p="boy:point",
      stop=Q("أَيُّ جُمْلَةٍ تُعَبِّرُ عَنِ الْبَيْضِ بِالضِّعْفِ؟", ["3 + 3 = 6", "2 + 4 = 6"], 0, id=f"g1ma1-{st}-f3")),
    B("teacher", "الضعف حوالينا: إيدين، بكل إيد خمس أصابع.", ["✋ 5 + 5 = 10 ✋"], e="👀"),
    B("teacher", "تذكّروا: الضعف هو العدد زائد نفسه.", ["الضِّعْفُ = الْعَدَدُ + نَفْسُهُ", "3 + 3 = 6 · 6 + 6 = 12"], e="⭐"),
    S("shop", "girl", "عمّو، بدّي قمعين، بكل قمع تلات كرات: ستّة!", card=[("🍦", "3"), ("🍦", "3")], p="girl:cheer"),
    S("shop", "seller", "ضعف التلاتة ستّة. صحّتين!", p="seller:cheer girl:cheer boy:cheer"),
], practice=practice(add=[
    say("الضِّعْفُ", "أُضيفُ الْعَدَدَ إِلى نَفْسِهِ.", "🍦"),
    q(type="bins", prompt="أَفْرِزُ: ضِعْفٌ أَمْ لا؟", bins=[dict(t="ضِعْفٌ", e="🍦"), dict(t="لَيْسَ ضِعْفاً", e="❌")],
      items=[dict(t="4 + 4", b=0), dict(t="5 + 6", b=1), dict(t="9 + 9", b=0), dict(t="3 + 2", b=1), dict(t="7 + 7", b=0)], id=f"g1ma1-{st}-p1"),
]))


# ------------------------------------------------------------------ u3-03 doubles plus one: «سلّتا القطط»
# Mum shows the kittens: 3 in one basket and 4 in the other. In class: 3 and 4 are consecutive, 4 = 3 + 1, so
# 3 + 4 = 3 + 3 + 1 = 7; 7 + 7 = 14 helps with 8 + 7 = 15; 5 + 6 = 11; Heba's 4 + 5 pies. Home: seven kittens.
st = "u3-03-near-doubles"
F(f"grade1-math-t1/{st}.json", "سلّتا القطط", [
    S("home", "mom", "شوفوا القطط الصغار! بسلّة 3، وبالسلّة التانية 4.", card=[("🧺", "🐱 3"), ("🧺", "🐱 4")], cam="wide"),
    S("home", "boy", "كم قطّة كلّهم؟", p="boy:think"),
    S("home", "girl", "3 و4 قريبين من بعض… بيشبهوا الضعف!", p="girl:think"),
    B("teacher", "3 و4 عددين متتاليين: الأربعة هي تلاتة وزيادة واحد.", ["3 ، 4 عَدَدانِ مُتَتالِيانِ", "4 = 3 + 1"], e="🐱", p="teacher:wave", cam="wide"),
    M("teacher", "شوفوا المكعّبات: تلاتة وأربعة. يعني 3 + 4 نفس 3 + 3 + 1.", train(3, 4, "3 + 4 = 3 + 3 + 1"), title="الضِّعْفُ + 1"),
    M("teacher", "ضعف التلاتة ستّة، وزيادة واحد: سبعة.", train(3, 4, "6 + 1 = 7"), title="3 + 4 = 7",
      stop=Q("3 + 4 = …", [7, 6, 8], 0, id=f"g1ma1-{st}-f1")),
    S("class", "girl", "يعني القطط سبعة!", p="girl:cheer"),
    B("teacher", "منعرف 7 + 7 = 14. كيف بيساعدنا بـ 8 + 7؟", ["7 + 7 = 14", "8 + 7 = ؟"], e="🤔"),
    S("class", "boy", "التمانية زيادة واحد عن السبعة: 14 وواحد، 15!", p="boy:cheer",
      stop=Q("إِذا كانَ 7 + 7 = 14، فَإِنَّ 8 + 7 = …", [15, 14, 16], 0, id=f"g1ma1-{st}-f2")),
    M("teacher", "و5 + 6: ضعف الخمسة عشرة، وزيادة واحد: إحدعش.", train(5, 6, "5 + 5 + 1 = 11"), title="5 + 6"),
    B("teacher", "مسألة: هبة عملت 4 فطاير، وبعدين 5 كمان. كم فطيرة؟", ["🥧 4 + 5 = ؟", "4 + 4 + 1 = ؟"], e="🥧",
      stop=Q("4 + 5 = 4 + 4 + 1 = …", [9, 8, 10], 0, id=f"g1ma1-{st}-f3")),
    B("teacher", "تذكّروا: إذا عدد أكبر من التاني بواحد، منجد الضعف ومنزيد واحد.",
      ["عَدَدانِ مُتَتالِيانِ", "أَجِدُ الضِّعْفَ، ثُمَّ أُضيفُ 1"], e="⭐"),
    S("home", "boy", "ماما، القطط سبعة: ضعف التلاتة وزيادة واحد!", card=("🐱", "3 + 3 + 1 = 7"), p="boy:cheer"),
    S("home", "mom", "شاطرين! بدنا سبع صحون حليب إذن.", p="mom:cheer girl:cheer boy:cheer", at=520),
], practice=practice(add=[
    say("الضِّعْفُ مُضافاً إِلَيْهِ 1", "أَجِدُ ضِعْفَ الْعَدَدِ الْأَصْغَرِ، ثُمَّ أُضيفُ 1.", "🐱"),
    num("أُكْمِلُ", "9 + 8 = 8 + 8 + ?", 1, f"g1ma1-{st}-p1"),
    num("أَجِدُ النّاتِجَ", "9 + 8 = ?", 17, f"g1ma1-{st}-p2"),
]))


# ------------------------------------------------------------------ u3-04 pairs that make 10: «أصحاب العشرة»
# In the PE lesson every child wears a number: 4 stands with 6 and 7 with 3, and each pair makes 10. In class: ten
# can be made in many ways (10 + 0, 9 + 1, 5 + 5, 2 + 8 … the whole list), swapping a pair still makes ten; Zeina and
# Ali's 10 stories (6 + ? = 10). The children find their partners.
st = "u3-04-make-ten-pairs"
F(f"grade1-math-t1/{st}.json", "أصحاب العشرة", [
    B("teacher", "بحصّة الرياضة كل واحد على قميصه رقم. يلّا وقفوا اتنين اتنين!", ["👕 4 ، 👕 6", "👕 7 ، 👕 3"], e="👕", p="teacher:wave", cam="wide"),
    S("class", "boy", "أنا 4 وصاحبي 6: مجموعنا عشرة!", p="boy:cheer"),
    S("class", "girl", "وأنا 7 وصاحبتي 3: كمان عشرة!", p="girl:point",
      stop=Q("7 + 3 = …", [10, 9, 11], 0, id=f"g1ma1-{st}-f1")),
    B("teacher", "العشرة إلها أصحاب كتير: أزواج أعداد مجموعها عشرة.", ["مُكَوِّناتُ الْعَدَدِ 10", "4 + 6 = 10 · 7 + 3 = 10"], e="🔟"),
    M("teacher", "عشرة وصفر: عشرة.", train(10, 0, "10 + 0 = 10"), title="10 + 0"),
    M("teacher", "تسعة وواحد: عشرة.", train(9, 1, "9 + 1 = 10"), title="9 + 1"),
    M("teacher", "خمسة وخمسة: عشرة.", train(5, 5, "5 + 5 = 10"), title="5 + 5"),
    M("teacher", "اتنين وتمانية: عشرة.", train(2, 8, "2 + 8 = 10"), title="2 + 8",
      stop=Q("2 + ؟ = 10", [8, 2, 10], 0, id=f"g1ma1-{st}-f2")),
    B("teacher", "هاي كل طرق العشرة بعددين.", ["10 + 0 · 9 + 1 · 8 + 2 · 7 + 3 · 6 + 4", "5 + 5", "4 + 6 · 3 + 7 · 2 + 8 · 1 + 9 · 0 + 10"], e="🔟", dur=12),
    S("class", "boy", "لاحظت! إذا بدّلنا الرقمين، برضو عشرة.", p="boy:think"),
    B("teacher", "مسألة: مع زينة وعلي 10 قصص. زينة معها 6. كم قصّة مع علي؟", ["📚 6 + ؟ = 10"], e="📚",
      stop=Q("6 + ؟ = 10", [4, 6, 16], 0, id=f"g1ma1-{st}-f3")),
    S("class", "girl", "علي معه 4 قصص، لأنّه 6 + 4 = 10!", p="girl:cheer"),
    B("teacher", "تذكّروا: منكوّن العشرة بطرق كتير.", ["أُكَوِّنُ 10 بِطَرائِقَ مُخْتَلِفَةٍ", "8 + 2 · 6 + 4 · 5 + 5"], e="⭐"),
    S("class", "boy", "يلّا كل واحد يدوّر على صاحبه اللي بيعمل معه عشرة!", p="boy:cheer girl:cheer"),
], practice=practice(add=[
    say("أَصْحابُ الْعَشَرَةِ", "عَدَدانِ مَجْموعُهُما 10.", "🔟"),
    q(type="bins", prompt="أَفْرِزُ: هَلْ يُكَوِّنُ الزَّوْجُ 10؟", bins=[dict(t="يُكَوِّنُ 10", e="🔟"), dict(t="لا يُكَوِّنُ 10", e="❌")],
      items=[dict(t="8 + 2", b=0), dict(t="5 + 4", b=1), dict(t="3 + 7", b=0), dict(t="6 + 3", b=1), dict(t="1 + 9", b=0)], id=f"g1ma1-{st}-p1"),
    num("أُكْمِلُ", "? + 1 = 10", 9, f"g1ma1-{st}-p2"),
]))


# ------------------------------------------------------------------ u3-05 adding by making 10: «ملصقات الفراشات»
# Layan's album page has room for 10 butterflies: 7 are on it and she has 4 more. In class: start with the bigger
# number, complete it to 10 (7 + 3), add what is left (10 + 1 = 11); 8 + 5 = 10 + 3; 7 + 6 = 13; we use it when the sum
# is more than 10; Maysoon's slip 9 + 6 = 10 + 6. Home: a full page and one on the next.
st = "u3-05-make-ten"
F(f"grade1-math-t1/{st}.json", "ملصقات الفراشات", [
    S("home", "girl", "ماما، بالصفحة مكان لعشر فراشات. لزّقت 7، ومعي 4 كمان.", card=[("🦋", "7"), ("🦋", "4")], cam="wide"),
    S("home", "mom", "كم فراشة صار معك كلّهم؟", p="mom:point"),
    S("home", "boy", "7 + 4… بعدّ على أصابعي؟", p="boy:think"),
    B("teacher", "في حيلة الأبطال: منكمّل العشرة أوّل، وبعدين منزيد الباقي.", ["الْجَمْعُ بِالْإِكْمالِ إِلى 10", "7 + 4 = ؟"], e="🦋", p="teacher:wave", cam="wide"),
    M("teacher", "منبدأ بالعدد الأكبر: سبعة. ومعنا أربعة.", train(7, 4, "7 + 4"), title="7 + 4"),
    M("teacher", "السبعة بدها تلاتة لتصير عشرة. منوخد تلاتة من الأربعة، بتضلّ وحدة.", train(7, 4, "10 + 1", ten=True), title="7 + 3 = 10",
      stop=Q("7 + ؟ = 10", [3, 4, 1], 0, id=f"g1ma1-{st}-f1")),
    M("teacher", "عشرة وواحد: إحدعش.", train(7, 4, "7 + 4 = 11", ten=True), title="10 + 1 = 11"),
    S("class", "girl", "يعني معي 11 فراشة!", p="girl:cheer"),
    M("teacher", "و8 + 5: التمانية بدها اتنين. من الخمسة بتضلّ تلاتة: 10 + 3 = 13.", train(8, 5, "10 + 3 = 13", ten=True), title="8 + 5",
      stop=Q("8 + 5 = 10 + …", [3, 5, 2], 0, id=f"g1ma1-{st}-f2")),
    B("teacher", "و7 + 6: 7 + 3 = 10، وبتضلّ 3. عشرة وتلاتة: 13. منستعملها لمّا الناتج أكبر من عشرة.",
      ["7 + 6 = 10 + 3 = 13", "النّاتِجُ أَكْبَرُ مِنْ 10"], e="💡"),
    B("teacher", "ميسون كتبت: 9 + 6 = 10 + 6 = 16. وين الغلط؟", ["9 + 6 = 10 + 6 = 16 ؟"], e="🔎"),
    S("class", "boy", "التسعة أخدت واحد من الستّة! بتضلّ خمسة: 10 + 5 = 15.", p="boy:point",
      stop=Q("الْحَلُّ الصَّحيحُ:", ["9 + 6 = 10 + 5 = 15", "9 + 6 = 10 + 6 = 16"], 0, id=f"g1ma1-{st}-f3")),
    B("teacher", "تذكّروا: أبدأ بالأكبر، أكمّل للعشرة، وأزيد الباقي.", ["① أَبْدَأُ بِالْعَدَدِ الْأَكْبَرِ", "② أُكْمِلُ إِلى 10", "③ أُضيفُ الْباقِيَ"], e="⭐"),
    S("home", "girl", "ماما! الصفحة تعبّت عشرة، وبالصفحة الجديدة فراشة وحدة: 11!", card=("🦋", "10 + 1 = 11"), p="girl:cheer"),
    S("home", "mom", "يا سلام! أحلى ألبوم.", p="mom:cheer girl:cheer boy:cheer", at=520),
], practice=practice(add=[
    say("أُكْمِلُ إِلى الْعَشَرَةِ", "أَبْدَأُ بِالْأَكْبَرِ، وَأُكْمِلُ إِلى 10، ثُمَّ أُضيفُ الْباقِيَ.", "🦋"),
    num("أُكْمِلُ", "9 + 4 = 10 + ?", 3, f"g1ma1-{st}-p1"),
    num("أَجِدُ النّاتِجَ", "9 + 4 = ?", 13, f"g1ma1-{st}-p2"),
]))


# ------------------------------------------------------------------ u3-06 properties of addition: «القلول»
# In the park Sami counts 3 + 9 marbles and Layan counts 9 + 3: both get 12. In class: adding in any order gives the
# same sum (3 + 6 = 6 + 3 = 9, 6 + 8 = 8 + 6), adding zero keeps the number (5 + 0 = 5, 0 + 3 = 3); Layla's 6 and 8
# crayons solved two ways. In the park both twins were right.
st = "u3-06-properties"
F(f"grade1-math-t1/{st}.json", "القلول", [
    S("park", "boy", "معي 3 قلول، وليان معها 9. عدّيت 3 + 9: صاروا 12!", card=[("🔵", "3"), ("🔴", "9")], cam="wide"),
    S("park", "girl", "وأنا عدّيت 9 + 3: كمان 12! مين فينا صح؟", p="girl:think"),
    S("park", "dad", "بكرة المعلّمة بتحكيلكم السرّ.", p="dad:point"),
    B("teacher", "صباح الخير! سرّ أوّل: ترتيب الأعداد بالجمع ما بيغيّر الناتج.", ["3 + 9 = 12", "9 + 3 = 12"], e="🫧", p="teacher:wave", cam="wide"),
    M("teacher", "تلاتة وستّة: تسعة.", train(3, 6, "3 + 6 = 9"), title="3 + 6"),
    M("teacher", "وستّة وتلاتة: كمان تسعة!", train(6, 3, "6 + 3 = 9"), title="6 + 3",
      stop=Q("إِذا كانَ 2 + 7 = 9، فَإِنَّ 7 + 2 = …", [9, 7, 2], 0, id=f"g1ma1-{st}-f1")),
    S("class", "girl", "يعني 6 + 8 و8 + 6 نفس الناتج: 14!", p="girl:point"),
    B("teacher", "سرّ تاني: لمّا نجمع صفر مع عدد، الناتج هو العدد نفسه.", ["5 + 0 = 5", "0 + 3 = 3"], e="0️⃣"),
    M("teacher", "خمس حجارة نرد، وزدنا صفر: ضلّوا خمسة.", eq(5, 0, "🎲"), title="5 + 0 = 5",
      stop=Q("0 + 9 = …", [9, 0, 10], 0, id=f"g1ma1-{st}-f2")),
    B("teacher", "مسألة: مع ليلى 6 أقلام، ومع أخوها 8. كم قلم معهم؟ حلّوها بطريقتين.", ["✏️ 6 + 8 = ؟", "✏️ 8 + 6 = ؟"], e="✏️",
      stop=Q("6 + 8 = 8 + …", [6, 8, 14], 0, id=f"g1ma1-{st}-f3")),
    S("class", "boy", "بالطريقتين 14!", p="boy:cheer"),
    B("teacher", "تذكّروا السرّين.", ["أَجْمَعُ بِأَيِّ تَرْتيبٍ: النّاتِجُ لا يَتَغَيَّرُ", "الْعَدَدُ + 0 = الْعَدَدُ نَفْسُهُ"], e="⭐"),
    S("park", "girl", "بابا، أنا وسامي كنّا صح: 3 + 9 = 9 + 3.", card=("🔁", "3 + 9 = 9 + 3"), p="girl:cheer"),
    S("park", "dad", "برافو! الترتيب ما بيغيّر الناتج.", p="dad:cheer girl:cheer boy:cheer"),
], practice=practice(add=[
    say("سِرّانِ في الْجَمْعِ", "التَّرْتيبُ لا يُغَيِّرُ النّاتِجَ، وَالصِّفْرُ لا يُغَيِّرُ الْعَدَدَ.", "🫧"),
    num("أُكْمِلُ", "4 + 9 = 9 + ?", 4, f"g1ma1-{st}-p1"),
    num("أُكْمِلُ", "0 + 12 = ?", 12, f"g1ma1-{st}-p2"),
]))


# ------------------------------------------------------------------ u3-07 adding three numbers: «ورد ستّي»
# Grandma sends flowers in three vases: 8, 3 and 2. In class: to add three numbers look for two that make 10 first
# (8 + 2), then add the third (10 + 3 = 13); 2 + 6 + 4 = 12; Jumana's kites 5 + 6 + 4 = 15. Home: 13 flowers.
st = "u3-07-add-three"
F(f"grade1-math-t1/{st}.json", "ورد ستّي", [
    S("home", "mom", "ستّكم بعتت ورد: بالمزهريّة الأولى 8، والتانية 3، والتالتة 2.", card=[("💐", "8"), ("💐", "3"), ("💐", "2")], cam="wide"),
    S("home", "girl", "كم وردة كلّهم؟ تلات أعداد مرّة وحدة!", p="girl:think"),
    S("home", "boy", "صعبة! من وين نبلّش؟", p="boy:think"),
    B("teacher", "لنجمع تلات أعداد: بندوّر أوّل على عددين مجموعهم عشرة.", ["8 + 3 + 2 = ؟", "أَبْحَثُ عَنْ عَدَدَيْنِ مَجْموعُهُما 10"], e="🔍", p="teacher:wave", cam="wide"),
    S("class", "girl", "8 و2 بيعملوا عشرة!", p="girl:point",
      stop=Q("8 + 3 + 2: أَيُّ عَدَدَيْنِ مَجْموعُهُما 10؟", ["8 و 2", "8 و 3", "3 و 2"], 0, id=f"g1ma1-{st}-f1")),
    M("teacher", "تمانية واتنين: عشرة.", train(8, 2, "8 + 2 = 10"), title="8 + 2 = 10"),
    M("teacher", "وبعدين منزيد العدد التالت: عشرة وتلاتة، تلاطعش.", eq(10, 3, "🌸"), title="10 + 3 = 13"),
    B("teacher", "ومزهريّات فيها 3 و5 و2: 3 + 5 = 8، و8 + 2 = 10.", ["3 + 5 + 2", "3 + 5 = 8", "8 + 2 = 10"], e="💐"),
    B("teacher", "وهاي: 2 + 6 + 4. ستّة وأربعة عشرة، وعشرة واتنين: 12.", ["2 + 6 + 4", "6 + 4 = 10", "10 + 2 = 12"], e="🔟",
      stop=Q("2 + 6 + 4 = …", [12, 10, 14], 0, id=f"g1ma1-{st}-f2")),
    B("teacher", "مسألة: جمانة شافت طيّارات ورق: 5 زرق، و6 خضر، و4 صفر. كم طيّارة؟", ["🪁 5 + 6 + 4 = ؟"], e="🪁"),
    S("class", "boy", "6 و4 عشرة، وعشرة وخمسة: 15!", p="boy:cheer",
      stop=Q("5 + 6 + 4 = …", [15, 14, 11], 0, id=f"g1ma1-{st}-f3")),
    B("teacher", "تذكّروا الخطوتين.", ["① أَجِدُ عَدَدَيْنِ مَجْموعُهُما 10", "② أُضيفُ الْعَدَدَ الثّالِثَ"], e="⭐"),
    S("home", "boy", "ستّي بعتتلنا 13 وردة!", card=("💐", "8 + 2 + 3 = 13"), p="boy:cheer"),
    S("home", "mom", "يلّا نحطّهم بنصّ الطاولة.", p="mom:cheer girl:cheer boy:cheer", at=520),
], practice=practice(add=[
    say("أَجْمَعُ ثَلاثَةَ أَعْدادٍ", "أَجِدُ عَدَدَيْنِ مَجْموعُهُما 10 أَوَّلاً.", "💐"),
    choice("7 + 5 + 3: أَيُّ عَدَدَيْنِ مَجْموعُهُما 10؟", ["7 و 3", "7 و 5", "5 و 3"], 0, f"g1ma1-{st}-p1"),
    num("أَجِدُ النّاتِجَ", "7 + 5 + 3 = ?", 15, f"g1ma1-{st}-p2"),
]))


# ------------------------------------------------------------------ u3-08 game, addition: «لعبة الجمع»
# The family plays the board game: counters at the start, roll the die, move, solve the sum on the square; right
# answers stay, wrong ones go back. The squares bring back the unit's strategies (double 5 + 5, making 10 with 8 + 3,
# adding zero, double plus one 9 + 10, the number line 10 + 5).
st = "u3-08-game-add"
F(f"grade1-math-t1/{st}.json", "لعبة الجمع", [
    S("home", "dad", "يلّا نلعب لعبة الجمع! كل واحد بيحطّ قرصه عند البداية.", card=("🎲", "لُعْبَةُ الْجَمْعِ"), cam="wide"),
    S("home", "dad", "منرمي النرد، ومنمشي بعدد النقاط، ومنحلّ جملة الجمع بالمربّع.", card=[("🎲", "أَرْمي"), ("👣", "أَتَحَرَّكُ"), ("➕", "أَحُلُّ")]),
    S("home", "mom", "إذا الجواب صح بتضلّ مكانك، وإذا غلط بترجع.", card=("✅", "صَحيحٌ: أَبْقى · خَطَأٌ: أَعودُ")),
    S("home", "boy", "رميت 3! وصلت مربّع: 5 + 5.", card=("🟦", "5 + 5"), p="boy:cheer"),
    S("home", "girl", "ضعف الخمسة: عشرة!", p="girl:point",
      stop=Q("5 + 5 = …", [10, 11, 55], 0, id=f"g1ma1-{st}-f1")),
    S("home", "girl", "دوري! رميت 6. مربّعي: 8 + 3.", card=("🟨", "8 + 3"), p="girl:think"),
    M("dad", "كمّلي العشرة: التمانية بدها اتنين، وبتضلّ وحدة.", train(8, 3, "10 + 1 = 11", ten=True), title="8 + 3", set="home",
      stop=Q("8 + 3 = …", [11, 10, 12], 0, id=f"g1ma1-{st}-f2")),
    S("home", "mom", "تذكّروا: اللي بيغلط بيرجع للمربّع اللي كان فيه.", card=("↩️", "خَطَأٌ ← أَعودُ")),
    S("home", "boy", "مربّعي: 8 + 0. سهلة! أيّ عدد مع الصفر بيضلّ نفسه: 8.", card=("🟩", "8 + 0 = 8"), p="boy:cheer"),
    S("home", "girl", "وأنا: 9 + 10. الضعف وزيادة واحد: 9 + 9 + 1 = 19!", card=("🟪", "9 + 10"), p="girl:point",
      stop=Q("9 + 10 = 9 + 9 + …", [1, 10, 9], 0, id=f"g1ma1-{st}-f3")),
    M("boy", "آخر مربّع: 10 + 5. من عشرة بنطّ خمسة: 15! وصلت النهاية!", line(10, 20, 10, 5, "10 + 5 = 15"), title="10 + 5", set="home"),
    S("home", "mom", "برافو! لعبتوا كل طرق الجمع.", p="mom:cheer girl:cheer boy:cheer", at=520),
    B("teacher", "وبالصفّ منلعبها اتنين اتنين: أرمي، وأتحرّك، وأجد الناتج.", ["أَرْمي حَجَرَ النَّرْدِ", "أَتَحَرَّكُ", "أَجِدُ ناتِجَ الْجَمْعِ"], e="🎲", cam="wide"),
    S("class", "girl", "مين بيوصل النهاية أوّل؟ يلّا نلعب!", p="girl:cheer boy:cheer"),
], practice=practice())


# ------------------------------------------------------------------ u3-09 unit review, addition: «دكّانة الألعاب»
# At the toy shop the twins help the seller count stock: 11 + 5 balls on the number line, 7 + 8 kites as a double plus
# one, 8 + 6 by making ten, Faten's 7 + 7 roses, Khaled's 6 + 7 rabbits = 7 + 6. In class the teacher sums up the unit.
st = "u3-09-unit-test"
F(f"grade1-math-t1/{st}.json", "دكّانة الألعاب", [
    S("shop", "seller", "أهلين! عندي 11 طابة، ووصلني 5 كمان. ساعدوني أعدّهم.", card=[("⚽", "11"), ("⚽", "5")], cam="wide"),
    M("boy", "خطّ الأعداد! من 11 منطّ خمسة: 12، 13، 14، 15، 16.", line(10, 20, 11, 5, "11 + 5 = 16"), title="11 + 5", set="shop",
      stop=Q("11 + 5 = …", [16, 15, 6], 0, id=f"g1ma1-{st}-f1")),
    S("shop", "girl", "وهون 7 طيّارات ورق، و8 كمان.", card=[("🪁", "7"), ("🪁", "8")], p="girl:point"),
    M("seller", "7 + 8: ضعف السبعة 14، وزيادة واحد: 15.", train(7, 8, "7 + 7 + 1 = 15"), title="7 + 8", set="shop",
      stop=Q("7 + 8 = …", [15, 14, 16], 0, id=f"g1ma1-{st}-f2")),
    M("boy", "و8 دباديب و6 دباديب: بكمّل العشرة، وبتضلّ أربعة: 14.", train(8, 6, "10 + 4 = 14", ten=True), title="8 + 6", set="shop"),
    M("girl", "وفاتن شرت 7 وردات، وأختها 7: ضعف السبعة 14.", eq(7, 7, "🌹"), title="7 + 7 = 14", set="shop"),
    S("shop", "seller", "وخالد عنده 6 أرانب وجاب 7. هو كتب 6 + 7، وأخته كتبت 7 + 6.", card=[("🐰", "6 + 7"), ("🐰", "7 + 6")],
      stop=Q("6 + 7 = 7 + …", [6, 7, 13], 0, id=f"g1ma1-{st}-f3")),
    S("shop", "boy", "نفس الناتج: 13! الترتيب ما بيغيّر.", p="boy:cheer"),
    S("shop", "seller", "صار عندي 16 طابة، و15 طيّارة. شكراً يا أبطال!", card=[("⚽", "16"), ("🪁", "15")], p="seller:cheer girl:cheer boy:cheer"),
    B("teacher", "برافو! بوحدة الجمع تعلّمنا طرق كتير.", ["خَطُّ الْأَعْدادِ · الضِّعْفُ · الضِّعْفُ + 1", "مُكَوِّناتُ 10 · الْإِكْمالُ إِلى 10",
                                                       "التَّرْتيبُ وَالصِّفْرُ · جَمْعُ ثَلاثَةِ أَعْدادٍ"], e="🏆", cam="wide", dur=12),
    S("class", "girl", "وإحنا جاهزين لاختبار الجمع!", p="girl:cheer boy:cheer"),
], practice=practice())


# ================================================================== unit 4: الطرح

# ------------------------------------------------------------------ u4-01 subtracting on the number line: «البالونات الطايرة»
# In the park Dad ties 12 balloons to the bench and the wind takes 5. In class: subtract on the number line by starting
# at the bigger number and jumping back (left): 12 − 5 = 7, 12 − 4 = 8, 15 − 6 = 9; the farm's 18 sheep, 7 of them
# small. Back in the park the twins share the balloons left.
st = "u4-01-sub-number-line"
F(f"grade1-math-t1/{st}.json", "البالونات الطايرة", [
    S("park", "dad", "ربطت 12 بالون عالمقعد. عدّوهم!", card=("🎈", "12"), cam="wide"),
    S("park", "boy", "يا! الهوا طيّر 5 بالونات!", card=("🎈", "− 5"), p="boy:point"),
    S("park", "girl", "كم بالون ضلّ معنا؟", p="girl:think"),
    B("teacher", "صباح الخير! اليوم منطرح على خطّ الأعداد.", ["الطَّرْحُ عَلى خَطِّ الْأَعْدادِ", "12 − 5 = ؟"], e="🎈", p="teacher:wave", cam="wide"),
    M("teacher", "منبدأ من 12، ومنرجع لورا خمس نطّات: 11، 10، 9، 8، 7.", line(5, 15, 12, -5, "12 − 5 = 7"), title="12 − 5 = 7",
      stop=Q("12 − 5 = …", [7, 8, 17], 0, id=f"g1ma1-{st}-f1")),
    S("class", "boy", "بالطرح بنطّ لليسار، يعني لورا!", p="boy:point"),
    M("teacher", "12 − 4: من 12 منرجع أربع نطّات: 11، 10، 9، 8.", line(5, 15, 12, -4, "12 − 4 = 8"), title="12 − 4",
      stop=Q("لِأَطْرَحَ عَلى خَطِّ الْأَعْدادِ، أَقْفِزُ:", ["إِلى الْخَلْفِ", "إِلى الْأَمامِ"], 0, id=f"g1ma1-{st}-f2")),
    M("teacher", "و15 − 6: من 15 لورا ستّ نطّات: وصلنا تسعة.", line(5, 15, 15, -6, "15 − 6 = 9"), title="15 − 6 = 9"),
    B("teacher", "مسألة: بمزرعة 18 خاروف، منهم 7 صغار. كم خاروف كبير؟", ["🐑 18 − 7 = ؟"], e="🐑"),
    M("teacher", "من 18 منرجع سبع نطّات.", line(10, 20, 18, -7, "18 − 7 = 11"), title="18 − 7",
      stop=Q("18 − 7 = …", [11, 12, 25], 0, id=f"g1ma1-{st}-f3")),
    B("teacher", "تذكّروا: أبدأ بالعدد الأكبر، وأعدّ تنازليّاً لورا.", ["أَبْدَأُ بِالْعَدَدِ الْأَكْبَرِ", "أَعُدُّ تَنازُلِيّاً (إِلى الْخَلْفِ)"], e="⭐"),
    S("park", "girl", "ضلّ معنا 7 بالونات: 12 − 5 = 7!", card=("🎈", "12 − 5 = 7"), p="girl:cheer"),
    S("park", "dad", "صحّ! رجعتِ لورا خمس نطّات. وهلّق منربطهم منيح.", p="dad:cheer girl:cheer boy:cheer"),
], practice=practice(add=[
    say("أَطْرَحُ بِالْقَفْزِ", "أَبْدَأُ بِالْعَدَدِ الْأَكْبَرِ، وَأَقْفِزُ إِلى الْخَلْفِ.", "🎈"),
    q(type="numberline", prompt="14 − 6 = ؟ (أَقْفِزُ إِلى الْخَلْفِ)", min=5, max=15, answer=8, start=14, id=f"g1ma1-{st}-p1"),
]))


# ------------------------------------------------------------------ u4-02 subtracting with doubles: «كعك الجيران»
# Mum baked 14 ka'ak and sends 7 to the neighbours. In class: a double helps to subtract (5 + 5 = 10 so 10 − 5 = 5,
# 4 + 4 = 8 so 8 − 4 = 4, 8 + 8 = 16 so 16 − 8 = 8; 7 + 7 = 14 so 14 − 7 = 7); Ansam's 12 dinars and a 6-dinar bag.
# At home 7 ka'ak are left for the family.
st = "u4-02-sub-doubles"
F(f"grade1-math-t1/{st}.json", "كعك الجيران", [
    S("home", "mom", "خبزت 14 كعكة. خدوا 7 للجيران.", card=("🍪", "14"), cam="wide"),
    S("home", "girl", "أنا بحملهم! 7 كعكات بالصحن.", card=("🍪", "− 7"), p="girl:hold"),
    S("home", "boy", "وكم كعكة بتضلّ إلنا؟", p="boy:think"),
    B("teacher", "الضعف بيساعدنا بالطرح! 5 + 5 = 10، يعني 10 − 5 = 5.", ["5 + 5 = 10", "10 − 5 = 5"], e="🍪", p="teacher:wave", cam="wide"),
    M("teacher", "عشر تفّاحات، شلنا خمسة: ضلّوا خمسة.", eq(10, 5, "🍎", "-"), title="10 − 5 = 5"),
    M("teacher", "4 + 4 = 8، إذن 8 − 4 = 4.", eq(8, 4, "🍐", "-"), title="8 − 4 = 4",
      stop=Q("4 + 4 = 8، إِذَنْ 8 − 4 = …", [4, 8, 12], 0, id=f"g1ma1-{st}-f1")),
    B("teacher", "و8 + 8 = 16، إذن 16 − 8 = 8.", ["8 + 8 = 16", "16 − 8 = 8"], e="💡"),
    S("class", "boy", "وأنا بعرف 7 + 7 = 14. يعني 14 − 7 = 7! ضلّ إلنا 7 كعكات.", p="boy:cheer",
      stop=Q("14 − 7 = …", [7, 14, 6], 0, id=f"g1ma1-{st}-f2")),
    B("teacher", "مسألة: مع أنسام 12 دينار، شرت شنطة بـ 6 دنانير. كم ضلّ معها؟", ["💰 12 − 6 = ؟", "6 + 6 = 12"], e="👜"),
    S("class", "girl", "ضعف الستّة 12. يعني ضلّ معها 6 دنانير.", p="girl:point",
      stop=Q("12 − 6 = …", [6, 12, 18], 0, id=f"g1ma1-{st}-f3")),
    B("teacher", "تذكّروا: إذا عرفت الضعف، بعرف الطرح.", ["أَسْتَعْمِلُ الضِّعْفَ لِأَطْرَحَ", "6 + 6 = 12 ← 12 − 6 = 6"], e="⭐"),
    S("home", "girl", "7 للجيران، و7 إلنا: ضعف السبعة 14!", card=[("🍪", "7"), ("🍪", "7")], p="girl:cheer"),
    S("home", "mom", "صحّ! يلّا كل واحد ياخد كعكة.", p="mom:cheer girl:cheer boy:cheer", at=520),
], practice=practice(add=[
    say("الطَّرْحُ بِالضِّعْفِ", "أَتَذَكَّرُ الضِّعْفَ لِأَجِدَ ناتِجَ الطَّرْحِ.", "🍪"),
    num("9 + 9 = 18، إِذَنْ", "18 − 9 = ?", 9, f"g1ma1-{st}-p1"),
]))


# ------------------------------------------------------------------ u4-03 subtracting by making 10: «عصافير الشجرة»
# In the park 14 sparrows sit in a tree and 6 fly away. In class: split the number we take away to reach 10 first
# (12 − 5: 5 = 2 + 3, 12 − 2 = 10, 10 − 3 = 7; 14 − 6: 14 − 4 = 10, 10 − 2 = 8; 16 − 9 = 7); Hind's 12 toys, she gives 4.
st = "u4-03-sub-ten"
F(f"grade1-math-t1/{st}.json", "عصافير الشجرة", [
    S("park", "boy", "بابا، عالشجرة 14 عصفور!", card=("🐦", "14"), cam="wide"),
    S("park", "girl", "طاروا 6 عصافير! كم ضلّ؟", card=("🐦", "− 6"), p="girl:think"),
    B("teacher", "حيلة جديدة: منطرح لنوصل عشرة أوّل.", ["الطَّرْحُ بِالْوُصولِ إِلى 10", "12 − 5 = ؟"], e="🔟", p="teacher:wave", cam="wide"),
    B("teacher", "12 − 5: منفكّ الخمسة لـ 2 و3. الاتنين بيوصّلونا للعشرة.", ["5 = 2 + 3", "12 − 2 = 10"], e="✂️",
      stop=Q("12 − ؟ = 10", [2, 5, 3], 0, id=f"g1ma1-{st}-f1")),
    M("teacher", "من 12 لورا اتنين: عشرة. وبعدين لورا تلاتة: سبعة.", line(5, 15, 12, -5, "12 − 2 − 3 = 7"), title="12 − 5 = 7"),
    S("class", "girl", "والعصافير: 14 − 6. أوّل 14 − 4 = 10، وبعدين 10 − 2 = 8!", p="girl:point"),
    M("teacher", "شوفوا: لورا أربعة لنوصل العشرة، وكمان اتنين: تمانية.", line(5, 15, 14, -6, "14 − 4 − 2 = 8"), title="14 − 6 = 8",
      stop=Q("14 − 6 = …", [8, 10, 7], 0, id=f"g1ma1-{st}-f2")),
    B("teacher", "و16 − 9: منفكّ التسعة لـ 6 و3. 16 − 6 = 10، و10 − 3 = 7.", ["9 = 6 + 3", "16 − 6 = 10", "10 − 3 = 7"], e="💡"),
    B("teacher", "مسألة: مع هند 12 لعبة، أعطت أختها 4. كم لعبة ضلّ معها؟", ["🧸 12 − 4 = ؟", "12 − 2 = 10 ، 10 − 2 = ؟"], e="🧸",
      stop=Q("12 − 4 = …", [8, 10, 16], 0, id=f"g1ma1-{st}-f3")),
    B("teacher", "تذكّروا الخطوتين.", ["① أَطْرَحُ لِأَصِلَ إِلى 10", "② أَطْرَحُ الْباقِيَ مِنْ 10"], e="⭐"),
    S("park", "boy", "ضلّ عالشجرة 8 عصافير!", card=("🐦", "14 − 6 = 8"), p="boy:cheer"),
    S("park", "dad", "شاطرين! وصلتوا للعشرة أوّل.", p="dad:cheer girl:cheer boy:cheer"),
], practice=practice(add=[
    say("أَصِلُ إِلى الْعَشَرَةِ", "أَطْرَحُ لِأَصِلَ إِلى 10، ثُمَّ أَطْرَحُ الْباقِيَ.", "🐦"),
    num("أُكْمِلُ", "13 − 3 = ?", 10, f"g1ma1-{st}-p1"),
    num("13 − 5 = 13 − 3 − 2", "13 − 5 = ?", 8, f"g1ma1-{st}-p2"),
]))


# ------------------------------------------------------------------ u4-04 related facts: «قصص ليان»
# Layan has 6 stories and Sami 7: together 13. In class: the three numbers 6, 7, 13 make a fact family of four facts
# (6 + 7, 7 + 6, 13 − 6, 13 − 7); Sara's 11 stories (read 8, 3 left); 6 − 5 is not in the family 5, 6, 11; Muath's slip
# (7, 9, 16 → 16 − 9 = 7); 7 + 4 = 11 so 11 − 4 = 7. At home the shelf is tidied in families.
st = "u4-04-related-facts"
F(f"grade1-math-t1/{st}.json", "قصص ليان", [
    S("home", "girl", "معي 6 قصص، وسامي معه 7. حطّيناهم عالرفّ: 13 قصّة!", card=[("📕", "6"), ("📗", "7")], cam="wide"),
    S("home", "boy", "إذا أخدت قصصي السبعة، كم بيضلّ؟", p="boy:think"),
    S("home", "mom", "الجواب مخبّى بجملة الجمع!", p="mom:point"),
    B("teacher", "الأعداد 6 و7 و13 عيلة وحدة: إلها أربع جمل.", ["6 + 7 = 13", "7 + 6 = 13", "13 − 6 = 7", "13 − 7 = 6"], e="👨‍👩‍👧", p="teacher:wave", cam="wide", dur=13),
    M("teacher", "تلاطعش قصّة، شلنا سبعة: ضلّوا ستّة.", eq(13, 7, "📚", "-"), title="13 − 7 = 6",
      stop=Q("6 + 7 = 13، إِذَنْ 13 − 7 = …", [6, 7, 13], 0, id=f"g1ma1-{st}-f1")),
    B("teacher", "مسألة: مع سارة 11 قصّة، قرأت 8. كم قصّة ضلّ؟ 8 + 3 = 11، يعني 11 − 8 = 3.", ["📖 11 − 8 = ؟", "8 + 3 = 11"], e="📖"),
    B("teacher", "عيلة 5 و6 و11: أيّ جملة مش منها؟", ["5 + 6 = 11 · 11 − 5 = 6", "6 − 5 = 1 ؟"], e="🤔",
      stop=Q("أَيُّ جُمْلَةٍ لَيْسَتْ مِنْ عائِلَةِ 5 ، 6 ، 11؟", ["6 − 5 = 1", "11 − 6 = 5", "6 + 5 = 11"], 0, id=f"g1ma1-{st}-f2")),
    S("class", "girl", "الواحد مش من العيلة!", p="girl:point"),
    B("teacher", "معاذ كتب لعيلة 7 و9 و16: 9 − 7 = 2. وين الغلط؟", ["7 ، 9 ، 16", "9 − 7 = 2 ؟"], e="🔎"),
    S("class", "boy", "لازم نبلّش من الكبير: 16 − 9 = 7!", p="boy:point",
      stop=Q("الْجُمْلَةُ الصَّحيحَةُ مِنْ عائِلَةِ 7 ، 9 ، 16:", ["16 − 9 = 7", "9 − 7 = 2"], 0, id=f"g1ma1-{st}-f3")),
    B("teacher", "تذكّروا: الجمع بيساعدني بالطرح. 7 + 4 = 11، إذن 11 − 4 = 7.", ["7 + 4 = 11 ← 11 − 4 = 7", "أَبْدَأُ الطَّرْحَ بِالْعَدَدِ الْأَكْبَرِ"], e="⭐"),
    S("home", "boy", "إذا أخدت قصصي السبعة، بيضلّ 6. لأنّه 6 + 7 = 13!", card=("📚", "13 − 7 = 6"), p="boy:cheer"),
    S("home", "mom", "برافو! الجمع والطرح عيلة وحدة.", p="mom:cheer girl:cheer boy:cheer", at=520),
], practice=practice(add=[
    say("حَقائِقُ مُتَرابِطَةٌ", "ثَلاثَةُ أَعْدادٍ تَصْنَعُ جُمْلَتَيْ جَمْعٍ وَجُمْلَتَيْ طَرْحٍ.", "👨‍👩‍👧"),
    num("8 + 5 = 13، إِذَنْ", "13 − 5 = ?", 8, f"g1ma1-{st}-p1"),
    choice("أَيُّ جُمْلَةٍ مِنْ عائِلَةِ 4 ، 9 ، 13؟", ["13 − 4 = 9", "9 − 4 = 5", "13 + 4 = 17"], 0, f"g1ma1-{st}-p2"),
]))


# ------------------------------------------------------------------ u4-05 the missing number: «كراج سامي»
# Sami's garage holds 12 cars: 7 are parked and the rest hide in a box. In class: find the hidden number with the
# opposite operation (7 + ? = 12 → 12 − 7 = 5; 6 + ? = 13 → 7; 16 − ? = 11 → 5; ? − 4 = 7 → 7 + 4 = 11); Khaled's songs
# 12 + ? = 19. Sami opens the box: 5 cars.
st = "u4-05-missing-number"
F(f"grade1-math-t1/{st}.json", "كراج سامي", [
    S("home", "boy", "بكراجي 12 سيّارة. صفّيت 7، والباقي بالصندوق.", card=[("🚗", "7"), ("📦", "❓")], cam="wide"),
    S("home", "girl", "كم سيّارة بالصندوق؟ ما بدّي أفتحه!", p="girl:think"),
    B("teacher", "في رقم مخبّى: 7 + ؟ = 12. منلاقيه بالطرح.", ["7 + ؟ = 12", "12 − 7 = ؟"], e="❓", p="teacher:wave", cam="wide"),
    M("teacher", "12 − 7: من 12 لورا سبع نطّات: خمسة.", line(5, 15, 12, -7, "12 − 7 = 5"), title="7 + 5 = 12",
      stop=Q("7 + ؟ = 12", [5, 19, 7], 0, id=f"g1ma1-{st}-f1")),
    S("class", "girl", "يعني بالصندوق 5 سيّارات!", p="girl:cheer"),
    B("teacher", "و6 + ؟ = 13: منطرح 13 − 6 = 7.", ["6 + ؟ = 13", "13 − 6 = 7"], e="💡"),
    B("teacher", "وإذا المخبّى بالطرح؟ 16 − ؟ = 11: منطرح 16 − 11 = 5.", ["16 − ؟ = 11", "16 − 11 = 5"], e="🔍",
      stop=Q("16 − ؟ = 11", [5, 27, 6], 0, id=f"g1ma1-{st}-f2")),
    B("teacher", "و؟ − 4 = 7: هون منجمع! 7 + 4 = 11.", ["؟ − 4 = 7", "7 + 4 = 11"], e="➕"),
    S("class", "boy", "يعني الرقم المخبّى 11، لأنّه 11 − 4 = 7.", p="boy:point"),
    B("teacher", "مسألة: خالد حفظ 12 نشيد، وبعدين حفظ كمان، صاروا 19. كم نشيد حفظ كمان؟", ["🎵 12 + ؟ = 19", "19 − 12 = ؟"], e="🎵",
      stop=Q("12 + ؟ = 19", [7, 31, 6], 0, id=f"g1ma1-{st}-f3")),
    B("teacher", "تذكّروا: الطرح بيلاقي المخبّى بالجمع، والجمع بيلاقي المخبّى بالطرح.", ["7 + ؟ = 12 ← 12 − 7", "؟ − 4 = 7 ← 7 + 4"], e="⭐"),
    S("home", "boy", "يلّا نفتح الصندوق… 1، 2، 3، 4، 5! صحّ!", card=("📦", "🚗 5"), p="boy:cheer"),
    S("home", "girl", "ما احتجنا نفتحه: 12 − 7 = 5.", p="girl:cheer boy:cheer"),
], practice=practice(add=[
    say("الْعَدَدُ الْمَجْهولُ", "أَجِدُهُ بِالْعَمَلِيَّةِ الْأُخْرى.", "❓"),
    num("أَجِدُ الْعَدَدَ الْمَجْهولَ", "8 + ? = 15", 7, f"g1ma1-{st}-p1"),
    num("أَجِدُ الْعَدَدَ الْمَجْهولَ", "? − 5 = 6", 11, f"g1ma1-{st}-p2"),
]))


# ------------------------------------------------------------------ u4-06 game, subtraction: «سهرة الطرح»
# On a winter evening the family plays the subtraction board game: same rules as before (counters at the start, roll, move,
# solve; right stays, wrong goes back). Each square uses a strategy: doubles (10 − 5, 14 − 7), making ten (15 − 7,
# 12 − 5), related facts (18 − 12) and the number line (20 − 8).
st = "u4-06-game-sub"
F(f"grade1-math-t1/{st}.json", "سهرة الطرح", [
    S("home", "dad", "سهرة اليوم: لعبة الطرح! حطّوا القرصين عند البداية.", card=("🎲", "لُعْبَةُ الطَّرْحِ"), cam="wide"),
    S("home", "dad", "منرمي النرد، ومنمشي، ومنحلّ جملة الطرح. صح بتضلّ، غلط بترجع.", card=[("🎲", "أَرْمي"), ("👣", "أَتَحَرَّكُ"), ("➖", "أَحُلُّ")]),
    S("home", "mom", "واللي بيغلط بيرجع للمربّع اللي كان فيه. يلّا ارموا!", card=("↩️", "خَطَأٌ ← أَعودُ")),
    S("home", "girl", "مربّعي: 10 − 5. الضعف: 5 + 5 = 10، يعني 5!", card=("🟦", "10 − 5 = 5"), p="girl:cheer"),
    S("home", "boy", "وأنا: 14 − 7. 7 + 7 = 14…", card=("🟨", "14 − 7"), p="boy:think",
      stop=Q("14 − 7 = …", [7, 6, 21], 0, id=f"g1ma1-{st}-f1")),
    M("dad", "ليان، مربّعك: 15 − 7. لورا خمسة لنوصل عشرة، وكمان اتنين.", line(5, 15, 15, -7, "15 − 5 − 2 = 8"), title="15 − 7", set="home",
      stop=Q("15 − 7 = …", [8, 7, 22], 0, id=f"g1ma1-{st}-f2")),
    S("home", "boy", "12 − 5: 12 − 2 = 10، و10 − 3 = 7.", card=("🟩", "12 − 5 = 7"), p="boy:point"),
    S("home", "girl", "18 − 12! بعرف 12 + 6 = 18، يعني الجواب 6.", card=("🟪", "18 − 12 = 6"), p="girl:cheer",
      stop=Q("12 + 6 = 18، إِذَنْ 18 − 12 = …", [6, 12, 30], 0, id=f"g1ma1-{st}-f3")),
    M("boy", "آخر مربّع: 20 − 8. من عشرين لورا تمان نطّات: 12. وصلت!", line(10, 20, 20, -8, "20 − 8 = 12"), title="20 − 8", set="home"),
    S("home", "dad", "برافو! استعملتوا كل طرق الطرح.", p="dad:cheer girl:cheer boy:cheer"),
    B("teacher", "وبالصفّ منلعبها اتنين اتنين: أرمي، وأتحرّك، وأجد ناتج الطرح.", ["أَرْمي حَجَرَ النَّرْدِ", "أَتَحَرَّكُ", "أَجِدُ ناتِجَ الطَّرْحِ"], e="🎲", cam="wide"),
    S("class", "boy", "اللي بيوصل النهاية أوّل بيربح!", p="girl:cheer boy:cheer"),
], practice=practice())


# ------------------------------------------------------------------ u4-07 unit review, subtraction: «دكّانة القرطاسيّة»
# At the stationery shop the twins help the seller: 16 notebooks, 7 sold (number line); 12 − 6 with a double; 16 − 8
# and 13 − 7 via ten; the family 7, 9, 16; the hidden numbers ? + 9 = 14 and 15 − ? = 6; Saad's number line 13 → 7. In
# class the teacher sums up the unit.
st = "u4-07-unit-test"
F(f"grade1-math-t1/{st}.json", "دكّانة القرطاسيّة", [
    S("shop", "seller", "صباح الخير! كان عندي 16 دفتر، وبعت 7.", card=[("📒", "16"), ("📒", "− 7")], cam="wide"),
    M("girl", "خطّ الأعداد: من 16 لورا سبع نطّات: تسعة.", line(5, 20, 16, -7, "16 − 7 = 9"), title="16 − 7", set="shop",
      stop=Q("16 − 7 = …", [9, 8, 23], 0, id=f"g1ma1-{st}-f1")),
    S("shop", "boy", "عندك 12 قلم، وبدّنا 6: الضعف! ضلّ 6.", card=("✏️", "12 − 6 = 6"), p="boy:point"),
    S("shop", "seller", "وعندي 16 ممحاة، بعت 8. كم ضلّ؟", card=("🧽", "16 − 8 = ؟"), p="seller:think"),
    M("girl", "16 − 6 = 10، و10 − 2 = 8!", line(5, 20, 16, -8, "16 − 6 − 2 = 8"), title="16 − 8 = 8", set="shop"),
    S("shop", "boy", "و13 − 7: 13 − 3 = 10، و10 − 4 = 6.", card=("🔟", "13 − 3 − 4 = 6"), p="boy:point",
      stop=Q("13 − 7 = …", [6, 7, 20], 0, id=f"g1ma1-{st}-f2")),
    S("shop", "seller", "عيلة 7 و9 و16: 7 + 9 = 16، 9 + 7 = 16، 16 − 7 = 9، 16 − 9 = 7.", card=("👨‍👩‍👧", "7 ، 9 ، 16")),
    S("shop", "girl", "؟ + 9 = 14: 14 − 9 = 5. و15 − ؟ = 6: 15 − 6 = 9.", card=[("❓", "5 + 9 = 14"), ("❓", "15 − 9 = 6")], p="girl:think",
      stop=Q("؟ + 9 = 14", [5, 23, 9], 0, id=f"g1ma1-{st}-f3")),
    M("seller", "سعد بدأ من 13 ورجع لورا لحتّى وصل 7: 13 − 6 = 7.", line(5, 15, 13, -6, "13 − 6 = 7"), title="13 − 6 = 7", set="shop"),
    B("teacher", "برافو! بوحدة الطرح تعلّمنا طرق كتير.", ["خَطُّ الْأَعْدادِ · الضِّعْفُ · الْوُصولُ إِلى 10",
                                                       "الْحَقائِقُ الْمُتَرابِطَةُ · الْعَدَدُ الْمَجْهولُ"], e="🏆", cam="wide"),
    S("class", "boy", "جاهزين لاختبار الطرح!", p="girl:cheer boy:cheer"),
], practice=practice())


# ================================================================== unit 5: البيانات

# ------------------------------------------------------------------ u5-01 sorting by one property: «سلّة الألعاب»
# Mum asks the twins to tidy the toy basket. In class: sort by one property (colour, shape or size), with a sample to
# copy; the red things, the circles (a ball, an orange and a wheel are all circles), the big squares, the buttons blue
# and green, and the apples sorted two ways (colour, size). Home: the shelf is tidy.
st = "u5-01-sort-one"
F(f"grade1-math-t1/{st}.json", "سلّة الألعاب", [
    S("home", "mom", "سلّة الألعاب مخربطة! رتّبوها.", card=("🧺", "🔴🟦⚽🟢🔺"), cam="wide"),
    S("home", "boy", "كيف نرتّبها؟ كل شي مع بعض!", p="boy:think"),
    B("teacher", "منفرز الأشياء حسب صفة وحدة: اللون، أو الشكل، أو الحجم.", ["أَفْرِزُ حَسَبَ صِفَةٍ واحِدَةٍ", "اللَّوْنُ · الشَّكْلُ · الْحَجْمُ"], e="🧺", p="teacher:wave", cam="wide"),
    M("teacher", "بدنا كل شي أحمر. شوفوا النموذج: مربّع أحمر.", sort_([sh("circle", RED), sh("square", BLUE), sh("triangle", RED), sh("star", YELLOW), sh("rect", RED)],
                                                                     [0, 2, 4], sh("square", RED), "اللَّوْنُ: أَحْمَرُ"), title="أَفْرِزُ حَسَبَ اللَّوْنِ",
      stop=Q("كَمْ شَكْلاً أَحْمَرَ؟", [3, 2, 5], 0, id=f"g1ma1-{st}-f1")),
    M("teacher", "وهلّق حسب الشكل: كل الدواير. الطابة والبرتقالة والعجلة كلّهم دواير!", sort_([em("⚽"), em("📦"), em("🍊"), em("🔺"), em("🛞")], [0, 2, 4], None, "الشَّكْلُ: دائِرَةٌ"),
      title="أَفْرِزُ حَسَبَ الشَّكْلِ"),
    S("class", "girl", "الطابة دايرة، والبرتقالة دايرة كمان!", p="girl:point",
      stop=Q("أَيُّ شَيْءٍ لَيْسَ دائِرَةً؟", ["📦", "⚽", "🍊"], 0, id=f"g1ma1-{st}-f2")),
    M("teacher", "وحسب الحجم: المربّعات الكبار بس.", sort_([sh("square", GREEN, "l"), sh("square", GREEN, "s"), sh("square", ORANGE, "l"), sh("square", BLUE, "s"), sh("square", PURPLE, "l")],
                                                         [0, 2, 4], None, "الْحَجْمُ: كَبيرٌ"), title="أَفْرِزُ حَسَبَ الْحَجْمِ"),
    B("teacher", "الأزرار: منفرزها لزرق وخضر.", ["🔵🟢🔵🔵🟢", "أَزْرَقُ: 3 · أَخْضَرُ: 2"], e="🔘"),
    B("teacher", "والتفّاح؟ منقدر نفرزه بطريقتين: حسب اللون، أو حسب الحجم.", ["🍎 🍏", "اللَّوْنُ: أَحْمَرُ · أَخْضَرُ", "الْحَجْمُ: كَبيرٌ · صَغيرٌ"], e="🍎",
      stop=Q("التُّفّاحُ الْأَحْمَرُ وَالْأَخْضَرُ: فَرَزْناهُ حَسَبَ:", ["اللَّوْنِ", "الشَّكْلِ"], 0, id=f"g1ma1-{st}-f3")),
    B("teacher", "تذكّروا: بختار صفة وحدة، وبحطّ الأشياء اللي إلها نفس الصفة مع بعض.", ["أَخْتارُ صِفَةً واحِدَةً", "أَجْمَعُ الْمُتَشابِهَ مَعاً"], e="⭐"),
    S("home", "girl", "ماما، فرزنا حسب اللون: الأحمر هون، والأزرق هون!", card=[("🔴", "أَحْمَرُ"), ("🔵", "أَزْرَقُ")], p="girl:cheer"),
    S("home", "mom", "يا سلام! صارت السلّة مرتّبة.", p="mom:cheer girl:cheer boy:cheer", at=520),
], practice=practice(add=[
    say("أَفْرِزُ", "أَجْمَعُ الْأَشْياءَ الَّتي لَها الصِّفَةُ نَفْسُها.", "🧺"),
    q(type="bins", prompt="أَفْرِزُ حَسَبَ الشَّكْلِ", bins=[dict(t="دائِرَةٌ", e="⚪"), dict(t="مُرَبَّعٌ", e="⬜")],
      items=[dict(t="⚽", b=0), dict(t="🎁", b=1), dict(t="🍊", b=0), dict(t="📦", b=1), dict(t="🛞", b=0)], id=f"g1ma1-{st}-p1"),
]))


# ------------------------------------------------------------------ u5-02 sorting by two properties: «خرز الإسوارة»
# Layan threads a bracelet but wants only red square beads. In class: sort by two properties together (red and square,
# blue and big); a red circle does not fit "red squares"; three properties (colour, shape, size); check every
# property. Layan finishes the bracelet.
st = "u5-02-sort-two"
F(f"grade1-math-t1/{st}.json", "خرز الإسوارة", [
    S("home", "girl", "بدّي أعمل إسوارة من الخرز الأحمر المربّع بس.", card=("📿", "🟥 🟥 🟥"), cam="wide"),
    S("home", "boy", "هاي خرزة حمرا! بس هي دايرة…", card=("🔴", "؟"), p="boy:think"),
    B("teacher", "هلّق منفرز حسب صفتين مع بعض: اللون والشكل.", ["أَفْرِزُ حَسَبَ صِفَتَيْنِ", "أَحْمَرُ + مُرَبَّعٌ"], e="📿", p="teacher:wave", cam="wide"),
    M("teacher", "النموذج: مربّع أحمر. منختار اللي أحمر ومربّع بنفس الوقت.", sort_([sh("square", RED), sh("circle", RED), sh("square", BLUE), sh("square", RED), sh("triangle", RED)],
                                                                             [0, 3], sh("square", RED), "أَحْمَرُ وَمُرَبَّعٌ"), title="صِفَتانِ",
      stop=Q("الدّائِرَةُ الْحَمْراءُ مَعَ الْمُرَبَّعاتِ الْحَمْراءِ؟", ["لا تَنْتَمي", "تَنْتَمي"], 0, id=f"g1ma1-{st}-f1")),
    S("class", "boy", "الدايرة الحمرا لونها صح، بس شكلها غلط!", p="boy:point"),
    M("teacher", "وهلّق: أزرق وكبير.", sort_([sh("circle", BLUE, "l"), sh("circle", BLUE, "s"), sh("star", BLUE, "l"), sh("square", GREEN, "l"), sh("triangle", BLUE, "l")],
                                            [0, 2, 4], None, "أَزْرَقُ وَكَبيرٌ"), title="أَزْرَقُ وَكَبيرٌ",
      stop=Q("كَمْ شَكْلاً أَزْرَقَ وَكَبيراً؟", [3, 4, 2], 0, id=f"g1ma1-{st}-f2")),
    S("class", "girl", "الدايرة الزرقا الصغيرة لونها صح، بس حجمها غلط. والمربّع الأخضر كبير، بس لونه غلط.", p="girl:point"),
    B("teacher", "ومنقدر نفرز بتلات صفات: اللون والشكل والحجم.", ["اللَّوْنُ + الشَّكْلُ + الْحَجْمُ", "مُثَلَّثٌ أَخْضَرُ صَغيرٌ"], e="🔺"),
    M("teacher", "دوّروا على مثلّث أخضر صغير.", sort_([sh("triangle", GREEN, "s"), sh("triangle", GREEN, "l"), sh("triangle", YELLOW, "s"), sh("circle", GREEN, "s")],
                                                   [0], sh("triangle", GREEN, "s"), "أَخْضَرُ ، مُثَلَّثٌ ، صَغيرٌ"), title="ثَلاثُ صِفاتٍ",
      stop=Q("الْمُثَلَّثُ الْأَخْضَرُ الْكَبيرُ يُناسِبُ «مُثَلَّثٌ أَخْضَرُ صَغيرٌ»؟", ["لا", "نَعَمْ"], 0, id=f"g1ma1-{st}-f3")),
    B("teacher", "تذكّروا: بتأكّد من كل صفة، وحدة وحدة.", ["أَتَحَقَّقُ مِنْ كُلِّ صِفَةٍ", "صِفَةٌ واحِدَةٌ خَطَأٌ ← لا تَنْتَمي"], e="⭐"),
    S("home", "girl", "خلصت الإسوارة: كل الخرز أحمر ومربّع!", card=("📿", "🟥🟥🟥🟥🟥"), p="girl:cheer"),
    S("home", "boy", "والدايرة الحمرا بعمل فيها إسوارة تانية!", p="girl:cheer boy:cheer"),
], practice=practice(add=[
    say("صِفَتانِ مَعاً", "أَخْتارُ ما يُطابِقُ الصِّفَتَيْنِ كِلْتَيْهِما.", "📿"),
    q(type="classify", prompt="أَخْتارُ الْأَشْكالَ الصَّفْراءَ الْكَبيرَةَ", items=[sh("star", YELLOW, "l"), sh("star", YELLOW, "s"), sh("circle", YELLOW, "l"), sh("circle", RED, "l")],
      answer=[0, 2], id=f"g1ma1-{st}-p1"),
]))


# ------------------------------------------------------------------ u5-03 data tables: «يوم السلطة»
# Mum's shopping list is a little table (5 bananas). In class: a data table puts each kind's picture with its number
# (favourite vegetables: potato 15, cucumber 9, tomato 10 — most potato, least cucumber); to make one we count each kind
# and write the number by its picture (transport: car 7, bus 10, bike 5; toys: plane 6, teddy 8, car 6); Khaled's claim
# that the car is the favourite toy is wrong. Home: the twins make a table of the family's favourite fruit.
st = "u5-03-data-tables"
FRUIT_LIST = [("🍐", "إِجّاصٌ", 3), ("🍊", "بُرْتُقالٌ", 2), ("🥦", "بروكلي", 4), ("🍎", "تُفّاحٌ", 1), ("🍌", "مَوْزٌ", 5)]
VEG = [("🥔", "الْبَطاطا", 15), ("🥒", "الْخِيارُ", 9), ("🍅", "الْبَنْدورَةُ", 10)]
F(f"grade1-math-t1/{st}.json", "يوم السلطة", [
    S("home", "mom", "رايحين عالدكّانة. هاي قائمة المشتريات.", card=("📝", "قائِمَةُ الْمُشْتَرَياتِ"), cam="wide"),
    M("mom", "شوفوا: جنب كل صورة رقم. كم موزة بدنا؟", pict("قائِمَةُ الْمُشْتَرَياتِ", FRUIT_LIST), title="قائِمَةٌ", set="home",
      stop=Q("كَمْ مَوْزَةً في الْقائِمَةِ؟", [5, 3, 1], 0, id=f"g1ma1-{st}-f1")),
    S("home", "boy", "خمس موزات! القائمة بتريّحنا.", p="boy:cheer"),
    B("teacher", "صباح الخير! سألنا الطلّاب عن الخضار اللي بيحبّوها، ورتّبنا الأجوبة بجدول.", ["جَدْوَلُ الْبَياناتِ", "صورَةٌ + عَدَدٌ"], e="📋", p="teacher:wave", cam="wide"),
    M("teacher", "عشرة بيحبّوا البندورة. والبطاطا 15: أكتر وحدة!", pict("الْخُضارُ الْمُفَضَّلَةُ", VEG), title="الْخُضارُ الْمُفَضَّلَةُ",
      stop=Q("ما الْخُضارُ الَّتي يُفَضِّلُها أَكْبَرُ عَدَدٍ؟", ["الْبَطاطا", "الْخِيارُ", "الْبَنْدورَةُ"], 0, id=f"g1ma1-{st}-f2")),
    S("class", "girl", "والخيار 9 بس: هو الأقلّ!", p="girl:point"),
    B("teacher", "كيف بنعمل الجدول؟ منعدّ كل نوع، ومنكتب عدده جنب صورته.", ["أَعُدُّ كُلَّ نَوْعٍ", "أَكْتُبُ عَدَدَهُ بِجانِبِ صورَتِهِ"], e="✍️"),
    M("teacher", "سألنا ناس كيف بيوصلوا: عدّينا السيّارات: سبعة.", dict(kind="count", n=7, emoji="🚗", text="7"), title="أَعُدُّ"),
    M("teacher", "والباص 10، والبسكليت 5.", pict("وَسيلَةُ النَّقْلِ", [("🚗", "السَّيّارَةُ", 7), ("🚌", "الْحافِلَةُ", 10), ("🚲", "الدَّرّاجَةُ", 5)]), title="وَسيلَةُ النَّقْلِ"),
    S("class", "boy", "الباص أكتر شي، والبسكليت أقلّ شي.", p="boy:point"),
    M("teacher", "سألنا 20 ولد عن لعبتهم: الطيّارة 6، الدبّ 8، السيّارة 6. خالد قال: السيّارة أكتر وحدة.",
      pict("اللُّعْبَةُ الْمُفَضَّلَةُ", [("✈️", "الطّائِرَةُ", 6), ("🧸", "الدُّبُّ", 8), ("🚙", "السَّيّارَةُ", 6)]), title="قَوْلُ خالِدٍ",
      stop=Q("قالَ خالِدٌ: السَّيّارَةُ أَكْثَرُ الْأَلْعابِ تَفْضيلاً. قَوْلُهُ:", ["خَطَأٌ: الدُّبُّ 8", "صَحيحٌ"], 0, id=f"g1ma1-{st}-f3")),
    B("teacher", "تذكّروا: الجدول بيرتّب المعلومات، ومنه منعرف الأكتر والأقلّ.", ["الْجَدْوَلُ يُنَظِّمُ الْبَياناتِ", "أَقْرَأُ: الْأَكْثَرُ · الْأَقَلُّ"], e="⭐"),
    S("home", "girl", "ماما، عملنا جدول للعيلة: شو الفاكهة اللي بتحبّوها؟", card=("📋", "🍎 ؟ · 🍌 ؟ · 🍇 ؟"), p="girl:cheer"),
    S("home", "mom", "أنا بحبّ العنب! اكتبوني بالجدول.", p="mom:cheer girl:cheer boy:cheer", at=520),
], practice=practice(add=[
    say("جَدْوَلُ الْبَياناتِ", "أَعُدُّ كُلَّ نَوْعٍ، وَأَكْتُبُ عَدَدَهُ بِجانِبِ صورَتِهِ.", "📋"),
    q(type="number", prompt="كَمْ طالِباً يُفَضِّلُ الْخِيارَ؟", answer=9, chart=dict(title="الْخُضارُ الْمُفَضَّلَةُ", rows=[dict(e=e, t=t, n=n) for e, t, n in VEG]), id=f"g1ma1-{st}-p1"),
]))


# ------------------------------------------------------------------ u5-04 pictographs: «قلوب الألوان»
# The class picks favourite colours and each child sticks a heart in the colour's row. In class: a pictograph uses one
# picture for each one, with a key (red 7, yellow 5, blue 4); rainy days by week (3, 2, 4, 1); Maram's family fruit
# (apple 5, orange 3, banana 5); hobbies (reading 5, drawing 3, photography 8); asking 5 more people changes the
# pictograph. At home the twins show Dad their hearts.
st = "u5-04-pictographs"
COLOURS = [("🔴", "الْأَحْمَرُ", 7), ("🟡", "الْأَصْفَرُ", 5), ("🔵", "الْأَزْرَقُ", 4)]
F(f"grade1-math-t1/{st}.json", "قلوب الألوان", [
    B("teacher", "صباح الخير! شو لونكم المفضّل؟ كل واحد بيلزق قلب بصفّ لونه.", ["اللَّوْنُ الْمُفَضَّلُ", "🔴 · 🟡 · 🔵"], e="❤️", p="teacher:wave", cam="wide"),
    S("class", "girl", "أنا بحبّ الأحمر! لزقت قلبي هون.", card=("🔴", "❤️"), p="girl:cheer"),
    S("class", "boy", "وأنا الأزرق!", card=("🔵", "❤️"), p="boy:cheer"),
    B("teacher", "هيك عملنا تمثيل بالصور: كل صورة بتمثّل طالب واحد. وهاد اسمه المفتاح.", ["التَّمْثيلُ بِالصُّوَرِ", "الْمِفْتاحُ: كُلُّ ❤️ يُمَثِّلُ طالِباً واحِداً"], e="🔑"),
    M("teacher", "الأحمر سبع قلوب، والأصفر خمسة، والأزرق أربعة.", pict("اللَّوْنُ الْمُفَضَّلُ", COLOURS, "❤️", "الْمِفْتاحُ: كُلُّ ❤️ يُمَثِّلُ طالِباً واحِداً"), title="اللَّوْنُ الْمُفَضَّلُ",
      stop=Q("كَمْ طالِباً يُفَضِّلُ اللَّوْنَ الْأَحْمَرَ؟", [7, 5, 4], 0, id=f"g1ma1-{st}-f1")),
    M("teacher", "ومنقدر نرسم الأيّام الماطرة: كل غيمة يوم.", pict("الْأَيّامُ الْماطِرَةُ", [("1️⃣", "الْأُسْبوعُ الْأَوَّلُ", 3), ("2️⃣", "الْأُسْبوعُ الثّاني", 2),
                                                                                         ("3️⃣", "الْأُسْبوعُ الثّالِثُ", 4), ("4️⃣", "الْأُسْبوعُ الرّابِعُ", 1)], "☁️", "الْمِفْتاحُ: كُلُّ ☁️ يَوْمٌ ماطِرٌ"),
      title="الْأَيّامُ الْماطِرَةُ",
      stop=Q("في أَيِّ أُسْبوعٍ كانَتِ الْأَيّامُ الْماطِرَةُ أَكْثَرَ؟", ["الثّالِثِ", "الْأَوَّلِ", "الرّابِعِ"], 0, id=f"g1ma1-{st}-f2")),
    S("class", "girl", "بالأسبوع الرابع غيمة وحدة بس!", p="girl:point"),
    M("teacher", "مرام سألت عيلتها عن الفاكهة: التفّاح 5، البرتقال 3، الموز 5.", pict("الْفاكِهَةُ الْمُفَضَّلَةُ", [("🍎", "التُّفّاحُ", 5), ("🍊", "الْبُرْتُقالُ", 3), ("🍌", "الْمَوْزُ", 5)], "🙂",
                                                                                                    "الْمِفْتاحُ: كُلُّ 🙂 يُمَثِّلُ شَخْصاً واحِداً"), title="فاكِهَةُ عائِلَةِ مَرام"),
    S("class", "boy", "التفّاح والموز متساويين: كل واحد خمسة!", p="boy:point"),
    M("teacher", "والهوايات: القراءة 5، الرسم 3، التصوير 8.", pict("الْهِوايَةُ الْمُفَضَّلَةُ", [("📖", "الْقِراءَةُ", 5), ("🎨", "الرَّسْمُ", 3), ("📷", "التَّصْويرُ", 8)], "🙂",
                                                                                   "الْمِفْتاحُ: كُلُّ 🙂 يُمَثِّلُ شَخْصاً واحِداً"), title="الْهِوايَةُ الْمُفَضَّلَةُ"),
    B("teacher", "وإذا سألنا 5 أشخاص كمان؟ بيزيدوا صور، والتمثيل بيتغيّر.", ["+ 5 أَشْخاصٍ ← صُوَرٌ أَكْثَرُ", "يَتَغَيَّرُ التَّمْثيلُ بِالصُّوَرِ"], e="🤔",
      stop=Q("إِذا سَأَلْنا 5 أَشْخاصٍ آخَرينَ، يَتَغَيَّرُ التَّمْثيلُ بِالصُّوَرِ.", ["صَحيحٌ", "خَطَأٌ"], 0, id=f"g1ma1-{st}-f3")),
    B("teacher", "تذكّروا: صورة لكل واحد، ومفتاح بيحكي شو بتمثّل الصورة.", ["صورَةٌ لِكُلِّ واحِدٍ", "الْمِفْتاحُ يُبَيِّنُ ماذا تُمَثِّلُ الصّورَةُ"], e="⭐"),
    S("home", "girl", "بابا، الأحمر ربح بصفّنا: سبع قلوب!", card=("❤️", "🔴 7"), p="girl:cheer"),
    S("home", "dad", "وأنا بزيد قلب أحمر كمان!", p="dad:cheer girl:cheer boy:cheer"),
], practice=practice(add=[
    say("التَّمْثيلُ بِالصُّوَرِ", "صورَةٌ لِكُلِّ واحِدٍ، وَالْمِفْتاحُ يُبَيِّنُ ماذا تُمَثِّلُ.", "❤️"),
    q(type="number", prompt="كَمْ شَخْصاً يُفَضِّلُ التَّصْويرَ؟", answer=8,
      chart=dict(title="الْهِوايَةُ الْمُفَضَّلَةُ", rows=[dict(e="📖", t="الْقِراءَةُ", n=5), dict(e="🎨", t="الرَّسْمُ", n=3), dict(e="📷", t="التَّصْويرُ", n=8)], sym="🙂",
                 key="الْمِفْتاحُ: كُلُّ 🙂 يُمَثِّلُ شَخْصاً واحِداً"), id=f"g1ma1-{st}-p1"),
]))


# ------------------------------------------------------------------ u5-05 reading pictographs: «رحلة المتحف»
# The class must choose a museum for its trip. In class: read a pictograph (favourite sport: football 6, basketball 3,
# tennis 4 — most, least, and 6 − 3 = 3 more); favourite flower (rose 5, black iris 6, lily 3); breakfast (foul 4,
# eggs 5, labneh 2); Noha's question whose answer is "the rabbit" (sheep 6, rabbit 8, chicken 3). The trip vote:
# children's museum 7, Jordan Museum 4, cars museum 5 → the children's museum.
st = "u5-05-read-pictographs"
KEY = "الْمِفْتاحُ: كُلُّ 🙂 يُمَثِّلُ طالِباً واحِداً"
SPORT = [("⚽", "كُرَةُ الْقَدَمِ", 6), ("🏀", "كُرَةُ السَّلَّةِ", 3), ("🎾", "التِّنِسُ", 4)]
F(f"grade1-math-t1/{st}.json", "رحلة المتحف", [
    B("teacher", "صباح الخير! رحلتنا الجاية لمتحف. منصوّت ومنرسم الأصوات.", ["رِحْلَةُ الصَّفِّ", "🏛️ أَيُّ مَتْحَفٍ؟"], e="🚌", p="teacher:wave", cam="wide"),
    S("class", "boy", "أنا بدّي متحف السيّارات!", p="boy:cheer"),
    S("class", "girl", "وأنا متحف الأطفال!", p="girl:cheer"),
    B("teacher", "قبل ما نعدّ، منتعلّم نقرأ التمثيل بالصور: العنوان، والصفوف، والمفتاح.", ["أَقْرَأُ الْعُنْوانَ", "أَعُدُّ الصُّوَرَ في كُلِّ صَفٍّ", "أَنْظُرُ إِلى الْمِفْتاحِ"], e="👀"),
    M("teacher", "الرياضة المفضّلة: كرة القدم 6، السلّة 3، التنس 4.", pict("الرِّياضَةُ الْمُفَضَّلَةُ", SPORT, "🙂", KEY), title="الرِّياضَةُ الْمُفَضَّلَةُ",
      stop=Q("ما الرِّياضَةُ الَّتي يُفَضِّلُها أَقَلُّ عَدَدٍ؟", ["كُرَةُ السَّلَّةِ", "كُرَةُ الْقَدَمِ", "التِّنِسُ"], 0, id=f"g1ma1-{st}-f1")),
    S("class", "boy", "كرة القدم الأكتر!", p="boy:point"),
    B("teacher", "كم واحد بيحبّ كرة القدم أكتر من السلّة؟ منطرح: 6 − 3 = 3.", ["⚽ 6 − 🏀 3 = 3"], e="➖",
      stop=Q("كَمْ يَزيدُ مُحِبّو كُرَةِ الْقَدَمِ عَلى مُحِبّي كُرَةِ السَّلَّةِ؟", [3, 9, 6], 0, id=f"g1ma1-{st}-f2")),
    M("teacher", "والزهرة المفضّلة: الجوري 5، السوسنة السودا 6، الزنبق 3.", pict("الزَّهْرَةُ الْمُفَضَّلَةُ", [("🌹", "الْجوري", 5), ("🪻", "السَّوْسَنَةُ السَّوْداءُ", 6), ("🌼", "الزَّنْبَقُ", 3)], "🌸"),
      title="الزَّهْرَةُ الْمُفَضَّلَةُ"),
    M("teacher", "والفطور: الفول 4، البيض 5، اللبنة 2. البيض الأكتر.", pict("الْفَطورُ الْمُفَضَّلُ", [("🫘", "الْفولُ", 4), ("🥚", "الْبَيْضُ", 5), ("🥛", "اللَّبْنَةُ", 2)], "🙂", KEY),
      title="الْفَطورُ الْمُفَضَّلُ"),
    M("teacher", "نهى كتبت سؤال جوابه: الأرنب. شو ممكن يكون السؤال؟", pict("الْحَيَوانُ الْمُفَضَّلُ", [("🐑", "الْخَروفُ", 6), ("🐰", "الْأَرْنَبُ", 8), ("🐔", "الدَّجاجَةُ", 3)], "🙂", KEY),
      title="سُؤالُ نُهى",
      stop=Q("أَيُّ سُؤالٍ جَوابُهُ «الْأَرْنَبُ»؟", ["ما الْحَيَوانُ الْأَكْثَرُ تَفْضيلاً؟", "ما الْحَيَوانُ الْأَقَلُّ تَفْضيلاً؟"], 0, id=f"g1ma1-{st}-f3")),
    M("teacher", "وهاي أصوات الرحلة: متحف الأطفال 7، متحف الأردن 4، متحف السيّارات 5.", pict("الْمَتْحَفُ الْمُفَضَّلُ", [("🧸", "مَتْحَفُ الْأَطْفالِ", 7), ("🏛️", "مَتْحَفُ الْأُرْدُنِّ", 4), ("🚗", "مَتْحَفُ السَّيّاراتِ", 5)], "🙂", KEY),
      title="رِحْلَةُ الْمَتْحَفِ"),
    S("class", "girl", "متحف الأطفال 7: الأكتر! رح نروح عليه.", p="girl:cheer"),
    B("teacher", "تذكّروا: بعدّ الصور، وبقارن: مين الأكتر، مين الأقلّ، وقدّيش الفرق.", ["الْأَكْثَرُ · الْأَقَلُّ", "الْفَرْقُ بِالطَّرْحِ"], e="⭐"),
    S("class", "boy", "ومتحف السيّارات المرّة الجاية!", p="boy:cheer girl:cheer"),
], practice=practice(add=[
    say("أَقْرَأُ التَّمْثيلَ بِالصُّوَرِ", "أَعُدُّ الصُّوَرَ، وَأُقارِنُ، وَأَجِدُ الْفَرْقَ.", "👀"),
    q(type="number", prompt="كَمْ يَزيدُ مُحِبّو كُرَةِ الْقَدَمِ عَلى مُحِبّي التِّنِسِ؟", expr="6 − 4 = ?", answer=2,
      chart=dict(title="الرِّياضَةُ الْمُفَضَّلَةُ", rows=[dict(e=e, t=t, n=n) for e, t, n in SPORT], sym="🙂", key=KEY), id=f"g1ma1-{st}-p1"),
]))


# ------------------------------------------------------------------ u5-06 game, favourite colour: «القلب الفائز»
# In class the children play "favourite colour": each picks a colour, the pointer is spun 14 times, and a heart is
# coloured for the colour it stops on. The results make a pictograph (red 6, yellow 2, blue 2, green 4): red first,
# green second.
st = "u5-06-game-color"
WHEEL = [(RED, "أَحْمَرُ"), (YELLOW, "أَصْفَرُ"), (BLUE, "أَزْرَقُ"), (GREEN, "أَخْضَرُ")]
GAME = [("🔴", "الْأَحْمَرُ", 6), ("🟡", "الْأَصْفَرُ", 2), ("🔵", "الْأَزْرَقُ", 2), ("🟢", "الْأَخْضَرُ", 4)]
F(f"grade1-math-t1/{st}.json", "القلب الفائز", [
    B("teacher", "يلّا نلعب «اللون المفضّل»! كل لاعب بيختار لون.", ["لُعْبَةُ اللَّوْنِ الْمُفَضَّلِ", "🔴 · 🟡 · 🔵 · 🟢"], e="🎡", p="teacher:wave", cam="wide"),
    S("class", "girl", "أنا بختار الأحمر!", card=("🔴", "لَيان"), p="girl:cheer"),
    S("class", "boy", "وأنا الأخضر!", card=("🟢", "سامي"), p="boy:cheer"),
    M("teacher", "منلفّ المؤشّر. وين ما يوقف، منلوّن قلب لهاد اللون.", spin(WHEEL, 0), title="أُدَوِّرُ الْمُؤَشِّرَ"),
    S("class", "girl", "وقف على الأحمر! بلوّن قلب أحمر.", card=("🔴", "❤️"), p="girl:cheer",
      stop=Q("وَقَفَ الْمُؤَشِّرُ عَلى الْأَحْمَرِ. أُلَوِّنُ قَلْباً:", ["أَحْمَرَ", "أَخْضَرَ"], 0, id=f"g1ma1-{st}-f1")),
    M("teacher", "لفّة تانية… وقف على الأخضر!", spin(WHEEL, 3), title="لَفَّةٌ ثانِيَةٌ"),
    S("class", "boy", "قلب أخضر إلي!", card=("🟢", "❤️"), p="boy:cheer"),
    S("class", "teacher", "لفّينا 14 مرّة، وكتبنا كل لون وقف عليه.", card=("🎡", "🔴🟢🔴🟡🔵🔴🟢🟡🔴🟢🔴🔵🟢🔴")),
    S("class", "girl", "بعدّ الأحمر: 1، 2، 3، 4، 5، 6! وبلوّن ستّ قلوب.", card=("🔴", "❤️❤️❤️❤️❤️❤️"), p="girl:point"),
    M("teacher", "هاي القلوب: الأحمر 6، الأصفر 2، الأزرق 2، الأخضر 4.", pict("اللَّوْنُ الْمُفَضَّلُ", GAME, "❤️", "الْمِفْتاحُ: كُلُّ ❤️ مَرَّةٌ واحِدَةٌ"), title="النَّتائِجُ",
      stop=Q("مَنِ الْفائِزُ الْأَوَّلُ؟", ["الْأَحْمَرُ", "الْأَخْضَرُ", "الْأَصْفَرُ"], 0, id=f"g1ma1-{st}-f2")),
    S("class", "girl", "الأحمر 6: الأوّل! ربحت!", p="girl:cheer"),
    S("class", "boy", "والأخضر 4: أنا التاني!", p="boy:cheer",
      stop=Q("مَنِ الثّاني؟", ["الْأَخْضَرُ", "الْأَزْرَقُ", "الْأَصْفَرُ"], 0, id=f"g1ma1-{st}-f3")),
    B("teacher", "برافو! جمعنا بيانات، ومثّلناها بالقلوب، وعرفنا مين ربح.", ["أَجْمَعُ الْبَياناتِ", "أُمَثِّلُها بِالصُّوَرِ", "أَقْرَأُ: الْأَوَّلُ وَالثّاني"], e="🏆"),
    S("class", "boy", "يلّا جولة كمان!", p="girl:cheer boy:cheer"),
], practice=practice())


# ------------------------------------------------------------------ u5-07 unit review, data: «حفلة الصفّ»
# The class gets ready for an end-of-term party. Sorting the paper decorations by shape (the triangles), the party
# hats by shape and size (big top hats), and a pictograph of the favourite meat for lunch (fish 7, chicken 9, lamb 5:
# most chicken, least lamb). The teacher sums up the unit.
st = "u5-07-unit-test"
F(f"grade1-math-t1/{st}.json", "حفلة الصفّ", [
    B("teacher", "صباح الخير! بكرة حفلة آخر الفصل. يلّا نجهّز!", ["حَفْلَةُ الصَّفِّ 🎉"], e="🎉", p="teacher:wave", cam="wide"),
    S("class", "girl", "بدّنا نزيّن الصفّ بالمثلّثات بس.", card=("🔺", "زينَةٌ"), p="girl:point"),
    M("teacher", "فرزوا حسب الشكل: كل المثلّثات، شو ما كان لونها.", sort_([sh("triangle", GREEN), sh("square", PURPLE), sh("triangle", RED), sh("hexagon", SKY), sh("triangle", YELLOW)],
                                                                       [0, 2, 4], None, "الشَّكْلُ: مُثَلَّثٌ"), title="أَفْرِزُ حَسَبَ الشَّكْلِ",
      stop=Q("كَمْ مُثَلَّثاً؟", [3, 2, 5], 0, id=f"g1ma1-{st}-f1")),
    S("class", "boy", "ومنقدر نفرزهم بطريقة تانية: حسب اللون!", p="boy:think"),
    M("teacher", "هلّق بدنا الأصفر بس: مثلّث واحد أصفر.", sort_([sh("triangle", GREEN), sh("square", PURPLE), sh("triangle", RED), sh("hexagon", SKY), sh("triangle", YELLOW)],
                                                     [4], None, "اللَّوْنُ: أَصْفَرُ"), title="أَفْرِزُ حَسَبَ اللَّوْنِ"),
    S("class", "girl", "والقبّعات! بدّنا القبّعة العالية الكبيرة بس.", card=("🎩", "كَبيرَةٌ"), p="girl:think"),
    M("teacher", "صفتين: الشكل والحجم. القبّعة الصغيرة ما بتنفع.", sort_([em("🎩", "l"), em("👒", "l"), em("🎩", "s"), em("🎩", "l"), em("🧢", "l")], [0, 3], em("🎩", "l"),
                                                                    "🎩 + كَبيرَةٌ"), title="صِفَتانِ",
      stop=Q("الْقُبَّعَةُ 🎩 الصَّغيرَةُ تُناسِبُ؟", ["لا", "نَعَمْ"], 0, id=f"g1ma1-{st}-f2")),
    S("class", "girl", "وشو الغدا؟ يلّا نسأل الصفّ!", p="girl:think"),
    M("teacher", "اللحم المفضّل: السمك 7، الدجاج 9، الغنم 5.", pict("اللَّحْمُ الْمُفَضَّلُ", [("🐟", "السَّمَكُ", 7), ("🍗", "الدَّجاجُ", 9), ("🥩", "الْغَنَمُ", 5)], "🧍",
                                                                   "الْمِفْتاحُ: كُلُّ 🧍 يُمَثِّلُ طالِباً"), title="اللَّحْمُ الْمُفَضَّلُ",
      stop=Q("ما اللَّحْمُ الَّذي يُفَضِّلُهُ أَكْبَرُ عَدَدٍ؟", ["الدَّجاجُ", "السَّمَكُ", "الْغَنَمُ"], 0, id=f"g1ma1-{st}-f3")),
    S("class", "boy", "الدجاج 9: الأكتر. والغنم 5: الأقلّ.", p="boy:point"),
    B("teacher", "برافو! بوحدة البيانات تعلّمنا:", ["الْفَرْزُ: صِفَةٌ واحِدَةٌ · صِفَتانِ", "جَداوِلُ الْبَياناتِ", "التَّمْثيلُ بِالصُّوَرِ وَقِراءَتُهُ"], e="🏆"),
    S("class", "girl", "يعني غدا الحفلة دجاج! وجاهزين للاختبار.", p="girl:cheer boy:cheer"),
], practice=practice())
