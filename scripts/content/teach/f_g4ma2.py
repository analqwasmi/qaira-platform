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


def dec(id, prompt, answer, expr=None):
    """a «type the decimal» stop or exercise"""
    return dict(type="decin", prompt=prompt, answer=answer, **({"expr": expr} if expr else {}), id=id)


# ------------------------------------------------------------------ u7-01 tenths: «تطبيق الجري»
# Dad and Sami run a kilometre as 10 laps of the park; after 7 laps the phone app says 0.7 km and nobody knows what the
# point means. In class: a whole cut into 10, tenths in the place-value table, three ways to write them, the number
# line. Back in the park Sami finishes the 10 laps (1 whole km) and Layan's 5 laps make 0.5 km.
F("grade4-math-t2/u7-01-tenths.json", "تطبيق الجري", [
    S("park", "dad", "اليوم بنركض كيلو كامل: عشر لفّات حول الحديقة، وتطبيق الجوّال بيحسبلنا.", p="dad:point", cam="wide"),
    S("park", "boy", "خلّصت سبع لفّات! بس التطبيق كاتب: صفر فاصلة سبعة كيلو. شو يعني؟", p="boy:think", card=("📱", "0.7 km")),
    S("park", "girl", "يمكن يعني سبع لفّات من عشرة؟", p="girl:think"),
    S("park", "dad", "قريب كتير! بكرة اسألوا المعلّمة عن هالفاصلة.", p="dad:hold"),
    # class
    B("teacher", "لمّا نقسم الواحد لعشر أجزاء متساوية، كل جزء اسمه جزء من عشرة، ومنكتبه بالفاصلة العشرية: صفر فاصلة واحد. والعدد اللي فيه رقم أو أكتر يمين الفاصلة اسمه كسر عشري.",
      ["1/10 = 0.1", "جزءٌ من عشرة"], e="🔟", p="teacher:wave", cam="wide"),
    I("teacher", "هاد الكيلو مقسوم لعشر لفّات، وسامي ركض سبعة: سبعة من عشرة. بلوحة المنازل: بالآحاد صفر، لأنه ما خلّص كيلو كامل، وبعد الفاصلة سبعة بمنزلة أجزاء العشرة: صفر فاصلة سبعة. وعلى خط الأعداد بين الصفر والواحد، هون بالزبط.", "dten",
      n=7, dur=24, stop=dict(type="dshade", prompt="أمثّلُ 0.4: ظلّلْ 4 أجزاء", n=4, of=10, id="g4ma2-ten-f1")),
    S("class", "girl", "يعني بنقدر نكتبها بأكتر من طريقة؟", p="girl:think"),
    B("teacher", "صح: كسر عادي سبعة من عشرة، وكسر عشري صفر فاصلة سبعة، وهاي اسمها الصيغة القياسية. وبالكلمات: سبعة من عشرة، وهاي الصيغة اللفظية.",
      ["7/10 = 0.7", "الصيغةُ القياسيّة: 0.7", "الصيغةُ اللفظيّة: سبعةٌ من عشرة"], e="✍️",
      stop=dec("g4ma2-ten-f2", "أكتبُ 3/10 على صورةِ كسرٍ عشريّ", "0.3", "3/10 = ?")),
    S("class", "boy", "وليان ركضت تلات لفّات بس: صفر فاصلة تلاتة. وين بتيجي على الخط؟", p="boy:think"),
    S("class", "teacher", "بنعدّ من الصفر تلات أقسام صغيرة، كل قسم جزء من عشرة. جرّبوا إنتو!", p="teacher:point",
      stop=dict(type="fracline", prompt="أعيّنُ 0.3 على خطِّ الأعداد", d=10, k=3, dec=True, id="g4ma2-ten-f3")),
    # park
    S("park", "boy", "خلّصت العشر لفّات! عشرة من عشرة: كيلو كامل، والتطبيق كاتب واحد!", p="boy:cheer", cam="wide"),
    S("park", "girl", "وأنا ركضت خمس لفّات: صفر فاصلة خمسة، يعني نص كيلو!", p="girl:cheer"),
    S("park", "dad", "أبطال! والمرّة الجاية بنقسم الكيلو لمية قطعة، وبتشوفوا شو بصير.", p="dad:cheer girl:cheer boy:cheer", cam="wide"),
], practice=practice(drop=["g4ma2-tenths-explore-1"], add=[
    say("ألعبُ بالأعشار", "كلُّ جزءٍ من عشرةِ أجزاءٍ متساويةٍ هو 0.1", "🔟"),
    q(type="dshade", prompt="أمثّلُ 0.6 بالنموذج", n=6, of=10, id="g4ma2-ten-try-1"),
    q(type="fracline", prompt="أعيّنُ 0.8 على خطِّ الأعداد", d=10, k=8, dec=True, id="g4ma2-ten-try-2"),
    q(type="match", prompt="أصلُ كلَّ كسرٍ بالكسرِ العشريِّ الذي يساويه", pairs=[["3/10", "0.3"], ["9/10", "0.9"], ["5/10", "0.5"], ["1/10", "0.1"]], id="g4ma2-ten-match-1"),
]))


# ------------------------------------------------------------------ u7-02 hundredths: «لوحة الفسيفساء»
# Mum and the twins make a mosaic like Madaba's on a board of 100 small squares: Layan glues 25 orange squares, Sami 8
# blue ones and calls it 0.8. In class: a hundredth, the hundred grid (a column is a tenth), 0.25 in the table and in
# expanded form, the zero that keeps the tenths place in 0.08, the three forms. At home the empty part is 0.67.
F("grade4-math-t2/u7-02-hundredths.json", "لوحة الفسيفساء", [
    S("home", "mom", "رح نعمل لوحة فسيفساء زي فسيفساء مادبا! اللوحة فيها مية مربّع صغير.", p="mom:hold", cam="wide", card=("🧩", "100 مربّعٍ صغير")),
    S("home", "girl", "أنا لزّقت خمسة وعشرين مربّع برتقالي!", p="girl:cheer"),
    S("home", "boy", "وأنا لزّقت تمانية زرق. يعني صفر فاصلة تمانية من اللوحة؟", p="boy:think"),
    S("home", "mom", "تمانية من مية مش تمانية من عشرة! اسألوا المعلّمة الفرق.", p="mom:think"),
    # class
    B("teacher", "لمّا نقسم الواحد لمية جزء متساوي، كل جزء اسمه جزء من مية، ومنكتبه صفر فاصلة صفر واحد. يعني أجزاء المية بتحتاج منزلتين بعد الفاصلة.",
      ["1/100 = 0.01", "منزلتان بعدَ الفاصلة"], e="🧩", p="teacher:wave", cam="wide"),
    I("teacher", "لوحة ليان: خمسة وعشرين مربّع من مية. كل عامود فيه عشر مربّعات، يعني العامود جزء من عشرة. عامودين وخمس مربّعات: صفر فاصلة اتنين خمسة. بلوحة المنازل: اتنين بأجزاء العشرة، وخمسة بأجزاء المية. وبالصيغة التحليلية: صفر فاصلة اتنين، زائد صفر فاصلة صفر خمسة.", "dhund",
      n=25, dur=26, stop=dict(type="dshade", prompt="أظلّلُ 0.36 من شبكةِ المئة", n=36, of=100, id="g4ma2-hun-f1")),
    S("class", "boy", "وأنا تمانية مربّعات بس، ولا عامود كامل.", p="boy:think"),
    I("teacher", "تمانية من مية: ولا عامود كامل، فبأجزاء العشرة صفر، وبأجزاء المية تمانية: صفر فاصلة صفر تمانية. انتبه: هالصفر بعد الفاصلة مهم كتير، بيحفظ منزلة أجزاء العشرة.", "dhund",
      n=8, stop=dec("g4ma2-hun-f2", "أكتبُ 6/100 على صورةِ كسرٍ عشريّ", "0.06", "6/100 = ?")),
    B("teacher", "والكسر العشري إله تلات صيغ: القياسية صفر فاصلة خمسة تلاتة. واللفظية: تلاتة وخمسين من مية. والتحليلية: صفر فاصلة خمسة، زائد صفر فاصلة صفر تلاتة.",
      ["القياسيّة: 0.53", "اللفظيّة: ثلاثةٌ وخمسون من مئة", "التحليليّة: 0.5 + 0.03"], e="✍️",
      stop=dec("g4ma2-hun-f3", "أكملُ الصيغةَ التحليليّة", "0.07", "0.47 = 0.4 + ?")),
    # home
    S("home", "mom", "صارت اللوحة تحفة! بس كم ضلّ منها فاضي؟", p="mom:point", cam="wide"),
    S("home", "girl", "خمسة وعشرين وتمانية: تلاتة وتلاتين مربّع. والفاضي سبعة وستّين من مية: صفر فاصلة ستّة سبعة!", p="girl:cheer"),
    S("home", "boy", "يلّا نعبّيها كلّها، لحد ما تصير مية من مية: واحد صحيح!", p="boy:cheer mom:cheer", cam="wide"),
], practice=practice(drop=["g4ma2-hundredths-explore-1"], add=[
    say("ألعبُ بأجزاءِ المئة", "العمودُ جزءٌ من عشرة، والمربّعُ الصغيرُ جزءٌ من مئة.", "🧩"),
    q(type="dshade", prompt="أمثّلُ 0.47 على شبكةِ المئة", n=47, of=100, id="g4ma2-hun-try-1"),
    q(type="match", prompt="أصلُ كلَّ عددٍ بصيغتِه اللفظيّة", pairs=[["0.07", "سبعةٌ من مئة"], ["0.7", "سبعةٌ من عشرة"], ["0.17", "سبعةَ عشرَ من مئة"], ["0.71", "واحدٌ وسبعون من مئة"]], id="g4ma2-hun-match-1"),
    dict(type="question", q=dec("g4ma2-hun-try-2", "أكملُ الصيغةَ التحليليّة", "0.09", "0.89 = 0.8 + ?")),
]))


# ------------------------------------------------------------------ u7-03 decimal numbers: «يوم الرياضة»
# Sports day: Sami's long jump is written 2.35 m and Layan does not know what the digits after the point mean. In
# class: a whole number and a decimal fraction, 2.35 built in the place-value table with each digit's value, 48.67 km
# with a tens place, tens are not tenths, the expanded form. In the park Sami reads his result properly.
F("grade4-math-t2/u7-03-decimal-numbers.json", "يوم الرياضة", [
    S("park", "girl", "يوم الرياضة! وهلّق دور سامي بالوثب الطويل.", p="girl:wave", cam="wide"),
    S("park", "boy", "وثبت! والحكم كتب: اتنين فاصلة تلاتة خمسة متر.", p="boy:cheer", card=("🏃", "2.35 m")),
    S("park", "girl", "يعني مترين وشوي؟ طيب شو يعني التلاتة والخمسة بعد الفاصلة؟", p="girl:think"),
    S("park", "dad", "هاد عدد عشري: فيه عدد كلّي وكسر عشري. المعلّمة بتفصّله إلكم.", p="dad:point"),
    # class
    B("teacher", "العدد العشري إله جزأين: عدد كلّي قبل الفاصلة، وكسر عشري بعدها. مترين وخمسة وتلاتين من مية: منكتبها اتنين فاصلة تلاتة خمسة.",
      ["2 35/100 = 2.35", "قبلَ الفاصلة: عددٌ كلّيّ"], e="🏃", p="teacher:wave", cam="wide"),
    I("teacher", "بلوحة المنازل: اتنين بالآحاد، وتلاتة بأجزاء العشرة، وخمسة بأجزاء المية. يعني اتنين، زائد صفر فاصلة تلاتة، زائد صفر فاصلة صفر خمسة.", "dnum",
      x="2.35", stop=dec("g4ma2-dnum-f1", "أكتبُ 5 6/10 على صورةِ عددٍ عشريّ", "5.6", "5 6/10 = ?")),
    S("class", "boy", "وإذا العدد أكبر؟ زي مسافة رحلتنا: تمانية وأربعين فاصلة ستّة سبعة كيلو.", p="boy:think"),
    I("teacher", "بنزيد منزلة العشرات. الأربعة قيمتها أربعين، والتمانية تمانية، والستّة ستّة من عشرة، والسبعة سبعة من مية. وبنقراها: تمانية وأربعين، وسبعة وستّين من مية.", "dnum",
      x="48.67", dur=22, stop=Q("قيمةُ الرقم 3 في العدد 13.25 هي:", ["3", "0.3", "30"], 0, id="g4ma2-dnum-f2")),
    S("class", "girl", "يعني أجزاء العشرة غير العشرات!", p="girl:think"),
    B("teacher", "بالزبط. العشرات قبل الفاصلة، وكل وحدة منها عشرة كاملة. وأجزاء العشرة بعد الفاصلة، وكل وحدة منها أصغر من الواحد.",
      ["العشرات: 10، 20، 30 …", "أجزاءُ العشرة: 0.1، 0.2، 0.3 …"], e="⚖️",
      stop=dec("g4ma2-dnum-f3", "أكملُ الصيغةَ التحليليّة", "0.04", "36.94 = 30 + 6 + 0.9 + ?")),
    # park
    S("park", "boy", "صرت بعرف أقرأ نتيجتي: مترين، وخمسة وتلاتين من مية!", p="boy:cheer", cam="wide"),
    S("park", "dad", "برافو! والجولة الجاية بتوصل لاتنين فاصلة خمسة.", p="dad:cheer girl:cheer"),
], practice=practice(drop=["g4ma2-decimals-explore-1"], add=[
    say("أقرأُ الأعدادَ العشريّة", "لكلِّ رقمٍ منزلتُه وقيمتُه: قبلَ الفاصلةِ وبعدَها.", "🏃"),
    q(type="match", prompt="أصلُ كلَّ رقمٍ في العدد 48.67 بقيمتِه", pairs=[["4", "40"], ["8", "8"], ["6", "0.6"], ["7", "0.07"]], id="g4ma2-dnum-match-1"),
    dict(type="question", q=dec("g4ma2-dnum-try-1", "أكتبُ العددَ على صورةِ عددٍ عشريّ", "12.09", "12 9/100 = ?")),
    q(type="truefalse", prompt="في العدد 30.03 للرقمين 3 القيمةُ نفسُها.", answer=False, id="g4ma2-dnum-tf-1"),
]))


