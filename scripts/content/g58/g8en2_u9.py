"""Grade 8 English (Jordan High Note), semester 2 · Unit 9 «Fit and healthy» (Student's Book pp 38–47).
1A Vocabulary and grammar: unusual sports (cycle ball, sandboarding), must/mustn't/have to/don't have to, do/go/play.
2A Listening and vocabulary: «What do you know about sport?» quiz, sports equipment, predicting before listening.
3A Vocabulary: the body, body adjectives and their opposites (sports forum).
4A Vocabulary and grammar: «What should you do to get fit?», should/shouldn't, health problems.
5A Speaking: talking about illness (at the doctor's).
6A Reading and vocabulary: «So you want to go to space?», blood, heart, muscles, bones, skin, mind.
7A Writing: an online forum post (too/also)."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from en import *
from sci import LEVELS, DEF

B = Book(8, "english", 2, lang="en")
B.unit(9, "Fit and healthy")

# ------------------------------------------------------------------------------------------------ 1A
L = B.lesson(1, "u9-01-unusual-sports-must", "Vocabulary and Grammar: unusual sports, must and have to", "38–39",
             "«Unusual sports»: cycle ball (radball) is football on a bike in a gym, two players in each team, players hit the ball with their head or the front wheels of their bikes, they mustn't put their feet on the ground, only goalkeepers can use their hands, you must be good at riding a bike; sandboarding (sand surfing): sandboarders have to find some sand, you have to climb the dune carrying the board, you mustn't surf on desert grass, you don't have to wear special clothes but a helmet is a good idea; "
             "rules: must/have to = it's necessary (You must be really fit to do this sport. They must have a healthy diet. You have to run fast. She has to be a very good swimmer. Does he have to practise every day? Do you have to know the rules?), don't have to = it isn't necessary (You don't have to know the rules. He doesn't have to use a bat), mustn't = it isn't allowed (They mustn't touch the ball with their hands); Victoria Pool rules: you must leave your clothes and shoes in the changing room, you must have a shower before entering the pool, you mustn't eat or drink in the pool area, only in the canteen, you mustn't push other people into the pool, you mustn't run around the swimming pool, small children must use the pool with an adult; "
             "do/go/play: do aerobics, athletics, karate; go climbing, cycling, horse riding, mountain biking, skateboarding, swimming; play basketball, hockey, rugby, tennis, volleyball; guess your partner's sport from two things you don't have to do and two things you mustn't do; What do you have to do when you're a professional sportsperson?",
             ["Uses must and have to for what is necessary", "Uses don't have to and mustn't correctly", "Puts sports with do, go or play"])
L.big("كرةُ قدمٍ على درّاجة؟ وتزلّجٌ على كثبانِ الرمل؟ لكلِّ رياضةٍ قواعد: ما يجبُ، وما لا يلزمُ، وما يُمنَع.", "wadi-rum", emoji="🏄")
L.trial("Try first:", [QC("Cycle ball players ___ put their feet on the ground. It isn't allowed.", ["mustn't", "don't have to", "have to"], 0)])
L.film("Unusual sports", [
    H("الوحدةُ التاسعة: لائقٌ وبصحّةٍ جيّدة. نبدأُ برياضتينِ غريبتين.", "Fit and healthy", kick="Unit 9", sub="Unusual sports"),
    EPAGE("الرياضةُ الأولى: كرةُ الدرّاجة (cycle ball).",
          ["Cycle ball, or radball, is football on a bike in a gym.", "There are two players in each team.", "Players hit the ball with their head or the front wheels of their bikes.", "They mustn't put their feet on the ground. Only goalkeepers can use their hands.", "You must be good at riding a bike!"],
          title="Cycle ball", hl=["mustn't", "must"],
          stop=QC("How do cycle ball players hit the ball?", ["with their head or the front wheels", "with their hands", "with a bat"], 0)),
    TALE("الرياضةُ الثانية: التزلّجُ على الرمل. نصعدُ الكثيبَ حاملينَ اللوح ثمّ ننزلق.", "desert",
         [("🏂", 30, 70, "walk", 1.2, (70, 30)), ("🪖", 70, 25, "bounce", 0.8), ("🌵", 15, 80, "sway", 0.9)],
         cap="Sandboarding"),
    EPAGE("قواعدُ التزلّجِ على الرمل.",
          ["Sandboarders have to find some sand.", "You have to climb the dune carrying the board.", "You mustn't surf on desert grass.", "You don't have to wear special clothes, but a helmet is a good idea."],
          title="Sandboarding", hl=["have to", "mustn't", "don't have to"],
          stop=QTF("Sandboarders must wear special clothes.", False)),
    LEVELS("ثلاثةُ معانٍ لا تخلطْ بينها.", [("must / have to = necessary", "✅"), ("don't have to = not necessary", "🤷"), ("mustn't = not allowed", "⛔")],
           stop=QC("«You don't have to wear special clothes» means …", ["it isn't necessary", "it isn't allowed", "it's necessary"], 0)),
    SP("جدولُ القواعد.",
       ("must / have to", ["You must be really fit to do this sport.", "They must have a healthy diet.", "You have to run fast.", "She has to be a very good swimmer.", "Does he have to practise every day?"]),
       ("don't have to / mustn't", ["You don't have to know the rules.", "He doesn't have to use a bat.", "They mustn't touch the ball with their hands."]), title="Grammar",
       stop=QC("She ___ be a very good swimmer.", ["has to", "have to", "haves to"], 0)),
    SP("مع الرياضات: do وgo وplay.",
       ("do · go", ["do: aerobics, athletics, karate", "go: climbing, cycling, horse riding, mountain biking, skateboarding, swimming"]),
       ("play", ["basketball, hockey, rugby, tennis, volleyball", "(games with a ball)"]), title="do / go / play",
       stop=QC("___ karate", ["do", "go", "play"], 0)),
])
L.life("في المسبح", [
    S("park", "boy", "Can I jump in now? I've got my swimming shorts on!", card=("🏊", "Victoria Pool")),
    S("park", "teacher", "Wait! You must have a shower before entering the pool. And you mustn't run around the pool.", card=("🚿", "must · mustn't")),
    S("park", "boy", "Do I have to wear a swimming cap?", card=("🧢", "Do I have to …?")),
    S("park", "teacher", "No, you don't have to. But you mustn't eat in the pool area. Only in the canteen.", stop=QC("Eating in the pool area is …", ["not allowed", "necessary", "not necessary"], 0)),
    CAREER("teacher", "مين بيحمي السبّاحين؟ المنقذ: You mustn't push other people into the pool!", "stadium", "المنقذُ والمدرّبُ الرياضيّ", set="park"),
])
L.level(1, [
    QBINS("do, go or play?", [("do", "🥋"), ("go", "🚴"), ("play", "🏀")],
          [("aerobics", 0), ("athletics", 0), ("karate", 0), ("climbing", 1), ("cycling", 1), ("horse riding", 1), ("mountain biking", 1), ("skateboarding", 1), ("swimming", 1), ("basketball", 2), ("hockey", 2), ("rugby", 2), ("tennis", 2), ("volleyball", 2)]),
    QM("Match the rule and its meaning.", [("must / have to", "it's necessary"), ("don't have to", "it isn't necessary"), ("mustn't", "it isn't allowed")]),
])
L.level(2, [
    "Victoria Pool rules: must or mustn't?",
    QF("Complete:", "You ___ leave your clothes and shoes in the changing room.", ["must", "mustn't", "don't have to"], 0),
    QF("Complete:", "You ___ have a shower before entering the pool.", ["must", "mustn't", "doesn't have to"], 0),
    QF("Complete:", "You ___ eat or drink in the pool area, only in the canteen.", ["mustn't", "must", "have to"], 0),
    QF("Complete:", "You ___ push other people into the pool.", ["mustn't", "must", "has to"], 0),
    QF("Complete:", "You ___ run around the swimming pool.", ["mustn't", "must", "have to"], 0),
    QF("Complete:", "Small children ___ use the pool with an adult.", ["must", "mustn't", "don't have to"], 0),
    QERR("Find the mistake.", ["She have to practise every day.", "You don't have to know the rules.", "They mustn't touch the ball."], 0, ["She has to practise every day.", "She haves to practise every day.", "She must to practise every day."], 0, why="He/She/It + has to."),
])
L.level(3, [
    QWRITE("Choose a sport. Write two things you don't have to do and two things you mustn't do. Then answer: What do you have to do when you're a professional sportsperson?", ["two don't have to", "two mustn't", "a professional"], min=35,
           checks=[("don't have to", r"\b(don't|doesn't) have to\b"), ("mustn't", r"\bmustn't\b"), ("have to / must", r"\b(have to|has to|must)\b")],
           model="In my sport, you don't have to be tall and you don't have to run fast. You mustn't touch the net and you mustn't hit the ball twice. It's tennis! A professional sportsperson has to practise every day and must have a healthy diet."),
])
L.quiz([QC("It isn't allowed:", ["mustn't", "don't have to", "has to"], 0), QC("___ he have to practise every day?", ["Does", "Do", "Is"], 0), QC("___ swimming", ["go", "do", "play"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 2A
L = B.lesson(2, "u9-02-listening-sports-quiz", "Listening and Vocabulary: what do you know about sport?", "40",
             "Groups of four: who likes sport the most?; quiz «What do you know about sport?»: How high is a tennis net in the middle? (50.5 cm / 91.5 cm / 140.5 cm); In what year was the first trophy for the football World Cup awarded? (1920 / 1930 / 1950); Do you use a bat or a racket in badminton, baseball, cricket, table tennis, tennis?; Which player always wears gloves in a football team?; How wide is a football goal in metres? (5.5 / 7.3 / 9.1); three sports you usually have to wear a helmet for; When did people start using swimming goggles? (the 14th / 18th / 20th century); What is the best colour for a life jacket? (grey / black / orange); highlighted equipment words: net, trophy, bat, racket, gloves, goal, helmet, goggles, life jacket; "
             "Active Listening: predicting before listening (read the questions and look at the pictures carefully, try to predict some words you will hear); three conversations (listening with your teacher): what Jaber needs to borrow, which activity Laith did not want to do on Sunday; Reflect (Society): Do cyclists have to wear a helmet in Jordan? Is it a good idea? Do you always wear a helmet when you cycle?",
             ["Names sports equipment: net, bat, racket, gloves, helmet, goggles, life jacket", "Predicts words before listening", "Talks about safety in sport"])
L.big("شبكةُ تنس، ومضربٌ، وقفّازاتُ حارس، وخوذة، ونظّاراتُ سباحة، وسترةُ نجاة. اختبرْ معلوماتِك الرياضيّة!", "stadium", emoji="🏆")
L.trial("Try first:", [QC("Which player always wears gloves in a football team?", ["the goalkeeper", "the striker", "the referee"], 0)])
L.film("What do you know about sport?", [
    H("درسُ الاستماع: مسابقةٌ رياضيّة وأدواتٌ رياضيّة.", "Sports quiz", kick="Lesson 2A", sub="Listening and Vocabulary"),
    WORDS("الكلماتُ المظلّلةُ في المسابقة.",
          [("🎾", "net", "شبكة"), ("🏆", "trophy", "كأس"), ("🏏", "bat", "مضرب (خشبيّ)"), ("🏸", "racket", "مضرب (بشبكة)"), ("🧤", "gloves", "قفّازات"), ("🥅", "goal", "مرمى"), ("🪖", "helmet", "خوذة"), ("🥽", "goggles", "نظّاراتُ سباحة"), ("🦺", "life jacket", "سترةُ نجاة")], title="Sports equipment"),
    SP("مضربٌ خشبيّ (bat) أم مضربٌ بشبكة (racket)؟",
       ("bat", ["baseball", "cricket", "table tennis"]),
       ("racket", ["badminton", "tennis"]), title="Bat or racket?",
       stop=QC("Tennis: bat or racket?", ["racket", "bat"], 0)),
    SL("أجوبةُ المسابقة.",
       ["1 A tennis net is 91.5 cm high in the middle.", "2 The first football World Cup trophy: 1930.", "4 The goalkeeper always wears gloves.", "5 A football goal is 7.3 m wide.", "7 Swimming goggles: the 14th century!", "8 The best colour for a life jacket: orange."], title="Quiz answers",
       stop=QC("The best colour for a life jacket is …", ["orange", "grey", "black"], 0)),
    LEVELS("Active Listening: التوقّعُ قبلَ الاستماع.", [("Read the questions", "📖"), ("Look at the pictures carefully", "🖼️"), ("Predict some words you will hear", "💭")],
           stop=QC("Before you listen, you should …", ["predict some words", "close your book", "write the answers"], 0)),
    SL("نسمعُ مع المعلّمِ ثلاثَ محادثات، ونختارُ الصورةَ الصحيحةَ لكلِّ سؤال.",
       ["1 What does Jaber need to borrow?", "2 (look at the three pictures)", "3 Which activity did Laith not want to do on Sunday?"], title="Three conversations (9.2)"),
])
L.life("الخوذة", [
    S("street", "boy", "I'm going cycling with Laith. See you later!", card=("🚴", "cycling")),
    S("street", "dad", "Wait! Where's your helmet?", card=("🪖", "helmet")),
    S("street", "boy", "Do cyclists have to wear a helmet in Jordan?", card=("❓", "have to")),
    S("street", "dad", "It's always a good idea. It protects your head!", stop=QC("A helmet protects your …", ["head", "hands", "feet"], 0)),
    CAREER("dad", "مين بيعلّم قواعدَ اللعبة ويحمي اللاعبين؟ الحَكَم: The goalkeeper is the only player who can use his hands.", "stadium", "الحَكَمُ الرياضيّ", set="street"),
])
L.level(1, [
    QM("Match the equipment and the sport.", [("goggles", "swimming"), ("racket", "badminton"), ("bat", "cricket"), ("gloves", "goalkeeper"), ("life jacket", "sailing")]),
    QBINS("Bat or racket?", [("bat", "🏏"), ("racket", "🏸")], [("baseball", 0), ("cricket", 0), ("table tennis", 0), ("badminton", 1), ("tennis", 1)]),
])
L.level(2, [
    QC("How high is a tennis net in the middle?", ["91.5 cm", "50.5 cm", "140.5 cm"], 0),
    QC("In what year was the first trophy for the football World Cup awarded?", ["1930", "1920", "1950"], 0),
    QC("How wide is a football goal?", ["7.3 m", "5.5 m", "9.1 m"], 0),
    QC("When did people start using swimming goggles?", ["the 14th century", "the 18th century", "the 20th century"], 0),
    QC("Which sport do you usually have to wear a helmet for?", ["cycling", "swimming", "table tennis"], 0),
    QC("Active Listening: before you listen, read the questions and …", ["look at the pictures carefully", "write a story", "close your eyes"], 0),
])
L.level(3, [
    QWRITE("Reflect: Do cyclists have to wear a helmet in Jordan? Is it a good idea? Do you always wear a helmet when you cycle? Why? Why not?", ["helmet in Jordan", "your opinion", "you"], min=30,
           checks=[("helmet", r"\bhelmet\b"), ("because", r"\bbecause\b")],
           model="I think it's a very good idea to wear a helmet because it protects your head if you fall. I always wear a helmet when I cycle in my street. My friends sometimes don't wear one, but it's dangerous."),
])
L.quiz([QC("You use it to hit a shuttlecock in badminton:", ["a racket", "a bat", "a net"], 0), QC("A winner gets a …", ["trophy", "helmet", "goggles"], 0), QC("You wear ___ to see under water.", ["goggles", "gloves", "a life jacket"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 3A
L = B.lesson(3, "u9-03-body", "Vocabulary: the body", "41",
             "Photos of two sports (which do you like, which is harder?); parts of the body: ankle, arm, back, body, ear, elbow, eye, face, finger, foot, hand, head, knee, leg, mouth, neck, nose, shoulder, stomach, toe, wrist; Sports Forum: Alice: How is your body different if you're a professional sportsperson? Kim: marathon runners are often slim, I run a lot every day and I have a flat stomach and thin arms, my friend is not thin and she's a great runner too, but we have to have strong legs; Adnan: tennis players usually have wide shoulders and a strong back, we play with one arm, so it's stronger than the other one; adjectives and opposites: narrow – wide, round – flat, weak – strong, fat – slim/thin; describe a sportsperson's body.",
             ["Names twenty-one parts of the body", "Uses body adjectives and their opposites", "Describes a sportsperson's body"])
L.big("الكاحلُ والمرفقُ والرسغُ والكتف… ولماذا يملكُ لاعبُ التنس ذراعاً أقوى من الأخرى؟", None, emoji="💪")
L.trial("Try first:", [QC("The part between your hand and your arm is your …", ["wrist", "ankle", "knee"], 0)])
L.film("The body", [
    H("درسُ مفردات: أجزاءُ الجسم.", "The body", kick="Lesson 3A", sub="Vocabulary"),
    WORDS("الرأسُ والوجه.",
          [("🗣️", "head", "رأس"), ("🙂", "face", "وجه"), ("👁️", "eye", "عين"), ("👂", "ear", "أذن"), ("👃", "nose", "أنف"), ("👄", "mouth", "فم"), ("🦒", "neck", "رقبة")], title="Head and face"),
    WORDS("الجزءُ العلويّ.",
          [("🤷", "shoulder", "كتف"), ("💪", "arm", "ذراع"), ("🦾", "elbow", "مرفق"), ("⌚", "wrist", "رسغ"), ("✋", "hand", "يد"), ("☝️", "finger", "إصبع"), ("🔙", "back", "ظهر"), ("🫃", "stomach", "بطن")], title="Upper body",
          stop=QC("You wear a watch on your …", ["wrist", "elbow", "ankle"], 0)),
    WORDS("الجزءُ السفليّ.",
          [("🦵", "leg", "ساق"), ("🦿", "knee", "ركبة"), ("🦶", "ankle", "كاحل"), ("👣", "foot", "قدم"), ("🦶", "toe", "إصبعُ القدم"), ("🧍", "body", "جسم")], title="Lower body",
          stop=QC("The fingers on your foot are your …", ["toes", "wrists", "knees"], 0)),
    CHAT("منتدى رياضيّ: كيف يختلفُ جسمُ الرياضيِّ المحترف؟",
         [("👩", "Hi all! How is your body different if you're a professional sportsperson?", False),
          ("🏃‍♀️", "Kim: Marathon runners are often slim. I have a flat stomach and thin arms. But we have to have strong legs.", True),
          ("🎾", "Adnan: Tennis players usually have wide shoulders and a strong back. We play with one arm, so it's stronger than the other one.", True)], title="Sports forum",
         stop=QC("Why is one of Adnan's arms stronger?", ["He plays with one arm.", "He runs a lot.", "He swims every day."], 0)),
    SP("صفاتٌ وأضدادُها من النصّ.",
       ("Adjective", ["narrow", "round", "weak", "fat"]),
       ("Opposite", ["wide", "flat", "strong", "slim / thin"]), title="Opposites",
       stop=QC("The opposite of «weak» is …", ["strong", "thin", "flat"], 0)),
])
L.life("وصفُ رياضيّ", [
    S("class", "girl", "My favourite sportsperson is a swimmer. She has wide shoulders and strong arms.", card=("🏊‍♀️", "wide · strong")),
    S("class", "boy", "Mine is a marathon runner. He's slim and he has very strong legs.", card=("🏃", "slim · strong")),
    S("class", "teacher", "Good! Why do runners have strong legs?", card=("❓", "Why?")),
    S("class", "boy", "Because they run a lot every day!", stop=QC("Marathon runners are often …", ["slim", "fat", "weak"], 0)),
    CAREER("teacher", "مين بيعالج إصابات الكاحل والركبة؟ أخصّائيّ العلاج الطبيعيّ: Your ankle hurts? Let's do some exercises.", "stethoscope", "أخصّائيُّ العلاجِ الطبيعيّ", set="class"),
])
L.level(1, [
    QM("Match the word and its meaning.", [("ankle", "كاحل"), ("elbow", "مرفق"), ("knee", "ركبة"), ("wrist", "رسغ"), ("shoulder", "كتف"), ("toe", "إصبعُ القدم")]),
    QBINS("Head or legs?", [("head and face", "🗣️"), ("leg and foot", "🦵")], [("ear", 0), ("nose", 0), ("mouth", 0), ("eye", 0), ("knee", 1), ("ankle", 1), ("toe", 1)]),
])
L.level(2, [
    QC("What does Alice want to find out?", ["How is your body different if you're a professional sportsperson?", "Which sport is the best?", "Where can she buy a bike?"], 0),
    QTF("Kim says marathon runners have to have strong legs.", True),
    QTF("Kim's friend is thin.", False),
    QC("Tennis players usually have …", ["wide shoulders and a strong back", "narrow shoulders", "weak arms"], 0),
    QM("Match the opposites.", [("narrow", "wide"), ("round", "flat"), ("weak", "strong"), ("fat", "slim")]),
])
L.level(3, [
    QWRITE("Choose a sportsperson. Describe his or her body with the adjectives from the lesson.", ["sport", "three body parts", "adjectives"], min=30,
           checks=[("body part", r"\b(shoulders?|arms?|legs?|back|stomach|neck|hands?)\b"), ("adjective", r"\b(wide|strong|slim|thin|flat|narrow)\b")],
           model="My favourite sportsperson is a basketball player. He is very tall and slim. He has long arms and big hands. His legs are very strong because he jumps a lot."),
])
L.quiz([QC("You hear with your …", ["ears", "eyes", "knees"], 0), QC("The opposite of «narrow»:", ["wide", "round", "weak"], 0), QC("The joint in the middle of your leg:", ["knee", "elbow", "wrist"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 4A
L = B.lesson(4, "u9-04-should-health", "Vocabulary and Grammar: should and shouldn't, health", "42",
             "Leaflet «What should you do to get fit?»: Part 1 Do it every day: exercise should be part of your daily routine, you shouldn't take the lift, use the stairs, you shouldn't go to school by car, instead you should walk or cycle, you shouldn't spend so much time in front of screens, you should get outside more; Part 2 Make sure it's fun: you should do a sport, but you shouldn't do one you dislike, if you like being with people you should try a team sport, if you like your own company you should choose an individual sport; No pain, no gain? Should exercise hurt? whatever exercise you do, it should be something that makes you breathe hard, but you shouldn't stop as soon as it gets difficult; Take care of yourself: you should always warm up before you start; "
             "Grammar: we use should/shouldn't to say something is a good idea or to give advice, same form for all persons: + I should do regular exercise. − You shouldn't eat too much. ? Should we drink more water? Yes, we should./No, we shouldn't.; Watch Out!: My arm hurts. I've got a backache.; health problems: I ran 10 kilometres and now my feet hurt and I've got a backache; I ate too much cake, now I've got a toothache and my stomach hurts; give advice with should/shouldn't.",
             ["Gives advice with should and shouldn't", "Knows that should has one form for all persons", "Talks about health problems: hurts, a backache, a toothache"])
L.big("الدرجُ بدلَ المصعد، والمشيُ بدلَ السيّارة، والإحماءُ قبلَ التمرين. ماذا «ينبغي» أن نفعلَ لنكونَ لائقين؟", None, emoji="🏃‍♀️")
L.trial("Try first:", [QC("You ___ take the lift. Use the stairs.", ["shouldn't", "should", "mustn't to"], 0)])
L.film("What should you do to get fit?", [
    H("درسُ قواعد: should / shouldn't للنصيحة.", "Get fit", kick="Lesson 4A", sub="Vocabulary and Grammar"),
    EPAGE("الجزءُ الأوّل من النشرة: افعلْها كلَّ يوم.",
          ["Exercise should be part of your daily routine.", "You shouldn't take the lift. Use the stairs.", "You shouldn't go to school by car. Instead, you should walk or cycle.", "You shouldn't spend so much time in front of screens. You should get outside more."],
          title="1 Do it every day", hl=["should", "shouldn't"],
          stop=QC("Instead of going to school by car, you should …", ["walk or cycle", "take a taxi", "stay at home"], 0)),
    DEF("نستخدمُ should/shouldn't لنقولَ إنّ الشيءَ فكرةٌ جيّدة أو لنُعطي نصيحة.", "النصيحة", "should / shouldn't", "a good idea or advice"),
    SP("للجميعِ الصيغةُ نفسُها: I · You · He · She · It · We · They.",
       ("+ and −", ["I should do regular exercise.", "You shouldn't eat too much.", "He should walk. (not shoulds)"]),
       ("?", ["Should we drink more water?", "Yes, we should. / No, we shouldn't."]), title="Should",
       stop=QC("She ___ drink more water.", ["should", "shoulds", "should to"], 0)),
    EPAGE("الجزءُ الثاني: اجعلْها ممتعة، واعتنِ بنفسك.",
          ["You should do a sport, but you shouldn't do one you dislike.", "If you like being with people, you should try a team sport. If you like your own company, you should choose an individual sport.", "No pain, no gain? Should exercise hurt? Whatever exercise you do, it should be something that makes you breathe hard. But you shouldn't stop as soon as it gets difficult.", "Take care of yourself: you should always warm up before you start."],
          title="2 Make sure it's fun", hl=["should", "shouldn't"],
          stop=QC("Before you start exercise, you should always …", ["warm up", "eat cake", "stop"], 0)),
    SL("Watch Out! مشكلاتٌ صحّيّة.",
       ["My arm hurts.", "I've got a backache.", "I ran 10 kilometres and now my feet hurt and I've got a backache.", "I ate too much cake. Now I've got a toothache and my stomach hurts."], title="Health problems",
       stop=QC("«My stomach hurts» = …", ["بطني يؤلمني", "ظهري يؤلمني", "سنّي يؤلمني"], 0)),
])
L.life("بعدَ السباق", [
    S("park", "boy", "I ran 10 kilometres and now my feet hurt and I've got a backache!", card=("🦶", "my feet hurt")),
    S("park", "girl", "You should rest today. And you shouldn't run again tomorrow.", card=("🛋️", "should · shouldn't")),
    S("park", "boy", "Should I drink more water?", card=("💧", "Should I …?")),
    S("park", "girl", "Yes, you should! And next time, warm up before you start.", stop=QC("Short answer: Should I drink water? Yes, …", ["you should", "you do", "you shoulds"], 0)),
    CAREER("girl", "مين بيعطينا خطّة لياقة؟ المدرّبُ الشخصيّ: You should exercise every day, but you shouldn't do a sport you dislike.", "stadium", "المدرّبُ الرياضيّ", set="park"),
])
L.level(1, [
    QBINS("Good idea or bad idea?", [("You should …", "👍"), ("You shouldn't …", "👎")],
          [("use the stairs", 0), ("walk or cycle to school", 0), ("get outside more", 0), ("warm up before you start", 0), ("take the lift", 1), ("spend so much time in front of screens", 1), ("do a sport you dislike", 1)]),
    QTF("We use should/shouldn't to give advice.", True),
    QTF("Should/shouldn't have different forms for different persons.", False),
])
L.level(2, [
    "Complete Part 2 of the leaflet with should or shouldn't.",
    QF("Complete:", "You should do a sport, but you ___ do one you dislike.", ["shouldn't", "should", "must"], 0),
    QF("Complete:", "If you like being with people, you ___ try a team sport.", ["should", "shouldn't", "don't"], 0),
    QF("Complete:", "If you like your own company, you ___ choose an individual sport.", ["should", "shouldn't", "aren't"], 0),
    QF("Complete:", "Whatever exercise you do, it ___ be something that makes you breathe hard.", ["should", "shouldn't", "doesn't"], 0),
    QF("Complete:", "But you ___ stop as soon as it gets difficult.", ["shouldn't", "should", "must"], 0),
    QF("Complete:", "You ___ always warm up before you start.", ["should", "shouldn't", "don't"], 0),
])
L.level(3, [
    QWRITE("Give advice for these problems with should and shouldn't: 1 «My feet hurt and I've got a backache.» 2 «I've got a toothache and my stomach hurts.»", ["advice 1", "advice 2"], min=30,
           checks=[("should", r"\bshould\b"), ("shouldn't", r"\b(shouldn't|should not)\b")],
           model="1 You should rest and you shouldn't run tomorrow. You should warm up next time. 2 You shouldn't eat so much cake. You should see a dentist and you should drink some water."),
])
L.quiz([QC("___ we drink more water? Yes, we should.", ["Should", "Do", "Shoulds"], 0), QC("It's a good idea:", ["should", "shouldn't", "mustn't"], 0), QC("I've got a ___. My tooth hurts.", ["toothache", "backache", "headache"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 5A
L = B.lesson(5, "u9-05-speaking-illness", "Speaking: talking about illness", "43",
             "Describe the photo (a sick boy); listening with your teacher: why doesn't Farid want to catch his sister's illness?; Speaking box: asking about someone's health (What's the matter? Are you feeling alright? How are you feeling? What's wrong?), describing how you're feeling/symptoms (I don't feel well. I've got a sore throat. I feel sick. My throat hurts. I can't sleep. I feel a lot better.), showing sympathy (I hope you feel better soon. Get well soon.), giving advice (You should try to eat some breakfast. You shouldn't go to school today. You must go to bed. Why don't you …?); "
             "conversation in order: Doctor: Sit down, Rashed. How are you feeling today? Rashed: Hi doctor. I've got earache. It's really bad. Doctor: Which side? Or is it both? Rashed: It's my left ear. It really hurts. Doctor: OK. I'll just have a look. Well, the ear seems to be healthy. Does anything else hurt? Rashed: I've got a sore throat, too. Doctor: I see. Can I look? Say 'Ah'. Rashed: Ah. Doctor: OK. Ah. There's a problem with a tooth at the back. You must see a dentist, Rashed. Rashed: Ah, OK. I'll call my dentist this afternoon. Thanks, doctor. Doctor: You're welcome. I hope you feel better soon.; short conversations: My back hurts. Why don't you lie on the floor? I've got a headache. You should take a paracetamol. My arm hurts and I can't move it. You must go to the hospital. I have toothache. You shouldn't eat anything sweet; role play.",
             ["Asks about someone's health", "Describes symptoms and shows sympathy", "Gives advice to someone who is ill"])
L.big("«ما بك؟» «حلقي يؤلمني.» «سلامتك!» حوارٌ عند الطبيب بالإنجليزيّة.", "stethoscope", emoji="🤒")
L.trial("Try first:", [QC("Someone is ill. You say: «I hope you ___ better soon.»", ["feel", "feeling", "felt"], 0)])
L.film("At the doctor's", [
    H("درسُ محادثة: الحديثُ عن المرض.", "Talking about illness", kick="Lesson 5A", sub="Speaking"),
    SP("نسألُ عن الصحّة ونصفُ الأعراض.",
       ("Asking", ["What's the matter?", "Are you feeling alright?", "How are you feeling?", "What's wrong?"]),
       ("Symptoms", ["I don't feel well.", "I've got a sore throat.", "I feel sick.", "My throat hurts.", "I can't sleep.", "I feel a lot better."]), title="Speaking 1",
       stop=QC("«I've got a sore throat» = …", ["حلقي ملتهب", "عندي صداع", "أشعرُ بتحسّن"], 0)),
    SP("نُظهرُ التعاطفَ ونُعطي النصيحة.",
       ("Sympathy", ["I hope you feel better soon.", "Get well soon."]),
       ("Advice", ["You should try to eat some breakfast.", "You shouldn't go to school today.", "You must go to bed.", "Why don't you …?"]), title="Speaking 2",
       stop=QC("Which shows sympathy?", ["Get well soon.", "What's wrong?", "I feel sick."], 0)),
    CHAT("راشد عند الطبيب (بالترتيبِ الصحيح).",
         [("👨‍⚕️", "Sit down, Rashed. How are you feeling today?", False),
          ("🧑", "Hi doctor. I've got earache. It's really bad.", True),
          ("👨‍⚕️", "Which side? Or is it both?", False),
          ("🧑", "It's my left ear. It really hurts.", True),
          ("👨‍⚕️", "OK. I'll just have a look. Well, the ear seems to be healthy. Does anything else hurt?", False),
          ("🧑", "I've got a sore throat, too.", True)], title="Rashed 1",
         stop=QC("Which ear hurts?", ["his left ear", "his right ear", "both ears"], 0)),
    CHAT("تكملةُ الحوار.",
         [("👨‍⚕️", "I see. Can I look? Say 'Ah'.", False),
          ("🧑", "Ah.", True),
          ("👨‍⚕️", "OK. Ah. There's a problem with a tooth at the back. You must see a dentist, Rashed.", False),
          ("🧑", "Ah, OK. I'll call my dentist this afternoon. Thanks, doctor.", True),
          ("👨‍⚕️", "You're welcome. I hope you feel better soon.", False)], title="Rashed 2",
         stop=QC("What is Rashed's real problem?", ["a tooth at the back", "his ear", "his stomach"], 0)),
    SL("محادثاتٌ قصيرة.",
       ["A My back hurts. B Why don't you lie on the floor?", "A I've got a headache. B You should take a paracetamol.", "A My arm hurts and I can't move it. B You must go to the hospital.", "A I have toothache. B You shouldn't eat anything sweet."], title="Short conversations",
       stop=QC("My arm hurts and I can't move it. You must …", ["go to the hospital", "eat anything sweet", "lie on the floor"], 0)),
])
L.life("أختي مريضة", [
    S("home", "girl", "I don't feel well. I've got a sore throat and I can't sleep.", card=("🤒", "symptoms")),
    S("home", "boy", "Oh no! You shouldn't go to school today. Why don't you go back to bed?", card=("🛏️", "Why don't you …?")),
    S("home", "girl", "Can you bring me some water?", card=("💧", "water")),
    S("home", "boy", "Here you are. Get well soon!", stop=QC("«Get well soon» shows …", ["sympathy", "a symptom", "a question"], 0)),
    CAREER("mom", "مين بيعالج الأسنان؟ طبيبُ الأسنان: There's a problem with a tooth at the back. You shouldn't eat anything sweet.", "stethoscope", "طبيبُ الأسنان", set="home"),
])
L.level(1, [
    QBINS("Sort the phrases.", [("Asking", "❓"), ("Symptoms", "🤒"), ("Sympathy", "💐"), ("Advice", "💡")],
          [("What's the matter?", 0), ("How are you feeling?", 0), ("I feel sick.", 1), ("My throat hurts.", 1), ("Get well soon.", 2), ("I hope you feel better soon.", 2), ("You must go to bed.", 3), ("Why don't you …?", 3)]),
])
L.level(2, [
    QO("Put the start of the conversation in order.", ["Sit down, Rashed. How are you feeling today?", "Hi doctor. I've got earache. It's really bad.", "Which side? Or is it both?", "It's my left ear. It really hurts."]),
    QF("Complete:", "A I've got a headache. B You should ___.", ["take a paracetamol", "eat anything sweet", "go to the hospital"], 0),
    QF("Complete:", "A My back hurts. B Why don't you ___?", ["lie on the floor", "take a paracetamol", "eat anything sweet"], 0),
    QF("Complete:", "A I have toothache. B You shouldn't ___.", ["eat anything sweet", "lie on the floor", "go to the hospital"], 0),
    QTF("The doctor says Rashed's ear seems to be healthy.", True),
    QC("What will Rashed do this afternoon?", ["call his dentist", "go to school", "play football"], 0),
])
L.level(3, [
    QSAY("Role play: you are ill. Your partner asks and gives advice. Say these lines.", [("❓", "What's the matter? Are you feeling alright?"), ("🤒", "I don't feel well. My throat hurts and I can't sleep."), ("💡", "You should go to bed. You shouldn't go to school today."), ("💐", "I hope you feel better soon.")]),
])
L.quiz([QC("Asking about health:", ["What's wrong?", "Get well soon.", "I feel sick."], 0), QC("A symptom:", ["I can't sleep.", "Why don't you …?", "Get well soon."], 0), QC("Strong advice:", ["You must go to bed.", "I hope you feel better.", "How are you?"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 6A
L = B.lesson(6, "u9-06-reading-space", "Reading and Vocabulary: so you want to go to space?", "44–45",
             "«So you want to go to space?»: Can anyone be an astronaut? Of course not: you have to be able to speak English, you don't have to have a Science degree but most astronauts do, most of them are pilots too, life in a spaceship is physically and mentally hard, so you must have a healthy body and mind; What's the training like? candidates have to train for a year, they practise space walking and living in zero gravity, they train in extreme conditions with limited equipment and food to learn how to solve problems and to work in a team, everyday tasks like eating, washing and sleeping can be complicated, there is no running water, it's hard to enjoy the dry food, to sleep you must cover your eyes because on the International Space Station (ISS) the sun rises every 90 minutes, you have to attach yourself to something so you don't fly away; "
             "What health problems do astronauts have? bones and muscles become thin and weak, so you must do a lot of exercise to stay fit and to help the heart move blood around your body, astronauts often get backache because you grow in space, it's common to have headaches and to feel sick, especially at the beginning, you have to take vitamins to replace fresh fruit and vegetables, you don't have to put on sun cream because space suits protect your skin from radiation; Can you play sports in space? according to NASA astronauts on the ISS spend most of their time working and exercising, they also enjoy playing baseball and basketball; Are you still interested? study hard, learn to fly and take care of your body and mind; "
             "vocabulary: blood (a red liquid that moves oxygen around your body), heart (an organ that moves blood around your body), muscles (help you move your arms and legs, get bigger if you train a lot), bones (hard, sportspeople sometimes break them), skin (covers and protects the whole of your body), mind (you think and remember with this); What should you do to have strong muscles/bones, a happy mind, a healthy heart, healthy skin?; Reflect: good teamwork (agree with others, be creative, be flexible, listen to others, respect people); documentary «Life in zero gravity» (listening with your teacher).",
             ["Finds specific information in a text about astronauts", "Knows blood, heart, muscles, bones, skin, mind", "Talks about health and teamwork"])
L.big("الشمسُ تشرقُ كلَّ 90 دقيقة، والماءُ لا يجري، وأنتَ تطولُ في الفضاء! هل تريدُ أن تصبحَ رائدَ فضاء؟", "iss", emoji="🚀")
L.trial("Try first:", [QC("On the ISS, the sun rises every …", ["90 minutes", "24 hours", "12 hours"], 0)])
L.film("So you want to go to space?", [
    H("درسُ قراءة: الحياةُ في الفضاء.", "So you want to go to space?", kick="Lesson 6A", sub="Reading and Vocabulary"),
    EPAGE("هل يستطيعُ أيُّ أحدٍ أن يصبحَ رائدَ فضاء؟",
          ["Of course not. If you want to be an astronaut, you have to be able to speak English.", "You don't have to have a Science degree, but most astronauts do. Most of them are pilots, too.", "Life in a spaceship is physically and mentally hard, so you must have a healthy body and mind."],
          title="Can anyone be an astronaut?", hl=["have to", "don't have to", "must"],
          stop=QTF("You must have a Science degree to be an astronaut.", False)),
    EPAGE("كيف يكونُ التدريب؟",
          ["Candidates have to train for a year. They practise space walking and living in zero gravity.", "They train in extreme conditions with limited equipment and food to learn how to solve problems and to work in a team.", "Everyday tasks like eating, washing and sleeping can be complicated. There is no running water.", "To sleep, you must cover your eyes, because on the ISS the sun rises every 90 minutes. You also have to attach yourself to something so you don't fly away!"],
          title="What's the training like?", hl=["zero gravity", "90 minutes"],
          stop=QC("Why must astronauts cover their eyes to sleep?", ["The sun rises every 90 minutes.", "The food is dry.", "There is no running water."], 0)),
    TALE("في الفضاء: نربطُ أنفسَنا كي لا نطير!", "space",
         [("👨‍🚀", 40, 50, "float", 1.3), ("🛰️", 75, 25, "fly", 1.0, (20, 20)), ("☀️", 85, 80, "glow", 0.9), ("🌍", 15, 80, "spin", 1.4)],
         cap="Zero gravity"),
    EPAGE("ما المشكلاتُ الصحّيّةُ لروّادِ الفضاء؟",
          ["Bones and muscles become thin and weak, so you must do a lot of exercise to stay fit and to help the heart move blood around your body.", "Astronauts often get backache because you grow in space!", "It's also common to have headaches and to feel sick, especially at the beginning.", "You have to take vitamins to replace fresh fruit and vegetables. But you don't have to put on sun cream because space suits protect your skin from radiation."],
          title="Health problems", hl=["bones", "muscles", "heart", "blood", "skin"],
          stop=QC("Why do astronauts often get backache?", ["They grow in space.", "They play basketball.", "They sleep too much."], 0)),
    EPAGE("هل نلعبُ الرياضةَ في الفضاء؟ وهل ما زلتَ مهتمّاً؟",
          ["According to NASA, astronauts on board the ISS spend most of their time working and exercising.", "They also enjoy playing sports like baseball and basketball. Playing ball games in zero gravity is not the same as on Earth, but it's still fun!", "So now you know. If you want to go into space, study hard, learn to fly and take care of your body and mind."],
          title="Sports in space", hl=["working and exercising", "study hard, learn to fly"],
          stop=QC("Best summary of the text:", ["What you need to know to become an astronaut.", "The history of life in space.", "A step-by-step guide to space travel."], 0)),
    WORDS("مفرداتُ الجسمِ والصحّة.",
          [("🩸", "blood", "دم"), ("❤️", "heart", "قلب"), ("💪", "muscles", "عضلات"), ("🦴", "bones", "عظام"), ("🖐️", "skin", "جلد"), ("🧠", "mind", "عقل")], title="Vocabulary",
          stop=QC("It moves blood around your body:", ["the heart", "the skin", "the mind"], 0)),
])
L.life("رائدةُ فضاءٍ أردنيّة؟", [
    S("class", "girl", "When I grow up, I want to be an astronaut!", card=("🚀", "astronaut")),
    S("class", "teacher", "Then you have to study hard and learn to fly. And you must have a healthy body and mind.", card=("🧠", "body and mind")),
    S("class", "girl", "Do I have to have a Science degree?", card=("🎓", "Do I have to …?")),
    S("class", "teacher", "You don't have to, but most astronauts do. And you must work well in a team.", stop=QC("For good teamwork, you should …", ["listen to others", "do what you want", "never agree"], 0)),
    CAREER("teacher", "مين بيعيش ويشتغل في محطّة الفضاء الدوليّة؟ رائدُ الفضاء: We spend most of our time working and exercising.", "spacewalk", "رائدُ الفضاء", set="class"),
])
L.level(1, [
    QM("Match the word and the definition.", [("blood", "a red liquid that moves oxygen around your body"), ("heart", "an organ that moves blood around your body"), ("muscles", "help you move; they get bigger if you train"), ("bones", "hard; sportspeople sometimes break them"), ("skin", "covers and protects your whole body"), ("mind", "you think and remember with this")]),
    QBINS("Good teamwork?", [("Important for teamwork", "🤝"), ("Not good for teamwork", "🚫")], [("listen to others", 0), ("respect people", 0), ("be flexible", 0), ("be creative", 0), ("do what you want", 1)]),
])
L.level(2, [
    QC("What must you experience to prepare for space?", ["zero gravity", "long distance walking", "bad weather"], 0),
    QC("What happens to you in space at first, but then stops?", ["Your head hurts and you feel sick.", "You grow.", "Your skin turns brown."], 0),
    QTF("Candidates have to train for a year.", True),
    QTF("Astronauts have running water on the ISS.", False),
    QC("Why do astronauts take vitamins?", ["to replace fresh fruit and vegetables", "to sleep better", "to grow taller"], 0),
    QC("Why don't they have to put on sun cream?", ["Space suits protect their skin from radiation.", "There is no sun in space.", "They stay inside all the time."], 0),
])
L.level(3, [
    QWRITE("What should you do to have strong muscles and bones, a happy mind, a healthy heart and healthy skin? Write advice with should.", ["muscles/bones", "mind", "heart", "skin"], min=35,
           checks=[("should", r"\bshould\b"), ("body word", r"\b(muscles|bones|mind|heart|skin)\b")],
           model="To have strong muscles and bones, you should exercise every day and drink milk. You should sleep well and spend time with friends to have a happy mind. For a healthy heart, you should walk or cycle. You should drink water and put on sun cream for healthy skin."),
])
L.quiz([QC("You think and remember with your …", ["mind", "skin", "bones"], 0), QC("In space, bones and muscles become …", ["thin and weak", "big and strong", "red"], 0), QC("To be an astronaut, you have to …", ["speak English", "be a teacher", "live in a desert"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 7A
L = B.lesson(7, "u9-07-writing-forum-post", "Writing: an online forum post", "46–47",
             "Health worries: unhealthy diet, problems concentrating, feeling tired/no energy, no exercise/fresh air, not enough/too much sleep, stress, too much technology; Speak Out! student forum: Olivia (15): I never manage to go to bed early during the week, even when I have to get up for school, this also means I often miss the bus to school, so my dad has to drive me, when I'm in class and I must concentrate properly I find that difficult, too, the truth is I find it hard to fall asleep, I sometimes read a book to help me fall asleep but that doesn't work, I also have no energy during the day, which is really annoying! Have you got any experience of this? Help!; "
             "Rakan (16): I don't get enough exercise or fresh air, and my diet is unhealthy, too! I know I shouldn't miss breakfast, but I often do, so I'm always hungry by the morning break, at college you don't have to go far for unhealthy food, there is also a fast-food restaurant where my friends and I go for lunch, we can also walk to the local shops to buy healthier food, but they're quite far away, I also tried preparing my food at home, but I kept forgetting to bring it, I know I should get more exercise, too! Any suggestions? Please give me some advice; rules: we use also before the verb (but after the verb to be), we use too at the end of the sentence; Writing box: give details about the problem, say how you feel about it, say how you tried to solve the problem(s), ask for advice; writing task: a post on the student forum.",
             ["Uses also and too in the right place", "Organises a forum post: problem, feelings, solutions, advice", "Writes a post asking for advice"])
L.big("لا أنامُ مبكّراً، ولا طاقةَ لي في الصباح… ساعدوني! نكتبُ منشوراً في منتدى طلّابيّ نطلبُ فيه النصيحة.", None, emoji="💬")
L.trial("Try first:", [QC("I know I should get more exercise, ___!", ["too", "also", "and"], 0)])
L.film("Speak Out! forum", [
    H("درسُ الكتابة: منشورٌ في منتدى على الإنترنت.", "An online forum post", kick="Lesson 7A", sub="Writing"),
    WORDS("ما الذي يقلقُك بشأنِ صحّتك؟",
          [("🍔", "unhealthy diet", "نظامٌ غذائيٌّ غيرُ صحّيّ"), ("🤯", "problems concentrating", "صعوبةُ التركيز"), ("🥱", "feeling tired / no energy", "تعبٌ وقلّةُ طاقة"), ("🌳", "no exercise / fresh air", "لا رياضة ولا هواءَ نقيّ"), ("😴", "not enough / too much sleep", "نومٌ قليلٌ أو كثير"), ("😰", "stress", "توتّر"), ("📱", "too much technology", "تكنولوجيا كثيرة")], title="Health worries"),
    EPAGE("منشورُ أوليفيا (15).",
          ["I never manage to go to bed early during the week. This also means I often miss the bus to school, so my dad has to drive me.", "When I'm in class and I know I must concentrate properly – I find that difficult, too.", "The truth is, I find it hard to fall asleep. I sometimes read a book to help me fall asleep, but that doesn't work.", "I also have no energy during the day, which is really annoying! Have you got any experience of this? Help!"],
          title="Olivia (15)", hl=["also", "too"],
          stop=QC("Olivia's problems:", ["not enough sleep, problems concentrating, no energy", "unhealthy diet", "too much technology"], 0)),
    SP("أين نضعُ also وtoo؟",
       ("also", ["before the verb: I also have no energy.", "after the verb to be: There is also a fast-food restaurant."]),
       ("too", ["at the end of the sentence:", "I find that difficult, too.", "I know I should get more exercise, too!"]), title="too / also",
       stop=QC("We use «too» …", ["at the end of the sentence", "before the verb", "at the start"], 0)),
    EPAGE("منشورُ راكان (16) بعدَ التكملة.",
          ["My problem is I don't get enough exercise or fresh air, and my diet is unhealthy, too!", "I know I shouldn't miss breakfast, but I often do. At college, there is also a fast-food restaurant where my friends and I go for lunch.", "We can also walk to the local shops to buy healthier food, but they're quite far away. I also tried preparing my food at home, but I kept forgetting to bring it!", "I know I should get more exercise, too! Any suggestions?"],
          title="Rakan (16)", hl=["too", "also"],
          stop=QC("Why is Rakan always hungry by the morning break?", ["He often misses breakfast.", "He eats fast food.", "He goes to bed late."], 0)),
    LEVELS("خطّةُ منشورِ المنتدى.", [("Give details about the problem", "📝"), ("Say how you feel about it", "😩"), ("Say how you tried to solve it", "🔧"), ("Ask for advice", "🙋")],
           stop=QC("«Have you got any experience of this? Help!» is …", ["asking for advice", "giving details", "how you feel"], 0)),
])
L.life("أكتبُ منشوري", [
    S("home", "boy", "I want to write a post on the student forum. My problem is too much technology.", card=("📱", "the problem")),
    S("home", "mom", "Good. Say how you feel about it. And say what you tried.", card=("🔧", "feelings · solutions")),
    S("home", "boy", "I play games until midnight. I also feel tired at school. I tried switching off my phone, too.", card=("💬", "also · too")),
    S("home", "mom", "Now finish with a question: Any suggestions?", stop=QC("A forum post ends by …", ["asking for advice", "saying goodbye forever", "giving the date"], 0)),
    CAREER("mom", "مين بيساعد الطلّاب في مشكلاتِ النوم والتوتّر؟ المرشدُ المدرسيّ: You should switch off screens an hour before bed.", "stethoscope", "المرشدُ المدرسيّ", set="home"),
])
L.level(1, [
    QM("Match the post and the problems.", [("Olivia", "not enough sleep and no energy"), ("Rakan", "no exercise, no fresh air and an unhealthy diet")]),
    QBINS("Writing box: where does it go?", [("Problem details", "📝"), ("Feelings", "😩"), ("Solutions tried", "🔧"), ("Asking for advice", "🙋")],
          [("I never manage to go to bed early.", 0), ("I often miss the bus to school.", 0), ("The truth is I find it hard to fall asleep.", 1), ("It's really annoying!", 1), ("I also tried preparing my food at home.", 2), ("Have you got any experience of this?", 3), ("Help!", 3)]),
])
L.level(2, [
    "Complete Rakan's post with too or also.",
    QF("Complete:", "My problem is I don't get enough exercise or fresh air, and my diet is unhealthy, ___!", ["too", "also"], 0),
    QF("Complete:", "There is ___ a fast-food restaurant where my friends and I go for lunch.", ["also", "too"], 0),
    QF("Complete:", "We can ___ walk to the local shops to buy healthier food.", ["also", "too"], 0),
    QF("Complete:", "I ___ tried preparing my food at home.", ["also", "too"], 0),
    QF("Complete:", "I know I should get more exercise, ___!", ["too", "also"], 0),
    QERR("Find the mistake.", ["I too have no energy.", "I also have no energy.", "I have no energy, too."], 0, ["I also have no energy.", "I have too no energy.", "Too I have no energy."], 0, why="also before the verb; too at the end."),
])
L.level(3, [
    QWRITE("Write a post on the student forum: explain what the problem is, say how it makes you feel, say what you tried, and ask for advice. Use also and too.", ["the problem", "your feelings", "what you tried", "ask for advice"], min=60,
           checks=[("also", r"\balso\b"), ("too", r",\s*too\b"), ("question", r"\?")],
           model="My problem is I spend too much time on my phone. I often play games until midnight, so I feel tired at school. I also find it hard to concentrate in class, which is really annoying! I tried switching off my phone at ten, but I always switch it on again. I know I should do more exercise, too. Have you got any experience of this? Any suggestions?"),
])
L.quiz([QC("We use ___ before the verb.", ["also", "too"], 0), QC("A forum post should end by …", ["asking for advice", "saying sorry", "writing the date"], 0), QC("I'm tired and I'm hungry, ___.", ["too", "also"], 0)])
L.save()
