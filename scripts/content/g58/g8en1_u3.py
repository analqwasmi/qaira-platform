"""Grade 8 English (Jordan High Note), semester 1 · Unit 3 «Eat in – eat out» (Student's Book pp 26–35).
1A Vocabulary and grammar: «The right diet for your job» (Lubna the gymnast, Nader the cycle courier), food and drink, countable and uncountable nouns with a/an, some, any, no, How much / How many.
2A Vocabulary: food products, containers, prices in dinars and piasters, the weak «of» /əv/.
3A Speaking: ordering food in a restaurant (Laila, Salwa and the waiter).
4A Grammar: food waste, quantifiers a lot of, too many, too much, a few, a little, not many, not much.
5A Listening and vocabulary: food jobs, a food photographer's interview (understanding the main idea), kitchen items.
6A Reading and vocabulary: «Ethical restaurants» (Majeda's Restaurant in Amman, The Big Pizza, All Eats), phrasal verbs, a restaurant app.
7A Writing: a restaurant review, capital letters."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from en import *
from sci import LEVELS, DEF

B = Book(8, "english", 1, lang="en")
B.unit(3, "Eat in – eat out")

# ------------------------------------------------------------------------------------------------ 1A
L = B.lesson(1, "u3-01-diet-countable", "Vocabulary and Grammar: the right diet for your job", "26–27",
             "Food and drink: beef, biscuits, bread, butter, cake, chocolate, coffee, crisps, eggs, ice cream, juice, lettuce, milk, pasta, potatoes, rice, sandwich, tomatoes, water; «The right diet for your job»: Lubna Aljabi, 26, a gymnast in the national team, cooks her own meals (some eggs and some milk for breakfast, no coffee, sushi rice with tuna and spinach for lunch, beef kefta with tomatoes and lettuce for dinner, she doesn't usually eat desserts but loves chocolate); Nader Alwakil, 20, a cycle courier for Citysprint (coffee, a sandwich and cake before his first job, energy biscuits and fruit with him, no crisps or coffee, just juice, no lunch because it slows him down, pasta or meat with potatoes and vegetables for dinner); "
             "countable (C) and uncountable (U) nouns; a(n) with singular countable nouns, some with plural countable and uncountable nouns, any in questions and negatives, no = not any (There are no eggs. There is no rice.); complete Jawad and Farid's dialogue (an apple, any chocolate, a banana, any biscuits, no biscuits, some ice cream); How much (uncountable) / How many (countable) questions about your diet; speaking: what do you usually have for breakfast, lunch and dinner?",
             ["Names nineteen foods and drinks and sorts them into countable and uncountable", "Uses a/an, some, any and no correctly", "Asks How much …? and How many …? about diet"])
L.big("لاعبةُ جمبازٍ في المنتخب، وساعي بريدٍ على درّاجة طوالَ اليوم… هل يأكلانِ الطعامَ نفسَه؟ عملُك يحدّدُ طبقَك!", None, emoji="🍽️")
L.trial("Try first:", [QC("Can I have ___ water, please?", ["some", "a", "many"], 0), QC("How ___ eggs do you eat?", ["many", "much", "lot"], 0)])
L.film("The right diet for your job", [
    H("الوحدةُ الثالثة: Eat in – eat out، الأكلُ في البيتِ وخارجَه. نتعلّمُ أسماءَ الطعام، ثمّ الفرقَ بين ما يُعَدُّ وما لا يُعَدّ.", "Eat in – eat out", kick="Unit 3", sub="The right diet for your job"),
    WORDS("أطعمةٌ ومشروباتٌ من الدرس.",
          [("🥩", "beef", "لحمُ البقر"), ("🍪", "biscuits", "البسكويت"), ("🍞", "bread", "الخبز"), ("🧈", "butter", "الزبدة"), ("🍰", "cake", "الكعك"), ("🍫", "chocolate", "الشوكولاتة"), ("☕", "coffee", "القهوة"), ("🥔", "crisps", "رقائقُ البطاطا"), ("🥚", "eggs", "البيض"), ("🍨", "ice cream", "البوظة")], title="Food 1"),
    WORDS("والبقيّة.",
          [("🧃", "juice", "العصير"), ("🥬", "lettuce", "الخسّ"), ("🥛", "milk", "الحليب"), ("🍝", "pasta", "المعكرونة"), ("🥔", "potatoes", "البطاطا"), ("🍚", "rice", "الأرزّ"), ("🥪", "sandwich", "الشطيرة"), ("🍅", "tomatoes", "البندورة"), ("💧", "water", "الماء")], title="Food 2"),
    EPAGE("لبنى الجابي، لاعبةُ جمبازٍ في المنتخبِ الوطنيّ، تحتاجُ أن تكونَ قويّةً جدّاً، لذلك تطبخُ وجباتِها بنفسِها.",
          ["For breakfast, Lubna usually eats some eggs and drinks some milk.", "She doesn't drink any coffee.", "Lunch is sushi rice with tuna and spinach.", "Today's dinner is beef kefta with some tomatoes and lettuce.", "She doesn't usually eat any desserts, but she loves chocolate."], title="Lubna · gymnast", hl=["some eggs", "some milk", "any coffee", "any desserts"]),
    EPAGE("نادر الوكيل، ساعٍ على درّاجةٍ ينقلُ الطرودَ في المدينة. لا يتوقّفُ للغداء لأنّ ذلك يبطّئه!",
          ["His day usually starts with some coffee, a sandwich and then some cake.", "Nader always carries energy biscuits and some fruit with him.", "Does he carry any crisps or coffee? No, he doesn't, just some juice.", "By dinner time he's really hungry, so he eats some pasta or some meat with potatoes."], title="Nader · cycle courier", hl=["a sandwich", "any crisps", "some juice"],
          stop=QC("Why doesn't Nader stop for lunch?", ["It slows him down.", "He hasn't got any money.", "He isn't hungry."], 0)),
    SP("المعدود نستطيعُ أن نقولَ فيه: واحد، اثنان، ثلاثة، مثل: an egg، three eggs. وغيرُ المعدودِ لا يُجمَع، مثل: milk، rice، water.",
       ("Countable · C", ["an egg → eggs", "a sandwich → sandwiches", "a potato → potatoes", "a biscuit → biscuits"]),
       ("Uncountable · U", ["milk", "rice", "water", "bread · butter · coffee"]), title="C or U?",
       stop=QC("Which is uncountable?", ["rice", "egg", "sandwich"], 0)),
    SENT("القواعد: a أو an مع المفردِ المعدود، وsome مع الجمعِ وغيرِ المعدودِ في الإثبات، وany في السؤالِ والنفي، وno تعني not any.",
         [("I often have an apple.", ["an"], "مفردٌ معدود", "🍎"), ("I eat some sandwiches. I eat some cereal.", ["some"], "جمعٌ أو غيرُ معدود", "🥣"), ("There isn't any rice. Do you drink any milk?", ["any"], "نفيٌ وسؤال", "❓"), ("There are no eggs. There is no rice.", ["no"], "= not any", "🚫")], title="a/an · some · any · no",
         stop=QC("There are ___ biscuits in the house!", ["no", "any", "a"], 0)),
    SENT("ونسألُ عن الكمّيّة: How many مع المعدود، وHow much مع غيرِ المعدود.",
         [("How many potatoes do you want?", ["How many"], "كم حبّة؟", "🥔"), ("How much coffee do you drink?", ["How much"], "كم مقداراً؟", "☕"), ("How much water do you drink every day?", ["How much"], None, "💧"), ("How many snacks do you have in the evening?", ["How many"], None, "🍪")], title="How much? / How many?"),
])
L.life("شو في نوكل؟", [
    S("home", "boy", "I'm hungry. What is there to eat?", card=("😋", "hungry")),
    S("home", "girl", "There's an apple… و there's a banana.", card=("🍎", "an apple")),
    S("home", "boy", "Have you got any chocolate? any biscuits?", p="boy:think", card=("🍫", "any …?")),
    S("home", "girl", "No! There are no biscuits in the house. You're so healthy now 😄", card=("🚫", "no biscuits")),
    S("home", "boy", "طيب يلّا نشتري some ice cream!", stop=QC("Let's buy ___ ice cream.", ["some", "a", "many"], 0)),
    CAREER("girl", "مين بيحسب أكل الرياضيين بشغله؟ أخصائي التغذية: How much water do you drink every day?", "water-bottles", "أخصّائيُّ التغذية", set="home"),
])
L.level(1, [
    QBINS("Countable (C) or uncountable (U)?", [("C", "🔢"), ("U", "💧")],
          [("eggs", 0), ("biscuits", 0), ("potatoes", 0), ("sandwich", 0), ("tomatoes", 0), ("crisps", 0), ("milk", 1), ("rice", 1), ("water", 1), ("bread", 1), ("coffee", 1), ("butter", 1)]),
    QM("Match the phrase from the texts and the rule.", [("some eggs", "some + plural countable"), ("some milk", "some + uncountable"), ("any coffee", "any in negatives"), ("a sandwich", "a(n) + singular countable"), ("any crisps?", "any in questions")]),
    QTF("Lubna drinks coffee every morning.", False),
    QTF("Nader carries energy biscuits and some fruit.", True),
])
L.level(2, [
    "Complete the dialogue with a, an, some, any or no.",
    QF("Complete:", "Farid: There's ___ apple.", ["an", "a", "some"], 0),
    QF("Complete:", "Jawad: Oh! Have you got ___ chocolate?", ["any", "a", "no"], 0),
    QF("Complete:", "Farid: No, I haven't, but there's ___ banana if you want it.", ["a", "an", "any"], 0),
    QF("Complete:", "Jawad: You know I hate fruit! Have you got ___ biscuits?", ["any", "a", "an"], 0),
    QF("Complete:", "Farid: No, I'm sorry, there are ___ biscuits in the house!", ["no", "any", "a"], 0),
    QF("Complete:", "Jawad: Come on, let's go and buy ___ ice cream!", ["some", "any", "an"], 0),
    "Complete with How much or How many.",
    QBINS("How much or How many?", [("How much …?", ""), ("How many …?", "")], [("meat", 0), ("water", 0), ("fruit", 0), ("sandwiches", 1), ("biscuits", 1), ("snacks", 1)]),
])
L.level(3, [
    QWRITE("What do you usually have for breakfast, lunch and dinner? Use a/an, some, any and no.", ["breakfast", "lunch", "dinner", "something you never have"], min=30,
           checks=[("some", r"\bsome\b"), ("any or no", r"\b(any|no)\b")],
           model="For breakfast, I usually have some bread with labneh and an egg. I drink some tea, but I don't drink any coffee. For lunch, we have some rice and chicken. For dinner, I eat a sandwich and some fruit."),
    QWRITE("Answer: How much water do you drink every day? How many sandwiches do you have a week?", ["two answers"], min=12, model="I drink about six glasses of water every day. I have five sandwiches a week, one every school day."),
])
L.quiz([QC("milk is …", ["uncountable", "countable"], 0), QC("There isn't ___ juice.", ["any", "some", "a"], 0), QC("How ___ bread do you want?", ["much", "many", "lot"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 2A
L = B.lesson(2, "u3-02-containers-prices", "Vocabulary: food products, containers, prices", "28",
             "Containers: a box of chocolates, a bag of sweets, a can of tomato sauce, a carton of juice, a bottle of water, a tin of tuna, a jar of mayonnaise, a packet of biscuits (also a jar of coffee, a packet of crisps, a tin of sardines in tomato sauce, a bottle of lemonade, a bag of salad); pronunciation: «of» is weak /əv/ (a bottle of water); make a shopping list and ask your partner (Have you got a packet of crisps? Yes, I have. Have you got a jar of coffee? No, I haven't.); "
             "prices in Jordan: 2.50 JOD two dinars fifty, 3.00 JOD three dinars, 4.60 JOD four dinars sixty, 1.99 JOD one dinar ninety-nine, 70p seventy piasters; special offers (one jar of coffee 3.46 JOD, buy one, get one free!); role play in a shop.",
             ["Names eight food containers and uses them with of", "Says «of» weakly as /əv/", "Reads and says prices in dinars and piasters"])
L.big("في الدكّان: علبة؟ كيس؟ قنّينة؟ مرطبان؟ كلُّ طعامٍ له «بيتُه»، وكلُّ بيتٍ له كلمةٌ بالإنجليزيّة.", None, emoji="🛒")
L.trial("Try first:", [QC("a ___ of water", ["bottle", "bag", "box"], 0)])
L.film("At the shop", [
    H("نتعلّمُ أسماءَ العبواتِ مع of، ثمّ نقرأُ الأسعارَ بالدينارِ والقرش.", "Containers & prices", kick="Lesson 2A", sub="Food products"),
    WORDS("ثماني عبوات: صندوق، وكيس، وعلبةٌ معدنيّة، وكرتونة، وقنّينة، وعلبةُ صفيح، ومرطبان، وباكيت.",
          [("🍫", "a box of chocolates", "علبةُ شوكولاتة"), ("🍬", "a bag of sweets", "كيسُ حلوى"), ("🥫", "a can of tomato sauce", "علبةُ صلصة"), ("🧃", "a carton of juice", "كرتونةُ عصير"), ("💧", "a bottle of water", "قنّينةُ ماء"), ("🐟", "a tin of tuna", "علبةُ تونا"), ("🫙", "a jar of mayonnaise", "مرطبانُ مايونيز"), ("🍪", "a packet of biscuits", "باكيتُ بسكويت")], title="Containers",
          stop=QC("a ___ of tuna", ["tin", "carton", "bag"], 0)),
    SENT("انتبهْ للنطق: كلمةُ of تُقالُ خفيفةً قصيرة، كأنّها «أَف»: a bottle of water.",
         [("a bottle of water", ["of"], "/əv/", "💧"), ("a packet of crisps", ["of"], "/əv/", "🥔"), ("a jar of coffee", ["of"], "/əv/", "☕")], title="Pronunciation: of /əv/"),
    CHAT("لعبةُ قائمةِ التسوّق: كلُّ واحدٍ يكتبُ قائمة، ويسألُ صديقَه.",
         [("👦", "Have you got a packet of crisps?"), ("👧", "Yes, I have. Have you got a jar of coffee?", True), ("👦", "No, I haven't.")], title="Shopping lists"),
    VFORM("الأسعارُ في الأردن: نقولُ الدينارَ أوّلاً ثمّ القروش. ومع الدينارِ الواحدِ نقولُ dinar، ومع الأكثرِ dinars. وما دونَ الدينارِ نقولُه بالقرش، piasters.",
          [("2.50 JOD", "two dinars fifty", "💵"), ("3.00 JOD", "three dinars", "💵"), ("4.60 JOD", "four dinars sixty", "💵"), ("1.99 JOD", "one dinar ninety-nine", "💵"), ("70p", "seventy piasters", "🪙")], title="Prices",
          stop=QC("How do you say 1.99 JOD?", ["one dinar ninety-nine", "one dinars ninety-nine", "nineteen-nine dinars"], 0)),
    SL("عروضٌ خاصّة: نقرأُ الإعلانَ بصوتٍ عالٍ.",
       ["OUR SPECIAL OFFERS", "one jar of coffee · 3.46 JOD", "three tins of sardines in tomato sauce", "six packets of crisps", "Buy one, get one free! two bottles of lemonade", "two bags of salad"], title="Special offers"),
])
L.life("عالدكّانة", [
    S("market", "seller", "أهلين! How can I help?", card=("🏪", "How can I help?")),
    S("market", "boy", "Can I have a carton of milk and a packet of biscuits, please?", card=("🥛", "a carton of milk")),
    S("market", "seller", "Here you are. That's two dinars fifty.", card=("💵", "2.50 JOD")),
    S("market", "boy", "And a bottle of water? How much is it?", card=("💧", "How much is it?")),
    S("market", "seller", "Seventy piasters.", stop=QC("70p = ?", ["seventy piasters", "seven dinars", "seventy dinars"], 0)),
    CAREER("seller", "مين بيصمم شكل العبوات بشغله؟ مصمّم التغليف: a new box of chocolates.", "city-mall", "مصمّمُ العبوات", set="market"),
])
L.level(1, [
    QM("Match the container and the food.", [("a box of", "chocolates"), ("a bag of", "sweets"), ("a carton of", "juice"), ("a tin of", "tuna"), ("a jar of", "mayonnaise"), ("a packet of", "biscuits")]),
    QM("Match the price and how you say it.", [("2.50 JOD", "two dinars fifty"), ("3.00 JOD", "three dinars"), ("4.60 JOD", "four dinars sixty"), ("1.99 JOD", "one dinar ninety-nine"), ("70p", "seventy piasters")]),
])
L.level(2, [
    QF("Choose:", "Have you got a ___ of crisps?", ["packet", "carton", "jar"], 0),
    QF("Choose:", "I'd like a ___ of coffee.", ["jar", "bag", "carton"], 0),
    QF("Choose:", "two ___ of lemonade", ["bottles", "boxes", "tins"], 0),
    QN("Buy one, get one free! One bottle costs 0.75 JOD. How much do you pay for two bottles?", 0.75),
    QSAY("Say it with a weak «of» /əv/:", [("💧", "a bottle of water"), ("🍪", "a packet of biscuits"), ("💵", "four dinars sixty")]),
])
L.level(3, [
    QWRITE("Make a shopping list with the eight containers. Then write two questions to ask your partner.", ["eight items", "Have you got a … of …?"], min=25,
           checks=[("of", r"\bof\b"), ("a question", r"\?")],
           model="My list: a box of chocolates, a bag of rice, a can of beans, a carton of milk, a bottle of oil, a tin of tuna, a jar of honey, a packet of pasta. Have you got a jar of honey? Have you got a packet of pasta?"),
])
L.quiz([QC("a ___ of juice", ["carton", "tin", "box"], 0), QC("3.00 JOD = ?", ["three dinars", "three dinar", "thirty piasters"], 0), QC("«of» in «a jar of jam» sounds like:", ["/əv/", "/ɒf/", "/of/"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 3A
L = B.lesson(3, "u3-03-ordering-food", "Speaking: ordering food", "29",
             "Do you go to restaurants? How often? What do you have?; listening, Part 1: Laila is at the restaurant and her friend Salwa is on her way; Laila orders a tuna salad for herself and a cheese sandwich for Salwa, but there isn't any cheese, so she orders chicken; a piece of carrot cake and a glass of apple juice; the order is 11.50 JOD; true or false (Salwa is at the restaurant F, Laila orders two tuna salads F, there aren't any cheese sandwiches T, the order is 12.50 JOD F); complete the conversation (help, ready, have, else, Would, Anything, How, That's); "
             "Speaking box, taking orders: How can I help you? Are you ready to order? What would you like to eat/drink? Would you like any cake or desserts? Anything else? Anything to drink? Is that all? That's 11.50 JOD, please. You're welcome; ordering: Can I have (a tuna salad), please? I'd like a/some …, please. Yes, I want …, please. How much is that? Here you are. Thank you; Part 2: what's the problem with Salwa's food? (listen with your teacher); practise the dialogue and role play.",
             ["Follows a restaurant conversation and checks details", "Takes orders politely as a waiter", "Orders food and drink and asks the price"])
L.big("طاولةٌ في مطعم، والنادلُ ينتظر، وصديقتُك على الهاتف تغيّرُ طلبَها… كيف تطلبُ بلباقةٍ بالإنجليزيّة؟", None, emoji="🍴")
L.trial("Try first:", [QC("Polite order:", ["Can I have a tuna salad, please?", "Give me a tuna salad.", "Tuna salad now."], 0)])
L.film("At the restaurant", [
    H("درسُ محادثة: نطلبُ الطعامَ في مطعم. ليلى وصلت، وصديقتُها سلوى في الطريق.", "Ordering food", kick="Lesson 3A", sub="Speaking"),
    CHAT("النادلُ يبدأ، وهاتفُ ليلى يرنّ: سلوى تتّصلُ لتقولَ إنّها في الطريق، وتطلبُ شطيرةَ جبنة.",
         [("🧑‍🍳", "Hi. How can I help you?", True), ("👧", "Hi. I'd like … Sorry … Hi, Salwa."), ("📱", "Sorry, Laila. I'm on my way.", True), ("👧", "I'm in the restaurant! What would you like?"), ("📱", "A cheese sandwich, please.", True), ("🧑‍🍳", "Are you ready to order?", True)], title="Part 1"),
    CHAT("ليلى تطلبُ سلطةَ تونا لنفسِها، وشطيرةً لسلوى. لكن: لا جبنةَ عندَهم!",
         [("👧", "Can I have a tuna salad, please?"), ("🧑‍🍳", "OK. Anything else?", True), ("👧", "Yes, please. A cheese sandwich."), ("🧑‍🍳", "We haven't got any cheese. Is chicken OK?", True), ("👧", "Um … No, OK. Chicken is fine.")], title="No cheese!",
         stop=QC("What does Laila order for Salwa in the end?", ["a chicken sandwich", "a cheese sandwich", "a tuna salad"], 0)),
    CHAT("ثمّ الحلوى والمشروبُ والحساب.",
         [("🧑‍🍳", "Would you like any desserts?", True), ("👧", "Yes, I'd like a piece of carrot cake, please."), ("🧑‍🍳", "OK. Anything to drink?", True), ("👧", "Yes, a glass of apple juice, please."), ("👧", "How much is that?"), ("🧑‍🍳", "That's 11.50 JOD, please.", True)], title="Desserts and drinks",
         stop=QC("How much is Laila's order?", ["11.50 JOD", "12.50 JOD", "1.50 JOD"], 0)),
    SP("صندوقُ المحادثة: ما يقولُه النادل، وما يقولُه الزبون.",
       ("Taking orders · waiter", ["How can I help you?", "Are you ready to order?", "What would you like to eat/drink?", "Would you like any cake or desserts?", "Anything else? Anything to drink? Is that all?", "That's 11.50 JOD, please. You're welcome."]),
       ("Ordering · customer", ["Can I have (a tuna salad), please?", "I'd like a/some …, please.", "Yes, I want …, please.", "How much is that?", "Here you are. Thank you."]), title="Ordering food"),
    SL("في الجزءِ الثاني تصلُ سلوى، وتظهرُ مشكلةٌ في طعامِها! استمعْ إلى التسجيلِ مع معلّمِك، وفكّرْ: ماذا تقولُ للنادلِ بأدب؟",
       ["Part 2: What's the problem with Salwa's food?", "Excuse me, I'm sorry, but …", "Can I have … instead, please?"], title="Part 2"),
])
L.life("بالمطعم", [
    S("street", "dad", "يلّا كل واحد يطلب بالإنجليزي!", card=("🍽️", "order in English")),
    S("street", "girl", "Can I have a falafel sandwich, please?", card=("🥙", "Can I have …?")),
    S("street", "boy", "I'd like some hummus and a glass of lemon and mint, please.", p="boy:happy", card=("🍋", "I'd like …")),
    S("street", "dad", "Is that all? … How much is that?", card=("💵", "How much is that?")),
    S("street", "girl", "That's six dinars, please. 😄", stop=QC("A waiter asks: …", ["Are you ready to order?", "How much is that?", "Can I have a salad?"], 0)),
    CAREER("dad", "مين بيستقبل الزبائن ويرتب الطلبات بشغله؟ النادل: Are you ready to order?", "city-mall", "النادل", set="street"),
])
L.level(1, [
    "Listen to Part 1 (read the dialogue). True or false?",
    QTF("Salwa is at the restaurant.", False),
    QTF("Laila orders two tuna salads.", False),
    QTF("There aren't any cheese sandwiches.", True),
    QTF("Laila's order is 12.50 JOD.", False),
    QBINS("Waiter or customer?", [("Waiter", "🧑‍🍳"), ("Customer", "🙂")], [("Are you ready to order?", 0), ("Anything else?", 0), ("Is that all?", 0), ("Can I have a salad, please?", 1), ("How much is that?", 1), ("Here you are.", 1)]),
])
L.level(2, [
    "Complete the conversation with one or two words.",
    QF("Complete:", "Waiter: Hi. How can I ___ you?", ["help", "order", "have"], 0),
    QF("Complete:", "Waiter: Are you ___ to order?", ["ready", "fine", "like"], 0),
    QF("Complete:", "Laila: Can I ___ a tuna salad, please?", ["have", "want", "like"], 0),
    QF("Complete:", "Waiter: OK. Anything ___?", ["else", "more", "all"], 0),
    QF("Complete:", "Waiter: ___ you like any desserts?", ["Would", "Do", "Are"], 0),
    QF("Complete:", "Waiter: OK. ___ to drink?", ["Anything", "Something", "What"], 0),
    QF("Complete:", "Laila: ___ much is that?", ["How", "What", "Is"], 0),
    QF("Complete:", "Waiter: ___ 11.50 JOD, please.", ["That's", "It are", "Is"], 0),
])
L.level(3, [
    QWRITE("Role play: write a dialogue between a waiter and a customer in a restaurant. Use phrases from the Speaking box.", ["greeting", "ordering food and a drink", "Anything else?", "the price"], min=40,
           checks=[("Can I have / I'd like", r"(Can I have|I'd like|I’d like)"), ("How much", r"[Hh]ow much"), ("Anything", r"Anything")],
           model="Waiter: Hello. Are you ready to order?\nCustomer: Yes. Can I have a chicken shawarma, please?\nWaiter: Anything else?\nCustomer: I'd like some chips too.\nWaiter: Anything to drink?\nCustomer: A bottle of water, please. How much is that?\nWaiter: That's 4.25 JOD, please.\nCustomer: Here you are. Thank you."),
])
L.quiz([QC("«Is that all?» means:", ["Do you want anything more?", "Is it expensive?", "Are you hungry?"], 0), QC("I'd like ___ carrot cake.", ["a piece of", "a bottle of", "a tin of"], 0), QC("a ___ of apple juice", ["glass", "piece", "packet"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 4A
L = B.lesson(4, "u3-04-quantifiers-waste", "Grammar: quantifiers and food waste", "30",
             "What types of food do people waste most (bananas, bread, cheese, eggs, meat, milk, potatoes, tomatoes)? (an expert answers in the recording); countable or uncountable: too much food (U), not many people (C), a little bread (U), a lot of chips (C), too many things (C), much milk (U); quantifiers: a lot of (C and U), too many (C), too much (U), a few (C), a little (U), not many (C), not much (U), Are there many …? Do people eat much …?; the «Stop food waste» poster: Shop smart (don't buy too much food, make a list, buy a little milk and bread and a few fresh vegetables), Store smart (don't keep too many tins, check use-by dates), Eat smart (don't put a lot of things on your plate at one time); "
             "write about your kitchen (There's a lot of … There isn't much … There are too many … There are only a few … There's a little … There aren't many …); reflect: do you waste food? what do you do with leftovers? do you give food to people who need it?",
             ["Uses a lot of, too many, too much, a few, a little, not many and not much with countable and uncountable nouns", "Completes a poster about stopping food waste", "Talks about food waste and leftovers"])
L.big("ثلثُ الطعامِ في العالمِ يُرمى في القمامة! كم رغيفاً يُرمى في بيتِكم كلَّ أسبوع؟", None, emoji="🗑️")
L.trial("Try first:", [QC("You put too ___ sugar in your tea!", ["much", "many", "few"], 0)])
L.film("Stop food waste", [
    H("الكمّيّات: a lot of، وtoo many، وtoo much، وa few، وa little، وnot many، وnot much. والسؤالُ دائماً: هل الاسمُ معدودٌ أم غيرُ معدود؟", "Quantifiers", kick="Lesson 4A", sub="Stop food waste"),
    WORDS("أطعمةٌ يرميها الناسُ كثيراً. خبيرٌ في التسجيلِ يخبرُنا أيُّها يُهدَرُ أكثر.",
          [("🍌", "bananas", "الموز"), ("🍞", "bread", "الخبز"), ("🧀", "cheese", "الجبنة"), ("🥚", "eggs", "البيض"), ("🥩", "meat", "اللحم"), ("🥛", "milk", "الحليب"), ("🥔", "potatoes", "البطاطا"), ("🍅", "tomatoes", "البندورة")], title="What do people waste?"),
    SP("الجدول: يسارُه للمعدود، ويمينُه لغيرِ المعدود. وa lot of تصلحُ للاثنين.",
       ("Countable", ["+ They have a lot of cakes!", "+ There are too many olives in this salad.", "+ There are a few chips in the bag.", "− There aren't many biscuits!", "? Are there many chocolates in the box?"]),
       ("Uncountable", ["+ There's a lot of cheese on this pizza.", "+ You put too much sugar in your tea!", "+ There's a little water in the bottle.", "− There isn't much coffee in the jar.", "? Do people eat much rice in South America?"]), title="Quantifiers",
       stop=QC("There are ___ olives in this salad. I can't eat them all!", ["too many", "too much", "a little"], 0)),
    LEVELS("نرتّبُها من القليلِ إلى الكثير: a few أو a little قليل، not many أو not much ليس كثيراً، a lot of كثير، وtoo many أو too much أكثرُ من اللازم.",
           [("a few / a little", "🔹"), ("not many / not much", "🔷"), ("a lot of", "🟦"), ("too many / too much (more than you need!)", "🟥")]),
    EPAGE("ملصقُ «أوقفوا هدرَ الطعام»: ثلاثُ نصائحَ ذكيّة.",
          ["SHOP SMART! Don't buy too much food when you shop. Make a list.", "Shop more often and only buy a little milk and bread, and a few fresh vegetables.", "STORE SMART! Don't keep too many tins in the cupboard and check use-by dates.", "EAT SMART! Don't put a lot of things on your plate at one time. You can always have some more."], title="Stop food waste", hl=["too much", "a little", "a few", "too many", "a lot of"],
          stop=QC("Only buy a ___ fresh vegetables.", ["few", "little", "much"], 0)),
])
L.life("بقايا الأكل", [
    S("home", "mom", "There's a lot of rice left from lunch.", card=("🍚", "a lot of rice")),
    S("home", "girl", "We cook too much food every day!", card=("⚠️", "too much")),
    S("home", "mom", "صح. بكرة بنطبخ a little less. والباقي؟", card=("🤔", "leftovers")),
    S("home", "girl", "We can give some to our neighbour, و الخبز الناشف للعصافير.", p="girl:happy", card=("🤝", "give food")),
    S("home", "mom", "فكرة حلوة. Don't waste food!", stop=QC("We cook ___ food. (more than we need)", ["too much", "too many", "a few"], 0)),
    CAREER("mom", "مين بيوزع الأكل الزايد على المحتاجين بشغله؟ متطوّعو بنك الطعام: We give out a lot of meals every week.", "olive-harvest", "متطوّعو بنكِ الطعام", set="home"),
])
L.level(1, [
    "Countable (C) or uncountable (U)?",
    QBINS("Look at the noun.", [("C", "🔢"), ("U", "💧")], [("We all waste too much food.", 1), ("Not many people try to change this.", 0), ("We don't just waste a little bread.", 1), ("That's a lot of chips!", 0), ("Stop buying too many things.", 0), ("We haven't got much milk.", 1)]),
    QBINS("Countable, uncountable or both?", [("countable only", ""), ("uncountable only", ""), ("both", "")], [("too many", 0), ("a few", 0), ("not many", 0), ("too much", 1), ("a little", 1), ("not much", 1), ("a lot of", 2)]),
])
L.level(2, [
    "Choose the correct words to complete the poster.",
    QF("Choose:", "Don't buy too ___ food when you shop.", ["much", "many"], 0),
    QF("Choose:", "Only buy a ___ milk and bread.", ["little", "few"], 0),
    QF("Choose:", "and a ___ fresh vegetables.", ["few", "little"], 0),
    QF("Choose:", "Don't keep too ___ tins in the cupboard.", ["many", "much"], 0),
    QF("Choose:", "Don't put ___ things on your plate at one time.", ["a lot of", "much"], 0),
    QERR("One sentence has a mistake. Find it.", ["There's a little water in the bottle.", "There aren't much biscuits.", "Are there many chocolates in the box?"], 1,
         ["There aren't many biscuits.", "There isn't many biscuits.", "There aren't a little biscuits."], 0, why="biscuits are countable, so we say not many."),
])
L.level(3, [
    QWRITE("Think of your kitchen at home. Write six sentences: There's a lot of … / There isn't much … / There are too many … / There are only a few … / There's a little … / There aren't many …", ["six quantifiers"], min=35,
           checks=[("a lot of", r"a lot of"), ("much", r"\bmuch\b"), ("many", r"\bmany\b"), ("a few / a little", r"a (few|little)")],
           model="There's a lot of rice in the cupboard. There isn't much milk in the fridge. There are too many tins of tuna. There are only a few eggs. There's a little cheese. There aren't many tomatoes."),
    QWRITE("Reflect: Do you waste a lot of food? What do you do with leftovers?", ["what you waste", "leftovers", "helping people"], min=20,
           model="We don't waste much food at home. We eat the leftovers the next day, and my mum gives some food to our neighbours."),
])
L.quiz([QC("There's ___ water in the bottle. (a small amount)", ["a little", "a few", "many"], 0), QC("There aren't ___ eggs.", ["many", "much", "a little"], 0), QC("too much + …", ["uncountable nouns", "countable nouns"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 5A
L = B.lesson(5, "u3-05-food-jobs-kitchen", "Listening and Vocabulary: food jobs", "31",
             "Jobs: a dietitian gives advice about healthy food and eating; a baker makes and sells bread; a waiter serves food and juice to customers; a restaurant reviewer writes about restaurant food; a butcher sells meat in a shop; a food photographer takes photos of food; a chef cooks food in a restaurant; Active Listening, understanding the main idea: consider what you know about the topic and listen for key words, listen to the whole recording without stopping, don't try to understand every word; an interview with Hala, a food photographer (what's her job, which question does she answer: is food important to you? or can you describe your typical day?; details with the teacher's recording); "
             "kitchen items: bowl, cup, fork, glass, knife, plate, spoon; complete and ask: How many cups of tea or coffee do you drink every day? Do you have a bowl of cereal for breakfast? Do you keep a glass of water next to your bed at night? You need a knife and a fork to eat steak. How do you eat a pizza?",
             ["Names seven jobs connected with food", "Listens for the main idea using key words", "Names seven kitchen items and uses them in questions"])
L.big("صورةُ برغرٍ في إعلانٍ تجعلُك جائعاً فوراً… هل تعلمُ أنّ هناك من عملُه أن يصوّرَ الطعامَ ليبدو شهيّاً؟", None, emoji="📸")
L.trial("Try first:", [QC("A person who makes and sells bread is a …", ["baker", "butcher", "chef"], 0)])
L.film("Food jobs", [
    H("درسُ استماع: وظائفُ لها علاقةٌ بالطعام، ومقابلةٌ مع مصوّرةِ طعام. المهارة: الفكرةُ الرئيسيّةُ لما نسمع.", "Food jobs", kick="Lesson 5A", sub="Listening for the main idea"),
    WORDS("سبعُ وظائف: أخصّائيُّ التغذية، والخبّاز، والنادل، وناقدُ المطاعم، واللحّام، ومصوّرُ الطعام، والطاهي.",
          [("🥗", "dietitian", "يعطي نصائحَ عن الأكلِ الصحّيّ"), ("🥖", "baker", "يخبزُ ويبيعُ الخبز"), ("🧑‍🍳", "waiter", "يقدّمُ الطعامَ للزبائن"), ("✍️", "restaurant reviewer", "يكتبُ عن طعامِ المطاعم"), ("🥩", "butcher", "يبيعُ اللحمَ في محلّ"), ("📸", "food photographer", "يصوّرُ الطعام"), ("👨‍🍳", "chef", "يطبخُ في مطعم")], title="Food jobs",
          stop=QC("A ___ sells meat in a shop.", ["butcher", "baker", "waiter"], 0)),
    SL("مهارةُ الاستماع: الفكرةُ الرئيسيّة.",
       ["• Think about what you know about the topic.", "• Listen for key words and phrases.", "• Listen to the whole recording without stopping.", "• Don't try to understand every word."], title="Active Listening"),
    TALE("نسمعُ جزءاً من مقابلةٍ مع هالة. الكلماتُ المفتاحيّة: camera، light، make the food look fresh… فما وظيفتُها؟ والتسجيلُ الكاملُ مع معلّمِك.",
         "kitchen", [("📸", 820, 420, "glow", 1.4), ("🍔", 820, 600, "pop", 1.3), ("💡", 1100, 300, "glow", 1.0), ("👩", 520, 540, "sway", 1.1)], cap="Hala · an interview",
         stop=QC("What's Hala's job?", ["a food photographer", "a butcher", "a dietitian"], 0)),
    WORDS("أدواتُ المائدة.",
          [("🥣", "bowl", "زبديّة"), ("☕", "cup", "فنجان"), ("🍴", "fork", "شوكة"), ("🥛", "glass", "كأس"), ("🔪", "knife", "سكّين"), ("🍽️", "plate", "صحن"), ("🥄", "spoon", "ملعقة")], title="Kitchen items",
          stop=QC("You need a knife and a ___ to eat steak.", ["fork", "cup", "bowl"], 0)),
    SENT("ونسألُ بها أسئلةً عن عاداتِنا.",
         [("How many cups of tea do you drink every day?", ["cups"], None, "☕"), ("Do you have a bowl of cereal for breakfast?", ["bowl"], None, "🥣"), ("Do you keep a glass of water next to your bed?", ["glass"], None, "🥛"), ("You need a knife and a fork to eat steak.", ["knife", "fork"], None, "🔪")], title="Ask and answer"),
])
L.life("شو بدك تصير؟", [
    S("class", "teacher", "مين بيحب الأكل؟ في وظائف كثير إلها علاقة فيه!", card=("🍽️", "food jobs")),
    S("class", "boy", "I want to be a chef. I love cooking mansaf!", p="boy:happy", card=("👨‍🍳", "a chef")),
    S("class", "girl", "وأنا a dietitian. I give advice about healthy food.", card=("🥗", "a dietitian")),
    S("class", "boy", "وفي ناس بيكتبوا عن المطاعم: restaurant reviewers.", card=("✍️", "a reviewer")),
    S("class", "teacher", "ممتاز. كل وظيفة بدها مهارة مختلفة.", stop=QC("A ___ gives advice about healthy eating.", ["dietitian", "baker", "waiter"], 0)),
    CAREER("teacher", "مصوّر الطعام بيشتغل مع الطهاة والمطاعم: He takes photos of food.", "maamoul", "مصوّرُ الطعام"),
])
L.level(1, [
    QM("Match the job and the definition.", [("dietitian", "gives advice about healthy food and eating"), ("baker", "makes and sells bread"), ("waiter", "serves food and juice to customers"), ("restaurant reviewer", "writes about restaurant food"), ("butcher", "sells meat in a shop"), ("food photographer", "takes photos of food"), ("chef", "cooks food in a restaurant")]),
    QBINS("Active Listening: do or don't?", [("Do ✅", ""), ("Don't ✗", "")], [("listen for key words", 0), ("think about the topic first", 0), ("listen to the whole recording", 0), ("try to understand every word", 1), ("stop after every sentence", 1)]),
])
L.level(2, [
    QM("Match the items and the pictures.", [("🥣", "bowl"), ("☕", "cup"), ("🍴", "fork"), ("🥛", "glass"), ("🔪", "knife"), ("🍽️", "plate"), ("🥄", "spoon")]),
    QF("Complete:", "Do you have a ___ of cereal for breakfast in the morning?", ["bowl", "knife", "fork"], 0),
    QF("Complete:", "Do you keep a ___ of water next to your bed at night?", ["glass", "plate", "spoon"], 0),
    QF("Complete:", "You need a ___ and a fork to eat steak.", ["knife", "cup", "bowl"], 0),
    QF("Complete:", "How many ___ of tea do you drink every day?", ["cups", "plates", "forks"], 0),
])
L.level(3, [
    QWRITE("Which food job would you like? Why? Write three or four sentences.", ["the job", "what the person does", "why you like it"], min=25,
           model="I'd like to be a food photographer because I love taking photos and I love food. A food photographer takes photos for menus and books. It's a creative job."),
    QWRITE("Answer: How do you eat a pizza? What do you use to eat soup?", ["two answers"], min=12, model="I eat pizza with my hands. I use a spoon and a bowl to eat soup."),
])
L.quiz([QC("A ___ cooks food in a restaurant.", ["chef", "butcher", "dietitian"], 0), QC("You drink juice from a ___.", ["glass", "plate", "fork"], 0), QC("To get the main idea, you …", ["listen for key words", "translate every word", "stop the recording often"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 6A
L = B.lesson(6, "u3-06-ethical-restaurants", "Reading and Vocabulary: ethical restaurants", "32–33",
             "Do you ever go out for a meal? What is an ethical restaurant (it helps homeless people, uses natural or local ingredients, is cheap, gives money to charity, serves local food)?; «Ethical restaurants»: these days people often cook and eat in (it saves money and they choose their ingredients), but some places to eat out aren't expensive and help people at the same time; Majeda's Restaurant in Amman: healthy hot meals for people who cannot afford to eat well; customers help to buy a meal for someone in need, small meal invitations go on a board by the entrance, volunteers help out by giving around 100 free meals a week; "
             "The Big Pizza in Washington, a «pay it forward» restaurant: pay $1 for an extra piece of pizza for a homeless person; staff give out post-it notes and customers write messages (Have a great day! Don't give up! Enjoy your pizza!); thirty to forty homeless people eat there every day, 8,500 pieces in nine months; All Eats in London, «all you can eat»: £4.50 for thirty local dishes; office workers, students, tourists and homeless people sit down together; facts about local food helping farms and the environment; find out which farms the food comes from; phrasal verbs: eat in, eat out, find out, give out, give up, help out, sit down; an app called Get It to stop food waste in restaurants (listen with your teacher); reflect: is there a similar app in your country?",
             ["Reads an article for specific information (numbers, prices, people)", "Understands and uses seven phrasal verbs (eat in/out, find out, give out, give up, help out, sit down)", "Discusses what makes a restaurant ethical"])
L.big("تدفعُ ديناراً إضافيّاً مع وجبتِك، فيأكلُ بها شخصٌ محتاجٌ غداً. مطاعمُ تُطعمُ وتساعدُ في الوقتِ نفسِه.", None, emoji="🤲")
L.trial("Try first:", [QC("«eat out» means:", ["eat at a restaurant", "eat at home", "eat outside in the garden only"], 0)])
L.film("Ethical restaurants", [
    H("درسُ قراءة: مطاعمُ أخلاقيّة، ethical restaurants. مطاعمُ تساعدُ المحتاجين، أو تستعملُ مكوّناتٍ محلّيّة، أو تخدمُ البيئة.", "Ethical restaurants", kick="Lesson 6A", sub="Reading for specific information"),
    EPAGE("المقدّمة: هذه الأيّامَ يطبخُ الناسُ ويأكلونَ في البيت، فيوفّرونَ المالَ ويختارونَ مكوّناتِهم. لكنْ هناك أماكنُ ممتعةٌ للأكلِ خارجاً، ليست غالية، وتساعدُ الناسَ أيضاً.",
          ["These days people often cook and eat in. This saves some money,", "and people can also choose what ingredients they use for their meals.", "But here are some interesting places around the world to eat out and taste great food."], title="Introduction", hl=["eat in", "eat out"]),
    EPAGE("مطعمُ ماجدة في عمّان: وجباتٌ ساخنةٌ صحّيّةٌ لمن لا يستطيعُ أن يأكلَ جيّداً. الزبونُ يأكلُ ويساعدُ في شراءِ وجبةٍ لمحتاج، وتُعلَّقُ دعواتُ الوجباتِ على لوحٍ عندَ المدخل، ويوزّعُ المتطوّعونَ نحوَ مئةِ وجبةٍ مجّانيّةٍ في الأسبوع.",
          ["At Majeda's Restaurant in Amman, healthy hot meals are given to people who cannot afford to eat well.", "Customers have a delicious meal using local ingredients and help to buy a meal for someone in need.", "Volunteers then help out by distributing around 100 free meals a week."], title="Majeda's Restaurant · Amman", hl=["help out", "100 free meals"],
          stop=QC("Who pays for the free meals?", ["the customers", "the government", "the volunteers"], 0)),
    EPAGE("مطعمُ The Big Pizza في واشنطن: تدفعُ دولاراً واحداً لقطعةِ بيتزا إضافيّة، يأكلُها شخصٌ بلا مأوى لاحقاً. والموظّفونَ يوزّعونَ أوراقاً لاصقة يكتبُ عليها الزبائنُ رسائل.",
          ["You pay just $1 for an extra piece of pizza and a homeless person can eat it later.", "Staff give out post-it notes and customers write personal messages: «Don't give up!»", "Around thirty to forty homeless people eat at the restaurant every day,", "that's 8,500 pieces of pizza in nine months!"], title="The Big Pizza · Washington", hl=["$1", "give out", "give up", "thirty to forty"]),
    EPAGE("مطعمُ All Eats في لندن: كُلْ ما تستطيع. أربعةُ جنيهاتٍ ونصف مقابلَ ثلاثينَ طبقاً محلّيّاً. يجلسُ الموظّفونَ والطلّابُ والسيّاحُ ومن لا مأوى لهم معاً.",
          ["All Eats is an «all you can eat» restaurant in London.", "You pay £4.50 for thirty different local dishes.", "Office workers, students, tourists and homeless people sit down to eat together.", "You can even find out which farms the food came from."], title="All Eats · London", hl=["£4.50", "thirty", "sit down", "find out"],
          stop=QC("How many dishes do they offer at All Eats?", ["thirty", "a hundred", "forty"], 0)),
    WORDS("الأفعالُ المركّبةُ في النصّ.",
          [("🏠", "eat in", "يأكلُ في البيت"), ("🍽️", "eat out", "يأكلُ في مطعم"), ("🔎", "find out", "يكتشفُ أو يعرف"), ("📤", "give out", "يوزّع"), ("🏳️", "give up", "يستسلم"), ("🤝", "help out", "يساعد"), ("🪑", "sit down", "يجلس")], title="Phrasal verbs",
          stop=QC("It's difficult, but don't ___!", ["give up", "give out", "eat in"], 0)),
    SL("وتطبيقٌ اسمُه Get It يساعدُ على وقفِ هدرِ الطعامِ في المطاعم. استمعْ إلى وصفِه مع معلّمِك، وابحثْ: هل يوجدُ تطبيقٌ مثلُه في الأردن؟",
       ["App: Get It", "What it does: helps to stop … waste in restaurants", "Information: number of … and their price", "Search: by … or by the name of a restaurant", "Order: … online and collect"], title="An app for restaurants"),
])
L.life("نساعد بمطعم الحارة", [
    S("street", "girl", "مطعم الحارة بيوزّع وجبات برمضان. Can we help out?", card=("🤝", "help out")),
    S("street", "boy", "Yes! Let's find out what they need.", card=("🔎", "find out")),
    S("street", "girl", "We can give out the meals at the door.", card=("📤", "give out")),
    S("street", "boy", "وأنا بقول لكل واحد: Sit down, please!", p="boy:happy", card=("🪑", "sit down")),
    S("street", "girl", "It's hard work, but we won't give up!", stop=QC("«help out» means:", ["help someone, often for free", "leave", "eat outside"], 0)),
    CAREER("boy", "مين بيدير مطعم بيساعد الناس؟ مدير المطعم الخيري: We give out 100 meals a week.", "maamoul", "مديرُ المطعمِ الخيريّ", set="street"),
])
L.level(1, [
    QBINS("What can make a restaurant ethical?", [("Ethical ✅", ""), ("Not about ethics", "")], [("it helps homeless people", 0), ("it uses local ingredients", 0), ("money goes to charity", 0), ("it has a big TV", 1), ("it plays loud music", 1)]),
    QM("Match the phrasal verbs and the meanings.", [("eat in", "eat at home"), ("eat out", "eat at a restaurant"), ("find out", "learn information"), ("give out", "give to many people"), ("give up", "stop trying"), ("help out", "help someone"), ("sit down", "take a seat")]),
])
L.level(2, [
    "Answer the questions about the text.",
    QC("Why do people often eat at home these days?", ["It saves money and they choose the ingredients.", "Restaurants are closed.", "They don't like restaurants."], 0),
    QC("Which people does Majeda's Restaurant help?", ["people who cannot afford to eat well", "tourists", "office workers only"], 0),
    QC("How much does an extra piece of pizza cost at The Big Pizza?", ["$1", "$4.50", "$10"], 0),
    QC("How many homeless people eat at The Big Pizza every day?", ["thirty to forty", "about 100", "8,500"], 0),
    QC("How much do you pay at All Eats to eat all you can?", ["£4.50", "$1", "£30"], 0),
    "Choose the correct option.",
    QF("Choose:", "I want to ___ what happens when you cook an egg in the microwave!", ["find out", "give out"], 0),
    QF("Choose:", "___, the food is almost ready!", ["Sit down", "Sit out"], 0),
    QF("Choose:", "Sometimes we eat ___ at a restaurant.", ["out", "in"], 0),
    QF("Choose:", "My brother and I ___ at our aunt's restaurant once a week.", ["help out", "find out"], 0),
    QF("Choose:", "They often ___ information about new restaurants in town.", ["give out", "help out"], 0),
])
L.level(3, [
    QWRITE("Write four questions with phrasal verbs from the lesson. Then answer them.", ["eat in / eat out", "find out", "give up", "help out"], min=30, checks=[("a question", r"\?"), ("a phrasal verb", r"(eat (in|out)|find out|give (out|up)|help out|sit down)")],
           model="How often do you eat out? Twice a month. Do you ever help out at home? Yes, I help out in the kitchen. What do you want to find out about? I want to find out about healthy food. Do you give up easily? No, I don't."),
    QWRITE("Reflect: Do you like the idea of an app that stops food waste in restaurants? Why?", ["your opinion", "a reason"], min=20,
           model="Yes, I like it because restaurants waste a lot of food. People can buy good food for a little money, and less food goes in the bin."),
])
L.quiz([QC("Majeda's Restaurant is in …", ["Amman", "London", "Washington"], 0), QC("Don't ___! You can do it.", ["give up", "give out", "eat out"], 0), QC("«all you can eat» means you …", ["pay once and eat as much as you want", "eat only one dish", "don't pay"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 7A
L = B.lesson(7, "u3-07-writing-review", "Writing: a restaurant review", "34–35",
             "Your favourite restaurant: why you like it, how often you go, what you order; Review 1 by Ramzi Aladib: TradFood, a place to try amazing British food, popular because it serves very good food and great coffee, traditional British dishes such as fish and chips, his favourite dish is the speciality Shepherd's Pie (meat, vegetables and mashed potatoes), he likes the traditional theme (black and white photos) and the comfortable chairs, free wi-fi, the staff don't make you leave as soon as you finish; two restaurants in London, in Bram Street and Ivybridge Lane, open all day Monday to Sunday, three more opening around the UK in September; "
             "capital letters in English: countries and nationalities, days and months, the pronoun I, names of cities and streets, new sentences, people's names and surnames (but not parts of the day); Review 2 by Nasser Alra'i: Flower Market Restaurant in Tokyo, inside a flower market full of flowers and plants you can buy, teas made with fruits and flowers, a free biscuit with each cup, friendly and helpful staff, it can get busy so you sometimes have to wait, in Central Plaza, open Monday to Sunday 11 a.m.–8 p.m. (put in the missing capital letters); Writing box: name and type, description and why people like it, menu and favourite dish, what you particularly like, location and opening hours, check spelling and capital letters; writing task: a restaurant review.",
             ["Reads restaurant reviews for details", "Uses capital letters correctly in English", "Writes a restaurant review following the Writing box"])
L.big("قبلَ أن تجرّبَ مطعماً جديداً، تقرأُ آراءَ الناس. اليومَ أنت من يكتبُ الرأي!", None, emoji="⭐")
L.trial("Try first:", [QC("Which needs a capital letter in English?", ["monday", "morning", "restaurant"], 0)])
L.film("A restaurant review", [
    H("درسُ كتابة: مراجعةُ مطعم، a restaurant review. نقرأُ مراجعتين، ونتعلّمُ الحروفَ الكبيرة، ثمّ نكتبُ مراجعتَنا.", "A restaurant review", kick="Lesson 7A", sub="Writing"),
    EPAGE("المراجعةُ الأولى، لرمزي الأديب: مطعم TradFood في لندن.",
          ["TradFood isn't just a restaurant with an interesting name, it's also a place to try amazing British food.", "It's very popular because it serves very good food, and great coffee.", "The menu features traditional British dishes such as fish and chips.", "My favourite dish is the speciality Shepherd's Pie, made from meat, vegetables and mashed potatoes.", "I really like the traditional theme and the comfortable chairs. There is free wi-fi!", "There are two TradFood restaurants in London, in Bram Street and Ivybridge Lane, open all day Monday to Sunday."], title="Review 1 · Ramzi", hl=["TradFood", "British", "Shepherd's Pie", "London", "Bram Street", "Monday"],
          stop=QC("What is Ramzi's favourite dish?", ["Shepherd's Pie", "fish and chips", "pizza"], 0)),
    SP("متى نكتبُ الحرفَ الكبيرَ في الإنجليزيّة؟ في العربيّةِ لا توجدُ حروفٌ كبيرة، لذلك ننتبهُ جيّداً.",
       ("Capital letters ✅", ["countries and nationalities: Jordan, British", "days and months: Monday, September", "the pronoun I", "cities and streets: London, Bram Street", "new sentences", "people's names: Ramzi Aladib"]),
       ("Small letters ✗", ["parts of the day: morning, evening", "food: pizza, rice", "jobs: chef, waiter"]), title="Capital letters",
       stop=QC("Which is correct?", ["I go on Friday.", "i go on friday.", "I go On Friday."], 0)),
    EPAGE("المراجعةُ الثانية، لناصر الراعي، لكنّ فيها حروفاً كبيرةً ناقصة! هل تجدُها؟",
          ["Flower Market Restaurant is a beautiful place in the middle of the busy city of tokyo.", "The restaurant is inside a flower market, and it's full of fresh flowers and plants – i love it!", "everything looks and smells beautiful. Each cup of tea comes with a free biscuit!", "It can get busy, so you sometimes have to wait.", "It's in Central Plaza and it's open from monday to sunday between 11 a.m. and 8 p.m."], title="Review 2 · Nasser", hl=["tokyo", "i love", "everything", "monday", "sunday"],
          stop=QC("Fix it: «the city of tokyo»", ["the city of Tokyo", "The City Of Tokyo", "the city of TOKYO"], 0)),
    SL("صندوقُ الكتابة: خمسُ خطواتٍ للمراجعة.",
       ["1 The name and the type of restaurant", "2 Describe it and say why people like it (It's very popular because …)", "3 The menu and your favourite dish (The menu features … My favourite dish is …)", "4 What you particularly like (I really like …)", "5 The location and the opening hours", "✔ Check your spelling and capital letters!"], title="Writing box"),
])
L.life("مطعمنا المفضّل", [
    S("home", "dad", "شو أحسن مطعم بتحبوه؟ اكتبوله review!", card=("⭐", "a review")),
    S("home", "girl", "Abu Ali's is a small Jordanian restaurant in Rainbow Street.", card=("📍", "name and place")),
    S("home", "boy", "It's very popular because the falafel is amazing!", card=("🧆", "why people like it")),
    S("home", "girl", "It's open every day from 7 a.m. to 11 p.m. ولازم Rainbow Street بحروف كبيرة!", p="girl:point", card=("🔠", "capital letters")),
    S("home", "dad", "ممتاز. وكمان قولوا شو بتحبوا فيه.", stop=QC("Which needs capital letters?", ["Rainbow Street", "falafel", "morning"], 0)),
    CAREER("dad", "مين بيكتب مراجعات المطاعم بشغله؟ ناقد المطاعم: The menu features local dishes.", "amman-skyline", "ناقدُ المطاعم", set="home"),
])
L.level(1, [
    "Read review 1. Answer the questions.",
    QC("What's the name of the restaurant?", ["TradFood", "Flower Market Restaurant", "All Eats"], 0),
    QC("What does the writer like about the restaurant?", ["the traditional theme and the comfortable chairs", "the loud music", "the big plates"], 0),
    QC("How many TradFood restaurants are there in London?", ["two", "three", "five"], 0),
    QC("When is the restaurant open?", ["all day Monday to Sunday", "only at weekends", "11 a.m. to 8 p.m."], 0),
    QBINS("Capital letter or not?", [("Capital ✅", ""), ("No capital ✗", "")], [("countries / nationalities", 0), ("days / months", 0), ("the pronoun «I»", 0), ("cities and streets", 0), ("new sentences", 0), ("people's names", 0), ("parts of the day", 1)]),
])
L.level(2, [
    "Read review 2. Answer the questions.",
    QC("Where is the restaurant?", ["inside a flower market in Tokyo", "in London", "in Amman"], 0),
    QC("What are the staff like?", ["friendly and helpful", "rude", "slow"], 0),
    QC("Why do you have to wait sometimes?", ["It can get busy.", "The staff are slow.", "It's closed."], 0),
    QC("When is the restaurant open?", ["Monday to Sunday, 11 a.m. to 8 p.m.", "all day, every day", "only in the evening"], 0),
    QERR("Find the sentence with the capital-letter mistake.", ["It's in Central Plaza.", "i love it!", "The food is fantastic."], 1, ["I love it!", "i Love it!", "I Love It!"], 0, why="The pronoun I always has a capital letter."),
    QO("Put the parts of a review in order.", ["name and type of restaurant", "why people like it", "menu and favourite dish", "what you particularly like", "location and opening hours"]),
])
L.level(3, [
    QWRITE("Writing task: write a review of your favourite restaurant or café. Use the Writing box.", ["name and type", "why people like it", "menu and favourite dish", "what you like", "location and opening hours", "capital letters"], min=80,
           checks=[("because", r"\bbecause\b"), ("favourite dish", r"favou?rite dish"), ("a day with a capital", r"(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)"), ("I really like", r"I (really )?like")],
           model="Hashem is a famous falafel restaurant in the centre of Amman. It's very popular because the food is cheap, fresh and delicious.\n\nThe menu features traditional Jordanian dishes such as falafel, hummus and foul. My favourite dish is the hot falafel with fresh bread and mint tea.\n\nI really like the busy, friendly atmosphere. The waiters are quick and helpful.\n\nIt's in King Faisal Street in downtown Amman, and it's open every day from early morning until late at night."),
])
L.quiz([QC("Which is written correctly?", ["We eat out on Fridays in Amman.", "we eat out on fridays in amman.", "We Eat Out On Fridays."], 0), QC("A review gives …", ["your opinion of a place", "a recipe", "a shopping list"], 0), QC("«The menu features …» means the menu …", ["has", "costs", "closes"], 0)])
L.save()
