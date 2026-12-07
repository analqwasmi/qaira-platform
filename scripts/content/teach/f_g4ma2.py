"""Grade 4 maths, term 2: lesson films (units 6–10). Each lesson has its own story, told by the twins' family (crew a),
with the whole lesson explained in class on animated boards (life/FracInsert.tsx and the other inserts)."""
from lib import B, F, I, M, Q, S, practice, q, say


def fr(id, prompt, n, d, w=None, **k):
    """a «type the fraction» stop or exercise"""
    return dict(type="fracin", prompt=prompt, n=n, d=d, **({"w": w} if w is not None else {}), id=id, **k)


def cmpq(id, a, b, ans):
    """a «> < =» choice"""
    return Q(f"{a} ○ {b}", [">", "<", "="], [">", "<", "="].index(ans), id=id)


# ------------------------------------------------------------------ u6-01 equivalent fractions: «لوحا الشوكولاتة»
# Two identical chocolate bars: Sami's breaks into 3 big pieces and he eats 2, Layan's into 6 small ones and she eats 4,
# and each says the other ate less. In class: equal bars cut finer (×), regrouped (÷), simplest form, Dad's 8 hours of
# sleep as a third of the day. At home they find they ate the same, and have the same left.
F("grade4-math-t2/u6-01-equivalent-fractions.json", "لوحا الشوكولاتة", [
    S("home", "boy", "ماما! أنا أكلت قطعتين من تلاتة من لوح الشوكولاتة، وليان أكلت أربع قطع! يعني هي أكلت أكتر.", p="boy:point", cam="wide"),
    S("home", "girl", "بس لوحي مقسوم ستّ قطع صغار! ولوحي ولوحك نفس الحجم بالزبط.", p="girl:hold"),
    S("home", "mom", "قطعتين من تلاتة، وأربعة من ستّة… مين أكل أكتر فعلاً؟ هاد سؤال للمعلّمة بكرة.", p="mom:think", card=("🍫", "2/3 أم 4/6؟")),
    # class
    B("teacher", "الكسر بيحكيلنا كم جزء أخدنا من كم جزء متساوي. البسط فوق: الأجزاء اللي أخدناها. والمقام تحت: عدد الأجزاء المتساوية كلّها.",
      ["البسطُ: الأجزاءُ المأخوذة", "المقامُ: عددُ الأجزاءِ المتساوية"], e="🍫", p="teacher:wave", cam="wide"),
    I("teacher", "هاد لوح سامي: تلات أجزاء، وأكل جزأين، يعني تلتين. وهاد لوح ليان بنفس الحجم: كل جزء انقسم لجزأين، فصار ستّة أجزاء، والمظلّل صار أربعة. شوفوا الخط الأخضر: نفس الطول بالزبط! يعني تلتين بيساوو أربعة أسداس.", "feq",
      n=2, d=3, m=2, stop=dict(type="fshade", prompt="ظلّلْ ما يكافئُ 1/2 من شريطٍ فيه 8 أجزاء", d=8, k=4, id="g4ma2-eq-f1")),
    S("class", "boy", "يعني لمّا بنضرب فوق وتحت بنفس العدد، الكسر ما بيتغيّر؟", p="boy:think"),
    I("teacher", "بالزبط! الكسور اللي بتمثّل نفس الكمّية اسمها كسور متكافئة. ولنلاقي كسر مكافئ، بنضرب البسط والمقام بنفس العدد. خمسين: بنقسم كل جزء لتلات أجزاء، يعني بنضرب فوق وتحت بتلاتة، فبتصير ستّة على خمسطعش.", "feq",
      n=2, d=5, m=3, stop=fr("g4ma2-eq-f2", "أكتبُ كسراً مكافئاً للكسرِ 3/4 بالضربِ في 2", 6, 8, expr="3/4 = ?", exact=True)),
    S("class", "girl", "وإذا بدّنا نرجع لكسر بأرقام أصغر؟", p="girl:think"),
    I("teacher", "بنقسم البسط والمقام على نفس العدد. ستّة على تسعة: بنقسم فوق وتحت على تلاتة، يعني كل تلات أجزاء صغار بيصيروا جزء واحد كبير. صارت تنين على تلاتة.", "feq",
      n=6, d=9, m=3, rev=True),
    B("teacher", "والكسر بيكون بأبسط صورة لمّا ما في عدد بيقسم البسط والمقام مع بعض غير الواحد. تنين على تلاتة: ما في عدد بيقسم التنين والتلاتة مع بعض، فهي بأبسط صورة.",
      ["أبسطُ صورة: لا يقسمُ البسطَ والمقامَ معاً إلّا 1", "6/9 = 2/3"], e="⭐",
      stop=fr("g4ma2-eq-f3", "أكتبُ الكسرَ 8/12 في أبسطِ صورة", 2, 3, expr="8/12 = ?", simplest=True)),
    B("teacher", "ومثال من حياتنا: أبو سامي بنام تمن ساعات من أربعة وعشرين ساعة باليوم. بنقسم فوق وتحت على تنين، ومرّة كمان، ومرّة كمان، لحد ما نوصل لأبسط صورة: واحد على تلاتة. يعني بنام تلت اليوم!",
      ["8/24 = 4/12 = 2/6 = 1/3"], e="😴"),
    # home
    S("home", "boy", "ماما! أنا أكلت تلتين، وليان أكلت أربع أسداس… طلعنا متساويين!", p="boy:cheer", cam="wide"),
    S("home", "girl", "وحتى الباقي: إلي ضلّ سدسين، ولسامي ضلّ تلت. نفس الشي!", p="girl:hold"),
    S("home", "mom", "برافو! الكسر ممكن يلبس أكتر من لبسة، وقيمته بتضلّ نفسها.", p="mom:cheer girl:cheer boy:cheer", cam="wide"),
], practice=practice(drop=["g4ma2-equivalent-explore-1"], add=[
    say("أصنعُ كسوراً متكافئة", "أضربُ أو أقسمُ البسطَ والمقامَ في العددِ نفسِه.", "🍫"),
    q(type="fshade", prompt="ظلّلْ ما يكافئُ 3/4 من شريطٍ فيه 8 أجزاء", d=8, k=6, id="g4ma2-eq-try-1"),
    q(type="bins", prompt="متكافئانِ أم لا؟", bins=[dict(t="متكافئان", e="✅"), dict(t="غيرُ متكافئين", e="❌")],
      items=[dict(t="1/2 و 4/8", b=0), dict(t="2/3 و 4/9", b=1), dict(t="3/4 و 9/12", b=0), dict(t="2/5 و 4/12", b=1), dict(t="1/3 و 3/9", b=0), dict(t="5/6 و 10/18", b=1)], id="g4ma2-eq-sort-1"),
    q(type="match", prompt="أصلُ كلَّ كسرٍ بكسرٍ يكافئُه", pairs=[["1/2", "5/10"], ["2/3", "8/12"], ["3/5", "6/10"], ["1/4", "3/12"]], id="g4ma2-eq-match-1"),
    q(type="fracin", prompt="أكتبُ الكسرَ 12/18 في أبسطِ صورة", n=2, d=3, expr="12/18 = ?", simplest=True, id="g4ma2-eq-simp-1"),
]))


