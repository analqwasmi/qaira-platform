"""Grade 5 English (Jordan Team Together), semester 2 · Welcome back (Pupil's Book pp 4–7).
1 Story and vocabulary: what we learnt in the holidays (hobbies and technology from semester 1), describe a hobby.
2 Grammar and vocabulary: the past simple in an email and questions (Did you … at the weekend?), technology words."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from en import *

B = Book(5, "english", 2, lang="en")
B.unit(0, "Welcome back")

# ------------------------------------------------------------------------------------------------ 1
L = B.lesson(1, "w-01-holidays-hobbies", "Welcome back: what did you learn in the holidays?", "4–5",
             "Listen and read (retold with QAIRA's characters): the friends meet after the holidays (How were your holidays? Great! We went to see Granny and Grandpa. They've got all this new technology! I love this computer. Before I wrote letters, but now I just send emails. This smartwatch I bought is fantastic: I can make telephone calls and play games. I didn't do much. I learnt how to bake a cake, and I fixed some toys! Maybe you can fix my tablet! I'm not sure I can do that! I went to a holiday club: Science Club was great, we did amazing experiments. Look at me! I can juggle five balls at the same time! Throw me another ball! It looks like we all learnt something this summer!); how many balls is he juggling? how many types of technology can you see?; "
             "read the sentences and write the missing words; act out the story; listen and write the name (who did which hobby); describe a hobby, your partner guesses (You make this in the oven. Bake a cake?). Hobbies: bake a cake, do experiments, fix toys, juggle, make a pizza, throw a ball.",
             ["Understands a story about the holidays in the past", "Revises hobbies and technology words from semester 1", "Describes a hobby for a partner to guess"])
L.big("عطلةٌ كاملةٌ مضت: أحدُهم تعلّمَ الخَبز، وآخرُ أصلحَ ألعاباً، وثالثٌ صارَ يلعبُ بخمسِ كرات! وأنت، ماذا تعلّمتَ في العطلة؟", None, emoji="🎒")
L.trial("Try first:", [QC("What did you do in the holidays? — I ___ how to bake a cake.", ["learnt", "learn", "learning"], 0)])
L.film("Welcome back!", [
    H("أهلاً بعودتِكم في الفصلِ الثاني! نراجعُ الهواياتِ والتكنولوجيا، ونحكي عمّا فعلناه في العطلة بالماضي البسيط.", "Welcome back!", kick="Welcome", sub="Hobbies · technology · the past"),
    TALE("يلتقي الأصدقاءُ بعدَ العطلة، فتسألُ سلمى عمرَ عن عطلتِه: How were your holidays? لقد زارَ جدَّيه.",
         "school", [("👋", 500, 380, "pop", 1.2), ("👧", 750, 560, "bounce", 1.0), ("👦", 950, 560, "bounce", 1.0), ("☀️", 1250, 230, "glow", 1.1)], cap="How were your holidays?"),
    CHAT("عندَ الجدّينِ تكنولوجيا جديدة: حاسوبٌ يرسلُ البريد، وساعةٌ ذكيّة.",
         [("👦", "They've got all this new technology!"), ("👴", "Before I wrote letters, but now I just send emails.", True), ("👦", "And this smartwatch is fantastic. I can make telephone calls and play games!")], title="New technology"),
    CHAT("وماذا فعلَ الآخرون؟",
         [("👧", "I didn't do much. I learnt how to bake a cake, and I fixed some toys!"), ("👦", "Maybe you can fix my tablet!", True), ("👧", "I'm not sure I can do that!"), ("🧒", "I went to a holiday club. We did amazing experiments!", True)], title="What did you do?",
         stop=QC("Where did they do amazing experiments?", ["at Science Club", "at Granny's house", "at the shop"], 0)),
    TALE("ثمّ يصيحُ ليث: I can juggle five balls! يبدو أنّ كلَّ واحدٍ تعلّمَ شيئاً هذا الصيف.",
         "school", [("🤹", 800, 440, "bounce", 1.5), ("⚽", 620, 300, "float", 0.6), ("🏀", 980, 300, "float", 0.6), ("🎾", 800, 240, "float", 0.6)], cap="I can juggle five balls!",
         stop=QC("How many balls can he juggle?", ["five", "three", "ten"], 0)),
    WORDS("نراجعُ ستَّ هواياتٍ تعلّمناها في الفصلِ الأوّل.",
          [("🎂", "bake a cake", "يخبزُ كعكة"), ("🧪", "do experiments", "يُجري تجارب"), ("🔧", "fix toys", "يصلحُ الألعاب"), ("🤹", "juggle", "يلعبُ بالكرات"), ("🍕", "make a pizza", "يصنعُ بيتزا"), ("⚾", "throw a ball", "يرمي كرة")], title="Hobbies"),
    CHAT("لعبةُ وصفِ الهواية.",
         [("👧", "You make this in the oven."), ("👦", "Bake a cake?", True), ("👧", "Yes! Your turn."), ("👦", "You need three or more balls.", True), ("👧", "Juggle!")], title="Describe a hobby"),
])
L.life("أوّل يوم", [
    S("class", "teacher", "Welcome back! What did you learn in the holidays?", card=("🎒", "What did you learn?")),
    S("class", "girl", "I learnt how to make a pizza with my aunt!", card=("🍕", "make a pizza")),
    S("class", "boy", "I didn't do much… but I fixed my bike!", card=("🔧", "I fixed my bike")),
    S("class", "teacher", "Fixing things is a great skill!", card=("👍", "a great skill")),
    S("class", "girl", "It looks like we all learnt something!", stop=QC("What did the girl learn?", ["how to make a pizza", "how to juggle", "how to fix a bike"], 0)),
    CAREER("teacher", "مين بيصلّح الأجهزة؟ فنّي الصيانة: Maybe I can fix your tablet!", "gears", "فنّيُّ الصيانة"),
])
L.level(1, [
    "Read the sentences and write the missing words.",
    QF("Choose:", "Omar went to see his ___ and Grandpa.", ["Granny", "teacher", "friend"], 0),
    QF("Choose:", "Salma learnt how to bake a ___ and to ___ toys.", ["cake · fix", "pizza · throw", "cake · juggle"], 0),
    QF("Choose:", "The friends did amazing ___ in Science Club.", ["experiments", "cakes", "letters"], 0),
    QF("Choose:", "Laith learnt how to ___.", ["juggle", "fix toys", "bake"], 0),
    QF("Choose:", "Laith wants someone to ___ him another ball.", ["throw", "bake", "send"], 0),
])
L.level(2, [
    QM("Match.", [("🎂", "bake a cake"), ("🧪", "do experiments"), ("🔧", "fix toys"), ("🤹", "juggle"), ("🍕", "make a pizza"), ("⚾", "throw a ball")]),
    "Listen and write the name: read what Fatima and Amal did.",
    QBINS("Fatima or Amal?", [("Fatima", "👧"), ("Amal", "👩")], [("I made a pizza with my dad.", 0), ("I fixed my brother's toys.", 0), ("I did experiments at Science Club.", 1), ("I threw balls into a basket.", 1)]),
    QSAY("Act out the story. Say:", [("☀️", "How were your holidays?"), ("🤹", "Look at me! I can juggle five balls!")]),
])
L.level(3, [
    QWRITE("Describe a hobby in two clues. Your partner guesses.", ["two clues", "don't say the hobby"], min=10, model="You need a ball. You throw it to your friend. (throw a ball)"),
    QWRITE("What did you learn in the holidays? Write three sentences.", ["learnt / did / went", "three sentences"], min=18, checks=[("a past verb", r"\b(learnt|learned|went|did|made|played|visited|fixed)\b")],
           model="In the holidays, I went to Aqaba with my family. I learnt how to swim in the sea. I also made a pizza with my mum."),
])
L.quiz([QC("learn → past?", ["learnt", "learnted", "lernt"], 0), QC("You make a cake in the …", ["oven", "fridge", "bag"], 0), QC("How ___ your holidays?", ["were", "was", "did"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 2
L = B.lesson(2, "w-02-past-technology", "Welcome back: the past simple and technology", "6–7",
             "Look back: tick the sentence in the picture (I'm not sure I can do that! / They've got all this new technology! / I can juggle five balls at the same time!); listen and repeat: I learnt how to cook. What did you do? I didn't do much. How were your holidays?; put the pictures in order, listen and check; complete Grandpa's email with the correct form of the verbs (How was your weekend? Did you have a good time? Granny and I went to the seaside in Aqaba. We ate a lovely lunch and had ice creams after. There were a lot of people. Next, we visited a museum. We didn't get home until late. I sent some emails when we got back, but Granny didn't play games on her smartwatch: she was too tired.); email words: send, forward, attach; "
             "write one true and one false sentence about your weekend, your partner guesses; technology words: call, computer, email, keyboard, letter, mobile phone, study, smartwatch, tablet, telephone; listen and tick (What did Sami use to do his homework? What did Fadi's dad buy? What did Abeer send to her grandpa?); make questions and ask your partner (Did you study for a test at the weekend? Yes, I did. What about you? I did, too!).",
             ["Uses the past simple (regular, irregular, negative and questions) in an email", "Revises technology words and email words (send, forward, attach)", "Asks and answers Did you …? about the weekend"])
L.big("رسالةٌ من الجدِّ عن رحلتِه إلى العقبة… لكنّ أفعالَها كلَّها ناقصة! هل تستطيعُ إعادتَها إلى الماضي؟", "aqaba")
L.trial("Try first:", [QC("We ___ a lovely lunch yesterday.", ["ate", "eat", "eated"], 0)])
L.film("Grandpa's email", [
    H("نراجعُ الماضي البسيط: الأفعالُ المنتظمةُ والشاذّة، والنفيُ والسؤال، في رسالةٍ إلكترونيّة.", "The past simple", kick="Welcome", sub="Grammar review"),
    SENT("نتذكّرُ التراكيب.",
         [("I learnt how to cook.", ["learnt"], "تعلّمتُ الطبخ", "🍳"), ("What did you do?", ["did", "do"], "ماذا فعلت؟", "❓"), ("I didn't do much.", ["didn't", "do"], "لم أفعلْ الكثير", "🤷"), ("How were your holidays?", ["were"], "كيف كانت عطلتُك؟", "☀️")], title="The past simple"),
    WORDS("ثلاثُ كلماتٍ للبريدِ الإلكترونيّ: الإرسال، وإعادةُ التوجيه، والإرفاق.",
          [("📤", "send", "يرسل"), ("↪️", "forward", "يعيدُ توجيه"), ("📎", "attach", "يُرفق")], title="Email words"),
    EPAGE("رسالةُ الجدّ بعدَ إكمالِ الأفعال.",
          ["Hi Salma,", "This is Grandpa! How was your weekend? Did you have a good time? Granny and I went to the seaside in Aqaba. It was lovely.", "We ate a lovely lunch and had ice creams after. There were a lot of people there. Next, we visited a museum. We didn't get home until late.",
           "I sent some emails when we got back, but Granny didn't play games on her smartwatch: she was too tired.", "Love, Grandpa"], title="Hi Salma,", hl=["was", "have", "went", "ate", "had", "were", "visited", "get", "sent", "play"]),
    VFORM("الأفعالُ في الرسالة: الشاذّةُ تتغيّر، والمنتظمةُ تأخذُ ed، أمّا بعدَ didn't فيعودُ الفعلُ إلى أصله.",
          [("be", "was / were", "🙂", "irregular"), ("go", "went", "🚗", "irregular"), ("eat", "ate", "🍽️", "irregular"), ("send", "sent", "📤", "irregular"), ("visit", "visited", "🏛️", "/-ed/"), ("not get", "didn't get", "🌙", "negative")], title="Verbs in the email",
          stop=QC("Granny ___ games on her smartwatch.", ["didn't play", "didn't played", "not played"], 0)),
    WORDS("ونراجعُ كلماتِ التكنولوجيا.",
          [("📞", "call", "يتّصل"), ("🖥️", "computer", "حاسوب"), ("📧", "email", "بريد"), ("⌨️", "keyboard", "لوحةُ مفاتيح"), ("✉️", "letter", "رسالة"), ("📱", "mobile phone", "هاتفٌ محمول"), ("📖", "study", "يدرس"), ("⌚", "smartwatch", "ساعةٌ ذكيّة"), ("📲", "tablet", "جهازٌ لوحيّ"), ("☎️", "telephone", "هاتف")], title="Technology"),
    CHAT("نسألُ زميلَنا عن عطلةِ نهايةِ الأسبوع.",
         [("👦", "Did you study for a test at the weekend?"), ("👧", "Yes, I did. What about you?", True), ("👦", "I did, too! Did you call a friend?"), ("👧", "No, I didn't.", True)], title="Did you …?"),
])
L.life("صادق ولا كاذب؟", [
    S("home", "girl", "I visited the Dead Sea and played tennis with a camel.", card=("🐪", "one true, one false")),
    S("home", "boy", "The camel one is false!", p="boy:happy", card=("❌", "false!")),
    S("home", "girl", "Right! Your turn.", card=("🔁", "Your turn.")),
    S("home", "boy", "I ate twenty sandwiches for breakfast.", card=("📧", "sent · ate")),
    S("home", "girl", "Twenty sandwiches? Impossible!", stop=QC("Which sentence is false?", ["I ate twenty sandwiches.", "I visited the Dead Sea."], 0)),
    CAREER("teacher", "مين بيرسل إيميلات كتير؟ السكرتير: I attach the files and send them.", "radio-studio", "السكرتير"),
])
L.level(1, [
    "Look back! Tick the sentences from the story.",
    QBINS("In the story or not?", [("In the story", "✅"), ("Not in the story", "")], [("I'm not sure I can do that!", 0), ("They've got all this new technology!", 0), ("I can juggle five balls at the same time!", 0), ("I can fly a plane!", 1)]),
    "Complete Grandpa's email.",
    QF("Choose:", "How ___ (be) your weekend? Did you ___ (have) a good time?", ["was · have", "were · had", "is · has"], 0),
    QF("Choose:", "Granny and I ___ (go) to the seaside in Aqaba.", ["went", "goed", "go"], 0),
    QF("Choose:", "We ___ (eat) a lovely lunch and ___ (have) ice creams after.", ["ate · had", "eated · haved", "eat · have"], 0),
    QF("Choose:", "There ___ (be) a lot of people there.", ["were", "was", "are"], 0),
    QF("Choose:", "Next, we ___ (visit) a museum. We ___ (not get) home until late.", ["visited · didn't get", "visit · not got", "visited · didn't got"], 0),
    QF("Choose:", "I ___ (send) some emails, but Granny ___ (not play) games.", ["sent · didn't play", "sended · didn't played", "send · not play"], 0),
])
L.level(2, [
    QM("Match.", [("📞", "call"), ("🖥️", "computer"), ("⌨️", "keyboard"), ("✉️", "letter"), ("⌚", "smartwatch"), ("📲", "tablet")]),
    QM("Match the email words.", [("send", "يرسل"), ("forward", "يعيدُ توجيه"), ("attach", "يُرفق")]),
    "Listen and tick: read and choose.",
    QC("Sami: «I did my homework on my dad's computer.» What did Sami use?", ["a computer", "a tablet"], 0),
    QC("Fadi: «My dad bought a new smartwatch at the weekend.» What did Fadi's dad buy?", ["a smartwatch", "a mobile phone"], 0),
    QC("Abeer: «I sent a letter to my grandpa.» What did Abeer send?", ["a letter", "an email"], 0),
    QSAY("Ask your partner. Say it:", [("📖", "Did you study for a test at the weekend?"), ("✅", "Yes, I did. What about you?")]),
])
L.level(3, [
    QWRITE("Write one true and one false sentence about what you did at the weekend. Your partner guesses which one is true.", ["two past sentences", "one true, one false"], min=12,
           model="I visited my cousins in Madaba. I swam with a dolphin in my bathroom."),
])
L.quiz([QC("send → past?", ["sent", "sended", "sand"], 0), QC("___ you call a friend? No, I didn't.", ["Did", "Do", "Were"], 0), QC("To add a photo to an email, you …", ["attach it", "forward it", "call it"], 0)])
L.save()
