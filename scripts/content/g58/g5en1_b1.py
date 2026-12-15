"""Grade 5 English (Jordan Team Together), semester 1 · Learning Club 1 (Pupil's Book pp 28–31), after units 1–2.
7 Language booster 1: hobbies and making suggestions (What shall we do? How about / What about + -ing? Shall we …? Let's …!).
8 CLIL Social Studies: Are all the planets rocky? (rocky planets, gas and ice giants, a fact file)."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from en import *

PH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../../public/lessons/photos")
has = lambda n: os.path.exists(os.path.join(PH, n + ".jpg"))
pic = lambda n, alt: n if has(n) else alt

B = Book(5, "english", 1, lang="en")
B.unit(2, "Then and now")

# ------------------------------------------------------------------------------------------------ 7
L = B.lesson(7, "lc1-01-suggestions", "Learning Club 1: what shall we do today?", "28–29",
             "Language booster 1: how many hobbies can you say?; read and say, then listen and order: make a pizza, bake a cake, do an experiment, build a robot, make a rocket, visit a museum; listen and tick or cross: what do the children decide to do?; read and circle, then practise: What shall we do today? How about visiting a museum? No, I don't like museums. What about baking a cake? That's a great idea! I love baking. All right. Let's bake a cake then!; "
             "read and circle (How about playing …? What about watching …? Shall we visit …? Let's juggle!); write the words to complete the dialogue (Let's, building, making, that's, How); think and make suggestions with a partner (What about …? How about …? No, I don't like … No, I'm not good at … Yes, I love … Yes, great idea!); show what you know: say hobbies, understand a dialogue about activities, suggest activities to a friend.",
             ["Names six hobbies and activities", "Makes suggestions with How about / What about + -ing, Shall we + verb and Let's + verb", "Accepts and refuses suggestions politely"])
L.big("يومُ عطلةٍ طويلٌ وأخوكَ يشعرُ بالملل… كيف تقترحُ عليه نشاطاً بالإنجليزيّة، وكيف تقبلُ اقتراحَه أو ترفضُه بلطف؟", None, emoji="💡")
L.trial("Try first:", [QC("How about ___ a cake?", ["baking", "bake", "bakes"], 0)])
L.film("What shall we do?", [
    H("مراجعةٌ وتقوية: هواياتٌ نعرفُها، ثمّ أربعُ طرقٍ لاقتراحِ نشاطٍ على صديق.", "What shall we do today?", kick="Learning Club 1", sub="Making suggestions"),
    WORDS("ستُّ هوايات: make a pizza، bake a cake، do an experiment، build a robot، make a rocket، visit a museum.",
          [("🍕", "make a pizza", "يصنعُ بيتزا"), ("🎂", "bake a cake", "يخبزُ كعكة"), ("🧪", "do an experiment", "يُجري تجربة"), ("🤖", "build a robot", "يبني روبوتاً"), ("🚀", "make a rocket", "يصنعُ صاروخاً"), ("🏛️", "visit a museum", "يزورُ متحفاً")], title="Hobbies"),
    SENT("بعدَ How about، What about يأتي الفعلُ منتهياً بـ ing. أمّا بعدَ Shall we، Let's فيأتي الفعلُ في أصلِه.",
         [("How about visiting a museum?", ["How about", "visiting"], "ما رأيُك بزيارةِ متحف؟", "🏛️"), ("What about baking a cake?", ["What about", "baking"], "ما رأيُك بخَبزِ كعكة؟", "🎂"), ("Shall we visit my granny?", ["Shall we", "visit"], "هل نزورُ جدّتي؟", "👵"), ("Let's bake a cake!", ["Let's", "bake"], "هيّا نخبزْ كعكة!", "✅")], title="Suggestions",
         stop=QC("Let's ___ a robot!", ["build", "building", "builds"], 0)),
    THEN("وللردّ: نقبلُ بحماس، أو نرفضُ بلطفٍ ونذكرُ السبب.", "Yes!", "No, thanks.",
         [("😀", "That's a great idea! I love baking.", 0), ("👍", "Yes, great idea!", 0), ("🙁", "No, I don't like museums.", 1), ("😅", "No, I'm not good at juggling.", 1), ("🍽️", "No, I'm not hungry.", 1)], title="Answering"),
    CHAT("حوارٌ كامل: يقترحانِ حتّى يتّفقا.",
         [("👧", "What shall we do today?"), ("👦", "How about visiting a museum?", True), ("👧", "No, I don't like museums. What about baking a cake?"), ("👦", "That's a great idea! Let's bake a cake then!", True)], title="Let's agree",
         stop=QC("What do the children decide to do?", ["bake a cake", "visit a museum", "build a robot"], 0)),
])
L.life("يوم العطلة", [
    S("home", "girl", "زهقت! What shall we do today?", p="girl:think", card=("🤔", "What shall we do today?")),
    S("home", "boy", "How about making a rocket من علب الكرتون؟", card=("🚀", "How about making a rocket?")),
    S("home", "girl", "No, I'm not good at making things… What about doing an experiment?", card=("🧪", "What about doing an experiment?")),
    S("home", "mom", "Shall we make a volcano بالخلّ والبيكربونات؟", card=("🌋", "Shall we make a volcano?")),
    S("home", "boy", "Yes, great idea! Let's do it!", stop=QC("What do they decide to do?", ["make a volcano experiment", "make a rocket", "visit a museum"], 0)),
    CAREER("teacher", "مين شغله يقترح نشاطات للناس؟ منظّم الفعاليّات: How about a science day?", "amman-library", "منظّمُ الفعاليّات"),
])
L.level(1, [
    QM("Match.", [("🍕", "make a pizza"), ("🎂", "bake a cake"), ("🧪", "do an experiment"), ("🤖", "build a robot"), ("🚀", "make a rocket"), ("🏛️", "visit a museum")]),
    "Read and circle.",
    QC("How about …", ["playing board games?", "play board games?"], 0),
    QC("What about …", ["watching a film?", "watch a film?"], 0),
    QC("Shall we …", ["visit my granny?", "visiting my granny?"], 0),
    QC("Let's …", ["juggle!", "juggling!"], 0),
])
L.level(2, [
    "Write the words to complete the dialogue: Let's · building · making · that's · How",
    QF("Choose:", "What shall we do today? — What about ___ a pizza?", ["making", "building", "Let's"], 0),
    QF("Choose:", "No, I'm not hungry. ___ about building a robot?", ["How", "Let's", "Shall"], 0),
    QF("Choose:", "Yes, ___ a great idea. I love robots.", ["that's", "Let's", "How"], 0),
    QF("Choose:", "All right. ___ build a robot.", ["Let's", "How", "What"], 0),
    QO("Put the dialogue in order.", ["What shall we do today?", "How about visiting a museum?", "No, I don't like museums. What about baking a cake?", "That's a great idea! I love baking.", "All right. Let's bake a cake then!"]),
])
L.level(3, [
    QSAY("Make suggestions with a partner. Say it:", [("🤖", "What about building a robot?"), ("🧪", "How about doing an experiment?"), ("👍", "Yes, great idea!")]),
    QWRITE("Write a short dialogue: you and a friend choose an activity for Friday. Use How about / What about + -ing, and Let's.", ["two suggestions", "a refusal with a reason", "Let's …"], min=25,
           checks=[("How/What about …ing", r"(How|What) about \w+ing"), ("Let's", r"Let[’']s")],
           model="A: What shall we do on Friday?\nB: How about visiting the Children's Museum?\nA: No, we visited it last week. What about playing football in the park?\nB: That's a great idea! Let's play football then!"),
])
L.quiz([QC("Shall we ___ a film?", ["watch", "watching", "watches"], 0), QC("What about ___ to the park?", ["going", "go", "goes"], 0), QC("«That's a great idea!» means you …", ["agree", "say no", "are tired"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 8
TXT = ["Not all of the eight planets in our solar system are rocky. Only four planets are made of rocks. They are the planets nearest to the Sun: Mercury, Venus, Earth and Mars.",
       "These four planets have got a hard, rocky surface, and their core is mostly made of metal. Space scientists know there are volcanoes, valleys and craters on the surface of the rocky planets. They also know that Mars has a very high mountain.",
       "Scientists found out that there is another rocky planet outside our solar system. They saw it with a strong telescope in space. Perhaps there are more rocky planets in other solar systems, too.",
       "And what's the Moon like? The Moon is rocky, but it isn't a planet. This is because the Moon doesn't go around the Sun; the Moon goes around the Earth."]
L = B.lesson(8, "clil1-01-rocky-planets", "CLIL Social Studies: are all the planets rocky?", "30–31",
             "Think: what do you know about planets?; learn: listen and read «Are all the planets rocky?» (only four of the eight planets are rocky, the nearest to the Sun: Mercury, Venus, Earth and Mars; a hard, rocky surface and a core mostly made of metal; volcanoes, valleys and craters; Mars has a very high mountain; another rocky planet outside our solar system seen with a strong telescope in space; the Moon is rocky but isn't a planet because it goes around the Earth, not the Sun); words: surface, core, gas, crater, rock, metal; check: match the questions with the answers; "
             "let's practise: a fact file about the gas giants (Jupiter, Saturn, Uranus and Neptune; Uranus and Neptune sometimes called ice giants; made of gas and ice; surface not hard; core mostly small and rocky; bigger, further from the Sun, take longer to go round the Sun) and answer questions; show what you know: make a fact file about the rocky planets in groups (brainstorm words, three questions and answers, images, show another group).",
             ["Reads a science text about rocky planets and gas giants in English", "Uses the words surface, core, crater, gas, rock, metal", "Reads and makes a fact file"])
L.big("الأرضُ صخريّة، فهل كلُّ الكواكبِ مثلُها؟ أم أنّ بعضَها كراتٌ هائلةٌ من الغاز لا يمكنُ الوقوفُ عليها؟", pic("jupiter", "earth-apollo17"))
L.trial("Think:", [QC("How many planets are there in our solar system?", ["eight", "four", "ten"], 0)])
L.film("Rocky planets and giants", [
    H("درسٌ في العلومِ الاجتماعيّةِ بالإنجليزيّة: نقرأُ عن الكواكبِ الصخريّةِ والعملاقةِ الغازيّة.", "Are all the planets rocky?", kick="CLIL · Social Studies", sub="Learning Club 1"),
    WORDS("كلماتٌ علميّة: surface السطح، core اللبّ، crater فوّهة، rock صخر، metal معدن، gas غاز.",
          [("🟤", "surface", "السطح"), ("🔴", "core", "اللبّ"), ("🕳️", "crater", "فوّهة"), ("🪨", "rock", "صخر"), ("⚙️", "metal", "معدن"), ("💨", "gas", "غاز")], title="Science words"),
    EPAGE("النصّ: Are all the planets rocky?", TXT[:2], title="Are all the planets rocky?", hl=["four", "Mercury", "Venus", "Earth", "Mars", "surface", "core", "metal", "craters"]),
    P("أربعةُ كواكبَ فقط صخريّة، وهي الأقربُ إلى الشمس: عطارد والزهرة والأرض والمرّيخ. سطحُها صلب، ولبُّها في معظمِه من المعدن، وفي المرّيخِ جبلٌ عالٍ جدّاً.", pic("mars", "mercury"), cap="Mars: a rocky planet",
      stop=QC("What is the core of the rocky planets mostly made of?", ["metal", "gas", "ice"], 0)),
    EPAGE("ويتابعُ النصّ.", TXT[2:], hl=["telescope", "Moon", "planet", "around"]),
    P("والقمرُ صخريّ، لكنّه ليسَ كوكباً؛ لأنّه لا يدورُ حولَ الشمس، بل يدورُ حولَ الأرض.", pic("moon-crater", "earth-apollo17"), cap="The Moon: rocky, but not a planet",
      stop=QC("Why isn't the Moon a planet?", ["It goes around the Earth, not the Sun.", "It isn't rocky.", "It is too big."], 0)),
    P("والكواكبُ الأربعةُ الأخرى عمالقةٌ من الغازِ والجليد: المشتري وزحل وأورانوس ونبتون. سطحُها ليسَ صلباً، وهي أكبرُ وأبعدُ عن الشمس، وتحتاجُ وقتاً أطولَ لتدورَ حولَها.", pic("jupiter", "neptune"), cap="Jupiter: a gas giant"),
    SL("نقرأُ بطاقةَ المعلومات: Gas giants.", ["Made of: gas and ice · Surface: not hard", "Core: mostly small and rocky", "Bigger, further from the Sun"], title="Fact file: gas giants"),
])
L.life("مشروع الكواكب", [
    S("class", "teacher", "Make a fact file about the rocky planets. ابدؤوا بكلمات.", card=("📋", "a fact file")),
    S("class", "girl", "Surface, core, craters, volcanoes…", card=("🌋", "volcanoes, valleys, craters")),
    S("class", "boy", "وسؤال: Which rocky planet has a very high mountain? Mars!", card=("🔴", "Mars")),
    S("class", "girl", "ونحطّ صورة للمرّيخ ونعرض الملفّ على مجموعة ثانية.", card=("🖼️", "show another group")),
    S("class", "teacher", "Great work! Is the Moon a planet?", stop=QC("Is the Moon a planet?", ["No, it isn't.", "Yes, it is."], 0)),
    CAREER("teacher", "مين بيدرس الكواكب؟ عالم الفلك: He looks at planets with a strong telescope.", pic("neptune", "earth-apollo17"), "عالمُ الفلك"),
])
L.level(1, [
    QREAD("Are all the planets rocky?", TXT, gloss=[("solar system", "المجموعةُ الشمسيّة"), ("surface", "سطح"), ("core", "لبّ"), ("craters", "فوّهات"), ("telescope", "مِقراب")], src="Learning Club · Social Studies", prompt="Read the text. Tap the coloured words for their meaning."),
    "Check: match the questions with the answers.",
    QM("Match.", [("Are all the planets in our solar system rocky?", "No, only Mercury, Venus, Earth and Mars."), ("What's the surface of the rocky planets like?", "It's hard with volcanoes, valleys and craters."), ("What's made of metal?", "The core of the rocky planets."), ("What do space scientists know?", "There's another rocky planet outside our solar system."), ("What's the Moon like?", "It's rocky but it isn't a planet.")]),
])
L.level(2, [
    "Read the fact file about the gas giants and answer.",
    QBINS("Rocky planet or gas giant?", [("Rocky", "🪨"), ("Gas giant", "💨")], [("Mercury", 0), ("Venus", 0), ("Earth", 0), ("Mars", 0), ("Jupiter", 1), ("Saturn", 1), ("Uranus", 1), ("Neptune", 1)]),
    QC("Why are Uranus and Neptune sometimes called 'Ice giants'?", ["They are made of gas and ice.", "They are very small.", "They have a hard surface."], 0),
    QC("What is the surface of the gas giants like?", ["not hard", "hard and rocky", "made of metal"], 0),
    QC("What is the core of the gas giants like?", ["mostly small and rocky", "big and made of gas", "made of water"], 0),
    QC("Which planets are bigger?", ["the gas and ice giants", "the rocky planets"], 0),
])
L.level(3, [
    QWRITE("Show what you know: make a fact file about the rocky planets. Write three questions and answer them.", ["three questions", "three answers", "science words (surface, core …)"], min=30,
           checks=[("questions", r"\?", 3), ("surface / core", r"surface|core")],
           model="What are the rocky planets? Mercury, Venus, Earth and Mars.\nWhat is their surface like? It's hard and rocky, with volcanoes, valleys and craters.\nWhat is their core made of? It's mostly made of metal."),
])
L.quiz([QC("Which planet is NOT rocky?", ["Saturn", "Mars", "Venus"], 0), QC("A hole on the surface of a planet or the Moon is a …", ["crater", "core", "gas"], 0), QC("The rocky planets are the nearest to the …", ["Sun", "Moon", "Jupiter"], 0)])
L.save()