# ------------------------------------------------------------------ u7-04 fractions and decimals: «الميزان الرقمي»
# At the grocer's the twins ask for three quarters of a kilo of cheese and the digital scale says 0.75. In class: a
# decimal is a fraction over 10 or 100, so 3/4 becomes 75/100 = 0.75, 1 1/2 becomes 1.5, and back again 2.25 is
# 2 25/100 = 2 1/4. At the shop they read the whole bill in the scale's language.
F("grade4-math-t2/u7-04-fractions-decimals.json", "الميزان الرقمي", [
    S("shop", "girl", "عمّو، بدّنا تلات أرباع كيلو جبنة، لو سمحت.", p="girl:wave", cam="wide"),
    S("shop", "seller", "تفضّلي! والميزان بيقول: صفر فاصلة سبعة خمسة.", p="seller:point", card=("⚖️", "0.75 kg")),
    S("shop", "boy", "بس إحنا طلبنا تلات أرباع، مش صفر فاصلة سبعة خمسة!", p="boy:think"),
    S("shop", "seller", "هم نفس الشي! الميزان ما بيكتب كسور، بيكتب أعداد عشرية. اسألوا معلّمتكم كيف.", p="seller:hold"),
    # class
    B("teacher", "السرّ: الكسور العشرية هي كسور مقامها عشرة أو مية. فلنحوّل كسر لعدد عشري، بنخلّي مقامه عشرة أو مية.",
      ["الكسرُ العشريّ: مقامُه 10 أو 100"], e="⚖️", p="teacher:wave", cam="wide"),
    I("teacher", "تلات أرباع: الأربعة ضرب خمسة وعشرين بتعطي مية. فبنضرب فوق وتحت بخمسة وعشرين: خمسة وسبعين من مية، يعني صفر فاصلة سبعة خمسة. الميزان صح!", "dconv",
      n=3, d=4, stop=dec("g4ma2-conv-f1", "أحوّلُ 2/5 إلى كسرٍ عشريّ", "0.4", "2/5 = ?")),
    S("class", "girl", "وكيلو ونص بندورة؟", p="girl:think"),
    I("teacher", "واحد ونص: الواحد بيضلّ قبل الفاصلة، والنص بنخلّيه أعشار: ضرب خمسة، خمسة من عشرة. يعني واحد فاصلة خمسة.", "dconv",
      w=1, n=1, d=2, stop=dec("g4ma2-conv-f2", "أحوّلُ 3 1/4 إلى عددٍ عشريّ", "3.25", "3 1/4 = ?")),
    S("class", "boy", "وبالعكس؟ إذا الميزان كتب: اتنين فاصلة اتنين خمسة؟", p="boy:think"),
    I("teacher", "بنكتبه كسر مقامه مية: اتنين وخمسة وعشرين من مية. وبعدين بنكتبه بأبسط صورة: بنقسم فوق وتحت على خمسة وعشرين: اتنين وربع.", "dconv",
      x="2.25", dir="toFrac", stop=fr("g4ma2-conv-f3", "أحوّلُ 0.6 إلى كسرٍ عاديٍّ في أبسطِ صورة", 3, 5, expr="0.6 = ?", simplest=True)),
    # shop
    S("shop", "seller", "صار عندكم: تلات أرباع جبنة، وكيلو ونص بندورة، وكيلوين وربع تفّاح.", p="seller:hold", cam="wide"),
    S("shop", "girl", "يعني صفر فاصلة سبعة خمسة، وواحد فاصلة خمسة، واتنين فاصلة اتنين خمسة. صرنا نحكي لغة الميزان!", p="girl:cheer boy:cheer"),
], practice=practice(drop=["g4ma2-convert-explore-1"], add=[
    say("أحوّلُ بينَ الكسورِ والأعدادِ العشريّة", "أجعلُ المقامَ 10 أو 100.", "⚖️"),
    q(type="match", prompt="أصلُ كلَّ كسرٍ بالعددِ العشريِّ الذي يساويه", pairs=[["1/2", "0.5"], ["1/4", "0.25"], ["3/4", "0.75"], ["1/5", "0.2"]], id="g4ma2-conv-match-1"),
    dict(type="question", q=dec("g4ma2-conv-try-1", "أحوّلُ إلى عددٍ عشريّ", "1.6", "1 3/5 = ?")),
    dict(type="question", q=fr("g4ma2-conv-try-2", "أحوّلُ 0.8 إلى كسرٍ عاديٍّ في أبسطِ صورة", 4, 5, expr="0.8 = ?", simplest=True)),
]))


# ------------------------------------------------------------------ u7-05 decimals and money: «مصروف الرحلة»
# Each pupil must bring 3.75 dinars for the school trip and the twins do not see where the piastres are. In class: a
# dinar is 100 piastres, coins as parts of a dinar (half, quarter, ten piastres), adding notes and coins to a decimal
# amount, and the zero in 2.05. At home Sami pays the trip money exactly from his money box.
F("grade4-math-t2/u7-05-money.json", "مصروف الرحلة", [
    S("home", "boy", "بكرة رحلة المدرسة، والمعلّمة قالت كل واحد بيجيب تلات دنانير وخمسة وسبعين قرش.", p="boy:cheer", cam="wide", card=("🚌", "3.75 دينار")),
    S("home", "girl", "بس ليش كاتبينها تلاتة فاصلة سبعة خمسة؟ وين القروش؟", p="girl:think"),
    S("home", "dad", "القروش هي اللي بعد الفاصلة! الدينار فيه مية قرش. خلّي المعلّمة تفرجيكم.", p="dad:point"),
    # class
    B("teacher", "الدينار وحدة كاملة، وفيه مية قرش. فكل قرش جزء من مية من الدينار: صفر فاصلة صفر واحد.",
      ["1 دينار = 100 قرش", "1 قرش = 0.01 دينار"], e="🪙", p="teacher:wave", cam="wide"),
    I("teacher", "نص الدينار خمسين قرش: صفر فاصلة خمسة. ربع الدينار خمسة وعشرين قرش: صفر فاصلة اتنين خمسة. والعشر قروش: صفر فاصلة واحد. ومجموعهم: صفر فاصلة تمانية خمسة.", "dmoney",
      items=["0.5", "0.25", "0.1"], stop=dec("g4ma2-money-f1", "أعبّرُ عن ربعِ دينارٍ و 10 قروشٍ بعددٍ عشريٍّ من الدينار", "0.35")),
    S("class", "girl", "وإذا عنّا دنانير كمان؟", p="girl:think"),
    I("teacher", "الدنانير الكاملة قبل الفاصلة: تلاتة. والنص والربع: خمسة وسبعين قرش بعد الفاصلة. تلاتة فاصلة سبعة خمسة: هاد مصروف الرحلة بالزبط!", "dmoney",
      items=["1", "1", "1", "0.5", "0.25"], stop=dict(type="coins", prompt="أدفعُ 0.75 دينار (75 قرشاً) بالقطعِ النقديّة", target=75, avail=[50, 25, 25, 10, 10, 5], id="g4ma2-money-f2")),
    S("class", "boy", "وكيف بنكتب دينارين وخمس قروش؟", p="boy:think"),
    B("teacher", "الدينارين قبل الفاصلة. والخمس قروش خمسة من مية، يعني صفر خمسة بعد الفاصلة: اتنين فاصلة صفر خمسة. ولازم ما ننسى الصفر!",
      ["2 دينار و 5 قروش", "= 2.05 دينار"], e="⚠️", stop=dec("g4ma2-money-f3", "أكتبُ 4 دنانيرَ و 8 قروشٍ بعددٍ عشريّ", "4.08")),
    # home
    S("home", "dad", "جهّزتوا مصروف الرحلة؟", p="dad:point", cam="wide"),
    S("home", "boy", "من الحصّالة: تلات دنانير، ونص دينار، وربع دينار. تلاتة فاصلة سبعة خمسة بالزبط!", p="boy:cheer"),
    S("home", "girl", "وأنا زدت عشر قروش للبوظة: تلاتة فاصلة تمانية خمسة!", p="girl:cheer dad:cheer", cam="wide"),
], practice=practice(drop=["g4ma2-money-explore-1"], add=[
    say("أعدُّ النقود", "الدنانيرُ قبلَ الفاصلة، والقروشُ بعدَها.", "🪙"),
    q(type="coins", prompt="أدفعُ 0.85 دينار (85 قرشاً)", target=85, avail=[50, 25, 10, 10, 5, 5], id="g4ma2-money-try-1"),
    q(type="match", prompt="أصلُ كلَّ قطعةٍ نقديّةٍ بقيمتِها من الدينار", pairs=[["نصفُ دينار", "0.5"], ["ربعُ دينار", "0.25"], ["10 قروش", "0.1"], ["5 قروش", "0.05"]], id="g4ma2-money-match-1"),
    dict(type="question", q=dec("g4ma2-money-try-2", "أكتبُ 6 دنانيرَ و 40 قرشاً بعددٍ عشريّ", "6.4")),
]))


# ------------------------------------------------------------------ u7-06 comparing and ordering decimals: «أثقل بطّيخة»
# The grocer's contest: guess the heaviest watermelon of 7.5, 7.45 and 7.08 kg. Sami picks 7.45 because 45 > 5. In
# class: equivalent decimals (0.5 = 0.50), lining the points up, adding zeros, comparing place by place from the left,
# ordering three, and the number line. At the shop Layan wins the watermelon.
F("grade4-math-t2/u7-06-compare-decimals.json", "أثقل بطّيخة", [
    S("shop", "seller", "مسابقة اليوم: اللي بيعرف أتقل بطّيخة، بياخدها هديّة!", p="seller:wave", cam="wide", card=[("🍉", "7.5 kg"), ("🍉", "7.45 kg"), ("🍉", "7.08 kg")]),
    S("shop", "boy", "أكيد سبعة فاصلة أربعة خمسة! لأنّ خمسة وأربعين أكبر من خمسة.", p="boy:point"),
    S("shop", "girl", "مش متأكّدة… خلّينا نسأل المعلّمة قبل ما نجاوب.", p="girl:think"),
    S("shop", "seller", "معكم لبكرة!", p="seller:cheer"),
    # class
    B("teacher", "أوّل إشي: صفر فاصلة خمسة وصفر فاصلة خمسين إلهم نفس القيمة. إذا زدنا أصفار على يمين الكسر العشري، القيمة ما بتتغيّر. وهدول اسمهم أعداد عشرية متكافئة.",
      ["0.5 = 0.50", "الأصفارُ على اليمينِ لا تغيّرُ القيمة"], e="🍉", p="teacher:wave", cam="wide"),
    I("teacher", "بنكتب العددين بلوحة المنازل، الفاصلة فوق الفاصلة، وبنكمّل المنازل بأصفار: سبعة فاصلة خمسين. وبنقارن من اليسار: الآحاد سبعة وسبعة، متساويين. أجزاء العشرة: خمسة وأربعة، هون اختلفوا! والخمسة أكبر، فسبعة فاصلة خمسة هي الأتقل.", "dcmp",
      items=["7.5", "7.45"], dur=24, stop=cmpq("g4ma2-dcmp-f1", "2.6", "2.58", ">")),
    S("class", "boy", "يعني غلطت! ما بنقارن خمسة وأربعين بخمسة.", p="boy:think"),
    I("teacher", "ولنرتّب التلاتة من الأتقل للأخفّ: نفس الطريقة. الآحاد كلّها سبعة. أجزاء العشرة: خمسة، وأربعة، وصفر. فالترتيب: سبعة فاصلة خمسة، بعدين سبعة فاصلة أربعة خمسة، بعدين سبعة فاصلة صفر تمانية.", "dcmp",
      items=["7.5", "7.45", "7.08"], dir="desc", dur=22,
      stop=dict(type="order", prompt="أرتّبُ تنازليّاً (من الأكبرِ إلى الأصغر)", items=["3.9", "3.62", "3.07"], id="g4ma2-dcmp-f2")),
    S("class", "teacher", "وعلى خط الأعداد: كل ما رحنا لليمين، العدد بيكبر.", p="teacher:point",
      stop=Q("على خطِّ الأعداد، أيُّهما أبعدُ إلى اليمين؟", ["0.3", "0.25"], 0, id="g4ma2-dcmp-f3")),
    # shop
    S("shop", "girl", "عمّو! أتقل بطّيخة هي سبعة فاصلة خمسة.", p="girl:point", cam="wide"),
    S("shop", "seller", "صح! تفضّلي هديّتك.", p="seller:cheer girl:cheer"),
    S("shop", "boy", "وأنا تعلّمت: بنقارن منزلة منزلة من اليسار، مش الرقم كلّه مرّة وحدة.", p="boy:cheer", cam="wide"),
], practice=practice(drop=["g4ma2-compare-decimals-explore-1"], add=[
    say("أقارنُ الأعدادَ العشريّة", "الفاصلةُ تحتَ الفاصلة، ثمّ أقارنُ من اليسار.", "🍉"),
    q(type="order", prompt="أرتّبُ تصاعديّاً", items=["0.09", "0.3", "0.45"], id="g4ma2-dcmp-try-1"),
    q(type="bins", prompt="أكبرُ من 0.5 أم أصغرُ منه؟", bins=[dict(t="أكبرُ من 0.5"), dict(t="أصغرُ من 0.5")],
      items=[dict(t="0.62", b=0), dict(t="0.48", b=1), dict(t="0.7", b=0), dict(t="0.09", b=1), dict(t="0.51", b=0), dict(t="0.4", b=1)], id="g4ma2-dcmp-sort-1"),
    q(type="truefalse", prompt="0.40 = 0.4", answer=True, id="g4ma2-dcmp-tf-1"),
]))