# ------------------------------------------------------------------ u6-02 adding and subtracting like fractions: «درب الغابة»
# Dad and the twins walk a forest trail of 8 equal stages. They walk 3 stages, rest, then 2 more, and Sami adds the
# denominators too (5/16). In class: like fractions, adding on one bar (the parts keep their size, so the denominator
# stays), simplest form, taking away by crossing out parts. Back on the trail they work out what is left: 3/8.
F("grade4-math-t2/u6-02-add-subtract-like.json", "درب الغابة", [
    S("park", "dad", "هاد الدرب طوله كيلو، ومقسوم لتمن مراحل متساوية، وعلى آخر كل مرحلة يافطة.", p="dad:point", cam="wide", card=("🥾", "الدربُ 8 مراحلَ متساوية")),
    S("park", "girl", "مشينا لهلّق تلات مراحل! يعني تلات تمنات الدرب.", p="girl:point"),
    S("park", "boy", "وبعد الاستراحة مشينا مرحلتين كمان. يعني تلات تمنات زائد تنين تمنات… خمسة على ستّطعش؟", p="boy:think"),
    S("park", "dad", "ستّطعش؟! الدرب كلّه تمن مراحل بس! خلّي المعلّمة تشرحلك وين الغلطة.", p="dad:hold"),
    # class
    B("teacher", "الكسور اللي إلها نفس المقام اسمها كسور متشابهة. تلات تمنات وتنين تمنات: المقام تمانية بالاتنين، يعني الأجزاء نفس الحجم.",
      ["كسورٌ متشابهة: لها المقامُ نفسُه", "3/8 و 2/8"], e="🥾", p="teacher:wave", cam="wide"),
    I("teacher", "على الشريط: تلات أجزاء من تمانية، وبنزيد جزأين. صاروا خمس أجزاء من تمانية. الأجزاء ما صغرت ولا كبرت، فالمقام بيضلّ تمانية. بنجمع البسطين بس: خمس تمنات.", "fadd",
      a=3, b=2, d=8, stop=fr("g4ma2-like-f1", "أجدُ الناتج: 1/6 + 4/6", 5, 6, expr="1/6 + 4/6 = ?", exact=True)),
    S("class", "boy", "يعني غلطت لمّا جمعت المقامات! وخمسة على ستّطعش أصغر حتى من النص.", p="boy:think"),
    I("teacher", "صح. وإذا الناتج بنقدر نبسّطه، بنكتبه بأبسط صورة. خمس أعشار زائد تلات أعشار: تمن أعشار، وبنقسم فوق وتحت على تنين: أربع أخماس.", "fadd",
      a=5, b=3, d=10, stop=fr("g4ma2-like-f2", "أجدُ الناتجَ في أبسطِ صورة: 3/10 + 5/10", 4, 5, expr="3/10 + 5/10 = ?", simplest=True)),
    S("class", "girl", "والطرح، كيف؟", p="girl:think"),
    I("teacher", "نفس الفكرة: بنطرح البسطين، والمقام بيضلّ كما هو. خمس تمنات ناقص تلات تمنات: بنشطب تلات أجزاء، بيضلّ جزأين. تنين تمنات، وبأبسط صورة: ربع.", "fadd",
      a=5, b=3, d=8, op="-", stop=fr("g4ma2-like-f3", "أجدُ الناتجَ في أبسطِ صورة: 7/9 − 4/9", 1, 3, expr="7/9 − 4/9 = ?", simplest=True)),
    # trail
    S("park", "dad", "يلّا كمّلنا! مشينا خمس تمنات الدرب. قدّيش ضلّ للآخر؟", p="dad:point", cam="wide"),
    S("park", "girl", "الدرب كلّه تمن تمنات. تمن تمنات ناقص خمس تمنات: تلات تمنات!", p="girl:cheer"),
    S("park", "boy", "والمقام ضلّ تمانية، لأنّ المراحل ما تغيّرت. يلّا نكمّل!", p="boy:cheer dad:cheer girl:cheer", cam="wide"),
], practice=practice(drop=["g4ma2-like-fractions-explore-1"], add=[
    say("أجمعُ وأطرحُ على الشريط", "المقامُ يبقى كما هو، وأعملُ على البسطين.", "🥾"),
    q(type="fshade", prompt="أمثّلُ 2/6 + 3/6 على الشريط: ظلّلِ الناتج", d=6, k=5, id="g4ma2-like-try-1"),
    q(type="bins", prompt="أفرزُ: صحيحةٌ أم خاطئة؟", bins=[dict(t="صحيحة", e="✅"), dict(t="خاطئة", e="❌")],
      items=[dict(t="1/5 + 2/5 = 3/5", b=0), dict(t="1/5 + 2/5 = 3/10", b=1), dict(t="5/9 − 2/9 = 3/9", b=0), dict(t="2/4 + 1/4 = 3/8", b=1), dict(t="6/7 − 2/7 = 4/7", b=0), dict(t="3/8 + 3/8 = 6/16", b=1)], id="g4ma2-like-sort-1"),
    q(type="match", prompt="أصلُ كلَّ مسألةٍ بناتجِها", pairs=[["1/8 + 3/8", "4/8"], ["2/6 + 3/6", "5/6"], ["9/10 − 4/10", "5/10"], ["3/5 − 1/5", "2/5"]], id="g4ma2-like-match-1"),
]))


