"""Grade 5 English (Jordan Team Together), semester 2 · Unit 8 «Let's get creative!» (Pupil's Book pp 42–51) + Learning Club 4 (pp 52–55) + Festivals (pp 56–57).
1 Vocabulary: household appliances (cooker, oven, microwave, fridge, freezer, kettle, washing machine, dishwasher, toaster, coffee machine, vacuum cleaner, sewing machine); Do you use it to …?
2 Story (retold with QAIRA's crew): making chocolates for Granny's birthday, melting, the mess and the new idea; values: I am kind to people.
3 Grammar: present perfect with ever / never (Have you ever …? She's never …); a class survey.
4 Vocabulary and grammar: materials (cotton, leather, metal, paper, plastic, rubber, silver, gold); What is it made of? It's made of …
5 Culture: handmade in Jordan (rugs and weaving, Petra pottery) + class book project · English in action: explaining that something doesn't work; subject and object pronouns · pronunciation: word stress.
6 Skills: accidental inventions (reading); who used which machine (listening); speaking; a personal account with exclamation marks.
7 Learning Club 4: countries and flags; I've been to … / I went there …
8 CLIL (Social Studies): How are the continents different? (climates: polar, temperate, tropical, arid).
9 Festivals: Youth Service Day and World Heritage Day."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from en import *

PH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../../public/lessons/photos")
has = lambda n: os.path.exists(os.path.join(PH, n + ".jpg"))
pic = lambda n, alt: n if has(n) else alt

B = Book(5, "english", 2, lang="en")
B.unit(8, "Let's get creative!")

APP = [("🍳", "cooker", "موقد"), ("♨️", "oven", "فرن"), ("📦", "microwave", "ميكروويف"), ("🧊", "fridge", "ثلّاجة"), ("❄️", "freezer", "مُجمِّد"), ("🫖", "kettle", "غلّاية"),
       ("🧺", "washing machine", "غسّالةُ ملابس"), ("🍽️", "dishwasher", "جلّايةُ صحون"), ("🍞", "toaster", "محمصةُ خبز"), ("☕", "coffee machine", "آلةُ القهوة"), ("🧹", "vacuum cleaner", "مكنسةٌ كهربائيّة"), ("🧵", "sewing machine", "آلةُ خياطة")]

# ------------------------------------------------------------------------------------------------ 1
L = B.lesson(1, "u8-01-appliances", "Vocabulary: machines in the house", "42–43",
             "Unit opener: How many words for machines in the house do you know? What doesn't belong in the picture?; listen, point and repeat: cooker, oven, microwave, fridge, freezer, kettle, washing machine, dishwasher, toaster, coffee machine, vacuum cleaner, sewing machine; look for the words in the big picture (which word is missing?); listen and write: what is it?; guessing game: Do you use it to clean the floor? No, I don't. Do you use it to clean clothes? Yes, I do. Is it a washing machine? Yes, it is!",
             ["Names twelve household appliances", "Says what we use each machine for", "Plays a guessing game: Do you use it to …?"])
L.big("في مطبخِ بيتِك آلاتٌ تعملُ كلَّ يوم: تبرّد، وتسخّن، وتغسل، وتطحن. كم واحدةً منها تعرفُ اسمَها بالإنجليزيّة؟", None, emoji="🏠")
L.trial("Try first:", [QC("You make toast in a …", ["toaster", "fridge", "kettle"], 0)])
L.film("Machines in the house", [
    H("الوحدةُ الثامنة: لنكنْ مبدعين! نبدأُ بآلاتِ البيت.", "Let's get creative!", kick="Unit 8", sub="Household appliances"),
    TALE("في مطبخِ بيتِ سلمى: الغلّايةُ تغلي، والمحمصةُ تقفزُ منها شريحةُ خبز.",
         "kitchen", [("🫖", 500, 420, "shake", 1.1), ("🍞", 800, 380, "bounce", 1.0), ("🧊", 1100, 420, "pop", 1.2)], cap="Machines in the house"),
    WORDS("نستمعُ ونكرّرُ اثنتي عشرةَ كلمة.", APP, title="Household appliances"),
    SENT("نقولُ لماذا نستعملُ كلَّ آلة: You use it to …",
         [("You use a kettle to boil water.", ["to boil"], "نغلي الماء", "🫖"), ("You use a fridge to keep food cold.", ["to keep"], "نحفظُ الطعامَ بارداً", "🧊"), ("You use a vacuum cleaner to clean the floor.", ["to clean"], "ننظّفُ الأرض", "🧹")], title="What do you use it for?",
         stop=QC("You use it to wash the plates.", ["dishwasher", "washing machine", "oven"], 0)),
    THEN("الفرقُ بينَ آلتينِ متشابهتين.", "fridge", "freezer", [("🥛", "keeps milk cold", 0), ("🍦", "keeps ice cream frozen", 1), ("🥗", "salad", 0), ("🧊", "ice cubes", 1)], title="Fridge or freezer?"),
    CHAT("لعبةُ التخمين.",
         [("👦", "Do you use it to clean the floor?"), ("👧", "No, I don't.", True), ("👦", "Do you use it to clean clothes? Is it a washing machine?"), ("👧", "Yes, it is!", True)], title="Guessing game"),
])
L.life("الجلّاية الجديدة", [
    S("home", "dad", "We've got a new dishwasher!", card=("🍽️", "a new dishwasher")),
    S("home", "girl", "Great! No more washing plates by hand!", card=("🙌", "no more washing!")),
    S("home", "boy", "But who puts the plates in the dishwasher?", card=("🤔", "who?")),
    S("home", "dad", "You do! Every evening.", stop=QC("What do you use a dishwasher for?", ["to wash plates", "to wash clothes", "to cook food"], 0)),
    CAREER("teacher", "مين بيصلّح الأجهزة المنزليّة؟ فنّي الصيانة: Your washing machine doesn't work? I can fix it.", "gears", "فنّيُّ صيانةِ الأجهزة"),
])
L.level(1, [
    QM("Match.", [(e, w) for e, w, m in APP[:6]]),
    QM("Match.", [(e, w) for e, w, m in APP[6:]]),
])
L.level(2, [
    QC("You use it to boil water.", ["kettle", "toaster", "freezer"], 0),
    QC("You use it to clean the floor.", ["vacuum cleaner", "dishwasher", "cooker"], 0),
    QC("You use it to make clothes.", ["sewing machine", "washing machine", "microwave"], 0),
    QC("You use it to heat food very quickly.", ["microwave", "fridge", "kettle"], 0),
    QC("You use it to keep ice cream frozen.", ["freezer", "oven", "toaster"], 0),
    QSAY("Play the guessing game. Say it:", [("❓", "Do you use it to clean clothes?"), ("🧺", "Is it a washing machine?")]),
])
L.level(3, [
    QWRITE("Write clues for three machines. Use «You use it to …».", ["three machines", "You use it to …"], min=20, checks=[("You use it to", r"[Yy]ou use it to", 2)],
           model="You use it to make coffee. (a coffee machine) You use it to cook a cake. (an oven) You use it to keep food cold. (a fridge)"),
])
L.quiz([QC("You bake bread in an …", ["oven", "kettle", "fridge"], 0), QC("It washes clothes.", ["washing machine", "dishwasher", "toaster"], 0), QC("It makes toast.", ["toaster", "freezer", "cooker"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 2
L = B.lesson(2, "u8-02-story-chocolates", "Story: chocolates for Granny", "44–45",
             "Before you read: which machine do the children use in the story?; listen and read (retold with QAIRA's crew): we're going to make chocolates for Granny's birthday; I've made a box for the chocolates, now I need to decorate it; We can use the microwave. Have you ever made chocolates before? No, I haven't. I made a chocolate cake last year, but I've never made chocolates.; It's hot, and it isn't solid anymore! The chocolate has melted in the microwave! If you heat chocolate, it melts.; we have to pour it into paper cases, then decorate them; silver and gold decorations: Have you ever eaten silver? These decorations aren't made of metal. They're made of sugar!; What have you made? I've used this paper to decorate the box.; Oh no! The chocolates! What have you done to them? What a mess! We haven't got any more chocolate!; I've got an idea!; how were the new chocolates made?; after you read: number the sentences in order; act out; values: I am kind to people.",
             ["Understands a story with Have you ever …? and I've never …", "Learns that heat melts chocolate", "Values: is kind to people"])
L.big("علبةُ شوكولاتةٍ مزيّنةٌ بالذهبِ والفضّة لعيدِ ميلادِ الجدّة… ثمّ تسقطُ عليها إبريقٌ وتتحوّلُ إلى فوضى! هل يضيعُ كلُّ شيء؟", None, emoji="🍫")
L.trial("Try first:", [QC("If you heat chocolate, it …", ["melts", "freezes", "breaks"], 0)])
L.film("Chocolates for Granny", [
    H("قصّةُ الوحدة: شوكولاتةٌ لعيدِ ميلادِ الجدّة.", "Chocolates for Granny", kick="Story", sub="Unit 8"),
    CHAT("سلمى وعمرُ سيصنعانِ الشوكولاتة، وليثٌ يصنعُ العلبة.",
         [("👧", "Omar, you and I are going to make chocolates for Granny's birthday."), ("🧒", "I've made a box for the chocolates. Now I need to decorate it.", True), ("👦", "We can use the microwave.")], title="Let's get started!"),
    CHAT("هل صنعَ عمرُ الشوكولاتةَ من قبل؟",
         [("👧", "Have you ever made chocolates before?"), ("👦", "No, I haven't. I made a chocolate cake last year, but I've never made chocolates.", True)], title="Have you ever …?",
         stop=QC("What did Omar make last year?", ["a chocolate cake", "chocolates", "a box"], 0)),
    TALE("يذوبُ الشوكولاتة في الميكروويف: It's hot, and it isn't solid anymore!",
         "kitchen", [("📦", 600, 420, "glow", 1.3), ("🍫", 850, 460, "shake", 1.0), ("🫗", 1100, 460, "pop", 1.0)], cap="If you heat chocolate, it melts."),
    SL("ثمّ يصبّانِه في قوالبَ ورقيّةٍ ويزيّنانِه.", ["We've melted the chocolate.", "Next, we have to pour it into these paper cases.", "Then we have to decorate our chocolates!"], "Making chocolates"),
    CHAT("الزينةُ فضّيّةٌ وذهبيّة، فيتعجّبُ ليث.",
         [("🧒", "You're using silver and gold! Have you ever eaten silver?"), ("👧", "No, I haven't! These decorations aren't made of metal. They're made of sugar!", True)], title="Silver and gold?",
         stop=QC("What are the decorations made of?", ["sugar", "metal", "paper"], 0)),
    TALE("يُري ليثُ العلبةَ لأصدقائه، فيصطدمُ بإبريقِ الشوكولاتة، فتنسكبُ على القطعِ الجميلة!",
         "kitchen", [("🧒", 500, 480, "pop", 1.1), ("🫗", 800, 400, "fall", 1.0), ("🍫", 900, 560, "shake", 1.1), ("😱", 1150, 420, "pop", 0.9)], cap="What a mess!"),
    CHAT("ولا شوكولاتةَ أخرى! لكنّ ليثاً عندَه فكرة.",
         [("👦", "Oh no! What have you done to them?"), ("🧒", "I'm sorry! I was showing you the box!", True), ("👧", "We haven't got any more chocolate!"), ("🧒", "I've got an idea! Give me the chocolates…", True)], title="An idea"),
    TALE("وبعدَ قليل: كراتٌ مدوّرةٌ من الشوكولاتةِ المكسّرةِ ملفوفةٌ بالزينة! Tah-daahh!",
         "kitchen", [("🎁", 700, 440, "bounce", 1.3), ("🍫", 950, 460, "pop", 0.9), ("🎂", 1150, 440, "pop", 1.0)], cap="Happy birthday, Granny!"),
    H("قيمةُ القصّة: أكونُ لطيفاً مع الناس.", "I am kind to people.", kick="Values", sub="A gift for Granny"),
])
L.life("هديّة الجدّة", [
    S("home", "girl", "Granny, we've made you something!", card=("🎁", "we've made you something")),
    S("home", "boy", "They were a mess, but we fixed them!", card=("🍫", "we fixed them")),
    S("home", "dad", "Granny says they're the best chocolates she's ever eaten!", card=("😋", "the best she's ever eaten")),
    S("home", "girl", "Being kind makes everyone happy.", stop=QC("Why did the children make chocolates?", ["to be kind to Granny", "to sell them", "for school"], 0)),
    CAREER("teacher", "مين بيصنع الشوكولاتة؟ صانع الحلويات: I melt the chocolate first.", "kitchen-scale", "صانعُ الحلويات"),
])
L.level(1, [
    "Number the sentences in the correct order.",
    QO("Put the story in order.", ["They are making chocolates for Granny.", "They take the jug out of the microwave.", "Laith sees melted chocolate for the first time.", "Salma and Omar decorate the chocolates.", "Laith knocks the jug on the chocolates.", "The chocolates are a big mess!", "Laith has an idea."]),
    QTF("Omar has made chocolates before.", False),
    QTF("The silver and gold decorations are made of sugar.", True),
])
L.level(2, [
    QC("Which machine do they use?", ["the microwave", "the oven", "the freezer"], 0),
    QC("If you heat chocolate, …", ["it melts", "it freezes", "it gets hard"], 0),
    QC("Laith made the …", ["box", "chocolates", "cake"], 0),
    QSAY("Act out the story. Say:", [("🍫", "Have you ever made chocolates before?"), ("💡", "I've got an idea!")]),
])
L.level(3, [
    QWRITE("Values: write about a time you were kind to someone in your family.", ["who", "what you did", "how they felt"], min=18,
           model="Last week, my grandma was tired, so I made her a cup of tea. I also helped her clean the kitchen. She was very happy."),
])
L.quiz([QC("Chocolate is solid. When it's hot, it's …", ["liquid", "frozen", "gold"], 0), QC("I've ___ made chocolates.", ["never", "ever", "not"], 0), QC("What a …! (a big problem)", ["mess", "box", "cake"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 3
L = B.lesson(3, "u8-03-ever-never", "Grammar: ever and never", "46",
             "Look back: tick the sentence in the picture (Have you ever made chocolates before? / Have you ever eaten silver? / I've never made chocolates.); listen and repeat: Have you ever made chocolates? Yes, I have. / No, I haven't. She's never used the oven before.; match the sentences to the pictures and ask and answer (Has she ever bought a kettle? No, she hasn't. She's never bought a kettle. Has he ever baked bread in an oven? Has he ever used a sewing machine? Has she ever made toast in a toaster?); ask five partners (made toast in a toaster, washed clothes in a washing machine, made coffee in a coffee machine, used a vacuum cleaner, made food in a microwave) and report (Adnan has never used a toaster …); information gap (Activity Book).",
             ["Asks Have you ever …? about experiences", "Uses never: I've never … / She's never …", "Reports a class survey in the present perfect"])
L.big("هل استعملتَ آلةَ الخياطةِ يوماً؟ وهل خبزتَ في الفرن؟ استبيانٌ صغيرٌ في الصفّ يكشفُ من جرّبَ كلَّ شيءٍ ومن لم يجرّبْ شيئاً!", None, emoji="📋")
L.trial("Try first:", [QC("I've ___ used a sewing machine. (0 times)", ["never", "ever", "yet"], 0)])
L.film("Have you ever …?", [
    H("ever في السؤال، أمّا never ففي الجملةِ المنفيّة.", "ever / never", kick="Grammar", sub="the present perfect"),
    SENT("نستمعُ ونكرّر.",
         [("Have you ever made chocolates?", ["ever"], "هل صنعتَ شوكولاتةً يوماً؟", "🍫"), ("Yes, I have. / No, I haven't.", ["have", "haven't"], "نعم / لا", "✅"), ("She's never used the oven before.", ["never"], "لم تستعملْ الفرنَ أبداً", "♨️")], title="Listen and repeat"),
    VFORM("never تعني «أبداً»، ولا نستعملُ معها not.",
          [("I haven't ever", "I've never", "🚫"), ("She hasn't never", "She's never", "🚫"), ("Have you never …?", "Have you ever …?", "❓")], title="never = not ever",
          stop=QC("Choose the correct sentence:", ["He's never used a toaster.", "He hasn't never used a toaster.", "He's ever used a toaster."], 0)),
    CHAT("نسألُ عن الصور.",
         [("👦", "Has she ever bought a kettle?"), ("👧", "No, she hasn't. She's never bought a kettle.", True), ("👦", "Has he ever used a sewing machine?"), ("👧", "Yes, he has.", True)], title="Ask and answer"),
    I("استبيانُ الصفّ: نسألُ خمسةَ زملاء.", "then", a="✅ Yes", b="❌ Never", items=[dict(e="🧺", t="washed clothes in a washing machine", k=0), dict(e="🍞", t="made toast in a toaster", k=1), dict(e="🧹", t="used a vacuum cleaner", k=0), dict(e="📦", t="made food in a microwave", k=1)], title="Adnan's answers"),
    SL("ثمّ نكتبُ التقرير.", ["Adnan has never used a toaster", "or made food in a microwave.", "He has used a washing machine and a vacuum cleaner."], "Survey report",
       stop=QC("Has Adnan ever used a vacuum cleaner?", ["Yes, he has.", "No, he hasn't."], 0)),
])
L.life("أوّل مرّة", [
    S("home", "boy", "Dad, I've never used the washing machine. Can you show me?", card=("🧺", "I've never used it")),
    S("home", "dad", "Sure! Have you ever read the buttons?", card=("🔘", "the buttons")),
    S("home", "boy", "No… I've never looked at them!", card=("👀", "never looked")),
    S("home", "dad", "OK, this one is for cotton clothes. Press it!", stop=QC("Has the boy ever used the washing machine?", ["No, he hasn't.", "Yes, he has."], 0)),
    CAREER("teacher", "مين بيجري الاستبيانات؟ باحث الاستطلاعات: Have you ever used this machine?", "server-room", "باحثُ الاستطلاعات"),
])
L.level(1, [
    "Look back! Which sentence has never?",
    QC("Choose:", ["I've never made chocolates.", "Have you ever eaten silver?", "Have you ever made chocolates before?"], 0),
    QF("Choose:", "___ you ever made chocolates?", ["Have", "Has", "Did"], 0),
    QF("Choose:", "She's ___ used the oven before.", ["never", "ever", "not"], 0),
    QF("Choose:", "Has he ever ___ bread in an oven?", ["baked", "bake", "baking"], 0),
    QC("Has she ever made toast in a toaster? — No, she …", ["hasn't", "haven't", "doesn't"], 0),
])
L.level(2, [
    QF("Choose:", "Have you ever ___ coffee in a coffee machine?", ["made", "make", "maked"], 0),
    QF("Choose:", "I've never ___ clothes in a washing machine.", ["washed", "wash", "washing"], 0),
    QF("Choose:", "Adnan ___ never used a toaster.", ["has", "have", "is"], 0),
    QO("Order the words.", ["She's", "never", "bought", "a", "kettle", "."]),
    QSAY("Do the survey. Say it:", [("🍞", "Have you ever made toast in a toaster?"), ("🚫", "No, I haven't. I've never made toast.")]),
])
L.level(3, [
    QWRITE("Write a survey report about a friend. What has he or she done? What has he or she never done?", ["has …", "has never …"], min=20,
           checks=[("has", r"\bhas\b"), ("never", r"\bnever\b")], model="Rami has made food in a microwave and he has used a vacuum cleaner. He has never made coffee in a coffee machine, and he has never used a sewing machine."),
])
L.quiz([QC("Have you ___ been to Aqaba?", ["ever", "never", "yet"], 0), QC("He's ___ eaten silver!", ["never", "ever", "not"], 0), QC("Has he ever baked a cake? — Yes, he …", ["has", "have", "did"], 0)])
L.save()

MAT = [("👕", "cotton", "قطن"), ("👞", "leather", "جلد"), ("🔩", "metal", "معدن"), ("📄", "paper", "ورق"), ("🥤", "plastic", "بلاستيك"), ("🧤", "rubber", "مطّاط"), ("🥈", "silver", "فضّة"), ("💍", "gold", "ذهب")]

# ------------------------------------------------------------------------------------------------ 4
L = B.lesson(4, "u8-04-materials", "Vocabulary and grammar: What is it made of?", "47",
             "Listen, point and repeat: cotton, leather, metal, paper, plastic, rubber, silver, gold; a song: Look at that chair! What is it made of? (retold as a QAIRA verse); listen and repeat: What is it made of? It's made of plastic. What are they made of? They're made of gold!; guessing game in groups (a kettle, a bag, a toaster, a chair, a T-shirt, a necklace, a ball, a cooker, a microwave, a ring): What's it made of? It's made of metal. What do you do with it? You cook food in it. Is it a cooker? Yes!; information gap (Activity Book).",
             ["Names eight materials", "Asks and answers What is it / are they made of?", "Describes objects by material and use"])
L.big("الحذاءُ الرياضيُّ وحدَه فيه جلد، ومطّاط، وقطن، وبلاستيك! من أيِّ موادَّ صُنعت الأشياءُ حولَك؟", None, emoji="👟")
L.trial("Try first:", [QC("A ring is often made of …", ["gold", "paper", "rubber"], 0)])
L.film("What is it made of?", [
    H("الموادّ، والسؤال: ممَّ صُنعَ هذا الشيء؟", "Materials", kick="Vocabulary", sub="What is it made of?"),
    WORDS("ثماني موادّ.", MAT, title="Materials"),
    EPAGE("أنشودةٌ من QAIRA.", ["Look at that bag! What is it made of?", "It's made of leather, soft brown leather!", "Look at those boots! What are they made of?", "They're made of rubber, strong black rubber!", "Look at that cup! What is it made of?", "It's made of silver, shiny silver!"], title="What is it made of?", hl=["made", "leather", "rubber", "silver"]),
    SENT("المفردُ مع is، والجمعُ مع are.",
         [("What is it made of?", ["is", "made", "of"], "ممَّ صُنع؟", "❓"), ("It's made of plastic.", ["made", "of"], "صُنعَ من البلاستيك", "🥤"), ("What are they made of?", ["are", "made", "of"], "ممَّ صُنعت؟", "❓"), ("They're made of gold!", ["made", "of"], "صُنعت من الذهب", "💍")], title="is / are made of",
         stop=QC("What are the gloves made of? — They're …", ["made of rubber", "made in rubber", "make of rubber"], 0)),
    THEN("نلعبُ لعبةَ التخمين: مادّةٌ واستعمال.", "made of …", "you … with it", [("🔩", "It's made of metal.", 0), ("🍳", "You cook food on it.", 1), ("🥤", "It's made of plastic.", 0), ("⚽", "You play football with it.", 1)], title="Guessing game"),
    CHAT("لعبةُ التخمين.",
         [("👧", "What's it made of?"), ("👦", "It's made of metal. You cook food on it.", True), ("👧", "Is it a cooker?"), ("👦", "Yes!", True)], title="Is it a cooker?"),
])
L.life("هديّة من فضّة", [
    S("street", "girl", "Look at this necklace! What is it made of?", card=("📿", "What is it made of?")),
    S("street", "boy", "It's made of silver. It's from Petra!", card=("🥈", "made of silver")),
    S("street", "girl", "And the bag? It looks old.", card=("👜", "the bag")),
    S("street", "boy", "It's made of leather. My grandpa made it!", stop=QC("What is the bag made of?", ["leather", "silver", "plastic"], 0)),
    CAREER("teacher", "مين بيشتغل بالذهب والفضّة؟ الصائغ: This ring is made of gold.", "gold-rings", "الصائغ"),
])
L.level(1, [
    QM("Match.", [(e, w) for e, w, m in MAT]),
    QC("A T-shirt is usually made of …", ["cotton", "metal", "gold"], 0),
    QC("Car tyres are made of …", ["rubber", "paper", "cotton"], 0),
])
L.level(2, [
    QF("Choose:", "What ___ it made of? — It's made of plastic.", ["is", "are", "does"], 0),
    QF("Choose:", "What ___ they made of? — They're made of gold!", ["are", "is", "do"], 0),
    QF("Choose:", "This chair is made ___ wood.", ["of", "in", "from"], 0),
    QBINS("What are they made of?", [("metal", "🔩"), ("paper", "📄"), ("plastic", "🥤")], [("a kettle", 0), ("a book", 1), ("a toaster", 0), ("a bottle", 2), ("a card", 1), ("a toy brick", 2)]),
    QSAY("Play the game. Say it:", [("🔩", "What's it made of? It's made of metal."), ("🍳", "Is it a cooker?")]),
])
L.level(3, [
    QWRITE("Describe three things in your bedroom: what they are made of and what you do with them.", ["It's made of …", "I … with it"], min=24, checks=[("made of", r"made of", 2)],
           model="My bed is made of wood. I sleep in it. My school bag is made of plastic and cotton. I carry my books in it. My pencil case is made of metal."),
])
L.quiz([QC("Gloves for washing dishes are made of …", ["rubber", "gold", "paper"], 0), QC("What ___ it made of?", ["is", "are", "do"], 0), QC("Shoes are often made of …", ["leather", "paper", "silver"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 5
L = B.lesson(5, "u8-05-crafts-doesnt-work", "Culture and English in action: Jordanian crafts and «It doesn't work»", "48–49",
             "Culture: Handmade in Jordan: a craft is something you make by hand; rugs and carpets: made in Amman and all over Jordan with a very old technique called weaving (still popular; older people teach younger people; used for anything from carpets to tents; main materials: sheep's wool, goat's hair and camel hair; berries give natural colours); pottery: traditionally made with stones from Petra and decorated with images of the natural landscape; today visitors buy pottery at the Petra Pottery Association near Wadi Musa, where women still use techniques from hundreds of years ago; fun activity: how long have people made pottery in Jordan?; what other traditional Jordanian crafts do you know? (painted glass …); project: a class book about traditional crafts (name, what you make, how you make it). "
             "English in action: explaining that something doesn't work: what does a computer need to work?; subject and object pronouns (I – me, you – you, he – him, she – her, it – it, we – us, they – them); Can you help me? Sure, what's the problem? I got this new video game console, but it doesn't work. Let's ask him. Dad, can you help us? You need to turn it on.; describe a problem with a machine (a dishwasher, a cooker, a kettle, a sewing machine). Pronunciation: stress on the second syllable (begin, contain, decide, enjoy, recommend, understand, entertain) and on the first (seeing, watching).",
             ["Reads about traditional crafts in Jordan (weaving, pottery)", "Plans a class book about a craft", "Asks for help when a machine doesn't work; uses object pronouns", "Stresses two- and three-syllable words correctly"])
L.big("سجّادةٌ من صوفِ الغنمِ وشَعرِ الماعز، ألوانُها من التوت! حِرَفٌ أردنيّةٌ عمرُها مئاتُ السنين، ما زالت الأيدي تصنعُها حتّى اليوم.", "petra-treasury")
L.trial("Try first:", [QC("Something you make by hand is a …", ["craft", "machine", "factory"], 0)])
L.film("Handmade in Jordan", [
    H("ثقافة: صُنعَ يدويّاً في الأردنّ، ثمّ «الجهازُ لا يعمل!».", "Handmade in Jordan", kick="Culture", sub="English in action"),
    TALE("أوّلاً: النسج. تُنسجُ السجّادُ في عمّانَ وفي كلِّ الأردنّ بتقنيةٍ قديمةٍ جدّاً.",
         "desert", [("⛺", 500, 440, "pop", 1.3), ("🧶", 800, 500, "spin", 1.0), ("🐑", 1050, 540, "walk", 0.9), ("🐐", 1250, 540, "walk", 0.8)], cap="weaving"),
    SL("الموادُّ من حيواناتِ البادية، والألوانُ من الطبيعة.", ["The main materials are sheep's wool,", "goat's hair and camel hair.", "They use berries for natural colours."], "Rugs and carpets",
       stop=QC("What do weavers use to colour the rugs?", ["berries", "plastic", "paint"], 0)),
    P("ثانياً: الفخّار. كانَ يُصنعُ بحجارةٍ من البتراء، ويُزيَّنُ برسومِ الطبيعة.", "petra-treasury", cap="Petra: potters used its stones"),
    SL("واليومَ تعملُ نساءُ وادي موسى بالتقنياتِ نفسِها منذ مئاتِ السنين.", ["Visitors buy pottery at the Petra Pottery Association,", "close to Wadi Musa."], "Pottery"),
    SENT("الضمائر: الفاعلُ قبلَ الفعل، والمفعولُ بعدَه.",
         [("I – me · he – him · she – her", ["me", "him", "her"], "ضمائرُ المفعول", "👤"), ("we – us · they – them · it – it", ["us", "them", "it"], "ضمائرُ المفعول", "👥"), ("Let's ask him. Can you help us?", ["him", "us"], "لنسألْه / ساعدْنا", "🙋")], title="Subject and object pronouns"),
    CHAT("مالك وعبّاس ولعبةُ الفيديو الجديدة.",
         [("👦", "Abbas, can you help me?"), ("🧑", "Sure, what's the problem?", True), ("👦", "I got this new video game console, but it doesn't work."), ("🧑", "Look, here's Dad. Let's ask him.", True)], title="It doesn't work"),
    CHAT("والحلُّ بسيطٌ جدّاً!",
         [("🧑", "Dad, we want to play but it doesn't work. Can you help us?"), ("👨", "Oh, I see. You need to turn it on. Look!", True), ("👦", "Thanks, Dad!")], title="You need to turn it on",
         stop=QC("What was the problem?", ["It wasn't on.", "It was broken.", "It was too old."], 0)),
    I("النطق: أين الضغط؟ على المقطعِ الثاني غالباً في هذه الكلمات.", "words", items=[dict(e="▶️", w="beGIN"), dict(e="🎉", w="enJOY"), dict(e="🤔", w="deCIDE"), dict(e="📦", w="conTAIN"), dict(e="👍", w="recomMEND"), dict(e="💡", w="underSTAND"), dict(e="🎭", w="enterTAIN"), dict(e="👀", w="SEEing")], title="Word stress"),
])
L.life("الغلّاية ما بتشتغل", [
    S("home", "girl", "Dad, the kettle doesn't work!", card=("🫖", "It doesn't work.")),
    S("home", "dad", "Have you turned it on?", card=("🔌", "turn it on")),
    S("home", "girl", "Yes, but there's no water in it…", card=("💧", "no water")),
    S("home", "dad", "Then you need to put water in it! Let's ask your brother to help us make tea.", stop=QC("What does the kettle need?", ["water", "a new plug", "gold"], 0)),
    CAREER("teacher", "مين بيحافظ على الحِرف التقليديّة؟ الحِرفيّة: I make pottery with my hands.", "petra-treasury", "الحِرفيّة"),
])
L.level(1, [
    QREAD("Handmade in Jordan", ["Do you know what a craft is? It's something that you make by hand. There are many different kinds of traditional Jordanian crafts.",
          "Rugs and carpets: people make them all over Jordan using a very old technique called weaving. Many older people teach it to younger people. They use weaving to make anything from carpets to tents. The main materials are sheep's wool, goat's hair and camel hair, and they use berries to give the rugs their natural colour.",
          "Pottery: traditionally, people made pottery with stones from Petra, and they decorated it with images of the natural landscape. Today, visitors can buy beautiful pottery at the Petra Pottery Association, close to Wadi Musa. The women who work there still use the same techniques that they used hundreds of years ago!"],
          gloss=[("craft", "حِرفة"), ("weaving", "النسج"), ("wool", "صوف"), ("berries", "التوت"), ("pottery", "الفخّار"), ("techniques", "تقنيات")], src="Pupil's Book, Unit 8 (adapted)", prompt="Read the text. Tap the coloured words for their meaning."),
    QC("A craft is something you make …", ["by hand", "in a factory", "with a machine"], 0),
    QC("What are rugs made of?", ["sheep's wool, goat's hair and camel hair", "cotton and plastic", "metal and paper"], 0),
    QC("Where can visitors buy pottery?", ["at the Petra Pottery Association", "in Aqaba", "at the Roman Theatre"], 0),
    QTF("Weaving is not popular in Jordan today.", False),
])
L.level(2, [
    QM("Match the pronouns.", [("I", "me"), ("he", "him"), ("she", "her"), ("we", "us"), ("they", "them")]),
    QF("Choose:", "Here's Dad. Let's ask ___.", ["him", "he", "his"], 0),
    QF("Choose:", "We want to play. Can you help ___?", ["us", "we", "our"], 0),
    QF("Choose:", "It doesn't work. You need to turn it ___.", ["on", "in", "at"], 0),
    QC("Where is the stress? recommend", ["re-com-MEND", "RE-com-mend", "re-COM-mend"], 0),
    QSAY("Ask for help. Say it:", [("🙋", "Can you help me? It doesn't work."), ("🔌", "You need to turn it on.")]),
])
L.level(3, [
    QWRITE("Project: write a page for a class book about a traditional Jordanian craft. What's the name? What do you make? How do you make it?", ["name of the craft", "what you make", "how you make it"], min=30,
           model="Painted glass: In Jordan, there is a long tradition of making painted glass. People make bottles and plates. They paint flowers and patterns on the glass with special paint."),
])
L.quiz([QC("begin: where is the stress?", ["be-GIN", "BE-gin"], 0), QC("Can you help ___? (we)", ["us", "we", "our"], 0), QC("Weaving is used to make …", ["carpets and tents", "chocolates", "phones"], 0)])
L.save()

INV = [
    "What do the microwave, coffee and the tape on your trainers have in common? They were all accidental inventions!",
    "The microwave: In 1945, an American scientist called Percy Spencer was working in a lab on a new kind of machine. He had some chocolate in his pocket. Suddenly, he found that the chocolate was melting! He realised that the machine could heat food. The first food he cooked with it was popcorn!",
    "Coffee: A long time ago in Ethiopia, a farmer saw that his goats didn't sleep after eating the fruit from coffee plants. People made a drink from the fruit, and this drink became coffee. Later, farmers in Egypt and Syria grew coffee plants, too.",
    "Velcro: In 1941, a Swiss engineer called George de Mestral came back from a walk with a lot of seeds on his clothes. Under a microscope, he saw that the seeds had very small hooks that stuck to tiny loops. He invented the hook-and-loop tape that is now on many trainers!",
]

# ------------------------------------------------------------------------------------------------ 6
L = B.lesson(6, "u8-06-skills-inventions", "Skills: accidental inventions", "50–51",
             "Reading: which of the three inventions do you think is the best?; Accidental inventions: the microwave (1945, Percy Spencer, chocolate melting in his pocket, the first food was popcorn), coffee (Ethiopia, goats that didn't sleep, a drink from the fruit; later farmers in Egypt and Syria), Velcro (1941, Swiss engineer George de Mestral, seeds with tiny hooks, hook-and-loop tape on trainers); after you read: which fact isn't mentioned?; find out about a famous Arab inventor or invention. "
             "Listening: match people with machines. Speaking: which machines have you used this week? What for? (I've used the microwave to melt ice cream!). Writing: The most useful things at home by Nada (the cooker and the fridge are the most useful; the coffee machine is the most useful thing for her dad: he loves coffee!; her favourite thing is her tablet); write a personal account about machines in your home: plan (machines, the most useful and why, family members' favourites, your favourite), write, check: use exclamation marks for a joke or a strong feeling.",
             ["Reads about accidental inventions and finds facts", "Talks about machines used this week", "Writes a personal account with exclamation marks"])
L.big("لوحُ شوكولاتةٍ ذابَ في جيبِ عالِم، فاخترعَ الميكروويف! وماعزٌ لم تنمْ ليلتَها، فاكتُشفت القهوة! هل كلُّ الاختراعاتِ تأتي صدفة؟", None, emoji="💡")
L.trial("Try first:", [QC("Which invention came from goats?", ["coffee", "the microwave", "Velcro"], 0)])
L.film("Accidental inventions!", [
    H("مهارات: اختراعاتٌ بالصدفة، واستماعٌ وتحدّثٌ وكتابة.", "Accidental inventions!", kick="Skills", sub="Reading · listening · speaking · writing"),
    TALE("عام 1945، كانَ العالِمُ بيرسي سبنسر يعملُ على آلةٍ جديدة، فذابَ الشوكولاتةُ في جيبِه!",
         "hall", [("👨‍🔬", 600, 480, "pop", 1.3), ("🍫", 820, 520, "shake", 0.8), ("📡", 1100, 400, "glow", 1.1)], cap="The chocolate was melting!"),
    SL("فأدركَ أنّ الآلةَ تستطيعُ تسخينَ الطعام، وأوّلُ ما طبخَه كانَ الفُشار.", ["He realised that the machine could heat food.", "The first food he cooked was popcorn!"], "The microwave",
       stop=QC("What was the first food cooked in a microwave?", ["popcorn", "an egg", "chocolate"], 0)),
    TALE("وقديماً في إثيوبيا، لاحظَ مزارعٌ أنّ ماعزَه لا تنامُ بعدَ أكلِ ثمارِ نبتةِ القهوة.",
         "field", [("🐐", 600, 520, "bounce", 1.2), ("🐐", 850, 540, "bounce", 1.0), ("☕", 1100, 400, "pop", 1.0), ("🌙", 1250, 200, "glow", 0.8)], cap="The goats didn't sleep!"),
    TALE("وعام 1941، عادَ المهندسُ السويسريُّ جورج دي ميسترال من نزهةٍ وعلى ملابسِه بذورٌ لاصقة.",
         "forest", [("🚶", 600, 500, "walk", 1.2), ("🌰", 820, 420, "pop", 0.8), ("🔬", 1100, 440, "pop", 1.0)], cap="Hooks and loops!"),
    SL("تحتَ المجهر: خطاطيفُ صغيرةٌ تعلقُ بحلقاتٍ صغيرة، ومنها جاءَ الشريطُ اللاصقُ على أحذيتِنا.", ["The seeds had very small hooks", "that stuck to tiny loops.", "He invented hook-and-loop tape: Velcro!"], "Velcro"),
    CHAT("التحدّث: أيُّ الآلاتِ استعملتَ هذا الأسبوع؟",
         [("👦", "Which machines have you used this week?"), ("👧", "I've used the microwave to melt ice cream!", True), ("👦", "Ha! I've used the toaster to make breakfast.")], title="This week"),
    EPAGE("الكتابة: ندى تكتبُ عن آلاتِ بيتِها، وتستعملُ علامةَ التعجّبِ حينَ تمزح.",
          ["The most useful things at home  by Nada", "In the kitchen, the cooker and the fridge are the most useful.", "We also have a coffee machine. I think this is the most useful thing for my dad! He loves coffee!", "My favourite thing is my tablet. I use it to do my homework and play games."],
          title="The most useful things at home", hl=["most", "useful", "favourite"]),
])
L.life("أهمّ جهاز بالبيت", [
    S("home", "boy", "What's the most useful machine in our home?", card=("🏠", "the most useful")),
    S("home", "dad", "The fridge! We keep all our food in it.", card=("🧊", "the fridge")),
    S("home", "girl", "For me, it's the washing machine. My brother's football clothes are always dirty!", card=("🧺", "always dirty!")),
    S("home", "boy", "Hey! That's not funny!", stop=QC("Why does the girl choose the washing machine?", ["Her brother's football clothes are always dirty.", "She loves coffee.", "She cooks a lot."], 0)),
    CAREER("teacher", "مين بيخترع أجهزة جديدة؟ المخترع: I've invented a new machine!", "robot-surgery", "المخترع"),
])
L.level(1, [
    QREAD("Accidental inventions!", INV, gloss=[("accidental", "بالصدفة"), ("realised", "أدرك"), ("engineer", "مهندس"), ("microscope", "المجهر"), ("hooks", "خطاطيف"), ("loops", "حلقات")], src="Pupil's Book, Unit 8 (adapted)", prompt="Read the text. Tap the coloured words for their meaning."),
    "Which fact isn't mentioned?",
    QC("The microwave:", ["The second food he cooked was an egg.", "Percy Spencer was working on a new machine."], 0),
    QC("Coffee:", ["Farmers grow coffee in Brazil.", "The goats didn't sleep after eating the fruit."], 0),
    QC("Velcro:", ["He used cotton at first, but it wasn't strong enough.", "Many trainers have Velcro on them."], 0),
    QN("When did Percy Spencer discover the microwave? (year)", 1945),
])
L.level(2, [
    QREAD("Machines this week", ["Zeinab has used the sewing machine to make a costume for the school play.", "Faisal has used the vacuum cleaner to clean his bedroom. Mrs Alqassab has used the oven to bake bread, and Mr Alqassab has used the coffee machine every morning!"], src="a QAIRA listening text", prompt="Read (or listen) and remember the details."),
    QM("Match the person with the machine.", [("Zeinab", "sewing machine"), ("Faisal", "vacuum cleaner"), ("Mrs Alqassab", "oven"), ("Mr Alqassab", "coffee machine")]),
    QSAY("Talk about this week. Say it:", [("📦", "This week, I've used the microwave to melt ice cream!"), ("🍞", "I've used the toaster to make breakfast.")]),
])
L.level(3, [
    QWRITE("Write a personal account about the machines in your home. Use an exclamation mark for a joke or a strong feeling.", ["At home, we've got …", "The most useful things are … because …", "My favourite thing is …", "an exclamation mark !"], min=45,
           checks=[("exclamation mark", r"!"), ("most useful", r"most useful")],
           model="At home, we've got a lot of machines. The most useful things are the fridge and the washing machine, because we keep food in the fridge and we wash our clothes every day. My mum's favourite machine is the vacuum cleaner. She uses it every morning! My favourite thing is the toaster, because I love toast!"),
    QWRITE("Find out about a famous Arab inventor or invention. Write three sentences.", ["who / what", "when", "why it's important"], min=18,
           model="Al-Jazari was an Arab engineer. He lived about 800 years ago. He invented clever machines, like a water clock shaped like an elephant."),
])
L.quiz([QC("Velcro was invented by an engineer from …", ["Switzerland", "Ethiopia", "America"], 0), QC("! shows a joke or a strong …", ["feeling", "question", "title"], 0), QC("Coffee was first found in …", ["Ethiopia", "Egypt", "Brazil"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 7
CTRY = [("🇯🇴", "Jordan", "الأردنّ"), ("🇦🇷", "Argentina", "الأرجنتين"), ("🇧🇷", "Brazil", "البرازيل"), ("🇲🇽", "Mexico", "المكسيك"), ("🇮🇹", "Italy", "إيطاليا"), ("🇵🇹", "Portugal", "البرتغال"),
        ("🇯🇵", "Japan", "اليابان"), ("🇪🇬", "Egypt", "مصر"), ("🇲🇦", "Morocco", "المغرب"), ("🇨🇳", "China", "الصين"), ("🇨🇦", "Canada", "كندا"), ("🇮🇳", "India", "الهند")]
L = B.lesson(7, "lc4-01-countries-been", "Learning Club 4: countries and I've been to …", "52–53",
             "Language booster 4: how many countries can you say?; listen, point and repeat: Jordan, Argentina, Brazil, Mexico, Italy, Portugal, Japan, Egypt, Morocco, China, Canada, India; read and complete (Paco is from Mexico, Yuki from Japan, Chen from China, Carlos from Portugal, Nadia from Egypt, Tom and Joe from Canada); describe a flag, your partner guesses (It's got a white background. There's a big red circle in the middle of the flag. Is it Japan?); listen and repeat: I've been to Italy. I went there last month. My dad's been to China. He went there a year ago.; listen and match (Imad, Dalia's dad, Muneer, Lubna's parents: where did they go and when?); read and circle ('s been / 've been; went); dialogue: Where have you been? I've been to Mexico. When did you go there? I went there two weeks ago.; show what you know.",
             ["Names twelve countries and describes flags", "Uses the present perfect for experience (I've been to …)", "Uses the past simple for the time (I went there last month.)"])
L.big("عَلَمٌ أبيضُ في وسطِه دائرةٌ حمراءُ كبيرة. هل عرفتَ البلد؟ وهل زرتَه يوماً؟ ومتى؟ سؤالانِ بزمنينِ مختلفين!", None, emoji="🌍")
L.trial("Try first:", [QC("I've been to Italy. I ___ there last month.", ["went", "have been", "go"], 0)])
L.film("Where have you been?", [
    H("نادي التعلّمِ الرابع: البلدانُ والأعلامُ والسفر.", "Countries", kick="Learning Club 4", sub="I've been to … / I went there …"),
    WORDS("اثنا عشرَ بلداً.", CTRY, title="Countries"),
    CHAT("لعبةُ وصفِ العَلَم.",
         [("👧", "It's got a white background and a big red circle."), ("👦", "Is it Japan? … Yes! Now me: black, white and green stripes and a red triangle.", True), ("👧", "Is it Jordan?"), ("👦", "Yes!", True)], title="Describe a flag"),
    SENT("التجربةُ بالمضارعِ التامّ، أمّا الوقتُ المحدّدُ فبالماضي البسيط.",
         [("I've been to Italy.", ["I've", "been"], "زرتُ إيطاليا (تجربة)", "🇮🇹"), ("I went there last month.", ["went", "last", "month"], "ذهبتُ الشهرَ الماضي (وقت)", "📅"), ("My dad's been to China. He went there a year ago.", ["'s", "been", "went", "ago"], "زارَ أبي الصين قبلَ سنة", "🇨🇳")], title="been / went",
         stop=QC("Mariam's been to India. She ___ there three months ago.", ["went", "'s been", "goes"], 0)),
    I("نستمعُ ونطابق: من ذهبَ إلى أين ومتى؟", "then", a="Where?", b="When?", items=[dict(e="🇲🇽", t="Imad: Mexico", k=0), dict(e="📅", t="two weeks ago", k=1), dict(e="🇪🇬", t="Dalia's dad: Egypt", k=0), dict(e="📅", t="last month", k=1)], title="Listen and match"),
    CHAT("حوار.",
         [("👦", "Where have you been?"), ("👧", "I've been to Morocco.", True), ("👦", "When did you go there?"), ("👧", "I went there in 2023.", True)], title="Where have you been?"),
])
L.life("صور السفر", [
    S("home", "girl", "Look at this photo! I've been to Egypt.", card=("🇪🇬", "I've been to Egypt.")),
    S("home", "boy", "When did you go there?", card=("📅", "When did you go?")),
    S("home", "girl", "We went there last summer. We saw the pyramids!", card=("🔺", "the pyramids")),
    S("home", "dad", "And I've been to Japan. I went there ten years ago.", stop=QC("When did the girl go to Egypt?", ["last summer", "ten years ago", "last week"], 0)),
    CAREER("teacher", "مين بيرتّب رحلات السفر؟ وكيل السفر: Have you been to Italy? You should go!", "amman-airport", "وكيلُ السفر"),
])
L.level(1, [
    QM("Match.", [(e, w) for e, w, m in CTRY[:6]]),
    QM("Match.", [(e, w) for e, w, m in CTRY[6:]]),
    QC("Hi, I'm Paco. I'm from M _ _ _ _ _.", ["Mexico", "Morocco", "Japan"], 0),
    QC("Tom and Joe are from C _ _ _ _ _.", ["Canada", "China", "Egypt"], 0),
])
L.level(2, [
    QC("Farid ___ to Morocco. He went there in 2020.", ["'s been", "'ve been"], 0),
    QC("Asma and Noura have been to Italy. They ___ there last month.", ["went", "'ve been"], 0),
    QC("I'm Hisham. I ___ to Portugal.", ["'ve been", "'s been"], 0),
    QC("We're Ali and Omar. We ___ to Canada.", ["'ve been", "'s been"], 0),
    QC("Sara's been to Jordan. She ___ there last year.", ["went", "'s been"], 0),
    QSAY("Have a dialogue. Say it:", [("🌍", "Where have you been?"), ("🇲🇽", "I've been to Mexico. I went there two weeks ago.")]),
])
L.level(3, [
    QWRITE("Write about two places you or your family have been to. Say when you went there.", ["I've been to …", "I went there …"], min=20,
           checks=[("been", r"\bbeen\b"), ("went", r"\bwent\b")], model="I've been to Egypt. I went there two years ago with my family. My uncle has been to Japan. He went there in 2022."),
])
L.quiz([QC("A red circle on a white flag = …", ["Japan", "Canada", "Italy"], 0), QC("Where have you been? — I've ___ to Brazil.", ["been", "went", "go"], 0), QC("When did you go? — I ___ there last year.", ["went", "'ve been", "go"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 8
L = B.lesson(8, "clil4-01-continents", "CLIL (Social Studies): how are the continents different?", "54–55",
             "Think: what do you know about the continents?; listen and read: continents are large areas of land separated by seas, oceans or mountains; seven continents (Asia, Africa, Europe, North America, South America, Australia, Antarctica); different numbers of countries (Asia 49, Africa 54, North America 23, South America 12); Asia is the largest, from tropical in the south to cold and dry in the north; tropical = hot and wet all year; Europe is mostly temperate (four seasons), some countries polar (cool summers, very cold snowy winters); Africa is warmer, the Sahara is the largest hot desert, arid = hot and dry, up to 50 °C, central Africa is tropical; check: look and write the continents. Let's practise: match polar, arid, tropical, temperate with their meanings; complete the fact file (North America: 23 countries, polar, temperate and tropical; South America: 12, temperate to tropical; Australia: 14, arid desert, tropical and temperate; Antarctica: no countries, polar); read and answer; show what you know: a poster about a continent with ten facts.",
             ["Names the seven continents", "Knows four climates: polar, temperate, tropical, arid", "Reads and completes a fact file about continents"])
L.big("قارّةٌ فيها 54 دولة، وأخرى ليس فيها دولةٌ واحدة! وصحراءُ تصلُ حرارتُها إلى خمسينَ درجة. كيف تختلفُ قارّاتُ العالمِ السبع؟", "earth-apollo17")
L.trial("Try first:", [QC("How many continents are there?", ["seven", "five", "nine"], 0)])
L.film("The seven continents", [
    H("درسُ اجتماعيّات بالإنجليزيّة: كيف تختلفُ القارّات؟", "How are the continents different?", kick="CLIL · Social Studies", sub="climates and countries"),
    P("القارّاتُ مساحاتٌ كبيرةٌ من اليابسة، تفصلُها البحارُ والمحيطاتُ والجبال.", "earth-apollo17", cap="Continents are large areas of land."),
    I("القارّاتُ السبع.", "words", items=[dict(e="🌏", w="Asia", m="آسيا"), dict(e="🌍", w="Africa", m="أفريقيا"), dict(e="🏰", w="Europe", m="أوروبا"), dict(e="🌎", w="North America", m="أمريكا الشماليّة"), dict(e="🌴", w="South America", m="أمريكا الجنوبيّة"), dict(e="🦘", w="Australia", m="أستراليا"), dict(e="🐧", w="Antarctica", m="القارّةُ القطبيّةُ الجنوبيّة")], title="Seven continents"),
    CMPE("عددُ الدولِ في كلِّ قارّة.", [("🌍", "Africa", 54), ("🌏", "Asia", 49), ("🌎", "North America", 23), ("🌴", "South America", 12)], ["many", "more", "the most"], title="How many countries?",
         stop=QC("Which continent has 54 countries?", ["Africa", "Asia", "South America"], 0)),
    I("أربعةُ مناخات.", "words", items=[dict(e="🧊", w="polar", m="قطبيّ: باردٌ جدّاً وثلجيّ"), dict(e="🍂", w="temperate", m="معتدل: أربعةُ فصول"), dict(e="🌧️", w="tropical", m="استوائيّ: حارٌّ وممطر"), dict(e="🏜️", w="arid", m="جافّ: حارٌّ وقليلُ المطر")], title="Climates"),
    TALE("الصحراءُ الكبرى في شمالِ أفريقيا أكبرُ صحراءَ حارّةٍ في العالم، وقد تصلُ حرارتُها إلى خمسينَ درجة.",
         "desert", [("☀️", 1150, 200, "glow", 1.4), ("🐪", 650, 520, "walk", 1.2), ("🌵", 950, 520, "sway", 0.9)], cap="an arid climate: hot and dry"),
    SL("وآسيا أكبرُ القارّات، فيها مناخاتٌ كثيرة.", ["Asia is the largest continent.", "It's tropical in the south", "and cold and dry in the north."], "Asia",
       stop=QC("A temperate climate has …", ["four seasons", "rain all year", "no rain"], 0)),
])
L.life("ملصق القارّة", [
    S("class", "girl", "Our poster is about Antarctica.", card=("🐧", "Antarctica")),
    S("class", "boy", "It has no countries and a polar climate. It's the coldest place on Earth!", card=("🧊", "polar")),
    S("class", "girl", "And penguins live there, but polar bears don't!", card=("🐻‍❄️", "no polar bears!")),
    S("class", "teacher", "Great facts! How many facts have you got?", stop=QC("What's the climate of Antarctica?", ["polar", "tropical", "arid"], 0)),
    CAREER("teacher", "مين بيدرس المناخ؟ عالِم المناخ: Africa is warmer than Europe.", "earth-apollo17", "عالِمُ المناخ"),
])
L.level(1, [
    QREAD("How are the continents different?", ["Continents are large areas of land on Earth, which are separated by seas, oceans or mountains. There are seven continents: Asia, Africa, Europe, North America, South America, Australia and Antarctica. Asia has 49 countries, Africa has 54, North America has 23, but South America only has 12.",
          "Asia is the largest continent. It has many different climates, from tropical in the south to cold and dry in the north. Tropical areas are hot and wet all year. Europe isn't tropical and mostly has a temperate climate: it has four seasons. Some countries in Europe have a polar climate, with cool summers and very cold winters.",
          "Africa is warmer than Europe. The Sahara Desert in North Africa is the largest hot desert in the world. It has an arid climate, which is hot and dry. Sometimes temperatures reach 50 °C! However, central Africa has a hot, wet tropical climate."],
          gloss=[("separated", "مفصولة"), ("climates", "مناخات"), ("tropical", "استوائيّ"), ("temperate", "معتدل"), ("polar", "قطبيّ"), ("arid", "جافّ")], src="Pupil's Book, Learning Club 4 (adapted)", prompt="Read the text. Tap the coloured words for their meaning."),
    QN("How many countries are there in Africa?", 54),
    QC("The largest continent is …", ["Asia", "Africa", "Europe"], 0),
    QC("The Sahara has an ___ climate.", ["arid", "polar", "temperate"], 0),
])
L.level(2, [
    QM("Read and match.", [("polar", "very, very cold, snowy winters"), ("arid", "hot and dry with very little rain"), ("tropical", "hot and rainy all year"), ("temperate", "four seasons")]),
    "Read the fact file and answer.",
    QN("How many countries are there in South America?", 12),
    QC("What are the three climates of Australia?", ["arid desert, tropical and temperate", "polar only", "tropical only"], 0),
    QN("How many countries are there in Antarctica?", 0),
    QC("Which continent has got 23 countries?", ["North America", "South America", "Australia"], 0),
    QC("What is the climate of Antarctica?", ["polar", "arid", "tropical"], 0),
])
L.level(3, [
    QWRITE("Make a poster about a continent: write five interesting facts about its countries, climate and landscape.", ["countries", "climate", "landscape"], min=35,
           model="Asia\n1 Asia is the largest continent.\n2 It has 49 countries, and Jordan is one of them.\n3 It has tropical, arid and polar climates.\n4 The highest mountain in the world, Mount Everest, is in Asia.\n5 The Dead Sea, the lowest place on land, is in Asia, too."),
])
L.quiz([QC("Hot and wet all year = …", ["tropical", "polar", "arid"], 0), QC("Europe mostly has a ___ climate.", ["temperate", "tropical", "arid"], 0), QC("Antarctica has … countries.", ["no", "12", "54"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 9
L = B.lesson(9, "fest-02-youth-heritage", "Festivals: Youth Service Day and World Heritage Day", "56–57",
             "Youth Service Day: in April we celebrate young people who help their own community and other communities; Carlos found out about a charity centre for old people and decided to volunteer (visits twice a week, talks and reads to the people, helps them write cards and letters, has become good friends with them); this year he's going to tell students about volunteering; true or false; how can you help in your community? (I can pick up litter, volunteer …); spider diagram of ways to help. World Heritage Day: on the 18th April every year we think about how to look after important archaeological sites and monuments; Sana's school made class posters about important sites like Petra; her community did a litter clean-up at a small archaeological site; it's a fun day but also serious, a day to feel grateful for Jordan; a short poem; answer the questions; what can you do at school? (make models of sites and monuments); presentation of activities.",
             ["Reads about volunteering on Youth Service Day", "Reads about World Heritage Day in Jordan", "Plans ways to help the community and look after heritage"])
L.big("يومانِ في شهرِ نيسان: يومٌ للشبابِ الذينَ يخدمونَ مجتمعَهم، ويومٌ للتراثِ العالميّ. وفي الأردنّ تراثٌ يحتاجُ من يحميه!", "petra-treasury")
L.trial("Try first:", [QC("A volunteer works …", ["to help people, without pay", "for a lot of money", "only at night"], 0)])
L.film("Helping and heritage", [
    H("مناسبتان: يومُ خدمةِ الشباب، ويومُ التراثِ العالميّ.", "Youth Service Day · World Heritage Day", kick="Festivals", sub="April"),
    TALE("كارلوس متطوّعٌ في مركزٍ خيريٍّ لكبارِ السنّ: I'm a volunteer.",
         "room", [("🧑", 600, 500, "pop", 1.2), ("👵", 850, 520, "pop", 1.1), ("📖", 720, 380, "float", 0.8), ("💌", 1050, 400, "float", 0.8)], cap="I love volunteering!"),
    SL("ماذا يفعلُ كارلوس في المركز؟", ["He visits twice a week.", "He talks and reads to the people.", "He helps them write cards and letters."], "Carlos the volunteer",
       stop=QC("How often does Carlos visit the centre?", ["twice a week", "every day", "once a year"], 0)),
    TREE("كيف نساعدُ مجتمعَنا؟ مخطّطٌ عنكبوتيّ.", ("Helping our community!", "🤝"), [("pick up litter", "🗑️", ["in the park"]), ("volunteer", "🙋", ["a charity centre"]), ("help neighbours", "🏠", ["carry shopping"])]),
    P("ويومُ التراثِ العالميّ في الثامنِ عشرَ من نيسان: نفكّرُ كيف نحمي مواقعَنا الأثريّة، مثلَ البتراء.", "petra-treasury", cap="World Heritage Day: 18th April"),
    SL("صفُّ سناء صنعَ ملصقات، ومجتمعُها نظّفَ موقعاً أثريّاً صغيراً.", ["We made class posters about sites like Petra.", "My community did a litter clean-up", "at a small archaeological site."], "Sana's school",
       stop=QC("What did Sana's community do?", ["a litter clean-up", "a football match", "a concert"], 0)),
    EPAGE("قصيدةُ سناء القصيرة.", ["We love our monuments,", "and historical places.", "They always put smiles", "on our faces!"], title="World Heritage Day", hl=["monuments", "places", "smiles"]),
])
L.life("حملة تنظيف", [
    S("park", "girl", "It's World Heritage Day! Let's clean the old site near our school.", card=("🏛️", "the old site")),
    S("park", "boy", "Good idea! I'll bring bags and gloves.", card=("🧤", "bags and gloves")),
    S("park", "girl", "And I'll make a poster: «Look after our heritage!»", card=("📜", "a poster")),
    S("park", "boy", "Helping our community is fun!", stop=QC("What will the boy bring?", ["bags and gloves", "a poster", "food"], 0)),
    CAREER("teacher", "مين بيحمي المواقع الأثريّة؟ عالِم الآثار: We must look after our heritage.", "jerash", "عالِمُ الآثار"),
])
L.level(1, [
    "Youth Service Day: true or false?",
    QTF("Youth Service Day celebrates old volunteers.", False),
    QTF("Carlos volunteers at a charity centre.", True),
    QTF("He doesn't like volunteering there.", False),
    QTF("He isn't going to celebrate Youth Service Day this year.", False),
])
L.level(2, [
    "World Heritage Day: answer the questions.",
    QC("When is World Heritage Day?", ["on the 18th April", "on the 1st January", "in December"], 0),
    QC("What do people think about on World Heritage Day?", ["how to look after important sites and monuments", "how to make money", "sport"], 0),
    QC("What did Sana's class make posters about?", ["important archaeological sites, like Petra", "animals", "food"], 0),
    QC("What does Sana say about Jordanian heritage?", ["It's a day to feel grateful for Jordan.", "It's boring.", "It's only for tourists."], 0),
    QSAY("How can you help? Say it:", [("🗑️", "I can pick up litter."), ("🏛️", "We can make models of important sites.")]),
])
L.level(3, [
    QWRITE("Make a spider diagram: write four ways you can help in your community.", ["four ways", "I can …"], min=16, checks=[("I can / We can", r"[IW]e? ?can|I can")],
           model="I can pick up litter in the park. I can read to younger children. We can plant trees at school. I can help my old neighbour with her shopping."),
    QWRITE("Plan activities for World Heritage Day at your school.", ["two or three activities"], min=20, model="We can make models of Petra and Jerash. We can write poems about our monuments. We can clean a small site near our town."),
])
L.quiz([QC("A person who helps without pay is a …", ["volunteer", "director", "chef"], 0), QC("World Heritage Day is in …", ["April", "June", "October"], 0), QC("Petra is an important … site.", ["archaeological", "shopping", "sports"], 0)])
L.save()