# ------------------------------------------------------------------ u7-07 rounding decimals: «قائمة المشتريات»
# Mum has 10 dinars for rice 3.75, oil 2.4 and bread 1.85: is it enough? Sami wants pen and paper, Layan wants to round.
# In class: the three steps, 3.75 to the nearest whole on a number line, 1.46 to the nearest tenth, an exact 5 rounds
# up. The rounded total is 8 dinars, enough, and at the shop the bill is exactly 8.
F("grade4-math-t2/u7-07-round-decimals.json", "قائمة المشتريات", [
    S("home", "mom", "معي عشر دنانير للسوق: أرز بتلاتة فاصلة سبعة خمسة، وزيت باتنين فاصلة أربعة، وخبز بواحد فاصلة تمانية خمسة. بتكفي؟", p="mom:hold", cam="wide", card=("🛒", "3.75 + 2.4 + 1.85")),
    S("home", "boy", "بدّي ورقة وقلم أجمع بالزبط…", p="boy:think"),
    S("home", "girl", "ما في داعي! منقرّب. بس كيف بنقرّب الأعداد العشرية؟ بكرة بنسأل المعلّمة.", p="girl:think"),
    # class
    B("teacher", "التقريب: بنحدّد المنزلة اللي بدنا نقرّب إلها، وبنطّلع على الرقم اللي على يمينها مباشرة. إذا خمسة أو أكبر، بنزيد واحد. وإذا أصغر من خمسة، بيضلّ زي ما هو. والأرقام اللي بعده بتنشال.",
      ["① أحدّدُ المنزلة", "② أنظرُ إلى الرقمِ على يمينِها", "③ 5 أو أكبر: أُضيفُ 1، وأصغرُ من 5: يبقى"], e="🎯", p="teacher:wave", cam="wide"),
    I("teacher", "سعر الأرز لأقرب دينار: بالآحاد تلاتة، والرقم على يمينها سبعة: أكبر من خمسة، فبنزيد واحد: أربعة. وعلى خط الأعداد: تلاتة فاصلة سبعة خمسة بعد المنتصف، أقرب للأربعة.", "dround",
      x="3.75", to="1", dur=20, stop=dict(type="number", prompt="أقرّبُ 6.38 إلى أقربِ عددٍ كلّيّ", answer=6, expr="6.38 ≈ ?", id="g4ma2-dround-f1")),
    S("class", "girl", "يعني الزيت اتنين فاصلة أربعة: الأربعة أصغر من خمسة، بيصير اتنين. والخبز واحد فاصلة تمانية خمسة: بيصير اتنين.", p="girl:think"),
    S("class", "boy", "وإذا بدّنا نقرّب لأقرب جزء من عشرة؟", p="boy:think"),
    I("teacher", "كيس العدس واحد فاصلة أربعة ستّة كيلو. منزلة أجزاء العشرة فيها أربعة، والرقم على يمينها ستّة: خمسة أو أكبر، فبنزيد واحد: واحد فاصلة خمسة.", "dround",
      x="1.46", to="0.1", dur=18, stop=dec("g4ma2-dround-f2", "أقرّبُ 5.62 إلى أقربِ جزءٍ من عشرة", "5.6", "5.62 ≈ ?")),
    B("teacher", "وانتبهوا: إذا الرقم على اليمين خمسة بالزبط، بنقرّب لفوق. اتنين فاصلة خمسة لأقرب عدد كلّي: تلاتة. وأربعة فاصلة تلاتة خمسة لأقرب جزء من عشرة: أربعة فاصلة أربعة.",
      ["2.5 ≈ 3", "4.35 ≈ 4.4"], e="⚠️", stop=dec("g4ma2-dround-f3", "أقرّبُ 7.25 إلى أقربِ جزءٍ من عشرة", "7.3", "7.25 ≈ ?")),
    # home and shop
    S("home", "girl", "أربعة واتنين واتنين: تمانية دنانير تقريباً. العشرة بتكفي!", p="girl:cheer mom:cheer", cam="wide"),
    S("shop", "seller", "المجموع: تمانية دنانير بالزبط.", p="seller:point", cam="wide"),
    S("shop", "boy", "قلنا تمانية تقريباً، وطلعت تمانية بالزبط! والدينارين الباقيين… بوظة؟", p="boy:cheer girl:cheer"),
], practice=practice(drop=["g4ma2-round-decimals-explore-1"], add=[
    say("أقرّبُ بسرعة", "أنظرُ إلى الرقمِ على يمينِ المنزلة.", "🎯"),
    q(type="bins", prompt="يُقرَّبُ إلى 5 أم إلى 6؟", bins=[dict(t="5"), dict(t="6")],
      items=[dict(t="5.3", b=0), dict(t="5.7", b=1), dict(t="5.49", b=0), dict(t="5.5", b=1), dict(t="5.08", b=0), dict(t="5.91", b=1)], id="g4ma2-dround-sort-1"),
    q(type="number", prompt="أقرّبُ 12.61 إلى أقربِ عددٍ كلّيّ", answer=13, expr="12.61 ≈ ?", id="g4ma2-dround-try-1"),
    dict(type="question", q=dec("g4ma2-dround-try-2", "أقرّبُ 3.14 إلى أقربِ جزءٍ من عشرة", "3.1", "3.14 ≈ ?")),
]))


# ------------------------------------------------------------------ u8-01 number patterns: «تحدّي نطّ الحبل»
# Layan jumps rope 12, 20, 28 times on three days and Sami asks when she reaches 60. In class: a pattern and its terms,
# finding the rule by comparing each term with the one before, a shrinking water tank (−), folding paper (×2), and
# checking a rule on every term. In the park Layan counts on by eights: day 7 is 60.
F("grade4-math-t2/u8-01-patterns.json", "تحدّي نطّ الحبل", [
    S("park", "girl", "أوّل يوم نطّيت اتناعش نطّة، وتاني يوم عشرين، واليوم تمانية وعشرين!", p="girl:cheer", cam="wide", card=("🪢", "12، 20، 28، …")),
    S("park", "boy", "وإمتى بتوصلي ستّين نطّة؟", p="boy:think"),
    S("park", "dad", "في نمط مخبّى بهالأعداد. المعلّمة بتعلّمكم تكتشفوه.", p="dad:point"),
    # class
    B("teacher", "النمط أعداد مرتّبة بتمشي على قاعدة ثابتة، وكل عدد فيه اسمه حدّ. ولنعرف القاعدة، منقارن كل حدّ بالحدّ اللي قبله.",
      ["النمطُ: أعدادٌ تتبعُ قاعدةً ثابتة", "كلُّ عددٍ في النمطِ يُسمّى حدّاً"], e="🪢", p="teacher:wave", cam="wide"),
    I("teacher", "من اتناعش لعشرين: زاد تمانية. ومن عشرين لتمانية وعشرين: زاد تمانية كمان. القاعدة: أضيف تمانية. وهيك منلاقي الحدود الجاية: ستّة وتلاتين، وأربعة وأربعين، واتنين وخمسين.", "pat",
      seq=[12, 20, 28, 36, 44, 52], rule="+8", hide=[3, 4, 5], dur=24,
      stop=dict(type="seqfill", prompt="قاعدةُ النمط: أضيفُ 6. أكملُ النمط", seq=[7, 13, 19, 25, 31, 37], hide=[3, 4, 5], rule="+6", id="g4ma2-pat-f1")),
    S("class", "boy", "وإذا الأعداد عم بتصغر؟", p="boy:think"),
    I("teacher", "خزّان المي فيه تسعمية لتر، وكل يوم بنستهلك ميّة وخمسين. الحدود بتصغر: القاعدة أطرح ميّة وخمسين. سبعمية وخمسين، ستّمية، أربعمية وخمسين، تلاتمية، ميّة وخمسين.", "pat",
      seq=[900, 750, 600, 450, 300, 150], rule="−150", hide=[3, 4, 5], dur=22,
      stop=Q("ما قاعدةُ النمط؟ 64، 56، 48، 40", ["أطرحُ 8", "أضيفُ 8", "أقسمُ على 2"], 0, id="g4ma2-pat-f2")),
    S("class", "girl", "وفي أنماط بالضرب؟", p="girl:think"),
    I("teacher", "جرّبوا تطووا ورقة: كل طيّة بتخلّي الطبقات الضعف. واحد، اتنين، أربعة، تمانية. القاعدة: أضرب في اتنين. فبعدها ستّطعش، وبعدها اتنين وتلاتين.", "pat",
      seq=[1, 2, 4, 8, 16, 32], rule="×2", hide=[4, 5], dur=20,
      stop=dict(type="seqfill", prompt="قاعدةُ النمط: أضربُ في 4. أكملُ النمط", seq=[2, 8, 32, 128], hide=[2, 3], rule="×4", id="g4ma2-pat-f3")),
    B("teacher", "وانتبهوا: القاعدة لازم تزبط على كل الحدود. اتنين وأربعة: ممكن أضيف اتنين، وممكن أضرب في اتنين. منفحص الحدّ التالت: تمانية. الجمع بيعطي ستّة، والضرب بيعطي تمانية. إذن القاعدة الضرب.",
      ["2 → 4 → 8", "أضيفُ 2؟ تعطي 6، لا تنجح", "أضربُ في 2؟ تعطي 8 ✓"], e="🔍"),
    # park
    S("park", "girl", "القاعدة أضيف تمانية: اليوم الرابع ستّة وتلاتين، والخامس أربعة وأربعين، والسادس اتنين وخمسين، والسابع ستّين!", p="girl:point", cam="wide"),
    S("park", "boy", "يعني بعد أربع أيّام بتوصلي الستّين!", p="boy:cheer"),
    S("park", "dad", "والنمط ما بيكذب. يلّا تمرّني!", p="dad:cheer girl:cheer boy:cheer", cam="wide"),
], practice=practice(drop=["g4ma2-patterns-explore-1"], add=[
    say("أكتشفُ القاعدة", "أقارنُ كلَّ حدٍّ بالحدِّ الذي قبلَه، ثمّ أتحقّقُ منها.", "🪢"),
    q(type="seqfill", prompt="قاعدةُ النمط: أضيفُ 11. أكملُ النمط", seq=[14, 25, 36, 47, 58], hide=[3, 4], rule="+11", id="g4ma2-pat-try-1"),
    q(type="match", prompt="أصلُ كلَّ نمطٍ بقاعدتِه", pairs=[["3، 6، 12، 24", "أضربُ في 2"], ["30، 27، 24، 21", "أطرحُ 3"], ["5، 10، 15، 20", "أضيفُ 5"], ["81، 27، 9، 3", "أقسمُ على 3"]], id="g4ma2-pat-match-1"),
    q(type="bins", prompt="نمطٌ متزايدٌ أم متناقص؟", bins=[dict(t="متزايد", e="📈"), dict(t="متناقص", e="📉")],
      items=[dict(t="4، 9، 14", b=0), dict(t="50، 40، 30", b=1), dict(t="1، 3، 9", b=0), dict(t="64، 32، 16", b=1), dict(t="7، 70، 700", b=0), dict(t="99، 88، 77", b=1)], id="g4ma2-pat-sort-1"),
    q(type="number", prompt="الحدُّ التالي في النمط: 6، 12، 24، 48، …", answer=96, id="g4ma2-pat-try-2"),
]))


# ------------------------------------------------------------------ u8-02 input and output: «آلة سامي العجيبة»
# Sami hides in a cardboard «magic machine»: Layan says 3 and gets 10, says 5 and gets 12. In class: input, rule and
# output on a machine, the input-output table (ants' legs ×6), finding the rule from a table (wheels ÷4), checking it on
# every row. At home Layan cracks the box: add 7, so 20 gives 27.
F("grade4-math-t2/u8-02-input-output.json", "آلة سامي العجيبة", [
    S("home", "boy", "هاي آلتي العجيبة! احكيلي عدد، وبتطلّعلك عدد تاني.", p="boy:hold", cam="wide", card=("📦", "آلةٌ عجيبة")),
    S("home", "girl", "تلاتة!", p="girl:point"),
    S("home", "boy", "طلع عشرة! كمان؟", p="boy:cheer"),
    S("home", "girl", "خمسة! … طلع اتناعش؟ ماما، شو قاعدة هالآلة؟", p="girl:think", card=[("📥", "3 → 10"), ("📥", "5 → 12")]),
    S("home", "mom", "هاي آلة مدخلات ومخرجات. المعلّمة بتشرحها بكرة.", p="mom:think"),
    # class
    B("teacher", "العدد اللي بندخّله للآلة اسمه المُدخلة. الآلة بتطبّق عليه القاعدة، والعدد اللي بيطلع اسمه المُخرجة. ومنرتّبهم بجدول.",
      ["المُدخلة ← القاعدة ← المُخرجة", "نرتّبُها في جدولِ المدخلاتِ والمخرجات"], e="⚙️", p="teacher:wave", cam="wide"),
    I("teacher", "للنملة ستّ أرجل. قاعدة الآلة: أضرب في ستّة. نملة وحدة: ستّ أرجل. نملتين: اتناعش. تلات نملات: تمنطعش. وخمس نملات: تلاتين.", "iom",
      rule="× 6", rows=[[1, 6], [2, 12], [3, 18], [5, 30]], head=["عددُ النمل", "عددُ الأرجل"], dur=24,
      stop=dict(type="iotable", prompt="القاعدة: أضيفُ 9. أكملُ الجدول", rule="+ 9", head=["المُدخلة", "المُخرجة"], rows=[[2, 11], [5, 14], [8, 17], [10, 19]], hide=[1, 2, 3], id="g4ma2-io-f1")),
    S("class", "girl", "وإذا عنّا الجدول، بس القاعدة مش مكتوبة؟", p="girl:think"),
    I("teacher", "بموقف السيّارات عدّينا العجلات. تمان عجلات: سيّارتين. اتناعش: تلاتة. عشرين: خمسة. منفتّش على عمليّة وحدة بتمشي على كل الصفوف: أقسم على أربعة.", "iom",
      rule="÷ 4", rows=[[8, 2], [12, 3], [20, 5], [28, 7]], head=["عددُ العجلات", "عددُ السيّارات"], dur=22,
      stop=Q("ما قاعدةُ الجدول؟ 10 → 5، 16 → 8، 30 → 15", ["÷ 2", "− 5", "× 2"], 0, id="g4ma2-io-f2")),
    B("teacher", "وأهمّ إشي: نفحص القاعدة على كل الصفوف. اتنين بتطلع تمانية: ممكن أضيف ستّة، أو أضرب في أربعة. بس تلاتة بتطلع اتناعش: الإضافة بتعطي تسعة، والضرب بيعطي اتناعش. إذن القاعدة: أضرب في أربعة.",
      ["2 → 8 : أضيفُ 6؟ أم أضربُ في 4؟", "3 → 12 : أضربُ في 4 ✓"], e="🔍",
      stop=dict(type="number", prompt="القاعدة: أضربُ في 7. المُدخلة 9، فما المُخرجة؟", answer=63, id="g4ma2-io-f3")),
    # home
    S("home", "girl", "تلاتة طلعت عشرة، وخمسة طلعت اتناعش: كل مرّة بتزيد سبعة. قاعدة آلتك: أضيف سبعة!", p="girl:point", cam="wide"),
    S("home", "boy", "صح! طيّب جرّبي عشرين؟", p="boy:think"),
    S("home", "girl", "سبعة وعشرين! آلتك صارت مكشوفة.", p="girl:cheer mom:cheer boy:cheer", cam="wide"),
], practice=practice(drop=["g4ma2-input-output-explore-1"], add=[
    say("أشغّلُ الآلة", "أطبّقُ القاعدةَ نفسَها على كلِّ مُدخلة.", "⚙️"),
    q(type="iotable", prompt="في الأسبوعِ 7 أيّام. أكملُ الجدول", rule="× 7", head=["عددُ الأسابيع", "عددُ الأيّام"], rows=[[1, 7], [2, 14], [4, 28], [6, 42]], hide=[2, 3], id="g4ma2-io-try-1"),
    q(type="match", prompt="أصلُ كلَّ جدولٍ بقاعدتِه", pairs=[["3 → 30 ، 5 → 50", "× 10"], ["12 → 6 ، 20 → 10", "÷ 2"], ["9 → 4 ، 15 → 10", "− 5"], ["1 → 9 ، 6 → 14", "+ 8"]], id="g4ma2-io-match-1"),
    q(type="iotable", prompt="القاعدة: أطرحُ 15. أكملُ الجدول", rule="− 15", head=["المُدخلة", "المُخرجة"], rows=[[20, 5], [31, 16], [50, 35], [64, 49]], hide=[0, 1, 2, 3], id="g4ma2-io-try-2"),
    q(type="number", prompt="القاعدة: أقسمُ على 3. المُخرجة 12، فما المُدخلة؟", answer=36, id="g4ma2-io-try-3"),
]))


