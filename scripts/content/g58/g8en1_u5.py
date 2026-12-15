"""Grade 8 English (Jordan High Note), semester 1 · Unit 5 «Appearances» (Student's Book pp 48–61).
1A Vocabulary and grammar: «Inspiring people», Past Simple of to be and can, Past Simple affirmative, -ed endings, personality adjectives.
2A Vocabulary: clothes, appearance, the order of adjectives.
3A Speaking: shopping for clothes.
4A Grammar: Past Simple negative and questions (Maha and Grandma's photo album).
5A Listening and vocabulary: clothes and the environment, finding specific information.
6A Reading and vocabulary: «Family lookalikes», genes, look like / similar to / different from / identical.
7A Writing: an informal email about a new friend.
Culture Spot: food from around the world (pp 58–59). Literature Spot: Journey to the Centre of the Earth (pp 60–61)."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from en import *
from sci import LEVELS, DEF

B = Book(8, "english", 1, lang="en")
B.unit(5, "Appearances")

# ------------------------------------------------------------------------------------------------ 1A
L = B.lesson(1, "u5-01-heroes-past-simple", "Vocabulary and Grammar: inspiring people, Past Simple", "48–49",
             "«Inspiring people»: readers write about their heroes when they were kids; Husam from Mafraq: when he was four there was a fire in his house, his parents couldn't reach him, his neighbour Sultan, a firefighter, climbed a ladder and saved him; Sultan was brave, creative and full of good ideas, he could write poems and ski; Lubna from Ma'an: on her first day at a new school she went into the wrong classroom and felt embarrassed, Mrs Alhalawani came in and welcomed her, she was helpful, easy-going and funny, taught Lubna to believe in herself, Lubna studied hard and got good results; Past Simple of to be (was/were, wasn't/weren't, Was he …? Were they …?) and can (could/couldn't for ability in the past); "
             "Ghada text (was, weren't, was, couldn't, could, wasn't, was); Past Simple affirmative for things that started and finished in the past: regular verbs + -ed (watched, started), irregular verbs (went, felt, came); time expressions (last week/night/year/month, yesterday, two minutes/five days/30 years ago, in 1950/April/the 1990s); regular and irregular forms (asked, came, climbed, did, encouraged, felt, got, went, saved, studied, taught, welcomed); Grandad's story (came, was, studied, got, did, went to the South Pole in 2004 to make a documentary); pronunciation of -ed: /t/ asked, pushed, stopped, watched; /d/ cried, died, saved, described; /ɪd/ decided, ended, shouted, started; personality adjectives: funny, brave, creative, easy-going, helpful, confident; talk about people you know.",
             ["Uses was/were and could/couldn't for the past", "Forms the Past Simple of regular and irregular verbs and says -ed as /t/, /d/ or /ɪd/", "Describes people with six personality adjectives"])
L.big("جارٌ إطفائيٌّ صعدَ سُلّماً وأنقذَ طفلاً من حريق، ومعلّمةٌ علّمت تلميذتَها أن تثقَ بنفسِها. أبطالٌ حقيقيّون… وقصصُهم بالماضي البسيط.", None, emoji="🦸")
L.trial("Try first:", [QC("When I ___ four, there ___ a fire in my house.", ["was / was", "were / were", "am / is"], 0)])
L.film("Inspiring people", [
    H("الوحدةُ الخامسة: Appearances، المظهر. نبدأُ بقصصِ أبطال، والماضي البسيط.", "Appearances", kick="Unit 5", sub="Inspiring people"),
    EPAGE("حسام من المفرق يكتبُ عن جارِه سلطان.",
          ["When I was four, there was a fire in my house. I was in bed upstairs and my parents couldn't reach me.", "Fortunately, our neighbour Sultan was a firefighter. He climbed a ladder and saved me. He was so brave!", "He was creative and full of good ideas. He could write poems, ski and lots more.", "Unfortunately, he doesn't live here now. I miss him."], title="Husam, Mafraq", hl=["was", "couldn't", "climbed", "saved", "brave", "creative", "could"],
          stop=QC("Why was Sultan a hero?", ["He saved Husam from a fire.", "He taught Husam to ski.", "He was a teacher."], 0)),
    EPAGE("لبنى من معان تكتبُ عن معلّمتِها.",
          ["On my first day at my new school, I went into the wrong classroom. I felt really embarrassed.", "But then a teacher came into the room and welcomed me. The teacher's name was Mrs Alhalawani.", "She was always very helpful. I wasn't confident. But Mrs Alhalawani taught me to believe in myself.", "I studied hard and got good results. She was easy-going and funny."], title="Lubna, Ma'an", hl=["went", "felt", "came", "welcomed", "helpful", "wasn't confident", "taught", "easy-going", "funny"]),
    SP("الماضي من be ومن can.",
       ("to be", ["+ I was happy. We were brave.", "− It wasn't funny. You weren't helpful.", "? Was he brave? Yes, he was./No, he wasn't.", "? Were they confident? Yes, they were."]),
       ("can → could (ability)", ["+ We could draw very well.", "− I couldn't dance.", "? Could they sing?", "Yes, they could./No, they couldn't."]), title="was/were · could",
       stop=QC("We ___ the same age.", ["were", "was", "could"], 0)),
    VFORM("الماضي البسيطُ لما بدأ وانتهى في الماضي. المنتظمُ نضيفُ إليه ed، والشاذُّ له شكلٌ خاصّ يُحفَظ.",
          [("watch", "watched", "📺"), ("start", "started", "🏁"), ("study", "studied", "📖", "/y→ied/"), ("go", "went", "🚶", "/irregular/"), ("feel", "felt", "💭", "/irregular/"), ("teach", "taught", "👩‍🏫", "/irregular/")], title="Past Simple: affirmative",
          stop=QC("come → ?", ["came", "comed", "comes"], 0)),
    SL("كلماتُ الوقتِ مع الماضي البسيط.",
       ["last week / last night / last year / last month", "yesterday", "two minutes ago / five days ago / 30 years ago", "in 1950 / in April / in the 1990s"], title="Time expressions"),
    SP("النطق: ed تُلفظُ بثلاثِ طرق.",
       ("/t/ · /d/", ["/t/: asked, pushed, stopped, watched", "/d/: cried, died, saved, described"]),
       ("/ɪd/ (after t or d)", ["decided, ended", "shouted, started"]), title="-ed pronunciation",
       stop=QC("«started» ends in …", ["/ɪd/", "/t/", "/d/"], 0)),
    WORDS("صفاتُ الشخصيّة من النصّين.",
          [("😂", "funny", "مضحك"), ("🦁", "brave", "شجاع"), ("🎨", "creative", "مبدع"), ("😌", "easy-going", "هادئٌ متسامح"), ("🤝", "helpful", "متعاون"), ("💪", "confident", "واثقٌ بنفسِه")], title="Personality adjectives"),
])
L.life("بطلي", [
    S("home", "girl", "Who was your hero when you were a kid, Dad?", card=("🦸", "your hero")),
    S("home", "dad", "My grandad. He was a farmer, and he was so brave and helpful.", card=("👴", "brave · helpful")),
    S("home", "dad", "He couldn't read, but he could tell amazing stories!", card=("📖", "couldn't · could")),
    S("home", "girl", "My hero is my Maths teacher. She's funny and she taught me to be confident.", p="girl:happy", card=("👩‍🏫", "taught")),
    S("home", "dad", "That's lovely. Did you tell her?", stop=QC("Past of «teach»:", ["taught", "teached", "teachd"], 0)),
    CAREER("dad", "مين بينقذ الناس من الحرايق؟ الإطفائي: He climbed a ladder and saved me.", "wildfire", "الإطفائيّ", set="home"),
])
L.level(1, [
    QBINS("Regular or irregular?", [("Regular", "➕ed"), ("Irregular", "⭐")], [("asked", 0), ("climbed", 0), ("encouraged", 0), ("saved", 0), ("studied", 0), ("welcomed", 0), ("came", 1), ("did", 1), ("felt", 1), ("got", 1), ("went", 1), ("taught", 1)]),
    QBINS("How do we say -ed?", [("/t/", ""), ("/d/", ""), ("/ɪd/", "")], [("asked", 0), ("pushed", 0), ("stopped", 0), ("watched", 0), ("cried", 1), ("died", 1), ("saved", 1), ("described", 1), ("decided", 2), ("ended", 2), ("shouted", 2), ("started", 2)]),
])
L.level(2, [
    "Complete with could, was or were.",
    QF("Complete:", "My neighbour Ghada was my hero when I ___ little.", ["was", "were", "could"], 0),
    QF("Complete:", "We ___ the same age.", ["weren't", "wasn't", "couldn't"], 0),
    QF("Complete:", "She ___ two years older than me.", ["was", "were", "could"], 0),
    QF("Complete:", "I ___ do all the things she ___ do", ["couldn't / could", "could / couldn't", "wasn't / was"], 0),
    QF("Complete:", "because I ___ big and strong like her, but she ___ always helpful.", ["wasn't / was", "weren't / were", "couldn't / could"], 0),
    "Grandad's story.",
    QF("Complete:", "My grandad ___ from a small town. He ___ Geography.", ["came / studied", "come / study", "comed / studyed"], 0),
    QF("Complete:", "After university he ___ a job at a television station.", ["got", "getted", "gets"], 0),
    QF("Complete:", "In 2004, he ___ to the South Pole to make a documentary.", ["went", "goed", "gone"], 0),
    QM("Match the adjective and the sentence.", [("funny", "He makes me laugh."), ("brave", "She's afraid of nothing."), ("creative", "She has a lot of imagination."), ("easy-going", "I'm relaxed and calm."), ("helpful", "She always does things for other people."), ("confident", "He believes in himself.")]),
])
L.level(3, [
    QWRITE("Write about a hero from your childhood. Who were they? What could they do? What did they do for you?", ["who", "could", "what they did", "two adjectives"], min=40,
           checks=[("was/were", r"\b(was|were)\b"), ("could", r"\bcould"), ("an adjective", r"\b(funny|brave|creative|easy-going|helpful|confident|kind)\b")],
           model="When I was seven, my hero was my uncle Omar. He was a doctor and he was very brave and helpful. He could speak three languages and he could play the oud. One day I fell and hurt my arm. He took me to the hospital and stayed with me. I was frightened, but he was funny and I felt better."),
])
L.quiz([QC("Past of «go»:", ["went", "goed", "gone"], 0), QC("We use ___ for ability in the past.", ["could", "was", "were"], 0), QC("She makes everyone laugh. She's …", ["funny", "brave", "confident"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 2A
L = B.lesson(2, "u5-02-appearance-clothes", "Vocabulary: appearance and clothes", "50",
             "Clothes: boots, cardigan, coat, dress, hat, jacket, jeans, jumper, shirt, shoes, skirt, socks, T-shirt, top, tracksuit bottoms, tracksuit top, trainers, trousers (also scarf); descriptions: Alia is quite short and slim, long straight red hair, green eyes, wearing a blue hat and a green scarf; Muna has medium-length, wavy brown hair and a nice smile; Fadi is tall and well-built, short black hair and a beard; the appearance map: general (opinion: nice smile; age: young, middle-aged, old), body (height: short, tall; build: thin, slim, well-built), face (eyes: blue, grey, green, brown; other: beard), hair (colour: dark, fair, grey, white, blond(e), red, brown, black; type: curly, straight, wavy; length: bald, short, medium-length, long); "
             "Watch Out!: the order of adjectives: opinion, length/size, age, type, colour, noun (lovely big blue eyes, curly black hair, a tall young man); describe people (Amer is slim and quite tall. He's got short dark hair and brown eyes. He's wearing a grey tracksuit top.); reflect: is it important to be positive when talking about other people's appearance or personality?",
             ["Names eighteen items of clothing", "Describes height, build, face and hair", "Puts adjectives in the right order and speaks kindly about others"])
L.big("طويلٌ أم قصير؟ شعرٌ مجعّدٌ أم ناعم؟ وماذا يلبس؟ صِفْ شخصاً بالإنجليزيّة حتّى يعرفَه صديقُك من بينِ الجميع.", None, emoji="👕")
L.trial("Try first:", [QC("Which order is correct?", ["long black hair", "black long hair", "hair long black"], 0)])
L.film("What do they look like?", [
    H("نتعلّمُ أسماءَ الملابس، وكلماتِ وصفِ المظهر، وترتيبَ الصفات.", "Appearance and clothes", kick="Lesson 2A", sub="Vocabulary"),
    WORDS("الملابس، الجزءُ الأوّل.",
          [("🥾", "boots", "جزمة"), ("🧥", "cardigan", "سترةٌ صوفيّة بأزرار"), ("🧥", "coat", "معطف"), ("👗", "dress", "فستان"), ("👒", "hat", "قبّعة"), ("🧥", "jacket", "جاكيت"), ("👖", "jeans", "جينز"), ("🧶", "jumper", "كنزةٌ صوفيّة"), ("👔", "shirt", "قميص")], title="Clothes 1"),
    WORDS("الملابس، الجزءُ الثاني.",
          [("👞", "shoes", "حذاء"), ("👗", "skirt", "تنّورة"), ("🧦", "socks", "جوارب"), ("👕", "T-shirt", "تي شيرت"), ("👚", "top", "بلوزة"), ("🩳", "tracksuit bottoms", "بنطالُ رياضة"), ("🏃", "tracksuit top", "سترةُ رياضة"), ("👟", "trainers", "حذاءٌ رياضيّ"), ("👖", "trousers", "بنطال")], title="Clothes 2",
          stop=QC("You wear ___ on your feet for sport.", ["trainers", "a jumper", "a hat"], 0)),
    EPAGE("ثلاثةُ أوصافٍ من الكتاب.",
          ["Alia is quite short and slim. She has got long, straight red hair and green eyes. She's wearing a blue hat and a green scarf.", "Muna has got medium-length, wavy brown hair and she's got a nice smile.", "Fadi is tall and well-built. He has got short black hair and a beard."], title="Descriptions", hl=["short and slim", "long, straight red hair", "medium-length, wavy", "tall and well-built", "beard"]),
    SP("خريطةُ المظهر.",
       ("Body · General", ["Height: short, tall", "Build: thin, slim, well-built", "Age: young, middle-aged, old", "Opinion: nice smile"]),
       ("Face · Hair", ["Eyes: blue, grey, green, brown · Other: beard", "Hair colour: dark, fair, grey, white, blond(e), red", "Type: curly, straight, wavy", "Length: bald, short, medium-length, long"]), title="Appearance map",
       stop=QC("Fadi is strong and big. He's …", ["well-built", "slim", "bald"], 0)),
    LEVELS("ترتيبُ الصفات: الرأي، ثمّ الطولُ أو الحجم، ثمّ العمر، ثمّ النوع، ثمّ اللون، ثمّ الاسم.",
           [("opinion: nice, lovely", "1️⃣"), ("length/size: short, tall, big", "2️⃣"), ("age: young", "3️⃣"), ("type: curly", "4️⃣"), ("colour: brown", "5️⃣"), ("noun: hair, woman", "6️⃣")], stop=QC("Alia has got ___ eyes.", ["lovely big blue", "blue big lovely", "big lovely blue"], 0)),
])
L.life("مين هو؟", [
    S("class", "girl", "Guess who! He's tall and slim. He's got short curly black hair.", card=("🤔", "Guess who!")),
    S("class", "boy", "Is he wearing a grey tracksuit top?", card=("🏃", "tracksuit top")),
    S("class", "girl", "No, he's wearing a blue shirt and jeans. And he's got a nice smile.", card=("😊", "a nice smile")),
    S("class", "boy", "It's Sami! 😄", p="boy:happy", card=("✅", "Sami")),
    S("class", "teacher", "Good! And remember: always say kind things about people.", stop=QC("Is it important to be positive about people's appearance?", ["Yes, kind words don't hurt anyone.", "No, it doesn't matter."], 0)),
    CAREER("teacher", "مين بيوصف الملابس ويختارها للممثلين؟ مصمّم الأزياء المسرحية: He's wearing a long black coat.", "roman-theatre", "مصمّمُ الأزياء"),
])
L.level(1, [
    QM("Match the clothes and the pictures.", [("🧦", "socks"), ("👒", "hat"), ("👗", "dress"), ("👟", "trainers"), ("🧥", "coat"), ("👖", "jeans")]),
    QBINS("Where does the word go on the map?", [("Height", ""), ("Build", ""), ("Hair type", ""), ("Hair length", "")], [("tall", 0), ("short", 0), ("slim", 1), ("well-built", 1), ("thin", 1), ("curly", 2), ("straight", 2), ("wavy", 2), ("bald", 3), ("medium-length", 3), ("long", 3)]),
])
L.level(2, [
    "Put the words in the correct order.",
    QF("Choose:", "Alia has got ___.", ["lovely big blue eyes", "big blue lovely eyes", "blue lovely big eyes"], 0),
    QF("Choose:", "Zaid has got ___.", ["curly black hair", "black curly hair", "hair curly black"], 0),
    QF("Choose:", "Habib is a ___.", ["tall young man", "young tall man", "man tall young"], 0),
    QTF("Muna has got medium-length, wavy brown hair.", True),
    QTF("Fadi has got long blond hair.", False),
])
L.level(3, [
    QWRITE("Describe someone in your family or a friend: height, build, hair, eyes and what they're wearing today.", ["height and build", "hair", "eyes", "clothes"], min=30,
           checks=[("has got", r"(has got|'s got|have got|’s got)"), ("wearing", r"wearing")],
           model="My brother Yazan is tall and slim. He's got short straight dark hair and brown eyes. Today he's wearing a white T-shirt, black tracksuit bottoms and trainers."),
])
L.quiz([QC("A man with no hair is …", ["bald", "curly", "fair"], 0), QC("Order: opinion, size, ___, type, colour.", ["age", "noun", "build"], 0), QC("You wear a ___ in cold weather.", ["coat", "T-shirt", "skirt"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 3A
L = B.lesson(3, "u5-03-shopping-clothes", "Speaking: shopping for clothes", "51",
             "Adel and Hani in a clothes shop: Hani is just looking; Adel is looking for a green T-shirt, he's medium, he tries on jeans and a T-shirt in the changing rooms; the jeans are great but the shop hasn't got the T-shirt in a small; Hani likes a T-shirt but then decides it doesn't look right because he doesn't like the colour; Adel pays for the jeans; dialogue gaps (help, looking, for, size, on, rooms, Do, suit, perfect, look); Speaking box: sales assistants say Can I help you? Do you need any help? What size are you? The changing rooms are (over there). Does it/Do they fit?; customers say Yes, please. I'm looking for … No, thanks. I'm just looking. Small/Medium/Large. Can I try this/these on? Yes, it's/they're perfect. Have you got this (T-shirt) in a small/medium/large? Does it/Do they suit me? No, it doesn't look right; "
             "order the conversation about a blue jacket (d, j, e, f, a, h, b, g, c, i); practise with an item you want to buy; role play.",
             ["Follows a conversation in a clothes shop", "Uses the sales assistant's phrases", "Asks about size, trying on and whether clothes fit and suit"])
L.big("في محلِّ الملابس: «I'm just looking»، أو تطلبُ مقاساً، أو تجرّبُ القطعة. ماذا تقولُ بالإنجليزيّة؟", None, emoji="🛍️")
L.trial("Try first:", [QC("Can I try these ___?", ["on", "in", "at"], 0)])
L.film("In a clothes shop", [
    H("درسُ محادثة: التسوّقُ للملابس. عادل وهاني في المحلّ.", "Shopping for clothes", kick="Lesson 3A", sub="Speaking"),
    CHAT("البائعُ يرحّب: هاني يتفرّجُ فقط، وعادل يبحثُ عن تي شيرت أخضر.",
         [("🧑‍💼", "Hello. Can I help you?", True), ("🧑", "No, thanks. I'm just looking."), ("👦", "Um. Yes, please. I'm looking for a green T-shirt."), ("🧑‍💼", "OK. There are some here. What size are you?", True), ("👦", "Medium.")], title="Can I help you?"),
    CHAT("عادل يجرّبُ الملابس.",
         [("👦", "Can I try these on?"), ("🧑‍💼", "Of course. The changing rooms are over there.", True), ("🧑‍💼", "Do they fit?", True), ("👦", "The jeans are great. But have you got this T-shirt in a small?"), ("🧑‍💼", "Sorry. No.", True)], title="The changing rooms",
         stop=QC("What does Adel decide to buy?", ["the jeans", "the T-shirt", "nothing"], 0)),
    CHAT("وهاني؟",
         [("👦", "Hani? Are you ready to go?"), ("🧑", "I'm ready. I like this T-shirt. Does it suit me?", True), ("👦", "Yes, it's perfect. Can we go?"), ("🧑", "No, it doesn't look right. I don't like the colour.", True), ("👦", "OK. I need to pay for these jeans.")], title="Does it suit me?",
         stop=QC("Why doesn't Hani buy the T-shirt?", ["He doesn't like the colour.", "It's too small.", "It's expensive."], 0)),
    SP("صندوقُ المحادثة.",
       ("Sales assistants", ["Can I help you? Do you need any help?", "What size are you?", "The changing rooms are over there.", "Does it / Do they fit?"]),
       ("Customers", ["Yes, please. I'm looking for … / No, thanks. I'm just looking.", "Small / Medium / Large. Can I try this/these on?", "Have you got this T-shirt in a small?", "Does it suit me? Yes, it's perfect. / No, it doesn't look right."]), title="Shopping for clothes"),
    SENT("الفرق: fit عن المقاس، وsuit عن الشكلِ واللونِ عليك.",
         [("Does it fit? (the right size)", ["fit"], "المقاسُ مناسب؟", "📏"), ("Does it suit me? (looks good on me)", ["suit"], "يليقُ بي؟", "🪞")], title="fit or suit?",
         stop=QC("The jacket is too big. It doesn't …", ["fit", "suit", "look"], 0)),
])
L.life("محل بالعبدلي", [
    S("market", "seller", "Hi. Do you need any help?", card=("🧑‍💼", "any help?")),
    S("market", "girl", "Yes, please. I'm looking for a blue jacket.", card=("🧥", "a blue jacket")),
    S("market", "seller", "What size are you?", card=("📏", "size")),
    S("market", "girl", "Small. Can I try it on? … Does it suit me, Mum?", p="girl:think", card=("🪞", "suit me?")),
    S("market", "mom", "Yes, it's perfect!", stop=QC("A customer who doesn't want help says:", ["No, thanks. I'm just looking.", "What size are you?", "The changing rooms are over there."], 0)),
    CAREER("seller", "مين بيساعد الزباين يختاروا ملابسهم؟ مستشار الأزياء: This colour really suits you.", "city-mall", "مستشارُ الأزياء", set="market"),
])
L.level(1, [
    QBINS("Who says it?", [("Assistant", "🧑‍💼"), ("Customer", "🙂")], [("Can I help you?", 0), ("What size are you?", 0), ("The changing rooms are over there.", 0), ("I'm just looking.", 1), ("Can I try these on?", 1), ("Does it suit me?", 1)]),
    QTF("The shop has the T-shirt in a small.", False),
    QTF("Hani doesn't like the colour of the T-shirt.", True),
])
L.level(2, [
    "Complete the dialogue.",
    QF("Complete:", "No, thanks. I'm just ___.", ["looking", "seeing", "watching"], 0),
    QF("Complete:", "I'm looking ___ a green T-shirt.", ["for", "at", "on"], 0),
    QF("Complete:", "What ___ are you?", ["size", "colour", "type"], 0),
    QF("Complete:", "The changing ___ are over there.", ["rooms", "places", "doors"], 0),
    QF("Complete:", "___ they fit?", ["Do", "Does", "Are"], 0),
    QF("Complete:", "No, it doesn't ___ right.", ["look", "fit", "suit"], 0),
    QO("Put the conversation in order.", ["Hi. Can I help you?", "Yes, please. I'm looking for a blue jacket.", "OK. We have three different ones. What size are you?", "Medium, please.", "Here you are.", "Thanks. Can I try it on?", "Of course. The changing rooms are over there.", "Where? Oh, there. OK. Thanks.", "What do you think? Does it fit?", "Yes, it does. I really like it."]),
])
L.level(3, [
    QWRITE("Think of an item of clothing you want to buy. Write the conversation between you and a sales assistant.", ["help", "size", "try on", "fit or suit"], min=40,
           checks=[("size", r"size"), ("try on", r"try .*on"), ("fit or suit", r"\b(fit|suit)")],
           model="Assistant: Hi. Can I help you?\nMe: Yes, please. I'm looking for some trainers.\nAssistant: What size are you?\nMe: Forty-one.\nAssistant: Here you are.\nMe: Can I try them on?\nAssistant: Of course. Do they fit?\nMe: Yes, they're perfect. How much are they?"),
])
L.quiz([QC("Does it ___ me? (look good on me)", ["suit", "fit", "try"], 0), QC("You try clothes on in the …", ["changing rooms", "staffroom", "canteen"], 0), QC("Have you got this ___ a large?", ["in", "on", "for"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 4A
L = B.lesson(4, "u5-04-past-negative-questions", "Grammar: Past Simple negative and questions", "52",
             "Compare how people looked in the past and today; Maha and Grandma look at a photo album: Grandma put it on the coffee table last night; the photo shows Grandma at 18 and Grandad next to her on their wedding day; Grandad had straight hair when he was young and didn't go bald until he was 40; they didn't dress like that at work; Grandma kept her dress, it's in her wardrobe; Past Simple negative: didn't + infinitive without to (He didn't tell her. We didn't dress like that.); questions: Did + subject + infinitive without to (Did you find the photo album? Did he like the film? Yes, he did./No, he didn't. What did you eat? Where did you put it?); "
             "make sentences negative (I didn't go shopping, didn't buy a new phone, didn't go to the park, didn't meet my best friend, didn't give me a laptop, didn't play video games, didn't enjoy the film) and turn them into questions to ask a partner (Did you go shopping last weekend? Yes, I did. What did you buy?).",
             ["Makes negative sentences in the Past Simple with didn't", "Asks yes/no and Wh- questions with did", "Talks about the past with a partner"])
L.big("ألبومُ صورٍ قديم: من هذه الشابّة؟ ومن الواقفُ بجانبِها؟ جدّتُك تحكي، وأنت تسألُ بالإنجليزيّة: Did you …?", None, emoji="📷")
L.trial("Try first:", [QC("___ you find the photo album?", ["Did", "Do", "Were"], 0)])
L.film("Grandma's photo album", [
    H("الماضي البسيط: النفيُ بـ didn't، والسؤالُ بـ Did، والفعلُ يعودُ إلى أصلِه.", "Past Simple: negative and questions", kick="Lesson 4A", sub="Grammar"),
    CHAT("مها وجدّتُها والألبوم.",
         [("👵", "Did you find the photo album, Maha?", True), ("👧", "Oh! No, I didn't. Where did you put it?"), ("👵", "I put it on the coffee table last night. Here it is. Oh, look! That's me when I was 18.", True), ("👧", "You look so pretty! Did Grandad take that photo?"), ("👵", "No, he didn't. That's Grandad next to me.", True)], title="The photo",
         stop=QC("Who is next to Grandma in the photo?", ["Grandad", "Maha", "her sister"], 0)),
    CHAT("الشعرُ الناعم، وفستانُ العرس.",
         [("👵", "He had straight hair when he was young. He didn't go bald until he was 40.", True), ("👧", "Did you always dress like that in those days?"), ("👵", "That was our wedding day! No, we didn't dress like that at work.", True), ("👧", "I love your dress! Did you keep it?"), ("👵", "Yes, I did. It's in my wardrobe.", True)], title="The wedding day",
         stop=QC("Did Grandma keep her dress?", ["Yes, she did.", "No, she didn't."], 0)),
    SP("القاعدة: didn't أو Did، وبعدَهما الفعلُ بلا to وبلا ed.",
       ("Negative −", ["He didn't tell her.", "They didn't talk about his T-shirt collection.", "didn't + infinitive without to"]),
       ("Questions ?", ["Did he like the film? Yes, he did./No, he didn't.", "What did you eat?", "Did + subject + infinitive"]), title="Past Simple − and ?",
       stop=QC("Which is correct?", ["I didn't buy a phone.", "I didn't bought a phone.", "I not bought a phone."], 0)),
    VFORM("من الإثباتِ إلى النفي: الفعلُ يرجعُ إلى أصلِه.",
          [("I went shopping.", "I didn't go shopping.", "🛍️"), ("I bought a new phone.", "I didn't buy a new phone.", "📱"), ("I met my best friend.", "I didn't meet my best friend.", "🤝"), ("My parents gave me a laptop.", "My parents didn't give me a laptop.", "💻")], title="Make it negative"),
])
L.life("نهاية الأسبوع", [
    S("class", "girl", "Did you go shopping last weekend?", card=("🛍️", "Did you …?")),
    S("class", "boy", "Yes, I did.", card=("✅", "Yes, I did.")),
    S("class", "girl", "What did you buy?", card=("❓", "What did you …?")),
    S("class", "boy", "I didn't buy much, but I bought a case for my phone.", p="boy:happy", card=("📱", "didn't buy much")),
    S("class", "girl", "Cool. I didn't go out. I stayed at home and read.", stop=QC("___ you enjoy the film? – No, I didn't.", ["Did", "Do", "Were"], 0)),
    CAREER("girl", "مين بيحافظ على الصور والوثائق القديمة؟ أمين الأرشيف: When did they take this photo?", "jordan-museum", "أمينُ الأرشيف"),
])
L.level(1, [
    QTF("Grandma put the photo album on the coffee table.", True),
    QTF("Grandad took the photo.", False),
    QTF("Grandad went bald when he was 18.", False),
    QC("To make negative sentences in the Past Simple we use …", ["didn't + infinitive without to", "wasn't + verb + ed", "not + past form"], 0),
    QC("To make questions in the Past Simple we use …", ["Did + subject + infinitive without to", "Was + subject + past form", "subject + did + past form"], 0),
])
L.level(2, [
    "Make the sentences negative.",
    QF("Choose:", "I bought a new phone yesterday. → I ___ a new phone yesterday.", ["didn't buy", "didn't bought", "don't buy"], 0),
    QF("Choose:", "I went to the park on Saturday. → I ___ to the park on Saturday.", ["didn't go", "didn't went", "wasn't go"], 0),
    QF("Choose:", "I met my best friend when I was four. → I ___ my best friend when I was four.", ["didn't meet", "didn't met", "not met"], 0),
    QF("Choose:", "My sister and I played video games last night. → We ___ video games.", ["didn't play", "didn't played", "weren't play"], 0),
    QF("Choose:", "I enjoyed the last film I saw online. → I ___ the last film.", ["didn't enjoy", "didn't enjoyed", "don't enjoyed"], 0),
    QERR("Find the mistake.", ["Did you keep the dress?", "Where did you put it?", "Did Grandad took the photo?"], 2, ["Did Grandad take the photo?", "Did Grandad takes the photo?", "Does Grandad took the photo?"], 0, why="After Did we use the infinitive: take."),
])
L.level(3, [
    QWRITE("Write four questions to ask a partner about last weekend (Did you …? What did you …?). Then write their answers.", ["two yes/no questions", "two Wh- questions", "short answers"], min=30,
           checks=[("Did", r"\bDid\b"), ("short answer", r"(Yes, I did|No, I didn't|No, I didn’t)"), ("Wh-", r"\b(What|Where|When|Who) did\b")],
           model="Did you go shopping last weekend? Yes, I did. What did you buy? I bought a jumper. Did you watch a film? No, I didn't. Where did you go on Friday? I went to my grandparents' house."),
])
L.quiz([QC("She ___ come to school yesterday.", ["didn't", "doesn't", "wasn't"], 0), QC("What ___ you eat?", ["did", "do", "were"], 0), QC("Did they like it? – Yes, they ___.", ["did", "liked", "do"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 5A
L = B.lesson(5, "u5-05-listening-clothes-environment", "Listening and Vocabulary: clothes and the environment", "53",
             "How can buying new clothes harm the environment? (make a list of ideas: water, energy, waste, transport); an interview about clothes and the environment with Nawal (listen to both parts with your teacher): which ideas do the speakers mention? which tips are mentioned (buy good quality clothes, give old clothes to charity, repair your old clothes, only buy two or three things a year, buy recycled clothes)?; Active Listening, finding specific information: think about the topic before you listen, read the sentences first and decide what information you need (an adjective, a noun, a verb, a number, a place, a date), listen for that information and don't try to understand every word; "
             "decide what you need in the gaps (the interviewer's jacket is … years old: a number; shoes that aren't …; people usually … their old clothes; her grandmother repairing …; it's … to find recycled clothes); reflect: sustainable shopping (food, gadgets, toys, books) and what people in Jordan do to help the environment.",
             ["Gives ideas about how clothes can harm the environment", "Predicts the type of word needed in a gap before listening", "Talks about sustainable shopping"])
L.big("قميصٌ قطنيٌّ واحد يحتاجُ آلافَ اللتراتِ من الماء ليُصنَع! هل ملابسُك تؤذي البيئة؟", None, emoji="♻️")
L.trial("Try first:", [QC("Which is better for the environment?", ["repair your old clothes", "buy new clothes every week", "throw away old clothes"], 0)])
L.film("Clothes and the environment", [
    H("درسُ استماع: الملابسُ والبيئة. المهارة: إيجادُ معلومةٍ محدّدة، ونتوقّعُ نوعَ الكلمةِ قبلَ أن نسمع.", "Clothes and the environment", kick="Lesson 5A", sub="Finding specific information"),
    SL("كيف يؤذي شراءُ الملابسِ الجديدةِ البيئة؟ أفكارٌ للنقاش.",
       ["Factories use a lot of water and energy to make clothes.", "Clothes travel a long way by ship and plane.", "People throw away clothes, and they end up as waste.", "Cheap clothes don't last long, so we buy more."], title="Ideas"),
    SL("نصائحُ قد تُذكَرُ في المقابلة: أيُّها ذُكر؟ استمعْ مع معلّمِك وضعْ إشارة.",
       ["1 Buy good quality clothes.", "2 Give old clothes to charity.", "3 Repair your old clothes.", "4 Only buy two or three things a year.", "5 Buy recycled clothes."], title="Tick the tips"),
    SL("مهارةُ الاستماع.",
       ["• Think about the topic before you listen.", "• Read the sentences first. What do you need: an adjective, a noun, a verb, a number, a place, a date?", "• Listen for the information you need.", "• Don't try to understand every word."], title="Active Listening"),
    SENT("قبلَ أن نسمع: ما نوعُ الكلمةِ الناقصة؟",
         [("The interviewer's jacket is ___ years old.", ["___"], "number", "🔢"), ("Last year Nawal bought shoes that aren't ___.", ["___"], "adjective", "👟"), ("Nowadays, people usually ___ their old clothes.", ["___"], "verb", "🗑️"), ("It's ___ to find recycled clothes.", ["___"], "adjective", "♻️")], title="What do you need?",
         stop=QC("«people usually ___ their old clothes» needs …", ["a verb", "a number", "a place"], 0)),
])
L.life("الخزانة", [
    S("home", "girl", "This jumper has got a hole. I'll throw it away.", card=("🧶", "a hole")),
    S("home", "mom", "Wait! We can repair it. My mother repaired all our clothes.", card=("🪡", "repair")),
    S("home", "girl", "And these jeans are too small. Can we give them to charity?", card=("🤝", "charity")),
    S("home", "mom", "Yes. And next time, buy good quality clothes. They last longer.", card=("⭐", "good quality")),
    S("home", "girl", "OK, only a few things a year! ♻️", p="girl:happy", stop=QC("Which tip helps the environment?", ["Give old clothes to charity.", "Buy cheap clothes often.", "Throw clothes in the bin."], 0)),
    CAREER("mom", "مين بيصلّح الملابس بشغله؟ الخيّاط: I can repair this jacket.", "gears", "الخيّاط", set="home"),
])
L.level(1, [
    QBINS("Good or bad for the environment?", [("Good ✅", "🌱"), ("Bad ✗", "🏭")], [("repair old clothes", 0), ("give old clothes to charity", 0), ("buy recycled clothes", 0), ("buy good quality clothes", 0), ("throw away clothes after one month", 1), ("buy new clothes every weekend", 1)]),
    QBINS("Active Listening: do or don't?", [("Do", ""), ("Don't", "")], [("think about the topic first", 0), ("decide what kind of word you need", 0), ("listen for the information you need", 0), ("try to understand every word", 1)]),
])
L.level(2, [
    "What kind of word do you need?",
    QC("The interviewer's jacket is ___ years old.", ["a number", "a verb", "a place"], 0),
    QC("Last year Nawal bought shoes that aren't ___.", ["an adjective", "a number", "a date"], 0),
    QC("The interviewer remembers her grandmother repairing ___.", ["a noun", "a number", "an adverb"], 0),
    QC("It's ___ to find recycled clothes.", ["an adjective", "a verb", "a name"], 0),
])
L.level(3, [
    QWRITE("Reflect: Do you follow any of the advice? What other things do people in your country do to help the environment?", ["advice you follow", "advice you want to follow", "Jordan"], min=30,
           model="I give my old clothes to charity and my mum repairs our clothes. I want to buy good quality clothes. In Jordan, some people use solar panels and some schools collect plastic bottles for recycling."),
])
L.quiz([QC("Before you listen, you should …", ["read the questions and think about the topic", "close your eyes", "write every word"], 0), QC("«recycled clothes» are made from …", ["old materials", "new cotton only", "paper"], 0), QC("Fix your old clothes = ___ them.", ["repair", "recycle", "return"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 6A
L = B.lesson(6, "u5-06-reading-lookalikes", "Reading and Vocabulary: family lookalikes", "54–55",
             "Describe pairs of brothers and sisters in photos (age, build, clothes, eye colour, height, hair, other features): brothers and sisters or twins?; «Family lookalikes»: the writer and his brother look the same (their face, eyes and hair are similar); genes carry the instructions for building our bodies and decide our eye and hair colour and the size of our face, eyes, mouth and nose; genes are passed on from the mother and the father; some genes are stronger: the gene for brown eyes is dominant, so a child with a brown-eye gene from one parent and a blue-eye gene from the other has brown eyes; a child gets blue eyes with a recessive blue-eye gene from each parent, even if one parent has brown eyes; the same is true for hair colour and size of nose; "
             "some twins share 100% of their genes and look identical; others share about 50% like most brothers and sisters, so they might not look similar; only pair B was twins; text structure: match the missing sentences (1 A, 2 D, 3 C; B and E are extra); vocabulary: different from, lookalikes, looks different, look like, similar to, identical, the same; write four sentences about your family.",
             ["Understands the structure of a text by matching missing sentences", "Explains in simple English how genes decide what we look like", "Uses look like, similar to, different from, the same and identical"])
L.big("لماذا تشبهُ أخاك تماماً، بينما أختُك لا تشبهُ أحداً؟ والتوأمان: هل يتطابقانِ دائماً؟ الجوابُ في الجينات.", None, emoji="🧬")
L.trial("Try first:", [QC("Twins who look exactly the same are …", ["identical", "different", "similar to"], 0)])
L.film("Family lookalikes", [
    H("درسُ قراءة: «أشباهُ العائلة». المهارة: فهمُ بنيةِ النصّ، أي أين توضعُ الجملةُ المفقودة.", "Family lookalikes", kick="Lesson 6A", sub="Text structure"),
    EPAGE("المقدّمة: الكاتبُ وأخوه يتشابهان.",
          ["People say that my brother and I look the same. His face, eyes and hair are very similar to mine.", "So brothers or sisters can look like each other – but sometimes they can look different."], title="Introduction", hl=["look the same", "similar to", "look like", "look different"]),
    EPAGE("ما الذي يحدّدُ شكلَنا؟ الجينات: هي التي تحملُ تعليماتِ بناءِ أجسامِنا. وبعدَها تأتي الجملةُ المفقودةُ A.",
          ["Genes are the things in our body which carry the instructions for building our bodies.", "(A) They decide on our eye and hair colour, as well as the size of our face, eyes, mouth and nose.", "We all have two parents, so genes are passed on from your mother and your father.", "(D) But what happens if your mother has brown eyes and your father has blue eyes?"], title="Genes", hl=["Genes", "instructions", "eye and hair colour", "mother and your father"],
          stop=QC("What decides the way we look?", ["our genes", "our clothes", "the food we eat"], 0)),
    SP("الجينُ القويّ، dominant، والجينُ الأضعف، recessive.",
       ("Brown eyes 🟤", ["The brown-eye gene is «strong» (dominant).", "Brown gene + blue gene → brown eyes.", "That's why many people have brown eyes."]),
       ("Blue eyes 🔵", ["The blue-eye gene is less strong (recessive).", "A blue gene from EACH parent → blue eyes,", "even if one parent has brown eyes."]), title="Dominant and recessive",
       stop=QC("What does a child need to have blue eyes?", ["a blue-eye gene from each parent", "one blue-eye gene only", "a brown-eye gene"], 0)),
    EPAGE("والتوائم: بعضُهم يتشاركُ كلَّ جيناتِه فيتطابق، وبعضُهم يتشاركُ نصفَها فقط.",
          ["Some twins share 100% of their genes, in which case they will look identical.", "However, other twins only share about 50% of their genes, like most brothers and sisters.", "(C) So they might not look similar to each other. They might not be lookalikes at all.", "Did you guess that only one pair was a twin? It was picture B!"], title="Twins", hl=["100%", "identical", "50%", "lookalikes"]),
    WORDS("كلماتُ التشابهِ والاختلاف.",
          [("👯", "look like", "يشبه"), ("🟰", "similar to", "مشابهٌ لـ"), ("↔️", "different from", "مختلفٌ عن"), ("🔄", "looks different", "يبدو مختلفاً"), ("🧍🧍", "the same", "نفسُ الشيء"), ("🪞", "identical", "متطابق"), ("👥", "lookalikes", "أشباه")], title="Vocabulary",
          stop=QC("My little sister is ___ the rest of my family – she's very serious.", ["different from", "similar to", "the same"], 0)),
])
L.life("بتشبه مين؟", [
    S("home", "girl", "Everyone says I look like Grandma!", card=("👵", "look like")),
    S("home", "boy", "Yes, you're both tall and slim. But I look different from everyone!", p="boy:think", card=("🤷", "look different")),
    S("home", "dad", "You've got my eyes, و شعرك مثل شعر خالك. It's in the genes!", card=("🧬", "genes")),
    S("home", "girl", "And our cousins, the twins? They're identical!", card=("🪞", "identical")),
    S("home", "dad", "Their faces are the same, but their personalities are really different.", stop=QC("Twins who share 100% of their genes look …", ["identical", "different", "similar to their friends"], 0)),
    CAREER("dad", "مين بيدرس الجينات وبيشرح للعائلات الصفات الوراثية؟ عالم الوراثة: The brown-eye gene is dominant.", "robot-surgery", "عالمُ الوراثة", set="home"),
])
L.level(1, [
    "Match the missing sentences with the gaps.",
    QM("Match.", [("Gap 1 (after «genes carry the instructions»)", "They decide on our eye and hair colour …"), ("Gap 2 (after «genes come from your mother and father»)", "But what happens if your mother has brown eyes …?"), ("Gap 3 (after «twins who share 50%»)", "So they might not look similar to each other.")]),
    QTF("The brown-eye gene is a «strong» (dominant) gene.", True),
    QTF("All twins share 100% of their genes.", False),
])
L.level(2, [
    QC("In what ways does the writer look like his brother?", ["Their face, eyes and hair are similar.", "They wear the same clothes.", "They are the same age."], 0),
    QC("Why do many people have brown eyes?", ["The brown-eye gene is dominant.", "Brown eyes are recessive.", "The sun makes eyes brown."], 0),
    QC("Why don't all twins look the same?", ["Some twins only share about 50% of their genes.", "They eat different food.", "They have different parents."], 0),
    "Complete with the correct words.",
    QF("Complete:", "Is that your mother in the photo? You don't look very ___ her!", ["similar to", "different from", "lookalikes"], 0),
    QF("Complete:", "I'm exactly ___ as my dad – we're both very easy-going!", ["the same", "identical", "look like"], 0),
    QF("Complete:", "My brother ___ from the rest of the family because he's the only one with red hair.", ["looks different", "looks like", "is the same"], 0),
    QF("Complete:", "My twin and I are ___ – our faces are similar – but we're not ___ – our personalities are different.", ["lookalikes / identical", "identical / lookalikes", "different / the same"], 0),
])
L.level(3, [
    QWRITE("Write four sentences about your family. Use look like, similar to, different from, the same.", ["four sentences"], min=30,
           checks=[("look like", r"look(s)? like"), ("similar to / different from", r"(similar to|different from)")],
           model="I look like my father: we're both tall and we've got curly hair. My sister is different from me – she's confident, but I'm quite shy. My brother's eyes are similar to my mum's. My cousins and I have got the same smile!"),
])
L.quiz([QC("Genes are passed on from …", ["your mother and your father", "your friends", "your teachers"], 0), QC("A dominant gene is …", ["stronger", "weaker", "missing"], 0), QC("They're twins, but they don't look ___.", ["identical", "different", "lookalike"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 7A
L = B.lesson(7, "u5-07-writing-informal-email", "Writing: an informal email", "56–57",
             "Imad's email to Kareem: he met a boy called Rakan last Saturday who was in Kareem's class at primary school; appearance: quite tall, short dark hair and brown eyes; personality: really funny and easy-going, they have a lot in common; interests: he plays in a local basketball team, loves watching skateboarding and reading comic books; suggestion: Do you fancy meeting Rakan and me in town next weekend? Text me! Bye for now; order of topics (appearance, personality, interests); questions: What does he like? (interests) What does he look like? (appearance) What is he like? (personality); "
             "Writing box: open the email (Hi …, How are you?), say who it is about, describe appearance, describe character, interests and what you have in common, suggest something to do together, end the email (Bye for now); put Amani's email to Samia in order (Hello Samia; Randa from Balqa moved to my school last month; she's short and slim with long black straight hair and brown eyes; she's confident, creative and helpful, good at Maths; the same interests, photography and books; why don't you come for a visit?; see you in the summer, bye for now); writing task: an email about a new friend.",
             ["Tells apart What does he like? / What does he look like? / What is he like?", "Orders the parts of an informal email", "Writes an informal email about a new friend"])
L.big("تعرّفتَ إلى صديقٍ جديد وتريدُ أن تخبرَ صديقَك القديمَ عنه: كيف يبدو، وما طبعُه، وماذا يحبّ.", None, emoji="📧")
L.trial("Try first:", [QC("«What is he like?» asks about …", ["personality", "appearance", "interests"], 0)])
L.film("An email about a new friend", [
    H("درسُ كتابة: رسالةٌ إلكترونيّةٌ غيرُ رسميّة عن صديقٍ جديد.", "An informal email", kick="Lesson 7A", sub="Writing"),
    EPAGE("رسالةُ عماد إلى كريم.",
          ["Hi Kareem, How are you? What's new? Guess what! I met a boy called Rakan last Saturday and he knows you! He says he was in your class at primary school.", "He's quite tall and he's got short dark hair and brown eyes.", "We started talking about football and friends – and he's actually really funny and easy-going. We have a lot in common.", "He really likes sport – he plays in a local basketball team. He also loves watching skateboarding and reading comic books like me.", "Do you fancy meeting Rakan and me in town next weekend? Text me! Bye for now, Imad"], title="New message from Imad", hl=["quite tall", "funny and easy-going", "basketball", "Do you fancy"],
          stop=QC("Where did Rakan know Kareem from?", ["primary school", "the basketball team", "town"], 0)),
    SP("ثلاثةُ أسئلةٍ تتشابهُ لكنّها مختلفة.",
       ("Questions", ["What does he look like?", "What is he like?", "What does he like?"]),
       ("They ask about…", ["appearance: tall, dark hair", "personality: funny, easy-going", "interests: sport, comic books"]), title="like, look like, be like",
       stop=QC("«What does she look like?» – «She's ___.»", ["short and slim", "very creative", "into photography"], 0)),
    SL("صندوقُ الكتابة: الخطوات.",
       ["Open: Hi Kareem, How are you?", "Who: I met a boy called Rakan last Saturday.", "Appearance: He's quite tall and he's got …", "Character: He's actually really funny and easy-going.", "Interests: He really likes … He also loves … like me.", "Suggest: Do you fancy meeting …? Text me!", "End: Bye for now, Imad"], title="Writing box"),
    EPAGE("رسالةُ أماني إلى سامية، بالترتيبِ الصحيح.",
          ["Hello Samia, How are you?", "A new girl from Balqa called Randa moved to my school last month. She sits next to me in class and we're great friends!", "She's short and slim, and she's got long black straight hair and brown eyes.", "Randa's confident and very creative, and she's really helpful, especially in Maths because she's really good at it.", "We've got the same interests, photography and books, but we don't like PE or Digital Skills!", "Why don't you come for a visit so you can meet her yourself? See you in the summer. Bye for now, Amani"], title="Amani's email"),
])
L.life("صديق جديد", [
    S("home", "boy", "Mum, I met a new boy at the club. His name's Yousef.", card=("🧑", "a new friend")),
    S("home", "mom", "What does he look like?", card=("👀", "look like")),
    S("home", "boy", "He's tall and he's got curly hair. And he's really funny!", card=("😂", "funny")),
    S("home", "mom", "What does he like?", card=("❤️", "like")),
    S("home", "boy", "Football and drawing, like me! I'm writing an email to Ali about him.", p="boy:happy", stop=QC("«What is he like?» – «He's ___.»", ["kind and funny", "tall", "into football"], 0)),
    CAREER("mom", "مين بيكتب رسائل ومحتوى بشغله؟ الكاتب: Guess what! I met …", "qalam-pens", "الكاتب", set="home"),
])
L.level(1, [
    QO("Put the topics in the order Imad mentions them.", ["appearance", "personality", "interests"]),
    QM("Match the question and the category.", [("What does he like?", "interests"), ("What does he look like?", "appearance"), ("What is he like?", "personality")]),
])
L.level(2, [
    QO("Put Amani's email in order.", ["Hello Samia, How are you?", "A new girl from Balqa called Randa moved to my school last month.", "She's short and slim, and she's got long black straight hair.", "Randa's confident and very creative, and she's really helpful.", "We've got the same interests, photography and books.", "Why don't you come for a visit so you can meet her yourself?", "See you in the summer. Bye for now, Amani"]),
    QBINS("Appearance, personality or interests?", [("Appearance", "👀"), ("Personality", "💭"), ("Interests", "❤️")], [("short and slim", 0), ("long black straight hair", 0), ("confident", 1), ("creative", 1), ("helpful", 1), ("photography", 2), ("books", 2), ("plays basketball", 2)]),
])
L.level(3, [
    QWRITE("Writing task: write an email to a friend about a new friend. Say how you met, describe appearance and personality, interests and what you have in common, and suggest something to do together.", ["Hi …", "how you met", "appearance", "personality", "interests", "a suggestion", "Bye for now"], min=80,
           checks=[("greeting", r"^(Hi|Hello|Dear)"), ("met", r"\bmet\b"), ("has got", r"(has got|'s got|’s got)"), ("suggestion", r"(Do you fancy|Why don't you|Why don’t you|Let's|Let’s)"), ("ending", r"(Bye|See you)")],
           model="Hi Laith,\nHow are you? Guess what! I met a new girl called Dana at the library last week.\nShe's quite short and she's got long brown hair and green eyes.\nShe's really kind and creative, and she's very confident.\nWe've got a lot in common. She loves reading and drawing, like me, and she plays the piano.\nDo you fancy meeting us at the library on Saturday? Text me!\nBye for now,\nNoor"),
])
L.quiz([QC("«Do you fancy meeting us?» is …", ["a suggestion", "a goodbye", "a description"], 0), QC("An informal email can end with …", ["Bye for now,", "Yours faithfully,", "Dear Sir,"], 0), QC("«What does he like?» asks about …", ["interests", "personality", "appearance"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ Culture Spot
L = B.lesson(8, "cs1-01-food-world", "Culture Spot: food from around the world", "58–59",
             "Ziad, a Jordanian blogger, answers questions about the food he ate in different countries: there was plenty of variety, families in many countries cook international dishes because on holiday they eat the same food as the local people, like it and want to eat it at home; in Greece his relatives cooked him healthy dishes, his favourites were moussaka (aubergines with some meat, layers of vegetables and cheese on top) and vine leaves (the leaves from the plants that give us grapes, with rice in the middle); in Vietnam pho (a soup with rice noodles, usually beef or chicken, and vegetables, you can add lime or chilli), healthy and delicious, people eat it at any time of the day; in Spain paella (a rice dish with seafood, vegetables and sometimes meat, a very big dish that families share); he recommends pho; "
             "questions (four dishes; favourite Greek dishes; when people eat pho; which food he recommends); choose (on holiday people eat the local dishes; in Greece Ziad ate at his relatives' house; his favourites were moussaka and vine leaves); which dish would you like to try?; reflect: your favourite dish, a traditional Jordanian breakfast, a weekend family meal, takeaway food, international food at home, do people eat fewer traditional dishes these days?",
             ["Understands an interview about dishes from four countries", "Describes a dish and its ingredients", "Compares international food with traditional Jordanian food"])
L.big("ورقُ العنبِ في اليونان؟ والأرزُّ مع ثمارِ البحرِ في إسبانيا، وحساءُ النودلز في فيتنام… مدوّنٌ أردنيٌّ يحكي عن أطباقِ العالم.", None, emoji="🌍")
L.trial("Try first:", [QC("Paella comes from …", ["Spain", "Vietnam", "Greece"], 0)])
L.film("Food from around the world", [
    H("Culture Spot: طعامٌ من أنحاءِ العالم. مقابلةٌ مع زياد، مدوّنٍ أردنيّ.", "Food from around the world", kick="Culture Spot", sub="Ziad, a Jordanian blogger"),
    EPAGE("لماذا يأكلُ الناسُ أطباقاً عالميّةً في بيوتِهم؟",
          ["In my experience, there was plenty of variety. These days, families in many countries often cook international dishes.", "I think it's because when they go on holiday, they eat the same food as the local people.", "They like it and want to eat this food at home."], title="International food", hl=["international dishes", "the same food as the local people"],
          stop=QC("Why do people eat international food at home?", ["They try it on holiday and like it.", "It's cheaper.", "Their doctor tells them to."], 0)),
    EPAGE("اليونان: أقاربُ زياد طبخوا له.",
          ["I have some relatives who live in Greece, and they cooked me many different dishes. It is very healthy food.", "My favourite dishes were moussaka and vine leaves.", "Moussaka is made from aubergines, with some meat. There are layers of vegetables and cheese on top.", "Vine leaves are the leaves from vines, the plants that give us grapes. Rice is put in the middle of the leaf."], title="Greece", hl=["relatives", "moussaka", "vine leaves", "aubergines"]),
    EPAGE("فيتنام وإسبانيا.",
          ["Pho is a soup with rice noodles, usually some meat like beef or chicken, and other vegetables. You can add lime or chilli.", "It is healthy and tastes delicious. People eat it at any time of the day.", "Paella is a rice dish cooked with seafood, vegetables, and sometimes meat.", "The paella dish is very big, and families sit around a table to share the food."], title="Vietnam and Spain", hl=["pho", "any time of the day", "paella", "share"],
          stop=QC("When do Vietnamese people eat pho?", ["at any time of the day", "only for breakfast", "only on holidays"], 0)),
    WORDS("الأطباقُ الأربعة.",
          [("🍜", "pho", "Vietnam · noodle soup"), ("🥘", "paella", "Spain · rice and seafood"), ("🍆", "moussaka", "Greece · aubergines and meat"), ("🍇", "vine leaves", "Greece · ورقُ عنب")], title="Four dishes"),
    SL("وفي الأردن؟ أسئلةٌ للنقاش.",
       ["What is a traditional breakfast in Jordan? (hummus, falafel, labneh, zaatar …)", "What is a typical weekend lunch with your family? (mansaf, maqluba …)", "Is takeaway food popular in your home?", "Do people eat fewer traditional dishes these days?"], title="Reflect"),
])
L.life("أكلات من العالم", [
    S("home", "girl", "Mum, we made vine leaves today. Did you know people eat them in Greece too?", card=("🍇", "vine leaves")),
    S("home", "mom", "Yes! We call them waraq dawali. Lots of countries share dishes.", card=("🌍", "share dishes")),
    S("home", "boy", "I'd like to try pho. It's a soup with rice noodles.", card=("🍜", "pho")),
    S("home", "mom", "And on Friday we're having maqluba – a traditional family lunch!", card=("🍲", "maqluba")),
    S("home", "girl", "Our traditional breakfast is the best: hummus and falafel!", p="girl:happy", stop=QC("Which dish does Ziad recommend?", ["pho", "paella", "moussaka"], 0)),
    CAREER("mom", "مين بيكتب عن الأكل والسفر؟ المدوّن: My favourite dishes were moussaka and vine leaves.", "maamoul", "مدوّنُ الطعامِ والسفر", set="home"),
])
L.level(1, [
    QM("Match the dish and the country.", [("pho", "Vietnam"), ("paella", "Spain"), ("moussaka", "Greece"), ("vine leaves", "Greece")]),
    QN("How many different dishes does Ziad talk about?", 4),
])
L.level(2, [
    "Choose the correct answer.",
    QC("When people are on holiday, they usually eat …", ["the local dishes", "food from their own country", "food from different countries"], 0),
    QC("When Ziad was in Greece, he ate …", ["at his relatives' house", "in expensive restaurants", "in cheap restaurants"], 0),
    QC("When Ziad was with his relatives, his favourite dishes were …", ["moussaka and vine leaves", "sushi and pho", "paella and seafood"], 0),
    QC("Which food does Ziad recommend?", ["pho", "paella", "moussaka"], 0),
    QM("Match the dish and the ingredients.", [("moussaka", "aubergines, meat, vegetables and cheese"), ("vine leaves", "leaves with rice in the middle"), ("pho", "soup with rice noodles, meat and vegetables"), ("paella", "rice with seafood and vegetables")]),
])
L.level(3, [
    QWRITE("Reflect: What is your favourite dish and why? What is a traditional breakfast in Jordan? Which international food does your family eat?", ["favourite dish", "traditional breakfast", "international food"], min=40,
           model="My favourite dish is mansaf because we eat it with all the family on special days. A traditional breakfast in Jordan is hummus, falafel, labneh and bread with zaatar and olive oil. My family sometimes eats pizza and pasta from Italy."),
])
L.quiz([QC("Moussaka is made from …", ["aubergines and meat", "rice noodles", "seafood"], 0), QC("Families share a big dish of …", ["paella", "pho", "vine leaves"], 0), QC("Ziad's relatives live in …", ["Greece", "Spain", "Vietnam"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ Literature Spot
L = B.lesson(9, "lit1-01-journey-centre-earth", "Literature Spot: Journey to the Centre of the Earth", "60–61",
             "Science fiction and adventure stories; an extract from Journey to the Centre of the Earth by Jules Verne: Axel tries to arrange the letters on a parchment into Latin words but can't make sense of it; he fans himself with the parchment, sees the back and reads Latin words he knows (a crater, of the earth): the secret code is broken; he calms down, reads it all and is frightened; his uncle must not find out, he will want to do it and take Axel with him, they will never return to Hamburg; Axel is going to burn the parchment when his uncle appears; the uncle studies the parchment all night, Axel falls asleep on the couch; in the morning his uncle's face is white and his eyes are red, Axel feels sorry for him; no breakfast and no lunch, Axel is hungry and changes his mind; at about two o'clock he tells Uncle Lidenbrock the message: go down into the crater of Sneffels … then you will reach the centre of the earth; "
             "the message was in Latin; Axel doesn't want to go; true/false (1 T, 2 F, 3 T, 4 F, 5 T); phrases: make sense of, calm down, fall asleep, feel sorry for, follow in the footsteps of, change your mind; listening: two students' after-school project about the story (with your teacher); Jules Verne was French; From Page to Life: the first film in 1959, a TV film in 2008; discuss Axel and his uncle; writing task: imagine you are Axel and write a letter to a friend about the adventure and how you feel.",
             ["Understands the events and feelings in a literary extract", "Uses six phrases from the text (make sense of, calm down, fall asleep …)", "Writes a letter as a character from the story"])
L.big("رقعةٌ قديمةٌ برسالةٍ سرّيّة باللاتينيّة: «انزلْ في فوّهةِ البركان… فتصلَ إلى مركزِ الأرض». هل يخبرُ أكسل عمَّه؟", None, emoji="🌋")
L.trial("Try first:", [QC("Who wrote Journey to the Centre of the Earth?", ["Jules Verne", "Shakespeare", "Agatha Christie"], 0)])
L.film("Journey to the Centre of the Earth", [
    H("Literature Spot: مقطعٌ من رواية «رحلةٌ إلى مركزِ الأرض» للكاتبِ الفرنسيّ جول فيرن.", "Journey to the Centre of the Earth", kick="Literature Spot", sub="by Jules Verne"),
    TALE("أكسل يحاولُ أن يقرأَ الرقعة، لكنّها بلا معنى. يشعرُ بالحرّ فيهوّي بها على وجهِه… فيرى ظهرَها، وتظهرُ كلماتٌ لاتينيّةٌ يعرفُها! الشيفرةُ انكسرت.",
         "library", [("📜", 820, 480, "sway", 1.4), ("🧑", 520, 560, "bounce", 1.1), ("🔥", 1250, 620, "glow", 1.0)], cap="The secret code",
         stop=QC("When did Axel understand the message?", ["when he saw the back of the parchment", "when his uncle told him", "in the morning"], 0)),
    EPAGE("قرأَ الرسالةَ كلَّها فخاف.",
          ["For some moments I sat there without moving. I was frightened by the words.", "'Oh no,' I cried. 'My uncle must not find out about this.", "When he reads this, he will want to do it himself. He will want to take me with him.", "We will never return to Hamburg.'", "I took the parchment over to the fire. I was going to burn it when the door opened and my uncle appeared."], title="Axel is frightened", hl=["frightened", "must not find out", "burn it"],
          stop=QC("Did Axel want to go on the adventure?", ["No, he was frightened.", "Yes, he was excited.", "He didn't care."], 0)),
    EPAGE("العمُّ يدرسُ الرقعةَ طوالَ الليل، ولا فطورَ ولا غداء.",
          ["My uncle studied the parchment all night. I fell asleep on the couch.", "When I woke up, my uncle was still staring at the parchment. His face was white and his eyes were red. I felt sorry for him.", "I knew he would want to follow in the footsteps of the Old Icelandic scientist. That would be very dangerous.", "That day, there was no breakfast and no lunch. I was very hungry. I started to change my mind."], title="No breakfast, no lunch", hl=["fell asleep", "felt sorry for", "follow in the footsteps", "change my mind"]),
    EPAGE("في الساعةِ الثانيةِ تقريباً، قرّرَ أن يخبرَه.",
          ["'Uncle Lidenbrock,' I said. 'I think I have found the answer.'", "Go down into the crater of Sneffels which the shadow of Scartans touches before July.", "Then you will reach the centre of the earth. I have done this."], title="The message", hl=["crater", "centre of the earth"]),
    WORDS("ستُّ عباراتٍ من النصّ.",
          [("🤯", "make sense of", "يفهم"), ("😮‍💨", "calm down", "يهدأ"), ("😴", "fall asleep", "يغفو"), ("🥺", "feel sorry for", "يشفقُ على"), ("👣", "follow in the footsteps of", "يسيرُ على خُطى"), ("🔄", "change your mind", "يغيّرُ رأيَه")], title="Phrases",
          stop=QC("«I couldn't make ___ of it» = I didn't understand.", ["sense", "mind", "down"], 0)),
    SL("من الصفحةِ إلى الحياة.",
       ["Jules Verne was a French writer of science fiction and adventure.", "The first film based on the novel came out in 1959.", "Since then there have been many films and series.", "The most recent was a TV film made in 2008."], title="From page to life"),
])
L.life("نادي القراءة", [
    S("class", "teacher", "In the story, Axel didn't want his uncle to find out. Was he right to tell him?", card=("🤔", "right or wrong?")),
    S("class", "boy", "I think yes. His uncle was tired and hungry. Axel felt sorry for him.", card=("🥺", "felt sorry")),
    S("class", "girl", "But the journey is very dangerous! I'd burn the parchment 😄", p="girl:point", card=("🔥", "dangerous")),
    S("class", "teacher", "What advice would you give Axel?", card=("💬", "advice")),
    S("class", "boy", "Calm down and stay with your uncle. It's an amazing adventure!", stop=QC("Why did Axel change his mind?", ["He was hungry.", "He was bored.", "He was rich."], 0)),
    CAREER("teacher", "مين بيكتب قصص الخيال العلمي؟ الروائي: Go down into the crater …", "volcano", "الروائيّ"),
])
L.level(1, [
    "True or false?",
    QTF("Axel only understood the secret message when he saw the back of the parchment.", True),
    QTF("Axel was happy about the secret message on the parchment.", False),
    QTF("Axel wanted to destroy the parchment.", True),
    QTF("Axel's uncle was an Icelandic scientist.", False),
    QTF("Axel decided to tell his uncle the secret message because he was hungry.", True),
    QC("What language was the secret message written in?", ["Latin", "Icelandic", "French"], 0),
])
L.level(2, [
    "Complete the phrases from the text.",
    QF("Complete:", "Not understand: I couldn't make ___ of it.", ["sense", "mind", "sorry"], 0),
    QF("Complete:", "Felt more relaxed: At last I calmed ___.", ["down", "up", "on"], 0),
    QF("Complete:", "Started to sleep: I fell ___ on the couch.", ["asleep", "down", "sorry"], 0),
    QF("Complete:", "Feel bad for someone: I felt ___ for him.", ["sorry", "asleep", "sense"], 0),
    QF("Complete:", "Do the same as someone: follow in the ___ of someone.", ["footsteps", "mind", "shadow"], 0),
    QF("Complete:", "Think in a different way: I started to change my ___.", ["mind", "footsteps", "sense"], 0),
    QO("Put the events in order.", ["Axel saw Latin words on the back of the parchment.", "He was going to burn the parchment.", "His uncle studied the parchment all night.", "There was no breakfast and no lunch.", "Axel told his uncle the secret message."]),
])
L.level(3, [
    QWRITE("Writing task: imagine you are Axel on the journey with your uncle and your guide. Write a letter to a friend describing the adventure and how you feel.", ["Dear …", "where you are", "what happened", "how you feel", "an ending"], min=80,
           checks=[("greeting", r"^(Dear|Hi|Hello)"), ("Past Simple", r"\b(went|was|were|saw|climbed|walked)\b"), ("feelings", r"\b(frightened|tired|excited|hungry|worried|scared|happy)\b")],
           model="Dear Hans,\nI'm writing to you from inside a volcano in Iceland! My uncle, our guide and I went down into the crater of Sneffels last week. It was dark and very hot. We walked for many hours every day and we saw strange rocks and an underground sea.\nI feel frightened and tired, and I miss Hamburg. But sometimes I feel excited too. My uncle is very brave and our guide is calm and helpful.\nI hope we reach the centre of the earth soon, and then come home!\nYour friend,\nAxel"),
])
L.quiz([QC("Jules Verne was …", ["French", "Icelandic", "German"], 0), QC("«At last I calmed ___.»", ["down", "asleep", "sorry"], 0), QC("Axel and his uncle lived in …", ["Hamburg", "Paris", "Iceland"], 0)])
L.save()
