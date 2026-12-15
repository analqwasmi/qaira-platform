"""Grade 5 English (Jordan Team Together), semester 1 · Unit 4 «Off to the shops» (Pupil's Book pp 42–51).
1 Vocabulary: shops (butcher's, greengrocer's, fishmonger's, pharmacy, newsagent's, jeweller's, sports shop, gift shop, phone shop, corner shop, shoe shop, toy shop).
2 Story: the phone-case thief (retold): an escalator, an unkind man, Stop, thief!, describing the thief; values: good citizenship.
3 Grammar: relative pronouns who / which / where.
4 Vocabulary and grammar: money (money box, purse, wallet, birthday money, save, spend, buy, sell) and have to / don't have to.
5 Culture: the world of the corner shop (+ TV advert project) · English in action: asking for a price (dinars and piastres) · pronunciation (pay/payment).
6 Skills: an email about a store detective (choosing the best summary), listening (shopping in a town), speaking, writing an email suggesting shops (the apostrophe in shop names)."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from en import *

PH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../../public/lessons/photos")
has = lambda n: os.path.exists(os.path.join(PH, n + ".jpg"))
pic = lambda n, alt: n if has(n) else alt

B = Book(5, "english", 1, lang="en")
B.unit(4, "Off to the shops")

# ------------------------------------------------------------------------------------------------ 1
L = B.lesson(1, "u4-01-shops", "Vocabulary: shops", "42–43",
             "Unit opener: a shopping centre (how many shops do you know? what doesn't belong in the picture? can you find some coins and a tablet? how many people are carrying bags? what's the name of the building where the shops are?); listen, point and repeat: butcher's, greengrocer's, fishmonger's, pharmacy, newsagent's, jeweller's, sports shop, gift shop, phone shop, corner shop, shoe shop, toy shop; look for the words in the picture and write the missing word; "
             "you and your partner need to buy some things: decide where you'll go (I need to buy a necklace for my sister. We'll go to the jeweller's or the gift shop!).",
             ["Names twelve kinds of shops and what they sell", "Decides where to buy things (We'll go to the …)", "Uses 's in shop names (the butcher's)"])
L.big("في سوقِ وسطِ البلد بعمّان دكّانُ لحّام، وبائعُ خضار، وصائغُ ذهب… كيف نسمّي هذه المحلّاتِ بالإنجليزيّة؟", pic("downtown-amman", "amman-skyline"))
L.trial("Try first:", [QC("You buy medicine at the …", ["pharmacy", "butcher's", "toy shop"], 0)])
L.film("Off to the shops", [
    H("الوحدةُ الرابعة: إلى المحلّات! أسماءُ المحلّات، ثمّ قصّةُ لصّ، ثمّ who، which، where، والمال.", "Off to the shops", kick="Unit 4", sub="Shops"),
    TALE("مركزٌ تجاريٌّ مزدحم: ناسٌ يحملونَ أكياساً، ومحلّاتٌ في كلِّ طابق. ماذا نشتري من كلِّ محلّ؟", "market",
         [("🛍️", 450, 520, "bounce", 1.2), ("🏬", 800, 330, "pop", 1.6), ("🪙", 1150, 560, "spin", 0.9)], cap="At the shopping centre"),
    WORDS("محلّاتُ الطعامِ والدواء: butcher's اللحّام، greengrocer's بائعُ الخضار، fishmonger's بائعُ السمك، pharmacy الصيدليّة، newsagent's بائعُ الصحف، corner shop الدكّان.",
          [("🥩", "butcher's", "اللحّام"), ("🥕", "greengrocer's", "بائعُ الخضار"), ("🐟", "fishmonger's", "بائعُ السمك"), ("💊", "pharmacy", "الصيدليّة"), ("📰", "newsagent's", "بائعُ الصحف"), ("🏪", "corner shop", "الدكّان")], title="Shops 1"),
    WORDS("ومحلّاتٌ أخرى: jeweller's الصائغ، sports shop محلُّ الرياضة، gift shop محلُّ الهدايا، phone shop محلُّ الهواتف، shoe shop محلُّ الأحذية، toy shop محلُّ الألعاب.",
          [("💍", "jeweller's", "الصائغ"), ("⚽", "sports shop", "محلُّ الرياضة"), ("🎁", "gift shop", "محلُّ الهدايا"), ("📱", "phone shop", "محلُّ الهواتف"), ("👟", "shoe shop", "محلُّ الأحذية"), ("🧸", "toy shop", "محلُّ الألعاب")], title="Shops 2",
          stop=QC("Where can you buy a necklace?", ["at the jeweller's", "at the butcher's", "at the pharmacy"], 0)),
    SENT("لاحظ: نكتبُ 's بعدَ اسمِ صاحبِ المهنة، لأنّ the butcher's تعني محلَّ اللحّام: the butcher's shop.",
         [("the butcher's = the butcher's shop", ["butcher's"], "محلُّ اللحّام", "🥩"), ("the greengrocer's = the greengrocer's shop", ["greengrocer's"], "محلُّ بائعِ الخضار", "🥕")], title="The apostrophe"),
    CHAT("نقرّرُ إلى أينَ نذهب.",
         [("👧", "I need to buy a necklace for my sister."), ("👦", "We'll go to the jeweller's or the gift shop!", True), ("👧", "And I need some fish for dinner."), ("👦", "We'll go to the fishmonger's.", True)], title="Where will we go?",
         stop=QC("I need new trainers. I'll go to the …", ["sports shop or shoe shop", "pharmacy", "newsagent's"], 0)),
])
L.life("قائمة المشتريات", [
    S("home", "mom", "بدّي منكم مشاوير: Here's the shopping list.", card=("📝", "a shopping list")),
    S("home", "girl", "Tomatoes and apples? We'll go to the greengrocer's.", card=("🥕", "the greengrocer's")),
    S("home", "boy", "And chicken for Mansaf? The butcher's!", card=("🥩", "the butcher's")),
    S("home", "mom", "وكمان دوا لأخوكم من الصيدليّة.", card=("💊", "the pharmacy")),
    S("home", "girl", "OK! The pharmacy is next to the corner shop.", stop=QC("Where will they buy the medicine?", ["the pharmacy", "the butcher's", "the toy shop"], 0)),
    CAREER("teacher", "مين بيشتغل بالصيدليّة؟ الصيدلانيّ: In my job, I need to be careful and kind.", "stethoscope", "الصيدلانيّ"),
])
L.level(1, [
    QM("Match.", [("🥩", "butcher's"), ("🥕", "greengrocer's"), ("🐟", "fishmonger's"), ("💊", "pharmacy"), ("📰", "newsagent's"), ("🏪", "corner shop")]),
    QM("Match.", [("💍", "jeweller's"), ("⚽", "sports shop"), ("🎁", "gift shop"), ("📱", "phone shop"), ("👟", "shoe shop"), ("🧸", "toy shop")]),
    QM("Where can you buy it?", [("a newspaper", "the newsagent's"), ("a phone case", "the phone shop"), ("a football", "the sports shop"), ("fish", "the fishmonger's"), ("a teddy bear", "the toy shop")]),
])
L.level(2, [
    QF("Choose:", "I need to buy a necklace for my sister. We'll go to the ___.", ["jeweller's", "butcher's", "pharmacy"], 0),
    QF("Choose:", "My dad needs some meat. He'll go to the ___.", ["butcher's", "fishmonger's", "gift shop"], 0),
    QC("Which is written correctly?", ["the greengrocer's", "the greengrocers'", "the greengrocer"], 0),
    QSAY("Decide where you'll go. Say it:", [("💍", "I need to buy a necklace for my sister."), ("🎁", "We'll go to the jeweller's or the gift shop!")]),
])
L.level(3, [
    QWRITE("You and your partner need to buy three things. Decide where you'll go.", ["three things", "We'll go to the …"], min=20, checks=[("We'll go to", r"[Ww]e[’']ll go to")],
           model="I need some bread and milk. We'll go to the corner shop. My brother needs new trainers, so we'll go to the shoe shop. Mum needs medicine. We'll go to the pharmacy."),
])
L.quiz([QC("Where can you buy fruit and vegetables?", ["the greengrocer's", "the jeweller's", "the phone shop"], 0), QC("«newsagent's» sells …", ["newspapers and magazines", "fish", "shoes"], 0), QC("A small shop near your house is a …", ["corner shop", "sports shop", "gift shop"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 2
L = B.lesson(2, "u4-02-story-thief", "Story: stop, thief!", "44–45, 58",
             "Before you read: which shops can you see in the story?; listen and read (retold): buying a present for Mum, a phone case she really likes in the phone shop upstairs; an escalator (It's a machine which carries you upstairs and downstairs! How does it work? An escalator is actually three simple machines: a wheel, …); a man walks into one of the friends without saying sorry (What an unkind man! Are you OK?); in the phone shop: Is this the phone case which your mum likes? She loves the one which has the comet on it; Isn't that the man who walked into me earlier? He's stealing those phones!; Stop, thief! We have to stop him!; "
             "the friends describe the thief to the shop assistant (dark, curly hair, a black T-shirt, blue jeans and trainers, a blue sports bag, a moustache) — who is the thief?; after you read: number the sentences in the order of the story; values: I can show good citizenship; act out the story; design your own phone case and tell your partner about it.",
             ["Follows a mystery story and orders its events", "Identifies a person from a description of appearance and clothes", "Values good citizenship: telling an adult and helping safely"])
L.big("رأيتَ شخصاً يسرقُ من محلّ… ماذا يفعلُ المواطنُ الصالح؟ أن يطاردَه وحدَه، أم أن يُخبرَ الكبارَ ويصفَه بدقّة؟", None, emoji="🕵️")
L.trial("Before you read:", [QC("A machine which carries you upstairs is …", ["an escalator", "a telescope", "a wallet"], 0)])
L.film("Stop, thief!", [
    H("قصّةُ الوحدة: هديّةٌ لأمّ، ودرجٌ كهربائيّ، ورجلٌ غيرُ لطيف… ثمّ لصّ!", "Stop, thief!", kick="Story", sub="Unit 4"),
    TALE("تريدُ سلمى شراءَ غطاءِ هاتفٍ لأمّها، والمحلُّ في الطابقِ العلويّ. فيصعدونَ الدرجَ الكهربائيّ: It's a machine which carries you upstairs and downstairs!",
         "market", [("🛗", 800, 380, "grow", 1.5), ("👧", 650, 560, "walk", 1.0, (750, 420)), ("👦", 900, 560, "walk", 1.0, (900, 430))], cap="It's an escalator!"),
    TALE("وفجأةً يصطدمُ رجلٌ بسلمى ولا يعتذر! فيقولُ عمر: What an unkind man! Are you OK?",
         "market", [("🧔", 700, 450, "walk", 1.3, (1100, 450)), ("😣", 500, 520, "shake", 1.0)], cap="What an unkind man!"),
    CHAT("في محلِّ الهواتف يبحثونَ عن الغطاءِ الذي تحبُّه الأمّ: الغطاءُ الذي عليه مذنّب.",
         [("👦", "Is this the phone case which your mum likes?"), ("👧", "No, it isn't. She loves the one which has the comet on it.", True), ("👦", "This one?"), ("👧", "Yes, that's it!", True)], title="In the phone shop",
         stop=QC("Which phone case does Mum like?", ["the one with the comet on it", "the black one", "the one with a star"], 0)),
    TALE("ثمّ رأت سلمى الرجلَ نفسَه يدسُّ الهواتفَ في حقيبتِه: Isn't that the man who walked into me earlier? He's stealing those phones! Stop, thief!",
         "market", [("🧔", 900, 450, "shake", 1.3), ("📱", 1000, 380, "fall", 0.8), ("🎒", 950, 560, "pop", 1.0), ("❗", 600, 300, "pop", 1.2)], cap="Stop, thief!"),
    SENT("لم يطارداه وحدَهما، بل أخبرا البائعَ ووصفا اللصَّ بدقّة.",
         [("The thief has got dark, curly hair.", ["dark, curly hair"], "شعرٌ داكنٌ مجعّد", "👨‍🦱"), ("He's wearing a black T-shirt, blue jeans and trainers.", ["black T-shirt", "blue jeans", "trainers"], "قميصٌ أسود وبنطالُ جينز", "👕"), ("He had a blue sports bag and a moustache!", ["blue sports bag", "moustache"], "حقيبةٌ رياضيّةٌ زرقاء وشارب", "🎒")], title="Describing the thief",
         stop=QC("What colour was the thief's bag?", ["blue", "black", "red"], 0)),
    SL("قيمةُ القصّة: I can show good citizenship. المواطنُ الصالحُ يُخبرُ الكبارَ ويساعدُهم بأمان، ويصفُ ما رآهُ بدقّة.", ["🤝 I can show good citizenship."], title="Values"),
])
L.life("غطاء الهاتف", [
    S("class", "teacher", "Design your own phone case! Tell your partner about it.", card=("📱", "Design your phone case!")),
    S("class", "girl", "My phone case is purple. It's got a moon and stars on it.", card=("🌙", "a moon and stars")),
    S("class", "boy", "Mine is green, with the flag of Jordan on it!", card=("🇯🇴", "the flag of Jordan")),
    S("class", "girl", "Nice! Which one is stronger?", card=("💪", "stronger?")),
    S("class", "boy", "Mine! It's made of rubber.", stop=QC("What's on the girl's phone case?", ["a moon and stars", "the flag of Jordan", "a comet"], 0)),
    CAREER("teacher", "مين بيمسك اللصوص؟ الشرطي: In my job, I need to be brave and polite.", "amman-skyline", "الشرطيّ"),
])
L.level(1, [
    "After you read: number the sentences in the correct order.",
    QO("Put the story in order.", ["They go up the escalator.", "A man walks into Salma.", "The children see a man stealing a phone.", "Omar tries to stop the thief.", "The children look for the thief outside the shop.", "They tell the shop assistant about the thief."]),
    QTF("The phone shop is downstairs.", False),
    QTF("The man said sorry to Salma.", False),
])
L.level(2, [
    "Who is the thief? Read the description and choose.",
    QC("Dark, curly hair, a moustache, a black T-shirt, blue jeans, trainers and a blue sports bag:", ["👨‍🦱🥸 👕 black · 👖 blue · 🎒 blue", "👱 straight fair hair · 👔 white shirt · 🎒 red", "👨‍🦲 no hair · 🧥 green coat · 💼 brown"], 0),
    QM("Match.", [("What an unkind man!", "He didn't say sorry."), ("Stop, thief!", "He's stealing phones."), ("Are you OK?", "Yes, I am, thanks.")]),
    QSAY("Act out the story. Say:", [("❗", "Stop, thief!"), ("👨‍🦱", "The thief has got dark, curly hair.")]),
])
L.level(3, [
    QWRITE("Design your own phone case. Describe it to your partner.", ["colour", "what's on it", "what it's made of"], min=15, model="My phone case is blue and silver. It's got a rocket and some planets on it. It's made of strong plastic."),
    QWRITE("Values: you see someone stealing in a shop. What will you do? Write two good ideas.", ["two ideas", "safe and helpful"], min=12, model="I'll tell the shop assistant or a police officer. I'll describe the thief: his hair, his clothes and his bag."),
])
L.quiz([QC("An escalator is a machine which carries you …", ["upstairs and downstairs", "to the Moon", "to school"], 0), QC("«unkind» is the opposite of …", ["kind", "kid", "king"], 0), QC("Good citizens …", ["tell an adult and help safely", "run after thieves alone", "do nothing"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 3
L = B.lesson(3, "u4-03-who-which-where", "Grammar: who, which and where", "46",
             "Look back: tick the sentence in the picture (Isn't that the man who walked into me earlier? / Is this the phone case which your mum likes? / It's a machine which carries you upstairs and downstairs.); listen and repeat: It's the man who we saw earlier (person). That's the phone case which my mum wants (thing). We're in the shop where my brother works (place); "
             "circle the correct word: That's the girl who bought a ball from the sports shop. This is Sharp's Shoes. It's the shop where I buy all my shoes. Look, that's the boy who lives next door to us! Amer likes magazines which are about space. That's the house where my dad lived as a child; in pairs, describe a person, place or thing; your partner guesses (It's a shop where you can buy medicine. The pharmacy? Yes!).",
             ["Uses who for people, which for things and where for places", "Joins two ideas into one sentence with who / which / where", "Defines words for a partner to guess"])
L.big("«الصيدليّة هي المكانُ الذي نشتري منه الدواء»… بالعربيّة نقولُ الذي والتي، فكيف نقولُها بالإنجليزيّة؟", None, emoji="🔗")
L.trial("Try first:", [QC("It's a shop ___ you can buy medicine.", ["where", "who", "which"], 0)])
L.film("who · which · where", [
    H("نصلُ جملتينِ بكلمةٍ واحدة: who للأشخاص، ثمّ which للأشياء، ثمّ where للأماكن.", "who · which · where", kick="Grammar", sub="relative pronouns"),
    SENT("who للإنسان: It's the man who we saw earlier.",
         [("It's the man who we saw earlier.", ["who"], "إنّه الرجلُ الذي رأيناه", "🧔"), ("Isn't that the man who walked into me?", ["who"], "أليسَ هذا الرجلَ الذي اصطدمَ بي؟", "😣")], title="who = person"),
    SENT("which للشيءِ والحيوان: That's the phone case which my mum wants.",
         [("That's the phone case which my mum wants.", ["which"], "الغطاءُ الذي تريدُه أمّي", "📱"), ("It's a machine which carries you upstairs.", ["which"], "آلةٌ تحملُك إلى الأعلى", "🛗")], title="which = thing"),
    SENT("where للمكان: We're in the shop where my brother works.",
         [("We're in the shop where my brother works.", ["where"], "المحلُّ الذي يعملُ فيه أخي", "🏬"), ("That's the house where my dad lived as a child.", ["where"], "البيتُ الذي عاشَ فيه أبي", "🏠")], title="where = place",
         stop=QC("That's the boy ___ lives next door to us.", ["who", "which", "where"], 0)),
    CHAT("لعبةُ التعريف: نصفُ شخصاً أو مكاناً أو شيئاً، وزميلُنا يخمّن.",
         [("👧", "It's a shop where you can buy medicine."), ("👦", "The pharmacy?", True), ("👧", "Yes! Your turn."), ("👦", "It's a person who sells fish.", True), ("👧", "A fishmonger!")], title="Guess!",
         stop=QC("It's a thing ___ you use to call your friends.", ["which", "who", "where"], 0)),
])
L.life("لعبة التعريفات", [
    S("class", "teacher", "Describe a person, a place or a thing. Use who, which or where.", card=("🔗", "who · which · where")),
    S("class", "boy", "It's a place where you can see old statues.", card=("🏛️", "a place where …")),
    S("class", "girl", "The Jordan Museum!", card=("🗿", "the Jordan Museum")),
    S("class", "girl", "It's a person who helps sick animals.", card=("🐶", "a person who …")),
    S("class", "boy", "A vet!", stop=QC("A vet is a person ___ helps sick animals.", ["who", "which", "where"], 0)),
    CAREER("teacher", "مين بيكتب تعريفات الكلمات؟ مؤلّف القواميس: A dictionary is a book which explains words.", "amman-library", "مؤلّفُ القواميس"),
])
L.level(1, [
    "Look back! Tick the sentences from the story.",
    QBINS("In the story or not?", [("In the story", "✅"), ("Not in the story", "")], [("Isn't that the man who walked into me earlier?", 0), ("Is this the phone case which your mum likes?", 0), ("It's a machine which carries you upstairs and downstairs.", 0), ("That's the shop where I bought my shoes.", 1)]),
    QBINS("who, which or where?", [("who", "🧑"), ("which", "📦"), ("where", "📍")], [("a man", 0), ("a girl", 0), ("a phone case", 1), ("a machine", 1), ("a shop", 2), ("a house", 2)]),
])
L.level(2, [
    "Circle the correct word.",
    QF("Choose:", "That's the girl ___ bought a ball from the sports shop.", ["who", "which", "where"], 0),
    QF("Choose:", "This is Sharp's Shoes. It's the shop ___ I buy all my shoes.", ["where", "who", "which"], 0),
    QF("Choose:", "Look, that's the boy ___ lives next door to us!", ["who", "which", "where"], 0),
    QF("Choose:", "Amer likes magazines ___ are about space.", ["which", "who", "where"], 0),
    QF("Choose:", "Can you see that house? That's the house ___ my dad lived as a child.", ["where", "who", "which"], 0),
])
L.level(3, [
    QSAY("Describe for your partner to guess. Say it:", [("💊", "It's a shop where you can buy medicine."), ("🐟", "It's a person who sells fish.")]),
    QWRITE("Write three definitions: one person (who), one thing (which), one place (where).", ["who", "which", "where"], min=24,
           checks=[("who", r"\bwho\b"), ("which", r"\bwhich\b"), ("where", r"\bwhere\b")],
           model="A teacher is a person who helps children learn.\nA wallet is a thing which keeps your money.\nA library is a place where you can read books."),
])
L.quiz([QC("We use «where» for …", ["places", "people", "things"], 0), QC("A pilot is a person ___ flies planes.", ["who", "which", "where"], 0), QC("A key is a thing ___ opens doors.", ["which", "who", "where"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 4
L = B.lesson(4, "u4-04-money-have-to", "Vocabulary and grammar: money and have to", "47",
             "Money words: money box, purse, wallet, birthday money, save, spend, buy, sell; listen and sing (a QAIRA song: I stood outside the toy shop and saw a big, blue boat. I have to spend my birthday money, so I can buy that boat! I don't have to buy it now, I can save money every day …); listen and repeat: I have to / He has to spend my/his birthday money. I don't have to / He doesn't have to buy it now. Do you have to buy that boat? Yes, I do. / No, I don't. Does he have to buy that boat? Yes, he does. / No, he doesn't; "
             "in pairs ask and answer: What do you have to do at home? (I have to tidy my room! I don't have to tidy my room, but I have to help my mum.); information-gap pair work (Activity Book).",
             ["Names money words (money box, purse, wallet …) and the verbs save, spend, buy, sell", "Uses have to / has to and don't have to / doesn't have to for necessity", "Asks and answers Do you have to …? Does he have to …?"])
L.big("معكَ عيديّتُك: هل يجبُ أن تصرفَها اليوم؟ أم تستطيعُ أن تدّخرَها لشيءٍ أكبر؟", None, emoji="🐷")
L.trial("Try first:", [QC("You put coins in it to save money. It's a …", ["money box", "wallet", "shop"], 0)])
L.film("Saving and spending", [
    H("كلماتُ المال، ثمّ have to للضرورة، أمّا don't have to فلعدمِ الضرورة.", "have to · don't have to", kick="Vocabulary & grammar", sub="money"),
    WORDS("كلماتُ المال: money box الحصّالة، purse محفظةٌ نسائيّة، wallet محفظة، birthday money نقودُ عيدِ الميلاد، save يدّخر، spend يصرف، buy يشتري، sell يبيع.",
          [("🐷", "money box", "حصّالة"), ("👛", "purse", "محفظةٌ صغيرة"), ("👝", "wallet", "محفظة"), ("🎂", "birthday money", "نقودُ عيدِ الميلاد"), ("💰", "save", "يدّخر"), ("💸", "spend", "يصرف"), ("🛒", "buy", "يشتري"), ("🏷️", "sell", "يبيع")], title="Money"),
    EPAGE("أغنيةُ الدرس: القاربُ الأزرق.",
          ["I stood outside the toy shop, and I saw a big, blue boat.", "I have to spend my birthday money, so I can buy that boat!", "I don't have to buy it now, I can save money every day.", "But I have to spend my birthday money, so I can buy that boat!"], title="The big, blue boat", hl=["have", "don't", "spend", "save", "buy"]),
    SENT("have to: يجبُ عليّ. ومعَ he، she نقول has to. والنفي don't have to يعني: لستُ مضطرّاً.",
         [("I have to spend my birthday money.", ["have to"], "يجبُ أن أصرف", "💸"), ("He has to spend his birthday money.", ["has to"], "يجبُ أن يصرف", "👦"), ("I don't have to buy it now.", ["don't have to"], "لستُ مضطرّاً أن أشتريَه الآن", "⏳"), ("He doesn't have to buy it now.", ["doesn't have to"], "ليسَ مضطرّاً", "🙂")], title="have to",
         stop=QC("She ___ go to school on Friday. It's the weekend!", ["doesn't have to", "has to", "don't have to"], 0)),
    SENT("السؤالُ بـ Do، Does.",
         [("Do you have to buy that boat? Yes, I do. / No, I don't.", ["Do", "have to"], None, "⛵"), ("Does he have to buy that boat? Yes, he does. / No, he doesn't.", ["Does", "have to"], None, "❓")], title="Questions"),
    CHAT("ماذا يجبُ أن تفعلَ في البيت؟",
         [("👦", "What do you have to do at home?"), ("👧", "I have to tidy my room!", True), ("👦", "I don't have to tidy my room, but I have to help my mum.")], title="At home"),
])
L.life("الحصّالة", [
    S("home", "boy", "معي birthday money! I have to buy that big Lego set today!", card=("🧱", "I have to buy it!")),
    S("home", "dad", "You don't have to buy it now. فكّر شوي.", card=("⏳", "You don't have to buy it now.")),
    S("home", "girl", "If you save money every week, بتقدر تشتري أكبر!", card=("🐷", "save money")),
    S("home", "boy", "Hmm… OK. I'll put it in my money box.", card=("💰", "my money box")),
    S("home", "dad", "That's smart. Saving is a great habit.", stop=QC("What does the boy decide?", ["to save his money", "to spend it all today", "to sell his toys"], 0)),
    CAREER("teacher", "مين بيساعد الناس يدّخروا؟ موظّف البنك: You have to save a little every month.", "amman-skyline", "موظّفُ البنك"),
])
L.level(1, [
    QM("Match.", [("🐷", "money box"), ("👛", "purse"), ("👝", "wallet"), ("🎂", "birthday money"), ("💰", "save"), ("💸", "spend"), ("🛒", "buy"), ("🏷️", "sell")]),
    QM("Opposites.", [("buy", "sell"), ("save", "spend")]),
    QF("Choose:", "He ___ spend his birthday money.", ["has to", "have to", "haves to"], 0),
    QF("Choose:", "I ___ buy it now. I can wait.", ["don't have to", "doesn't have to", "have to"], 0),
])
L.level(2, [
    QF("Choose:", "___ you have to buy that boat? Yes, I do.", ["Do", "Does", "Are"], 0),
    QF("Choose:", "Does he have to buy that boat? No, he ___.", ["doesn't", "don't", "isn't"], 0),
    QO("Put the words in order.", ["What", "do", "you", "have", "to", "do", "at", "home?"]),
    QSAY("Answer about you. Say it:", [("🧹", "I have to tidy my room!"), ("🙂", "I don't have to cook, but I have to help my mum.")]),
])
L.level(3, [
    QWRITE("What do you have to do at home? What don't you have to do? Write about you and someone in your family.", ["have to", "don't have to", "has to / doesn't have to"], min=25,
           checks=[("have to", r"have to"), ("don't have to", r"don[’']t have to"), ("has to", r"has to|doesn[’']t have to")],
           model="I have to tidy my room and feed the cat. I don't have to cook. My brother has to take out the rubbish, but he doesn't have to wash the dishes."),
])
L.quiz([QC("«save» is the opposite of …", ["spend", "buy", "sell"], 0), QC("She ___ to do her homework.", ["has", "have", "having"], 0), QC("You put money in a … in your pocket.", ["wallet", "money box", "shop"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 5
L = B.lesson(5, "u4-05-corner-shop-price", "Culture and English in action: corner shops and asking for a price", "48–49",
             "Culture: the world of the corner shop (before you read: what do you buy from corner shops?): which shop will you go to when you need something quickly? most corner shops sell sweets, food, drinks, newspapers and magazines; in the UK also stamps, cleaning products and stationery (pens, greetings cards); in Australia a corner shop is a milk bar, in New Zealand a dairy (in the past they sold a lot of milk and ice cream, some were cafés); in New York a bodega, in other parts of the USA a convenience store; fun fact: South Korea has more convenience stores for each person than any other country; ask and answer: What does your corner shop sell? What do you like buying there?; project: make a TV advert for a shop (a name, what you sell, three things to say: This is the best gift shop. You'll find … We're good at …); "
             "English in action: asking for a price in a gift shop (Hi, can I look at a necklace which is in the window, please? Which necklace would you like? The one which has got the blue star on it. How much is it? It's fifteen dinars and fifty piastres. I haven't got enough money. I've only got thirteen dinars. How about the necklace which has a flower on it? That's twelve ninety-nine. I'll have that one, please. My pleasure!); go shopping for presents for your family; pronunciation: pay → payment, encourage → encouragement.",
             ["Compares corner shops around the world and in Jordan", "Asks for and says prices in dinars and piastres", "Makes a short advert for a shop"])
L.big("الدكّانُ في حارتِنا اسمُه في أستراليا milk bar، وفي نيويورك bodega! فما الذي يجمعُ كلَّ هذه المحلّاتِ الصغيرة؟", None, emoji="🏪")
L.trial("Before you read:", [QC("What do you buy from a corner shop?", ["sweets, drinks and bread", "cars", "houses"], 0)])
L.film("The world of the corner shop", [
    H("جولةٌ بينَ دكاكينِ العالم، ثمّ كيف نسألُ عن السعرِ ونشتري هديّة.", "The world of the corner shop", kick="Culture", sub="Shops around the world"),
    TALE("الدكّانُ قريبٌ وسريع: تجدُ فيه الحلوى والطعامَ والمشروباتِ والصحفَ والمجلّات. وفي بريطانيا يبيعُ أيضاً الطوابعَ وموادَّ التنظيفِ والقرطاسيّةَ مثلَ الأقلامِ وبطاقاتِ التهنئة.",
         "market", [("🍬", 450, 500, "pop", 1.0), ("🥤", 650, 470, "pop", 1.0), ("📰", 850, 490, "pop", 1.0), ("✉️", 1050, 470, "pop", 1.0), ("🖊️", 1200, 520, "pop", 0.9)], cap="A corner shop"),
    THEN("وللدكّانِ أسماءٌ كثيرة: في أستراليا milk bar، وفي نيوزيلندا dairy، لأنّها كانت تبيعُ الحليبَ والبوظة. وفي نيويورك bodega، وفي باقي أمريكا convenience store.", "Name", "Country",
         [("🥛", "milk bar", 0), ("🧀", "dairy", 0), ("🏙️", "bodega", 0), ("🇦🇺", "Australia", 1), ("🇳🇿", "New Zealand", 1), ("🇺🇸", "New York, USA", 1)], title="Many names, one shop",
         stop=QC("In New Zealand, a corner shop is called a …", ["dairy", "bodega", "milk bar"], 0)),
    SL("معلومةٌ طريفة: في كوريا الجنوبيّة أكبرُ عددٍ من المتاجرِ الصغيرةِ لكلِّ شخصٍ في العالم.", ["🇰🇷 South Korea", "the most convenience stores for each person"], title="Fun fact"),
    SENT("مشروعُ الدرس: إعلانٌ تلفزيونيٌّ لمحلّ.",
         [("This is the best gift shop.", ["the best"], "هذا أفضلُ محلِّ هدايا", "🎁"), ("You'll find beautiful cards and toys.", ["You'll find"], "ستجدُ…", "🔎"), ("We're good at wrapping presents!", ["We're good at"], "نحنُ ماهرونَ في…", "🎀")], title="A TV advert"),
    CHAT("English in action: في محلِّ الهدايا، ليث يريدُ قلادةً لأمّه.",
         [("👦", "Hi, can I look at a necklace which is in the window, please?"), ("👩", "Sure. Which necklace would you like?", True), ("👦", "The one which has got the blue star on it. How much is it?"), ("👩", "It's fifteen dinars and fifty piastres.", True)], title="How much is it?",
         stop=QC("How much is the necklace with the blue star?", ["15 dinars 50 piastres", "13 dinars", "12.99 dinars"], 0)),
    CHAT("لكنّ معه ثلاثةَ عشرَ ديناراً فقط، فتقترحُ البائعةُ قلادةً أرخص.",
         [("👦", "Oh, I haven't got enough money. I've only got thirteen dinars."), ("👩", "How about the necklace which has a flower on it? That's twelve ninety-nine.", True), ("👦", "OK, that's a good idea. I'll have that one, please. Thank you!"), ("👩", "My pleasure!", True)], title="I'll have that one"),
    VFORM("اللفظ: نضيفُ ment فنصنعُ اسماً: pay تصبحُ payment، والكلمةُ encourage تصبحُ encouragement.",
          [("pay", "payment", "💳"), ("encourage", "encouragement", "👏")], title="Pronunciation"),
])
L.life("هديّة لماما", [
    S("street", "girl", "Excuse me, how much is that mug which has a flower on it?", card=("☕", "How much is it?")),
    S("street", "seller", "It's four dinars and fifty piastres.", card=("🪙", "4.50 JD")),
    S("street", "girl", "I've only got four dinars…", card=("👛", "I've only got four dinars.")),
    S("street", "seller", "How about this one? It's three seventy-five.", card=("🌸", "3.75 JD")),
    S("street", "girl", "I'll have that one, please. Thank you!", stop=QC("How much is the second mug?", ["3 dinars 75 piastres", "4 dinars 50 piastres", "4 dinars"], 0)),
    CAREER("teacher", "مين بيبيع ويساعد الزبائن؟ البائع: Which one would you like?", "amman-skyline", "البائع"),
])
L.level(1, [
    QTF("Most corner shops sell sweets, food, drinks and newspapers.", True),
    QTF("In Australia, a traditional corner shop is called a bodega.", False),
    QTF("In the UK, corner shops also sell stamps and greetings cards.", True),
    QC("Which country has the most convenience stores for each person?", ["South Korea", "the UK", "Australia"], 0),
    QM("Match the name and the place.", [("milk bar", "Australia"), ("dairy", "New Zealand"), ("bodega", "New York"), ("convenience store", "other parts of the USA")]),
])
L.level(2, [
    QO("Put the conversation in order.", ["Hi, can I look at a necklace which is in the window, please?", "Sure. Which necklace would you like?", "The one which has got the blue star on it.", "How much is it?", "It's fifteen dinars and fifty piastres."]),
    QC("«It's fifteen fifty» means …", ["15 dinars and 50 piastres", "1,550 dinars", "50 dinars"], 0),
    QF("Choose:", "I'll ___ that one, please.", ["have", "has", "having"], 0),
    QC("The answer to «Thank you!» can be …", ["My pleasure!", "How much is it?", "Here it is."], 0),
    QSAY("Go shopping for presents. Say it:", [("🎁", "Can I look at the necklace which is in the window, please?"), ("💳", "How much is it?"), ("🙂", "I'll have that one, please.")]),
])
L.level(3, [
    QWRITE("Project: write a TV advert for a shop. Choose a name, what you sell and three things to say.", ["the shop's name", "what you sell", "You'll find …", "We're good at …"], min=25,
           checks=[("You'll find", r"[Yy]ou[’']ll find"), ("good at", r"good at")],
           model="Welcome to Petra Gifts! This is the best gift shop in Amman. You'll find beautiful sand bottles, cards and toys. We're good at wrapping presents. Come and visit us!"),
    QWRITE("What does your corner shop sell? What do you like buying there?", ["what it sells", "what you like buying"], min=15, model="My corner shop sells bread, milk, sweets and drinks. I like buying ice cream there in the summer."),
])
L.quiz([QC("How ___ is it?", ["much", "many", "long"], 0), QC("pay → ?", ["payment", "paytion", "paying"], 0), QC("«I haven't got enough money» means …", ["I can't pay for it", "I am rich", "I want two"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 6
EMAIL = ["Hi Ibrahim!", "Guess what? On Saturday I saw a store detective catch some thieves!",
         "In the sports shop near us, there were some trainers which I really wanted. For months, I saved money. Finally, on Saturday Dad and I went to buy them.",
         "Dad and I were waiting for the shop assistant when a man and a woman came into the shop. We saw them put some expensive trainers into their bags before the shop assistant came out of the storeroom with the trainers for me. They were thieves!",
         "I didn't know what to do. Then I noticed the woman nearby. She took out her purse, which had a lot of money in it. She opened her purse and counted the money loudly. The thieves watched her. Then she dropped her purse! As she walked away, she kicked it into the storeroom.",
         "The thieves went straight into the storeroom to get the purse. Then the woman suddenly came back, quickly shut the storeroom door and shouted for help. It turned out the woman was a store detective! The police came and took the thieves away! Can you imagine?",
         "From, Tareq"]
MAIL2 = ["Hi Nour,", "You asked for some advice about good places to shop in my city.",
         "On Rainbow Street there are a lot of great shops and there's also a market where you can buy delicious food. There's a fishmonger's, a butcher's and a greengrocer's at the market. I love the apples and pears from the greengrocer's!",
         "There's a big shopping centre where you can buy clothes and presents. There are gift shops, a jeweller's, shoe shops and a big toy shop which is called Happy Toys. My favourite shop is the toy shop, of course!", "From Mariam"]
L = B.lesson(6, "u4-06-skills-email", "Skills: an email about a store detective and an email about shops", "50–51",
             "Reading: before you read, what kind of text is it? (an email); listen and read Tareq's email to Ibrahim (he saved money for months for some trainers; a man and a woman put expensive trainers into their bags; a woman counted her money loudly, dropped her purse and kicked it into the storeroom; the thieves went in to get it; she shut the door and shouted for help: she was a store detective; the police took the thieves away); after you read: tick the best summary (tip: a summary should mention all the important points); "
             "listening: shopping in a town (main shopping street, an indoor market with cafés, a greengrocer's …, the name of the shopping centre, where to go for medicine); speaking: ask and answer where you like to go shopping; writing: read Mariam's email to Nour (Rainbow Street, a market with a fishmonger's, a butcher's and a greengrocer's, a big shopping centre with gift shops, a jeweller's, shoe shops and Happy Toys) — what does Mariam like to buy from the greengrocer's?; tip: we use an apostrophe after some shop names (the greengrocer's = the greengrocer's shop); write an email to a friend suggesting shops to visit where you live (plan, write: You asked for some advice about … At the market … At the shopping centre … I love …, check the apostrophes).",
             ["Chooses the summary that mentions all the important points", "Understands and gives information about where to shop", "Writes an email suggesting shops, using the apostrophe in shop names"])
L.big("محقّقةٌ متخفّيةٌ تصطادُ لصّين بحيلةٍ ذكيّة! كيف نلخّصُ قصّةً كهذه في ثلاثةِ أسطرٍ دونَ أن نُضيّعَ أهمَّ ما فيها؟", None, emoji="📧")
L.trial("Before you read:", [QC("A text that starts «Hi Ibrahim!» and ends «From, Tareq» is …", ["an email", "a recipe", "a fact file"], 0)])
L.film("The store detective", [
    H("مهاراتُ الوحدة: نقرأُ رسالةً ونختارُ أفضلَ ملخّص، ونستمعُ عن التسوّق، ونكتبُ رسالةً نقترحُ فيها محلّات.", "Skills", kick="Unit 4", sub="read · listen · speak · write"),
    EPAGE("رسالةُ طارق إلى إبراهيم.", EMAIL[:4], title="Guess what?", hl=["store", "detective", "saved", "thieves"]),
    EPAGE("وتتابعُ الرسالة.", EMAIL[4:], hl=["purse", "storeroom", "shut", "detective", "police"]),
    TALE("الحيلة: عدّت المرأةُ نقودَها بصوتٍ عالٍ، ثمّ أسقطت محفظتَها وركلتها إلى المخزن، فدخلَ اللصّانِ وراءَها، فأغلقت الباب: لقد كانت محقّقةَ المتجر!",
         "market", [("👛", 600, 560, "walk", 1.0, (1000, 560)), ("🚪", 1100, 450, "pop", 1.5), ("🕵️‍♀️", 450, 450, "pop", 1.3), ("🚓", 800, 300, "bounce", 1.0)], cap="It turned out she was a store detective!",
         stop=QC("Why did the woman drop her purse?", ["to trap the thieves in the storeroom", "because she was tired", "to buy trainers"], 0)),
    SL("الملخّصُ الجيّدُ يذكرُ كلَّ النقاطِ المهمّة: ادّخارُ طارق، ورؤيةُ اللصوص، وإمساكُ المحقّقةِ بهم، ومجيءُ الشرطة.", ["💰 Tareq saved money for trainers.", "👀 He saw thieves · 🕵️‍♀️ the store detective caught them.", "🚓 The police took them away."], title="A good summary"),
    EPAGE("رسالةُ مريم إلى نور عن محلّاتِ مدينتِها.", MAIL2, title="Hi Nour,", hl=["market", "greengrocer's", "fishmonger's", "butcher's", "jeweller's"],
          stop=QC("What does Mariam like to buy from the greengrocer's?", ["apples and pears", "fish", "toys"], 0)),
    SENT("أدواتُ كتابةِ الرسالة.",
         [("You asked for some advice about …", ["You asked for"], "سألتني عن…", "✉️"), ("At the market, there's a greengrocer's.", ["At the market", "greengrocer's"], "في السوق…", "🥕"), ("At the shopping centre, you can buy …", ["At the shopping centre"], "في المركزِ التجاريّ…", "🏬"), ("I love …", ["I love"], "أحبُّ…", "❤️")], title="Writing an email"),
])
L.life("أين نتسوّق؟", [
    S("park", "girl", "Where do you like to go shopping?", card=("🛍️", "Where do you like to go shopping?")),
    S("park", "boy", "I like to go to Souk Jara on Fridays. There are gift shops and food.", card=("🎁", "Souk Jara")),
    S("park", "girl", "I like the shopping centre where there's a big sports shop.", card=("⚽", "a big sports shop")),
    S("park", "boy", "And where do you buy medicine for your granny?", card=("💊", "medicine")),
    S("park", "girl", "At the pharmacy which is next to the bakery.", stop=QC("When does the boy go to Souk Jara?", ["on Fridays", "on Mondays", "every day"], 0)),
    CAREER("teacher", "مين بيكشف السرقات بالمحلّات؟ محقّق المتجر: In my job, I need to be clever and quiet.", "amman-skyline", "محقّقُ المتجر"),
])
L.level(1, [
    QREAD("Guess what?", EMAIL, gloss=[("store detective", "محقّقُ المتجر"), ("saved", "ادّخرت"), ("expensive", "غالية"), ("storeroom", "المخزن"), ("It turned out", "تبيّنَ أنّ")], src="an email from Tareq", prompt="Read the email. Tap the coloured words for their meaning."),
    "After you read: tick the best summary.",
    QC("Which summary mentions all the important points?", ["Tareq saved money to buy some trainers. In the sports shop he saw thieves stealing expensive trainers. The store detective caught the thieves. The police came and took the thieves away.",
                                                            "Tareq saved money to buy some trainers. In the sports shop he saw thieves stealing expensive trainers. The police came and took the thieves away."], 0),
    QTF("Tareq saved money for months.", True),
    QTF("The woman with the purse was a thief.", False),
])
L.level(2, [
    "Listening: read about shopping in Westport and complete.",
    QREAD("Shopping in Westport", ["The main shopping street in Westport is the High Street. There's an indoor market with cafés, a greengrocer's and a fishmonger's.", "The shopping centre is called the Riverside Centre. If you need medicine, go to the pharmacy in the shopping centre."], src="a QAIRA listening text", prompt="Read (or listen) and remember the details."),
    QC("The indoor market has cafés, a greengrocer's and a …", ["fishmonger's", "jeweller's", "toy shop"], 0),
    QC("The shopping centre is called the …", ["Riverside Centre", "High Street", "Happy Toys"], 0),
    QC("For medicine: go to the …", ["pharmacy", "butcher's", "newsagent's"], 0),
    QSAY("Where do you like to go shopping? Say it:", [("🛍️", "Where do you like to go shopping?"), ("🎁", "I like to go shopping in the market and the gift shop.")]),
])
L.level(3, [
    QWRITE("Write an email to a friend suggesting some shops to visit where you live. Plan: Which shops? At a shopping centre, a market or on a street? What special things can he/she buy there? Check your apostrophes!", ["Hi …,", "You asked for some advice about …", "At the market / shopping centre …", "I love …", "From …"], min=50,
           checks=[("You asked for", r"[Yy]ou asked for"), ("an apostrophe 's", r"\w+[’']s\b"), ("From", r"From")], start="Hi ",
           model="Hi Huda,\n\nYou asked for some advice about good places to shop in Irbid.\n\nOn University Street there are a lot of shops and cafés. At the market there's a butcher's and a greengrocer's. I love the strawberries from the greengrocer's!\n\nThere's a big shopping centre where you can buy clothes and shoes. My favourite shop is the bookshop, of course!\n\nFrom Rana"),
])
L.quiz([QC("A good summary mentions …", ["all the important points", "only the first sentence", "every small detail"], 0), QC("the greengrocer's =", ["the greengrocer's shop", "two greengrocers", "a green grocery bag"], 0), QC("Who caught the thieves?", ["the store detective", "Tareq's dad", "the shop assistant"], 0)])
L.save()