# ------------------------------------------------------------------ u8-03 shape patterns: «ممرّ الحديقة»
# Dad tiles a 15-metre garden path, a row of 3 tiles per metre; Sami wants to draw all 15 rows. In class: a growing
# shape pattern, the three steps (table, rule, apply), towers with a roof (+1), and the rule between a figure and the next
# one versus the rule between the figure number and its count. At home: 45 tiles, no drawing needed.
F("grade4-math-t2/u8-03-shape-patterns.json", "ممرّ الحديقة", [
    S("home", "dad", "بدّي أبلّط ممرّ الحديقة: كل متر بدّو صفّ من تلات بلاطات، والممرّ طوله خمسطعش متر.", p="dad:point", cam="wide", card=("🧱", "كلُّ مترٍ: صفٌّ من 3 بلاطات")),
    S("home", "boy", "رح أرسم خمسطعش صفّ وأعدّ البلاط واحدة واحدة!", p="boy:hold"),
    S("home", "girl", "خمسطعش صفّ؟ أكيد في طريقة أذكى. بكرة منسأل المعلّمة.", p="girl:think"),
    # class
    B("teacher", "في أنماط أشكالها بتكبر شوي شوي. لنعرف أي شكل بدون ما نرسمه، في تلات خطوات: منعمل جدول، ومنلاقي القاعدة بين رقم الشكل وعدده، ومنطبّق القاعدة.",
      ["① أُنشئُ جدولاً", "② أجدُ القاعدةَ بينَ رقمِ الشكلِ وعددِه", "③ أطبّقُ القاعدة"], e="🧱", p="teacher:wave", cam="wide"),
    I("teacher", "الشكل الأوّل صفّ واحد: تلات مربّعات. التاني صفّين: ستّة. التالت: تسعة. بالجدول: واحد صار تلاتة، واتنين صار ستّة، وتلاتة صار تسعة. القاعدة: أضرب في تلاتة. والشكل الخمسطعش؟ خمسطعش ضرب تلاتة: خمسة وأربعين، بدون ما نرسم!", "spat",
      per=3, ask=15, head=["عددُ الصفوف", "عددُ البلاطات"], dur=28,
      stop=dict(type="iotable", prompt="في كلِّ شكلٍ 5 نجومٍ أكثر. أكملُ الجدول", rule="× 5", head=["رقمُ الشكل", "عددُ النجوم"], rows=[[1, 5], [2, 10], [3, 15], [8, 40]], hide=[3], id="g4ma2-spat-f1")),
    S("class", "boy", "وإذا القاعدة جمع، مش ضرب؟", p="boy:think"),
    I("teacher", "هون كل برج فيه مربّعات زرق بعدد رقم الشكل، وفوقها سقف أحمر. الشكل الأوّل: اتنين. التاني: تلاتة. التالت: أربعة. القاعدة: أضيف واحد لرقم الشكل. فالشكل العاشر: أحدعش.", "spat",
      per=1, add=1, ask=10, dur=24,
      stop=dict(type="number", prompt="الشكلُ 1 فيه 4 مربّعات، والشكلُ 2 فيه 5، والشكلُ 3 فيه 6. كم مربّعاً في الشكلِ 20؟", answer=23, id="g4ma2-spat-f2")),
    B("teacher", "وانتبهوا لقاعدتين مختلفتين: قاعدة بين كل شكل واللي بعده، وقاعدة بين رقم الشكل وعدده. بالبلاط: كل شكل بيزيد تلاتة عن اللي قبله، بس رقم الشكل ضرب تلاتة بيعطينا العدد. والتانية بتوصّلنا لأي شكل بسرعة.",
      ["بينَ شكلٍ والذي يليه: أضيفُ 3", "بينَ رقمِ الشكلِ وعددِه: أضربُ في 3"], e="💡",
      stop=Q("الشكلُ 1 فيه مربّعان، والشكلُ 2 فيه 4، والشكلُ 3 فيه 6. ما القاعدةُ بينَ رقمِ الشكلِ وعددِ المربّعات؟", ["أضربُ في 2", "أضيفُ 1", "أضيفُ 2"], 0, id="g4ma2-spat-f3")),
    # home
    S("home", "boy", "بابا! خمسطعش ضرب تلاتة: خمسة وأربعين بلاطة. وما رسمت ولا صفّ!", p="boy:cheer", cam="wide"),
    S("home", "dad", "بنشتري خمسة وأربعين بلاطة، وبتكفّي الممرّ بالزبط.", p="dad:cheer"),
    S("home", "girl", "القاعدة بتختصر علينا الرسم كلّه!", p="girl:cheer dad:cheer boy:cheer", cam="wide"),
], practice=practice(drop=["g4ma2-shape-patterns-explore-1"], add=[
    say("أكملُ النمطَ دونَ رسم", "أجدُ القاعدةَ بينَ رقمِ الشكلِ وعددِه، ثمّ أطبّقُها.", "🧱"),
    q(type="iotable", prompt="للدرّاجةِ الثلاثيّةِ 3 عجلات. أكملُ الجدول", rule="× 3", head=["عددُ الدرّاجات", "عددُ العجلات"], rows=[[1, 3], [2, 6], [5, 15], [9, 27]], hide=[2, 3], id="g4ma2-spat-try-1"),
    q(type="match", prompt="أصلُ كلَّ نمطٍ بالقاعدةِ بينَ رقمِ الشكلِ وعددِه", pairs=[["1، 2، 3 ← 4، 8، 12", "× 4"], ["1، 2، 3 ← 3، 4، 5", "+ 2"], ["1، 2، 3 ← 6، 12، 18", "× 6"], ["1، 2، 3 ← 6، 7، 8", "+ 5"]], id="g4ma2-spat-match-1"),
    q(type="number", prompt="في كلِّ صفٍّ 7 مقاعد. كم مقعداً في 12 صفّاً؟", answer=84, id="g4ma2-spat-try-2"),
    q(type="truefalse", prompt="الشكلُ 1 فيه 3، والشكلُ 2 فيه 4، والشكلُ 3 فيه 5؛ إذن الشكلُ 10 فيه 12", answer=True, id="g4ma2-spat-tf-1"),
]))


# ------------------------------------------------------------------ u8-04 numerical and algebraic expressions: «علبة البسكوت»
# Mum brings a closed tin of biscuits; Sami will eat 3, and nobody knows how many are left. In class: numerical and
# algebraic expressions, the variable, writing x − 3 and 2 × x, and working out a value by putting a number in for the
# variable. At home the tin holds 18: x = 18, so 15 are left, and two tins would hold 36.
F("grade4-math-t2/u8-04-expressions.json", "علبة البسكوت", [
    S("home", "mom", "جبتلكم علبة بسكوت مسكّرة. ما حدا بيعرف كم بسكوتة فيها.", p="mom:hold", cam="wide", card=("🍪", "علبةٌ مغلقة")),
    S("home", "boy", "بدّي آكل منها تلاتة!", p="boy:cheer"),
    S("home", "girl", "طيّب كم بيضلّ فيها؟ ما بنعرف قديش فيها أصلاً!", p="girl:think"),
    S("home", "mom", "بنقدر نكتبها بالرياضيّات حتى لو العدد مجهول. اسألوا المعلّمة كيف.", p="mom:point"),
    # class
    B("teacher", "المقدار العددي: أعداد وعمليّات، زي اتناعش ناقص تلاتة. والمقدار الجبري: فيه حرف مكان عدد مش معروف، زي x ناقص تلاتة. والحرف اسمه متغيّر.",
      ["مقدارٌ عدديّ: 12 − 3", "مقدارٌ جبريّ: x − 3", "المتغيّرُ: حرفٌ يمثّلُ عدداً مجهولاً"], e="🍪", p="teacher:wave", cam="wide"),
    I("teacher", "x هو عدد البسكوت بالعلبة. سامي أكل تلاتة، فالباقي: x ناقص تلاتة. إذا بالعلبة اتناعش: اتناعش ناقص تلاتة: تسعة. وإذا عشرين: عشرين ناقص تلاتة: سبعطعش.", "expr",
      e="x − 3", vals=[12, 20], words="في العلبةِ x بسكويتة، أكلَ سامي 3 منها", dur=24,
      stop=Q("معي x قلماً، واشتريتُ 5 أقلامٍ أخرى. أيُّ مقدارٍ يعبّرُ عن عددِ أقلامي؟", ["x + 5", "x − 5", "5 × x"], 0, id="g4ma2-expr-f1")),
    S("class", "girl", "وإذا عنّا علبتين بنفس العدد؟", p="girl:think"),
    I("teacher", "علبتين، كل وحدة فيها x: يعني اتنين ضرب x. إذا x اتناعش: أربعة وعشرين. وإذا x خمسطعش: تلاتين.", "expr",
      e="2 × x", vals=[12, 15], words="علبتانِ في كلٍّ منهما x بسكويتة", dur=20,
      stop=dict(type="number", prompt="أجدُ قيمةَ 4 × y إذا كانت y = 6", answer=24, expr="4 × 6 = ?", id="g4ma2-expr-f2")),
    B("teacher", "ولنحسب قيمة المقدار الجبري: بنعوّض العدد مكان المتغيّر، وبعدين بنحسب. x زائد تمانية، إذا x سبعة: سبعة زائد تمانية: خمسطعش.",
      ["x + 8", "x = 7", "7 + 8 = 15"], e="✍️",
      stop=Q("أيُّ ممّا يأتي مقدارٌ جبريّ؟", ["n + 4", "9 − 4", "6 × 3"], 0, id="g4ma2-expr-f3")),
    # home
    S("home", "mom", "يلّا نفتح العلبة ونعدّ.", p="mom:hold", cam="wide"),
    S("home", "girl", "طلع فيها تمنطعش! يعني x تمنطعش، وسامي أكل تلاتة، فبيضلّ خمسطعش.", p="girl:point"),
    S("home", "boy", "ولو اشترينا علبتين: اتنين ضرب تمنطعش، ستّة وتلاتين بسكوتة!", p="boy:cheer mom:cheer girl:cheer", cam="wide"),
], practice=practice(drop=["g4ma2-expressions-explore-1"], add=[
    say("أكتبُ وأحسب", "أكتبُ المقدارَ بالمتغيّر، ثمّ أعوّضُ قيمتَه وأحسب.", "🍪"),
    q(type="match", prompt="أصلُ كلَّ جملةٍ بمقدارِها", pairs=[["جمعُ 5 إلى n", "n + 5"], ["طرحُ 5 من n", "n − 5"], ["ضربُ n في 5", "5 × n"], ["قسمةُ n على 5", "n ÷ 5"]], id="g4ma2-expr-match-1"),
    q(type="bins", prompt="مقدارٌ عدديٌّ أم جبريّ؟", bins=[dict(t="عدديّ", e="🔢"), dict(t="جبريّ", e="🔤")],
      items=[dict(t="15 + 6", b=0), dict(t="y − 2", b=1), dict(t="8 × 4", b=0), dict(t="3 × k", b=1), dict(t="40 ÷ 5", b=0), dict(t="m + 10", b=1)], id="g4ma2-expr-sort-1"),
    q(type="number", prompt="أجدُ قيمةَ n − 9 إذا كانت n = 25", answer=16, expr="25 − 9 = ?", id="g4ma2-expr-try-1"),
    q(type="number", prompt="أجدُ قيمةَ 3 × a + 2 إذا كانت a = 5", answer=17, id="g4ma2-expr-try-2"),
]))


# ------------------------------------------------------------------ u8-05 equations: «ميزان الدكّان»
# The grocer's old two-pan balance: a sugar bag and a 3 kg weight balance 8 kg. How heavy is the bag? In class: an
# equation as a balanced scale, equation versus expression, solving x + 3 = 8 by taking 3 from both pans, 4 × x = 20 by
# sharing, checking, and writing an equation from words. At the shop the bag weighs 5 kg.
F("grade4-math-t2/u8-05-equations.json", "ميزان الدكّان", [
    S("shop", "seller", "هاد ميزاني القديم بكفّتين. شوفوا: كيس سكّر ومعه تقل تلاتة كيلو، بيوازنوا تقل تمانية كيلو.", p="seller:point", cam="wide", card=("⚖️", "□ + 3 = 8")),
    S("shop", "girl", "يعني قديش وزن كيس السكّر لحاله؟", p="girl:think"),
    S("shop", "seller", "اللي بيعرف بكرة، إله كيس حلو هديّة!", p="seller:cheer"),
    # class
    B("teacher", "المعادلة جملة رياضيّة فيها إشارة يساوي، وطرفيها إلهم نفس القيمة، زي الميزان المتوازن. x زائد تلاتة يساوي تمانية: معادلة. أمّا x زائد تلاتة لحالها: مقدار، مش معادلة.",
      ["المعادلة: طرفانِ متساويانِ بينَهما =", "x + 3 = 8 ← معادلة", "x + 3 ← مقدارٌ جبريّ"], e="⚖️", p="teacher:wave", cam="wide"),
    I("teacher", "بالكفّة اليسار كيس السكّر x ومعه تلاتة، وباليمين تمانية. بنقسم التمانية لخمسة وتلاتة. إذا شلنا تلاتة من الكفّتين، بيضلّ الميزان متوازن: x يساوي خمسة. ومنتحقّق: خمسة زائد تلاتة: تمانية.", "bal",
      op="+", a=3, b=8, dur=26, stop=dict(type="number", prompt="x + 4 = 11، إذن x = …", answer=7, id="g4ma2-eqn-f1")),
    S("class", "boy", "وإذا عنّا كذا كيس متشابهين؟", p="boy:think"),
    I("teacher", "أربع أكياس رز متشابهة، وزنها كلّها عشرين كيلو: أربعة ضرب x يساوي عشرين. بنقسم العشرين لأربع أجزاء متساوية: كل كيس خمسة. ومنتحقّق: أربعة ضرب خمسة: عشرين.", "bal",
      op="×", a=4, b=20, dur=24, stop=dict(type="number", prompt="3 × y = 21، إذن y = …", answer=7, id="g4ma2-eqn-f2")),
    B("teacher", "ومنكتب معادلة من الكلام: عدد ضفنا عليه تسعة، فصار خمسطعش. العدد المجهول x، والمعادلة: x زائد تسعة يساوي خمسطعش.",
      ["عددٌ أُضيفَ إليه 9 فأصبحَ 15", "x + 9 = 15"], e="✍️",
      stop=Q("أيُّ معادلةٍ تعبّرُ عن: عددٌ طُرحَ منه 6 فكانَ الناتجُ 10؟", ["x − 6 = 10", "6 − x = 10", "x + 6 = 10"], 0, id="g4ma2-eqn-f3")),
    # shop
    S("shop", "boy", "عمّو! كيس السكّر وزنه خمسة كيلو.", p="boy:point", cam="wide"),
    S("shop", "seller", "صح! وزنته الصبح: خمسة بالزبط. تفضّلوا الهديّة.", p="seller:cheer boy:cheer"),
    S("shop", "girl", "الميزان علّمنا المعادلة: اللي بنعمله بكفّة، لازم نعمله بالكفّة التانية.", p="girl:cheer", cam="wide"),
], practice=practice(drop=["g4ma2-equations-explore-1"], add=[
    say("أوازنُ الكفّتين", "ما أفعلُه في طرفٍ من المعادلة، أفعلُه في الطرفِ الآخر.", "⚖️"),
    q(type="bins", prompt="معادلةٌ أم مقدار؟", bins=[dict(t="معادلة", e="⚖️"), dict(t="مقدار", e="🔤")],
      items=[dict(t="x + 2 = 9", b=0), dict(t="y − 4", b=1), dict(t="5 × n = 30", b=0), dict(t="12 + k", b=1), dict(t="m ÷ 2 = 6", b=0), dict(t="8 × t", b=1)], id="g4ma2-eqn-sort-1"),
    q(type="match", prompt="أصلُ كلَّ جملةٍ بمعادلتِها", pairs=[["عددٌ أُضيفَ إليه 4 فأصبحَ 12", "x + 4 = 12"], ["عددٌ طُرحَ منه 4 فأصبحَ 12", "x − 4 = 12"], ["4 أمثالِ عددٍ تساوي 12", "4 × x = 12"], ["عددٌ قُسمَ على 4 فأصبحَ 12", "x ÷ 4 = 12"]], id="g4ma2-eqn-match-1"),
    q(type="number", prompt="y + 12 = 30، إذن y = …", answer=18, id="g4ma2-eqn-try-1"),
    q(type="number", prompt="5 × n = 35، إذن n = …", answer=7, id="g4ma2-eqn-try-2"),
]))


