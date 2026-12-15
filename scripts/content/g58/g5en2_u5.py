"""Grade 5 English (Jordan Team Together), semester 2 · Unit 5 «Animals in danger» (Pupil's Book pp 8–17).
1 Vocabulary: sea animals (whale, dolphin, shark, seal, jellyfish, octopus, squid, lobster, oyster, seahorse, turtle, ray); breathe air / legs / shell; memory game.
2 Story (retold with QAIRA's crew): the whale-watching trip, the basking shark and the egg case; values: I am careful not to harm animals.
3 Grammar: the past continuous (was / were + -ing): affirmative, negative, questions; the aquarium at 11 o'clock.
4 Vocabulary and grammar: land animals (lion, rhino, gorilla, panda, camel, parrot, koala, polar bear); past continuous + when (an action interrupted).
5 Culture: animal protection organisations (the RSPCA; in Jordan) + spider diagram project · English in action: Remember to … / Don't forget to … / I promise … · pronunciation: dis- (appear / disappear).
6 Skills: Save the beluga whales! (reading); polar bears (listening); talk about an animal in danger; write about an animal in danger with headings."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from en import *

PH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../../public/lessons/photos")
has = lambda n: os.path.exists(os.path.join(PH, n + ".jpg"))
pic = lambda n, alt: n if has(n) else alt

B = Book(5, "english", 2, lang="en")
B.unit(5, "Animals in danger")

SEA = [("🐋", "whale", "حوت"), ("🐬", "dolphin", "دلفين"), ("🦈", "shark", "قرش"), ("🦭", "seal", "فقمة"), ("🪼", "jellyfish", "قنديلُ البحر"), ("🐙", "octopus", "أخطبوط"),
       ("🦑", "squid", "حبّار"), ("🦞", "lobster", "كركند"), ("🦪", "oyster", "محار"), ("🐠", "seahorse", "حصانُ البحر"), ("🐢", "turtle", "سلحفاةٌ بحريّة"), ("🐟", "ray", "سمكةُ الراي")]

# ------------------------------------------------------------------------------------------------ 1
L = B.lesson(1, "u5-01-sea-animals", "Vocabulary: sea animals", "8–9",
             "Unit opener: How many sea animal words do you know? Who is ready to go snorkelling?; listen, point and repeat: whale, dolphin, shark, seal, jellyfish, octopus, squid, lobster, oyster, seahorse, turtle, ray; look for the words in the big picture (which word is missing?); write the words in the table: animals which have to breathe air (whale, dolphin, seal, turtle), animals which have got legs (octopus, squid, lobster), animals which have got a shell (lobster, oyster, turtle); memory game: I went to Aqaba aquarium, and I saw a jellyfish and a turtle!",
             ["Names twelve sea animals", "Sorts sea animals by how they breathe, legs and shells", "Plays a memory game with I went … and I saw …"])
L.big("في خليجِ العقبة أكثرُ من ألفِ نوعٍ من الأسماكِ والكائنات. لكنّ بعضَ حيواناتِ البحرِ في خطر. كم اسماً منها تعرفُ بالإنجليزيّة؟", "coral-reef")
L.trial("Try first:", [QC("Which sea animal has eight legs?", ["octopus", "whale", "seal"], 0)])
L.film("Under the sea", [
    H("الوحدةُ الخامسة: حيواناتٌ في خطر. نبدأُ بأسماءِ حيواناتِ البحر.", "Animals in danger", kick="Unit 5", sub="Sea animals"),
    TALE("سلمى وعمر يستعدّانِ للغطسِ السطحيّ في العقبة: Who is ready to go snorkelling?",
         "under", [("🤿", 600, 300, "swim", 1.3), ("🐢", 900, 450, "swim", 1.1), ("🪼", 1150, 250, "float", 0.9), ("🐠", 400, 520, "swim", 0.8)], cap="Ready to go snorkelling?"),
    WORDS("نستمعُ ونكرّرُ اثنتي عشرةَ كلمة.", SEA, title="Sea animals"),
    P("الحوتُ الأحدبُ ضخمٌ جدّاً، لكنّه يصعدُ إلى السطحِ ليتنفّسَ الهواء، فهو ليس سمكة.", pic("humpback", "dolphin"), cap="A whale has to breathe air."),
    P("والسلحفاةُ البحريّةُ تتنفّسُ الهواءَ أيضاً، ولها صَدَفة: It has got a shell.", pic("sea-turtle", "coral-reef"), cap="A turtle has got a shell."),
    SENT("نصنّفُ الحيواناتِ بثلاثةِ أسئلة.",
         [("Animals which have to breathe air.", ["breathe air"], "حيواناتٌ تتنفّسُ الهواء", "🫁"), ("Animals which have got legs.", ["legs"], "حيواناتٌ لها أرجل", "🦵"), ("Animals which have got a shell.", ["shell"], "حيواناتٌ لها صَدَفة", "🐚")], title="Sort the animals",
         stop=QC("Which animal has to breathe air?", ["dolphin", "jellyfish", "oyster"], 0)),
    CHAT("لعبةُ الذاكرة: كلُّ لاعبٍ يعيدُ الجملةَ ويضيفُ حيواناً.",
         [("👧", "I went to Aqaba aquarium, and I saw a jellyfish!"), ("👦", "I went to Aqaba aquarium, and I saw a jellyfish and a turtle!", True), ("👧", "… a jellyfish, a turtle and a seahorse!")], title="Memory game"),
])
L.life("في الأكواريوم", [
    S("street", "girl", "Look! An octopus! It's got eight legs.", card=("🐙", "eight legs")),
    S("street", "boy", "And that's a ray. It's flat!", card=("🐟", "ray")),
    S("street", "girl", "Is a seahorse a horse?", card=("🐠", "seahorse")),
    S("street", "boy", "No! It's a fish. It lives in the sea.", stop=QC("Where does a seahorse live?", ["in the sea", "on a farm", "in a forest"], 0)),
    CAREER("teacher", "مين بيعتني بحيوانات الأكواريوم؟ عالِم الأحياء البحريّة: I study sea animals.", pic("sea-turtle", "coral-reef"), "عالِمُ الأحياءِ البحريّة"),
])
L.level(1, [
    QM("Match.", [(e, w) for e, w, m in SEA[:6]]),
    QM("Match.", [(e, w) for e, w, m in SEA[6:]]),
    QC("Which word is missing? whale, dolphin, shark, ___, jellyfish (it's grey and it lives on the ice).", ["seal", "camel", "parrot"], 0),
])
L.level(2, [
    "Write the words in the table.",
    QBINS("Which group?", [("breathe air", "🫁"), ("have got legs", "🦵"), ("have got a shell", "🐚")],
          [("whale", 0), ("dolphin", 0), ("seal", 0), ("octopus", 1), ("squid", 1), ("oyster", 2)]),
    QTF("A lobster has got legs and a shell.", True),
    QTF("A turtle has to breathe air, and it has got a shell.", True),
    QTF("A jellyfish has got a shell.", False),
    QSAY("Play the memory game. Say it:", [("🪼", "I went to Aqaba aquarium, and I saw a jellyfish!"), ("🐢", "I saw a jellyfish and a turtle!")]),
])
L.level(3, [
    QWRITE("Continue the memory game: write the sentence with five sea animals.", ["I went to … and I saw …", "five animals", "commas and and"], min=15,
           checks=[("I saw", r"I saw"), ("and", r"\band\b")], model="I went to Aqaba aquarium, and I saw a jellyfish, a turtle, a seahorse, an octopus and a ray!"),
])
L.quiz([QC("It's got eight legs.", ["octopus", "seal", "ray"], 0), QC("It lives in a shell. Sometimes it has a pearl.", ["oyster", "shark", "whale"], 0), QC("The biggest sea animal is the …", ["whale", "seahorse", "squid"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 2
L = B.lesson(2, "u5-02-story-whales", "Story: the whale-watching trip", "10–11",
             "Before you read: how many sea animals can you find in the story?; listen and read (retold with QAIRA's crew): on a boat trip a scientist tells the children: We heard there were some humpback whales here today. They were swimming this way. If you see a whale, don't get too close! Whales are endangered animals!; one flies a drone with a camera over the water; they find something floating (Is it a fish? I don't think so); Was it a whale? What was it doing? How quickly was it swimming?; It's a shark! It was swimming more slowly than a whale, and it didn't come up for air; it's a basking shark: that shark wasn't trying to eat anyone, basking sharks only eat very small sea animals, it was swimming with its mouth open to catch them; an egg case: a baby shark or ray was growing in that! It's empty; which animal was growing in the egg case?; after you read: who uses a camera, finds an egg case, falls into the water, talks about whales, is snorkelling, is flying?; act out; values: I am careful not to harm animals; find out about a sea animal: does it lay eggs or have live babies?",
             ["Understands a story told in the past continuous", "Learns why some sea animals are endangered", "Values: is careful not to harm animals"])
L.big("ظلٌّ ضخمٌ يقتربُ من القاربِ وفمُه مفتوحٌ على اتّساعه! هل هو حوت؟ قرش؟ وهل جاءَ ليأكلَ أحداً؟", pic("basking-shark", "mako"))
L.trial("Try first:", [QC("Endangered animals are animals which …", ["might disappear forever", "are dangerous", "live in a zoo"], 0)])
L.film("The whale-watching trip", [
    H("قصّةُ الوحدة: رحلةٌ بحريّةٌ لمشاهدةِ الحيتان.", "The whale-watching trip", kick="Story", sub="Unit 5"),
    TALE("الدكتورةُ هالة، والدةُ عمر، عالمةُ بحار. قالت للأولاد: We heard there were some humpback whales here today.",
         "sea", [("🚤", 650, 450, "float", 1.4), ("👩‍🔬", 600, 360, "pop", 0.8), ("🐋", 1150, 520, "swim", 1.3)], cap="Whales are endangered animals!"),
    CHAT("وحذّرتهم: لا تقتربوا من الحوتِ كثيراً.",
         [("👩‍🔬", "They were swimming this way. But don't get too close!"), ("👦", "Why don't you fly the drone over the water with your camera, Laith?", True), ("🧒", "OK! I love flying it!")], title="On the boat"),
    TALE("تطيرُ طائرةُ ليث فوقَ الماء، وسلمى تغطسُ قربَ القارب، فترى شيئاً يطفو: What's this? It was floating down there.",
         "under", [("🤿", 500, 330, "swim", 1.2), ("🥚", 900, 420, "float", 0.9), ("🐠", 1200, 520, "swim", 0.7)], cap="Is it a fish? I don't think so."),
    TALE("ثمّ يظهرُ ظلٌّ كبير، فيصيحُ عمر: Look! It's a shark!",
         "sea", [("🚤", 450, 450, "float", 1.2), ("🦈", 950, 540, "swim", 1.6), ("📸", 1100, 230, "fly", 0.6)], cap="Look! It's a shark!"),
    CHAT("أسئلةُ الأمّ بالماضي المستمرّ.",
         [("👩‍🔬", "What was it doing? How quickly was it swimming?"), ("👧", "It was swimming more slowly than a whale.", True), ("👦", "And it didn't come up for air.", True)], title="What was it doing?",
         stop=QC("The animal didn't come up for air. So it was …", ["a shark", "a whale", "a dolphin"], 0)),
    P("وفجأةً، تختلُّ الطائرةُ فوقَ رأسِ القرش، ويسقطُ ليث في الماءِ وهو يحاولُ إمساكَها! لكنّه قرشٌ متشمّسٌ لطيف، لم يكنْ يحاولُ أن يأكلَه أبداً.", pic("basking-shark", "mako"), cap="a basking shark"),
    SL("القرشُ المتشمّسُ يأكلُ حيواناتٍ بحريّةً صغيرةً جدّاً فقط، فيسبحُ وفمُه مفتوحٌ ليصطادَها.",
       ["Basking sharks only eat very small sea animals.", "It was swimming with its mouth open to catch them!"], "Basking sharks",
       stop=QC("Why was the shark's mouth open?", ["to catch very small sea animals", "to eat Laith", "to breathe air"], 0)),
    CHAT("وماذا وجدت سلمى؟ كيسُ بيضٍ فارغ: An egg case!",
         [("👩‍🔬", "A baby shark or ray was growing in that!"), ("🧒", "A baby shark? Eew!", True), ("👩‍🔬", "It's OK, it's empty! Some sharks and rays lay eggs.")], title="An egg case"),
    H("قيمةُ القصّة: أحرصُ ألّا أؤذيَ الحيوانات.", "I am careful not to harm animals.", kick="Values", sub="Don't get too close!"),
])
L.life("صورة السلحفاة", [
    S("park", "boy", "Look! A turtle! Let's pick it up for a photo!", card=("🐢", "a photo?")),
    S("park", "girl", "No! Don't get too close. You can scare it.", card=("✋", "Don't get too close!")),
    S("park", "boy", "You're right. We can take a photo from here.", card=("📷", "from here")),
    S("park", "girl", "I am careful not to harm animals.", stop=QC("What is the right thing to do?", ["take a photo from far away", "pick up the turtle", "give it chips"], 0)),
    CAREER("teacher", "مين بيحمي الحيوانات البحريّة؟ حارس المحميّة البحريّة: Don't touch the coral!", "coral-reef", "حارسُ المحميّةِ البحريّة"),
])
L.level(1, [
    "After you read. Who …?",
    QC("Who uses a camera?", ["Laith", "Salma", "Omar's mum"], 0),
    QC("Who finds an egg case?", ["Salma", "Laith", "Omar"], 0),
    QC("Who falls into the water?", ["Laith", "Omar's mum", "Omar"], 0),
    QC("Who is talking about whales?", ["Omar's mum", "Laith", "Salma"], 0),
    QC("Who is snorkelling?", ["Salma", "Omar's mum", "Laith"], 0),
    QC("Who is flying a drone?", ["Laith", "Salma", "Omar"], 0),
])
L.level(2, [
    QTF("Whales are endangered animals.", True),
    QTF("The shark was swimming faster than a whale.", False),
    QTF("Basking sharks eat big fish.", False),
    QC("Which animal was growing in the egg case?", ["a baby shark or ray", "a baby whale", "a baby turtle"], 0),
    QSAY("Act out the story. Say:", [("🦈", "Look! It's a shark!"), ("🙂", "That shark wasn't trying to eat Laith!")]),
])
L.level(3, [
    QBINS("Find out: does it lay eggs or have live babies?", [("lays eggs", "🥚"), ("has live babies", "🍼")],
          [("turtle", 0), ("octopus", 0), ("whale", 1), ("dolphin", 1), ("seal", 1)]),
    QWRITE("Find out about a sea animal. Does it lay eggs or does it have live babies? Write two sentences.", ["the animal", "eggs or live babies"], min=10,
           model="A sea turtle lays eggs on the beach. A dolphin has live babies, and the baby drinks milk."),
])
L.quiz([QC("A basking shark eats …", ["very small sea animals", "people", "turtles"], 0), QC("If you see a whale, …", ["don't get too close", "touch it", "shout at it"], 0), QC("A shark doesn't come up for …", ["air", "food", "water"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 3
L = B.lesson(3, "u5-03-past-continuous", "Grammar: the past continuous", "12",
             "Look back: tick the sentence in the picture (A baby shark or ray was growing in that! / That shark wasn't trying to eat Bo! / It was swimming more slowly than a whale.); listen and repeat: What was the shark doing? The shark was looking for small sea animals. It wasn't looking for big fish.; listen and point: what were the sea animals doing?; Hani visited the aquarium on Saturday: what were the animals doing when he arrived at 11 o'clock? (jump out of the water, catch a small fish, climb out of the tank, eat fish, look out of the water, walk along the bottom of the tank); ask and answer: What were the seals doing at 11 o'clock? They were eating fish!",
             ["Forms the past continuous: was / were + verb-ing", "Makes negatives (wasn't / weren't) and questions (What was … doing?)", "Describes what was happening at a time in the past"])
L.big("الساعةُ الحادية عشرة صباحاً في أكواريوم العقبة: كلُّ حيوانٍ كانَ مشغولاً بشيء. كيف نصفُ ما كانَ يحدثُ في تلك اللحظةِ بالضبط؟", None, emoji="🕚")
L.trial("Try first:", [QC("At 11 o'clock, the seals ___ fish.", ["were eating", "was eating", "eating"], 0)])
L.film("What was it doing?", [
    H("الماضي المستمرّ: حدثٌ كانَ مستمرّاً في لحظةٍ ما في الماضي.", "The past continuous", kick="Grammar", sub="was / were + -ing"),
    SENT("نستمعُ ونكرّر.",
         [("What was the shark doing?", ["was", "doing"], "ماذا كانَ القرشُ يفعل؟", "❓"), ("The shark was looking for small sea animals.", ["was looking"], "كانَ يبحثُ عن حيواناتٍ صغيرة", "🦈"), ("It wasn't looking for big fish.", ["wasn't looking"], "لم يكنْ يبحثُ عن سمكٍ كبير", "🐟")], title="Listen and repeat"),
    VFORM("القاعدة: was مع المفرد، أمّا were فمع الجمع، ثمّ الفعلُ مع ing.",
          [("I / he / she / it", "was swimming", "🏊", "+"), ("you / we / they", "were swimming", "👥", "+"), ("he / she / it", "wasn't swimming", "🚫", "−"), ("you / we / they", "weren't swimming", "🚫", "−")], title="was / were + -ing",
          stop=QC("The dolphins ___ jumping.", ["were", "was", "is"], 0)),
    SENT("السؤال: نقدّمُ was أو were على الفاعل.",
         [("What was the turtle doing?", ["was", "doing"], "ماذا كانت السلحفاةُ تفعل؟", "🐢"), ("Were the seals eating fish?", ["Were", "eating"], "هل كانت الفقماتُ تأكل؟", "🦭"), ("Yes, they were. / No, they weren't.", ["were", "weren't"], "نعم / لا", "✅")], title="Questions"),
    I("إملاءُ ing: نحذفُ e الأخيرة، ونضاعفُ الحرفَ الأخيرَ في بعضِ الأفعالِ القصيرة.", "vform", items=[dict(a="swim", b="swimming", e="🏊", m="double m"), dict(a="dive", b="diving", e="🤿", m="no e"), dict(a="look", b="looking", e="👀", m="+ ing"), dict(a="climb", b="climbing", e="🧗", m="+ ing")], title="Spelling -ing"),
    TALE("وصلَ هاني الأكواريومَ في الحادية عشرة، فكانت الدلافينُ تقفزُ من الماء.",
         "under", [("🐬", 500, 300, "bounce", 1.2), ("🦭", 900, 480, "swim", 1.0), ("🦞", 1200, 560, "walk", 0.8), ("🕚", 1300, 200, "pop", 0.8)], cap="The dolphins were jumping out of the water."),
    CHAT("نسألُ ونجيبُ عن الأكواريوم.",
         [("👦", "What were the seals doing at 11 o'clock?"), ("👧", "They were eating fish!", True), ("👦", "What was the lobster doing?"), ("👧", "It was walking along the bottom of the tank.", True)], title="At 11 o'clock",
         stop=QC("What was the lobster doing?", ["walking along the bottom of the tank", "jumping out of the water", "eating fish"], 0)),
])
L.life("الدرج المكسور", [
    S("home", "dad", "Who broke the cup? What were you doing at 5 o'clock?", card=("☕", "What were you doing?")),
    S("home", "girl", "I was doing my homework.", card=("📚", "I was doing my homework.")),
    S("home", "boy", "I wasn't playing football! I was reading.", card=("📖", "I wasn't playing football!")),
    S("home", "dad", "Then why is there a ball in the kitchen?", stop=QC("What was the boy really doing?", ["playing football", "reading", "sleeping"], 0)),
    CAREER("teacher", "مين بيسأل «شو كنت تعمل الساعة 5؟» المحقّق: Where were you at 5 o'clock?", "courtroom", "المحقّق"),
])
L.level(1, [
    "Look back! Which sentence is in the past continuous?",
    QC("Choose the past continuous sentence:", ["A baby shark or ray was growing in that!", "Basking sharks eat small sea animals.", "Look! It's a shark!"], 0),
    QF("Choose:", "The shark ___ looking for small sea animals.", ["was", "were", "is"], 0),
    QF("Choose:", "The seals ___ eating fish.", ["were", "was", "are"], 0),
    QF("Choose:", "It ___ looking for big fish.", ["wasn't", "weren't", "didn't"], 0),
    QF("Choose:", "What ___ the turtle doing?", ["was", "were", "did"], 0),
    QO("Order the words.", ["What", "were", "the", "dolphins", "doing", "?"]),
])
L.level(2, [
    "Hani arrived at the aquarium at 11 o'clock. What were the animals doing?",
    QF("Choose:", "The dolphins were ___ out of the water.", ["jumping", "jump", "jumped"], 0),
    QF("Choose:", "The penguin was ___ a small fish.", ["catching", "catch", "catched"], 0),
    QF("Choose:", "The crab was ___ out of the tank.", ["climbing", "climb", "climbed"], 0),
    QF("Choose:", "The seal was ___ out of the water.", ["looking", "look", "looks"], 0),
    QF("Choose:", "The lobsters were ___ along the bottom of the tank.", ["walking", "walk", "walks"], 0),
    QC("Were the seals eating fish? — Yes, they ___.", ["were", "was", "did"], 0),
    QSAY("Ask and answer. Say it:", [("🦭", "What were the seals doing at 11 o'clock?"), ("🐟", "They were eating fish!")]),
])
L.level(3, [
    QWRITE("What were you and your family doing yesterday at 7 o'clock in the evening? Write three sentences (one negative).", ["was / were + -ing", "wasn't / weren't"], min=18,
           checks=[("was/were + ing", r"\b(was|were)\s+\w+ing\b"), ("negative", r"\b(wasn't|weren't|was not|were not)\b")],
           model="At 7 o'clock, I was reading a book. My mum and dad were watching the news. My brother wasn't sleeping: he was playing a game."),
])
L.quiz([QC("They ___ swimming.", ["were", "was", "is"], 0), QC("She wasn't ___.", ["sleeping", "sleep", "slept"], 0), QC("swim + ing = …", ["swimming", "swiming", "swimeing"], 0)])
L.save()

LAND = [("🦁", "lion", "أسد"), ("🦏", "rhino", "وحيدُ القرن"), ("🦍", "gorilla", "غوريلا"), ("🐼", "panda", "باندا"), ("🐪", "camel", "جمل"), ("🦜", "parrot", "ببغاء"), ("🐨", "koala", "كوالا"), ("🐻‍❄️", "polar bear", "دبٌّ قطبيّ")]

# ------------------------------------------------------------------------------------------------ 4
L = B.lesson(4, "u5-04-land-animals-when", "Vocabulary and grammar: land animals and when", "13",
             "Listen, point and repeat: lion, rhino, gorilla, panda, camel, parrot, koala, polar bear; a song in the past continuous (retold as a QAIRA verse: I was walking … when … jumped out of the trees; I wasn't looking …); listen and repeat: What were you doing when the lion escaped? I was watching the koalas when the lion escaped! I wasn't watching the lion!; ask and answer questions about the song (What were you doing when the gorillas jumped out of the trees? I was walking along the path.); information gap (Activity Book).",
             ["Names eight land animals", "Uses the past continuous with when for an action interrupted by a short one", "Asks and answers What were you doing when …?"])
L.big("كنتَ تشاهدُ الكوالا بهدوءٍ في حديقةِ الحيوان… عندما هربَ الأسد! حدثان في الماضي: أحدُهما طويلٌ والآخرُ قطعه فجأة. كيف نقولُ ذلك؟", "lion")
L.trial("Try first:", [QC("I ___ the koalas when the lion escaped.", ["was watching", "watched", "am watching"], 0)])
L.film("When the lion escaped", [
    H("حيواناتُ اليابسة، والماضي المستمرُّ مع when.", "Land animals", kick="Vocabulary", sub="past continuous + when"),
    WORDS("ثماني كلماتٍ جديدة.", LAND, title="Land animals"),
    P("الدبُّ القطبيُّ يعيشُ في القطبِ الشماليّ، وذوبانُ الجليدِ يجعلُه في خطر.", "polar-bear", cap="a polar bear"),
    TALE("أمّا الإبلُ فتعيشُ في صحرائنا، ويمكنُها البقاءُ أيّاماً بلا ماء.", "rum", [("🐪", 700, 520, "walk", 1.4), ("🐪", 1000, 540, "walk", 1.0), ("☀️", 1250, 200, "glow", 1.0)], cap="A camel lives in the desert."),
    THEN("حدثٌ طويلٌ كانَ مستمرّاً، ثمّ حدثٌ قصيرٌ قطعَه فجأة.", "was / were + -ing", "when + past simple",
         [("🚶", "I was walking along the path", 0), ("🦍", "when the gorillas jumped out of the trees.", 1), ("🐨", "I was watching the koalas", 0), ("🦁", "when the lion escaped!", 1)], title="Long action + short action",
         stop=QC("Which action is short (it interrupted the other)?", ["the lion escaped", "I was watching the koalas"], 0)),
    EPAGE("أنشودةٌ قصيرةٌ من QAIRA على الوزنِ نفسِه.",
          ["I was walking through the forest,", "when a panda sat down by me.", "I was watching a parrot", "when a rhino ran past a tree!", "I wasn't looking at the camels,", "when the koalas started to sing.", "Then I opened my eyes: it was morning,", "and there wasn't a single thing!"],
          title="A crazy dream", hl=["was walking", "was watching", "wasn't looking", "sat", "ran", "started"]),
    CHAT("نسألُ ونجيبُ عن الأنشودة.",
         [("👦", "What were you doing when the panda sat down?"), ("👧", "I was walking through the forest.", True), ("👦", "Were you looking at the camels when the koalas started to sing?"), ("👧", "No, I wasn't!", True)], title="Ask and answer",
         stop=QC("What was she doing when the rhino ran past?", ["She was watching a parrot.", "She was walking through the forest.", "She was sleeping."], 0)),
])
L.life("الصورة المفاجئة", [
    S("park", "boy", "Look at my photo! I was taking a photo of a parrot…", card=("🦜", "I was taking a photo")),
    S("park", "boy", "…when a monkey jumped on my head!", p="boy:happy", card=("🐒", "when a monkey jumped")),
    S("park", "girl", "Ha ha! What were you doing when it happened?", card=("❓", "What were you doing?")),
    S("park", "boy", "I was eating a banana!", stop=QC("Why did the monkey jump on him?", ["He was eating a banana.", "He was sleeping.", "He was singing."], 0)),
    CAREER("teacher", "مين بيعتني بالحيوانات بحديقة الحيوان؟ حارس الحديقة: I was feeding the lions when you arrived.", "lion", "حارسُ حديقةِ الحيوان"),
])
L.level(1, [
    QM("Match.", [(e, w) for e, w, m in LAND]),
    QC("It's black and white and it eats bamboo.", ["panda", "koala", "rhino"], 0),
    QC("It lives in the Arctic and it's white.", ["polar bear", "camel", "lion"], 0),
    QC("It's a bird and it can talk!", ["parrot", "gorilla", "koala"], 0),
])
L.level(2, [
    QF("Choose:", "I ___ the koalas when the lion escaped.", ["was watching", "watched", "were watching"], 0),
    QF("Choose:", "We were walking along the path when the gorillas ___ out of the trees.", ["jumped", "were jumping", "jump"], 0),
    QF("Choose:", "She ___ to music when the phone rang.", ["was listening", "listened", "were listening"], 0),
    QF("Choose:", "They were playing when it ___ to rain.", ["started", "was starting", "starts"], 0),
    QC("What were you doing when the lion escaped? — I ___ watching the lion!", ["wasn't", "weren't", "didn't"], 0),
    QSAY("Ask and answer. Say it:", [("🦁", "What were you doing when the lion escaped?"), ("🐨", "I was watching the koalas!")]),
])
L.level(3, [
    QWRITE("Write two sentences about a surprise: a long action (was / were + -ing) and a short action (when + past simple).", ["was/were + -ing", "when + past"], min=14,
           checks=[("was/were + ing", r"\b(was|were)\s+\w+ing\b"), ("when", r"\bwhen\b")], model="I was reading in the garden when a parrot landed on my book. My brother was sleeping when the cat jumped on his bed."),
])
L.quiz([QC("It's grey, big and it has a horn.", ["rhino", "koala", "parrot"], 0), QC("I was sleeping when the phone ___.", ["rang", "was ringing", "rings"], 0), QC("What ___ you doing?", ["were", "was", "did"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 5
L = B.lesson(5, "u5-05-protecting-animals", "Culture and English in action: protecting animals", "14–15",
             "Culture: Helping animals for nearly 200 years: the RSPCA (Royal Society for the Prevention of Cruelty to Animals) is a British animal protection organisation that started in 1824; if you find an animal in trouble or hurt you can call it; it has hospitals and centres and rescued over 120,000 animals last year; you can adopt an animal (new homes for over 30,000 cats), but the workers ask questions to help you choose the right one (if you haven't got a garden, you probably shouldn't have a rabbit); special centres for injured wildlife (a green parrot with a broken leg is recovering); which organisations in Jordan protect animals?; what do you do if you find an injured animal? (If I find an injured animal, I …); project: a spider diagram about an animal protection organisation (name, when it started, what animals it helps, logo; e.g. the Humane Center for Animal Welfare, started in 2000 in Jordan); fun activity: draw and label your favourite animal. "
             "English in action: reminding someone to do something: How do you look after an animal? (feed it, clean the cage, change the water, wash it); a vet and a girl adopting a cat: You must look after it. Remember to change the cat's food and water every day. I'll remember! Don't forget to clean the bowls every day. I won't forget! I promise to look after my cat!; choose an animal (a cat, a rabbit, a fish, a parrot, a tortoise) and have a conversation. Pronunciation: the prefix dis- (appear / disappear, like / dislike, agree / disagree, connect / disconnect) in a tongue twister.",
             ["Reads about an animal protection organisation", "Makes a spider diagram about an organisation in Jordan", "Reminds someone to do something: Remember to … / Don't forget to …", "Uses and pronounces the prefix dis-"])
L.big("وجدتَ قطّةً مصابةً على الرصيف. من تتّصلُ به؟ في الأردنِّ وفي العالمِ منظّماتٌ تعملُ ليلَ نهارَ لحمايةِ الحيوانات.", None, emoji="🐈")
L.trial("Try first:", [QC("You're adopting a cat. The vet says: «___ to change its water every day.»", ["Remember", "Forget", "Promise"], 0)])
L.film("Helping animals", [
    H("منظّماتُ حمايةِ الحيوان، وكيفَ نذكّرُ أحداً بأن يفعلَ شيئاً.", "Helping animals", kick="Culture", sub="English in action"),
    SL("في بريطانيا منظّمةٌ عمرُها نحوُ مئتي عام، تأسّست عام 1824.",
       ["The RSPCA is a British animal protection organisation.", "It started in 1824!", "Last year it rescued over 120,000 animals."], "The RSPCA"),
    SL("يمكنُك أن تتبنّى منها حيواناً، لكنّ الموظّفين يسألونك أسئلةً كثيرةً ليختاروا الحيوانَ المناسب.",
       ["It found new homes for over 30,000 cats!", "If you haven't got a garden,", "you probably shouldn't have a rabbit!"], "Adopting an animal",
       stop=QC("Why do the RSPCA workers ask lots of questions?", ["to help you choose the right animal", "to sell you food", "to give you a test"], 0)),
    P("وفي الأردنّ، تحمي الجمعيّةُ الملكيّةُ لحمايةِ الطبيعةِ حيواناتٍ مهدّدةً مثلَ المها العربيّ في محميّة الشومري.", "oryx", cap="The Arabian oryx in Jordan"),
    TREE("مشروعُ الوحدة: مخطّطٌ عنكبوتيٌّ عن منظّمة.", ("HCAW", "🐾"), [("Started in 2000", "📅", ["in Jordan"]), ("Helps animals", "🐶", ["all kinds"]), ("Logo", "🎨", ["a paw"])], note="The Humane Center for Animal Welfare"),
    CHAT("ثمّ نستمعُ إلى طبيبةٍ بيطريّةٍ تتحدّثُ مع نادية.",
         [("👩‍⚕️", "Nadia, you're going to adopt a cat, right?"), ("👧", "Yes, that's right.", True), ("👩‍⚕️", "Remember to change the cat's food and water every day."), ("👧", "I'll remember!", True), ("👩‍⚕️", "And don't forget to clean the bowls every day."), ("👧", "I won't forget! I promise to look after my cat!", True)], title="At the animal centre",
         stop=QC("Nadia says «I won't forget!» after …", ["Don't forget to clean the bowls.", "Remember to feed it.", "What kind of animal?"], 0)),
    SENT("ثلاثُ جملٍ للتذكير والوعد.",
         [("Remember to feed it.", ["Remember to"], "تذكّرْ أن تطعمَه", "🥣"), ("Don't forget to clean the cage.", ["Don't forget to"], "لا تنسَ تنظيفَ القفص", "🧽"), ("I promise to look after it!", ["I promise to"], "أعدُ أن أعتني به", "🤝")], title="Reminding"),
    THEN("النطق: البادئةُ dis تقلبُ معنى الكلمة.", "word", "dis + word",
         [("👀", "appear", 0), ("🫥", "disappear", 1), ("👍", "like", 0), ("👎", "dislike", 1), ("🤝", "agree", 0), ("🙅", "disagree", 1)], title="dis-"),
    EPAGE("قافيةٌ للنطق: نشدّدُ على dis.", ["The seal appears in the morning,", "and plays on the rocks by the sea.", "It disappears in the evening,", "and swims far away from me!"], title="Tongue twister", hl=["appears", "disappears"]),
])
L.life("القطّة الجديدة", [
    S("home", "dad", "Remember to give the cat fresh water every day.", card=("💧", "Remember to …")),
    S("home", "girl", "I'll remember!", card=("👍", "I'll remember!")),
    S("home", "dad", "And don't forget to clean the box.", card=("🧽", "Don't forget to …")),
    S("home", "boy", "She won't forget. I'll remind her!", card=("⏰", "I'll remind her!")),
    S("home", "girl", "I promise to look after Mishmish!", stop=QC("What must the girl do every day?", ["give the cat fresh water", "wash the cat", "buy a new cat"], 0)),
    CAREER("teacher", "مين بيعالج الحيوانات المصابة؟ الطبيب البيطري: Remember to bring her back next week.", "stethoscope", "الطبيبُ البيطريّ"),
])
L.level(1, [
    QREAD("Helping animals for nearly 200 years", ["The RSPCA is a British animal protection organisation. It started in 1824! If you find an animal which is in trouble or hurt, you can call the RSPCA. It has hospitals and centres where it looks after animals.",
          "If you want an animal for your home, you can go to an RSPCA centre and choose one. But the workers will ask you lots of questions about your home and your family, to help you choose the right animal. For example, if you haven't got a garden, you probably shouldn't have a rabbit!",
          "The RSPCA also has special centres for injured wildlife, like bats or birds. A green parrot with a broken leg is now recovering at a wildlife centre!"],
          gloss=[("organisation", "منظّمة"), ("trouble", "مشكلة"), ("hurt", "مصاب"), ("injured", "جريح"), ("recovering", "يتعافى")], src="Pupil's Book, Unit 5 (adapted)", prompt="Read the text. Tap the coloured words for their meaning."),
    QN("When did the RSPCA start? (year)", 1824),
    QTF("You can just take an animal home from an RSPCA centre.", False),
    QC("If you haven't got a garden, you probably shouldn't have a …", ["rabbit", "fish", "parrot"], 0),
    QC("What do you do if you find an injured animal?", ["I call an animal protection organisation.", "I take it to school.", "I leave it."], 0),
])
L.level(2, [
    QF("Choose:", "___ to change the cat's food and water every day.", ["Remember", "Don't", "Promise"], 0),
    QF("Choose:", "Don't ___ to clean the bowls.", ["forget", "remember", "promise"], 0),
    QF("Choose:", "I ___ to look after my rabbit!", ["promise", "forget", "remind"], 0),
    QM("How do you look after an animal?", [("🥣", "feed it"), ("🧽", "clean the cage"), ("💧", "change the water"), ("🛁", "wash it")]),
    QM("Match the opposites.", [("appear", "disappear"), ("like", "dislike"), ("agree", "disagree"), ("connect", "disconnect")]),
    QSAY("Remind your partner. Say it:", [("🐢", "Remember to feed the tortoise every day."), ("🤝", "I promise to look after it!")]),
])
L.level(3, [
    QWRITE("Project: make a spider diagram about an animal protection organisation in Jordan. Write: its name, when it started, what animals it helps.", ["name", "when it started", "what animals it helps"], min=15,
           model="Name: The Royal Society for the Conservation of Nature (RSCN). Started: in 1966 in Jordan. It helps: endangered animals like the Arabian oryx and the Nubian ibex."),
    QWRITE("Choose an animal (a fish, a parrot, a rabbit…). Write a conversation: remind your partner how to look after it.", ["Remember to …", "Don't forget to …", "I promise …"], min=20,
           checks=[("Remember to", r"[Rr]emember to"), ("Don't forget to", r"[Dd]on't forget to")], model="A: Remember to feed the parrot every morning. B: I'll remember! A: Don't forget to clean the cage. B: I won't forget! I promise to look after it."),
])
L.quiz([QC("dis + agree = …", ["disagree", "unagree", "agreeless"], 0), QC("— Don't forget to clean the cage! — …", ["I won't forget!", "I'll forget!", "Yes, I do."], 0), QC("The RSPCA is from …", ["Britain", "Jordan", "Egypt"], 0)])
L.save()

BELUGA = [
    "Beluga whales are white whales which live in the Arctic Ocean. In winter, they stay in the open ocean, away from the sea ice. But some years ago, a big group of belugas became trapped under the ice.",
    "There was only one hole in the ice where they could come up to breathe, and thousands of whales needed it at the same time. It was an emergency!",
    "A ship called the Moskva started breaking the ice to get to the whales. Slowly, it made a channel to them. But when the ship finally arrived, the whales didn't want to swim into the channel. They were frightened of the ship!",
    "Then the captain had an idea. He knew that dolphins liked music, so he played calm classical music loudly from the ship. While the music was playing, the whales moved closer!",
    "The ship moved down the channel, stopped and played music. The whales followed. It took many days, but finally the ship and the whales reached the open ocean. The belugas were safe at last!",
]

# ------------------------------------------------------------------------------------------------ 6
L = B.lesson(6, "u5-06-skills-belugas", "Skills: save the beluga whales!", "16–17",
             "Reading: before you read, what do you know about the Arctic? (It's very cold! There are polar bears …); Save the beluga whales! (white whales in the Arctic Ocean, trapped under the ice with only one hole to breathe; the ship Moskva broke a channel through the ice; the whales were frightened of the ship; the captain played calming classical music and the whales followed; they reached the open ocean); after you read: write the paragraph number for each summary (The whales reached the open sea / The captain had a good idea / A ship made a channel through the ice / The beluga whales were trapped); what did you like? what surprised you? (I liked how … I was surprised that …). "
             "Listening: polar bears (where they live: the Arctic; what they eat: seals; how quickly they can swim). Speaking: talk about an animal in danger (What do you know about dolphins? They're mammals … they're in danger because they get caught in fishing nets). Writing: Basking sharks (the second largest fish, 10 metres long; Where do they live? What do they do? Why are they in danger? people hunted them); write about an animal in danger in Jordan: plan, write (They live … They eat … They like … They are endangered because …), check: use headings.",
             ["Reads a true rescue story and orders the summaries", "Listens for facts about polar bears", "Writes about an endangered animal in Jordan using headings"])
L.big("آلافُ الحيتانِ البيضاءِ محبوسةٌ تحتَ الجليد، ولها ثقبٌ واحدٌ فقط للتنفّس! وسفينةٌ تأتي لإنقاذِها… لكنّ الحيتانَ تخافُ منها. ما الحلّ؟", pic("beluga", "iceberg"))
L.trial("Try first:", [QC("The Arctic is …", ["very cold", "very hot", "a desert"], 0)])
L.film("Save the beluga whales!", [
    H("مهارات: قراءةٌ واستماعٌ وتحدّثٌ وكتابةٌ عن حيواناتٍ في خطر.", "Save the beluga whales!", kick="Skills", sub="Reading · listening · speaking · writing"),
    P("حوتُ البيلوغا حوتٌ أبيض يعيشُ في المحيطِ المتجمّدِ الشماليّ.", pic("beluga", "iceberg"), cap="a beluga whale"),
    TALE("في أحدِ الشتاءات، حُبسَت آلافُ البيلوغا تحتَ الجليد، ولم يكنْ لها إلّا ثقبٌ واحدٌ للتنفّس.",
         "snow", [("🧊", 500, 320, "pop", 1.3), ("🐋", 800, 520, "swim", 1.1), ("🕳️", 1050, 330, "pop", 0.9), ("🧊", 1300, 300, "pop", 1.1)], cap="It was an emergency!"),
    TALE("جاءت سفينةُ «موسكفا» تكسرُ الجليدَ وتشقُّ قناةً إليها، لكنّ الحيتانَ خافت من السفينة.",
         "snow", [("🚢", 450, 400, "float", 1.6), ("🐋", 1150, 520, "swim", 1.0), ("😨", 1150, 360, "pop", 0.7)], cap="They were frightened of the ship!"),
    TALE("ففكّرَ القبطانُ وشغّلَ موسيقى كلاسيكيّةً هادئة، فاقتربت الحيتان، وتبعت السفينةَ أيّاماً حتّى البحرِ المفتوح.",
         "sea", [("🚢", 500, 420, "float", 1.5), ("🎵", 760, 260, "float", 0.8), ("🐋", 1000, 520, "swim", 0.9), ("🐋", 1200, 560, "swim", 0.8)], cap="The belugas were safe at last!",
         stop=QC("What was the captain's idea?", ["to play calm music", "to break more ice", "to give the whales fish"], 0)),
    SL("الاستماع: حقائقُ عن الدبِّ القطبيّ.", ["Polar bears live in the Arctic.", "They eat seals.", "They can swim about 10 kilometres an hour."], "Polar bears"),
    CHAT("التحدّث: نتكلّمُ عن حيوانٍ في خطر.",
         [("👦", "What do you know about dolphins?"), ("👧", "They're mammals. They can move very quickly!", True), ("👦", "Why are they in danger?"), ("👧", "Because they get caught in fishing nets.", True)], title="An animal in danger"),
    EPAGE("الكتابة: نصٌّ عن القرشِ المتشمّسِ بعناوين، فالعناوينُ تجعلُ المعلوماتِ أسهلَ قراءة.",
          ["Basking sharks", "Basking sharks are the second largest fish in the world! They can be 10 metres long!", "Where do they live?  They live in the sea. They often swim near the land.",
           "What do they do?  They swim slowly with their mouths open to catch small sea animals.", "Why are they in danger?  Because people hunted them. Now you mustn't hunt them."],
          title="Basking sharks", hl=["Where", "What", "Why"]),
    P("ونكتبُ عن حيوانٍ مهدّدٍ في الأردنّ: المها العربيّ عادَ إلى الحياةِ البرّيّةِ بعدَ أن كادَ يختفي.", "oryx", cap="The Arabian oryx"),
])
L.life("مشروع الحيوان المهدّد", [
    S("class", "girl", "Our animal is the Arabian oryx. It lives in the desert.", card=("🦌", "It lives in the desert.")),
    S("class", "boy", "It eats grass and plants.", card=("🌿", "It eats grass.")),
    S("class", "girl", "It was in danger because people hunted it.", card=("⚠️", "people hunted it")),
    S("class", "teacher", "Great! Did you use headings?", card=("📝", "Use headings!")),
    S("class", "boy", "Yes! Where does it live? What does it eat? Why is it in danger?", stop=QC("Why was the oryx in danger?", ["People hunted it.", "It was too hot.", "It ate too much."], 0)),
    CAREER("teacher", "مين بيحمي المها؟ حارس المحميّة: I count the oryx every morning.", "oryx", "حارسُ المحميّة"),
])
L.level(1, [
    QREAD("Save the beluga whales!", BELUGA, gloss=[("trapped", "محبوسة"), ("breathe", "تتنفّس"), ("emergency", "حالةٌ طارئة"), ("channel", "قناة"), ("frightened", "خائفة"), ("calm", "هادئة")], src="Pupil's Book, Unit 5 (adapted)",
          prompt="Read the text. Tap the coloured words for their meaning."),
    "Write the paragraph number for each summary.",
    QN("The whales reached the open sea. — Paragraph …", 5),
    QN("The captain had a good idea. — Paragraph …", 4),
    QN("A ship made a channel through the ice to the whales. — Paragraph …", 3),
    QN("The beluga whales were trapped. — Paragraph …", 1),
    QTF("The whales were happy to see the ship.", False),
])
L.level(2, [
    QREAD("Polar bears", ["Polar bears live in the Arctic, not in the Antarctic. They are very good swimmers. They can swim about 10 kilometres an hour, and they can swim for many days.", "Polar bears eat seals. They wait next to a hole in the ice. When a seal comes up to breathe, the bear catches it! But the ice is melting, so polar bears are in danger."],
          src="a QAIRA listening text", prompt="Read (or listen) and remember the details."),
    QC("Where do polar bears live?", ["the Arctic", "the Antarctic", "the Atlantic Ocean"], 0),
    QC("What do polar bears eat?", ["seals", "oysters", "fish"], 0),
    QC("How quickly can polar bears swim?", ["10 kilometres an hour", "12 kilometres an hour", "15 kilometres an hour"], 0),
    QSAY("Talk about an animal in danger. Say it:", [("🐬", "Dolphins are in danger because they get caught in fishing nets."), ("🐻‍❄️", "Polar bears are in danger because the ice is melting.")]),
])
L.level(3, [
    QWRITE("What did you like about the beluga article? What surprised you?", ["I liked how …", "I was surprised that …"], min=12, model="I liked how the captain used music. I was surprised that whales like classical music!"),
    QWRITE("Find out about an animal in danger in Jordan and write about it. Use headings.", ["Where do they live?", "What do they eat?", "What do they do?", "Why are they in danger?"], min=40,
           checks=[("They live", r"[Tt]hey live"), ("They eat", r"[Tt]hey eat"), ("because", r"because")],
           model="The Arabian oryx\nWhere do they live? They live in the desert, for example in Shaumari Reserve near Azraq.\nWhat do they eat? They eat grass and desert plants.\nWhat do they do? They walk a long way to find food, and they can live without water for weeks.\nWhy are they in danger? They are endangered because people hunted them. Now they are protected."),
])
L.quiz([QC("Beluga whales are …", ["white", "black", "pink"], 0), QC("Headings make a text …", ["easier to read", "longer", "harder"], 0), QC("The whales followed the ship because of the …", ["music", "fish", "lights"], 0)])
L.save()
