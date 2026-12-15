"""Grade 5 English (Jordan Team Together), semester 1 · Unit 1 «Talent show» (Pupil's Book pp 8–17).
1 Vocabulary: personality adjectives + jobs (In my job, I need to be …) + the prefix un- (pronunciation).
2 Story: the talent show (retold with QAIRA's characters), values, a house-number puzzle.
3 Grammar: comparative and superlative adjectives (-er/-est, more/most, irregular good/bad, tidier, bigger).
4 Vocabulary and grammar: hobbies and be good at / great at / not very good at.
5 Culture: good manners around the world (+ project) · English in action: describing people.
6 Skills: reading a report (Class 5B activity day), listening, speaking about family, writing about someone important."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from en import *

B = Book(5, "english", 1, lang="en")
B.unit(1, "Talent show")

# ------------------------------------------------------------------------------------------------ 1
L = B.lesson(1, "u1-01-personality", "Vocabulary: what are people like?", "8–9, 15",
             "Unit opener: What words can describe people you know? (a busy picture of a park with a talent show: what doesn't belong, who is dropping litter, where is the sandcastle, someone with a moustache and someone with a beard); personality adjectives: shy, confident, lazy, hard-working, friendly, cheerful, kind, quiet, polite, rude, tidy, untidy; look for the words in the picture; "
             "finish the sentences: I'm a waiter / a doctor / an actor / a school pupil. In my job, I need to be …; read your descriptions to a partner, can they guess the job? (I need to be kind and hard-working. A doctor? Yes!); pronunciation: the prefix un- (untidy, unfriendly, unhappy, unlucky, unwell, unsafe) and a tongue twister.",
             ["Uses twelve personality adjectives to describe people", "Says what a job needs (In my job, I need to be …) and guesses jobs from descriptions", "Makes opposites with un- and says them with the right stress"])
L.big("الطبيب يحتاج أن يكون kind، والممثّل confident… وأنت؟ ما الصفةُ التي تحتاجُها أكثرَ في حياتك؟", "stadium")
L.trial("Try first:", [
    QC("A person who always says «please» and «thank you» is:", ["polite", "rude", "lazy"], 0),
    QC("The opposite of «happy» is:", ["unhappy", "inhappy", "nothappy"], 0),
])
L.film("What are they like?", [
    H("في هذه الوحدة: صفاتُ الشخصيّة. ليس شكلَ الإنسانِ هذه المرّة، بل طبعُه: هل هو خجول؟ واثق؟ مجتهد؟ وسنستعملُ السؤال: What's she like?", "Talent show", kick="Unit 1", sub="Personality adjectives"),
    TALE("في الحديقةِ عرضُ مواهب: طفلٌ خجولٌ يختبئُ خلفَ شجرة، وفتاةٌ واثقةٌ على المسرح، وشخصٌ يرمي القمامةَ على الأرض… كيف نصفُهم بالإنجليزيّة؟",
         "garden", [("🎭", 1100, 300, "glow", 1.4), ("🌳", 420, 480, "sway", 1.6), ("🙈", 470, 560, "shake", 0.9), ("🎤", 1000, 520, "bounce", 1.1)], cap="Talent show"),
    WORDS("الصفاتُ الستُّ الأولى: shy خجول، confident واثق، lazy كسول، hard-working مجتهد، friendly ودود، cheerful مرِح.",
          [("🙈", "shy", "خجول"), ("😎", "confident", "واثقٌ بنفسه"), ("🛋️", "lazy", "كسول"), ("📚", "hard-working", "مجتهد"), ("🤝", "friendly", "ودود"), ("😄", "cheerful", "مرِح")], title="Personality 1"),
    WORDS("والستُّ الأخرى: kind لطيفٌ طيّب، quiet هادئ، polite مؤدّب، rude وقِح، tidy مرتّب، untidy فوضويّ.",
          [("💗", "kind", "طيّبٌ لطيف"), ("🤫", "quiet", "هادئ"), ("🙏", "polite", "مؤدّب"), ("😠", "rude", "وقِح"), ("🧺", "tidy", "مرتّب"), ("🧦", "untidy", "فوضويّ")], title="Personality 2",
          stop=QC("He never cleans his room. He's ___.", ["untidy", "tidy", "polite"], 0)),
    SENT("لكلِّ مهنةٍ صفاتٌ تحتاجُها. يقولُ الطبيب: In my job, I need to be kind. والممثّلُ يحتاجُ أن يكونَ confident، والنادلُ polite.",
         [("I'm a doctor. In my job, I need to be kind.", ["need to be", "kind"], "طبيب: أحتاجُ أن أكونَ طيّباً", "🩺"), ("I'm an actor. In my job, I need to be confident.", ["confident"], "ممثّل: أحتاجُ أن أكونَ واثقاً", "🎭"), ("I'm a waiter. In my job, I need to be polite.", ["polite"], "نادل: أحتاجُ أن أكونَ مؤدّباً", "🍽️")], title="In my job, I need to be …"),
    CHAT("ولعبةُ التخمين: أصفُ صفاتِ المهنة، وصديقي يخمّنها.",
         [("👦", "I need to be kind and hard-working."), ("👧", "A doctor?", True), ("👦", "Yes!")], title="Guess the job",
         stop=QC("I need to be friendly and quiet with books. I'm a …", ["librarian", "footballer", "actor"], 0)),
    VFORM("نصنعُ الضدَّ بإضافةِ un في أوّلِ الصفة: الصفةُ tidy تصبحُ untidy، والصفةُ happy تصبحُ unhappy. ونلفظُ un خفيفةً قصيرة.",
          [("tidy", "untidy", "🧦"), ("friendly", "unfriendly", "😒"), ("happy", "unhappy", "😢"), ("lucky", "unlucky", "🍀"), ("well", "unwell", "🤒"), ("safe", "unsafe", "⚠️")], title="un- = not"),
    SENT("ونجرّبُ جملةً سريعةً تتكرّرُ فيها البادئةُ un. نقرؤها ببطء، ثمّ بسرعة!",
         [("My brother is untidy and unlucky.", ["untidy", "unlucky"], None, "🧦"), ("He's unhappy when he's unwell!", ["unhappy", "unwell"], None, "🤒")], title="Tongue twister"),
])
L.life("ودود ولا خجول؟", [
    S("class", "teacher", "بدنا نختار مقدّم لحفلة المدرسة. شو لازم يكون؟", card=("🎤", "a presenter")),
    S("class", "girl", "Confident! ما بصير يكون shy قدّام الناس.", p="girl:point", card=("😎", "confident")),
    S("class", "boy", "And polite، يسلّم على الضيوف ويشكرهم.", card=("🙏", "polite")),
    S("class", "girl", "بس أنا شوي quiet… بقدر أصير confident؟", p="girl:think", card=("🤫", "quiet → confident")),
    S("class", "teacher", "أكيد! الثقة بتنبني بالتدريب. Practice makes you confident.", stop=QC("What does a presenter need to be?", ["confident and polite", "shy and lazy", "rude and untidy"], 0)),
    CAREER("teacher", "مين لازم يكون kind and patient بشغله؟ الممرّض: In my job, I need to be kind.", "stethoscope", "الممرّض"),
])
L.level(1, [
    QM("Match the words and the pictures.", [("🙈", "shy"), ("😎", "confident"), ("🛋️", "lazy"), ("📚", "hard-working"), ("🤝", "friendly"), ("😄", "cheerful")]),
    QM("Match.", [("💗", "kind"), ("🤫", "quiet"), ("🙏", "polite"), ("😠", "rude"), ("🧺", "tidy"), ("🧦", "untidy")]),
    QBINS("Good or not so good?", [("😀 good", ""), ("🙁 not so good", "")],
          [("kind", 0), ("polite", 0), ("hard-working", 0), ("rude", 1), ("lazy", 1), ("untidy", 1)]),
    QF("Choose:", "She always helps other people. She's very ___.", ["kind", "rude", "lazy"], 0),
    QF("Choose:", "He doesn't like talking in front of the class. He's ___.", ["shy", "confident", "cheerful"], 0),
])
L.level(2, [
    "Finish the sentences.",
    QC("I'm a waiter. In my job, I need to be …", ["polite and friendly", "rude and lazy", "untidy"], 0),
    QC("I'm a doctor. In my job, I need to be …", ["kind and hard-working", "lazy and rude", "shy"], 0),
    QC("I'm an actor. In my job, I need to be …", ["confident", "shy", "quiet"], 0),
    QM("Make the opposite with un-.", [("tidy", "untidy"), ("friendly", "unfriendly"), ("happy", "unhappy"), ("lucky", "unlucky"), ("well", "unwell"), ("safe", "unsafe")]),
    QF("Choose:", "Don't play near the road. It's ___.", ["unsafe", "unlucky", "untidy"], 0),
    QSAY("Say the tongue twister:", [("🧦", "My brother is untidy and unlucky."), ("🤒", "He's unhappy when he's unwell!")]),
])
L.level(3, [
    QWRITE("I'm a school pupil. At school, I need to be … Write two sentences and say why.", ["two adjectives", "because …"], min=12, checks=[("need to be", r"need to be"), ("because", r"because")],
           model="At school, I need to be hard-working because I want to learn. I need to be friendly because I want to have friends."),
    QWRITE("Describe a job for your partner to guess: In my job, I need to be …", ["two or three adjectives"], min=8, model="In my job, I need to be friendly, polite and quick. (a waiter)"),
])
L.quiz([QC("The opposite of «polite»:", ["rude", "kind", "quiet"], 0), QC("The opposite of «tidy»:", ["untidy", "intidy", "notidy"], 0), QC("She is always happy and smiling. She's ___.", ["cheerful", "lazy", "rude"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 2
L = B.lesson(2, "u1-02-story-talent-show", "Story: the talent show", "10–11",
             "Before you read: which fruit can you see in the story? (a banana); listen and read the story (retold): at the school talent show a friend performs poems and is very confident (more confident than me), another is good at juggling but feels worse and worse; when did you last eat something? At lunchtime. That was hours ago! Have this banana. You need to eat something every three hours; "
             "a cat runs onto the stage (You're the cutest cat ever! You're very friendly, aren't you?); everyone helps; the cat's collar: its name and street, but the house number can't be read (thirteen? fifteen?); where does the cat live? (a number puzzle, Solve it); after you read: what happens first? (the children start watching the talent show / the juggler eats a banana; the cat runs onto the stage / a friend comes to help); act out the story; values: I help my friends develop their talents; design your own house number and share.",
             ["Follows the sequence of events in a picture story and tells what happens first", "Finds expressions of feelings and encouragement (She looks so confident! You're good at …)", "Values helping friends develop their talents"])
L.big("على المسرح، وأمامَ كلِّ المدرسة، تبدأُ يداكَ ترتجفان… ماذا يفعلُ الصديقُ الحقيقيُّ في تلك اللحظة؟", None)
L.trial("Before you read:", [QC("Which fruit gives you quick energy?", ["a banana", "a lemon", "a coconut"], 0)])
L.film("The talent show", [
    H("قصّةُ الوحدة: عرضُ المواهبِ في مدرسةِ سلمى وعمر. انتبهْ إلى الصفات، مثل: confident، shy، friendly. وانتبهْ إلى الأحداث: ماذا حدثَ أوّلاً؟", "The talent show", kick="Story", sub="Unit 1"),
    TALE("بدأَ العرض. دينا تُلقي قصيدةً بثقة، وسلمى تهمس: She's more confident than I am!",
         "stage", [("🎤", 800, 480, "bounce", 1.3), ("👧", 800, 560, "sway", 1.0), ("👏", 1150, 600, "shake", 1.0)], cap="She's very confident!",
         stop=QC("Who is more confident?", ["Dina", "Salma"], 0)),
    CHAT("لكنّ سلمى تشعرُ بالتعب، فيسألُها عمر متى أكلت آخرَ مرّة. أكلت وقتَ الغداء، قبلَ ساعات! فيعطيها موزة.",
         [("👦", "When did you last eat something?", True), ("👧", "At lunchtime."), ("👦", "That was hours ago! Here, have this banana.", True), ("👦", "You need to eat something every three hours!", True)], title="Ten minutes before her turn",
         stop=QC("Why does Salma feel worse?", ["She didn't eat for hours.", "She is shy.", "She is lazy."], 0)),
    TALE("جاءَ دورُ سلمى في رمي الكرات، أي juggling. وفجأةً تركضُ قطّةٌ إلى المسرح! Watch out for the cat!",
         "stage", [("🐈", 600, 560, "walk", 1.3, (1000, 560)), ("🤹", 900, 460, "bounce", 1.2), ("😮", 1200, 300, "pop", 1.0)], cap="Watch out for the cat!",
         stop=QC("What runs onto the stage?", ["a cat", "a dog", "a rabbit"], 0)),
    TALE("اضطربت سلمى، فركضَ عمر: I'm coming! I can help! وأكملا العرضَ معاً، والجميعُ يصفّق: She looks so confident!",
         "stage", [("🤹", 800, 460, "bounce", 1.3), ("🤝", 1050, 520, "pop", 1.1), ("👏", 400, 600, "shake", 1.2)], cap="I can help!"),
    SENT("وفي النهايةِ نقرأُ طوقَ القطّة: اسمُها لولو، وتسكنُ في شارعِ الاستقلال. لكنّ رقمَ البيتِ غيرُ واضح: Thirteen? Fifteen?",
         [("Her name's Lulu.", ["Lulu"], "اسمُها لولو", "🐈"), ("She lives on Istiklal Street.", ["Istiklal Street"], "تسكنُ في شارعِ الاستقلال", "🏠"), ("Thirteen? Fifteen?", ["Thirteen", "Fifteen"], "13؟ 15؟", "🔢")], title="Where does Lulu live?"),
    SL("قيمةُ القصّة: I help my friends develop their talents. أساعدُ أصدقائي على تنميةِ مواهبهم، كما ساعدَ عمرُ سلمى.", ["🤝 I help my friends develop their talents."], title="Values"),
])
L.life("موهبة رنا", [
    S("class", "girl", "رنا بترسم كتير حلو، بس She's very shy، ما بتفرجي حدا.", p="girl:think", card=("🎨", "She's shy")),
    S("class", "boy", "خلّينا نشجّعها: You're great at drawing, Rana!", card=("👍", "You're great at drawing!")),
    S("class", "teacher", "فكرة حلوة. بنعمل معرض صغير لرسوماتها.", card=("🖼️", "a small show")),
    S("class", "girl", "وأنا بوقف جنبها وقت المعرض، عشان تحسّ إنها مش لحالها.", card=("🤝", "I can help!")),
    S("class", "boy", "Look! She looks so confident now!", stop=QC("How do the friends help Rana?", ["They encourage her and stay with her.", "They laugh at her.", "They take her pictures."], 0)),
    CAREER("teacher", "مين شغله يطوّر مواهب الناس؟ المدرّب: In my job, I need to be patient and cheerful.", "stadium", "المدرّب"),
])
L.level(1, [
    QTF("Dina is great at performing poems.", True),
    QTF("Salma ate something ten minutes ago.", False),
    QC("You need to eat something every …", ["three hours", "ten minutes", "day"], 0),
    QC("«She looks so confident! She doesn't seem shy at all!» means she looks …", ["confident", "shy", "unwell"], 0),
    QC("What happens first?", ["The children start watching the talent show.", "Salma eats a banana."], 0),
    QC("What happens first?", ["The cat runs onto the stage.", "Omar comes to help Salma."], 0),
])
L.level(2, [
    QO("Put the story in order.", ["Dina performs a poem.", "Salma feels worse and worse.", "Omar gives Salma a banana.", "A cat runs onto the stage.", "Omar helps Salma finish her show."]),
    QBINS("Who says it?", [("Salma", "👧"), ("Omar", "👦")], [("I'm feeling worse and worse.", 0), ("Here, have this banana.", 1), ("I can't get them out!", 0), ("I'm coming! I can help!", 1)]),
    "Solve it: Lulu's house number is between twelve and sixteen. It is an odd number, and it is not thirteen.",
    QN("What is Lulu's house number?", 15),
    QSAY("Act out the story. Say:", [("🎤", "She looks so confident!"), ("🍌", "Here, have this banana."), ("🐈", "You're the cutest cat ever!")]),
])
L.level(3, [
    QWRITE("Design your own house number and describe it: This is my house number. It's got a picture of … on it.", ["the number", "a picture", "colours"], min=12,
           model="This is my house number. It's twenty-four. It's blue and white, and it's got a picture of an olive tree on it."),
    QWRITE("Values: How can you help a friend develop his or her talent? Write two ideas.", ["two ideas"], min=10),
])
L.quiz([QC("«Watch out!» means:", ["Be careful!", "Sit down!", "Good luck!"], 0), QC("She's more confident ___ I am.", ["than", "that", "then"], 0), QC("The cat is very ___. It isn't shy.", ["friendly", "rude", "lazy"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 3
L = B.lesson(3, "u1-03-comparatives", "Grammar: shorter, the shortest, more, the most", "12",
             "Look back: tick the sentence in the picture (You need to eat something every three hours! / You're the cutest cat ever! / Watch out for the cat!); listen and repeat: My mum is shorter than me. She's the shortest person in our family! I'm more hard-working than my best friend. I'm the most hard-working person in my swimming class; "
             "irregular adjectives: good → better → the best, bad → worse → the worst; spelling: tidy → tidier → the tidiest, big → bigger → the biggest; read and write the adjectives: Laila is more hard-working than anyone else; she is better than me at schoolwork; she's the best student in our class; the most hard-working person in the school; Farid is the most cheerful boy in the street; his friend Omar is quieter than Farid; Asma is more untidy than Amer; Amer's room is the tidiest room on the street.",
             ["Forms comparatives and superlatives with -er/-est and more/the most", "Uses the irregular forms better/best, worse/worst and the spelling changes (tidier, bigger)", "Compares people with than and the …-est in our family/class"])
L.big("أطولُ إنسانٍ في عائلتك؟ أسرعُ طالبٍ في صفّك؟ نقارنُ كلَّ يوم… والإنجليزيّةُ لها قانونٌ دقيقٌ للمقارنة.", None)
L.trial("Try first:", [QC("My dad is ___ than me.", ["taller", "more tall", "tallest"], 0)])
L.film("Comparing people", [
    H("نقارنُ بين شخصين بـ than، ونختارُ الأوّلَ في مجموعةٍ بـ the …est. والكلماتُ الطويلةُ تأخذُ more، ثمّ the most.", "Comparatives & superlatives", kick="Grammar", sub="-er · -est · more · most"),
    CMPE("نقارنُ الأطوال: أنا أطولُ من أمّي، وأبي هو الأطولُ في العائلة. والعكس: My mum is shorter than me.",
         [("👩", "Mum", 150), ("👧", "me", 155), ("👨", "Dad", 182)], ("tall", "taller", "the tallest"), pair=[1, 0], unit="cm", title="tall · taller · the tallest"),
    SENT("الصفاتُ القصيرةُ تأخذُ er للمقارنة، ثمّ est للتفضيل، مثل: shorter، the shortest. والصفاتُ الطويلةُ مثل hard-working تأخذُ more، ثمّ the most.",
         [("My mum is shorter than me.", ["shorter", "than"], "أمّي أقصرُ منّي", "👩"), ("She's the shortest person in our family!", ["the shortest"], "الأقصرُ في عائلتنا", "📏"), ("I'm more hard-working than my best friend.", ["more", "than"], "أكثرُ اجتهاداً من صديقي", "📚"), ("I'm the most hard-working person in my class.", ["the most"], "الأكثرُ اجتهاداً", "🏆")], title="-er / more"),
    VFORM("صفاتٌ شاذّةٌ نحفظُها: good تصبحُ better ثمّ the best، أمّا bad فتصبحُ worse ثمّ the worst. وفي التهجئة: الحرفُ y يصبحُ i في tidier، ونضاعفُ g في bigger.",
          [("good", "better · the best", "👍"), ("bad", "worse · the worst", "👎"), ("tidy", "tidier · the tidiest", "🧺", "/y → i/"), ("big", "bigger · the biggest", "🐘", "/gg/")], title="Irregular adjectives",
          stop=QC("Laila is the ___ student in our class.", ["best", "goodest", "most good"], 0)),
    CHAT("أمثلةٌ من شارعِنا: فريدٌ هو الأكثرُ مرحاً، وصديقُه عمرُ أهدأُ منه، وغرفةُ عامرٍ هي الأكثرُ ترتيباً.",
         [("👧", "Laila is more hard-working than anyone else I know."), ("👦", "Farid is the most cheerful boy in the street.", True), ("🤫", "Omar is quieter than Farid."), ("🧺", "Amer's room is the tidiest room on the street!", True)], title="Our street"),
])
L.life("أطول واحد بالصف", [
    S("class", "boy", "أنا taller than you، ليان!", p="boy:happy", card=("📏", "taller than")),
    S("class", "girl", "صح، بس أنا the tallest girl in the class.", card=("🏆", "the tallest")),
    S("class", "teacher", "وفي التهجئة؟ مين بيعرف big؟", card=("🐘", "big → ?")),
    S("class", "boy", "bigger! بنكرّر الـ g. And the biggest!", card=("✏️", "bigger · the biggest")),
    S("class", "teacher", "Good, better, the best!", stop=QC("big → ?", ["bigger", "biger", "more big"], 0)),
    CAREER("teacher", "مين بيقارن بالأرقام بشغله؟ مدرّب الجري: You're faster than last week!", "stadium", "مدرّبُ اللياقة"),
])
L.level(1, [
    "Look back! Tick the sentences from the story.",
    QBINS("In the story or not?", [("In the story", "✅"), ("Not in the story", "")], [("You need to eat something every three hours!", 0), ("You're the cutest cat ever!", 0), ("Watch out for the cat!", 0), ("I'm the tallest boy in Jordan!", 1)]),
    QM("Make the comparative.", [("short", "shorter"), ("tidy", "tidier"), ("big", "bigger"), ("good", "better"), ("bad", "worse"), ("hard-working", "more hard-working")]),
    QM("Make the superlative.", [("short", "the shortest"), ("tidy", "the tidiest"), ("big", "the biggest"), ("good", "the best"), ("bad", "the worst"), ("cheerful", "the most cheerful")]),
])
L.level(2, [
    "Read and write the adjectives.",
    QF("Choose:", "Laila is ___ (hard-working) than anyone else I know.", ["more hard-working", "hard-workinger", "the most hard-working"], 0),
    QF("Choose:", "She is ___ (good) than me at schoolwork.", ["better", "gooder", "best"], 0),
    QF("Choose:", "She's the ___ (good) student in our class.", ["best", "better", "goodest"], 0),
    QF("Choose:", "He's the ___ (cheerful) boy in the street.", ["most cheerful", "cheerfullest", "more cheerful"], 0),
    QF("Choose:", "His friend Omar is ___ (quiet) than Farid.", ["quieter", "more quiet", "quietest"], 0),
    QF("Choose:", "Asma is ___ (untidy) than Amer.", ["more untidy", "untidyer", "the most untidy"], 0),
    QF("Choose:", "Amer's room is the ___ (tidy) room on the street!", ["tidiest", "tidyest", "most tidy"], 0),
    QSAY("Say it:", [("👩", "My mum is shorter than me."), ("🏆", "I'm the most hard-working person in my class.")]),
])
L.level(3, [
    QWRITE("Compare three people in your family. Use -er than, more … than, the …-est, the most.", ["a comparative", "a superlative", "than"], min=20, checks=[("than", r"\bthan\b"), ("the …est / the most", r"\bthe (most|\w+est)\b")],
           model="My dad is taller than my mum. My brother is the youngest person in our family. My sister is more hard-working than me, but I'm tidier than her!"),
])
L.quiz([QC("bad → ?", ["worse", "badder", "more bad"], 0), QC("She's ___ girl in the class.", ["the friendliest", "friendlier", "the most friendlier"], 0), QC("I'm taller ___ my brother.", ["than", "that", "the"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 4
L = B.lesson(4, "u1-04-good-at", "Vocabulary and grammar: what are you good at?", "13",
             "Hobbies: count, spell, do experiments, bake a cake, throw a ball, fix toys, juggle, make a pizza; listen and sing «Everyone's good at something» (a QAIRA song: Are you great at spelling words? good at baking cakes? solving crosswords? throwing balls? fixing toys? counting? juggling?); "
             "listen and repeat: I'm good at baking cakes. I'm not very good at making a pizza. Katy is great at acting; in pairs, ask and answer: What are you great at? What aren't you good at? (I'm great at spelling but I'm not good at baking! I'm great at Maths but I'm not very good at PE!); be good at + -ing / noun; information-gap pair work (Activity Book).",
             ["Names eight hobbies and skills", "Uses be good at / great at / not very good at + noun or verb-ing", "Asks and answers about what people are good at, joining ideas with but"])
L.big("كلُّ إنسانٍ بارعٌ في شيء. السؤالُ ليس: هل أنت موهوب؟ بل: What are you good at?", None)
L.trial("Try first:", [QC("I'm good at ___ cakes.", ["baking", "bake", "bakes"], 0)])
L.film("Everyone's good at something", [
    H("مواهبُ ومهارات، ثمّ تركيبٌ مهمّ: good at. بعدَ at يأتي اسمٌ أو فعلٌ ينتهي بـ ing.", "Good at …", kick="Vocabulary & grammar", sub="hobbies"),
    WORDS("ثماني مهارات: العدّ، والتهجئة، وإجراءُ التجارب، وخَبزُ الكعك، ورميُ الكرة، وإصلاحُ الألعاب، واللعبُ بالكرات، وصنعُ البيتزا.",
          [("🔢", "count", "يعدّ"), ("🔤", "spell", "يتهجّى"), ("🧪", "do experiments", "يُجري تجارب"), ("🎂", "bake a cake", "يخبزُ كعكة"), ("⚾", "throw a ball", "يرمي كرة"), ("🔧", "fix toys", "يصلحُ الألعاب"), ("🤹", "juggle", "يلعبُ بالكرات"), ("🍕", "make a pizza", "يصنعُ بيتزا")], title="Skills"),
    EPAGE("أغنيةُ الدرس: نقرؤها ونغنّيها.", ["Everyone's good at something, and that's a thing that's true!", "Are you great at spelling words? Are you good at baking cakes?", "Are you great at fixing toys? Are you good at counting cats?", "Everyone's good at something. So what about you?"], title="Everyone's good at something", hl=["good", "great", "spelling", "baking", "fixing", "counting"]),
    SENT("التركيب: I'm good at baking cakes. لاحظ: الفعلُ بعدَ at ينتهي بـ ing. وللنفي نقول: not very good at.",
         [("I'm good at baking cakes.", ["good at", "baking"], "أنا جيّدٌ في خَبزِ الكعك", "🎂"), ("I'm not very good at making a pizza.", ["not very good at", "making"], "لستُ جيّداً جدّاً في صنعِ البيتزا", "🍕"), ("Katy is great at acting.", ["great at", "acting"], "كاتي رائعةٌ في التمثيل", "🎭")], title="good at + -ing",
         stop=QC("He's great at ___ toys.", ["fixing", "fix", "fixes"], 0)),
    CHAT("ونسألُ زملاءَنا: What are you great at? What aren't you good at? ونربطُ بـ but.",
         [("👦", "What are you great at?"), ("👧", "I'm great at spelling, but I'm not good at baking!", True), ("👧", "And you?", True), ("👦", "I'm great at Maths, but I'm not very good at PE!")], title="Ask and answer"),
])
L.life("مسابقة المواهب", [
    S("class", "teacher", "رح نعمل فرق للمسابقة. What are you good at?", card=("🏆", "What are you good at?")),
    S("class", "boy", "I'm good at fixing toys. صلّحت سيّارة أخوي امبارح!", p="boy:happy", card=("🔧", "fixing toys")),
    S("class", "girl", "I'm great at doing experiments, but I'm not very good at throwing a ball.", card=("🧪", "doing experiments")),
    S("class", "teacher", "ممتاز، إنتو الاثنين فريق العلوم والهندسة.", card=("👥", "a team")),
    S("class", "boy", "And we need someone good at counting for the scores!", stop=QC("What is Layan great at?", ["doing experiments", "throwing a ball", "fixing toys"], 0)),
    CAREER("teacher", "مين لازم يكون good at fixing things؟ فنّي الصيانة، بيصلّح الآلات.", "gears", "فنّيُّ الصيانة"),
])
L.level(1, [
    QM("Match.", [("🔢", "count"), ("🔤", "spell"), ("🧪", "do experiments"), ("🎂", "bake a cake"), ("⚾", "throw a ball"), ("🔧", "fix toys"), ("🤹", "juggle"), ("🍕", "make a pizza")]),
    QF("Choose:", "I'm good at ___ cakes.", ["baking", "bake", "to bake"], 0),
    QF("Choose:", "I'm not very good ___ making a pizza.", ["at", "in", "on"], 0),
    QF("Choose:", "Katy ___ great at acting.", ["is", "are", "am"], 0),
])
L.level(2, [
    QO("Put the words in order.", ["Are", "you", "good", "at", "solving", "crosswords?"]),
    QC("«I'm great at Maths ___ I'm not very good at PE.»", ["but", "and", "so"], 0),
    QC("What aren't you good at? — I'm not very good at …", ["juggling", "juggle", "juggles"], 0),
    QSAY("Answer about you. Say it:", [("👍", "I'm great at spelling, but I'm not good at baking!"), ("🧪", "I'm good at doing experiments.")]),
])
L.level(3, [
    QWRITE("In pairs, ask and answer: What are you great at? What aren't you good at? Write about you and your partner.", ["great at / good at", "not very good at", "but"], min=20,
           checks=[("good/great at", r"(good|great) at \w+"), ("but", r"\bbut\b")], model="I'm great at counting, but I'm not very good at juggling. My partner Sara is good at baking cakes, but she isn't good at throwing a ball."),
])
L.quiz([QC("He's good at ___.", ["juggling", "juggle", "juggles"], 0), QC("«do experiments» is a … skill", ["science", "cooking", "sport"], 0), QC("She's great ___ spelling.", ["at", "in", "for"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 5
L = B.lesson(5, "u1-05-manners-describing", "Culture and English in action: good manners and describing people", "14–15",
             "Culture: good manners around the world (why is it important to show good manners?): saying please and thank you (in the UK a parent asks «What's the special word?»; most people say thank you to the bus driver); meeting new people (in Jordan adults give a strong handshake, in Asia a gentle handshake; in Asia and South America take off your shoes in a home and don't show the bottom of your feet); good manners with food (in India and the UK finish everything on your plate, in China it's rude to finish everything; in Jordan and the UK eat quietly, in China eating noisily shows you enjoy the food); fun fact: in Japan it's rude to laugh with your mouth wide open; what's different from your country? project: make a book about good manners (In my country, you must … You should … It's polite to …); "
             "English in action: describing people (Who's that girl over there? Which one? The one with straight, brown hair. What's she like? She's very friendly. She seems very confident. She's really good at football); in pairs describe someone; pronunciation tongue twister with un-.",
             ["Compares good manners in Jordan and other countries", "Asks about and describes people (Who's that …? Which one? The one with … What's he like? He seems …)", "Plans a short book about good manners with must / should / It's polite to"])
L.big("في الأردنّ مصافحةٌ قويّة، وفي آسيا مصافحةٌ لطيفة… الأدبُ واحد، لكنّ شكلَه يختلفُ من بلدٍ لآخر.", "amman-skyline")
L.trial("Before you read:", [QC("Why is it important to show good manners?", ["People feel respected.", "It is a game.", "It makes you taller."], 0)])
L.film("Good manners around the world", [
    H("جولةٌ حولَ العالم: كيف نُظهرُ الأدب؟ ثمّ نتعلّمُ كيفَ نسألُ عن شخصٍ ونصفُه.", "Good manners", kick="Culture", sub="around the world"),
    SENT("كلمتا please، thank you مهمّتانِ في كلِّ العالم. في بريطانيا إذا نسيَ الطفلُ please تسألُه أمّه: What's the special word? ومعظمُ الناسِ هناكَ يشكرونَ سائقَ الحافلة.",
         [("Can I have some water, please?", ["please"], "هل لي ببعضِ الماء، من فضلك؟", "💧"), ("What's the special word?", ["special word"], "ما الكلمةُ السحريّة؟", "🤔"), ("Thank you!", ["Thank you"], "شكراً", "🚌")], title="Please and thank you"),
    THEN("مقابلةُ الناس: في الأردنّ من الأدبِ أن يصافحَ الكبارُ مصافحةً قويّة، وفي آسيا العكس: مصافحةٌ لطيفة. وفي آسيا وأمريكا الجنوبيّة نخلعُ الحذاءَ عندَ دخولِ البيت، ولا نُظهرُ أسفلَ القدمين.",
         "Jordan", "Asia",
         [("🤝", "a strong handshake", 0), ("🤲", "a gentle handshake", 1), ("👟", "take off your shoes in a home", 1), ("🦶", "don't show the bottom of your feet", 1)], title="Meeting new people",
         stop=QC("In Jordan, it's polite for adults to give …", ["a strong handshake", "a gentle handshake", "no handshake"], 0)),
    THEN("الطعام: في الهندِ وبريطانيا من الأدبِ أن تُنهي طبقَك، وفي الصينِ ذلك وقاحة: يعني أنّك لم تشبع. وفي الأردنّ وبريطانيا نأكلُ بهدوء، وفي الصينِ الأكلُ بصوتٍ يُظهرُ أنّك مستمتعٌ بالطعام. ومعلومةٌ طريفة: في اليابانِ من الوقاحةِ أن تضحكَ وفمُك مفتوحٌ كثيراً.",
         "It's polite", "It's rude",
         [("🍽️", "India, UK: finish everything", 0), ("🥢", "China: finish everything", 1), ("🤫", "Jordan, UK: eat quietly", 0), ("😂", "Japan: laugh with your mouth wide open", 1)], title="Good manners with food",
         stop=QC("In China, finishing everything on your plate means …", ["you didn't get enough food", "you loved the food", "you are polite"], 0)),
    CHAT("والآن English in action: كيف نسألُ عن شخصٍ ونصفُه؟ نسألُ عن شكلِه، ثمّ عن طبعِه: What's she like?",
         [("👦", "Who's that girl over there?"), ("👧", "Which one?", True), ("👦", "The one with straight, brown hair."), ("👧", "Oh, that's Jameela. She's in my class. She's new.", True), ("👦", "What's she like?"), ("👧", "She's very friendly. She seems very confident. She's really good at football!", True)], title="Describing people",
         stop=QC("«What's she like?» asks about her …", ["personality", "hair", "age"], 0)),
    SL("نحفظُ هذه العباراتِ لنصفَ أيَّ شخص.", ["Who's that girl over there?", "What's she like?", "She's very … / She's really … / She seems very …"], title="Say it"),
])
L.life("ضيوف من اليابان", [
    S("home", "mom", "بكرا جايين ضيوف من اليابان مع بابا.", card=("🇯🇵", "guests from Japan")),
    S("home", "boy", "شو لازم نعرف؟ In Japan, it's rude to laugh with your mouth wide open!", p="boy:point", card=("😂", "it's rude to …")),
    S("home", "girl", "وأكيد بيشلحوا الحذاء عند الباب، فلازم نجهّز مكان.", card=("👟", "take off your shoes")),
    S("home", "dad", "ونحن بنعطيهم ضيافة أردنيّة: قهوة، وبنقول Welcome! بابتسامة.", card=("☕", "Welcome!")),
    S("home", "girl", "يعني It's polite to learn about other people's manners.", stop=QC("What do the children learn?", ["It's polite to learn about other people's manners.", "Every country has the same manners.", "Guests must eat noisily."], 0)),
    CAREER("teacher", "مين لازم يعرف آداب الشعوب؟ مرشد السياح: In my job, I need to be polite and friendly.", "petra-treasury", "مرشدُ السيّاح"),
])
L.level(1, [
    QTF("In Jordan and the UK, it's polite to eat quietly.", True),
    QTF("In China, it's polite to finish everything on your plate.", False),
    QTF("In Asia, it's polite to give a strong handshake.", False),
    QTF("In Japan, it's rude to laugh with your mouth wide open.", True),
    QC("In the UK, most people say thank you to …", ["the bus driver", "the cat", "the TV"], 0),
    QM("Match the question and the answer.", [("Who's that girl over there?", "That's Jameela."), ("Which one?", "The one with straight, brown hair."), ("What's she like?", "She's very friendly.")]),
])
L.level(2, [
    QWRITE("What's different from your country? What's the same? Write two sentences.", ["one difference", "one thing the same"], min=14,
           model="In Asia, people give a gentle handshake, but in Jordan adults give a strong handshake. In Jordan and the UK, it's polite to eat quietly, too."),
    QO("Put the conversation in order.", ["Who's that boy over there?", "Which one?", "The one with short, curly hair.", "What's he like?", "He's really cheerful."]),
    QSAY("Describe someone in your school. Say it:", [("👀", "Who's that girl over there?"), ("🙂", "She's very friendly. She seems very confident.")]),
    QSAY("Say the tongue twister:", [("🧦", "My sister is untidy and her room is unsafe!")]),
])
L.level(3, [
    QWRITE("Project: make a book about good manners. Write three pages: In my country, you must … You should … It's polite to …", ["must", "should", "It's polite to"], min=25,
           checks=[("must", r"\bmust\b"), ("should", r"\bshould\b"), ("It's polite to", r"polite to")],
           model="In my country, you must say «please» and «thank you». You should give your seat to an old person on the bus. It's polite to welcome guests with coffee and a smile."),
])
L.quiz([QC("«She seems very confident.» seems =", ["looks like she is", "is not", "wants to be"], 0), QC("Who's that boy ___ there?", ["over", "on", "at"], 0), QC("In Asia and South America, take off your ___ in a home.", ["shoes", "hat", "coat"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 6
REPORT = ["Last Wednesday was Activity Day for Class 5B. Some visitors came to the school to teach the students some new skills.",
          "The first activity in the morning was cooking with Mrs Zeinab. The first group made pizzas and the second group baked cakes. They put the pizzas and cakes in the oven, then they went to the playground with Mrs Nawal.",
          "Mrs Nawal works at the sports centre. First, the students practised throwing and catching balls. Then Mrs Nawal gave each student three small balls, and taught them how to juggle. 'Juggling is more difficult than baking a cake!' said Lubna. The students tried hard and enjoyed learning.",
          "In the afternoon, the first group worked with Mrs Randa. Mrs Randa is an artist, and she's very good at making sculptures. She helped the students to make beautiful sculptures of animals. The second group worked with Mrs Samia, who is a scientist. They did some fun science experiments. At two o'clock, everyone tidied up, then they went home with their pizzas and cakes.",
          "Activity Day was great. All the students were very hard-working and cheerful, they were polite to our visitors, and they had lots of fun. Well done, Class 5B!"]
L = B.lesson(6, "u1-06-skills-report", "Skills: reading a report and writing about someone", "16–17",
             "Reading: before you read, what kind of text is it? (a fact file, a recipe, a report, an email: a report); listen and read «Class 5B activity day» by Mrs Hala (cooking pizzas and cakes with Mrs Zeinab, throwing, catching and juggling with Mrs Nawal, sculptures with the artist Mrs Randa, experiments with the scientist Mrs Samia, tidying up at two o'clock; hard-working, cheerful, polite); after you read: correct the underlined words; "
             "listening: which two people do Omar and his mum talk about? (identify people from descriptions); speaking: talk about someone in your family (Uncle Rakan is my favourite uncle. He's very kind …); writing: read «My Granny» by Laith (72 years old, short grey hair, brown eyes, kind and hard-working, likes reading, watching TV and cooking, doesn't like watching cooking shows, makes delicious Mansaf, loves Jordanian history films) — what doesn't Laith's granny like?; tip: linking words and, or, but, so, because; write about someone important in your life (plan: who, look like, like, like doing; write; check linking words).",
             ["Recognises a report and corrects false details after reading", "Understands and gives descriptions of appearance and personality", "Writes a short description of a person using and, or, but, so, because"])
L.big("تقريرٌ عن يومٍ كامل في سطورٍ قليلة… كيف يكتبُ الصحفيُّ ما حدثَ بالترتيب، ومن قامَ بماذا؟", "amman-library")
L.trial("Before you read:", [QC("A text about what happened on a special day at school is …", ["a report", "a recipe", "a fact file", "an email"], 0)])
L.film("Activity Day", [
    H("مهارات الوحدة: نقرأُ تقريراً، ونستمعُ لوصفِ أشخاص، ونتحدّثُ عن أحدِ أفرادِ العائلة، ثمّ نكتبُ وصفاً مستخدمين أدواتِ الربط.", "Skills", kick="Unit 1", sub="read · listen · speak · write"),
    SL("أنواعُ النصوص: ملفُّ معلومات، ووصفةُ طبخ، وتقرير، ورسالةٌ إلكترونيّة. نصُّ اليومِ تقريرٌ يحكي ما حدثَ يومَ الأربعاءِ الماضي بالترتيب.", ["📋 a fact file", "🍲 a recipe", "📰 a report ✓", "📧 an email"], title="What kind of text is it?"),
    EPAGE("التقرير: Class 5B activity day.", REPORT[:3], title="Class 5B activity day", hl=["Wednesday", "pizzas", "cakes", "juggle", "Juggling"]),
    EPAGE("ويتابعُ التقرير.", REPORT[3:], hl=["artist", "scientist", "sculptures", "two", "hard-working", "cheerful", "polite"]),
    SENT("ترتيبُ اليوم: الطبخُ صباحاً، ثمّ الرياضةُ والألعابُ البهلوانيّة، ثمّ المنحوتاتُ والتجاربُ بعدَ الظهر، ثمّ الترتيبُ في الساعةِ الثانية.",
         [("First, they made pizzas and baked cakes.", ["First"], "الطبخ مع Mrs Zeinab", "🍕"), ("Then, they learned to juggle.", ["Then"], "الرياضة مع Mrs Nawal", "🤹"), ("In the afternoon, they made sculptures and did experiments.", ["In the afternoon"], "Mrs Randa و Mrs Samia", "🧪"), ("At two o'clock, everyone tidied up.", ["At two o'clock"], "الترتيب", "🧹")], title="The day",
         stop=QC("Who is an artist?", ["Mrs Randa", "Mrs Samia", "Mrs Nawal"], 0)),
    EPAGE("نصُّ الكتابة: My Granny، بقلم ليث من الأردنّ.", ["My granny is my favourite relative. Her name is Nawal. She's 72 years old. She's got short, grey hair and brown eyes.", "My granny is very kind and hard-working. She likes reading and she loves watching TV. She likes cooking, too, but she doesn't like watching cooking shows on TV!", "She always makes me delicious Mansaf because she's great at making Mansaf. She loves Jordanian history films. I like talking about Jordanian films with my granny."],
          title="My Granny", hl=["and", "but", "because", "too"]),
    SENT("أدواتُ الربطِ الخمس نصلُ بها الأفكار، ولكلٍّ منها معنى.",
         [("She's kind and hard-working.", ["and"], "وَ", "➕"), ("She likes cooking, but she doesn't like cooking shows.", ["but"], "لكن", "↔️"), ("She makes Mansaf because she's great at it.", ["because"], "لأنّ", "❓"), ("It was late, so we went home.", ["so"], "لذلك", "➡️"), ("Do you want tea or coffee?", ["or"], "أو", "🔀")], title="Linking words",
         stop=QC("What doesn't Laith's granny like?", ["watching cooking shows on TV", "reading", "cooking"], 0)),
])
L.life("عمّي راكان", [
    S("home", "boy", "Uncle Rakan is my favourite uncle. He's very kind.", p="boy:happy", card=("👨", "my favourite uncle")),
    S("home", "girl", "What does he look like?", card=("❓", "look like")),
    S("home", "boy", "He's got short, dark hair and a beard, and he's very tall.", card=("🧔", "short, dark hair, a beard")),
    S("home", "girl", "And what does he like doing?", card=("🚴", "likes doing")),
    S("home", "boy", "He loves cycling, so we go cycling every Friday!", stop=QC("Why do they go cycling every Friday?", ["because Uncle Rakan loves cycling", "because it's rude", "because he is lazy"], 0)),
    CAREER("teacher", "مين بيكتب تقارير بشغله؟ الصحفي المدرسي: Last Wednesday was Activity Day…", "radio-studio", "الصحفيّ"),
])
L.level(1, [
    QREAD("Class 5B activity day", REPORT, gloss=[("visitors", "زوّار"), ("skills", "مهارات"), ("practised", "تدرّبوا"), ("sculptures", "منحوتات"), ("tidied up", "رتّبوا المكان")], src="by Mrs Hala (Class 5B teacher)", prompt="Read the report. Tap the coloured words for their meaning."),
    "After you read: correct the underlined words.",
    QC("Activity Day was last «Thursday».", ["Wednesday", "Friday", "Sunday"], 0),
    QC("The second group «made pizzas».", ["baked cakes", "made sculptures", "did experiments"], 0),
    QC("Mrs Randa is «a scientist».", ["an artist", "a cook", "a teacher of sport"], 0),
    QC("Some students «made sculptures» with Mrs Samia.", ["did science experiments", "baked cakes", "played football"], 0),
    QC("The students were «rude» to the visitors.", ["polite", "lazy", "unfriendly"], 0),
])
L.level(2, [
    "Listening: Omar and his mum talk about two people. Read and choose.",
    QC("«He's got glasses and a moustache, and he's very cheerful.» Which picture?", ["👨‍🦲🥸", "🧔", "👱"], 0),
    QC("«She's got long, straight, fair hair, and she's quieter than her sister.» What is she like?", ["quiet", "rude", "lazy"], 0),
    QF("Choose:", "My granny likes cooking, ___ she doesn't like cooking shows.", ["but", "so", "or"], 0),
    QF("Choose:", "She makes Mansaf ___ she's great at making it.", ["because", "but", "or"], 0),
    QF("Choose:", "It was raining, ___ we stayed at home.", ["so", "because", "or"], 0),
    QSAY("Speaking: talk about someone in your family.", [("👨", "Uncle Rakan is my favourite uncle. He's very kind."), ("🧔", "He's got short, dark hair and a beard.")]),
])
L.level(3, [
    QWRITE("Write about someone important in your life. Plan: Who are you writing about? What does he/she look like? What is he/she like? What does he/she like doing? Check: linking words!", ["who", "looks", "personality", "likes doing", "and / but / so / because"], min=50,
           checks=[("and", r"\band\b"), ("but", r"\bbut\b"), ("because / so", r"\b(because|so)\b")], start="My ",
           model="My aunt Huda is my favourite relative. She's 35 years old. She's got long, dark hair and brown eyes. She's very friendly and cheerful, but she's quite shy with new people. She likes reading and she loves gardening, so her garden is full of flowers. I like visiting her because she always tells me funny stories."),
])
L.quiz([QC("A text with ingredients and steps for cooking:", ["a recipe", "a report", "an email"], 0), QC("She's kind ___ hard-working.", ["and", "but", "so"], 0), QC("I was tired, ___ I went to bed.", ["so", "because", "or"], 0)])
L.save()