LEN = dict(units=["km", "m", "dm", "cm", "mm"], f=[1000, 10, 10, 10], names=["كيلومتر", "متر", "ديسيمتر", "سنتيمتر", "مليمتر"])
MASS = dict(units=["ton", "kg", "g"], f=[1000, 1000], names=["طنّ", "كيلوغرام", "غرام"])


def cv(id, expr, answer, units, f, fr, to, prompt="أكمل"):
    """a «convert the measure» stop or exercise, with the unit ladder drawn above it"""
    return dict(type="number", prompt=prompt, answer=answer, expr=expr, conv=dict(units=units, f=f, **{"from": fr, "to": to}), id=id)


# ------------------------------------------------------------------ u9-01 units of length: «سباق المدرسة»
# The school charity run is 3 km and Sami thinks «only 3» is easy; the school field is only 100 m. In class: the five
# units with everyday benchmarks, the unit ladder (× going to a smaller unit, ÷ going to a bigger one), 3 km in metres,
# Layan's 400 cm rope in metres, cm to mm and choosing a sensible unit. Race day: 3000 m, thirty fields in a row.
F("grade4-math-t2/u9-01-length.json", "سباق المدرسة", [
    S("home", "dad", "سباق المدرسة الخيري يوم الجمعة: طوله تلاتة كيلومتر.", p="dad:hold", cam="wide", card=("🏃", "سباقُ 3 km")),
    S("home", "boy", "بس تلاتة؟ سهلة!", p="boy:cheer"),
    S("home", "girl", "تلاتة كيلومتر يعني كم متر؟ ملعب المدرسة كلّه ميّة متر بس…", p="girl:think"),
    S("home", "dad", "اسألوا المعلّمة عن وحدات الطول، وبتعرفوا إذا سهلة ولا لأ.", p="dad:point"),
    # class
    B("teacher", "بنقيس الطول بخمس وحدات. حبّة السمسم طولها حوالي تلاتة مليمتر. عرض حبّة الفول سنتيمتر. عرض كفّ الإيد ديسيمتر. عرض الباب حوالي متر. وعشر ملاعب ورا بعض: كيلومتر.",
      ["حبّةُ السمسم: 3 mm تقريباً", "عرضُ حبّةِ الفول: 1 cm", "عرضُ كفِّ اليد: 1 dm", "عرضُ الباب: 1 m تقريباً", "10 ملاعبَ متتالية: 1 km"], e="📏", p="teacher:wave", cam="wide"),
    I("teacher", "هاد سلّم الوحدات: من فوق الأكبر، ولتحت الأصغر. الكيلومتر ألف متر. لمّا ننزل لوحدة أصغر بنضرب: تلاتة ضرب ألف: تلات آلاف متر. يعني السباق تلاتين ملعب!", "conv",
      v=3, fr=0, to=1, dur=22, **LEN, stop=cv("g4ma2-len-f1", "5 km = ? m", 5000, ["km", "m", "cm", "mm"], [1000, 100, 10], 0, 1)),
    S("class", "boy", "وإذا بدّنا نطلع من وحدة صغيرة لوحدة أكبر؟", p="boy:think"),
    I("teacher", "ليان قاست حبل النطّ: أربعمية سنتيمتر. لنحوّله لمتر بنطلع على السلّم، يعني بنقسم: على عشرة للديسيمتر، وكمان على عشرة للمتر: أربعة متر. يعني قسمنا على ميّة، لأنّ المتر ميّة سنتيمتر.", "conv",
      v=400, fr=3, to=1, dur=24, **LEN, stop=cv("g4ma2-len-f2", "600 cm = ? m", 6, ["km", "m", "cm", "mm"], [1000, 100, 10], 2, 1)),
    B("teacher", "ومن السنتيمتر للمليمتر بننزل درجة: بنضرب في عشرة. وكمان لازم نختار الوحدة المناسبة: الممحاة بالسنتيمتر، والملعب بالمتر، والطريق بين مدينتين بالكيلومتر.",
      ["7 cm = 7 × 10 = 70 mm", "ممحاة ← cm", "ملعب ← m", "بينَ مدينتين ← km"], e="🎯",
      stop=Q("طولُ ممحاةٍ تقريباً 5 …", ["cm", "m", "km"], 0, id="g4ma2-len-f3")),
    # park
    S("park", "girl", "خلّصنا السباق! تلات آلاف متر ركض!", p="girl:cheer", cam="wide"),
    S("park", "boy", "تلاتين ملعب ورا بعض… طلعت مش سهلة أبداً!", p="boy:think"),
    S("park", "dad", "بس وصلتوا للآخر. هيك بيكون البطل!", p="dad:cheer girl:cheer boy:cheer", cam="wide"),
], practice=practice(drop=["g4ma2-length-units-explore-1"], add=[
    say("أتنقّلُ على سلّمِ الوحدات", "إلى وحدةٍ أصغر أضربُ، وإلى وحدةٍ أكبر أقسمُ.", "📏"),
    q(type="match", prompt="أصلُ كلَّ شيءٍ بطولِه المناسب", pairs=[["سماكةُ قطعةِ النقود", "2 mm"], ["طولُ القلم", "15 cm"], ["ارتفاعُ الباب", "2 m"], ["طولُ شارعٍ طويل", "3 km"]], id="g4ma2-len-match-1"),
    dict(type="question", q=cv("g4ma2-len-try-1", "8 m = ? cm", 800, ["km", "m", "cm", "mm"], [1000, 100, 10], 1, 2)),
    q(type="bins", prompt="أطولُ من 1 m أم أقصرُ منه؟", bins=[dict(t="أطولُ من 1 m", e="⬆️"), dict(t="أقصرُ من 1 m", e="⬇️")],
      items=[dict(t="150 cm", b=0), dict(t="80 cm", b=1), dict(t="1200 mm", b=0), dict(t="9 dm", b=1), dict(t="2000 mm", b=0), dict(t="95 cm", b=1)], id="g4ma2-len-sort-1"),
    q(type="order", prompt="أرتّبُ من الأقصرِ إلى الأطول", items=["50 mm", "8 cm", "1 m"], id="g4ma2-len-order-1"),
]))


# ------------------------------------------------------------------ u9-02 units of mass: «حقيبة السفر»
# The airline allows 23 kg and the bag already weighs 20 kg; Sami's box of sweets for Grandma says 3000 g and he panics.
# In class: ton, kilogram and gram, 3000 g up the ladder to 3 kg, comparing 3 kg with 2900 g on a balance, tons for very
# heavy things. At home the bag weighs exactly 23 kg.
F("grade4-math-t2/u9-02-mass.json", "حقيبة السفر", [
    S("home", "mom", "شركة الطيران بتسمح بتلاتة وعشرين كيلو بالشنطة. وزنتها هلّق: عشرين كيلو.", p="mom:hold", cam="wide", card=("🧳", "20 kg")),
    S("home", "boy", "بدّي أحطّ علبة الحلو لستّي: مكتوب عليها تلات آلاف غرام! تلات آلاف؟ الشنطة رح تنفجر!", p="boy:point", card=("🍬", "3000 g")),
    S("home", "girl", "استنّى، الغرام مش كيلو…", p="girl:think"),
    S("home", "mom", "بكرة المعلّمة بتحكيلكم عن وحدات الكتلة.", p="mom:point"),
    # class
    B("teacher", "بنقيس الكتلة بالطنّ للأشياء التقيلة كتير زي الشاحنة، وبالكيلوغرام لكيس الطحين، وبالغرام للأشياء الخفيفة زي الممحاة. الطنّ ألف كيلوغرام، والكيلوغرام ألف غرام.",
      ["1 ton = 1000 kg", "1 kg = 1000 g"], e="⚖️", p="teacher:wave", cam="wide"),
    I("teacher", "علبة الحلو تلات آلاف غرام. من الغرام للكيلوغرام بنطلع لوحدة أكبر، فبنقسم على ألف: تلاتة كيلو بس. يعني الشنطة بتصير تلاتة وعشرين بالزبط!", "conv",
      v=3000, fr=2, to=1, dur=20, **MASS, stop=cv("g4ma2-mass-f1", "5 kg = ? g", 5000, ["ton", "kg", "g"], [1000, 1000], 1, 2)),
    S("class", "girl", "وإذا بدّنا نقارن غرام بكيلو؟", p="girl:think"),
    I("teacher", "علبة الحلو تلاتة كيلو، ومرطبان العسل ألفين وتسعمية غرام. قبل ما نقارن بنوحّد الوحدة: تلاتة كيلو يعني تلات آلاف غرام. وتلات آلاف أكبر من ألفين وتسعمية، فالحلو أتقل، والميزان بيميل لجهته.", "ucmp",
      a=[3, "kg"], b=[2900, "g"], f=1000, look="bal", emo=["🍬", "🍯"], dur=24, stop=cmpq("g4ma2-mass-f2", "4 kg", "3900 g", ">")),
    B("teacher", "والطنّ للأشياء التقيلة كتير: الطيّارة بتحمل شنط كتلتها طنّين، يعني ألفين كيلوغرام.",
      ["2 ton = 2 × 1000 = 2000 kg"], e="✈️", stop=cv("g4ma2-mass-f3", "7 ton = ? kg", 7000, ["ton", "kg", "g"], [1000, 1000], 0, 1)),
    # home
    S("home", "mom", "حطّينا علبة الحلو، ووزنّا: تلاتة وعشرين كيلو بالزبط!", p="mom:cheer", cam="wide"),
    S("home", "boy", "يعني تلات آلاف غرام طلعت تلاتة كيلو بس. والحلو لستّي واصل!", p="boy:cheer"),
    S("home", "girl", "دايماً بنوحّد الوحدة قبل ما نجمع أو نقارن.", p="girl:cheer mom:cheer boy:cheer", cam="wide"),
], practice=practice(drop=["g4ma2-mass-units-explore-1"], add=[
    say("أزنُ وأحوّل", "أوحّدُ الوحدةَ قبلَ أن أقارن.", "⚖️"),
    q(type="bins", prompt="أقيسُها بالكيلوغرام أم بالغرام؟", bins=[dict(t="kg", e="🧳"), dict(t="g", e="✏️")],
      items=[dict(t="بطّيخة", b=0), dict(t="ممحاة", b=1), dict(t="كيسُ طحين", b=0), dict(t="حبّةُ عنب", b=1), dict(t="حقيبةُ سفر", b=0), dict(t="ملعقة", b=1)], id="g4ma2-mass-sort-1"),
    q(type="order", prompt="أرتّبُ من الأخفِّ إلى الأثقل", items=["900 g", "2 kg", "2500 g"], id="g4ma2-mass-order-1"),
    dict(type="question", q=cv("g4ma2-mass-try-1", "4000 kg = ? ton", 4, ["ton", "kg", "g"], [1000, 1000], 1, 0)),
    q(type="truefalse", prompt="1 kg = 100 g", answer=False, id="g4ma2-mass-tf-1"),
]))