# ------------------------------------------------------------------ u6-03 mixed numbers and improper fractions: «فطاير الزعتر»
# Mum's thyme pies are each cut into 4. After lunch Sami counts 9 pieces on the tray and Layan sees 2 pies and a quarter:
# both are right. In class: a mixed number (whole + fraction), counted into an improper fraction on pies, the shortcut
# whole × denominator + numerator, and packing an improper fraction back into wholes (or dividing). At home the
# neighbour asks for 7 quarters: one pie and three quarters, and half a pie is left for Layan.
F("grade4-math-t2/u6-03-mixed-numbers.json", "فطاير الزعتر", [
    S("home", "mom", "طلعت فطاير الزعتر من الفرن! قسمت كل فطيرة لأربع قطع متساوية.", p="mom:hold", cam="wide", card=("🫓", "كلُّ فطيرةٍ 4 قطع")),
    S("home", "boy", "أكلنا، وضلّ بالصينية… واحد، تنين، تلاتة… تسع قطع!", p="boy:point"),
    S("home", "girl", "لا، ضلّ فطيرتين كاملات وربع فطيرة!", p="girl:point"),
    S("home", "mom", "تنيناتكم صح! بس كل واحد حكاها بطريقة. المعلّمة بتشرحلكم الطريقتين.", p="mom:cheer"),
    # class
    B("teacher", "العدد الكسري إله جزأين: عدد كلّي وكسر. فطيرتين وربع، منكتبها اتنين وربع.",
      ["العددُ الكسريّ = عددٌ كلّيّ + كسر", "2 1/4"], e="🫓", p="teacher:wave", cam="wide"),
    I("teacher", "وإذا عدّينا القطع: كل فطيرة فيها أربع أرباع. فطيرتين: تمن أرباع، وربع كمان: تسع أرباع. تسعة على أربعة اسمه كسر غير فعلي، لأنّ بسطه أكبر من مقامه.", "fmix",
      w=2, n=1, d=4, stop=fr("g4ma2-mix-f1", "أكتبُ 1 2/3 على صورةِ كسرٍ غيرِ فعليّ", 5, 3, expr="1 2/3 = ?", exact=True)),
    S("class", "boy", "يعني بدل ما نعدّ، منضرب الكامل بالمقام ومنزيد البسط؟", p="boy:think"),
    I("teacher", "بالزبط. تلاتة وخمسين: كل واحد كامل فيه خمس أخماس، فالتلاتة فيها خمسطعش خمس، وزائد تنين: سبعطعش خمس.", "fmix", w=3, n=2, d=5),
    B("teacher", "والطريقة السريعة: العدد الكلّي ضرب المقام، وزائد البسط، والمقام بيضلّ نفسه.",
      ["3 × 5 + 2 = 17", "3 2/5 = 17/5"], e="⚡",
      stop=fr("g4ma2-mix-f2", "أكتبُ 4 1/3 على صورةِ كسرٍ غيرِ فعليّ", 13, 3, expr="4 1/3 = ?", exact=True)),
    S("class", "girl", "وكيف بنرجع من الكسر غير الفعلي للعدد الكسري؟", p="girl:think"),
    I("teacher", "بنعبّي الفطاير: كل أربع أرباع بيعملوا فطيرة كاملة. إحدعش ربع: فطيرة، وفطيرة، وبيضل تلات أرباع. يعني اتنين وتلات أرباع.", "fmix",
      w=2, n=3, d=4, dir="toMix", stop=fr("g4ma2-mix-f3", "أكتبُ 10/3 على صورةِ عددٍ كسريّ", 1, 3, w=3, expr="10/3 = ?")),
    B("teacher", "وبالقسمة كمان: إحدعش على أربعة بيطلع اتنين والباقي تلاتة. ناتج القسمة هو العدد الكلّي، والباقي هو البسط.",
      ["11 ÷ 4 = 2 والباقي 3", "11/4 = 2 3/4"], e="➗"),
    # home
    S("home", "mom", "الجارة أم خالد بدها سبع أرباع فطيرة. قدّيش هاد؟", p="mom:think", cam="wide"),
    S("home", "boy", "سبع أرباع: أربعة منهم بيعملوا فطيرة كاملة، وبيضل تلاتة. فطيرة وتلات أرباع!", p="boy:cheer"),
    S("home", "girl", "وبيضلّ معنا تسع أرباع ناقص سبعة: ربعين، يعني نص فطيرة… إلي!", p="girl:cheer mom:cheer", cam="wide"),
], practice=practice(drop=["g4ma2-mixed-explore-1"], add=[
    say("أعدُّ وأعبّي", "كلُّ الأجزاءِ التي تساوي المقامَ تصنعُ واحداً كاملاً.", "🫓"),
    q(type="fshade", prompt="أمثّلُ 9/4 على الفطائر: ظلّلْ 9 أرباع", d=4, k=9, wholes=3, pie=True, id="g4ma2-mix-try-1"),
    q(type="match", prompt="أصلُ كلَّ كسرٍ غيرِ فعليٍّ بالعددِ الكسريِّ الذي يساويه", pairs=[["7/4", "1 3/4"], ["5/2", "2 1/2"], ["10/3", "3 1/3"], ["11/5", "2 1/5"]], id="g4ma2-mix-match-1"),
    q(type="bins", prompt="عددٌ كسريٌّ أم كسرٌ غيرُ فعليّ؟", bins=[dict(t="عددٌ كسريّ"), dict(t="كسرٌ غيرُ فعليّ")],
      items=[dict(t="2 1/3", b=0), dict(t="7/3", b=1), dict(t="1 1/2", b=0), dict(t="9/4", b=1), dict(t="6/6", b=1), dict(t="4 2/5", b=0)], id="g4ma2-mix-sort-1"),
]))


