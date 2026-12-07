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