# ------------------------------------------------------------------ u9-03 units of capacity: «عصير الحفلة»
# Mum bought three 2 L bottles of juice and the party cups hold 250 mL: enough for 20 children? In class: capacity,
# litres and millilitres, four cups poured into a 1 L jug, L to mL (× 1000) and mL to L (÷ 1000). At home: 6 L is 24
# cups, enough for everyone with 4 to spare.
F("grade4-math-t2/u9-03-capacity.json", "عصير الحفلة", [
    S("home", "mom", "جبت تلات عبوات عصير، كل وحدة لترين. وكاسات الحفلة صغار: كل كاسة ميتين وخمسين مليلتر.", p="mom:hold", cam="wide", card=[("🧃", "3 × 2 L"), ("🥤", "250 mL")]),
    S("home", "girl", "جاي عالحفلة عشرين ولد، كل واحد كاسة. العصير بيكفّي؟", p="girl:think"),
    S("home", "boy", "لتر ومليلتر… مش نفس الوحدة! ما بنقدر نحسبها.", p="boy:think"),
    S("home", "mom", "بتقدروا، بس اسألوا المعلّمة أوّل.", p="mom:point"),
    # class
    B("teacher", "السعة يعني قدّيش الوعاء بيوسع من السائل. ووحداتها اللتر والمليلتر، واللتر ألف مليلتر. ملعقة الدوا خمسة مليلتر، وخزّان المي على السطح ألف لتر.",
      ["1 L = 1000 mL", "ملعقةُ الدواء: 5 mL", "خزّانُ الماء: 1000 L"], e="💧", p="teacher:wave", cam="wide"),
    I("teacher", "خلّينا نجرّب: بنعبّي إبريق سعته لتر، بكاسات ميتين وخمسين مليلتر: وحدة، تنتين، تلاتة، أربعة. أربع كاسات عبّوا اللتر: أربعة ضرب ميتين وخمسين: ألف مليلتر، يعني لتر.", "jug",
      cup=250, n=4, dur=24, stop=dict(type="number", prompt="كم كوباً سعتُه 500 mL يملأُ إبريقاً سعتُه 1 L؟", answer=2, id="g4ma2-cap-f1")),
    S("class", "boy", "يعني العبوة اللي لترين فيها تمان كاسات!", p="boy:cheer"),
    I("teacher", "صح! ومن اللتر للمليلتر بننزل لوحدة أصغر، فبنضرب في ألف: لترين يعني ألفين مليلتر.", "conv",
      v=2, units=["L", "mL"], f=[1000], names=["لتر", "مليلتر"], fr=0, to=1, dur=16, stop=cv("g4ma2-cap-f2", "4 L = ? mL", 4000, ["L", "mL"], [1000], 0, 1)),
    B("teacher", "وبالعكس: من المليلتر للتر بنقسم على ألف. خمس آلاف مليلتر: خمسة لتر.",
      ["5000 mL = 5000 ÷ 1000 = 5 L"], e="🔄", stop=cv("g4ma2-cap-f3", "8000 mL = ? L", 8, ["L", "mL"], [1000], 1, 0)),
    # home
    S("home", "girl", "تلات عبوات، كل وحدة لترين: ستّة لتر. وكل لتر أربع كاسات: أربعة وعشرين كاسة!", p="girl:point", cam="wide"),
    S("home", "boy", "بتكفّي العشرين ولد، وبيضلّ أربع كاسات إلنا!", p="boy:cheer"),
    S("home", "mom", "يلّا نصبّ العصير.", p="mom:cheer girl:cheer boy:cheer", cam="wide"),
], practice=practice(drop=["g4ma2-capacity-units-explore-1"], add=[
    say("أملأُ وأحوّل", "في اللترِ 1000 مليلتر.", "💧"),
    q(type="bins", prompt="أقيسُها باللترِ أم بالمليلتر؟", bins=[dict(t="L", e="🛢️"), dict(t="mL", e="🥄")],
      items=[dict(t="ملعقةُ دواء", b=1), dict(t="خزّانُ ماء", b=0), dict(t="كوبُ شاي", b=1), dict(t="حوضُ استحمام", b=0), dict(t="قطّارةُ عين", b=1), dict(t="برميلُ زيت", b=0)], id="g4ma2-cap-sort-1"),
    dict(type="question", q=cv("g4ma2-cap-try-1", "9 L = ? mL", 9000, ["L", "mL"], [1000], 0, 1)),
    q(type="order", prompt="أرتّبُ من الأصغرِ إلى الأكبر", items=["750 mL", "1 L", "1500 mL"], id="g4ma2-cap-order-1"),
    q(type="truefalse", prompt="2 L = 2000 mL", answer=True, id="g4ma2-cap-tf-1"),
]))


# ------------------------------------------------------------------ u9-04 units of time: «عيد ميلاد سامي»
# Sami turns ten and wants his age in months; the party lasts two hours. In class: hours, minutes and seconds, then days,
# weeks, months and years; the minute hand going round twice (120 min), the second hand three times (180 s), 10 years
# in months, and going back up (÷ 60). At the party: 120 months old and a 120-minute party.
F("grade4-math-t2/u9-04-time.json", "عيد ميلاد سامي", [
    S("home", "girl", "سامي اليوم صار عمره عشر سنين!", p="girl:cheer", cam="wide", card=("🎂", "10 سنوات")),
    S("home", "boy", "يعني عمري كم شهر؟ وكم يوم؟", p="boy:think"),
    S("home", "mom", "والحفلة بتطوّل ساعتين. يعني كم دقيقة؟", p="mom:hold"),
    S("home", "dad", "المعلّمة عندها الجواب.", p="dad:point"),
    # class
    B("teacher", "الساعة ستّين دقيقة، والدقيقة ستّين ثانية. واليوم أربعة وعشرين ساعة، والأسبوع سبع أيّام، والشهر أربع أسابيع تقريباً، والسنة اتناعش شهر.",
      ["1 h = 60 min", "1 min = 60 s", "يومٌ = 24 h", "أسبوعٌ = 7 أيّام", "سنةٌ = 12 شهراً"], e="⏰", p="teacher:wave", cam="wide"),
    I("teacher", "عقرب الدقايق بيلفّ لفّة كاملة كل ستّين دقيقة. حفلة سامي ساعتين: لفّتين: ستّين وستّين: ميّة وعشرين دقيقة. يعني ساعتين ضرب ستّين.", "tclock",
      n=2, unit="h", dur=20, stop=cv("g4ma2-time-f1", "4 h = ? min", 240, ["h", "min", "s"], [60, 60], 0, 1)),
    S("class", "girl", "والثواني؟", p="girl:think"),
    I("teacher", "عقرب الثواني بيلفّ لفّة كاملة كل دقيقة: ستّين ثانية. الغنّية ونفخ الشموع بياخدوا تلات دقايق: تلات لفّات: ميّة وتمانين ثانية.", "tclock",
      n=3, unit="min", dur=20, stop=cv("g4ma2-time-f2", "6 min = ? s", 360, ["h", "min", "s"], [60, 60], 1, 2)),
    I("teacher", "والسنين والشهور: السنة اتناعش شهر. سامي عمره عشر سنين: عشرة ضرب اتناعش: ميّة وعشرين شهر!", "conv",
      v=10, units=["years", "months", "weeks", "days", "h"], f=[12, 4, 7, 24], names=["سنة", "شهر", "أسبوع", "يوم", "ساعة"], fr=0, to=1, dur=16,
      stop=cv("g4ma2-time-f3", "5 weeks = ? days", 35, ["week", "day", "h"], [7, 24], 0, 1)),
    B("teacher", "ومن وحدة صغيرة لوحدة أكبر بنقسم: تلاتمية ثانية على ستّين: خمس دقايق.",
      ["300 s = 300 ÷ 60 = 5 min"], e="🔄", stop=cv("g4ma2-time-f4", "180 s = ? min", 3, ["h", "min", "s"], [60, 60], 2, 1)),
    # home
    S("home", "boy", "عمري ميّة وعشرين شهر!", p="boy:cheer", cam="wide"),
    S("home", "girl", "والحفلة ميّة وعشرين دقيقة… نفس الرقم!", p="girl:cheer"),
    S("home", "mom", "يلّا نطفي الشموع قبل ما تخلص الدقايق!", p="mom:cheer dad:cheer boy:cheer girl:cheer", cam="wide"),
], practice=practice(drop=["g4ma2-time-units-explore-1"], add=[
    say("أحسبُ الوقت", "في الساعةِ 60 دقيقة، وفي الدقيقةِ 60 ثانية.", "⏰"),
    q(type="match", prompt="أصلُ كلَّ وحدةٍ بما تساويه", pairs=[["ساعة", "60 دقيقة"], ["دقيقة", "60 ثانية"], ["يوم", "24 ساعة"], ["سنة", "12 شهراً"]], id="g4ma2-time-match-1"),
    dict(type="question", q=cv("g4ma2-time-try-1", "3 days = ? h", 72, ["week", "day", "h"], [7, 24], 1, 2)),
    q(type="order", prompt="أرتّبُ من الأقصرِ إلى الأطول", items=["100 s", "2 min", "1 h"], id="g4ma2-time-order-1"),
    q(type="truefalse", prompt="2 h = 120 min", answer=True, id="g4ma2-time-tf-1"),
]))


# ------------------------------------------------------------------ u9-05 perimeter: «سياج الحاكورة»
# Dad wants a fence round the 8 m × 3 m vegetable patch so the hens keep out; Sami says 11 m of netting. In class: the
# perimeter as the sum of the sides, a ladybird walking round (8 + 3 + 8 + 3), the rule (2 × l) + (2 × w), the square
# 4 × s, building a rectangle on a grid. At home: 22 m, not 11.
F("grade4-math-t2/u9-05-perimeter.json", "سياج الحاكورة", [
    S("home", "dad", "بدّي أعمل سياج حوالين الحاكورة عشان الجاجات ما يخرّبوا الخضرة. طولها تمانية متر وعرضها تلاتة.", p="dad:point", cam="wide", card=("🐔", "8 m × 3 m")),
    S("home", "boy", "سهلة: منشتري أحدعش متر شبك. تمانية زائد تلاتة!", p="boy:cheer"),
    S("home", "girl", "بس الحاكورة إلها أربع جهات، مش جهتين…", p="girl:think"),
    S("home", "dad", "اسألوا المعلّمة عن المحيط قبل ما نشتري.", p="dad:think"),
    # class
    B("teacher", "المحيط: مجموع أطوال أضلاع الشكل كلّها. وبالمستطيل كل ضلعين متقابلين متساويين: الضلع الطويل اسمه الطول، والقصير اسمه العرض.",
      ["المحيطُ: مجموعُ أطوالِ الأضلاع", "في المستطيل: كلُّ ضلعين متقابلين متساويان"], e="🐞", p="teacher:wave", cam="wide"),
    I("teacher", "الدعسوقة بتمشي حوالين الحاكورة: تمانية، وتلاتة، وتمانية، وتلاتة: اتنين وعشرين متر. وبطريقة أسرع: مرّتين الطول ومرّتين العرض: ستّطعش وستّة: اتنين وعشرين.", "perim",
      l=8, w=3, u="m", dur=26, stop=dict(type="number", prompt="مستطيلٌ طولُه 9 m وعرضُه 6 m. ما محيطُه؟", answer=30, expr="P = ? m", id="g4ma2-perim-f1")),
    S("class", "girl", "وإذا الشكل مربّع؟", p="girl:think"),
    I("teacher", "المربّع أضلاعه الأربعة متساوية، فبنضرب طول الضلع في أربعة. صندوق الرمل ضلعه أربعة متر: أربعة ضرب أربعة: ستّطعش متر.", "perim",
      l=4, w=4, u="m", sq=True, dur=22, stop=dict(type="number", prompt="مربّعٌ طولُ ضلعِه 13 cm. ما محيطُه؟", answer=52, expr="P = ? cm", id="g4ma2-perim-f2")),
    B("teacher", "وهلّق ابنوا بإيديكم: مستطيل على شبكة المربّعات، محيطه معروف. عدّوا الأضلاع وأنتو بتبنوا.",
      ["محيطُ المربّع: 4 × s", "محيطُ المستطيل: (2 × l) + (2 × w)"], e="✍️",
      stop=dict(type="cells", prompt="أبني على الشبكةِ مستطيلاً محيطُه 12 وحدة", R=6, C=8, perim=12, rect=True, id="g4ma2-perim-f3")),
    # home
    S("home", "boy", "بابا! بدنا اتنين وعشرين متر شبك، مش أحدعش.", p="boy:point", cam="wide"),
    S("home", "dad", "صح. لو اشترينا أحدعش، كان نصّ الحاكورة ضلّ بلا سياج!", p="dad:cheer"),
    S("home", "girl", "والجاجات كانت أكلت الخسّ كلّه!", p="girl:cheer dad:cheer boy:cheer", cam="wide"),
], practice=practice(drop=["g4ma2-perimeter-explore-1"], add=[
    say("أمشي حولَ الشكل", "المحيطُ مجموعُ أطوالِ الأضلاعِ كلِّها.", "🐞"),
    q(type="cells", prompt="أبني على الشبكةِ مستطيلاً محيطُه 16 وحدة", R=6, C=8, perim=16, rect=True, id="g4ma2-perim-try-1"),
    q(type="number", prompt="مستطيلٌ طولُه 12 m وعرضُه 5 m. ما محيطُه؟", answer=34, expr="P = ? m", id="g4ma2-perim-try-2"),
    q(type="number", prompt="سلكٌ طولُه 36 cm شُكّلَ منه مربّع. ما طولُ ضلعِه؟", answer=9, expr="s = ? cm", id="g4ma2-perim-try-3"),
    q(type="truefalse", prompt="محيطُ مربّعٍ طولُ ضلعِه 5 cm يساوي 20 cm", answer=True, id="g4ma2-perim-tf-1"),
]))


# ------------------------------------------------------------------ u9-06 area: «سجّادة غرفة ليان»
# Layan wants a carpet over her whole floor, 4 m × 3 m, and carpet is sold by the square metre. In class: area as the
# number of unit squares, cm² and m², covering the floor row by row (3 rows of 4), the rule l × w, the square s × s,
# perimeter versus area, building a rectangle on a grid. At the end: a 12 m² carpet that fits exactly.
F("grade4-math-t2/u9-06-area.json", "سجّادة غرفة ليان", [
    S("home", "girl", "بدّي سجّادة جديدة تغطّي أرض غرفتي كلّها.", p="girl:hold", cam="wide"),
    S("home", "mom", "غرفتك طولها أربعة متر وعرضها تلاتة. والسجّاد بيتباع بالمتر المربّع.", p="mom:point", card=("🟦", "4 m × 3 m")),
    S("home", "boy", "متر مربّع؟ شو يعني متر مربّع؟", p="boy:think"),
    S("home", "mom", "بكرة المعلّمة بتشرحلكم.", p="mom:think"),
    # class
    B("teacher", "المساحة: عدد الوحدات المربّعة اللي بتغطّي الشكل. المربّع اللي ضلعه سنتيمتر اسمه سنتيمتر مربّع، واللي ضلعه متر اسمه متر مربّع.",
      ["المساحةُ: عددُ الوحداتِ المربّعةِ التي تغطّي الشكل", "1 cm²", "1 m²"], e="🟦", p="teacher:wave", cam="wide"),
    I("teacher", "منغطّي أرض الغرفة بمربّعات، كل مربّع متر مربّع. الصفّ الأوّل أربعة، والتاني أربعة، والتالت أربعة: تلات صفوف كل صفّ أربعة: اتناعش متر مربّع. يعني الطول ضرب العرض.", "area",
      l=4, w=3, u="m", dur=26, stop=dict(type="number", prompt="مستطيلٌ طولُه 7 cm وعرضُه 5 cm. ما مساحتُه؟", answer=35, expr="A = ? cm²", id="g4ma2-area-f1")),
    S("class", "boy", "وغرفتي أنا مربّعة!", p="boy:point"),
    I("teacher", "المربّع طوله وعرضه متساويين، فبنضرب طول الضلع في نفسه. غرفة سامي ضلعها خمسة متر: خمسة ضرب خمسة: خمسة وعشرين متر مربّع.", "area",
      l=5, w=5, u="m", sq=True, dur=24, stop=dict(type="number", prompt="مربّعٌ طولُ ضلعِه 6 m. ما مساحتُه؟", answer=36, expr="A = ? m²", id="g4ma2-area-f2")),
    B("teacher", "وانتبهوا للفرق: المحيط طول حوالين الشكل، بالمتر. والمساحة مربّعات جوّا الشكل، بالمتر المربّع. غرفة ليان محيطها أربعطعش متر، ومساحتها اتناعش متر مربّع.",
      ["المحيطُ: حولَ الشكل، ويُقاسُ بـ m", "المساحةُ: داخلَ الشكل، وتُقاسُ بـ m²", "P = 14 m", "A = 12 m²"], e="⚠️",
      stop=dict(type="cells", prompt="أبني على الشبكةِ مستطيلاً مساحتُه 10 وحداتٍ مربّعة", R=6, C=8, area=10, rect=True, id="g4ma2-area-f3")),
    # home
    S("home", "girl", "ماما، بدنا سجّادة اتناعش متر مربّع: أربعة بتلاتة.", p="girl:point", cam="wide"),
    S("home", "mom", "والسجّادة اللي شفناها بالمحل بالزبط أربعة بتلاتة!", p="mom:cheer"),
    S("home", "boy", "وأنا بدّي خمسة وعشرين متر مربّع لغرفتي!", p="boy:cheer girl:cheer mom:cheer", cam="wide"),
], practice=practice(drop=["g4ma2-area-explore-1"], add=[
    say("أغطّي بالمربّعات", "المساحةُ = الطولُ × العرض.", "🟦"),
    q(type="cells", prompt="أبني على الشبكةِ مستطيلاً مساحتُه 18 وحدةً مربّعة", R=6, C=8, area=18, rect=True, id="g4ma2-area-try-1"),
    q(type="bins", prompt="أحتاجُ إلى المحيطِ أم إلى المساحة؟", bins=[dict(t="المحيط", e="🐞"), dict(t="المساحة", e="🟦")],
      items=[dict(t="سياجٌ حولَ حديقة", b=0), dict(t="سجّادةٌ للأرض", b=1), dict(t="إطارٌ لصورة", b=0), dict(t="دهانُ جدار", b=1), dict(t="شريطٌ حولَ هديّة", b=0), dict(t="بلاطٌ للمطبخ", b=1)], id="g4ma2-area-sort-1"),
    q(type="number", prompt="مستطيلٌ طولُه 9 m وعرضُه 4 m. ما مساحتُه؟", answer=36, expr="A = ? m²", id="g4ma2-area-try-2"),
    q(type="truefalse", prompt="مساحةُ مربّعٍ طولُ ضلعِه 3 m تساوي 12 m²", answer=False, id="g4ma2-area-tf-1"),
]))