# ------------------------------------------------------------------ u6-04 comparing and ordering: «بسطة العصير»
# The twins sell lemonade in the park from jugs of the same size. Sami's jug has 3/4 left, Layan's 2/3: who has more?
# In class: same denominator (more parts of the same size), same numerator (smaller denominator, bigger parts), a common
# denominator found from the multiples (3/4 = 9/12, 2/3 = 8/12), then mixed numbers ordered on a number line (whole
# numbers first). In the park Sami's jug held more, and the three selling days are put in order.
F("grade4-math-t2/u6-04-compare-order.json", "بسطة العصير", [
    S("park", "girl", "يلّا نبيع ليموناضة بالحديقة! جبنا أباريق كلّها نفس الحجم.", p="girl:wave", cam="wide", card=("🍋", "بسطةُ الليموناضة")),
    S("park", "boy", "إبريقي ضلّ فيه تلات أرباع، وإبريقك ضلّ فيه تلتين. مين عنده أكتر؟", p="boy:think"),
    S("park", "dad", "الأرباع غير الأتلات… لازم نقارن صح. اسألوا المعلّمة بكرة، وبعدين بنكمّل البيع.", p="dad:hold"),
    # class
    I("teacher", "خلّينا نبدأ بالسهل. خمس تمنات وتلات تمنات: نفس المقام، يعني الأجزاء نفس الحجم. اللي عنده أجزاء أكتر هو الأكبر: خمس تمنات أكبر من تلات تمنات.", "fcmp",
      a=[5, 8], b=[3, 8], stop=cmpq("g4ma2-cmp-f1", "7/10", "4/10", ">")),
    S("class", "girl", "وإذا البسط هو نفسه؟", p="girl:think"),
    I("teacher", "تلات أرباع وتلات تمنات: نفس العدد من الأجزاء، تلاتة. بس الربع أكبر من التمن! كل ما كان المقام أصغر، كان الجزء أكبر. فتلات أرباع أكبر.", "fcmp",
      a=[3, 4], b=[3, 8], stop=cmpq("g4ma2-cmp-f2", "2/9", "2/5", "<")),
    S("class", "boy", "طيّب إبريقي تلات أرباع، وإبريق ليان تلتين: لا البسط نفسه، ولا المقام!", p="boy:think"),
    I("teacher", "هون بنوحّد المقامات. بندوّر على أصغر مضاعف مشترك للأربعة والتلاتة. مضاعفات الأربعة: أربعة، تمانية، اتناعش. ومضاعفات التلاتة: تلاتة، ستّة، تسعة، اتناعش. اتناعش! تلات أرباع بتساوي تسعة على اتناعش، وتلتين بيساوو تمانية على اتناعش. وتسعة أكبر من تمانية.", "fcmp",
      a=[3, 4], b=[2, 3], dur=26, stop=cmpq("g4ma2-cmp-f3", "1/2", "3/5", "<")),
    S("class", "girl", "وإذا بدّنا نقارن أعداد كسرية؟ بعنا الخميس ساعتين ونص، والجمعة ساعة وتلات أرباع، والسبت ساعتين وتلت.", p="girl:think"),
    I("teacher", "بنقارن الأعداد الكلّية أوّلاً: ساعة وتلات أرباع هي الأقل، لأنّ عددها الكلّي واحد. وبعدين ساعتين ونص وساعتين وتلت: نفس العدد الكلّي، فبنقارن الكسور: النص أكبر من التلت. والترتيب من الأصغر للأكبر: الجمعة، السبت، الخميس.", "forder",
      items=[[2, 1, 2], [1, 3, 4], [2, 1, 3]], tags=["الخميس", "الجمعة", "السبت"], dir="asc", dur=24,
      stop=dict(type="order", prompt="أرتّبُ تصاعديّاً (من الأصغرِ إلى الأكبر)", items=["1 2/5", "2 1/4", "2 3/4"], id="g4ma2-cmp-f4")),
    # park
    S("park", "boy", "بابا! إبريقي كان فيه أكتر: تسعة على اتناعش، وإبريق ليان تمانية على اتناعش.", p="boy:cheer", cam="wide"),
    S("park", "girl", "والخميس كان أطول يوم بيع. المرّة الجاية بنجيب أباريق أكبر!", p="girl:cheer"),
    S("park", "dad", "صرتوا حكّام مقارنة! يلّا، كاسة ليموناضة إلي، بنص دينار.", p="dad:cheer girl:cheer boy:cheer", cam="wide"),
], practice=practice(drop=["g4ma2-compare-explore-1"], add=[
    say("أقارنُ وأرتّب", "المقامُ نفسُه؟ البسطُ نفسُه؟ وإلّا أوحّدُ المقامات.", "🍋"),
    q(type="bins", prompt="أكبرُ من 1/2 أم أصغرُ منه؟", bins=[dict(t="أكبرُ من 1/2"), dict(t="أصغرُ من 1/2")],
      items=[dict(t="3/4", b=0), dict(t="2/5", b=1), dict(t="5/8", b=0), dict(t="1/3", b=1), dict(t="7/10", b=0), dict(t="3/8", b=1)], id="g4ma2-cmp-sort-1"),
    q(type="order", prompt="أرتّبُ تصاعديّاً", items=["1/6", "1/3", "1/2"], id="g4ma2-cmp-order-1"),
    q(type="truefalse", prompt="3/4 > 5/8", answer=True, id="g4ma2-cmp-tf-1"),
]))
