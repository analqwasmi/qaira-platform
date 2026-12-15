"""Grade 5 English (Jordan Team Together), semester 1 · Unit 3 «Let's explore!» (Pupil's Book pp 32–41).
1 Vocabulary: space (Sun, Moon, Earth, planet, star, solar system, telescope, comet, rocket, space station, spacesuit, satellite).
2 Story: the science fair challenges (retold): a solar-system model and brushing your teeth in space; values: a good citizen at school.
3 Grammar: will / won't for decisions and plans, time words (soon, later, tomorrow …); plan a surprise space party.
4 Vocabulary and grammar: big numbers (a hundred … a million) and How far / high / deep / long / tall …?
5 Culture: the mystery of stone circles (+ ancient places project: Al-Khazneh) · English in action: giving personal information · word stress.
6 Skills: life on the International Space Station; listening (an astronaut's mission); speaking; writing an astronaut's blog post."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from en import *

PH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../../public/lessons/photos")
has = lambda n: os.path.exists(os.path.join(PH, n + ".jpg"))
pic = lambda n, alt: n if has(n) else alt

B = Book(5, "english", 1, lang="en")
B.unit(3, "Let's explore!")

# ------------------------------------------------------------------------------------------------ 1
L = B.lesson(1, "u3-01-space", "Vocabulary: space words", "32–33",
             "Unit opener: what space words do you know? (a picture of a space centre: what's wrong in the picture? who is doing an experiment? find three electrical items; where are the astronauts?); listen, point and repeat: Sun, Moon, Earth, planet, star, solar system, telescope, comet, rocket, space station, spacesuit, satellite; look for the words in the picture and write the missing word; "
             "sort the words into a table: things that go round the Earth (Moon, satellite, space station), things that go round the Sun (Earth, planets, comets), things that people make (telescope, rocket, space station, spacesuit, satellite) — how many words can go into each group?; play a guessing game (It flies very quickly. It's got a tail. A comet? Yes!).",
             ["Names twelve space words", "Sorts space objects by what they go round and whether people make them", "Describes a space word for a partner to guess"])
L.big("فوقَ رؤوسِنا الآن، على ارتفاعِ أربعمئةِ كيلومتر، يعيشُ رُوّادُ فضاءٍ في محطّةٍ تدورُ حولَ الأرض… ماذا نسمّي كلَّ ما في الفضاء؟", pic("iss", "earth-apollo17"))
L.trial("Try first:", [QC("It goes round the Earth. People make it. It's a …", ["satellite", "comet", "star"], 0)])
L.film("Let's explore!", [
    H("الوحدةُ الثالثة: لنستكشفْ! كلماتُ الفضاء، ثمّ قصّة، ثمّ المستقبلُ مع will، والأعدادُ الكبيرة.", "Let's explore!", kick="Unit 3", sub="Space"),
    WORDS("في السماء: Sun الشمس، Moon القمر، Earth الأرض، planet كوكب، star نجم، comet مذنّب.",
          [("☀️", "Sun", "الشمس"), ("🌙", "Moon", "القمر"), ("🌍", "Earth", "الأرض"), ("🪐", "planet", "كوكب"), ("⭐", "star", "نجم"), ("☄️", "comet", "مذنّب")], title="Space 1"),
    P("هذا مذنّبٌ حقيقيّ: comet. كرةٌ من الجليدِ والغبار تدورُ حولَ الشمس، ولها ذيلٌ طويلٌ لامع.", "comet-hale", cap="a comet"),
    WORDS("ومن صنعِ الإنسان: rocket صاروخ، space station محطّةٌ فضائيّة، spacesuit بدلةُ فضاء، satellite قمرٌ صناعيّ، telescope مِقراب. والكلمةُ solar system تعني المجموعةَ الشمسيّة.",
          [("🚀", "rocket", "صاروخ"), ("🛰️", "satellite", "قمرٌ صناعيّ"), ("🏠", "space station", "محطّةٌ فضائيّة"), ("👨‍🚀", "spacesuit", "بدلةُ فضاء"), ("🔭", "telescope", "مِقراب"), ("🌞", "solar system", "المجموعةُ الشمسيّة")], title="Space 2",
          stop=QC("Astronauts wear it outside the space station. It's a …", ["spacesuit", "telescope", "comet"], 0)),
    P("هذه محطّةُ الفضاءِ الدوليّة: space station تدورُ حولَ الأرض، ويصنعُها الإنسان.", pic("iss", "pacific-iss"), cap="a space station"),
    THEN("نصنّف: ما الذي يدورُ حولَ الأرض، وما الذي يدورُ حولَ الشمس؟", "go round the Earth", "go round the Sun",
         [("🌙", "the Moon", 0), ("🛰️", "satellites", 0), ("🏠", "the space station", 0), ("🌍", "the Earth", 1), ("🪐", "planets", 1), ("☄️", "comets", 1)], title="What goes round what?"),
    SL("وأشياءُ يصنعُها الناس.", ["🔭 telescope · 🚀 rocket", "🛰️ satellite · 👨‍🚀 spacesuit", "🏠 space station"], title="Things that people make"),
    CHAT("لعبةُ التخمين: نصفُ الشيءَ وزميلُنا يخمّن.",
         [("👦", "It flies very quickly. It's got a tail."), ("👧", "A comet?", True), ("👦", "Yes!")], title="Guessing game",
         stop=QC("«It's very big and hot. The Earth goes round it.»", ["the Sun", "the Moon", "a rocket"], 0)),
])
L.life("ليلة النجوم", [
    S("park", "girl", "شوف! Is that a star?", p="girl:point", card=("⭐", "Is that a star?")),
    S("park", "boy", "لا، هاد بيتحرّك بسرعة. It's a satellite!", card=("🛰️", "a satellite")),
    S("park", "dad", "صح. وفي كمان space station بتمرّ فوق الأردن، بتشوفوها كنقطة ضو.", card=("🏠", "the space station")),
    S("park", "girl", "بدّي telescope عشان أشوف القمر منيح!", card=("🔭", "a telescope")),
    S("park", "boy", "And one day I'll wear a spacesuit!", stop=QC("Which one moves quickly across the night sky?", ["a satellite", "a star", "the Sun"], 0)),
    CAREER("teacher", "مين بيشتغل بمراقبة الفضاء؟ عالم الفلك: He looks at stars and comets with a telescope.", pic("moon-crater", "earth-apollo17"), "عالمُ الفلك"),
])
L.level(1, [
    QM("Match.", [("☀️", "Sun"), ("🌙", "Moon"), ("🌍", "Earth"), ("🪐", "planet"), ("⭐", "star"), ("☄️", "comet")]),
    QM("Match.", [("🚀", "rocket"), ("🛰️", "satellite"), ("🏠", "space station"), ("👨‍🚀", "spacesuit"), ("🔭", "telescope"), ("🌞", "solar system")]),
    QBINS("Things that people make?", [("People make it", "🛠️"), ("Nature", "🌌")], [("rocket", 0), ("telescope", 0), ("spacesuit", 0), ("satellite", 0), ("Sun", 1), ("comet", 1), ("star", 1), ("Moon", 1)]),
])
L.level(2, [
    QBINS("Goes round the Earth or the Sun?", [("round the Earth", "🌍"), ("round the Sun", "☀️")], [("the Moon", 0), ("a satellite", 0), ("the space station", 0), ("the Earth", 1), ("Mars", 1), ("a comet", 1)]),
    QC("«You can see the Moon and planets with it.»", ["a telescope", "a spacesuit", "a comet"], 0),
    QC("«It takes astronauts into space. It's very fast and loud.»", ["a rocket", "a star", "the Earth"], 0),
    QSAY("Play the guessing game. Say it:", [("☄️", "It flies very quickly. It's got a tail."), ("🔭", "You can see the stars with it.")]),
])
L.level(3, [
    QWRITE("Write two clues for a space word. Your partner guesses!", ["two clues", "don't say the word"], min=10, model="It goes round the Earth. You can see it at night. It isn't a planet. (the Moon)"),
])
L.quiz([QC("The Sun is a …", ["star", "planet", "comet"], 0), QC("«satellite» means:", ["قمرٌ صناعيّ", "مذنّب", "مِقراب"], 0), QC("The Earth, Mars and Jupiter are …", ["planets", "stars", "rockets"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 2
L = B.lesson(2, "u3-02-story-science-fair", "Story: the science fair challenge", "34–35, 58",
             "Before you read: which space objects can you find in the story?; listen and read (retold): two challenges for the Science Fair; the friends make a model of the solar system to show how far the planets are from the Sun (How far is the Moon from the Earth? A thousand kilometres? A lot further! About 380,000 kilometres!); OK, we'll finish the model later; the model breaks (I'm so sorry … I broke it. What will we do? We won't have time to make a new model later. I know! We'll do the other challenge!); "
             "the other challenge: how do astronauts brush their teeth? (it's different in space because everything is weightless; water in a glass floats away; I'll get a bottle of water and a straw; we need something to hold the toothbrush; it mustn't float away; first, I'll get some toothpaste. Then, I'll get a little water from the bottle …); how do astronauts stop their food from floating away? (food in bags, sticky food, food trays); after you read: correct the false sentences; values: I am a good citizen at school; act out the story; design a bed for an astronaut and share.",
             ["Follows a story and corrects false sentences about it", "Explains why things float in space (weightless)", "Values working hard and responsibly together at school"])
L.big("كيف تغسلُ أسنانَك إذا كانت قطرةُ الماءِ تطيرُ من كوبِك وتسبحُ في الهواء؟ هذا سؤالٌ حقيقيٌّ يواجهُه رُوّادُ الفضاءِ كلَّ صباح!", pic("spacewalk", "pacific-iss"))
L.trial("Before you read:", [QC("In space, water in a glass …", ["floats away", "stays in the glass", "gets hot"], 0)])
L.film("The science fair challenge", [
    H("قصّةُ الوحدة: تحدّيانِ في معرضِ العلوم، وخطّةٌ تنكسر، وفكرةٌ ذكيّة.", "The science fair challenge", kick="Story", sub="Unit 3"),
    TALE("في معرضِ العلومِ تحدّيان: نموذجٌ للمجموعةِ الشمسيّة يبيّنُ بُعدَ الكواكبِ عن الشمس، وسؤال: كيف ينظّفُ روّادُ الفضاءِ أسنانَهم؟",
         "school", [("☀️", 450, 360, "glow", 1.4), ("🌍", 750, 420, "spin", 0.9), ("🪐", 1050, 380, "spin", 1.1), ("🪥", 1250, 560, "pop", 1.0)], cap="Science Fair challenges"),
    CHAT("يسألُ ليث عن بُعدِ القمرِ عن الأرض. ألفُ كيلومتر؟ أبعدُ بكثير: حوالي ثلاثمئةٍ وثمانينَ ألفاً!",
         [("👦", "How far is the Moon from the Earth? A thousand kilometres?"), ("👧", "A lot further! About 380,000 kilometres!", True), ("👦", "Oh no! It's lunchtime!"), ("👧", "OK, we'll finish the model later.", True)], title="How far?",
         stop=QC("How far is the Moon from the Earth?", ["about 380,000 km", "about 1,000 km", "about 38 km"], 0)),
    TALE("لكن بعدَ الغداء، اصطدمَ ليثٌ بالطاولة، فسقطَ النموذجُ وتكسّر. قال: I'm so sorry… I broke it. فقالت سلمى: لا وقتَ لنموذجٍ جديد، لكن: We'll do the other challenge!",
         "school", [("🪐", 700, 560, "fall", 1.2), ("🌍", 900, 600, "fall", 0.9), ("😟", 800, 300, "shake", 1.1), ("💡", 1150, 300, "glow", 1.1)], cap="I'm so sorry … I broke it.",
         stop=QC("Why don't they make a new model?", ["They won't have time.", "They don't like models.", "The teacher says no."], 0)),
    SENT("في الفضاءِ كلُّ شيءٍ عديمُ الوزن، فيطفو بعيداً. فقرّرَ الأصدقاء: نستعملُ زجاجةَ ماءٍ وشفّاطة، ونربطُ فرشاةَ الأسنانِ كي لا تطفو.",
         [("Everything is weightless in space!", ["weightless"], "كلُّ شيءٍ عديمُ الوزن", "🎈"), ("Water in a glass floats away.", ["floats away"], "الماءُ يطفو بعيداً", "💧"), ("I'll get a bottle of water and a straw!", ["I'll get"], "سأحضرُ زجاجةً وشفّاطة", "🥤"), ("The toothbrush mustn't float away!", ["mustn't"], "يجبُ ألّا تطفو", "🪥")], title="Brushing your teeth in space"),
    P("وكيف يمنعُ الروّادُ طعامَهم من الطفو؟ يحفظونَه في أكياسٍ مغلقة، ويختارونَ طعاماً لزجاً، ويثبّتونَ الصواني بالأشرطةِ اللاصقة.", pic("iss", "pacific-iss"), cap="Food in space"),
    SL("قيمةُ القصّة: I am a good citizen at school. أعملُ بجدّ مع فريقي، وأعتذرُ إذا أخطأت، وأبحثُ عن حلّ.", ["🏫 I am a good citizen at school."], title="Values"),
])
L.life("سرير رائد الفضاء", [
    S("class", "teacher", "In space, how do you sleep? صمّموا سرير لرائد فضاء.", card=("🛏️", "a bed for an astronaut")),
    S("class", "boy", "إذا نام عادي رح يطوف! It mustn't float away.", card=("🎈", "it mustn't float away")),
    S("class", "girl", "I know! A sleeping bag on the wall، بحزام.", p="girl:happy", card=("🧷", "a sleeping bag with a belt")),
    S("class", "boy", "And a pillow that sticks to his head!", card=("😴", "a sticky pillow")),
    S("class", "teacher", "Great design! هيك فعلاً بيناموا بالمحطّة.", stop=QC("Why does an astronaut's bed need a belt?", ["because everything floats in space", "because it's cold", "because it's small"], 0)),
    CAREER("teacher", "مين بيصمّم أغراض الفضاء؟ مهندس الفضاء: He designs beds, suits and rockets.", pic("iss", "pacific-iss"), "مهندسُ الفضاء"),
])
L.level(1, [
    "After you read: correct the false sentences.",
    QC("There are three challenges for the Science Fair.", ["There are two challenges.", "There is one challenge.", "It's true."], 0),
    QC("The children are making a model of the Moon.", ["a model of the solar system", "a model of a rocket", "It's true."], 0),
    QC("The Moon is about a thousand kilometres from the Earth.", ["about 380,000 kilometres", "about 100 kilometres", "It's true."], 0),
    QC("Brushing your teeth in space is the same as on Earth.", ["It's different, because everything is weightless.", "It's true."], 0),
    QC("The children don't work hard for the Science Fair.", ["They work hard.", "It's true."], 0),
])
L.level(2, [
    QO("Put the story in order.", ["They make a model of the solar system.", "It's lunchtime: they'll finish the model later.", "Laith breaks the model.", "They decide to do the other challenge.", "They get a bottle of water and a straw."]),
    QC("What does «weightless» mean?", ["عديمُ الوزن", "ثقيلٌ جدّاً", "بارد"], 0),
    QSAY("Act out the story. Say:", [("😟", "I'm so sorry … I broke it."), ("💡", "I know! We'll do the other challenge!")]),
])
L.level(3, [
    QWRITE("Design a bed for an astronaut. Describe it and say why.", ["what it is", "how it stops floating", "because …"], min=20,
           model="My astronaut bed is a sleeping bag on the wall. It's got two belts, so the astronaut won't float away. It's got a soft light because it's dark in space."),
])
L.quiz([QC("«I broke it» — the past of break is …", ["broke", "breaked", "broken"], 0), QC("In space, everything is …", ["weightless", "heavy", "hot"], 0), QC("OK, we'll finish the model …", ["later", "yesterday", "last week"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 3
L = B.lesson(3, "u3-03-will", "Grammar: will and won't", "36",
             "Look back: tick the sentence in the picture (I'll show you! / We won't have time to make a new model tomorrow. / OK, we'll finish the model later.); listen and repeat: It's Husam's graduation tomorrow. I'll get him a present later. What will you get him? What about a book on space? No, I won't get him a book. I think I'll get him a game; I'll = I will, I won't = I will not; time words: soon, later, tomorrow, this afternoon, this evening; "
             "listen and say the correct picture; in groups, plan a surprise space party for your friend: What will you do? What won't you do? (I'll bake a rocket cake! I won't buy the drinks, but I will buy a card.); tell another group about your plan.",
             ["Uses will / won't for decisions and future plans", "Uses the short forms I'll and won't and the question What will you …?", "Uses future time words: soon, later, tomorrow, this afternoon, this evening"])
L.big("حفلةٌ مفاجئةٌ لصديقِك غداً! من سيُحضِرُ الكعكة؟ ومن لن ينسى البطاقة؟ لغةُ الخططِ والقراراتِ تبدأُ بكلمةٍ واحدة: will.", None, emoji="🎉")
L.trial("Try first:", [QC("It's my friend's birthday tomorrow. I ___ buy him a card.", ["'ll", "did", "was"], 0)])
L.film("I'll … I won't …", [
    H("نستعملُ will لقرارٍ نتّخذُه الآن أو لخطّةٍ في المستقبل، أمّا won't فللنفي.", "will · won't", kick="Grammar", sub="the future"),
    CHAT("حوار: غداً حفلُ تخرّجِ حسام. ماذا سيشتري له صديقُه؟",
         [("👦", "It's Husam's graduation tomorrow. I'll get him a present later."), ("👧", "What will you get him? What about a book on space?", True), ("👦", "No, I won't get him a book. I think I'll get him a game.")], title="A present for Husam",
         stop=QC("What will he get Husam?", ["a game", "a book on space", "a cake"], 0)),
    VFORM("الاختصار: I will تصبحُ I'll، والنفي will not يصبحُ won't.",
          [("I will", "I'll", "✅"), ("we will", "we'll", "👥"), ("will not", "won't", "❌")], title="Short forms"),
    SENT("الفعلُ بعدَ will، won't يبقى في أصلِه بلا s ولا ing.",
         [("I'll get him a present later.", ["I'll", "get"], "سأُحضرُ له هديّة", "🎁"), ("What will you get him?", ["will", "get"], "ماذا ستُحضرُ له؟", "❓"), ("I won't buy the drinks, but I will buy a card.", ["won't", "will"], "لن أشتريَ المشروبات، لكنّي سأشتري بطاقة", "💌")], title="will + verb",
         stop=QC("She ___ come to the party. She's ill.", ["won't", "will", "isn't"], 0)),
    SL("كلماتُ الزمنِ المستقبل.", ["soon · later · tomorrow", "this afternoon · this evening"], title="Time words"),
    CHAT("وخطّةُ حفلةِ الفضاءِ المفاجئة.",
         [("👧", "I'll bake a rocket cake!"), ("👦", "I'll make star decorations.", True), ("👧", "I won't buy the drinks, but I will buy a card."), ("👦", "We'll tell another group about our plan!", True)], title="A surprise space party"),
])
L.life("حفلة لينا", [
    S("class", "girl", "Tomorrow is Lina's birthday! خلّينا نعمل surprise party.", card=("🎂", "a surprise party")),
    S("class", "boy", "I'll make a rocket cake مع ماما!", card=("🚀", "I'll make a rocket cake")),
    S("class", "girl", "And I'll bring balloons. بس I won't tell her!", card=("🤫", "I won't tell her!")),
    S("class", "teacher", "Who will buy a card?", card=("💌", "Who will buy a card?")),
    S("class", "boy", "I will! This afternoon.", stop=QC("When will the boy buy the card?", ["this afternoon", "yesterday", "last week"], 0)),
    CAREER("teacher", "مين شغله يخطّط للحفلات؟ منظّم الحفلات: I'll book the hall, and I'll order the cake.", "amman-library", "منظّمُ الحفلات"),
])
L.level(1, [
    "Look back! Tick the sentences from the story.",
    QBINS("In the story or not?", [("In the story", "✅"), ("Not in the story", "")], [("I'll show you!", 0), ("OK, we'll finish the model later.", 0), ("We won't have time to make a new model.", 0), ("I'll fly to the Moon tomorrow.", 1)]),
    QM("Match.", [("I will", "I'll"), ("will not", "won't"), ("we will", "we'll"), ("she will", "she'll")]),
    QF("Choose:", "It's Husam's graduation tomorrow. I'll ___ him a present later.", ["get", "gets", "getting"], 0),
    QF("Choose:", "What ___ you get him?", ["will", "do", "did"], 0),
    QF("Choose:", "No, I ___ get him a book.", ["won't", "willn't", "don't will"], 0),
])
L.level(2, [
    QBINS("Future time words?", [("Future", "⏩"), ("Past", "⏪")], [("soon", 0), ("later", 0), ("tomorrow", 0), ("this evening", 0), ("yesterday", 1), ("last week", 1), ("two days ago", 1)]),
    QO("Put the words in order.", ["I", "won't", "buy", "the", "drinks,", "but", "I", "will", "buy", "a", "card."]),
    QSAY("Plan a surprise space party. Say it:", [("🚀", "I'll bake a rocket cake!"), ("💌", "I won't buy the drinks, but I will buy a card.")]),
])
L.level(3, [
    QWRITE("In groups, plan a surprise space party for your friend. What will you do? What won't you do? Write four sentences.", ["I'll …", "We won't …", "a time word"], min=25,
           checks=[("will / 'll", r"\bwill\b|'ll|’ll"), ("won't", r"won[’']t"), ("a time word", r"tomorrow|later|soon|this (afternoon|evening)")],
           model="We'll have the party tomorrow afternoon. I'll make a planet cake. Sara will bring star balloons. We won't tell our friend about the party!"),
])
L.quiz([QC("I'll =", ["I will", "I would", "I all"], 0), QC("We ___ be late. Let's go now!", ["'ll", "did", "were"], 0), QC("Which is a future time word?", ["tomorrow", "yesterday", "ago"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 4
L = B.lesson(4, "u3-04-big-numbers", "Vocabulary and grammar: big numbers", "37",
             "Big numbers: a hundred (100), five hundred (500), a thousand (1,000), five thousand (5,000), ten thousand (10,000), fifty thousand (50,000), a hundred thousand (100,000), a million (1,000,000); listen and sing «Do you love big numbers?» (How tall is your dad? one hundred and eighty centimetres; How high is the Eiffel Tower? three hundred metres; How deep is the Grand Canyon? one thousand eight hundred metres; How long is the River Nile? six thousand, six hundred and seventy kilometres; How far is the Moon from the Earth? three hundred and eighty-four thousand, four hundred kilometres); "
             "listen and repeat: How deep is the Grand Canyon? It's 1,800 metres deep; read big numbers: 250, 795, 1,000, 2,400, 7,650, 20,000, 100,000, 500,000, 700,500, 1,000,000; say a number, your partner points to it; information-gap pair work (Activity Book).",
             ["Says and reads numbers up to a million (and in hundreds and thousands)", "Asks and answers How tall / high / deep / long / far …?", "Uses metres, centimetres and kilometres with big numbers"])
L.big("نهرُ النيلِ أطولُ أنهارِ العالم، والقمرُ يبعدُ عنّا مئاتِ الآلافِ من الكيلومترات… كيف نقرأُ هذه الأرقامَ الضخمةَ بالإنجليزيّة؟", pic("moon-crater", "earth-apollo17"))
L.trial("Try first:", [QC("1,000 is …", ["a thousand", "a hundred", "a million"], 0)])
L.film("Big numbers", [
    H("الأعدادُ الكبيرة: نقرؤها بالمئاتِ والآلاف، ونسألُ عن الطولِ والعمقِ والارتفاعِ والمسافة.", "Big numbers", kick="Vocabulary & grammar", sub="hundred · thousand · million"),
    WORDS("ثمانيةُ أعدادٍ نبني بها غيرَها.",
          [("💯", "a hundred · 100", "مئة"), ("5️⃣", "five hundred · 500", "خمسمئة"), ("🔢", "a thousand · 1,000", "ألف"), ("🖐️", "five thousand · 5,000", "خمسةُ آلاف"), ("🔟", "ten thousand · 10,000", "عشرةُ آلاف"), ("🎯", "fifty thousand · 50,000", "خمسونَ ألفاً"), ("🏟️", "a hundred thousand · 100,000", "مئةُ ألف"), ("🌍", "a million · 1,000,000", "مليون")], title="Big numbers"),
    SENT("نقرأُ العددَ الكبيرَ أجزاءً: الآلاف، ثمّ المئات، ثمّ and قبلَ العشراتِ والآحاد. ولاحظْ: لا نضيفُ s إلى hundred، thousand بعدَ عدد.",
         [("1,800 = one thousand eight hundred", ["thousand", "hundred"], None, "🏜️"), ("6,670 = six thousand, six hundred and seventy", ["and"], None, "🌊"), ("250 = two hundred and fifty", ["and"], None, "🔢")], title="Reading big numbers",
         stop=QC("2,400 =", ["two thousand four hundred", "twenty-four hundred thousand", "two thousands four hundreds"], 0)),
    EPAGE("أغنيةُ الدرس: هل تحبُّ الأعدادَ الكبيرة؟",
          ["How tall is your dad? He's one hundred and eighty centimetres tall!", "How high is the Eiffel Tower? It's three hundred metres high!", "How deep is the Grand Canyon? It's one thousand eight hundred metres deep!",
           "How long is the River Nile? It's six thousand, six hundred and seventy kilometres long!", "How far is the Moon from the Earth? Three hundred and eighty-four thousand, four hundred kilometres!"], title="Do you love big numbers?", hl=["tall", "high", "deep", "long", "far"]),
    CMPE("نقارنُ الارتفاعات: برجُ إيفل ثلاثمئةِ متر، وبرجُ خليفة ثمانمئةٍ وثمانيةٍ وعشرينَ متراً، وقمّةُ جبلِ أمّ الدامي، أعلى نقطةٍ في الأردنّ، نحوَ ألفٍ وثمانمئةٍ وأربعةٍ وخمسينَ متراً فوقَ سطحِ البحر.",
         [("🗼", "Eiffel Tower", 300), ("🏙️", "Burj Khalifa", 828), ("⛰️", "Umm Al-Dami", 1854)], ("high", "higher", "the highest"), unit="m", title="How high?"),
    SENT("أسئلةُ القياس: How + صفة + is …? والجوابُ: It's + عدد + وحدة + صفة.",
         [("How deep is the Grand Canyon?", ["How deep"], "كم عمقُ…؟", "🏜️"), ("It's 1,800 metres deep.", ["metres deep"], None, "📏"), ("How long is the River Nile? It's 6,670 kilometres long.", ["How long", "kilometres long"], "كم طولُ…؟", "🌊")], title="How deep / long / far …?",
         stop=QC("How ___ is the Moon from the Earth?", ["far", "deep", "tall"], 0)),
])
L.life("مسابقة الأرقام", [
    S("home", "girl", "سؤال: How high is Umm Al-Dami mountain؟", card=("⛰️", "How high is Umm Al-Dami?")),
    S("home", "boy", "About one thousand eight hundred metres!", card=("🔢", "1,854 m")),
    S("home", "dad", "شاطر. طيب، How far is Aqaba from Amman?", card=("🚗", "How far is Aqaba?")),
    S("home", "girl", "About three hundred and thirty kilometres.", card=("🛣️", "about 330 km")),
    S("home", "boy", "And how many people live in Jordan? More than eleven million!", stop=QC("How do you say 330?", ["three hundred and thirty", "thirty-three hundred", "three thousand thirty"], 0)),
    CAREER("teacher", "مين بيشتغل بالأرقام الكبيرة؟ الإحصائيّ: He counts millions of people.", "amman-skyline", "الإحصائيّ"),
])
L.level(1, [
    QM("Match.", [("100", "a hundred"), ("500", "five hundred"), ("1,000", "a thousand"), ("5,000", "five thousand"), ("10,000", "ten thousand"), ("50,000", "fifty thousand"), ("100,000", "a hundred thousand"), ("1,000,000", "a million")]),
    QM("Read and match.", [("250", "two hundred and fifty"), ("795", "seven hundred and ninety-five"), ("2,400", "two thousand four hundred"), ("7,650", "seven thousand six hundred and fifty"), ("20,000", "twenty thousand"), ("700,500", "seven hundred thousand, five hundred")]),
    QN("Write the number: five hundred thousand", 500000),
])
L.level(2, [
    QC("How high is the Eiffel Tower?", ["It's 300 metres high.", "It's 300 metres deep.", "It's 3,000 kilometres long."], 0),
    QC("How deep is the Grand Canyon?", ["It's 1,800 metres deep.", "It's 180 centimetres tall.", "It's 6,670 kilometres long."], 0),
    QF("Choose:", "How ___ is the River Nile? It's 6,670 kilometres long.", ["long", "deep", "tall"], 0),
    QF("Choose:", "How ___ is your dad? He's 180 centimetres tall.", ["tall", "far", "deep"], 0),
    QSAY("Say the numbers:", [("🔢", "two thousand four hundred"), ("🔢", "seven hundred thousand, five hundred")]),
])
L.level(3, [
    QWRITE("Write three questions and answers about places in Jordan with How high / long / far …? (Find the numbers!)", ["How + adjective", "a big number", "a unit (metres / kilometres)"], min=25,
           checks=[("How …", r"How (high|long|far|deep|tall|big)"), ("a unit", r"metres|kilometres|centimetres")],
           model="How far is Petra from Amman? It's about two hundred and thirty kilometres.\nHow high is Umm Al-Dami? It's about one thousand eight hundred and fifty metres high.\nHow long is the Jordan River? It's about two hundred and fifty kilometres long."),
])
L.quiz([QC("1,000,000 =", ["a million", "a thousand", "a hundred thousand"], 0), QC("How ___ is the Grand Canyon? 1,800 metres.", ["deep", "tall", "long"], 0), QC("6,670 = six thousand, six hundred ___ seventy", ["and", "or", "but"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 5
L = B.lesson(5, "u3-05-stone-circles-clubs", "Culture and English in action: stone circles and joining a club", "38–39",
             "Culture: the mystery of stone circles (before you read: where can you see stone circles?): circles of standing stones built thousands of years ago, some over 6,000 years old, all over the world; Castlerigg in the north of England (over 5,000 years old); Stonehenge, the most famous and one of the biggest (some stones came from Wales, 240 kilometres away: how did people carry them?); why did people build them? meeting places to celebrate important days, ancient markets, ancient calendars (on the longest day the Sun's light falls in a certain place), places to watch the Sun, Moon and stars before telescopes, some even believe they came from space!; fun fact: over 1,300 stone circles in the UK; project: a class book about ancient places in your country over 2,000 years old (Al-Khazneh in Petra is over 2,000 years old. It is very famous.); "
             "English in action: giving personal information (club posters: Space Explorers Club, Science Club; I'm interested in joining the Space Explorers Club. What's your name? How do you spell your last name? R-A-H-H-A-L. What's your date of birth? 23/2/13, the 23rd February 2013. What's your home phone number? 1287 445006 = one two eight seven double-four five double-oh six. Welcome to the club!); choose a club to join; pronunciation: word stress in planet, spacesuit, rocket, satellite, astronaut, telescope, scientist, explorer.",
             ["Reads about stone circles and gives an opinion about why people built them", "Gives personal information: spells a name, says a date of birth and a phone number", "Hears and says the stressed part of space words"])
L.big("حجارةٌ ضخمةٌ عمرُها خمسةُ آلافِ سنة، نُقلَ بعضُها مئتينِ وأربعينَ كيلومتراً… بلا شاحناتٍ ولا رافعات! لماذا بناها الناس؟", pic("stonehenge", "petra-treasury"))
L.trial("Before you read:", [QC("A stone circle is …", ["a circle of standing stones", "a round rock in space", "a kind of ring"], 0)])
L.film("The mystery of stone circles", [
    H("لغزُ الدوائرِ الحجريّة، ثمّ كيف نعطي معلوماتِنا الشخصيّةَ للانضمامِ إلى نادٍ.", "The mystery of stone circles", kick="Culture", sub="Ancient places"),
    TALE("الدائرةُ الحجريّةُ دائرةٌ من حجارةٍ واقفة، بناها الناسُ قبلَ آلافِ السنين، وبعضُها عمرُه أكثرُ من ستّةِ آلافِ سنة. هذه دائرةُ كاسلريغ في شمالِ إنجلترا: عمرُها أكثرُ من خمسةِ آلافِ سنة.", "valley", [("🪨", 560, 520, "pop", 1.0), ("🪨", 680, 470, "pop", 1.0), ("🪨", 820, 455, "pop", 1.0), ("🪨", 960, 470, "pop", 1.0), ("🪨", 1080, 520, "pop", 1.0), ("🪨", 1000, 590, "pop", 1.0), ("🪨", 820, 610, "pop", 1.0), ("🪨", 640, 590, "pop", 1.0)], cap="Castlerigg stone circle"),
    P("وستونهنج أشهرُ دائرةٍ حجريّةٍ في بريطانيا، ومن أكبرِها. جاءت بعضُ حجارتِها من ويلز، على بُعدِ مئتينِ وأربعينَ كيلومتراً. كيف حملوها؟ لا أحدَ يعرفُ بيقين!", pic("stonehenge", "castlerigg"), cap="Stonehenge",
      stop=QC("Where did some of the stones of Stonehenge come from?", ["Wales, 240 km away", "the hills near Stonehenge", "space"], 0)),
    THEN("لماذا بُنيت؟ أفكارٌ كثيرة: أماكنُ لقاءٍ واحتفال، أو أسواقٌ قديمة، أو تقويمٌ قديم: ففي أطولِ يومٍ في السنةِ يسقطُ ضوءُ الشمسِ في موضعٍ معيّن، أو أماكنُ لرصدِ السماءِ قبلَ المقاريب.", "Many people believe …", "Other ideas",
         [("🎉", "meeting places to celebrate important days", 0), ("📅", "ancient calendars: the longest and shortest days", 0), ("🛒", "ancient markets", 1), ("🔭", "places to watch the Sun, Moon and stars", 1), ("👽", "they came from space!", 1)], title="Why did people build them?"),
    P("وفي بلدِنا أماكنُ أقدمُ من ألفي عام. هذه الخزنةُ في البترا: Al-Khazneh in Petra is over 2,000 years old.", "petra-treasury", cap="Al-Khazneh, Petra"),
    CHAT("English in action: مريم تريدُ الانضمامَ إلى نادي مستكشفي الفضاء، وليلى تسجّلُ معلوماتِها.",
         [("👧", "Hello! I'm interested in joining the Space Explorers Club."), ("👩", "OK, what's your name?", True), ("👧", "Mariam Rahhal."), ("👩", "How do you spell your last name?", True), ("👧", "R-A-H-H-A-L.")], title="Joining a club",
         stop=QC("Which club does Mariam want to join?", ["the Space Explorers Club", "the Science Club", "the Gardening Club"], 0)),
    CHAT("ثمّ تاريخُ الميلادِ ورقمُ الهاتف. نقرأُ الرقمَ رقماً رقماً، والرقمانِ المتشابهانِ نقولُ معهما double، والصفرُ oh.",
         [("👩", "What's your date of birth?", True), ("👧", "The 23rd of February, 2013."), ("👩", "What's your home phone number?", True), ("👧", "One two eight seven, double-four five, double-oh six."), ("👩", "Thanks. Welcome to the club!", True)], title="Date of birth and phone number"),
    VFORM("النبرةُ في كلماتِ الفضاء: نضغطُ الجزءَ الملوّن.",
          [("planet", "PLAnet", "🪐"), ("rocket", "ROCKet", "🚀"), ("satellite", "SAtellite", "🛰️"), ("astronaut", "AStronaut", "👨‍🚀"), ("telescope", "TElescope", "🔭"), ("explorer", "exPLOrer", "🧭")], title="Word stress"),
])
L.life("نادي الروبوت", [
    S("class", "girl", "Hello! I'm interested in joining the Robotics Club.", card=("🤖", "I'm interested in joining …")),
    S("class", "teacher", "Welcome! How do you spell your last name?", card=("🔤", "How do you spell …?")),
    S("class", "girl", "H-A-D-D-A-D. Haddad.", card=("✍️", "H-A-D-D-A-D")),
    S("class", "teacher", "And your home phone number?", card=("📞", "phone number")),
    S("class", "girl", "Oh-six, five double-three, two double-oh one.", stop=QC("How do we say 00 in a phone number?", ["double-oh", "zero zero hundred", "two zeros"], 0)),
    CAREER("teacher", "مين بيسجّل معلومات الناس بشغله؟ موظّف الاستقبال: What's your date of birth, please?", "amman-library", "موظّفُ الاستقبال"),
])
L.level(1, [
    QTF("Some stone circles are over 6,000 years old.", True),
    QTF("Stonehenge is a small stone circle in Wales.", False),
    QTF("There are over 1,300 stone circles in the UK.", True),
    QC("On the longest day of the year, the light of the Sun …", ["falls in a certain place on many stone circles", "doesn't come", "is green"], 0),
    QC("Al-Khazneh in Petra is over … years old.", ["2,000", "200", "20"], 0),
])
L.level(2, [
    QO("Put the conversation in order.", ["Hello! I'm interested in joining the Space Explorers Club.", "OK, what's your name?", "Mariam Rahhal.", "How do you spell your last name?", "R-A-H-H-A-L.", "Thanks. Welcome to the club!"]),
    QC("«1287 445006» = one two eight seven …", ["double-four five double-oh six", "four four five oh oh six hundred", "forty-four five thousand six"], 0),
    QC("23/2/13 =", ["the 23rd of February, 2013", "the 2nd of March, 2013", "the 13th of February, 2023"], 0),
    QC("Which part is stressed in «astronaut»?", ["AS-", "-tro-", "-naut"], 0),
    QSAY("Choose a club to join. Say it:", [("🌱", "I'm interested in joining the Gardening Club."), ("🔤", "How do you spell your last name?"), ("🎂", "What's your date of birth?")]),
])
L.level(3, [
    QWRITE("What do you think? Why did people build stone circles? Give your opinion and a reason.", ["I think …", "because …"], min=15, model="I think stone circles were ancient calendars, because the Sun's light falls in a certain place on the longest day."),
    QWRITE("Project: write about an ancient place in your country that is over 2,000 years old. What's the name of the place? How old is it? What can you see there?", ["the name", "how old", "one more fact"], min=25,
           model="Jerash is an ancient Roman city in the north of Jordan. It's over 2,000 years old. You can see a big theatre, long streets with columns and beautiful gates. It's very famous."),
])
L.quiz([QC("How do you spell your last name? — ", ["R-A-H-H-A-L.", "I'm fine.", "It's 2013."], 0), QC("Stonehenge is in …", ["the UK", "Jordan", "China"], 0), QC("«I'm interested in joining …» means I …", ["want to join", "don't like", "am the leader"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 6
ISS = ["The International Space Station (ISS) is a satellite. It orbits the Earth once every 90 minutes, travelling at 28,000 kilometres per hour! But it's different from a normal satellite because about ten astronauts live on it.",
       "The astronauts on the ISS have a lot of jobs to do every day. They do experiments to find out more about space. They use special tools to fix the station, and if they need to fix something outside, they put on their spacesuits and do a spacewalk! When they aren't working, astronauts read and take photos.",
       "There's one more important thing for astronauts to do: exercise! People are weightless in space, so their muscles don't work hard and can become very weak. Astronauts need to exercise for two hours a day!"]
BLOG = ["Hi, this is Astronaut Ali! My blog post today is about food. What do astronauts eat?",
        "In space, we have three meals a day, just like on Earth. But all our food is in bags. You need to add water to some types of food.",
        "We have a lot of different types of food, but we don't have food with a lot of crumbs, like biscuits or cakes. If we drop crumbs, they float around, and that's a problem!"]
L = B.lesson(6, "u3-06-skills-iss", "Skills: life on the space station and an astronaut's blog", "40–41",
             "Reading: before you read, what do astronauts do on the International Space Station?; listen and read «Life on the International Space Station» (a satellite that orbits the Earth once every 90 minutes at 28,000 kilometres per hour; about ten astronauts live on it; experiments, special tools to fix the station, spacewalks in spacesuits, reading and taking photos; exercise two hours a day because muscles become weak when weightless); after you read: complete the sentences with one or two words; "
             "listening: complete the sentences about an astronaut's mission (her nationality, days on the ISS, favourite hobby, how they got more food, how tall the rocket was); speaking: imagine you're an astronaut on the ISS: what will you do every day? what won't you do? (I'll get a packet of food … I won't forget to exercise …); writing: read Astronaut Ali's blog post about food (three meals a day in bags, add water, no crumbs because they float) — what is it about?; tip: use questions to make your writing more interesting; write a blog post about food, clothes, repairs or hobbies on the ISS (plan, write: Hi, I'm … My blog post today is about … In space, we … Did you know …?, check: used a question?).",
             ["Reads an information text and completes sentences with details from it", "Talks about an astronaut's day with will / won't", "Writes a blog post that uses a question to interest the reader"])
L.big("تدورُ حولَ الأرضِ مرّةً كلَّ تسعينَ دقيقة: أي إنّ رُوّادَها يرونَ ستّةَ عشرَ شروقاً كلَّ يوم! كيف تبدو الحياةُ هناك؟", pic("iss", "pacific-iss"))
L.trial("Before you read:", [QC("What do astronauts do on the space station?", ["experiments and repairs", "they go shopping", "they swim in the sea"], 0)])
L.film("Life on the ISS", [
    H("مهاراتُ الوحدة: نقرأُ عن الحياةِ في محطّةِ الفضاءِ الدوليّة، ونستمعُ لرائدةِ فضاء، ونتخيّلُ يومَنا هناك، ونكتبُ مدوّنة.", "Skills", kick="Unit 3", sub="read · listen · speak · write"),
    EPAGE("النصّ: Life on the International Space Station.", ISS[:2], title="Life on the International Space Station", hl=["satellite", "90", "28,000", "ten", "experiments", "tools", "spacewalk"]),
    P("رائدُ فضاءٍ في نزهةٍ فضائيّة، أي spacewalk: يلبسُ بدلةَ الفضاءِ ويخرجُ ليُصلحَ شيئاً خارجَ المحطّة.", pic("spacewalk", "pacific-iss"), cap="a spacewalk",
      stop=QC("What do astronauts wear for a spacewalk?", ["spacesuits", "sunglasses", "coats"], 0)),
    EPAGE("وأمرٌ مهمٌّ جدّاً.", ISS[2:], hl=["exercise", "weightless", "muscles", "weak", "two"]),
    SL("لماذا الرياضة؟ لأنّ الجسمَ في الفضاءِ عديمُ الوزن، فلا تتعبُ العضلاتُ فتضعف. لذلك يتمرّنُ الروّادُ ساعتينِ كلَّ يوم.", ["🎈 weightless", "💪 muscles become weak", "🏋️ exercise two hours a day"], title="Why exercise?"),
    SENT("التحدّث: نتخيّلُ أنّنا روّادُ فضاء، ونستعملُ will، won't.",
         [("I'll get a packet of food.", ["I'll"], "سآخذُ كيسَ طعام", "🥫"), ("I'll do experiments every day.", ["I'll"], "سأُجري تجارب", "🧪"), ("I won't forget to exercise!", ["won't"], "لن أنسى التمرين", "🏋️")], title="An astronaut's day"),
    EPAGE("مدوّنةُ رائدِ الفضاءِ علي عن الطعام.", BLOG, title="Astronaut Ali's blog", hl=["food", "bags", "water", "crumbs", "float"],
          stop=QC("Why don't astronauts eat biscuits?", ["The crumbs float around.", "Biscuits are too heavy.", "They don't like biscuits."], 0)),
    SL("نصيحةُ الكتابة: نستعملُ سؤالاً ليشوّقَ القارئ، مثلَ سؤالِ علي في البداية.", ["❓ What do astronauts eat?", "Hi, I'm … My blog post today is about …", "In space, we … Did you know …?"], title="Writing tip"),
])
L.life("مدوّنة الفضاء", [
    S("home", "boy", "My blog post today is about clothes in space.", card=("👕", "clothes in space")),
    S("home", "girl", "ابدأ بسؤال! What do astronauts wear?", card=("❓", "start with a question")),
    S("home", "boy", "صح. Inside the station, they wear normal clothes. Did you know they can't wash them?", card=("🧺", "Did you know …?")),
    S("home", "mom", "يعني شو بيعملوا؟", card=("🤔", "What do they do?")),
    S("home", "boy", "They wear them for a few days, then they throw them away!", stop=QC("Which question makes the blog more interesting?", ["Did you know they can't wash them?", "I am Sami.", "Goodbye."], 0)),
    CAREER("teacher", "مين بيعيش ويشتغل بالفضاء؟ رائد الفضاء: Every day, I'll do experiments and exercise.", pic("spacewalk", "pacific-iss"), "رائدُ الفضاء"),
])
L.level(1, [
    QREAD("Life on the International Space Station", ISS, gloss=[("orbits", "يدورُ حول"), ("travelling", "مسافراً بسرعة"), ("tools", "أدوات"), ("spacewalk", "سيرٌ في الفضاء"), ("muscles", "عضلات")], src="Pupil's Book, Unit 3", prompt="Read the text. Tap the coloured words for their meaning."),
    "After you read: complete the sentences. Write one or two words.",
    QF("Choose:", "The International Space Station is a ___ with astronauts on it.", ["satellite", "planet", "rocket"], 0),
    QF("Choose:", "The astronauts ___ every day to find out more about space.", ["do experiments", "go shopping", "sleep"], 0),
    QF("Choose:", "For a spacewalk they need to wear ___.", ["spacesuits", "glasses", "shoes"], 0),
    QF("Choose:", "___ is very important for astronauts because their muscles get weak in space.", ["Exercise", "Sleeping", "Reading"], 0),
    QN("How many minutes does the ISS take to go round the Earth once?", 90),
])
L.level(2, [
    "Listening: read about an astronaut and complete the sentences.",
    QREAD("An astronaut's mission", ["Helen Robertson is a British astronaut. She spent 180 days on the International Space Station.", "Her favourite hobby on the ISS was taking photos of the Earth. The astronauts got more food by rocket: a cargo rocket came every few months. Helen's rocket was about 50 metres tall."], src="a QAIRA listening text", prompt="Read (or listen) and remember the details."),
    QC("Helen Robertson is a/an ___ astronaut.", ["British", "American", "Jordanian"], 0),
    QN("How many days did Helen spend on the ISS?", 180),
    QC("On the ISS, Helen's favourite hobby was …", ["taking photos", "playing football", "cooking"], 0),
    QC("The astronauts got more food by …", ["rocket", "bus", "post"], 0),
    QSAY("Imagine you're an astronaut. Say it:", [("🥫", "I'll get a packet of food."), ("🏋️", "I won't forget to exercise!")]),
])
L.level(3, [
    QWRITE("Imagine you're an astronaut on the ISS. Write a blog post about food, clothes, repairs or hobbies. Use a question!", ["Hi, I'm …", "My blog post today is about …", "In space, we …", "a question (Did you know …?)"], min=45,
           checks=[("a question", r"\?"), ("In space", r"[Ii]n space")], start="Hi, I'm ",
           model="Hi, I'm Astronaut Sara! My blog post today is about hobbies. What do astronauts do in their free time?\n\nIn space, we read books and take photos of the Earth. I love taking photos of Jordan at night!\n\nDid you know we can play with water? A drop of water floats like a ball!"),
])
L.quiz([QC("The ISS orbits the Earth once every …", ["90 minutes", "90 days", "9 hours"], 0), QC("Astronauts exercise because their muscles …", ["become weak", "get too big", "hurt"], 0), QC("A good blog post can start with a …", ["question", "full stop", "number"], 0)])
L.save()