SURE = ["مُؤَكَّدٌ", "مُمْكِنٌ", "مُسْتَحيلٌ"]
WALK = dict(xs=["5", "10", "15", "20", "25"], n=[3, 5, 4, 2, 1], label="دقائقُ المشي إلى المدرسة")
BOOKS = dict(rows=[dict(e="📖", t="قصص", n=35), dict(e="🔬", t="علوم", n=20), dict(e="✏️", t="شعر", n=10), dict(e="🗺️", t="تاريخ", n=15)], step=5, horiz=True, title="كتبُ مكتبةِ الصف")


# ------------------------------------------------------------------ u10-01 dot plots: «كم أخاً عندك؟»
# Sami asked every classmate how many brothers and sisters they have and came home with a scribbled list. In class: the
# dot plot (a number line, a dot for each answer), building one as the answers arrive, reading one (minutes walking to
# school): the most common value, more than a value, the total. At home Sami finds his own answer on the plot.
F("grade4-math-t2/u10-01-dot-plots.json", "كم أخاً عندك؟", [
    S("home", "boy", "سألت كل ولاد صفّي: كم أخ وأخت عندك؟ وكتبت الأجوبة… بس صارت شخابيط!", p="boy:hold", cam="wide", card=("📝", "2، 1، 3، 2، 0، 4، 2، …")),
    S("home", "girl", "وكيف بدنا نعرف شو أكتر جواب من هالشخابيط؟", p="girl:think"),
    S("home", "mom", "في طريقة بالنقاط بتخلّي الأرقام ترتّب حالها. المعلّمة بتعرفها.", p="mom:point"),
    # class
    B("teacher", "التمثيل بالنقاط: منرسم خطّ أعداد فيه كل الأجوبة الممكنة، وكل ما حدا بيجاوب منحطّ نقطة فوق جوابه. كل نقطة مشاهدة وحدة.",
      ["التمثيلُ بالنقاط: خطُّ أعدادٍ ونقاطٌ فوقَه", "كلُّ نقطةٍ تمثّلُ مشاهدةً واحدة"], e="📊", p="teacher:wave", cam="wide"),
    I("teacher", "يلّا نرتّب شخابيط سامي: كل جواب نقطة فوق رقمه. شوفوا كيف النقاط بتطلع أعمدة! أعلى عمود فوق الاتنين: يعني أكتر جواب اتنين. ومجموع النقاط تمنطعش: يعني سامي سأل تمنطعش طالب.", "dotp",
      xs=["0", "1", "2", "3", "4", "5"], n=[2, 4, 6, 3, 2, 1], label="عددُ الإخوةِ والأخوات", title="إخوةُ طلبةِ صفِّ سامي", dur=26,
      stop=dict(type="dotset", prompt="أمثّلُ بالنقاط: كم قلماً في حقائبِ زملائي؟", xs=["1", "2", "3", "4", "5"], n=[2, 5, 3, 1, 4], title="عددُ الأقلامِ في الحقائب", label="عددُ الأقلام", id="g4ma2-dot-f1")),
    S("class", "girl", "وكيف بنقرأ تمثيل جاهز؟", p="girl:think"),
    I("teacher", "هاد تمثيل دقايق المشي للمدرسة. خمس نقاط فوق العشرة: خمس طلاب بيمشوا عشر دقايق. واللي بيمشوا أكتر من ربع ساعة: نقطتين فوق العشرين، ونقطة فوق الخمسة وعشرين: تلاتة.", "dotp",
      title="كم دقيقةً تمشي إلى المدرسة؟", dur=24, **WALK,
      stop=dict(type="number", prompt="كم طالباً يمشي أكثرَ من 15 دقيقة؟", answer=3, dots=WALK, id="g4ma2-dot-f2")),
    B("teacher", "ومن التمثيل بالنقاط بنعرف: القيمة الأكتر تكرار، وهي أعلى عمود. والأقل تكرار. وعدد المشاهدات كلّها: بنعدّ كل النقاط.",
      ["الأكثرُ تكراراً: أعلى عمودٍ من النقاط", "عددُ المشاهداتِ = عددُ النقاطِ كلِّها"], e="🔍",
      stop=dict(Q("ما عددُ الدقائقِ الأكثرُ تكراراً في التمثيل؟", ["10", "5", "25"], 0, id="g4ma2-dot-f3"), dots=WALK)),
    # home
    S("home", "boy", "أكتر جواب بصفّنا: اتنين إخوة. وأنا عندي أخت وحدة بس!", p="boy:point", cam="wide"),
    S("home", "girl", "يعني إنت نقطة من الأربع نقاط فوق الواحد.", p="girl:cheer"),
    S("home", "mom", "شفتوا؟ صار للشخابيط معنى!", p="mom:cheer boy:cheer girl:cheer", cam="wide"),
], practice=practice(drop=["g4ma2-dot-plots-explore-1"], add=[
    say("أمثّلُ وأقرأ", "كلُّ نقطةٍ مشاهدةٌ واحدة، وأعلى عمودٍ هو الأكثرُ تكراراً.", "📊"),
    q(type="dotset", prompt="أمثّلُ بالنقاط: كم حيواناً أليفاً في بيوتِ زملائي؟", xs=["0", "1", "2", "3"], n=[1, 3, 5, 2], title="الحيواناتُ الأليفة", label="عددُ الحيوانات", id="g4ma2-dot-try-1"),
    q(type="number", prompt="كم طالباً يمشي 15 دقيقةً أو أقلّ؟", answer=12, dots=WALK, id="g4ma2-dot-try-2"),
    q(type="truefalse", prompt="في التمثيلِ بالنقاط، تمثّلُ كلُّ نقطةٍ مشاهدةً واحدة", answer=True, id="g4ma2-dot-tf-1"),
]))


# ------------------------------------------------------------------ u10-02 bar graphs: «رحلة الصف»
# The class voted for its trip (Aqaba, Ajloun, the Dead Sea, Wadi Rum) and the teacher wants the results on a board. In
# class: the bar graph (title, categories, scale), the votes as growing bars, the class library as horizontal bars with a
# scale of 5, reading the tallest, the shortest and a difference. At home: Aqaba wins with 9 votes.
F("grade4-math-t2/u10-02-bar-graphs.json", "رحلة الصف", [
    S("home", "girl", "اليوم صوّتنا وين بدنا نروح رحلة الصف: العقبة، وعجلون، والبحر الميت، ووادي رم.", p="girl:cheer", cam="wide", card=("🗳️", "أصواتُ الرحلة")),
    S("home", "boy", "والمعلّمة بدها نعرض الأصوات على لوحة، بطريقة بتنقرا من بعيد. كيف؟", p="boy:think"),
    S("home", "dad", "بالأعمدة! بكرة بتشوفوا.", p="dad:point"),
    # class
    B("teacher", "التمثيل بالأعمدة: كل صنف إله عمود، وطول العمود بيدلّ على العدد. وإله عنوان، ومحور للأصناف، ومحور فيه تدريج بالأعداد.",
      ["التمثيلُ بالأعمدة: طولُ العمودِ يدلُّ على العدد", "العنوان، والأصناف، والتدريج"], e="📊", p="teacher:wave", cam="wide"),
    I("teacher", "العقبة تسع أصوات: أطول عمود. عجلون أربعة، والبحر الميت ستّة، ووادي رم سبعة. التدريج كل خطّ اتنين، فالعمود اللي بيوقف بنصّ بين خطّين قيمته فردي.", "bars",
      rows=[dict(e="🏖️", t="العقبة", n=9), dict(e="🌲", t="عجلون", n=4), dict(e="🌊", t="البحر الميت", n=6), dict(e="🏜️", t="وادي رم", n=7)], step=2, title="أصواتُ رحلةِ الصف", dur=26,
      stop=dict(type="barset", prompt="أرسمُ أعمدةَ العصيرِ المفضّل", rows=[dict(e="🍊", t="برتقال", n=7), dict(e="🍋", t="ليمون", n=4), dict(e="🥭", t="مانجا", n=6)], title="العصيرُ المفضّل", step=1, id="g4ma2-bar-f1")),
    S("class", "boy", "والأعمدة لازم تكون واقفة؟", p="boy:think"),
    I("teacher", "لا، بتقدر تكون نايمة: أعمدة أفقيّة. كتب مكتبة الصف: القصص خمسة وتلاتين، والعلوم عشرين، والشعر عشرة، والتاريخ خمسطعش. والتدريج هون كل خطّ خمسة.", "bars",
      dur=24, **BOOKS, stop=dict(type="number", prompt="كم تزيدُ كتبُ القصصِ على كتبِ العلوم؟", answer=15, bars=BOOKS, id="g4ma2-bar-f2")),
    B("teacher", "ومن الأعمدة منقارن بسرعة: الأطول هو الأكتر، والأقصر هو الأقلّ، والفرق بين عمودين بالطرح.",
      ["الأطولُ: الأكثر", "الأقصرُ: الأقلّ", "الفرقُ: 35 − 20 = 15"], e="🔍",
      stop=dict(Q("ما الصنفُ الأقلُّ في مكتبةِ الصف؟", ["شعر", "تاريخ", "علوم"], 0, id="g4ma2-bar-f3"), bars=BOOKS)),
    # home
    S("home", "girl", "فازت العقبة بتسع أصوات! أطول عمود باللوحة.", p="girl:cheer", cam="wide"),
    S("home", "boy", "ووادي رم التاني بسبعة… السنة الجاي إلنا!", p="boy:think"),
    S("home", "dad", "وأنا بشوف العمود من آخر الصفّ. هاي فايدة الأعمدة!", p="dad:cheer girl:cheer boy:cheer", cam="wide"),
], practice=practice(drop=["g4ma2-bar-graphs-explore-1"], add=[
    say("أرسمُ الأعمدة", "طولُ العمودِ يدلُّ على العدد، والتدريجُ يساعدُني على قراءتِه.", "📊"),
    q(type="barset", prompt="أمثّلُ بالأعمدةِ الأفقيّة: الطلبةُ في نوادي المدرسة", rows=[dict(e="🎨", t="رسم", n=6), dict(e="⚽", t="رياضة", n=9), dict(e="🎵", t="موسيقى", n=4)], title="نوادي المدرسة", horiz=True, step=1, id="g4ma2-bar-try-1"),
    q(type="number", prompt="كم كتاباً في مكتبةِ الصفِّ كلِّها؟", answer=80, bars=BOOKS, id="g4ma2-bar-try-2"),
    q(type="truefalse", prompt="في التمثيلِ بالأعمدة، العمودُ الأقصرُ يمثّلُ العددَ الأكبر", answer=False, id="g4ma2-bar-tf-1"),
]))


