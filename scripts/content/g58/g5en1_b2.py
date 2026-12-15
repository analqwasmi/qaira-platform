"""Grade 5 English (Jordan Team Together), semester 1 · Learning Club 2 and Festivals (Pupil's Book pp 52–57), after units 3–4.
7 Language booster 2: animals and what they can do; comparing actions (more quickly than, the quickest); which animal do you like best?
8 CLIL Science: how can plants keep us healthy? (proteins, vitamins and minerals, carbohydrates, fats; a healthy food plate).
9 Festivals: Harvest Festival and World Water Day."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from en import *

PH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../../public/lessons/photos")
has = lambda n: os.path.exists(os.path.join(PH, n + ".jpg"))
pic = lambda n, alt: n if has(n) else alt

B = Book(5, "english", 1, lang="en")
B.unit(4, "Off to the shops")

# ------------------------------------------------------------------------------------------------ 7
L = B.lesson(7, "lc2-01-animals-compare", "Learning Club 2: which animal is the quickest?", "52–53",
             "Language booster 2: how many animals can you say? which of them can run, swim, jump, fly, climb, hop?; read and say, listen and number: horse, turtle, monkey, parrot, kangaroo, rabbit; listen and match each animal with what it does (a kangaroo hops, a monkey climbs, a horse runs, a parrot talks, a rabbit jumps, a turtle swims); read and write True or False (A turtle swims more quickly than a dolphin. False. A rabbit hops more easily than a panda. A parrot talks more quietly than a frog.); "
             "make true sentences (A rabbit hops more easily than a horse. A parrot flies more quickly than a bee. A seahorse swims more slowly than a dolphin.); which animal is the quickest? the quietest?; talk in pairs: which animal do you like best? why? (I like the parrot best because it's beautiful. The shark is the quickest.); show what you know.",
             ["Names animals and says what they can do", "Compares actions with more quickly / more easily / more slowly than", "Says which animal they like best and why"])
L.big("الفهدُ أسرعُ من الحصان، والحلزونُ أبطأُ من السلحفاة… كيف نقارنُ طريقةَ الفعلِ لا الصفةَ فقط؟", None, emoji="🐆")
L.trial("Try first:", [QC("A horse runs ___ than a turtle.", ["more quickly", "quicklier", "most quickly"], 0)])
L.film("Animals in action", [
    H("مراجعةٌ وتقوية: حيواناتٌ وما تستطيعُ فعلَه، ثمّ نقارنُ كيفَ تفعلُه.", "Which animal is the quickest?", kick="Learning Club 2", sub="Comparing actions"),
    WORDS("ستّةُ حيوانات: horse حصان، turtle سلحفاة، monkey قرد، parrot ببغاء، kangaroo كنغر، rabbit أرنب.",
          [("🐎", "horse", "حصان"), ("🐢", "turtle", "سلحفاةٌ بحريّة"), ("🐒", "monkey", "قرد"), ("🦜", "parrot", "ببغاء"), ("🦘", "kangaroo", "كنغر"), ("🐇", "rabbit", "أرنب")], title="Animals"),
    SENT("وماذا تفعل؟ run يركض، swim يسبح، jump يقفز، fly يطير، climb يتسلّق، hop يقفزُ قفزاتٍ متتالية.",
         [("A horse runs.", ["runs"], "يركض", "🐎"), ("A monkey climbs.", ["climbs"], "يتسلّق", "🐒"), ("A kangaroo hops.", ["hops"], "يقفز", "🦘"), ("A parrot talks and flies.", ["talks", "flies"], "يتكلّمُ ويطير", "🦜")], title="What can they do?"),
    VFORM("لنقارنَ طريقةَ الفعل نستعملُ الحال: quick تصبحُ quickly، والصفةُ easy تصبحُ easily. ثمّ نضيفُ more قبلَها، ثمّ than بعدَها.",
          [("quick", "more quickly than", "⚡"), ("easy", "more easily than", "🙂"), ("slow", "more slowly than", "🐌"), ("quiet", "more quietly than", "🤫")], title="more …ly than"),
    SENT("أمثلةٌ صحيحة.",
         [("A rabbit hops more easily than a horse.", ["more", "easily", "than"], None, "🐇"), ("A parrot flies more quickly than a bee.", ["more", "quickly", "than"], None, "🦜"), ("A seahorse swims more slowly than a dolphin.", ["more", "slowly", "than"], None, "🐬")], title="Comparing actions",
         stop=QC("A turtle swims more quickly than a dolphin.", ["False", "True"], 0)),
    CHAT("وأيَّ حيوانٍ تحبُّ أكثر؟",
         [("👧", "Which animal do you like best?"), ("👦", "I like the parrot best.", True), ("👧", "Why?"), ("👦", "Because it's beautiful and it can talk!", True)], title="I like … best"),
])
L.life("حديقة الحيوان", [
    S("park", "boy", "Look! The monkey climbs more quickly than the man!", card=("🐒", "more quickly than")),
    S("park", "girl", "And the turtle walks more slowly than everyone!", card=("🐢", "more slowly than")),
    S("park", "dad", "Which animal is the quickest here?", card=("🏃", "the quickest?")),
    S("park", "girl", "The cheetah! It runs the most quickly of all.", card=("🐆", "the cheetah")),
    S("park", "boy", "I like the parrot best. It talks more loudly than me!", stop=QC("Which animal is the quickest?", ["the cheetah", "the turtle", "the parrot"], 0)),
    CAREER("teacher", "مين بيعتني بالحيوانات؟ حارس حديقة الحيوان: In my job, I need to be kind and careful.", "stadium", "حارسُ حديقةِ الحيوان"),
])
L.level(1, [
    QM("Match the animal and what it does.", [("🦘 kangaroo", "hop"), ("🐒 monkey", "climb"), ("🐎 horse", "run"), ("🦜 parrot", "talk"), ("🐇 rabbit", "jump"), ("🐢 turtle", "swim")]),
    "Read and write True or False.",
    QTF("A turtle swims more quickly than a dolphin.", False),
    QTF("A rabbit hops more easily than a panda.", True),
    QTF("A parrot talks more quietly than a frog.", False),
])
L.level(2, [
    QF("Choose:", "A seahorse swims more ___ than a dolphin.", ["slowly", "slow", "slower"], 0),
    QF("Choose:", "A parrot flies more quickly ___ a bee.", ["than", "that", "then"], 0),
    QC("Which animal is the quickest?", ["🦈 a shark", "🐢 a turtle", "🐌 a snail"], 0),
    QC("Which animal is the quietest?", ["🐟 a fish", "🦁 a lion", "🦜 a parrot"], 0),
    QSAY("Talk in pairs. Say it:", [("🦜", "I like the parrot best."), ("💙", "Because it's beautiful.")]),
])
L.level(3, [
    QWRITE("Make three true sentences comparing animals. Then say which animal you like best and why.", ["more …ly than", "I like … best because …"], min=25,
           checks=[("more …ly than", r"more \w+ly than"), ("best", r"best")],
           model="A horse runs more quickly than a camel. A monkey climbs more easily than a dog. A turtle walks more slowly than a rabbit. I like the horse best because it's strong and beautiful."),
])
L.quiz([QC("quick → ?", ["quickly", "quickily", "quicky"], 0), QC("A kangaroo can …", ["hop", "fly", "talk"], 0), QC("I like the lion ___.", ["best", "good", "more"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 8
TXT = ["Plants are important because they are a source of food. All fruit and vegetables come from plants and eating fruit and vegetables keeps us healthy.",
       "For example, beans and peas have got proteins in them. We need proteins to help our bodies grow and get better when we're hurt.",
       "When we eat oranges and apples or make them into a fruit drink, we get a lot of vitamins and minerals from them. There are also vitamins and minerals in green vegetables, for example, in spinach. We need vitamins and minerals to keep our bodies and teeth strong.",
       "To keep fit and healthy, we need to eat some carbohydrates, too. Carbohydrates give us energy. Potatoes are a source of carbohydrates, but we can also find them in pasta and bread. That's because pasta and bread come from wheat and wheat is a plant.",
       "When we eat fruit and vegetables every day, our bodies get some proteins, vitamins, minerals and carbohydrates. So eating food from plants keeps us healthy!"]
L = B.lesson(8, "clil2-01-plants-healthy", "CLIL Science: how can plants keep us healthy?", "54–55",
             "Think: what do you know about keeping healthy?; learn: listen and read «How can plants keep us healthy?» (plants are a source of food; beans and peas have got proteins, which help our bodies grow and get better when we're hurt; oranges, apples and green vegetables like spinach give vitamins and minerals, which keep our bodies and teeth strong; potatoes, pasta and bread give carbohydrates, which give us energy; pasta and bread come from wheat, a plant); check: write words from the text; "
             "let's practise: four groups of food (carbohydrates, proteins, vitamins and minerals, fats): rice, peas, potatoes, beans, grapes, nuts, olive oil, tomatoes — which two go into the fats group? (olive oil and nuts); read and check: fats keep us warm, some plants are a source of fats, but we shouldn't eat a lot of fat; show what you know: make a healthy food plate with four types of food, circle the foods that come from plants, compare and say why your plates are healthy.",
             ["Reads a science text about food groups in English", "Sorts foods into carbohydrates, proteins, vitamins and minerals, and fats", "Designs and explains a healthy food plate"])
L.big("زيتُ الزيتون، والعدس، والخبز، والسبانخ… كلُّها من النبات، وكلٌّ منها يعطي جسمَك شيئاً مختلفاً. ماذا يعطيك كلٌّ منها؟", pic("olives", None), emoji="🥗")
L.trial("Think:", [QC("Which food gives you energy?", ["bread", "water", "salt"], 0)])
L.film("Plants keep us healthy", [
    H("درسٌ في العلومِ بالإنجليزيّة: كيف يحافظُ النباتُ على صحّتِنا؟", "How can plants keep us healthy?", kick="CLIL · Science", sub="Learning Club 2"),
    EPAGE("النصّ: How can plants keep us healthy?", TXT[:3], title="How can plants keep us healthy?", hl=["source", "proteins", "vitamins", "minerals", "spinach", "strong"]),
    EPAGE("ويتابعُ النصّ.", TXT[3:], hl=["carbohydrates", "energy", "Potatoes", "wheat", "healthy!"]),
    THEN("المجموعاتُ الأربع: البروتيناتُ للنموّ والشفاء، والفيتاميناتُ والمعادنُ لقوّةِ الجسمِ والأسنان، والنشويّاتُ للطاقة، والدهونُ للدفء.", "Food group", "What it does",
         [("🫘", "proteins: beans, peas", 0), ("🍊", "vitamins and minerals: oranges, spinach", 0), ("🍞", "carbohydrates: bread, pasta, potatoes", 0), ("🌱", "help us grow and get better", 1), ("🦷", "keep our bodies and teeth strong", 1), ("⚡", "give us energy", 1)], title="Food groups",
         stop=QC("What do carbohydrates give us?", ["energy", "strong teeth", "warm hands"], 0)),
    SENT("والمجموعةُ الرابعة: الدهون. زيتُ الزيتونِ وبعضُ المكسّراتِ دهون: تُدفئُ الجسم، لكن لا نُكثرُ منها.",
         [("Olive oil and some nuts are fats.", ["fats"], "زيتُ الزيتونِ والمكسّراتُ دهون", "🫒"), ("Fats keep us warm.", ["keep us warm"], "تُدفئُنا", "🔥"), ("We shouldn't eat a lot of fat.", ["shouldn't"], "لا يجبُ أن نُكثرَ منها", "⚠️")], title="Fats"),
    SL("صحنٌ صحّيّ: أربعةُ أجزاء، ونضعُ دائرةً حولَ ما جاءَ من النبات.", ["🍞 carbohydrates · 🫘 proteins", "🥦 vitamins and minerals · 🫒 fats", "⭕ foods from plants"], title="A healthy food plate"),
])
L.life("صحن المدرسة", [
    S("class", "teacher", "Make a healthy food plate with four types of food.", card=("🍽️", "a healthy food plate")),
    S("class", "girl", "Carbohydrates: bread. Proteins: lentils, عدس!", card=("🍞", "bread · lentils")),
    S("class", "boy", "Vitamins and minerals: tomatoes and cucumber.", card=("🍅", "tomatoes")),
    S("class", "girl", "And fats: a little olive oil من زيتون جدّي!", card=("🫒", "a little olive oil")),
    S("class", "teacher", "Excellent! And all these foods come from plants.", stop=QC("Which food on the plate is a protein?", ["lentils", "bread", "olive oil"], 0)),
    CAREER("teacher", "مين بيخطّط وجبات صحّيّة؟ أخصّائيّ التغذية: You need proteins, vitamins and carbohydrates.", "stethoscope", "أخصّائيُّ التغذية"),
])
L.level(1, [
    QREAD("How can plants keep us healthy?", TXT, gloss=[("source", "مصدر"), ("proteins", "بروتينات"), ("minerals", "معادن"), ("carbohydrates", "نشويّات"), ("wheat", "قمح")], src="Learning Club · Science", prompt="Read the text. Tap the coloured words for their meaning."),
    "Check: write words from the text.",
    QC("These keep our bodies and our teeth strong.", ["vitamins and minerals", "carbohydrates", "fats"], 0),
    QC("These give us energy.", ["carbohydrates", "proteins", "minerals"], 0),
    QC("This is a plant we can make into bread and pasta.", ["wheat", "spinach", "peas"], 0),
    QC("These help our bodies to grow and get better when we're hurt.", ["proteins", "carbohydrates", "fats"], 0),
    QC("This vegetable gives us vitamins and minerals.", ["spinach", "potatoes", "pasta"], 0),
])
L.level(2, [
    QBINS("Put the food in the right group.", [("carbohydrates", "🍞"), ("proteins", "🫘"), ("vitamins & minerals", "🍇"), ("fats", "🫒")],
          [("rice", 0), ("potatoes", 0), ("peas", 1), ("beans", 1), ("grapes", 2), ("tomatoes", 2), ("nuts", 3), ("olive oil", 3)]),
    QTF("Fats keep us warm, so we should eat a lot of fat.", False),
    QTF("Some plants are a source of fats.", True),
])
L.level(3, [
    QWRITE("Show what you know: describe your healthy food plate. Say what is in each part and why it's healthy.", ["four food groups", "foods from plants", "why it's healthy"], min=30,
           checks=[("carbohydrates", r"carbohydrate"), ("protein", r"protein"), ("vitamins", r"vitamin")],
           model="My plate has got bread for carbohydrates, lentils for proteins, salad for vitamins and minerals and a little olive oil for fats. All these foods come from plants. It's healthy because it gives me energy and keeps my body strong."),
])
L.quiz([QC("Pasta and bread come from …", ["wheat", "rice", "nuts"], 0), QC("Oranges give us …", ["vitamins", "fats", "proteins"], 0), QC("Olive oil is a …", ["fat", "protein", "carbohydrate"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 9
HARV = ["Harvest Festival is every year in September in India. Now we celebrate it in Jordan. At Harvest Festival, we celebrate because the harvest is finished and we are grateful that we have food on our tables.",
        "Everyone usually brings some food to school: it can be food from your garden or it can be food from a shop. In our garden we have an apple tree, so I usually bring a big bag of apples to school. Other people bring tins of food. Then we share the food with people in our community."]
WATER = ["On World Water Day, we think about water and how important it is. In Jordan, most people have clean running water, but millions of people all over the world don't have any. At our school, we raise money on World Water Day to help more people get clean water.",
         "This year, we made posters about how you can save water, and put them around the school. Then we all dressed up in blue. We had a cake sale. We sold cakes with blue decorations. We sold water bottles that you can use again and again. In one day, we raised over 200 dinars! We sent the money to a charity that helps people get clean water."]
L = B.lesson(9, "fest-01-harvest-water-day", "Festivals: Harvest Festival and World Water Day", "56–57",
             "Harvest Festival: Diya's favourite festival (every year in September in India; now celebrated in Jordan; we celebrate because the harvest is finished and we are grateful for food on our tables; everyone brings food to school, from the garden or a shop: a big bag of apples, tins of food; we share the food with people in our community; a harvest poem: Harvest our food from the fields, bring our food to our tables, share our food with others); fun fact: the full moon at harvest time is called a Harvest Moon; answer questions; do you celebrate a harvest? (the olive harvest in Jordan); make a Harvest Festival basket; "
             "World Water Day (22 March): Farid's school (we think about water and how important it is; in Jordan most people have clean running water, but millions don't; posters about saving water, dressed up in blue, a cake sale with blue decorations, reusable water bottles, raised over 200 dinars for a charity that helps people get clean water); finish the sentences; what can you do on World Water Day?; make a whiteboard presentation about three ways to save water.",
             ["Reads about two celebrations and answers questions", "Talks about sharing food and being grateful", "Presents three ways to save water"])
L.big("الأردنُّ من أفقرِ بلادِ العالمِ مائيّاً، وموسمُ قطفِ الزيتونِ عندنا عيدٌ للعائلة… ماذا نتعلّمُ من يومِ الحصادِ ويومِ الماءِ العالميّ؟", pic("olives", "solar-amman"), emoji="💧")
L.trial("Try first:", [QC("When is World Water Day?", ["22 March", "1 January", "25 December"], 0)])
L.film("Harvest and water", [
    H("مناسبتان: يومُ الحصاد، ويومُ الماءِ العالميّ.", "Festivals", kick="Festivals", sub="Harvest Festival · World Water Day"),
    EPAGE("ديا تحكي عن مهرجانِ الحصاد.", HARV, title="Harvest Festival", hl=["September", "grateful", "apples", "share", "community"]),
    TALE("في مهرجانِ الحصادِ يُحضرُ كلٌّ طعاماً إلى المدرسة: تفاحاً من الحديقة، أو معلّباتٍ من المتجر، ثمّ يتقاسمونَه مع الناسِ في مجتمعِهم. وبدرُ موسمِ الحصادِ اسمُه Harvest Moon.",
         "field", [("🍎", 500, 520, "pop", 1.1), ("🥫", 700, 540, "pop", 1.0), ("🧺", 900, 520, "bounce", 1.3), ("🌕", 1200, 250, "glow", 1.4)], cap="Harvest Festival",
         stop=QC("What do they do with the food?", ["They share it with people in their community.", "They sell it.", "They throw it away."], 0)),
    SENT("قصيدةُ الحصاد.",
         [("Harvest our food from the fields.", ["Harvest"], "نحصدُ طعامَنا من الحقول", "🌾"), ("Bring our food to our tables.", ["Bring"], "نحملُه إلى موائدنا", "🍽️"), ("Share our food with others.", ["Share"], "نتقاسمُه مع غيرِنا", "🤝"), ("This is our Harvest Festival!", ["Harvest Festival"], None, "🎉")], title="Harvest poem by Diya"),
    EPAGE("فريد يحكي عن يومِ الماءِ العالميّ في مدرستِه.", WATER, title="World Water Day", hl=["clean", "millions", "posters", "blue", "200", "charity"]),
    SL("يومُ الماءِ العالميّ في الثاني والعشرينَ من آذار. ثلاثُ طرقٍ لنوفّرَ الماء:", ["🚿 Have shorter showers.", "🚰 Turn off the tap when you brush your teeth.", "🪴 Water plants in the evening."], title="Save water!",
       stop=QC("How much money did Farid's school raise?", ["over 200 dinars", "20 dinars", "2,000 dinars"], 0)),
])
L.life("قطف الزيتون", [
    S("park", "dad", "بكرا بنروح عند جدّكم بعجلون. It's the olive harvest!", card=("🫒", "the olive harvest")),
    S("park", "girl", "We'll pick the olives and bring them home!", card=("🧺", "pick the olives")),
    S("park", "boy", "And we'll share some olive oil with our neighbours.", card=("🤝", "share with our neighbours")),
    S("park", "girl", "Like Harvest Festival! We're grateful for our food.", card=("🙏", "grateful")),
    S("park", "dad", "Exactly. And we won't waste water when we wash them.", stop=QC("What will the family share with the neighbours?", ["olive oil", "apples", "tins of food"], 0)),
    CAREER("teacher", "مين بيحافظ على مياه الأردن؟ مهندس المياه: In my job, I need to save every drop.", "solar-amman", "مهندسُ المياه"),
])
L.level(1, [
    "Harvest Festival: answer the questions.",
    QC("When is Harvest Festival?", ["every year in September", "in March", "in December"], 0),
    QC("Why does Diya's school celebrate Harvest Festival?", ["The harvest is finished and they're grateful for their food.", "It's the first day of school.", "It's Diya's birthday."], 0),
    QC("What do children bring to school?", ["food from the garden or a shop", "toys", "money"], 0),
    QC("The full moon at Harvest Festival time is called a …", ["Harvest Moon", "Blue Moon", "Water Moon"], 0),
])
L.level(2, [
    "World Water Day: finish the sentences.",
    QC("World Water Day is on …", ["22 March", "22 September", "1 May"], 0),
    QC("Many people in the world don't have …", ["clean water", "schools", "phones"], 0),
    QC("At Farid's school on World Water Day, they raise money to …", ["help more people get clean water", "buy new computers", "visit a museum"], 0),
    QC("They sold blue cakes and …", ["water bottles that you can use again and again", "toys", "books"], 0),
    QN("They raised over how many dinars?", 200),
])
L.level(3, [
    QWRITE("Make a whiteboard presentation about saving water: write three ways you can save water.", ["three ways", "imperatives (Turn off …)"], min=20,
           model="1. Turn off the tap when you brush your teeth.\n2. Have a short shower, not a bath.\n3. Use a bucket, not a hose, to wash the car."),
    QWRITE("Do you celebrate a harvest? What do you do?", ["what you pick", "who you share with"], min=15, model="Yes! In November we pick olives with my grandparents in Ajloun. We make olive oil and we share it with our neighbours."),
])
L.quiz([QC("«grateful» means:", ["ممتنّ", "غاضب", "جائع"], 0), QC("On World Water Day, Farid's school dressed up in …", ["blue", "green", "red"], 0), QC("Turn off the tap when you …", ["brush your teeth", "sleep", "read"], 0)])
L.save()
