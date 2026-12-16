"""Grade 8 English (Jordan High Note), semester 2 · Unit 10 «Our planet, our hands» (Student's Book pp 48–63).
1A Vocabulary and grammar: Wildtime volunteer projects, geographical features, Present Perfect with ever and never.
2A Vocabulary: animals and parts of an animal body, animal quiz.
3A Grammar: «Save the planet» posts, Present Perfect with already, just and yet.
4A Reading and vocabulary: «Say 'no' to plastic» (Bye Bye Plastic Bags).
5A Listening and vocabulary: weather, weather forecasts, weather nouns and adjectives.
6A Speaking: giving and reacting to personal news (Go Green! poster competition).
7A Writing: an article («My world is not your rubbish bin»).
Life Skills: how to improve your memory (pp 58–59).
Culture Spot: English or British? (pp 60–61).
Literature Spot: Moby Dick (pp 62–63)."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from en import *
from sci import LEVELS, DEF

B = Book(8, "english", 2, lang="en")
B.unit(10, "Our planet, our hands")

# ------------------------------------------------------------------------------------------------ 1A
L = B.lesson(1, "u10-01-geography-present-perfect", "Vocabulary and Grammar: geographical features, Present Perfect with ever and never", "48–49",
             "Wildtime Projects: help in Thailand, keep the deserts in Jordan healthy, clean up beaches in Scotland; If you care about animals and the environment, join us! We're looking for volunteers!; geographical features: beach, coast, desert, forest, hill, island, jungle, lake, mountain, ocean, river, rocks, sand, sea, valley, waterfall; The Atacama is the driest desert in South America; The Pacific is the largest ocean in the world; The world's highest waterfall is Angel Falls in Venezuela, the water falls almost 1,000 metres; Wadi Rum is a famous desert in Jordan, popular with tourists because of its beauty; guess the feature from clues; "
             "interview with Malek (listening with your teacher): You've volunteered at a zoo in the UK. I haven't worked with elephants, but I've worked with other animals. Have you ever lived abroad? No, I haven't. I've never lived abroad, but I've travelled abroad a lot with my family. In fact, we went to Thailand last year. A friend of mine has volunteered on your project; rules: Present Perfect = have/has + past participle, for past experiences in our life when we do not say exactly when they happened, we don't use past time expressions (last year, two weeks ago, yesterday) with it, ever in questions, never in negative meaning; + I have ('ve) visited Spain. He has ('s) seen a jungle. − We have not (haven't) stayed on an island. He has not (hasn't) volunteered. They have ('ve) never visited Thailand. ? Have you (ever) climbed a mountain? Yes, I have./No, I haven't. Has she (ever) worked with children? Yes, she has./No, she hasn't.; regular past participles end in -ed, irregular list p74; questions: Have you ever swum in a lake / climbed a mountain / visited a country in Asia / seen a waterfall? then more details in the Past Simple.",
             ["Names sixteen geographical features", "Uses the Present Perfect for life experiences", "Uses ever in questions and never in sentences"])
L.big("هل تسلّقتَ جبلاً من قبل؟ هل رأيتَ شلّالاً؟ نتحدّثُ عن تجاربِ حياتِنا بالمضارعِ التامّ، ونتعرّفُ معالمَ الأرض.", "wadi-rum", emoji="🌍")
L.trial("Try first:", [QC("___ you ever climbed a mountain?", ["Have", "Did", "Are"], 0)])
L.film("Wildtime projects", [
    H("الوحدةُ العاشرة: كوكبُنا بأيدينا.", "Our planet, our hands", kick="Unit 10", sub="Wildtime projects"),
    SL("مشاريعُ تطوّعيّة: «إن كنتَ تهتمُّ بالحيواناتِ والبيئة، انضمَّ إلينا!»",
       ["Help in Thailand", "Keep the deserts in Jordan healthy", "Clean up beaches in Scotland", "We're looking for volunteers!"], title="Wildtime Projects",
       stop=QC("Wildtime is looking for …", ["volunteers", "tourists", "teachers"], 0)),
    WORDS("معالمُ جغرافيّة 1.",
          [("🏖️", "beach", "شاطئ"), ("🌊", "coast", "ساحل"), ("🏜️", "desert", "صحراء"), ("🌲", "forest", "غابة"), ("⛰️", "hill", "تلّ"), ("🏝️", "island", "جزيرة"), ("🌴", "jungle", "غابةٌ استوائيّة"), ("🏞️", "lake", "بحيرة")], title="Geography 1"),
    WORDS("معالمُ جغرافيّة 2.",
          [("🏔️", "mountain", "جبل"), ("🌐", "ocean", "محيط"), ("〰️", "river", "نهر"), ("🪨", "rocks", "صخور"), ("⏳", "sand", "رمل"), ("🌊", "sea", "بحر"), ("🏞️", "valley", "وادٍ"), ("💦", "waterfall", "شلّال")], title="Geography 2",
          stop=QC("Angel Falls in Venezuela is the world's highest …", ["waterfall", "island", "desert"], 0)),
    SL("حقائقُ من الكتاب.",
       ["The Atacama is the driest desert in South America.", "The Pacific is the largest ocean in the world.", "The world's highest waterfall is Angel Falls in Venezuela. The water falls almost 1,000 metres!", "Wadi Rum is a famous desert in Jordan. It is popular with tourists because of its beauty."], title="Facts",
       stop=QC("The largest ocean in the world:", ["the Pacific", "the Atlantic", "the Indian Ocean"], 0)),
    EPAGE("نسمعُ مع المعلّم مقابلةَ مالك الذي يريدُ التطوّع. هذه جملٌ منها:",
          ["You've volunteered at a zoo in the UK.", "I haven't worked with elephants, but I've worked with other animals.", "Have you ever lived abroad?", "No, I haven't. I've never lived abroad, but I've travelled abroad a lot with my family. In fact, we went to Thailand last year.", "A friend of mine has volunteered on your project."],
          title="Malek's interview (10.1)", hl=["'ve volunteered", "haven't worked", "'ve worked", "ever lived", "'ve never lived", "has volunteered"],
          stop=QC("Has Malek ever lived abroad?", ["No, he hasn't.", "Yes, he has.", "Yes, in Thailand."], 0)),
    DEF("المضارعُ التامّ لتجاربِ الحياة دونَ ذكرِ متى حدثت.", "المضارعُ التامّ", "have/has + past participle", "past experiences, no exact time"),
    SP("جدولُ المضارعِ التامّ.",
       ("+ and −", ["I have ('ve) visited Spain.", "He has ('s) seen a jungle.", "We have not (haven't) stayed on an island.", "They have ('ve) never visited Thailand."]),
       ("?", ["Have you (ever) climbed a mountain?", "Yes, I have. / No, I haven't.", "Has she (ever) worked with children?", "Yes, she has. / No, she hasn't."]), title="Present Perfect",
       stop=QC("She ___ seen a jungle.", ["has", "have", "is"], 0)),
    SP("انتبه: لا نستخدمُ كلماتِ الوقتِ المحدّد مع المضارعِ التامّ. للتفاصيل نستخدمُ الماضي البسيط.",
       ("Present Perfect", ["I've been to Thailand.", "(no time expression)"]),
       ("Past Simple", ["We went to Thailand last year.", "last year, two weeks ago, yesterday"]), title="Experience → details",
       stop=QC("I ___ Petra last summer.", ["visited", "have visited", "has visited"], 0)),
])
L.life("هل جرّبتَ ذلك؟", [
    S("class", "boy", "Have you ever climbed a mountain?", card=("🏔️", "Have you ever …?")),
    S("class", "girl", "Yes, I have! I climbed Jabal Umm ad Dami in Wadi Rum last spring.", card=("✅", "Yes, I have.")),
    S("class", "boy", "Wow! I've never climbed a mountain. But I've seen a waterfall.", card=("💦", "I've never …")),
    S("class", "girl", "Where did you see it?", stop=QC("To ask for details, we use the …", ["Past Simple", "Present Perfect", "future"], 0)),
    CAREER("teacher", "مين بيرتّب رحلات التطوّع والمحميّات؟ مرشدُ الرحلاتِ البيئيّة: Have you ever stayed in a desert camp?", "wadi-rum", "المرشدُ السياحيُّ البيئيّ", set="class"),
])
L.level(1, [
    QBINS("Water or land?", [("water", "💧"), ("land", "⛰️")], [("lake", 0), ("ocean", 0), ("river", 0), ("sea", 0), ("waterfall", 0), ("desert", 1), ("hill", 1), ("mountain", 1), ("valley", 1), ("forest", 1)]),
    QM("Match the feature and the place.", [("desert", "the Atacama"), ("ocean", "the Pacific"), ("waterfall", "Angel Falls"), ("famous desert in Jordan", "Wadi Rum")]),
])
L.level(2, [
    "Choose the correct words.",
    QC("We form the Present Perfect with the correct form of ___ and the past participle.", ["have", "be", "do"], 0),
    QC("We use the Present Perfect to describe …", ["experiences", "everyday activities"], 0),
    QC("With the Present Perfect, we ___ past time expressions like «last year».", ["don't use", "use"], 0),
    QF("Write the question:", "Have you ever ___ in a lake?", ["swum", "swam", "swim"], 0),
    QF("Write the question:", "Have you ever ___ a waterfall?", ["seen", "saw", "see"], 0),
    QF("Write the question:", "Have you ever ___ a country in Asia?", ["visited", "visit", "visits"], 0),
    QERR("Find the mistake.", ["I have visited Thailand last year.", "I visited Thailand last year.", "I have visited Thailand."], 0, ["I visited Thailand last year.", "I have visit Thailand last year.", "I has visited Thailand last year."], 0, why="«last year» goes with the Past Simple."),
])
L.level(3, [
    QWRITE("Answer the four questions about you: Have you ever swum in a lake? climbed a mountain? visited a country in Asia? seen a waterfall? Give one more detail in the Past Simple.", ["four answers", "a detail"], min=35,
           checks=[("Present Perfect", r"\b(I've|I have|I haven't|I have never|I've never)\b"), ("Past Simple detail", r"\b(went|saw|climbed|swam|visited)\b.*\b(last|ago|in 20)")],
           model="I've never swum in a lake. Yes, I have climbed a mountain. I climbed a mountain in Wadi Rum last year. I haven't visited a country in Asia. I've seen a waterfall. I saw it in Wadi Mujib two years ago."),
])
L.quiz([QC("He ___ never volunteered.", ["has", "have", "is"], 0), QC("A very big area of salt water:", ["ocean", "lake", "river"], 0), QC("Has she ever worked with children? No, she …", ["hasn't", "didn't", "isn't"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 2A
L = B.lesson(2, "u10-02-animals", "Vocabulary: animals and parts of an animal body", "50",
             "Animals: ant, bee, crocodile, dolphin, duck, elephant, fly, lion, monkey, mosquito, penguin, salmon, shark, snake, tiger, whale; quiz «Which animals …?» (listen and check with your teacher): are the most dangerous to humans? (sharks / mosquitoes / snakes), can predict the weather? (ants / lions / flies), can jump up waterfalls? (sharks / crocodiles / salmon), can't recognise themselves in a mirror? (dolphins / dogs / penguins), are the same as they were 30 million years ago? (whales / crocodiles / tigers), can't jump? (elephants / ducks / bees); Which animals live in Jordan? How many have you seen in the wild?; groups: birds, fish, insects, mammals, reptiles; parts of an animal body: fur, wings, tail, feathers, beak, teeth, skin; descriptions: a type of cat with orange and black fur (tiger), has wings and can fly, makes honey (bee), reptile with four legs and a huge mouth with sharp teeth (crocodile), uses its tail to help it climb trees (monkey), skin very thick on its body but very thin on its huge ears (elephant), bird that uses its feathers to keep dry in the water (duck), bird that lives in Antarctica, has no teeth but uses its beak to catch fish (penguin).",
             ["Names sixteen animals", "Sorts animals into birds, fish, insects, mammals and reptiles", "Describes animals with fur, wings, tail, feathers, beak"])
L.big("أيُّ الحيواناتِ أخطرُ على الإنسان؟ القرشُ أم البعوضة؟ وأيُّها لا يقفز؟ مسابقةٌ عن عالمِ الحيوان.", "elephant", emoji="🐘")
L.trial("Try first:", [QC("Which animal makes honey?", ["bee", "fly", "ant"], 0)])
L.film("Animals", [
    H("درسُ مفردات: الحيواناتُ وأجزاءُ أجسامِها.", "Animals", kick="Lesson 2A", sub="Vocabulary"),
    WORDS("ستّةَ عشرَ حيواناً (1).",
          [("🐜", "ant", "نملة"), ("🐝", "bee", "نحلة"), ("🐊", "crocodile", "تمساح"), ("🐬", "dolphin", "دلفين"), ("🦆", "duck", "بطّة"), ("🐘", "elephant", "فيل"), ("🪰", "fly", "ذبابة"), ("🦁", "lion", "أسد")], title="Animals 1"),
    WORDS("ستّةَ عشرَ حيواناً (2).",
          [("🐒", "monkey", "قرد"), ("🦟", "mosquito", "بعوضة"), ("🐧", "penguin", "بطريق"), ("🐟", "salmon", "سلمون"), ("🦈", "shark", "قرش"), ("🐍", "snake", "أفعى"), ("🐅", "tiger", "نمر"), ("🐋", "whale", "حوت")], title="Animals 2",
          stop=QC("A big sea mammal:", ["whale", "salmon", "snake"], 0)),
    SP("خمسُ مجموعات.",
       ("Birds · Fish · Insects", ["Birds: duck, penguin", "Fish: salmon, shark", "Insects: ant, bee, fly, mosquito"]),
       ("Mammals · Reptiles", ["Mammals: dolphin, elephant, lion, monkey, tiger, whale", "Reptiles: crocodile, snake"]), title="Groups",
       stop=QC("A dolphin is a …", ["mammal", "fish", "reptile"], 0)),
    WORDS("أجزاءُ جسمِ الحيوان.",
          [("🐅", "fur", "فرو"), ("🪽", "wings", "أجنحة"), ("🐒", "tail", "ذيل"), ("🪶", "feathers", "ريش"), ("🐧", "beak", "منقار"), ("🦷", "teeth", "أسنان"), ("🐘", "skin", "جلد")], title="Animal body",
          stop=QC("Birds have ___ and a beak.", ["feathers", "fur", "fins"], 0)),
    SL("نسمعُ مع المعلّم أجوبةَ المسابقة.",
       ["1 The most dangerous to humans: mosquitoes.", "2 Can predict the weather: ants.", "3 Can jump up waterfalls: salmon.", "4 Can't recognise themselves in a mirror: dogs.", "5 The same as 30 million years ago: crocodiles.", "6 Can't jump: elephants."], title="Quiz (10.2)",
       stop=QC("Which animal can jump up waterfalls?", ["salmon", "shark", "crocodile"], 0)),
])
L.life("في حديقةِ الحيوان", [
    S("park", "girl", "Look! It has orange and black fur. It's a type of cat.", card=("🐅", "fur")),
    S("park", "boy", "It's a tiger! And that monkey uses its tail to climb trees.", card=("🐒", "tail")),
    S("park", "girl", "Have you ever seen a penguin?", card=("🐧", "beak")),
    S("park", "boy", "Only on TV. It has no teeth, but it uses its beak to catch fish.", stop=QC("Where do penguins in the book live?", ["Antarctica", "Jordan", "the jungle"], 0)),
    CAREER("teacher", "مين بيعتني بالحيوانات في المحميّات؟ الطبيبُ البيطريّ: The elephant's skin is very thin on its huge ears.", "elephant", "الطبيبُ البيطريّ", set="park"),
])
L.level(1, [
    QBINS("Put the animals in groups.", [("birds", "🐦"), ("fish", "🐟"), ("insects", "🐜"), ("mammals", "🐘"), ("reptiles", "🐍")],
          [("duck", 0), ("penguin", 0), ("salmon", 1), ("shark", 1), ("bee", 2), ("mosquito", 2), ("lion", 3), ("whale", 3), ("monkey", 3), ("crocodile", 4), ("snake", 4)]),
])
L.level(2, [
    QM("Match the description and the animal.", [("a type of cat with orange and black fur", "tiger"), ("has wings, can fly and makes honey", "bee"), ("reptile with a huge mouth and sharp teeth", "crocodile"), ("uses its tail to climb trees", "monkey"), ("thick skin, but thin on its huge ears", "elephant"), ("uses its feathers to keep dry in the water", "duck"), ("lives in Antarctica, catches fish with its beak", "penguin")]),
    QC("Which animals are the most dangerous to humans?", ["mosquitoes", "sharks", "snakes"], 0),
    QC("Which animals can't jump?", ["elephants", "ducks", "bees"], 0),
])
L.level(3, [
    QWRITE("Which animals from the lesson live in Jordan? Which have you seen in the wild? Describe one animal with words for its body.", ["animals in Jordan", "seen in the wild", "a description"], min=30,
           checks=[("animal body word", r"\b(fur|wings|tail|feathers|beak|teeth|skin)\b"), ("Present Perfect", r"\b(I've|I have|I haven't)\b")],
           model="Snakes, bees, ants, flies and mosquitoes live in Jordan. I've seen a snake in the wild near Ajloun. I've never seen a crocodile. A duck is a bird. It has feathers, wings and a beak and it can swim."),
])
L.quiz([QC("A shark is a …", ["fish", "mammal", "insect"], 0), QC("Birds use their ___ to fly.", ["wings", "tails", "teeth"], 0), QC("Same as 30 million years ago:", ["crocodiles", "tigers", "whales"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 3A
L = B.lesson(3, "u10-03-already-just-yet", "Grammar: Present Perfect with already, just and yet", "51",
             "Save the planet posts: We're doing a lot to protect the environment: recycling, saving water, etc. But we haven't done enough yet. So what have you done?; A: I've just come back from volunteering on a conservation project in Greece, I think I saw more plastic bags in the sea than fish, this must stop!; B: We've just finished doing this survey on recycling at our school, it's a really good way to make people think and there are prizes, have you done it at your school yet?; C: We've already picked up almost fifty kilograms of rubbish from our local beach and it's only lunchtime, how much will we collect by the end of the day?; "
             "rules: just in affirmative sentences for things that happened a short time ago, already in affirmative sentences to say something happened earlier than we expected, yet at the end of negative sentences and questions for something we expect to happen, already and just after the auxiliary have; we use the Present Perfect for past things that are important now: + I've just got home. We've already seen two ducks. − We haven't been to Peru yet. ? Have you asked Dad yet?; dialogues: I can't, I've just got back from holiday; Have you finished your project yet? No! I've just started; I think we've already met at the school book club; sentences: My sister has just passed her driving test. He has already gone to Thailand. Has the match started yet?",
             ["Uses just for very recent actions", "Uses already for earlier than expected", "Uses yet in negatives and questions"])
L.big("«لقد عدتُ للتوّ»، «جمعنا بالفعل خمسين كيلوغراماً»، «هل أنهيتم بعد؟» ثلاثُ كلماتٍ صغيرة مع المضارعِ التامّ.", "sea-turtle", emoji="🌊")
L.trial("Try first:", [QC("Have you finished your project ___?", ["yet", "just", "already"], 0)])
L.film("Save the planet", [
    H("درسُ قواعد: already وjust وyet.", "already · just · yet", kick="Lesson 3A", sub="Grammar"),
    CHAT("منشورات «أنقذوا الكوكب»: «لم نفعلْ ما يكفي بعد. ماذا فعلتم أنتم؟»",
         [("🧑", "A: I've just come back from volunteering on a conservation project in Greece. I think I saw more plastic bags in the sea than fish! This must stop!", True),
          ("👧", "B: We've just finished doing this survey on recycling at our school. It's a really good way to make people think and there are prizes! Have you done it at your school yet?", True),
          ("👦", "C: We've already picked up almost fifty kilograms of rubbish from our local beach and it's only lunchtime! How much will we collect by the end of the day?", True)], title="Save the planet",
         stop=QC("Who is doing some volunteer work right now?", ["C", "A", "B"], 0)),
    LEVELS("المعاني الثلاثة.", [("just = a short time ago (+)", "⏱️"), ("already = earlier than we expected (+)", "⚡"), ("yet = at the end of − and ?", "❓")],
           stop=QC("Where do we put already and just?", ["after have", "at the end", "before have"], 0)),
    SP("جدولُ القواعد.",
       ("+", ["I've just got home.", "We've already seen two ducks."]),
       ("− and ?", ["We haven't been to Peru yet.", "Have you asked Dad yet?"]), title="Grammar",
       stop=QC("We haven't been to Peru ___.", ["yet", "just", "already"], 0)),
    SL("حواراتٌ قصيرة.",
       ["A Let's go for dinner. B I can't. I've just got back from holiday.", "A Have you finished your project yet? B No! I've just started.", "A This is my friend, Omar. B Hi, Omar. I think we've already met – at the school book club."], title="Dialogues (10.3)",
       stop=QC("I think we've ___ met at the school book club.", ["already", "yet", "ever"], 0)),
])
L.life("يومُ تنظيفِ الشاطئ في العقبة", [
    S("street", "girl", "Have you finished cleaning the beach yet?", card=("🏖️", "yet?")),
    S("street", "boy", "Not yet! But we've already collected twenty bags of rubbish.", card=("🗑️", "already")),
    S("street", "girl", "Great! I've just brought some water for everyone.", card=("💧", "just")),
    S("street", "boy", "Thanks! It's only ten o'clock!", stop=QC("«already» means …", ["earlier than we expected", "a long time ago", "not now"], 0)),
    CAREER("teacher", "مين بيحمي البحر والشعاب المرجانيّة؟ عالمُ الأحياء البحريّة: We've just counted the turtles on the beach.", "sea-turtle", "عالمُ الأحياءِ البحريّة", set="street"),
])
L.level(1, [
    QM("Which person (A–C)?", [("wants more people to answer some questions", "B"), ("is doing some volunteer work right now", "C"), ("got home from a trip abroad a short time ago", "A")]),
    QM("Complete the rules.", [("a short time ago", "just"), ("earlier than expected", "already"), ("end of negatives and questions", "yet")]),
])
L.level(2, [
    QF("Choose:", "A Let's go for dinner. B I can't. I've ___ got back from holiday.", ["just", "yet", "ever"], 0),
    QF("Choose:", "A Have you finished your project ___? B No! I've just started.", ["yet", "just", "already"], 0),
    QF("Write the sentence (just):", "My sister ___ her driving test.", ["has just passed", "has passed just", "just has passed"], 0),
    QF("Write the sentence (already):", "He ___ to Thailand.", ["has already gone", "has gone already yet", "already has go"], 0),
    QF("Write the question (yet):", "___ the match ___?", ["Has / started yet", "Has / yet started", "Did / start yet"], 0),
    QERR("Find the mistake.", ["We haven't yet been to Peru.", "We haven't been to Peru yet.", "I've just got home."], 0, ["We haven't been to Peru yet.", "We have yet not been to Peru.", "Yet we haven't been to Peru."], 0, why="yet goes at the end of the sentence."),
])
L.level(3, [
    QWRITE("Answer the post «What have you done to protect the environment?». Write about things you have already done, have just done and haven't done yet.", ["already", "just", "yet"], min=35,
           checks=[("already", r"\balready\b"), ("just", r"\bjust\b"), ("yet", r"\byet\b")],
           model="I've already started recycling paper and plastic at home. My class has just planted ten trees in our school garden. We haven't done the recycling survey yet, but we will do it next week. Have you started a campaign at your school yet?"),
])
L.quiz([QC("I've ___ got home. (a short time ago)", ["just", "yet", "never"], 0), QC("Have you asked Dad ___?", ["yet", "already", "just"], 0), QC("We use the Present Perfect for past things that are …", ["important now", "finished long ago", "in the future"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 4A
L = B.lesson(4, "u10-04-reading-plastic", "Reading and Vocabulary: say 'no' to plastic", "52–53",
             "Introduction: You don't have to wait to be an adult to make a difference to the world. Here we meet two young people with big ideas.; «Say 'no' to plastic»: imagine a beautiful tropical beach covered in ugly plastic waste, that picture inspired sisters Isabel and Melati Wijsen from Bali to start an environmental campaign to stop plastic pollution, now their campaign has spread across the world; Bali is one of 17,000 islands in Indonesia, a popular tourist destination famous for its weather, beaches and mountains, as well as wildlife such as monkeys, dolphins and sharks, every year wind pushes 100 tonnes of plastic from the sea onto the beaches, it takes hundreds of people and thirty-five lorries to remove it, the next day it's back again; after a school lesson the girls wrote a list of Bali's problems and agreed plastic pollution was the most important, they found out that Rwanda in Africa decided to ban plastic bags in 2008, they started Bye Bye Plastic Bags (BBPB), a plastic bag takes 20 years to decompose; "
             "they collected signatures from supporters, with 100,000 signatures they presented the petition to the local government and asked for a meeting, while they waited they gave presentations at schools, markets and festivals, eighteen months later the government agreed to meet them and promised to encourage the people of Bali to stop using plastic bags; since 2013 they have spent almost all their free time on BBPB, they've talked to a lot of important people and won several environmental awards, the ban was officially announced in Bali in 2019 by the governor, BBPB has grown into a global NGO (non-governmental organisation) led by young people; vocabulary: ban, supporters, campaign, wildlife, pollution, decompose; an orange skin can take six months to decompose; discussion: bottled water, using less plastic packaging.",
             ["Finds specific information in a longer text", "Knows ban, campaign, supporters, wildlife, pollution, decompose", "Talks about using less plastic"])
L.big("شقيقتانِ صغيرتان من جزيرةِ بالي قالتا «لا» للأكياسِ البلاستيكيّة… فغيّرتا قانونَ الجزيرة وأطلقتا حملةً عالميّة!", "water-bottles", emoji="🛍️")
L.trial("Try first:", [QC("How long does a plastic bag take to decompose?", ["20 years", "20 days", "2 years"], 0)])
L.film("Say 'no' to plastic", [
    H("درسُ قراءة: حملةُ «وداعاً للأكياسِ البلاستيكيّة».", "Say 'no' to plastic", kick="Lesson 4A", sub="Reading and Vocabulary"),
    TALE("تخيّلْ شاطئاً استوائيّاً جميلاً… ثمّ تخيّلْه مغطّىً بالبلاستيك.", "beach",
         [("🛍️", 30, 70, "float", 1.0), ("🧴", 60, 75, "float", 0.9), ("🐢", 80, 80, "walk", 1.1, (50, 80)), ("🌴", 15, 40, "sway", 1.4)],
         cap="Bali"),
    EPAGE("بالي ومشكلتُها.",
          ["Bali is one of 17,000 islands in Indonesia. It is a popular tourist destination which is famous for its weather, beaches and mountains, as well as wildlife, such as monkeys, dolphins and sharks.", "But every year, wind pushes 100 tonnes of plastic from the sea onto the beaches.", "It takes hundreds of people and thirty-five lorries to remove it all. The next day, it's back again."],
          title="Bali", hl=["17,000 islands", "100 tonnes", "thirty-five lorries"],
          stop=QC("What do we know about Bali?", ["Tourism is important to the island.", "It's the largest island in Indonesia.", "The island produces a lot of plastic."], 0)),
    EPAGE("كيف بدأتِ الحملة؟",
          ["After a school lesson, Isabel and Melati wrote a list of Bali's problems and agreed that plastic pollution was the most important one.", "They found out that Rwanda, in Africa, decided to ban plastic bags in 2008. This is what they wanted to happen in Bali.", "So they started Bye Bye Plastic Bags (BBPB). Did you know that a plastic bag takes 20 years to decompose?"],
          title="Bye Bye Plastic Bags", hl=["Rwanda", "ban", "decompose"],
          stop=QC("Why did they start a campaign against plastic bags?", ["They learned about another country's successful campaign.", "It was an easy problem.", "It was a school project."], 0)),
    EPAGE("العريضةُ والحكومة.",
          ["The first thing they did was to collect signatures from supporters. Once they had 100,000 signatures, they presented the petition to the local government and asked for a meeting.", "While they waited, they gave presentations at schools, markets and festivals.", "Eighteen months later, the government agreed to meet them and promised to encourage the people of Bali to stop using plastic bags."],
          title="The petition", hl=["100,000 signatures", "Eighteen months later"],
          stop=QC("How many signatures did they collect?", ["100,000", "10,000", "17,000"], 0)),
    EPAGE("أين وصلتِ الحملة؟",
          ["Since 2013, Isabel and Melati have spent almost all their free time on BBPB. They've talked to a lot of important people and they've won several environmental awards.", "The ban on plastic bags was officially announced in Bali in 2019 by the governor of the island.", "Bye Bye Plastic Bags has grown into a global NGO (non-governmental organisation) led by young people."],
          title="Today", hl=["have spent", "'ve won", "2019", "global NGO"],
          stop=QC("In the writer's opinion, the most important thing is that they …", ["encouraged other people to start BBPB campaigns", "met world leaders", "found the time"], 0)),
    WORDS("الكلماتُ المظلّلة.",
          [("🚫", "ban", "يحظر / حظر"), ("🙋", "supporters", "مؤيّدون"), ("📣", "campaign", "حملة"), ("🐒", "wildlife", "الحياةُ البرّيّة"), ("🏭", "pollution", "تلوّث"), ("🍂", "decompose", "يتحلّل")], title="Vocabulary",
          stop=QC("Break down into tiny pieces:", ["decompose", "ban", "campaign"], 0)),
])
L.life("قارورةُ الماء", [
    S("class", "teacher", "How often do you buy bottled water? What do you do with the bottle?", card=("🧴", "bottled water")),
    S("class", "girl", "Every day! I usually put it in the recycling bin.", card=("♻️", "recycling")),
    S("class", "boy", "I've just bought a metal bottle. Now I fill it at home.", card=("🚰", "less plastic")),
    S("class", "teacher", "Excellent! We can also say no to plastic bags at the supermarket.", stop=QC("Use less plastic packaging: take ___ to the supermarket.", ["your own bag", "a plastic bag", "a lorry"], 0)),
    CAREER("teacher", "مين بيقود حملات حماية البيئة؟ ناشطُ البيئة: Let's collect signatures from supporters!", "water-bottles", "ناشطٌ بيئيّ", set="class"),
])
L.level(1, [
    QM("Match the word and the definition.", [("ban", "stop people using something"), ("supporters", "people who help or agree with you"), ("campaign", "an organised plan to do something"), ("wildlife", "animals in their natural environment"), ("pollution", "dirty results of industry and transport"), ("decompose", "break down into tiny pieces")]),
    QO("Put the story in order.", ["They wrote a list of Bali's problems.", "They started Bye Bye Plastic Bags.", "They collected 100,000 signatures.", "The government agreed to meet them.", "The ban was announced in 2019."]),
])
L.level(2, [
    QC("A good introduction for the article:", ["You don't have to wait to be an adult to make a difference to the world.", "We meet two sisters to learn how school has changed their lives."], 0),
    QF("Complete:", "Have you heard that it can take an orange skin six months to ___?", ["decompose", "ban", "campaign"], 0),
    QF("Complete:", "Is plastic ___ a big problem where you live?", ["pollution", "wildlife", "supporters"], 0),
    QF("Complete:", "What ___ is in danger where you live?", ["wildlife", "ban", "decompose"], 0),
    QF("Complete:", "What's the best way to persuade people to become ___ of a campaign to keep your town clean?", ["supporters", "pollution", "bans"], 0),
    QN("In what year did Rwanda decide to ban plastic bags?", 2008),
])
L.level(3, [
    QWRITE("What can we do to use less plastic packaging? Is there a campaign like BBPB in Jordan? What would you like to ban in Jordan?", ["less plastic", "a campaign", "ban"], min=35,
           checks=[("ban", r"\bban\b"), ("plastic", r"\bplastic\b")],
           model="We can take our own bags to the supermarket and use metal water bottles. There are campaigns to clean beaches in Aqaba and forests in Ajloun. I would like to ban plastic bags in Jordan because they take 20 years to decompose."),
])
L.quiz([QC("BBPB is now a global …", ["NGO", "shop", "island"], 0), QC("Animals in their natural environment:", ["wildlife", "pollution", "supporters"], 0), QC("Who announced the ban in 2019?", ["the governor of Bali", "the girls", "Rwanda"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 5A
L = B.lesson(5, "u10-05-listening-weather", "Listening and Vocabulary: weather and weather forecasts", "54",
             "How often do you check the weather forecast? Where?; four conversations (listening with your teacher): A a podcast about the weather, B a conversation between two friends, C a conversation between a parent and a child, D a weather forecast; questions: What will the weather be like next week? What does Issa advise Ali to do? What does Clare think is the most important reason for giving storms names? What do Cameron and his mum agree about?; weather map words: cloudy, foggy, rainy, snowy, stormy, sunny, windy; nouns and adjectives: cloud – cloudy, storm – stormy, rain – rainy, wind – windy, fog – foggy, sun – sunny, snow – snowy; sentences: It's really hot today. You shouldn't sit in the sun for a long time. Dad doesn't want to drive today. It's too foggy and he can't see. I hate stormy weather because I'm afraid of lightning. Be careful! The wind is so strong I almost fell over.",
             ["Names weather nouns and adjectives", "Matches a conversation to its situation", "Talks about a weather forecast"])
L.big("غائمٌ أم ضبابيّ أم عاصف؟ نقرأُ خريطةَ الطقس ونتعلّمُ الاسمَ والصفةَ لكلِّ حالة.", "rainbow", emoji="⛅")
L.trial("Try first:", [QC("There is a lot of fog. It's …", ["foggy", "fogy", "fogging"], 0)])
L.film("What's the weather like?", [
    H("درسُ الاستماع: الطقسُ والنشرةُ الجوّيّة.", "Weather", kick="Lesson 5A", sub="Listening and Vocabulary"),
    VFORM("الاسمُ ← الصفة: نضيفُ y.",
          [("cloud", "cloudy", "☁️"), ("rain", "rainy", "🌧️"), ("snow", "snowy", "❄️"), ("storm", "stormy", "⛈️"), ("wind", "windy", "🌬️"), ("fog", "foggy", "🌫️", "/gg/"), ("sun", "sunny", "☀️", "/nn/")], title="Noun → adjective",
          stop=QC("sun → ?", ["sunny", "suny", "sunay"], 0)),
    SL("أربعةُ مواقف نسمعُها مع المعلّم.",
       ["A a podcast about the weather", "B a conversation between two friends", "C a conversation between a parent and a child", "D a weather forecast"], title="Four situations (10.5)"),
    SP("لكلِّ سؤالٍ موقفُه.",
       ("Question", ["1 What will the weather be like next week?", "2 What does Issa advise Ali to do?", "3 Why does Clare think we give storms names?", "4 What do Cameron and his mum agree about?"]),
       ("Situation", ["D a weather forecast", "B two friends", "A a podcast", "C a parent and a child"]), title="Match",
       stop=QC("Cameron and his mum = …", ["a parent and a child", "two friends", "a podcast"], 0)),
    SL("جملٌ من الكتاب.",
       ["It's really hot today. You shouldn't sit in the sun for a long time.", "Dad doesn't want to drive today. It's too foggy and he can't see.", "I hate stormy weather because I'm afraid of lightning.", "Be careful! The wind is so strong I almost fell over."], title="Weather sentences",
       stop=QC("Dad can't see because it's too …", ["foggy", "sunny", "windy"], 0)),
])
L.life("النشرةُ الجوّيّة", [
    S("home", "girl", "Dad, what's the weather like in Amman tomorrow?", card=("📺", "the weather forecast")),
    S("home", "dad", "The forecast says it will be cloudy and windy. Maybe rainy in the evening.", card=("🌬️", "cloudy · windy")),
    S("home", "girl", "What about snow?", card=("❄️", "snowy?")),
    S("home", "dad", "No snow this week. But take a coat!", stop=QC("There's a lot of wind. It's …", ["windy", "windly", "winded"], 0)),
    CAREER("dad", "مين بيكتب النشرة الجوّيّة؟ خبيرُ الأرصاد الجوّيّة: Tomorrow will be stormy in the north and sunny in Aqaba.", "rainbow", "خبيرُ الأرصادِ الجوّيّة", set="home"),
])
L.level(1, [
    QM("Match the noun and the adjective.", [("cloud", "cloudy"), ("storm", "stormy"), ("rain", "rainy"), ("wind", "windy"), ("fog", "foggy"), ("sun", "sunny"), ("snow", "snowy")]),
])
L.level(2, [
    QF("Complete:", "It's really hot today. You shouldn't sit in the ___ for a long time.", ["sun", "sunny", "fog"], 0),
    QF("Complete:", "Dad doesn't want to drive today. It's too ___ and he can't see.", ["foggy", "fog", "sun"], 0),
    QF("Complete:", "I hate ___ weather because I'm afraid of lightning.", ["stormy", "storm", "sunny"], 0),
    QF("Complete:", "Be careful! The ___ is so strong I almost fell over.", ["wind", "windy", "snow"], 0),
    QM("Match the question and the situation.", [("What will the weather be like next week?", "a weather forecast"), ("What does Issa advise Ali to do?", "two friends"), ("Why do we give storms names?", "a podcast"), ("What do Cameron and his mum agree about?", "a parent and a child")]),
])
L.level(3, [
    QWRITE("Write a short weather forecast for three cities in Jordan for tomorrow.", ["three cities", "weather adjectives"], min=30,
           checks=[("weather adjective", r"\b(cloudy|foggy|rainy|snowy|stormy|sunny|windy)\b"), ("will", r"\bwill\b")],
           model="Tomorrow it will be cloudy and windy in Amman. It will be rainy and foggy in Ajloun in the morning. In Aqaba, it will be sunny and hot, so you shouldn't sit in the sun for a long time."),
])
L.quiz([QC("rain → ?", ["rainy", "rainny", "rained"], 0), QC("Lightning comes in ___ weather.", ["stormy", "sunny", "foggy"], 0), QC("A ___ tells you about tomorrow's weather.", ["weather forecast", "map key", "podcast"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 6A
L = B.lesson(6, "u10-06-speaking-news", "Speaking: giving and reacting to personal news", "55",
             "Notice: Go Green! poster competition, theme: supporting the environment in everyday life, we're looking for artists and designers with a passion for the environment, design a poster and win!, prizes: first prize of 500 JOD for your school to spend on environmental projects, the top five posters will appear in schools; story with Ms Turner, Hala, Dana and Asma (listening with your teacher): Girls! I've got some good/fantastic news! Two students from our school have won prizes in the Go Green! competition. That's amazing news!/Oh, wow! Who won? Asma's poster is one of the top five. Well done, Asma. Good for you/I'm really happy for you, Asma! Unfortunately/I'm sorry, but you didn't win this time, Dana. Oh, no!/That's awful. Hala! You've won 500 dinars for the school! Oh, wow! I'm sorry, Dana. Don't worry./Never mind. I'm happy for you. More good news! The headteacher would like you to give a speech! Oh, no!; "
             "Speaking box: giving good news (Good news! I've got some good/fantastic/great news. I've just heard the results of the Go Green! competition.), giving bad news (I'm afraid I've got some bad/terrible/awful news. I'm sorry, but … Unfortunately, …), responding to good news (That's great/amazing news. Oh, wow! Congratulations! Well done! I'm really happy for you. Good for you!), responding to bad news (That's terrible/awful news. Bad luck! Oh, no! Don't worry. Never mind.); write three pieces of news and share them.",
             ["Gives good and bad news", "Responds to good news", "Responds to bad news kindly"])
L.big("«عندي خبرٌ رائع!» «مبروك!» «للأسف…» «لا عليك.» كيف نُعطي الأخبارَ ونردُّ عليها بالإنجليزيّة؟", None, emoji="📣")
L.trial("Try first:", [QC("Your friend won a prize. You say:", ["Congratulations!", "Bad luck!", "Never mind."], 0)])
L.film("Go Green!", [
    H("درسُ محادثة: الأخبارُ السعيدةُ والحزينة.", "Giving and reacting to news", kick="Lesson 6A", sub="Speaking"),
    EPAGE("إعلانُ المسابقة.",
          ["GO GREEN! POSTER COMPETITION", "Theme: Supporting the environment in everyday life", "We're looking for artists and designers with a passion for the environment. Design a poster and win!", "PRIZES: First prize of 500 JOD for your school to spend on environmental projects. The top five posters will appear in schools."],
          title="The notice", hl=["500 JOD", "top five posters"],
          stop=QC("What do students have to do?", ["design a poster", "write a story", "clean the school"], 0)),
    CHAT("نسمعُ مع المعلّم الجزءَ الثاني من القصّة.",
         [("👩‍🏫", "Ms Turner: Girls! I've got some fantastic news! Two students from our school have won prizes in the Go Green! competition.", False),
          ("👧", "Hala: That's amazing news! Who won?", True),
          ("👩‍🏫", "Ms Turner: Well, Asma's poster is one of the top five. Well done, Asma.", False),
          ("👧", "Hala: I'm really happy for you, Asma!", True),
          ("👩‍🏫", "Ms Turner: Unfortunately, you didn't win this time, Dana.", False)], title="Part 2 (10.7)",
         stop=QC("Whose poster is in the top five?", ["Asma's", "Dana's", "Ms Turner's"], 0)),
    CHAT("تكملةُ القصّة.",
         [("👩‍🏫", "Ms Turner: Hala! You've won 500 dinars for the school!", False),
          ("👧", "Hala: Oh, wow! I'm sorry, Dana.", True),
          ("👱‍♀️", "Dana: No. Don't worry. I'm happy for you.", True),
          ("👩‍🏫", "Ms Turner: Hala. More good news! The headteacher would like you to give a speech!", False),
          ("👧", "Hala: Oh, no!", True)], title="The end",
         stop=QC("Why isn't Hala happy at the end?", ["She has to give a speech.", "She didn't win.", "Dana is angry."], 0)),
    SP("نُعطي الأخبار.",
       ("Good news", ["Good news!", "I've got some good/fantastic/great news.", "I've just heard (the results of the competition)."]),
       ("Bad news", ["I'm afraid I've got some bad/terrible/awful news.", "I'm sorry, but …", "Unfortunately, …"]), title="Giving news",
       stop=QC("To start bad news, say:", ["I'm afraid …", "Good for you!", "Oh, wow!"], 0)),
    SP("نردُّ على الأخبار.",
       ("Good news", ["That's great/amazing news. Oh, wow!", "Congratulations! Well done!", "I'm really happy for you. Good for you!"]),
       ("Bad news", ["That's terrible/awful news.", "Bad luck! Oh, no!", "Don't worry. Never mind."]), title="Responding",
       stop=QC("Your friend failed a test. You say:", ["Bad luck! Never mind.", "Congratulations!", "Good for you!"], 0)),
])
L.life("أخبارُ الأسرة", [
    S("home", "girl", "Mum, I've got some great news! I've just passed my piano exam!", card=("🎹", "good news")),
    S("home", "mom", "Congratulations! I'm really happy for you!", card=("🎉", "Congratulations!")),
    S("home", "boy", "I'm afraid I've got some bad news. Our football team lost the match.", card=("⚽", "bad news")),
    S("home", "mom", "Oh, no! Bad luck. Never mind, you can win next time.", stop=QC("«Never mind» responds to …", ["bad news", "good news"], 0)),
    CAREER("mom", "مين بيقرأ الأخبار على الناس؟ المذيع: I've got some great news: the rain has come to Jordan!", "radio-studio", "مذيعُ الأخبار", set="home"),
])
L.level(1, [
    QBINS("Sort the phrases.", [("giving good news", "😃"), ("giving bad news", "😟"), ("responding to good news", "🎉"), ("responding to bad news", "🤗")],
          [("I've got some fantastic news.", 0), ("Good news!", 0), ("I'm afraid I've got some bad news.", 1), ("Unfortunately, …", 1), ("Congratulations!", 2), ("Good for you!", 2), ("Bad luck!", 3), ("Don't worry.", 3)]),
])
L.level(2, [
    QC("What can students win?", ["500 JOD for their school", "a trip abroad", "a new computer"], 0),
    QC("What is the theme of the competition?", ["supporting the environment in everyday life", "sport", "music"], 0),
    QTF("Dana won a prize.", False),
    QTF("Dana says she is happy for Hala.", True),
    QF("Respond:", "A I've won the competition! B ___", ["Well done!", "Bad luck!", "Never mind."], 0),
    QF("Respond:", "A I'm sorry, but you didn't win this time. B ___", ["Oh, no!", "Congratulations!", "Good for you!"], 0),
])
L.level(3, [
    QSAY("Share three pieces of news (you, your school, an event) and respond.", [("😃", "Good news! I've just heard that our class won the recycling competition."), ("🎉", "That's amazing news! Congratulations!"), ("😟", "I'm afraid I've got some bad news. The school trip is cancelled."), ("🤗", "Oh, no! That's awful. Never mind.")]),
])
L.quiz([QC("Good news response:", ["Good for you!", "Bad luck!", "That's awful."], 0), QC("Bad news start:", ["Unfortunately, …", "Oh, wow!", "Well done!"], 0), QC("First prize in Go Green!:", ["500 JOD", "50 JOD", "5,000 JOD"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 7A
L = B.lesson(7, "u10-07-writing-article", "Writing: an article", "56–57",
             "Notice «Articles wanted!»: Which local environmental problem are you most interested in? Why is it a problem? What can young people do about it?; this month's winner «My world is not your rubbish bin»: I live in a huge city with two million people, so there are several typical environmental problems, such as traffic and air pollution, however, for me, one of the worst problems is rubbish on the streets; firstly, rubbish is unhealthy for both humans and wildlife, for example, rubbish attracts animals like rats and they spread diseases, other animals can easily eat something dangerous and die, furthermore, a lot of rubbish goes down rivers and adds to the pollution in the sea, finally, it costs a lot of money to clean up our rubbish, we could spend this on more useful things; young people need to set an example and put their rubbish in the bin or a recycling bin, they could also start a local campaign, for instance, at our school we organised a petition to put more bins on the streets, we got 2,000 signatures; in my opinion it's not that difficult to solve, I'm sure we could all do a lot more, neither people nor animals benefit from a polluted planet, a planet which is in our hands!; "
             "Writing box: add an interesting title, introduce the topic (I live in … / There are several typical environmental problems … / One of the biggest problems is …), use the next two or three paragraphs to answer each question (Firstly, … / Finally, …), give examples (For example, … / For instance, …), add a short conclusion and finish with an interesting sentence (In my opinion, / To sum up, / In conclusion, / I'm sure we could … / Our planet is in our hands.); second notice: What things do you do in your daily life that are good for the environment? What could you do that you haven't done yet? What should we do to encourage young people?; titles: Leave home half an hour earlier and … save the planet! / My Green Day! / You're never too young to do this.; ideas: walk or cycle to school, give talks, grow food at home, make a video, organise meetings, pick up rubbish, recycle waste, design posters, save water, turn off lights, use less packaging, volunteer on a wildlife project.",
             ["Organises an article: title, introduction, paragraphs, conclusion", "Uses Firstly, Furthermore, Finally, For example, For instance", "Writes an article about the environment"])
L.big("«عالمي ليس سلّةَ مهملاتك!» مقالٌ فائزٌ عن النفاياتِ في الشوارع. نتعلّمُ منه كيف نكتبُ مقالاً مقنعاً.", "deforest", emoji="📰")
L.trial("Try first:", [QC("A good article starts with …", ["an interesting title", "a list of words", "the date"], 0)])
L.film("My world is not your rubbish bin", [
    H("درسُ الكتابة: المقال.", "An article", kick="Lesson 7A", sub="Writing"),
    SL("إعلان: «مطلوب مقالات!» ثلاثةُ أسئلة على المقالِ أن يجيبَ عنها.",
       ["Which local environmental problem are you most interested in?", "Why is it a problem?", "What can young people do about it?"], title="Articles wanted!"),
    EPAGE("المقدّمة والفقرةُ الأولى.",
          ["I live in a huge city with two million people, so there are several typical environmental problems, such as traffic and air pollution. However, for me, one of the worst problems is rubbish on the streets.", "Firstly, rubbish on the streets is unhealthy for both humans and wildlife. For example, rubbish attracts animals like rats and they spread diseases.", "Furthermore, a lot of rubbish goes down rivers and adds to the pollution in the sea. Finally, it costs a lot of money to clean up our rubbish."],
          title="Why is it a problem?", hl=["Firstly", "For example", "Furthermore", "Finally"],
          stop=QC("Why is rubbish unhealthy?", ["It attracts rats and they spread diseases.", "It is heavy.", "It smells nice to people."], 0)),
    EPAGE("الحلولُ والخاتمة.",
          ["Young people need to set an example for the next generation and either put their rubbish in the bin or, if possible, a recycling bin.", "They could also start a local campaign. For instance, at our school we organised a petition to put more bins on the streets. We got 2,000 signatures!", "In my opinion, it's not that difficult to solve the problem of rubbish. I'm sure we could all do a lot more. Neither people nor animals benefit from a polluted planet. A planet which is in our hands!"],
          title="What can young people do?", hl=["For instance", "2,000 signatures", "In my opinion", "in our hands"],
          stop=QC("What did the writer's school organise?", ["a petition for more bins", "a concert", "a beach trip"], 0)),
    LEVELS("خطّةُ المقال.", [("An interesting title", "🏷️"), ("Introduce the topic", "🚪"), ("2–3 paragraphs: answer each question", "📝"), ("Give examples", "🔍"), ("Short conclusion + interesting sentence", "🎯")],
           stop=QC("«To sum up» starts the …", ["conclusion", "title", "first example"], 0)),
    WORDS("أفكارٌ لمقالِك: أشياءُ صديقةٌ للبيئة.",
          [("🚲", "walk or cycle to school", "أمشي أو أركبُ الدرّاجة"), ("🥕", "grow food at home", "أزرعُ طعامي"), ("🗑️", "pick up rubbish", "ألتقطُ النفايات"), ("♻️", "recycle waste", "أعيدُ التدوير"), ("🚰", "save water", "أوفّرُ الماء"), ("💡", "turn off lights", "أطفئُ الأضواء"), ("📦", "use less packaging", "أقلّلُ التغليف"), ("🎨", "design posters", "أصمّمُ ملصقات")], title="Ideas"),
])
L.life("مقالي «يومي الأخضر»", [
    S("class", "boy", "I want to write an article for the website. My title is «My Green Day!»", card=("🏷️", "title")),
    S("class", "teacher", "Good! Introduce the topic first. Then write what you do every day.", card=("🚪", "introduction")),
    S("class", "boy", "Firstly, I walk to school. For example, yesterday I walked with my brother.", card=("📝", "Firstly · For example")),
    S("class", "teacher", "And finish with an interesting sentence!", stop=QC("Finish your article with …", ["a short conclusion", "a new problem", "a question list"], 0)),
    CAREER("teacher", "مين بيكتب مقالات الصحف؟ الصحفيّ البيئيّ: My world is not your rubbish bin!", "deforest", "الصحفيُّ البيئيّ", set="class"),
])
L.level(1, [
    QBINS("Which part of the article?", [("Introduce the topic", "🚪"), ("Answer the questions", "📝"), ("Give examples", "🔍"), ("Conclusion", "🎯")],
          [("I live in a huge city with two million people.", 0), ("One of the biggest problems is …", 0), ("Firstly, rubbish is unhealthy.", 1), ("Finally, it costs a lot of money.", 1), ("For example, rubbish attracts rats.", 2), ("For instance, we organised a petition.", 2), ("In my opinion, it's not that difficult.", 3), ("Our planet is in our hands.", 3)]),
])
L.level(2, [
    QC("Does the article answer all the questions in the notice?", ["Yes, all three.", "Only the first one.", "No."], 0),
    QC("What are «typical» problems in a big city?", ["traffic and air pollution", "snakes and sharks", "waterfalls"], 0),
    QTF("A lot of rubbish goes down rivers and adds to the pollution in the sea.", True),
    QN("How many signatures did the school petition get?", 2000),
    QO("Put the parts in order.", ["Title", "Introduction", "Why is it a problem?", "What can young people do?", "Conclusion"]),
])
L.level(3, [
    QWRITE("Write your article: What things do you do in your daily life that are good for the environment? What could you do that you haven't done yet? What should we do to encourage young people? Use a title, an introduction, examples and a conclusion.", ["title", "daily life", "haven't done yet", "encourage young people", "conclusion"], min=80,
           checks=[("linking word", r"\b(Firstly|Furthermore|Finally)\b"), ("example", r"\b(For example|For instance)\b"), ("conclusion", r"\b(In my opinion|To sum up|In conclusion)\b"), ("Present Perfect", r"\b(haven't|have never|I've)\b")],
           model="MY GREEN DAY!\nI live in Irbid, and I try to help the environment every day. Firstly, I walk to school, and I always turn off the lights when I leave a room. For example, last week our family's electricity bill was lower!\nI haven't grown food at home yet, but I would like to try. I could also volunteer on a wildlife project in Ajloun.\nYoung people should design posters and make videos to encourage their friends. For instance, our class has made a video about saving water.\nIn conclusion, small things can make a big difference. Our planet is in our hands!"),
])
L.quiz([QC("To add another reason:", ["Furthermore", "In conclusion", "However"], 0), QC("To give an example:", ["For instance", "Finally", "Firstly"], 0), QC("The last part of an article:", ["a conclusion", "a title", "an introduction"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ Life Skills
L = B.lesson(8, "ls5-01-memory", "Life Skills: how to improve your memory", "58–59",
             "Memory tests: show five numbers for five seconds; repeat what you did after school yesterday in order; «Making sense of memory»: 1 What is memory? how do you remember information for a test? you use your memory, in everyday life you create new memories, keep them in your brain and recall them when you need them, e.g. the rules of the road on the way to school; 2 How do we 'make' memories? three main steps: the brain encodes information you see, hear, smell or taste into something your mind can understand, then keeps it in your short-term or long-term memory, later you can recall it; 3 Sensory memory: the earliest stage, when you first experience something, things we see for no more than half a second, things we hear for three to four seconds; 4 Short-term memory: what we are thinking about in the moment, when we pay attention to sensory memories, they usually last for twenty to thirty seconds, e.g. remembering a phone number while you write it down; 5 Long-term memory: if information is important to us it becomes part of our long-term memory, we can keep very large amounts forever; 6 Remembering isn't always easy: sometimes we don't encode the information properly (can you draw a five-JOD note?), sometimes it's hard to recall it, use mnemonics; extra heading: The effects of age on memory; "
             "glossary: sensory (connected to the five senses: sight, hearing, smell, taste and touch), recall (remember something from the past), encode (change information into a different type we can keep), short/long-term; five students' tips (listening with your teacher): Fadia, Adnan, Cody, Ruby, Husam; mnemonics: places (imagine placing things along a route or in a room you know well), chunks (phone numbers, account numbers and lists), acronyms (the first letters of the words or ideas), rhymes (I before E, except after C, but only when the sound is E), acrostics (sentences whose words start with the first letters of the ideas in the correct order); project: create mnemonics for three school subjects, present one, vote for the best five.",
             ["Explains the three stages of memory", "Knows encode, recall, sensory, short-term, long-term", "Uses five mnemonic techniques"])
L.big("لماذا تنسى رقمَ الهاتفِ بعدَ ثلاثينَ ثانية؟ وكيف تحفظُ قائمةً طويلةً بخدعةٍ صغيرة؟ مهارةُ تقويةِ الذاكرة.", "amman-library", emoji="🧠")
L.trial("Try first:", [QC("How long do short-term memories usually last?", ["20–30 seconds", "half a second", "forever"], 0)])
L.film("Making sense of memory", [
    H("مهاراتُ الحياة: كيف نقوّي الذاكرة؟", "How to improve your memory", kick="Life Skills", sub="Making sense of memory"),
    LEVELS("الدماغُ يصنعُ الذكرياتِ في ثلاثِ خطوات.", [("encode: change information into something your mind can understand", "🔐"), ("keep: in short-term or long-term memory", "🗄️"), ("recall: remember it later", "🔁")],
           stop=QC("«recall» means …", ["remember something from the past", "forget", "see"], 0)),
    SP("ثلاثُ مراحلَ للذاكرة.",
       ("Sensory · Short-term", ["Sensory: things we see – no more than half a second; things we hear – three to four seconds.", "Short-term: what we think about in the moment – usually twenty to thirty seconds (a phone number while you write it down)."]),
       ("Long-term", ["If information is important to us, it becomes part of our long-term memory.", "We can keep very large amounts of information forever."]), title="Three stages",
       stop=QC("Things we hear stay in sensory memory for …", ["three to four seconds", "half a second", "thirty seconds"], 0)),
    SL("لماذا ننسى؟",
       ["Sometimes we don't encode the information properly.", "You know what a five-JOD note looks like. But can you draw a picture of it? If you can't, you didn't encode it.", "Sometimes we find it hard to recall the information from our long-term memory.", "Fortunately, you can improve your ability to remember things. One way is to use mnemonics."], title="Remembering isn't always easy",
       stop=QC("Why can't you draw a five-JOD note?", ["You didn't encode it into your memory.", "It's too small.", "You never saw one."], 0)),
    WORDS("خمسُ حِيَلٍ للحفظ (mnemonics).",
          [("🏠", "places", "أماكن: ضعِ الأشياءَ في غرفةٍ تعرفُها"), ("🔢", "chunks", "مجموعات: لأرقامِ الهواتف والقوائم"), ("🔤", "acronyms", "اختصارات: الحروفُ الأولى"), ("🎵", "rhymes", "قوافٍ: I before E, except after C"), ("📜", "acrostics", "جملٌ تبدأُ كلماتُها بالحروفِ الأولى بالترتيب")], title="Mnemonics",
          stop=QC("Remember a phone number in groups:", ["chunks", "rhymes", "places"], 0)),
])
L.life("قبلَ الامتحان", [
    S("class", "girl", "I can't remember the order of the planets!", card=("🪐", "a list")),
    S("class", "teacher", "Use an acrostic: a sentence where each word starts with the first letter of a planet.", card=("📜", "acrostic")),
    S("class", "boy", "And I remember my dad's phone number in chunks: 079 – 555 – 1234.", card=("🔢", "chunks")),
    S("class", "teacher", "Great! Now create mnemonics for three school subjects.", stop=QC("A sentence that helps you remember things in order:", ["acrostic", "chunk", "rhyme"], 0)),
    CAREER("teacher", "مين بيدرس الدماغ والذاكرة؟ عالمُ الأعصاب: Our brain encodes, keeps and recalls information.", "amman-library", "عالمُ الأعصاب", set="class"),
])
L.level(1, [
    QM("Match the heading and the paragraph.", [("Paragraph 1", "What is memory?"), ("Paragraph 2", "How do we 'make' memories?"), ("Paragraph 3", "Sensory memory"), ("Paragraph 4", "Short-term memory"), ("Paragraph 5", "Long-term memory"), ("Paragraph 6", "Remembering isn't always easy")]),
    QC("Which heading is extra?", ["The effects of age on memory", "Sensory memory", "What is memory?"], 0),
])
L.level(2, [
    QM("Match the word and its meaning.", [("sensory", "connected to the five senses"), ("recall", "remember something from the past"), ("encode", "change information into a type we can keep"), ("long-term", "lasts for a long time")]),
    QF("Complete the Life Skills box:", "Use ___: imagine placing the things you want to remember along a route or in a room you know well.", ["places", "chunks", "rhymes"], 0),
    QF("Complete:", "Use ___: they contain the first letters of the words or ideas you need to remember.", ["acronyms", "places", "chunks"], 0),
    QF("Complete:", "Use ___: «I before E, except after C, but only when the sound is E».", ["rhymes", "acronyms", "places"], 0),
    QO("Put the three steps in order.", ["encode", "keep", "recall"]),
])
L.level(3, [
    QWRITE("Project: create a mnemonic for an important piece of information in a school subject. Say which technique you used and how it helps.", ["subject", "technique", "your mnemonic"], min=30,
           checks=[("technique", r"\b(places|chunks|acronyms?|rhymes?|acrostics?)\b")],
           model="For Science, I used an acronym to remember the colours of the rainbow: ROYGBIV – red, orange, yellow, green, blue, indigo, violet. For Maths, I remember long numbers in chunks of three. It helps because short groups are easier to recall."),
])
L.quiz([QC("The earliest stage of memory:", ["sensory memory", "long-term memory", "short-term memory"], 0), QC("Change information into a type we can keep:", ["encode", "recall", "forget"], 0), QC("Good for phone numbers:", ["chunks", "acrostics", "places"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ Culture Spot
L = B.lesson(9, "cs2-01-english-or-british", "Culture Spot: English or British?", "60–61",
             "Factfile the United Kingdom: area 242,500 km², population 69 million, countries England, Wales, Scotland and Northern Ireland, capital city London, currency pound sterling (£); England: capital London (population 9 million), flag red and white, symbol the English Rose; Wales: capital Cardiff (population 495,378), flag the Welsh Dragon, symbol the Leek; Scotland: capital Edinburgh (population 563,534), flag blue and white, symbol the Thistle; Northern Ireland: capital Belfast (population 350,000), flag red and white, symbol the Shamrock; "
             "Northern Ireland is separated from the other countries by the Irish Sea, the smallest country in the UK, around 20 percent of its 1.9 million people live in Belfast, a country of hills, mountains, lakes and a dramatic coastline (the Giant's Causeway); Wales is famous for mountains, rivers and spectacular beaches, popular for walking, mountain-biking, canoeing or surfing, population just over three million, about 538,000 people speak Welsh as well as English, 'Good morning' in Welsh is 'Bore da' (the Gower Peninsula near Swansea); Scotland: most of the UK's mountains are in the Scottish Highlands, including Ben Nevis, the highest mountain in the UK at 1,345 metres, the only place in the UK where you can go skiing, famous for its beautiful lochs, 790 islands around its coast but only around 93 are populated; England: mountains in the north, low hills or flat land in the rest, part of the island of Great Britain, never more than seventy miles from the sea, London welcomed around twenty million visitors from other countries in 2023, historic cities Oxford, Cambridge, York, Bath (the Roman Baths) and Stratford-upon-Avon, where Shakespeare was born; Reflect: compare Jordan to the UK; prepare a Factfile about Jordan.",
             ["Names the four countries of the UK, their capitals and symbols", "Finds facts about the geography of the UK", "Prepares a factfile about Jordan"])
L.big("هل كلُّ بريطانيٍّ إنجليزيّ؟ لا! المملكةُ المتّحدةُ أربعُ دولٍ لكلٍّ منها عاصمةٌ وعَلَمٌ ورمز.", None, emoji="🇬🇧")
L.trial("Try first:", [QC("How many countries are there in the United Kingdom?", ["four", "two", "six"], 0)])
L.film("English or British?", [
    H("ركنُ الثقافة: إنجليزيّ أم بريطانيّ؟", "English or British?", kick="Culture Spot", sub="The United Kingdom"),
    SL("بطاقةُ حقائقِ المملكةِ المتّحدة.",
       ["AREA: 242,500 km²", "POPULATION: 69 million", "COUNTRIES: England, Wales, Scotland and Northern Ireland", "CAPITAL CITY: London", "CURRENCY: pound sterling (£)"], title="Factfile: the UK",
       stop=QC("Which currency do they use in the UK?", ["pound sterling", "dollar", "euro"], 0)),
    SP("العواصمُ والرموز.",
       ("England · Wales", ["England: London (9 million), red and white flag, the English Rose 🌹", "Wales: Cardiff (495,378), the Welsh Dragon flag, the Leek"]),
       ("Scotland · Northern Ireland", ["Scotland: Edinburgh (563,534), blue and white flag, the Thistle", "Northern Ireland: Belfast (350,000), red and white flag, the Shamrock ☘️"]), title="Capitals and symbols",
       stop=QC("The capital of Wales is …", ["Cardiff", "Belfast", "Edinburgh"], 0)),
    EPAGE("أيرلندا الشماليّة وويلز.",
          ["Northern Ireland is separated from the other countries in the UK by the Irish Sea. It is the smallest country in the UK and around 20 percent of its 1.9 million people live in Belfast. It is a country of hills, mountains, lakes and a dramatic coastline.", "Wales is famous for its mountains, rivers and spectacular beaches and is a popular destination for walking, mountain-biking, canoeing or surfing. About 538,000 people speak Welsh, as well as English. The Welsh for 'Good morning' is 'Bore da'."],
          title="Northern Ireland · Wales", hl=["smallest country", "Bore da"],
          stop=QTF("Wales is a good place to go for activity holidays.", True)),
    EPAGE("اسكتلندا وإنجلترا.",
          ["Most of the UK's mountains are in the Scottish Highlands, including Ben Nevis, the highest mountain in the UK at 1,345 metres. Scotland is the only place in the UK where you can go skiing. There are 790 islands around its coast, but only around 93 are populated!", "England is part of the island of Great Britain and you are never more than seventy miles from the sea. London welcomed around twenty million visitors from other countries in 2023. Tourists also visit Oxford, Cambridge, York, Bath and Stratford-upon-Avon, where Shakespeare was born."],
          title="Scotland · England", hl=["Ben Nevis", "1,345 metres", "Stratford-upon-Avon"],
          stop=QTF("Shakespeare was born in London.", False)),
])
L.life("نقارنُ الأردنَّ ببريطانيا", [
    S("class", "teacher", "Let's compare Jordan to the UK. Which is the highest mountain in Jordan?", card=("🏔️", "the highest mountain")),
    S("class", "boy", "Jabal Umm ad Dami, near Wadi Rum! In the UK it's Ben Nevis.", card=("🇯🇴", "Jordan")),
    S("class", "girl", "Tourists in Jordan visit Petra, Jerash, the Dead Sea and Aqaba.", card=("🏛️", "tourist places")),
    S("class", "teacher", "Great! Now let's prepare a Factfile about Jordan with photos.", stop=QC("A Factfile has the area, the population, the capital and …", ["the currency", "a story", "a poem"], 0)),
    CAREER("teacher", "مين بيعرّف السيّاح على بلده؟ الدليلُ السياحيّ: Welcome to Jordan! Our capital city is Amman.", "petra-treasury", "الدليلُ السياحيّ", set="class"),
])
L.level(1, [
    QM("Match the country and its capital.", [("England", "London"), ("Wales", "Cardiff"), ("Scotland", "Edinburgh"), ("Northern Ireland", "Belfast")]),
    QM("Match the country and its symbol.", [("England", "the English Rose"), ("Wales", "the Leek"), ("Scotland", "the Thistle"), ("Northern Ireland", "the Shamrock")]),
])
L.level(2, [
    QTF("You can swim in lakes or the sea in Northern Ireland.", True),
    QTF("Scotland is the only place in the UK where you can go skiing.", True),
    QC("The highest mountain in the UK:", ["Ben Nevis (1,345 m)", "Snowdon", "the Giant's Causeway"], 0),
    QC("The smallest country in the UK:", ["Northern Ireland", "Wales", "Scotland"], 0),
    QC("How many people live in the UK?", ["69 million", "9 million", "1.9 million"], 0),
    QC("'Good morning' in Welsh:", ["Bore da", "Bonjour", "Sabah al-khair"], 0),
])
L.level(3, [
    QWRITE("Prepare a short Factfile about Jordan: area, population, capital city, currency, the highest mountain and popular places for tourists. Then say which country in the UK you would most like to visit and why.", ["Jordan factfile", "UK country"], min=40,
           checks=[("capital", r"\bAmman\b"), ("currency", r"\b(dinar|JOD)\b"), ("because", r"\bbecause\b")],
           model="FACTFILE JORDAN: CAPITAL CITY: Amman. CURRENCY: Jordanian dinar (JOD). HIGHEST MOUNTAIN: Jabal Umm ad Dami. TOURIST PLACES: Petra, Jerash, Wadi Rum, the Dead Sea and Aqaba. I would most like to visit Scotland because I want to see the mountains and go skiing."),
])
L.quiz([QC("Wales's flag shows a …", ["dragon", "rose", "thistle"], 0), QC("Northern Ireland is separated by the …", ["Irish Sea", "Red Sea", "Dead Sea"], 0), QC("Shakespeare was born in …", ["Stratford-upon-Avon", "London", "Bath"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ Literature Spot
L = B.lesson(10, "lit2-01-moby-dick", "Literature Spot: Moby Dick", "62–63",
             "Books where a main character is an animal: Black Beauty, The Call of the Wild, Moby Dick; why read classic novels?; «Moby Dick» by Herman Melville: one morning Captain Ahab asked to talk to us, we quickly went to the deck and waited patiently until he showed us a gold coin, 'I am looking for a white whale, it is huge with a twisted mouth and three holes in one of its fins, the first person to see that whale will get this coin', Tashtego, Daggoo and Queequeg looked at each other in surprise, they all seemed to know something about the white whale, 'is that the white whale that people call Moby Dick?', 'That whale took away my leg and left me as I am now, I'll travel around the world until I find Moby Dick and then we'll kill the whale, will you help me? I think that you all look incredibly strong and brave', 'Yes, yes!' we all shouted excitedly; 'But Captain Ahab,' said Starbuck nervously, 'I am sure the whale only hurt you because it was frightened, to take revenge on an animal is wrong!', 'No! I don't like that terrible whale because it took my leg, I will take my revenge'; only Starbuck stood away from the crowd, he looked shocked, he said quietly 'This is not right', we all ignored Starbuck and cheered Captain Ahab, 'Goodbye, Moby Dick!' we cried cheerfully, Ahab's revenge was also our revenge; "
             "glossary: deck (the top, open floor of a ship), twisted (not in its normal shape, bent), fins (parts of sea animals like arms that they use to swim), revenge (hurting someone because they have hurt you), ignore (not listen to or notice); adverbs: quickly, patiently, excitedly, nervously, incredibly, quietly, cheerfully; From page to life: Moby Dick was written in 1851, many TV adaptations, some cartoons for children with events changed; Reflect (Values): why do we now protect animals such as whales rather than hunt them? sharks, snakes, lions, tigers, spiders, bears, elephants, crocodiles; writing task: imagine you are Starbuck and write a letter to a friend.",
             ["Understands an extract from a classic novel", "Uses the adverbs from the story", "Talks about protecting animals"])
L.big("قبطانٌ فقدَ ساقَه، وحوتٌ أبيضُ ضخم، وبحّارٌ واحدٌ يقول: «هذا ليس صواباً». موبي ديك، روايةٌ كلاسيكيّةٌ من عام 1851.", "turner-seascape", emoji="🐋")
L.trial("Try first:", [QC("Moby Dick is a …", ["white whale", "black horse", "wild dog"], 0)])
L.film("Moby Dick", [
    H("ركنُ الأدب: موبي ديك، لهيرمان ميلفل.", "Moby Dick", kick="Literature Spot", sub="By Herman Melville"),
    TALE("على سطحِ السفينة، القبطانُ آهاب يرفعُ قطعةً ذهبيّة.", "sea",
         [("⛵", 50, 55, "float", 1.6), ("🪙", 50, 25, "glow", 0.9), ("🐋", 85, 80, "swim", 1.3, (20, 80))],
         cap="The gold coin"),
    EPAGE("القبطانُ يتكلّم.",
          ["One morning, Captain Ahab asked to talk to us. We quickly went to the deck and waited patiently until he showed us a gold coin.", "'I am looking for a white whale. It is huge with a twisted mouth and three holes in one of its fins. The first person to see that whale will get this coin.'", "Tashtego, Daggoo and Queequeg looked at each other in surprise. They all seemed to know something about the white whale."],
          title="The white whale", hl=["quickly", "patiently", "huge", "twisted"],
          stop=QC("Who will get the coin?", ["the first person to see the whale", "all the men", "Starbuck"], 0)),
    EPAGE("لماذا يريدُ آهاب الحوت؟",
          ["'That whale took away my leg and left me as I am now,' shouted the captain. 'I'll travel around the world until I find Moby Dick. And then we'll kill the whale. Will you help me? I think that you all look incredibly strong and brave.'", "'Yes, yes!' we all shouted excitedly.", "'But Captain Ahab,' said Starbuck nervously. 'I am sure the whale only hurt you because it was frightened. To take revenge on an animal is wrong!'"],
          title="Revenge", hl=["incredibly strong and brave", "excitedly", "nervously", "revenge"],
          stop=QTF("Starbuck wants to take revenge on Moby Dick.", False)),
    EPAGE("النهاية.",
          ["Only Starbuck stood away from the crowd. He looked shocked. He said quietly, 'This is not right.'", "We all ignored Starbuck and cheered Captain Ahab.", "'Goodbye, Moby Dick!' we cried cheerfully. We were all going to take revenge on Moby Dick. Ahab's revenge was also our revenge."],
          title="Starbuck", hl=["quietly", "ignored", "cheerfully"],
          stop=QC("What did the men do when Starbuck spoke?", ["They ignored him.", "They agreed with him.", "They left the ship."], 0)),
    WORDS("المسرد.",
          [("🚢", "deck", "سطحُ السفينة"), ("🌀", "twisted", "ملتوٍ"), ("🐟", "fins", "زعانف"), ("😠", "revenge", "انتقام"), ("🙉", "ignore", "يتجاهل")], title="Glossary"),
    SL("ظروفُ الحالِ في القصّة.",
       ["quickly – بسرعة", "patiently – بصبر", "excitedly – بحماس", "nervously – بتوتّر", "incredibly – بشكلٍ لا يُصدَّق", "quietly – بهدوء", "cheerfully – بمرح"], title="Adverbs",
       stop=QC("Starbuck said «This is not right» …", ["quietly", "excitedly", "cheerfully"], 0)),
])
L.life("نحمي الحيتانَ اليوم", [
    S("class", "teacher", "Why do we now protect animals such as whales, rather than hunt them?", card=("🐋", "protect")),
    S("class", "girl", "Because there aren't many whales now. And they're part of the ocean's life.", card=("🌊", "because")),
    S("class", "boy", "I think Starbuck was right. To take revenge on an animal is wrong.", card=("⚖️", "Starbuck")),
    S("class", "teacher", "Good! Should we protect sharks and snakes too?", stop=QC("Who disagreed with Captain Ahab?", ["Starbuck", "Tashtego", "Queequeg"], 0)),
    CAREER("teacher", "مين بيحمي الحيوانات المهدّدة بالانقراض؟ باحثُ حمايةِ الحياةِ البرّيّة: We protect whales, not hunt them.", "sea-turtle", "باحثٌ في حمايةِ الحياةِ البرّيّة", set="class"),
])
L.level(1, [
    QM("Match the word and the meaning.", [("deck", "the top, open floor of a ship"), ("twisted", "bent, not straight"), ("fins", "parts of sea animals used to swim"), ("revenge", "hurting someone because they hurt you"), ("ignore", "not listen to or notice")]),
    QC("Adjectives for the men who want to help Ahab:", ["incredibly strong and brave", "weak and frightened", "slim and tired"], 0),
])
L.level(2, [
    QTF("The men on the boat will all get money when they see the whale.", False),
    QTF("Captain Ahab does not like the whale because it took away his leg.", True),
    QTF("Starbuck wants to take revenge on Moby Dick.", False),
    "Choose the correct adverb.",
    QF("Choose:", "I always help my parents ___ when they ask me.", ["cheerfully", "nervously"], 0),
    QF("Choose:", "I think it's ___ difficult to learn a new language.", ["incredibly", "quietly"], 0),
    QF("Choose:", "I study ___ at home before an exam.", ["quietly", "excitedly"], 0),
    QN("In what year was Moby Dick written?", 1851),
])
L.level(3, [
    QWRITE("Imagine you are Starbuck. Write a letter to a friend about your life on the boat and describe what happened when Captain Ahab spoke about Moby Dick.", ["life on the boat", "Ahab's speech", "your feelings"], min=60,
           checks=[("adverb", r"\b(quickly|patiently|excitedly|nervously|incredibly|quietly|cheerfully)\b"), ("revenge", r"\brevenge\b")],
           model="Dear Ishmael,\nLife on the boat is hard. We work all day on the deck. Yesterday morning, Captain Ahab showed us a gold coin and told us about Moby Dick, the white whale that took his leg. All the men shouted excitedly. I said nervously that taking revenge on an animal is wrong, but they ignored me. I am worried about our journey.\nBest wishes,\nStarbuck"),
])
L.quiz([QC("Moby Dick has three holes in one of its …", ["fins", "teeth", "eyes"], 0), QC("Who wrote Moby Dick?", ["Herman Melville", "Shakespeare", "Jules Verne"], 0), QC("«ignore» = …", ["not listen to", "cheer", "help"], 0)])
L.save()