# ------------------------------------------------------------------ u10-03 Venn diagrams: «الطائر والخفّاش»
# In the park Sami says a bat is a bird because it flies; Layan says birds lay eggs and bats do not. In class: Venn
# diagrams (each circle a set, the overlap shared, outside neither), sorting animals into «flies» and «lays eggs»,
# sorting numbers, reading a diagram, the twins' hobbies. Back in the park: the bat only shares flying with birds.
F("grade4-math-t2/u10-03-venn.json", "الطائر والخفّاش", [
    S("park", "boy", "شوفي! خفّاش طاير فوق الشجرة. الخفّاش طير، لأنّه بيطير!", p="boy:point", cam="wide"),
    S("park", "girl", "بس الطيور بتبيض، والخفّاش ما بيبيض!", p="girl:think", card=[("🦇", "يطير"), ("🥚", "يبيض")]),
    S("park", "dad", "في رسمة بدوائر بتحلّ هالخلاف. اسألوا المعلّمة عن أشكال فِن.", p="dad:point"),
    # class
    B("teacher", "أشكال فِن: دوائر متداخلة. كل دائرة مجموعة، والجزء المتداخل للأشياء المشتركة بين المجموعتين، واللي برّا الدوائر ما بينتمي لولا وحدة منهم.",
      ["كلُّ دائرةٍ: مجموعة", "الجزءُ المتداخل: المشترك", "خارجَ الدائرتين: لا ينتمي إلى أيٍّ منهما"], e="⭕", p="teacher:wave", cam="wide"),
    I("teacher", "الخفّاش بيطير بس ما بيبيض: بدائرة يطير لحاله. العصفور بيطير وبيبيض: بالجزء المتداخل. السلحفاة بتبيض بس. والفراشة بتطير وبتبيض. والسمكة بتبيض. والقطّة لا بتطير ولا بتبيض: برّا الدائرتين.", "venn",
      a="يطير", b="يبيض", items=[dict(t="الخفّاش", r=0), dict(t="العصفور", r=1), dict(t="السلحفاة", r=2), dict(t="الفراشة", r=1), dict(t="السمكة", r=2), dict(t="القطّة", r=3)], dur=28,
      stop=dict(type="vennsort", prompt="أضعُ كلَّ عددٍ في مكانِه", a="مضاعفاتُ العدد 5", b="الأعدادُ الزوجيّة",
                items=[dict(t="5", r=0), dict(t="10", r=1), dict(t="15", r=0), dict(t="20", r=1), dict(t="4", r=2), dict(t="8", r=2), dict(t="25", r=0), dict(t="30", r=1)], id="g4ma2-venn-f1")),
    S("class", "girl", "يعني الخفّاش مش طير، بس بيشارك الطيور بالطيران.", p="girl:cheer"),
    B("teacher", "ومنقرأ الشكل: شو المشترك؟ وشو اللي بمجموعة وحدة بس؟ وكم شي بكل جزء؟",
      ["يطيرُ ويبيض: العصفور، الفراشة", "يطيرُ فقط: الخفّاش", "يبيضُ فقط: السلحفاة، السمكة"], e="🔍",
      stop=Q("أيُّ هذه الحيواناتِ مكانُه في الجزءِ المتداخلِ بينَ «يطير» و«يبيض»؟", ["الحمامة", "القطّة", "الخفّاش"], 0, id="g4ma2-venn-f2")),
    I("teacher", "وهاي هوايات سامي وهوايات ليان. الشطرنج والرسم والدرّاجة: مشتركين بالنصّ. كرة القدم لسامي بس، والسباحة والقراءة لليان بس.", "venn",
      a="سامي", b="ليان", items=[dict(t="كرةُ القدم", r=0), dict(t="الشطرنج", r=1), dict(t="الرسم", r=1), dict(t="السباحة", r=2), dict(t="الدرّاجة", r=1), dict(t="القراءة", r=2)], dur=22,
      stop=dict(type="truefalse", prompt="في شكلِ فِن، الجزءُ المتداخلُ يضمُّ ما تشتركُ فيه المجموعتان", answer=True, id="g4ma2-venn-f3")),
    # park
    S("park", "boy", "طيّب، الخفّاش مش طير. بس بيطير أحسن منّي!", p="boy:cheer", cam="wide"),
    S("park", "girl", "وإحنا التنين منحبّ الرسم: إحنا بالجزء المتداخل!", p="girl:cheer"),
    S("park", "dad", "ودايماً في مكان لكل شي بالدوائر.", p="dad:cheer boy:cheer girl:cheer", cam="wide"),
], practice=practice(drop=["g4ma2-venn-explore-1"], add=[
    say("أفرزُ في الدوائر", "المشتركُ في الجزءِ المتداخل.", "⭕"),
    q(type="vennsort", prompt="أضعُ كلَّ عددٍ في مكانِه", a="أكبرُ من 10", b="أعدادٌ فرديّة",
      items=[dict(t="11", r=1), dict(t="12", r=0), dict(t="3", r=2), dict(t="15", r=1), dict(t="20", r=0), dict(t="7", r=2), dict(t="13", r=1), dict(t="14", r=0)], id="g4ma2-venn-try-1"),
    q(type="bins", prompt="أين مكانُ كلِّ حيوان؟", bins=[dict(t="يطيرُ فقط", e="🦇"), dict(t="يطيرُ ويبيض", e="🐦"), dict(t="يبيضُ فقط", e="🥚")],
      items=[dict(t="النسر", b=1), dict(t="التمساح", b=2), dict(t="البطّة", b=1), dict(t="الأفعى", b=2), dict(t="الخفّاش", b=0)], id="g4ma2-venn-sort-1"),
]))


# ------------------------------------------------------------------ u10-04 chance: «عجلة المهرجان»
# At the school fair Sami wants the bike prize for gold, but the wheel has only red, blue and green. In class: the random
# experiment and its outcomes, the spinner (outcomes; certain, possible and impossible events), a wheel all of one colour,
# a coin and a die. At the fair: gold is impossible, green is possible, and green wins a balloon.
F("grade4-math-t2/u10-04-chance.json", "عجلة المهرجان", [
    S("park", "boy", "عجلة الحظّ! إذا وقفت على الدهبي بربح الدرّاجة!", p="boy:cheer", cam="wide", card=("🎡", "عجلةُ الحظّ")),
    S("park", "girl", "بس شوف العجلة: أحمر وأزرق وأخضر… ما في دهبي أبداً!", p="girl:point"),
    S("park", "dad", "يعني الدرّاجة… مستحيلة؟ اسألوا المعلّمة عن الحوادث.", p="dad:think"),
    # class
    B("teacher", "التجربة العشوائيّة: بنعرف كل النواتج الممكنة قبل ما نجرّب، بس ما بنعرف أيّها رح يطلع. زي رمي حجر النرد: من واحد لستّة.",
      ["التجربةُ العشوائيّة: أعرفُ النواتجَ كلَّها، ولا أعرفُ أيُّها سيظهر", "حجرُ النرد: 1، 2، 3، 4، 5، 6"], e="🎲", p="teacher:wave", cam="wide"),
    I("teacher", "العجلة لفّت ووقفت على الأخضر. النواتج الممكنة: أحمر، وأزرق، وأخضر. الحادث المؤكّد بيصير أكيد، زي إنها توقف على لون. الحادث الممكن ممكن يصير وممكن لأ، زي الأحمر. والمستحيل ما بيصير أبداً، زي الدهبي!", "chance",
      parts=[dict(c="#ef4444", t="أحمر"), dict(c="#3b82f6", t="أزرق"), dict(c="#22c55e", t="أخضر"), dict(c="#ef4444", t="أحمر"), dict(c="#3b82f6", t="أزرق"), dict(c="#22c55e", t="أخضر")],
      land=2, events=[["يقفُ على لون", 2], ["يقفُ على الأحمر", 1], ["يقفُ على الأخضر", 1], ["يقفُ على الذهبيّ", 0]], dur=30,
      stop=dict(Q("في القرصِ المجاور: وقوفُ المؤشّرِ عندَ اللونِ الأصفر", SURE, 2, id="g4ma2-chance-f1"),
                spin=dict(parts=[dict(c="#3d8bff", t="أزرق"), dict(c="#22c55e", t="أخضر"), dict(c="#3d8bff", t="أزرق"), dict(c="#22c55e", t="أخضر")]))),
    S("class", "boy", "وإذا العجلة كلّها لون واحد؟", p="boy:think"),
    I("teacher", "إذا كل القطع زرقا، فوقوفها على الأزرق مؤكّد، ووقوفها على الأحمر مستحيل.", "chance",
      parts=[dict(c="#3b82f6", t="أزرق")] * 4, land=1, events=[["يقفُ على الأزرق", 2], ["يقفُ على الأحمر", 0]], dur=20,
      stop=dict(type="bins", prompt="مؤكّدٌ أم ممكنٌ أم مستحيل؟", bins=[dict(t="مؤكّد", e="✅"), dict(t="ممكن", e="🤔"), dict(t="مستحيل", e="🚫")],
                items=[dict(t="يأتي يومُ الجمعةِ بعدَ الخميس", b=0), dict(t="تمطرُ غداً", b=1), dict(t="يظهرُ 7 على حجرِ النرد", b=2),
                       dict(t="تظهرُ صورةٌ عندَ رميِ قطعةِ النقد", b=1), dict(t="يصبحُ عمري أصغرَ غداً", b=2), dict(t="في الأسبوعِ القادمِ 7 أيّام", b=0)], id="g4ma2-chance-f2")),
    B("teacher", "ورمي قطعة النقد إله ناتجين: صورة أو كتابة. فظهور الصورة: ممكن.",
      ["قطعةُ النقد: صورة أو كتابة", "ظهورُ صورة: ممكن"], e="🪙",
      stop=Q("رميُ حجرِ نردٍ وظهورُ عددٍ أصغرَ من 7:", SURE, 0, id="g4ma2-chance-f3")),
    # park
    S("park", "girl", "الدرّاجة مستحيلة، بس الأخضر ممكن… وهديّة الأخضر بالون!", p="girl:point", cam="wide"),
    S("park", "boy", "لفّيت… ووقفت على الأخضر! ربحت بالون!", p="boy:cheer"),
    S("park", "dad", "والمرّة الجاي منختار لعبة الحظّ فيها ممكن، مش مستحيل!", p="dad:cheer girl:cheer boy:cheer", cam="wide"),
], practice=practice(drop=["g4ma2-chance-explore-1"], add=[
    say("أتوقّعُ الحادث", "مؤكّدٌ يقعُ دائماً، وممكنٌ قد يقع، ومستحيلٌ لا يقعُ أبداً.", "🎡"),
    dict(type="question", q=dict(Q("في القرصِ المجاور: وقوفُ المؤشّرِ عندَ الأزرق", SURE, 1, id="g4ma2-chance-try-1"),
                                spin=dict(parts=[dict(c="#ef4444", t="أحمر"), dict(c="#3d8bff", t="أزرق"), dict(c="#ef4444", t="أحمر"), dict(c="#ef4444", t="أحمر")]))),
    q(type="match", prompt="أصلُ كلَّ حادثٍ بنوعِه", pairs=[["سحبُ كرةٍ حمراءَ من كيسٍ كلُّ كراتِه حمراء", "مؤكّد"], ["سحبُ كرةٍ زرقاءَ من كيسٍ فيه كراتٌ حمراءُ وزرقاء", "ممكن"], ["سحبُ كرةٍ خضراءَ من كيسٍ كلُّ كراتِه حمراء", "مستحيل"]], id="g4ma2-chance-match-1"),
    q(type="truefalse", prompt="عندَ رميِ قطعةِ نقد، ظهورُ صورةٍ حادثٌ مؤكّد", answer=False, id="g4ma2-chance-tf-1"),
]))


# ------------------------------------------------------------------ u10-05 Venn problems: «نادي الصيف»
# Mum signs the twins up for the summer club: 14 chose drawing, 11 swimming, 6 both. Sami adds 14 + 11 = 25. In class:
# the four steps (understand, plan with a Venn diagram, solve, check), the shared part first, each circle minus it, the
# three parts added, a check; a second problem; why adding the two circles counts the shared part twice. At home: 19.
F("grade4-math-t2/u10-05-venn-problems.json", "نادي الصيف", [
    S("home", "mom", "سجّلتكم بنادي الصيف: أربعطعش ولد اختاروا الرسم، وأحدعش اختاروا السباحة، وستّة اختاروا التنين.", p="mom:hold", cam="wide", card=[("🎨", "14"), ("🏊", "11"), ("🎨🏊", "6")]),
    S("home", "boy", "يعني بالنادي خمسة وعشرين ولد! أربعطعش زائد أحدعش.", p="boy:cheer"),
    S("home", "girl", "لا، في ولاد انعدّوا مرّتين…", p="girl:think"),
    S("home", "mom", "ارسموها بدوائر فِن، والمعلّمة بتساعدكم.", p="mom:point"),
    # class
    B("teacher", "خطّة حلّ المسألة أربع خطوات: أفهم المعطيات والمطلوب، وأخطّط: هون برسم شكل فِن، وأحلّ، وبالآخر أتحقّق.",
      ["① أفهمُ", "② أخطّطُ: أرسمُ شكلَ فِن", "③ أحلُّ", "④ أتحقّق"], e="🧭", p="teacher:wave", cam="wide"),
    I("teacher", "أوّل إشي بنحطّ المشترك بالنصّ: ستّة. بعدين بنطرح من كل دائرة: الرسم بس: أربعطعش ناقص ستّة: تمانية. السباحة بس: أحدعش ناقص ستّة: خمسة. والمجموع: تمانية وستّة وخمسة: تسعطعش. ومنتحقّق: تمانية وستّة أربعطعش، وخمسة وستّة أحدعش.", "vennq",
      a="الرسم", b="السباحة", A=14, B=11, both=6, dur=32,
      stop=dict(type="number", prompt="يحبُّ 9 أطفالٍ الحليب، و 12 طفلاً العصير، و 4 أطفالٍ يحبّونَ الاثنين. كم طفلاً يحبُّ العصيرَ فقط؟", answer=8, expr="12 − 4 = ?", id="g4ma2-vennq-f1")),
    S("class", "boy", "يعني أنا عدّيت الستّة مرّتين!", p="boy:think"),
    I("teacher", "مسألة تانية: خمسطعش ولد بيلعبوا كرة قدم، وعشرة كرة سلّة، وسبعة بيلعبوا الاتنين. المشترك سبعة. كرة القدم بس: تمانية. كرة السلّة بس: تلاتة. والمجموع تمنطعش.", "vennq",
      a="كرة القدم", b="كرة السلّة", A=15, B=10, both=7, dur=26,
      stop=dict(type="number", prompt="يحبُّ 9 أطفالٍ الحليب، و 12 طفلاً العصير، و 4 أطفالٍ يحبّونَ الاثنين. كم طفلاً في المجموع؟", answer=17, id="g4ma2-vennq-f2")),
    B("teacher", "انتبهوا: ما بنجمع العددين على طول، لأنّ المشترك انعدّ بالدائرتين. بنجمع الأجزاء التلاتة.",
      ["14 + 11 = 25 ✗", "8 + 6 + 5 = 19 ✓"], e="⚠️",
      stop=dict(type="number", prompt="في رحلة، زارَ 16 طالباً المتحف، و 10 طلّابٍ الحديقة، و 6 طلّابٍ زاروا المكانين. كم طالباً في الرحلة؟", answer=20, id="g4ma2-vennq-f3")),
    # home
    S("home", "girl", "بالنادي تسعطعش ولد، مش خمسة وعشرين.", p="girl:point", cam="wide"),
    S("home", "mom", "صح! هيك بطلب تسعطعش قبّعة بالزبط.", p="mom:cheer"),
    S("home", "boy", "ومن اليوم، أوّل إشي بدوّر على المشترك!", p="boy:cheer mom:cheer girl:cheer", cam="wide"),
], practice=practice(drop=["g4ma2-venn-problems-solve-1", "g4ma2-venn-problems-solve-2", "g4ma2-venn-problems-solve-3"],
                     drop_titles=["أَفْهَمُ", "أُخَطِّطُ وَأَحُلُّ", "أَتَحَقَّقُ"], add=[
    say("أحلُّ بشكلِ فِن", "أبدأُ بالمشترك، ثمّ أطرحُه من كلِّ مجموعة، ثمّ أجمعُ الأجزاءَ الثلاثة.", "⭕"),
    q(type="number", prompt="في صفّ، 13 طالباً يحبّونَ الرياضيّات، و 9 يحبّونَ العلوم، و 5 يحبّونَ المادّتين. كم طالباً يحبُّ الرياضيّاتِ فقط؟", answer=8, expr="13 − 5 = ?", id="g4ma2-vennq-try-1"),
    q(type="number", prompt="وكم طالباً في الصفِّ كلِّه؟", answer=17, id="g4ma2-vennq-try-2"),
    q(type="truefalse", prompt="لأجدَ العددَ الكلّيّ، أجمعُ عدَدَي الدائرتينِ مباشرة", answer=False, id="g4ma2-vennq-tf-1"),
]))
