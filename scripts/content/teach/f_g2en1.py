"""Grade 2 English, term 1: lesson films. Each lesson has its own story with the twins' family; the explanation is
spoken in Arabic (Jordanian), and only the English being taught is said in English. Every point of the lesson is
shown on the English inserts (life/EnInsert.tsx: words, sentences, chats) and the shared cards, sort, path and fork.
The book's song, readings, dialogues and tongue twisters are said and shown in the film, because after the film come
only the labs, the book's exercises, the games and the quiz (no text pages). In the story lessons the book's own story
is told again as a story of the twins (Atomic the cat, Robby and Gymbot keep their names); the questions about the
book's children make way for ours. Lines are kept short for Grade 2."""
from lib import F, Q, S
from f_g4sc1 import bins, choice, fill, match, order, tf
from f_g4en1 import CARDS, CH, FORK, PATH, QZ, SN, SORT, W, ep
from f_g4is1 import night

T = "grade2-english-t1/"


# ================================================================== unit 0
# ------------------------------------------------------------------ u0-01 hello: «أصحابُ الكتابِ الجديد»
# The new English book arrives in class. The teacher shows the friends of the English book, how to ask for a name and an
# age; Layan meets a new girl, Dana; the class counts from one to ten and Sami counts his apples for the break.
F(T + "u0-01-hello.json", "أصحابُ الكتابِ الجديد", [
    S("class", "teacher", "Hello, everyone! وصل كتاب الإنجليزي الجديد، وفيه أصحاب جداد رح نتعرّف عليهم.", p="teacher:wave", cam="wide", card=("📗", "Hello!")),
    S("class", "boy", "Hello, Miss! يلّا نفتحه! مين أوّل واحد فيه؟", p="boy:cheer"),
    CARDS("teacher", "وبكتاب الإنجليزي في أصحاب جداد: الببغاء Polly، و Bo، و Tom، و Laila، و Sami.",
          [("🦜", "Polly", "the parrot"), ("🧒", "Bo"), ("👦", "Tom"), ("👧", "Laila"), ("🧑", "Sami")], cols=5, title="our book friends", dur=14,
          stop=Q("🦜 Who is Polly?", ["a parrot", "a teacher"], 0, id="g2en1-hello-f1")),
    S("class", "girl", "مِس، Sami اسمه متل اسم أخوي!", p="girl:point"),
    SN("teacher", "لمّا بدنا نعرف اسم حدا منسأل: What's your name? والجواب: My name's … أو I'm …",
       [("What's your name?", ["What's", "name?"], "ما اسمُك؟", "❓"), ("My name's Laila.", ["My", "name's"], "اسمي ليلى.", "👧"),
        ("I'm Sami.", ["I'm"], "أنا سامي.", "👦")], title="What's your name?", dur=15,
       stop=Q("👦 What's your name?", ["My name's Sami.", "I'm seven."], 0, id="g2en1-hello-f2")),
    SN("teacher", "ومنسأل عن العمر: How old are you? يعني قدّيش عمرك؟ والجواب: I'm seven.",
       [("How old are you?", ["How", "old"], "كم عمرُك؟", "🎂"), ("I'm seven.", ["seven."], "عمري سبعُ سنوات.", "7️⃣")], title="How old are you?", dur=12),
    CH("girl", "ليان سلّمت على بنت جديدة بالصفّ وسألتها.",
       [("👧", "Hello! What's your name?", True), ("👧🏽", "My name's Dana."), ("👧", "How old are you?", True), ("👧🏽", "I'm seven."), ("👧", "I'm seven, too!", True)],
       title="Hello!", dur=18,
       stop=Q("How old is Dana?", ["seven", "ten"], 0, id="g2en1-hello-f3")),
    S("class", "boy", "Hi! I'm Sami. I'm seven, too! أنا وليان توأم.", p="boy:wave", card=("7️⃣", "I'm seven.")),
    W("teacher", "يلّا نعدّ للعشرة: one, two, three, four, five, six, seven, eight, nine, ten.",
      [("1️⃣", "one", "1"), ("2️⃣", "two", "2"), ("3️⃣", "three", "3"), ("4️⃣", "four", "4"), ("5️⃣", "five", "5"),
       ("6️⃣", "six", "6"), ("7️⃣", "seven", "7"), ("8️⃣", "eight", "8"), ("9️⃣", "nine", "9"), ("🔟", "ten", "10")], title="numbers 1–10", dur=24,
      stop=Q("🔟 is …", ["ten", "six"], 0, id="g2en1-hello-f4")),
    S("class", "boy", "مِس، معي تفّاح للفرصة. How many apples? يلّا نعدّ!", p="boy:hold", card=("🍎", "How many apples?")),
    S("class", "girl", "One, two, three, four, five, six, seven, eight! Eight apples!", p="girl:cheer", card=("🍎", "eight apples"),
      stop=Q("six, seven, ___", ["eight", "five"], 0, id="g2en1-hello-f5")),
    S("class", "teacher", "برافو! يلّا كل واحد يسأل اللي جنبه: What's your name? How old are you?", p="teacher:cheer", cam="wide"),
], practice=ep(add=[
    order("g2en1-hello-p1", "Count from one to five.", ["one", "two", "three", "four", "five"]),
    choice("g2en1-hello-p2", "How old are you?", ["I'm seven.", "I'm Dana."]),
]))


# ------------------------------------------------------------------ u0-02 colours: «علبةُ ألوانِ ليان»
# Layan's new box of ten crayons. Mum names the colours, the twins ask «What colour is it?» about their drawings,
# sing the rainbow song, and sort Dad's fruit and pictures by colour.
F(T + "u0-02-colours.json", "علبةُ ألوانِ ليان", [
    S("home", "girl", "ماما، شوفي علبة الألوان الجديدة! فيها عشر ألوان.", p="girl:hold", cam="wide", card=("🖍️", "ten colours")),
    S("home", "mom", "يلّا نتعلّم أسماءها بالإنجليزي، وبعدين نرسم.", p="mom:point"),
    W("mom", "red أحمر، orange برتقالي، yellow أصفر، green أخضر، blue أزرق، purple بنفسجي، pink زهري، black أسود، white أبيض، و brown بنّي.",
      [("🔴", "red", "أحمر"), ("🟠", "orange", "برتقاليّ"), ("🟡", "yellow", "أصفر"), ("🟢", "green", "أخضر"), ("🔵", "blue", "أزرق"),
       ("🟣", "purple", "بنفسجيّ"), ("🩷", "pink", "زهريّ"), ("⚫", "black", "أسود"), ("⚪", "white", "أبيض"), ("🟤", "brown", "بنّيّ")], title="colours", dur=26, set="home",
      stop=Q("🟠 is …", ["orange", "purple"], 0, id="g2en1-colours-f1")),
    S("home", "boy", "أنا رسمت ضفدع! بس كيف بسأل عن لونه؟", p="boy:think", card=("🐸", "?")),
    SN("mom", "منسأل: What colour is it? يعني شو لونه؟ والجواب: It's green. يعني أخضر.",
       [("What colour is it?", ["What", "colour"], "ما لونُه؟", "❓"), ("It's green.", ["green."], "إنّه أخضر.", "🐸"), ("It's yellow.", ["yellow."], "إنّه أصفر.", "☀️")],
       title="What colour is it?", dur=15, set="home",
       stop=Q("🐸 What colour is it?", ["It's green.", "It's red."], 0, id="g2en1-colours-f2")),
    S("home", "girl", "وأنا رسمت شمس: It's yellow! وبرتقالة: It's orange!", p="girl:cheer", card=[("☀️", "yellow"), ("🍊", "orange")]),
    S("home", "girl", "ورسمت قوس قزح بكل الألوان! ماما، غنّيلنا.", p="girl:hold", card=("🌈", "a rainbow")),
    SN("mom", "أغنية قوس قزح: Red and yellow, pink and green, purple, orange and blue!",
       [("Red and yellow, pink and green,", ["Red", "yellow,", "pink", "green,"], "", "🌈"), ("purple, orange and blue!", ["purple,", "orange", "blue!"], "", "🎨"),
        ("I can sing a rainbow, sing a rainbow,", ["sing"], "أستطيعُ أن أغنّيَ قوسَ قزح", "🎵"), ("you can too!", ["too!"], "وأنتَ تستطيعُ أيضاً!", "😊")],
       title="♪ I can sing a rainbow", dur=22, set="home"),
    SORT("mom", "بابا جاب فواكه، والتوأم صنّفوها مع الصور حسب لونها.",
         [("🔴", "red"), ("🔵", "blue"), ("🟣", "purple"), ("🩷", "pink")],
         [("🍎", "apple", 0), ("🌊", "sea", 1), ("🍇", "grapes", 2), ("🐷", "pig", 3), ("🍓", "strawberry", 0), ("🐳", "whale", 1)], title="What colour is it?", dur=20, set="home",
         stop=Q("🍇 What colour is it?", ["It's purple.", "It's black."], 0, id="g2en1-colours-f3")),
    S("home", "dad", "وهاي شوكولاتة إلكم: What colour is it?", p="dad:hold", card=("🍫", "What colour is it?")),
    S("home", "boy", "It's brown! وكيس الحليب: It's white!", p="boy:cheer", card=[("🍫", "brown"), ("🥛", "white")],
      stop=Q("🍫 What colour is it?", ["It's brown.", "It's pink."], 0, id="g2en1-colours-f4")),
], practice=ep(add=[
    fill("g2en1-colours-p1", "☀️ It's ___.", ["yellow", "blue"], prompt="Choose the word."),
    tf("g2en1-colours-p2", "🐸 The frog is green.", True),
]))


# ================================================================== unit 1
# ------------------------------------------------------------------ u1-01 inside toys: «دكّانُ الألعاب»
# The twins visit the toy shop. The seller names the ten inside toys, the twins ask «What's this?» and learn a / an,
# then the seller's secret workshop game: each toy hides under a cloth.
F(T + "u1-01-toys.json", "دكّانُ الألعاب", [
    S("shop", "seller", "أهلاً وسهلاً! Welcome to the toy shop!", p="seller:wave", cam="wide", card=("🧸", "the toy shop")),
    S("shop", "boy", "واو! ألعاب كثير! بس كيف بسأل عن اسم اللعبة بالإنجليزي؟", p="boy:think"),
    SN("seller", "منسأل: What's this? يعني شو هاد؟ والجواب: It's a car.",
       [("What's this?", ["What's", "this?"], "ما هذا؟", "❓"), ("It's a car.", ["It's", "a"], "إنّها سيّارة.", "🚗"), ("It's a plane.", ["a"], "إنّها طائرة.", "✈️")],
       title="What's this?", dur=14, set="shop"),
    W("seller", "ألعاب جوّا البيت: car سيّارة، plane طيّارة، puzzle أحجية، yoyo يويو، building set مكعّبات، doll دمية، action figure بطل، robot روبوت، teddy دبدوب، و dinosaur ديناصور.",
      [("🚗", "car", "سيّارة"), ("✈️", "plane", "طائرة"), ("🧩", "puzzle", "أحجية"), ("🪀", "yoyo", "يويو"), ("🧱", "building set", "مكعّباتُ بناء"),
       ("🪆", "doll", "دمية"), ("🦸", "action figure", "بطلٌ خارق"), ("🤖", "robot", "روبوت"), ("🧸", "teddy", "دبدوب"), ("🦖", "dinosaur", "ديناصور")],
      title="inside toys", dur=28, set="shop",
      stop=Q("✈️ What's this?", ["It's a plane.", "It's a car."], 0, id="g2en1-toy1-f1")),
    S("shop", "girl", "What's this? إشي أخضر وكبير!", p="girl:point", card=("🦖", "What's this?")),
    S("shop", "seller", "It's a dinosaur! Roar!", p="seller:cheer", card=("🦖", "It's a dinosaur.")),
    S("shop", "boy", "وهاد البطل؟ It's a action figure?", p="boy:hold", card=("🦸", "It's a action figure?")),
    SN("seller", "قرّبت! لمّا الكلمة بتبلّش بصوت متل a أو e منقول an: It's an action figure.",
       [("It's a robot.", ["a"], "إنّه روبوت.", "🤖"), ("It's an action figure.", ["an"], "إنّه بطلٌ خارق.", "🦸")], title="a / an", dur=14, set="shop",
       stop=Q("🦸 It's ___ action figure.", ["an", "a"], 0, id="g2en1-toy1-f2")),
    S("shop", "seller", "وعنّا لعبة: The secret workshop! كل لعبة تحت قماشة. خمّنوا: What's this?", p="seller:hold", card=("🎁", "What's this?")),
    S("shop", "girl", "سحبت القماشة… It's a robot!", p="girl:cheer", card=("🤖", "It's a robot!")),
    S("shop", "boy", "ودوري! What's this? It's a yoyo!", p="boy:cheer", card=("🪀", "It's a yoyo!"),
      stop=Q("🪀 What's this?", ["It's a yoyo.", "It's a puzzle."], 0, id="g2en1-toy1-f3")),
    S("shop", "girl", "أنا بختار teddy، وسامي بيختار building set!", p="girl:hold", cam="wide", card=[("🧸", "teddy"), ("🧱", "building set")],
      stop=Q("🧸 It's a …", ["teddy", "doll"], 0, id="g2en1-toy1-f4")),
], practice=ep(add=[
    fill("g2en1-toy1-p1", "🤖 It's ___ robot.", ["a", "an"], prompt="Choose the word."),
    choice("g2en1-toy1-p2", "🧱 What's this?", ["It's a building set.", "It's a doll."]),
]))


# ------------------------------------------------------------------ u1-02 outside toys: «لعبةُ التخمين في الحديقة»
# At the park Dad hides a present behind his back: Sami guesses with «Is it a …?» until «Yes, it is!» (a new
# scooter). Then the twins sort the toys we play with inside and outside.
F(T + "u1-02-outside.json", "لعبةُ التخمين في الحديقة", [
    S("park", "dad", "يوم حلو! Let's play outside!", p="dad:point", cam="wide", card=("🌳", "outside")),
    W("dad", "ألعاب برّا البيت: kite طيّارة ورق، bike بسكليت، slide زحليقة، ball طابة، scooter سكوتر، و swing مرجوحة.",
      [("🪁", "kite", "طائرةٌ ورقيّة"), ("🚲", "bike", "درّاجة"), ("🛝", "slide", "زحليقة"), ("⚽", "ball", "كرة"), ("🛴", "scooter", "سكوتر"), ("🌳", "swing", "أرجوحة")],
      title="outside toys", dur=18, set="park",
      stop=Q("🛴 What's this?", ["scooter", "slide"], 0, id="g2en1-toy2-f1")),
    S("park", "boy", "بابا، شو مخبّي ورا ظهرك؟", p="boy:point"),
    S("park", "dad", "خمّن! بس اسأل بالإنجليزي: Is it a …?", p="dad:think", card=("🎁", "Is it a …?")),
    SN("dad", "منسأل: Is it a ball? يعني هاي طابة؟ إذا آه منقول: Yes, it is. وإذا لا: No, it isn't.",
       [("Is it a ball?", ["Is", "it"], "هل هي كرة؟", "❓"), ("Yes, it is.", ["Yes,"], "نعم، هي.", "✅"), ("No, it isn't.", ["No,", "isn't."], "لا، ليست.", "❌")],
       title="Is it a …?", dur=15, set="park"),
    CH("boy", "سامي بلّش يخمّن.",
       [("👦", "Is it a ball?", True), ("👨", "No, it isn't."), ("👦", "Is it a kite?", True), ("👨", "No, it isn't."), ("👦", "Is it a scooter?", True), ("👨", "Yes, it is!")],
       dur=18, set="park",
       stop=Q("🛴 Is it a kite?", ["No, it isn't.", "Yes, it is."], 0, id="g2en1-toy2-f2")),
    S("park", "boy", "سكوتر جديد إلي! شكراً بابا!", p="boy:cheer", card=("🛴", "It's a scooter!")),
    S("park", "girl", "دوري! سكّرت عيوني… سامي، Is it a slide?", p="girl:think"),
    S("park", "boy", "Yes, it is! يلّا نتزحلق!", p="boy:cheer", card=("🛝", "Yes, it is."),
      stop=Q("🛝 Is it a slide?", ["Yes, it is.", "No, it isn't."], 0, id="g2en1-toy2-f3")),
    S("park", "girl", "بابا، ليش ما جبنا الـ puzzle معنا؟", p="girl:point"),
    SORT("dad", "لأنّه في ألعاب منلعبها جوّا البيت: inside، وألعاب برّا: outside.",
         [("🏠", "inside"), ("🌳", "outside")],
         [("🧩", "puzzle", 0), ("🪁", "kite", 1), ("🪆", "doll", 0), ("🚲", "bike", 1), ("🤖", "robot", 0), ("🛝", "slide", 1), ("🧸", "teddy", 0), ("🛴", "scooter", 1)],
         title="inside or outside?", dur=20, set="park",
         stop=Q("🧩 A puzzle is an … toy.", ["inside", "outside"], 0, id="g2en1-toy2-f4")),
    S("park", "boy", "Inside toys للبيت، و outside toys للحديقة! يلّا عالمرجوحة!", p="boy:cheer", cam="wide", card=[("🏠", "inside"), ("🌳", "outside")]),
], practice=ep(add=[
    bins("g2en1-toy2-p1", "Inside or outside?", [("🏠", "inside"), ("🌳", "outside")], [("🧸", "teddy", 0), ("🛝", "slide", 1), ("🦖", "dinosaur", 0), ("⚽", "ball", 1)]),
    tf("g2en1-toy2-p2", "🛴 A scooter is an inside toy.", False),
]))


# ------------------------------------------------------------------ u1-03 story «The secret workshop»: «ورشةُ روبي السرّيّة»
# At Granny's on Friday the twins find a small green door: a secret workshop full of toys, and the robot Robby, who
# makes a plane for Layan and a car for Sami. Share your toys! The next day Dad takes them to the Children's Museum.
F(T + "u1-03-story.json", "ورشةُ روبي السرّيّة", [
    S("home", "girl", "سامي، شوف! باب أخضر صغير ورا الخزانة! What's this?", p="girl:point", cam="wide", card=("🚪", "a small green door")),
    S("home", "boy", "يلّا نفتحه!… Wow! It's a secret workshop!", p="boy:cheer", card=("🛠️", "a secret workshop")),
    S("home", "girl", "Look! Toys everywhere! ألعاب بكل مكان. Is it a robot?", p="girl:point", card=[("🤖", "robot"), ("🚗", "car"), ("✈️", "plane")]),
    S("home", "boy", "Yes, it is! وشوفي… الروبوت تحرّك!", p="boy:point", card=("🤖", "Yes, it is!")),
    CH("girl", "الروبوت حكى معهم.",
       [("🤖", "Hello! I'm Robby."), ("👧", "Hello, Robby!", True), ("🤖", "A plane for Layan… and a car for Sami!"), ("👦", "Thank you, Robby!", True)],
       title="Robby", dur=16, set="home",
       stop=Q("🤖 Who is Robby?", ["a robot", "a dinosaur"], 0, id="g2en1-toy3-f1")),
    SN("mom", "ماما سمعت الصوت وإجت: Robby makes a plane for Layan and a car for Sami.",
       [("Robby makes a plane for Layan.", ["plane"], "روبي يصنعُ طائرةً لِليان.", "✈️"), ("And a car for Sami.", ["car"], "وسيّارةً لِسامي.", "🚗")], dur=12, set="home",
       stop=Q("Robby makes a car for …", ["Sami", "Layan"], 0, id="g2en1-toy3-f2")),
    S("home", "girl", "سامي، خلّينا نلعب فيهم مع أصحابنا: Let's share our toys with our friends!", p="girl:hold", card=("🤝", "Let's share our toys!")),
    S("home", "mom", "صح! اللعب مع بعض أحلى. Share your toys!", p="mom:cheer", card=("🤝", "Share your toys!"),
      stop=Q("Your friend has got no toys. You say …", ["Let's share my toys!", "No! My toys!"], 0, id="g2en1-toy3-f3")),
    S("street", "dad", "وتاني يوم أخدتكم على متحف الأطفال: The Children's Museum in Amman!", p="dad:point", cam="wide", card=("🏛️", "The Children's Museum"),
      stop=Q("🏛️ Where is the Children's Museum?", ["in Amman", "in Aqaba"], 0, id="g2en1-toy3-f4")),
    CARDS("dad", "بالمتحف: You can climb the climbing wall، و play with puppets، و You can learn and play!",
          [("🧗", "climb the climbing wall"), ("🧸", "play with puppets"), ("📚", "learn and play")], cols=3, title="The Children's Museum", dur=15, set="street"),
    S("street", "girl", "You can learn and play! وأنا تسلّقت الحيط لفوق!", p="girl:cheer", cam="wide", card=("🧗", "the climbing wall")),
], practice=ep(fix=[("أهلاً! Tom و Laila لقوا باب سرّي.", "أهلاً! ليان وسامي لقوا باب سرّي."), ("Robby makes a … for Laila.", "Robby makes a … for Layan.")],
    add=[
    choice("g2en1-toy3-p1", "Robby makes a … for Layan.", ["plane", "kite"]),
    tf("g2en1-toy3-p2", "We share our toys with our friends.", True),
], drop=["g2en1-toy3-laila"],
   qdrop=["g2en1-toy3-quiz-3"],
   qadd=[QZ("g2en1-toy3-qz6", "Robby makes a car for …", ["Sami", "Layan"])]))


# ------------------------------------------------------------------ u1-04 English in action, i-e, a-e: «سكوترُ عمر»
# In the street the neighbours' boy Omar has a new scooter; Layan asks politely to play with it. Next day in class:
# the long sounds i-e and a-e, a sorting game and the tongue twister.
F(T + "u1-04-phonics.json", "سكوترُ عمر", [
    S("street", "boy", "ليان، شوفي! جارنا عمر معه لعبة جديدة.", p="boy:point", cam="wide", card=("🧒", "Omar")),
    S("street", "girl", "بدّي أسأله شو هي، بس بأدب.", p="girl:think"),
    CH("girl", "منبلّش بـ Excuse me يعني لو سمحت.",
       [("👧", "Excuse me. What's this?", True), ("🧒", "It's my new scooter."), ("👧", "Can I play with it, please?", True), ("🧒", "Yes, here you are!"), ("👧", "Thank you!", True)],
       title="English in action", dur=20, set="street",
       stop=Q("You want to ask Omar. You start with …", ["Excuse me.", "Goodbye."], 0, id="g2en1-toy4-f1")),
    SN("dad", "Can I play with it, please? يعني بقدر ألعب فيه لو سمحت؟ و Here you are يعني تفضّل.",
       [("Can I play with it, please?", ["Can", "please?"], "هل أستطيعُ أن ألعبَ بها، من فضلك؟", "🙏"), ("Yes, here you are!", ["here", "you", "are!"], "نعم، تفضّلي!", "🛴")],
       dur=13, set="street"),
    FORK("dad", "شو منحكي لمّا بدنا نلعب بلعبة صاحبنا؟", "Polite ✅", "Not polite ❌",
         [("🙋", "Excuse me."), ("🙏", "Can I play with it, please?"), ("😊", "Thank you!")], [("😠", "Give me that!")], dur=14, set="street",
         stop=Q("🛴 Omar has got a new scooter. You say …", ["Can I play with it, please?", "Give me that!"], 0, id="g2en1-toy4-f2")),
    S("class", "teacher", "اليوم منلعب بالأصوات! لمّا يجي e بآخر الكلمة، الحرف اللي قبله بيطوّل صوته.", p="teacher:point", cam="wide", card=("🔤", "i-e  a-e")),
    W("teacher", "صوت i-e: five, bike, kite, nine. وصوت a-e: cake, plane, game.",
      [("5️⃣", "five", "i-e"), ("🚲", "bike", "i-e"), ("🪁", "kite", "i-e"), ("9️⃣", "nine", "i-e"), ("🎂", "cake", "a-e"), ("✈️", "plane", "a-e"), ("🎲", "game", "a-e")],
      title="i-e · a-e", dur=20),
    S("class", "boy", "مِس! kite و bike متل five: i-e! وسكوتر عمر… لا، هاي ما فيها!", p="boy:cheer", card=[("🪁", "kite"), ("🚲", "bike")]),
    SORT("teacher", "يلّا نسمع الصوت بنصّ الكلمة: i-e ولّا a-e؟",
         [("🔤", "i-e"), ("🔡", "a-e")],
         [("5️⃣", "five", 0), ("🎂", "cake", 1), ("🚲", "bike", 0), ("✈️", "plane", 1), ("🪁", "kite", 0), ("🎲", "game", 1), ("9️⃣", "nine", 0)], title="i-e or a-e?", dur=20,
         stop=Q("🎲 game has the sound …", ["a-e", "i-e"], 0, id="g2en1-toy4-f3")),
    SN("teacher", "وجملة سريعة: I've got nine cakes, five bikes and a plane!",
       [("I've got nine cakes,", ["nine", "cakes,"], "", "🎂"), ("five bikes and a plane!", ["five", "bikes", "plane!"], "", "✈️")], title="tongue twister", dur=12,
       stop=Q("9️⃣ nine has the sound …", ["i-e", "a-e"], 0, id="g2en1-toy4-f4")),
    S("class", "girl", "I've got nine cakes, five bikes and a plane! قلتها بسرعة!", p="girl:cheer"),
    S("class", "teacher", "برافو! وتذكّروا: Excuse me و please لمّا بدّكم تلعبوا بلعبة صاحبكم.", p="teacher:cheer", cam="wide"),
], practice=ep(add=[
    bins("g2en1-toy4-p1", "i-e or a-e?", [("🔤", "i-e"), ("🔡", "a-e")], [("🪁", "kite", 0), ("✈️", "plane", 1), ("9️⃣", "nine", 0), ("🎂", "cake", 1)]),
    fill("g2en1-toy4-p2", "Can I play with it, ___?", ["please", "goodbye"], prompt="Choose the word."),
]))


# ================================================================== unit 2
# ------------------------------------------------------------------ u2-01 school things: «دكّانُ القرطاسيّة»
# Before school the twins buy their school things: the ten words, This is my … for one thing and These are my … for
# many (scissors are always «these»). At home Layan packs her purple pencil case.
F(T + "u2-01-things.json", "دكّانُ القرطاسيّة", [
    S("shop", "seller", "أهلاً! المدرسة قرّبت، وعنّا كل أغراض المدرسة.", p="seller:wave", cam="wide", card=("🏪", "school things")),
    S("shop", "girl", "بدّي أعبّي شنطتي! بس شو أسماءهم بالإنجليزي؟", p="girl:think"),
    W("seller", "bag شنطة، book كتاب، pencil case مقلمة، pen قلم حبر، pencil قلم رصاص، crayon لون، ruler مسطرة، pencil sharpener برّاية، eraser محّاية، و scissors مقصّ.",
      [("🎒", "bag", "حقيبة"), ("📘", "book", "كتاب"), ("👝", "pencil case", "مقلمة"), ("🖊️", "pen", "قلمُ حبر"), ("✏️", "pencil", "قلمُ رصاص"),
       ("🖍️", "crayon", "قلمُ تلوين"), ("📏", "ruler", "مسطرة"), ("🔧", "pencil sharpener", "مبراة"), ("🧽", "eraser", "ممحاة"), ("✂️", "scissors", "مقصّ")],
      title="school things", dur=28, set="shop",
      stop=Q("📏 What's this?", ["ruler", "eraser"], 0, id="g2en1-sch1-f1")),
    S("shop", "boy", "أنا اشتريت مسطرة: This is my ruler!", p="boy:hold", card=("📏", "This is my ruler.")),
    S("shop", "girl", "وأنا اشتريت ألوان كثير: These are my crayons!", p="girl:cheer", card=("🖍️", "These are my crayons.")),
    SN("seller", "لإشي واحد منقول This is my، ولأكثر من واحد منقول These are my.",
       [("This is my pencil.", ["This", "is"], "هذا قلمي.", "✏️"), ("These are my crayons.", ["These", "are"], "هذه ألواني.", "🖍️")],
       title="This is / These are", dur=14, set="shop",
       stop=Q("📘 ___ is my book.", ["This", "These"], 0, id="g2en1-sch1-f2")),
    S("shop", "boy", "بس المقصّ واحد! ليش منقول These are؟", p="boy:think", card=("✂️", "?")),
    S("shop", "seller", "كلمة scissors دايماً جمع، لأنّ المقصّ إله جزئين: These are my scissors.", p="seller:point", card=("✂️", "These are my scissors."),
      stop=Q("✂️ These are my …", ["scissors", "ruler"], 0, id="g2en1-sch1-f3")),
    SORT("seller", "يلّا نصنّف: إشي واحد ولّا أكثر؟",
         [("☝️", "This is my …"), ("🖐️", "These are my …")],
         [("🎒", "bag", 0), ("🖊️🖊️", "pens", 1), ("📏", "ruler", 0), ("🖍️🖍️🖍️", "crayons", 1), ("📘", "book", 0), ("✂️", "scissors", 1)], title="one or many?", dur=18, set="shop"),
    S("home", "girl", "بالبيت رتّبت شنطتي: This is my pencil case. It's purple!", p="girl:hold", cam="wide", card=("👝", "It's purple!")),
    S("home", "mom", "And what's this, Sami?", p="mom:point"),
    S("home", "boy", "It's my pencil sharpener! وهاي: This is my eraser.", p="boy:hold", card=[("🔧", "pencil sharpener"), ("🧽", "eraser")],
      stop=Q("🧽 This is my …", ["eraser", "pen"], 0, id="g2en1-sch1-f4")),
], practice=ep(add=[
    fill("g2en1-sch1-p1", "✏️ ___ is my pencil.", ["This", "These"], prompt="Choose the word."),
    tf("g2en1-sch1-p2", "✂️ We say: These are my scissors.", True),
]))


# ------------------------------------------------------------------ u2-02 in, on, under: «وينِ الدبدوب؟»
# The teacher hides a teddy in the classroom: the classroom furniture, Where's the …? It's in / on / under the …, the
# twins search and hide a ball, then everyone follows the teacher's «Put the …» instructions.
F(T + "u2-02-where.json", "وينِ الدبدوب؟", [
    S("class", "teacher", "Good morning! خبّيت الدبدوب بالصفّ. Where's the teddy?", p="teacher:hold", cam="wide", card=("🧸", "Where's the teddy?")),
    W("teacher", "أوّل إشي أغراض الصفّ: cupboard خزانة، table طاولة، shelf رفّ، chair كرسي، computer كمبيوتر، و desk مكتب.",
      [("🗄️", "cupboard", "خزانة"), ("🪵", "table", "طاولة"), ("📚", "shelf", "رفّ"), ("🪑", "chair", "كرسيّ"), ("💻", "computer", "حاسوب"), ("🧑‍🏫", "desk", "مكتب")],
      title="in the classroom", dur=18,
      stop=Q("🗄️ What's this?", ["cupboard", "shelf"], 0, id="g2en1-sch2-f1")),
    SN("teacher", "منسأل: Where's the teddy? يعني وين؟ والجواب: in جوّا، on فوق، under تحت.",
       [("Where's the teddy?", ["Where's"], "أين الدبدوب؟", "❓"), ("It's in the bag.", ["in"], "إنّه في الحقيبة.", "🎒"),
        ("It's on the table.", ["on"], "إنّه على الطاولة.", "⬆️"), ("It's under the chair.", ["under"], "إنّه تحتَ الكرسيّ.", "⬇️")],
       title="in · on · under", dur=20,
       stop=Q("⬇️ is …", ["under", "on"], 0, id="g2en1-sch2-f2")),
    CH("girl", "ليان وسامي بلّشوا يدوّروا ويسألوا.",
       [("👧", "Is it in the cupboard?", True), ("👩‍🏫", "No, it isn't."), ("👦", "Is it under the desk?", True), ("👩‍🏫", "No, it isn't."), ("👧", "Look! It's on the shelf!", True)],
       dur=18),
    S("class", "girl", "لقيته! The teddy is on the shelf!", p="girl:cheer", card=("🧸", "It's on the shelf."),
      stop=Q("Where's the teddy?", ["It's on the shelf.", "It's in the bag."], 0, id="g2en1-sch2-f3")),
    S("class", "boy", "دوري أخبّي! خبّيت الطابة…", p="boy:hold"),
    S("class", "girl", "Where's the ball? Is it in the bag?", p="girl:think"),
    S("class", "boy", "No, it isn't! It's under the table!", p="boy:cheer", card=("⚽", "It's under the table.")),
    S("class", "teacher", "وهلّق اسمعوا كلامي، وحطّوا كل إشي بمكانه.", p="teacher:point", cam="wide"),
    PATH("teacher", "Put the book on the shelf. Put the pencil in the pencil case. Put the ruler in the cupboard. Put the teddy on the chair. Put the crayon in the bag.",
         [("📚", "book → on the shelf"), ("✏️", "pencil → in the pencil case"), ("📏", "ruler → in the cupboard"), ("🧸", "teddy → on the chair"), ("🖍️", "crayon → in the bag")],
         title="Put the …", dur=22,
         stop=Q("📏 Put the ruler ___ the cupboard.", ["in", "under"], 0, id="g2en1-sch2-f4")),
    S("class", "teacher", "برافو! كل إشي رجع لمكانه. وقلمي؟ Where's my pen? It's on the desk!", p="teacher:cheer", card=("🖊️", "It's on the desk.")),
], practice=ep(add=[
    fill("g2en1-sch2-p1", "⚽ The ball is ___ the table. ⬇️", ["under", "on"], prompt="Choose the word."),
    choice("g2en1-sch2-p2", "🧸 on 🪑 Where's the teddy?", ["It's on the chair.", "It's in the bag."]),
]))


# ------------------------------------------------------------------ u2-03 story «The computer»: «أتوميك والكمبيوتر»
# Atomic, the school cat, gets into the twins' classroom: on the desk, on the computer («Hello, Atomic!»), then
# scared under the table. Be careful with things at school. Then the teacher shows photos of a school in Madaba.
F(T + "u2-03-story.json", "أتوميك والكمبيوتر", [
    S("class", "girl", "مِس! Look! قطّة بالصفّ! Atomic the cat is in the classroom!", p="girl:point", cam="wide", card=("🐱", "Atomic the cat")),
    S("class", "teacher", "هاي Atomic، قطّة المدرسة. ششش، شو رح تعمل؟", p="teacher:think"),
    S("class", "boy", "Jump! نطّت على المكتب! Where's Atomic? He's on the desk!", p="boy:point", card=("🐱", "He's on the desk!"),
      stop=Q("Where's Atomic?", ["on the desk", "in the bag"], 0, id="g2en1-sch3-f1")),
    S("class", "girl", "Oh no! قعد على الكمبيوتر!", p="girl:think", card=("💻", "Oh no!")),
    S("class", "teacher", "والكمبيوتر حكى: Hello, Atomic!", p="teacher:point", card=("💻", "Hello, Atomic!")),
    S("class", "boy", "Atomic خاف ونطّ تحت الطاولة! He's scared!", p="boy:point", card=("🐱", "He's under the table!"),
      stop=Q("Atomic is scared. Where is he now?", ["under the table", "on the shelf"], 0, id="g2en1-sch3-f2")),
    S("class", "boy", "ههههه! It's OK, Atomic!", p="boy:cheer"),
    SN("teacher", "يلّا نحكي القصّة بالإنجليزي.",
       [("Atomic the cat is in the classroom.", ["in"], "", "🐱"), ("He jumps on the desk.", ["on"], "", "🪑"),
        ("He sits on the computer. Oh no!", ["on"], "", "💻"), ("He jumps under the table. He's scared!", ["under"], "", "😱")], title="The computer", dur=20),
    SN("teacher", "والعبرة: لازم ننتبه على أغراض المدرسة. Let's be careful with the computer!",
       [("Let's be careful with the computer!", ["careful"], "لنكنْ حذرين معَ الحاسوب!", "💻"), ("Be careful with things at school.", ["careful"], "كنْ حذراً معَ أشياءِ المدرسة.", "🏫")],
       dur=12,
       stop=Q("You see the computer at school. You …", ["are careful with it.", "jump on it."], 0, id="g2en1-sch3-f3")),
    S("class", "teacher", "وهلّق صور من مدرسة بمادبا: My school in Madaba.", p="teacher:hold", cam="wide", card=("🏫", "My school in Madaba")),
    PATH("teacher", "This is the playground الملعب. This is the library المكتبة. This is my classroom and my teacher. This is the hall القاعة.",
         [("🛝", "the playground"), ("📚", "the library"), ("🧑‍🏫", "my classroom and my teacher"), ("🏛️", "the hall")], title="My school in Madaba", dur=18,
         stop=Q("📚 This is the …", ["library", "playground"], 0, id="g2en1-sch3-f4")),
    S("class", "girl", "ومدرستنا فيها playground و library كمان! يلّا نوصّل Atomic عالملعب.", p="girl:cheer", cam="wide"),
], practice=ep(add=[
    tf("g2en1-sch3-p1", "Sami laughs: It's OK, Atomic!", True),
    choice("g2en1-sch3-p2", "🏛️ This is the …", ["hall", "library"]),
    tf("g2en1-sch3-p3", "🏫 The school in the photos is in Madaba.", True),
], drop=["g2en1-sch3-madaba"]))


# ------------------------------------------------------------------ u2-04 borrowing, sh and ch: «القلمُ المستعار»
# Sami's pencil breaks during homework; he borrows Dad's politely. Mum sends them to the shop for cheese: shop,
# shelf, cheese. In class: sh and ch, sorting and the tongue twister.
F(T + "u2-04-phonics.json", "القلمُ المستعار", [
    S("home", "boy", "يا ويلي، قلمي انكسر! والواجب لسّا ما خلص.", p="boy:think", cam="wide", card=("✏️", "Oh no!")),
    S("home", "boy", "في قلم عالطاولة جنب بابا. بس لازم أستأذن.", p="boy:point"),
    CH("boy", "سامي حكى مع بابا بأدب.",
       [("👦", "Excuse me. Is this your pencil?", True), ("👨", "Yes, it is."), ("👦", "Can I borrow it, please?", True), ("👨", "Yes. Here you are."), ("👦", "Thank you!", True)],
       title="English in action", dur=20, set="home",
       stop=Q("✏️ You need a pencil. You say …", ["Can I borrow it, please?", "It's my pencil!"], 0, id="g2en1-sch4-f1")),
    SN("dad", "Can I borrow it? يعني بقدر أستعيره؟ و Here you are يعني تفضّل.",
       [("Is this your pencil?", ["your"], "هل هذا قلمُك؟", "✏️"), ("Can I borrow it, please?", ["borrow", "please?"], "هل أستطيعُ أن أستعيرَه، من فضلك؟", "🙏"),
        ("Yes. Here you are.", ["Here", "you", "are."], "نعم. تفضّل.", "🤲")], dur=15, set="home",
       stop=Q("Dad gives Sami the pencil. Dad says …", ["Here you are.", "Goodbye."], 0, id="g2en1-sch4-f2")),
    S("home", "mom", "خلصتوا؟ يلّا عالدكّان جيبوا جبنة!", p="mom:point"),
    S("shop", "seller", "أهلاً! The cheese is on the shelf.", p="seller:wave", cam="wide", card=("🧀", "cheese")),
    S("shop", "girl", "shop، shelf، cheese… في أصوات حلوة هون!", p="girl:think", card=[("🏪", "shop"), ("📚", "shelf"), ("🧀", "cheese")]),
    W("teacher", "تاني يوم بالصفّ: صوت sh متل «ش»: shelf, shop, ship. وصوت ch متل «تش»: chair, chick, cheese.",
      [("📚", "shelf", "sh"), ("🏪", "shop", "sh"), ("🚢", "ship", "sh"), ("🪑", "chair", "ch"), ("🐥", "chick", "ch"), ("🧀", "cheese", "ch")], title="sh · ch", dur=20),
    SORT("teacher", "يلّا نسمع أوّل صوت: sh ولّا ch؟",
         [("🤫", "sh"), ("🚂", "ch")],
         [("📚", "shelf", 0), ("🪑", "chair", 1), ("🏪", "shop", 0), ("🐥", "chick", 1), ("🚢", "ship", 0), ("🧀", "cheese", 1), ("🐑", "sheep", 0)], title="sh or ch?", dur=20,
         stop=Q("🚢 ship starts with …", ["sh", "ch"], 0, id="g2en1-sch4-f3")),
    SN("teacher", "وجملة سريعة: A shelf in a shop and a chick on a chair!",
       [("A shelf in a shop", ["shelf", "shop"], "", "🏪"), ("and a chick on a chair!", ["chick", "chair!"], "", "🐥")], title="tongue twister", dur=12,
       stop=Q("🧀 cheese starts with …", ["ch", "sh"], 0, id="g2en1-sch4-f4")),
    S("class", "girl", "A shelf in a shop and a chick on a chair!", p="girl:cheer", cam="wide"),
], practice=ep(add=[
    bins("g2en1-sch4-p1", "sh or ch?", [("🤫", "sh"), ("🚂", "ch")], [("🐑", "sheep", 0), ("🪑", "chair", 1), ("🚢", "ship", 0), ("🧀", "cheese", 1)]),
    order("g2en1-sch4-p2", "Put the talk in order.", ["Excuse me. Is this your pencil?", "Yes, it is.", "Can I borrow it, please?", "Yes. Here you are.", "Thank you!"]),
]))


# ================================================================== unit 3
# ------------------------------------------------------------------ u3-01 body: «روبوتُ الكرتون»
# The twins build a cardboard robot like Gymbot with Dad, naming each body part as they stick it on; then Mum has
# them count their own: I've got one head, two arms, ten fingers.
F(T + "u3-01-body.json", "روبوتُ الكرتون", [
    S("home", "boy", "بابا! جبت كراتين. بدّي أعمل روبوت متل Gymbot!", p="boy:hold", cam="wide", card=("📦", "boxes")),
    S("home", "dad", "فكرة حلوة! وكل ما نركّب جزء منقول اسمه بالإنجليزي.", p="dad:cheer"),
    W("dad", "head راس، face وجه، tummy بطن، arms إيدين، hands كفوف، fingers أصابع، legs إجرين، knees ركب، feet أقدام، و toes أصابع الإجرين.",
      [("🙂", "head", "رأس"), ("😊", "face", "وجه"), ("🫃", "tummy", "بطن"), ("💪", "arms", "ذراعان"), ("✋", "hands", "يدان"),
       ("🖐️", "fingers", "أصابعُ اليدين"), ("🦵", "legs", "ساقان"), ("🦵", "knees", "ركبتان"), ("🦶", "feet", "قدمان"), ("🦶", "toes", "أصابعُ القدمين")],
      title="my body", dur=28, set="home",
      stop=Q("🫃 What's this?", ["tummy", "face"], 0, id="g2en1-body1-f1")),
    S("home", "girl", "حطّينا الراس: Gymbot has got a head. ووجهه بيضحك!", p="girl:hold", card=[("🙂", "a head"), ("😊", "a face")]),
    S("home", "boy", "He's got two arms and two hands!", p="boy:cheer", card=[("💪", "two arms"), ("✋", "two hands")]),
    S("home", "girl", "وعشر أصابع: He's got ten fingers!", p="girl:point", card=("🖐️", "ten fingers"),
      stop=Q("💪 Gymbot has got two …", ["arms", "heads"], 0, id="g2en1-body1-f2")),
    S("home", "dad", "Two legs, two knees, two feet… و ten toes!", p="dad:point", card=[("🦵", "two legs"), ("🦶", "two feet")]),
    S("home", "mom", "وإنتو كمان! كل واحد يحكي شو عنده: I've got …", p="mom:point"),
    SN("mom", "I've got يعني عندي: I've got one head. I've got two arms. I've got ten fingers.",
       [("I've got one head.", ["I've", "got", "one"], "لديَّ رأسٌ واحد.", "🙂"), ("I've got two arms.", ["two"], "لديَّ ذراعان.", "💪"),
        ("I've got ten fingers.", ["ten"], "لديَّ عشرُ أصابع.", "🖐️"), ("I've got two feet.", ["two"], "لديَّ قدمان.", "🦶")], title="I've got …", dur=20, set="home",
       stop=Q("🦵🦵 I've got two …", ["legs", "heads"], 0, id="g2en1-body1-f3")),
    S("home", "girl", "I've got one head, two knees and ten toes!", p="girl:cheer", card=("🦶", "ten toes"),
      stop=Q("How many heads? I've got … head.", ["one", "two"], 0, id="g2en1-body1-f4")),
    S("home", "boy", "خلص Gymbot! He's got a head, a face, a tummy, arms, hands, legs and feet!", p="boy:cheer", cam="wide", card=("🤖", "Gymbot!")),
], practice=ep(add=[
    fill("g2en1-body1-p1", "I've got ten ___. 🖐️", ["fingers", "heads"], prompt="Choose the word."),
    choice("g2en1-body1-p2", "🦶 What are these?", ["toes", "arms"]),
]))


# ------------------------------------------------------------------ u3-02 story «The robot»: «جيمبوت علِق!»
# At the park the twins meet Gymbot, who can move: he bends and stretches, then he's stuck. Sami helps him: touch,
# stamp, clap. Exercise every day! Then Dad sorts the actions we do with our hands and our feet.
F(T + "u3-02-story.json", "جيمبوت علِق!", [
    S("park", "boy", "أنا وليان بالحديقة. Look! A robot!", p="boy:point", cam="wide", card=("🤖", "a robot")),
    S("park", "girl", "الروبوت بيحكي!", p="girl:point", card=("🤖", "Hello! I'm Gymbot. I can move!")),
    W("dad", "Gymbot بيحبّ الرياضة: move تحرّك، bend انحني، stretch تمدّد، touch المس، stamp دبّ بإجرك، clap صفّق.",
      [("🕺", "move", "يتحرّك"), ("🙇", "bend", "ينحني"), ("🙆", "stretch", "يتمدّد"), ("👆", "touch", "يلمس"), ("🦶", "stamp", "يدبّ بقدمه"), ("👏", "clap", "يصفّق")],
      title="actions", dur=18, set="park",
      stop=Q("👏 What's the action?", ["clap", "bend"], 0, id="g2en1-body2-f1")),
    S("park", "boy", "Gymbot bends his knees and stretches his arms!", p="boy:cheer", card=[("🦵", "bend"), ("🙆", "stretch")],
      stop=Q("Gymbot bends his …", ["knees", "ears"], 0, id="g2en1-body2-f2")),
    S("park", "girl", "Oh no! He's stuck! Gymbot can't move!", p="girl:think", card=("😟", "He's stuck!")),
    S("park", "boy", "أنا بساعده! Touch your toes, Gymbot! Stamp your feet! Clap your hands!", p="boy:point"),
    SN("dad", "سامي بيساعد Gymbot بالحركات.",
       [("Touch your toes!", ["Touch", "toes!"], "المسْ أصابعَ قدميك!", "👆"), ("Stamp your feet!", ["Stamp", "feet!"], "اضربِ الأرضَ بقدميك!", "🦶"),
        ("Clap your hands!", ["Clap", "hands!"], "صفّقْ بيديك!", "👏")], title="Sami helps Gymbot", dur=15, set="park",
       stop=Q("👆 Touch your …", ["toes", "hair"], 0, id="g2en1-body2-f3")),
    S("park", "girl", "Now Gymbot can move again! بيتحرّك!", p="girl:cheer", card=("🤖", "Thank you, Sami!")),
    S("park", "dad", "والعبرة: Exercise every day! الرياضة كل يوم بتخلّي جسمك قوي.", p="dad:point", card=("🏃", "Exercise every day!"),
      stop=Q("What's good for you?", ["Exercise every day.", "Sit all day."], 0, id="g2en1-body2-f4")),
    SORT("dad", "شو منحرّك؟ إيدينا ولّا إجرينا؟",
         [("👐", "hands"), ("🦶", "feet")],
         [("👏", "clap", 0), ("🦶", "stamp", 1), ("👆", "touch", 0), ("🦘", "jump", 1), ("👋", "wave", 0), ("🏃", "run", 1)], title="hands or feet?", dur=18, set="park"),
    S("park", "boy", "Bend, stretch, clap, stamp! يلّا ليان، رياضة كل يوم!", p="boy:cheer", cam="wide"),
], practice=ep(fix=[("Sami and Bo", "Sami and Layan")],
    add=[
    tf("g2en1-body2-p1", "Gymbot can't move. He's stuck!", True),
    choice("g2en1-body2-p2", "🦵 Bend your …", ["knees", "hair"]),
]))


# ------------------------------------------------------------------ u3-03 Teachers' Day, compliments: «بطاقةٌ لمعلّمتنا»
# The night before Teachers' Day the twins make a card with Mum: the 5th of October, thank you, cards and flowers.
# Sami draws a dinosaur and Layan says «What a cool dinosaur!». In class they give the teacher flowers.
F(T + "u3-03-teachers.json", "بطاقةٌ لمعلّمتنا", [
    S("home", "girl", "ماما، بكرا خمسة تشرين الأوّل! It's Teachers' Day!", p="girl:cheer", cam="wide", card=("🗓️", "5th October")),
    CARDS("mom", "يوم المعلّم: Teachers' Day is on the 5th of October. We say thank you to our teachers. We make cards and give them flowers.",
          [("🗓️", "the 5th of October"), ("🙏", "Thank you, teacher!"), ("💌", "cards"), ("💐", "flowers")], cols=4, title="Teachers' Day", dur=18, set="home",
          stop=Q("🗓️ When is Teachers' Day?", ["on the 5th of October", "in May"], 0, id="g2en1-body3-f1")),
    S("home", "girl", "أنا كتبت عالبطاقة: Thank you, teacher!", p="girl:hold", card=("💌", "Thank you, teacher!")),
    S("home", "boy", "وأنا رسمت! Look at my picture. It's a dinosaur.", p="boy:hold", card=("🦖", "Look at my picture.")),
    CH("girl", "ليان حكت لسامي كلام حلو.",
       [("👦", "Look at my picture. It's a dinosaur.", True), ("👧", "What a cool dinosaur!"), ("👦", "Thank you!", True)], title="say nice things", dur=13, set="home",
       stop=Q("🦖 Sami shows you his dinosaur. You say …", ["What a cool dinosaur!", "It's my dinosaur."], 0, id="g2en1-body3-f2")),
    SN("mom", "What a cool …! يعني شو حلو! منحكيها لمّا نمدح إشي، والجواب: Thank you.",
       [("What a cool dinosaur!", ["What", "a", "cool"], "يا له من ديناصورٍ رائع!", "🦖"), ("What a cool picture!", ["What", "a", "cool"], "يا لها من صورةٍ رائعة!", "🖼️"),
        ("Thank you!", ["Thank"], "شكراً!", "😊")], dur=15, set="home",
       stop=Q("Your friend says: What a cool card! You say …", ["Thank you!", "Excuse me."], 0, id="g2en1-body3-f3")),
    S("class", "teacher", "Good morning, everyone!", p="teacher:wave", cam="wide"),
    S("class", "girl", "Happy Teachers' Day! Thank you, teacher! These flowers are for you.", p="girl:hold", card=("💐", "These flowers are for you.")),
    S("class", "teacher", "What a cool card! Thank you!", p="teacher:cheer", card=("💌", "What a cool card!")),
    S("class", "teacher", "وشكراً على الورد كمان. وأنا بقول إلكم: What a cool class!", p="teacher:cheer", cam="wide", card=("😊", "What a cool class!")),
    S("class", "boy", "Say nice things to your friends! الكلمة الحلوة بتفرّح الكل.", p="boy:cheer", card=("😊", "Say nice things!"),
      stop=Q("💐 What do we give our teachers?", ["flowers", "a ball"], 0, id="g2en1-body3-f4")),
], practice=ep(add=[
    tf("g2en1-body3-p1", "Teachers' Day is on the 5th of October.", True),
    fill("g2en1-body3-p2", "Thank you, ___!", ["teacher", "dinosaur"], prompt="Choose the word."),
]))


# ------------------------------------------------------------------ u3-04 ee and ar: «نحلةٌ على الشجرة»
# A morning at the park: a bee in the tree (ee), Dad's car and the park (ar). Dad sorts the two sounds, they say the
# tongue twister with the actions, and at night Layan finds a star.
F(T + "u3-04-phonics.json", "نحلةٌ على الشجرة", [
    S("park", "dad", "وصلنا الحديقة بالسيّارة! Let's go to the park and move!", p="dad:point", cam="wide", card=("🚗", "the car")),
    S("park", "girl", "بابا، Look! A bee in the tree! نحلة على الشجرة!", p="girl:point", card=[("🐝", "bee"), ("🌳", "tree")]),
    S("park", "boy", "bee و tree… نفس الصوت!", p="boy:think"),
    W("dad", "صحّ! صوت ee طويل متل «إي»: feet, knees, tree, bee.",
      [("🦶", "feet", "ee"), ("🦵", "knees", "ee"), ("🌳", "tree", "ee"), ("🐝", "bee", "ee")], title="ee", dur=13, set="park",
      stop=Q("🐝 bee has …", ["ee", "ar"], 0, id="g2en1-body4-f1")),
    W("dad", "وصوت ar متل «آر»: arms, park, car, star.",
      [("💪", "arms", "ar"), ("🏞️", "park", "ar"), ("🚗", "car", "ar"), ("⭐", "star", "ar")], title="ar", dur=13, set="park",
      stop=Q("🏞️ park has …", ["ar", "ee"], 0, id="g2en1-body4-f2")),
    S("park", "girl", "سيّارة بابا car، والحديقة park: ar، ar!", p="girl:cheer", card=[("🚗", "car"), ("🏞️", "park")]),
    SORT("dad", "يلّا نصنّف: ee ولّا ar؟",
         [("🐝", "ee"), ("⭐", "ar")],
         [("🦶", "feet", 0), ("💪", "arms", 1), ("🦵", "knees", 0), ("🏞️", "park", 1), ("🌳", "tree", 0), ("🚗", "car", 1), ("🐝", "bee", 0), ("⭐", "star", 1)],
         title="ee or ar?", dur=20, set="park"),
    S("park", "dad", "وهلّق جملة سريعة مع حركات!", p="dad:cheer"),
    SN("dad", "In the park I touch my feet, stretch my arms and bend my knees!",
       [("In the park", ["park"], "في الحديقة", "🏞️"), ("I touch my feet,", ["feet,"], "ألمسُ قدميّ", "🦶"), ("stretch my arms", ["arms"], "أمدُّ ذراعيّ", "💪"),
        ("and bend my knees!", ["knees!"], "وأثني ركبتيّ!", "🦵")], title="tongue twister", dur=18, set="park",
       stop=Q("… stretch my arms and bend my …", ["knees", "star"], 0, id="g2en1-body4-f3")),
    S("park", "boy", "In the park I touch my feet, stretch my arms and bend my knees!", p="boy:cheer", cam="wide"),
    night(S("park", "girl", "صار الليل. Look! A star!", p="girl:point", card=("⭐", "a star"),
            stop=Q("⭐ A star! What's the sound?", ["ar", "ee"], 0, id="g2en1-body4-f4")), "blue"),
], practice=ep(add=[
    bins("g2en1-body4-p1", "ee or ar?", [("🐝", "ee"), ("⭐", "ar")], [("🦶", "feet", 0), ("🚗", "car", 1), ("🌳", "tree", 0), ("💪", "arms", 1)]),
    tf("g2en1-body4-p2", "🦵 knees has the sound ee.", True),
]))


# ================================================================== unit 4
# ------------------------------------------------------------------ u4-01 family: «شجرةُ عائلتي»
# Layan makes a family tree for school with Mum's photos: the ten family words, Who's this? It's my …, and he or she
# for each one. Next day she shows it in class.
F(T + "u4-01-family.json", "شجرةُ عائلتي", [
    S("home", "girl", "المعلّمة طلبت نعمل شجرة العيلة بالإنجليزي!", p="girl:hold", cam="wide", card=("🌳", "my family tree")),
    S("home", "mom", "يلّا! وهاي صور العيلة.", p="mom:hold", card=("🖼️", "family photos")),
    W("mom", "granny ستّي، grandad سيدي، mum ماما، dad بابا، uncle عمّي أو خالي، aunt عمّتي أو خالتي، brother أخ، sister أخت، me أنا، و cousin ابن العمّ.",
      [("👵", "granny", "جدّة"), ("👴", "grandad", "جدّ"), ("👩", "mum", "أمّ"), ("👨", "dad", "أب"), ("🧔", "uncle", "عمّ / خال"),
       ("👩‍🦱", "aunt", "عمّة / خالة"), ("👦", "brother", "أخ"), ("👧", "sister", "أخت"), ("🙋", "me", "أنا"), ("🧒", "cousin", "ابنُ العمّ")],
      title="my family", dur=28, set="home",
      stop=Q("👴 is my …", ["grandad", "brother"], 0, id="g2en1-fam1-f1")),
    S("home", "boy", "ليان، Who's this?", p="boy:point", card=("👴", "Who's this?")),
    SN("mom", "Who's this? يعني مين هاد؟ والجواب: It's my grandad.",
       [("Who's this?", ["Who's"], "مَن هذا؟", "❓"), ("It's my grandad.", ["my"], "إنّه جدّي.", "👴"), ("It's my cousin.", ["my"], "إنّه ابنُ عمّي.", "🧒")],
       title="Who's this?", dur=14, set="home",
       stop=Q("🧔 Who's this?", ["It's my uncle.", "It's my sister."], 0, id="g2en1-fam1-f2")),
    CH("girl", "ليان وسامي بيلعبوا بالصور.",
       [("👧", "Who's this?", True), ("👦", "It's my granny."), ("👧", "Who's this?", True), ("👦", "It's my aunt."), ("👧", "And who's this?", True), ("👦", "It's me!")],
       dur=17, set="home"),
    S("home", "boy", "And this is my sister, Layan!", p="boy:cheer", card=("👧", "my sister"),
      stop=Q("👧 Layan is Sami's …", ["sister", "brother"], 0, id="g2en1-fam1-f3")),
    SORT("mom", "بالشجرة: he للرجل والولد، و she للمرأة والبنت.",
         [("👨", "he"), ("👩", "she")],
         [("👴", "grandad", 0), ("👵", "granny", 1), ("👨", "dad", 0), ("👩", "mum", 1), ("🧔", "uncle", 0), ("👩‍🦱", "aunt", 1), ("👦", "brother", 0), ("👧", "sister", 1)],
         title="he or she?", dur=20, set="home",
         stop=Q("👵 granny is …", ["she", "he"], 0, id="g2en1-fam1-f4")),
    S("home", "girl", "خلصت شجرة العيلة! It's my family!", p="girl:cheer", cam="wide", card=("🌳", "my family")),
    S("class", "girl", "تاني يوم بالصفّ: Who's this? It's my cousin, Zaid!", p="girl:hold", cam="wide", card=("🧒", "It's my cousin.")),
], practice=ep(add=[
    choice("g2en1-fam1-p1", "👨 Who's this?", ["It's my dad.", "It's my aunt."]),
    bins("g2en1-fam1-p2", "he or she?", [("👨", "he"), ("👩", "she")], [("👦", "brother", 0), ("👧", "sister", 1), ("👴", "grandad", 0), ("👩‍🦱", "aunt", 1)]),
]))


# ------------------------------------------------------------------ u4-02 face, He's got / She's got: «بسكويتُ الوجوه»
# Mum bakes round biscuits and the twins decorate them as faces of the family: the face words, the hair colours,
# He's got … / She's got …, and a guess-who game with the biscuits.
F(T + "u4-02-face.json", "بسكويتُ الوجوه", [
    S("home", "mom", "عملتلكم بسكويت مدوّر، ويلّا نزيّنه وجوه!", p="mom:hold", cam="wide", card=("🍪", "face biscuits")),
    W("mom", "أجزاء الوجه: hair شعر، eyes عيون، ears أذنين، nose أنف، mouth تمّ.",
      [("💇", "hair", "شعر"), ("👀", "eyes", "عينان"), ("👂", "ears", "أذنان"), ("👃", "nose", "أنف"), ("👄", "mouth", "فم")], title="my face", dur=16, set="home",
      stop=Q("👄 What's this?", ["mouth", "ear"], 0, id="g2en1-fam2-f1")),
    S("home", "girl", "حطّيت عيون من شوكولاتة: two eyes، وأنف، وتمّ بيضحك!", p="girl:hold", card=[("👀", "eyes"), ("👃", "nose"), ("👄", "mouth")]),
    S("home", "boy", "وأنا بدّي أعمل شعر! شو ألوان الشعر بالإنجليزي؟", p="boy:think"),
    W("mom", "ألوان الشعر: fair أشقر، brown بنّي، red أحمر، black أسود.",
      [("👱", "fair", "أشقر"), ("🟤", "brown", "بنّيّ"), ("👩‍🦰", "red", "أحمر"), ("⚫", "black", "أسود")], title="hair", dur=13, set="home"),
    S("home", "boy", "هاد بسكويت بابا: شعر أسود وعيون بنّية!", p="boy:cheer", card=("👨🏻", "black hair, brown eyes")),
    SN("mom", "للرجل أو الولد منقول He's got، وللمرأة أو البنت منقول She's got.",
       [("He's got black hair.", ["He's", "got"], "لديه شعرٌ أسود.", "👨🏻"), ("He's got brown eyes.", ["He's", "got"], "لديه عينانِ بنّيّتان.", "👀"),
        ("She's got red hair.", ["She's", "got"], "لديها شعرٌ أحمر.", "👩‍🦰"), ("She's got green eyes.", ["She's", "got"], "لديها عينانِ خضراوان.", "💚")],
       title="He's got … / She's got …", dur=20, set="home",
       stop=Q("👨🏻 Dad: ___ got black hair.", ["He's", "She's"], 0, id="g2en1-fam2-f2")),
    S("home", "girl", "وأنا عملت بسكويت خالتو: She's got red hair and green eyes!", p="girl:cheer", card=("👩‍🦰", "She's got red hair.")),
    S("home", "dad", "Guess who! She's got fair hair and two big ears… Who's this?", p="dad:think", card=("🍪", "Guess who!"),
      stop=Q("👱‍♀️ She's got … hair.", ["fair", "black"], 0, id="g2en1-fam2-f3")),
    S("home", "girl", "It's our cousin Dana! بسكويتها شعره أشقر.", p="girl:point", card=("👱‍♀️", "She's got fair hair.")),
    S("home", "boy", "يمّ! Eyes, ears, nose, mouth… and hair!", p="boy:cheer", cam="wide"),
], practice=ep(add=[
    fill("g2en1-fam2-p1", "👩‍🦰 ___ got red hair.", ["She's", "He's"], prompt="Choose the word."),
    match("g2en1-fam2-p2", "Match.", [("eyes", "👀"), ("ears", "👂"), ("mouth", "👄"), ("hair", "💇")]),
]))


# ------------------------------------------------------------------ u4-03 story «The game»: «مين بالرسمة؟»
# Friday at Granny's: the drawing game. Sami draws a man with black hair and a big nose: Is it Uncle Ali? No, it's
# Grandad! Everyone laughs. Have fun with your family. Layan reads «Grandad's present» and the family takes a photo.
F(T + "u4-03-story.json", "مين بالرسمة؟", [
    S("home", "dad", "It's Friday! كلّنا عند ستّي: The family is at Granny's house.", p="dad:point", cam="wide", card=("🏠", "Granny's house")),
    S("home", "girl", "Let's play a game! It's a drawing game!", p="girl:cheer", card=("✏️", "a drawing game")),
    SN("mom", "اللعبة: واحد بيرسم حدا من العيلة، والباقي بيخمّنوا: Who's this?",
       [("Let's play a game!", ["game!"], "لنلعبْ لعبة!", "🎲"), ("It's a drawing game.", ["drawing"], "إنّها لعبةُ رسم.", "✏️"), ("Who's this?", ["Who's"], "مَن هذا؟", "❓")],
       dur=13, set="home",
       stop=Q("Where is Sami's family?", ["at Granny's house", "at school"], 0, id="g2en1-fam3-f1")),
    S("home", "boy", "أنا برسم! I draw a man. He's got black hair and a big nose.", p="boy:hold", card=("👨", "black hair, a big nose")),
    S("home", "girl", "Who's this? Is it Uncle Ali?", p="girl:think"),
    S("home", "boy", "No! It's Grandad!", p="boy:cheer", card=("👴", "It's Grandad!"),
      stop=Q("Who's in Sami's drawing?", ["Grandad", "Uncle Ali"], 0, id="g2en1-fam3-f2")),
    S("home", "dad", "Everyone laughs. Grandad laughs too! هههه", p="dad:cheer", cam="wide", card=("😂", "Everyone laughs.")),
    SN("dad", "والعبرة: Have fun with your family! العيلة بتونّس.",
       [("Families are fun.", ["fun."], "العائلاتُ ممتعة.", "👨‍👩‍👧‍👦"), ("Let's play together!", ["together!"], "لنلعبْ معاً!", "🎲"),
        ("Have fun with your family!", ["family!"], "استمتعْ معَ عائلتك!", "❤️")], dur=15, set="home",
       stop=Q("It's Friday. What can you do with your family?", ["Play a game together.", "Sit alone."], 0, id="g2en1-fam3-f3")),
    S("home", "girl", "سيدو، بكتابي قصّة قصيرة اسمها Grandad's present.", p="girl:hold", card=("📖", "Grandad's present")),
    SN("girl", "ليان قرأت القصّة لسيدو.",
       [("Nada visits Grandad Ramzi.", ["visits"], "ندى تزورُ جدَّها رمزي.", "👧"), ("She gives him a present: a photo of the family!", ["present:", "photo"], "تعطيه هديّة: صورةً للعائلة!", "🖼️"),
        ("Grandad Ramzi is very happy.", ["happy."], "الجدُّ رمزي سعيدٌ جدّاً.", "😊")], title="Grandad's present", dur=18, set="home",
       stop=Q("🎁 What's Nada's present?", ["a photo of the family", "a kite"], 0, id="g2en1-fam3-f4")),
    S("home", "dad", "فكرة حلوة! يلّا نتصوّر كلّنا ونعطي سيدو الصورة!", p="dad:point", card=("📸", "a family photo")),
    S("home", "girl", "Grandad is very happy! Families are fun!", p="girl:cheer", cam="wide"),
], practice=ep(fix=[("عيلة Tom بتلعب", "عيلة ليان وسامي بتلعب"), ("Where is Tom's family?", "Where is Sami's family?"), ("Tom draws", "Sami draws")],
    add=[
    choice("g2en1-fam3-p1", "Sami draws …", ["Grandad", "his sister"]),
    tf("g2en1-fam3-p2", "Sami's family is at Granny's house.", True),
], drop=["g2en1-fam3-where", "g2en1-fam3-who"]))


# ------------------------------------------------------------------ u4-04 introducing, th: «ضيوفُ ليان»
# Layan's friend Hiba visits with her sister Rahma: This is my sister. Her name's … / His name's …, Nice to meet you.
# In class: the th sound, a sort and the tongue twister.
F(T + "u4-04-phonics.json", "ضيوفُ ليان", [
    S("home", "girl", "صاحبتي هبة جاية تزورنا مع أختها!", p="girl:cheer", cam="wide", card=("🚪", "a visit")),
    S("home", "mom", "أهلاً وسهلاً! تفضّلوا.", p="mom:wave"),
    CH("girl", "هبة عرّفت أختها.",
       [("👧🏽", "This is my sister. Her name's Rahma."), ("👧", "Hello, Rahma! Nice to meet you.", True), ("👧🏻", "Nice to meet you, too!")],
       title="Nice to meet you", dur=15, set="home",
       stop=Q("👋 You meet Rahma. You say …", ["Nice to meet you.", "Where's my pen?"], 0, id="g2en1-fam4-f1")),
    S("home", "girl", "وأنا عرّفتهم على أخوي: This is my brother. His name's Sami.", p="girl:point", card=("👦", "His name's Sami.")),
    S("home", "boy", "Nice to meet you!", p="boy:wave"),
    SN("mom", "للبنت منقول Her name's، وللولد منقول His name's. و Nice to meet you يعني تشرّفنا.",
       [("This is my sister. Her name's Rahma.", ["Her"], "هذه أختي. اسمُها رحمة.", "👧"), ("This is my brother. His name's Sami.", ["His"], "هذا أخي. اسمُه سامي.", "👦"),
        ("Nice to meet you, too!", ["Nice", "meet"], "تشرّفنا أيضاً!", "🤝")], title="Her / His", dur=18, set="home",
       stop=Q("This is my brother. … name's Sami.", ["His", "Her"], 0, id="g2en1-fam4-f2")),
    S("class", "teacher", "brother و this و three و mouth… كلّهم فيهم صوت th.", p="teacher:point", cam="wide", card=("👅", "th")),
    W("teacher", "صوت th: طرف اللسان بين الأسنان، متل «ث» أو «ذ»: brother, this, three, mouth.",
      [("👦", "brother", "th"), ("👉", "this", "th"), ("3️⃣", "three", "th"), ("👄", "mouth", "th")], title="th", dur=15,
      stop=Q("👉 this starts with …", ["th", "sh"], 0, id="g2en1-fam4-f3")),
    SORT("teacher", "فيها th ولّا لا؟",
         [("👅", "th"), ("❌", "no th")],
         [("👦", "brother", 0), ("👧", "sister", 1), ("3️⃣", "three", 0), ("👃", "nose", 1), ("👄", "mouth", 0), ("👉", "this", 0)], title="th words", dur=18,
         stop=Q("👃 Has nose got th?", ["No", "Yes"], 0, id="g2en1-fam4-f4")),
    SN("teacher", "وجملة سريعة: This is my brother. He's three and he's got a big mouth!",
       [("This is my brother.", ["This", "brother."], "", "👦"), ("He's three", ["three"], "", "3️⃣"), ("and he's got a big mouth!", ["mouth!"], "", "👄")],
       title="tongue twister", dur=14),
    S("class", "boy", "This is my brother. He's three… لا، أنا مش ثلاث سنين!", p="boy:cheer", cam="wide"),
], practice=ep(add=[
    bins("g2en1-fam4-p1", "th or no th?", [("👅", "th"), ("❌", "no th")], [("3️⃣", "three", 0), ("👧", "sister", 1), ("👦", "brother", 0), ("👃", "nose", 1)]),
    fill("g2en1-fam4-p2", "This is my sister. ___ name's Rahma.", ["Her", "His"], prompt="Choose the word."),
]))


# ================================================================== unit 5
# ------------------------------------------------------------------ u5-01 booster: «معرضُ الكتب»
# At the book fair the twins see books about a puppet, a monster, a helicopter, a robot and a computer, learn the
# describing words, sort nice and scary words, and answer «What's your favourite book?».
F(T + "u5-01-booster.json", "معرضُ الكتب", [
    S("shop", "seller", "أهلاً بمعرض الكتب! كتب بالإنجليزي إلكم.", p="seller:wave", cam="wide", card=("📚", "the book fair")),
    W("seller", "عنّا كتب عن: puppet دمية، monster وحش، helicopter هليكوبتر، robot روبوت، computer كمبيوتر، و book كتاب.",
      [("🧸", "puppet", "دمية"), ("👹", "monster", "وحش"), ("🚁", "helicopter", "مروحيّة"), ("🤖", "robot", "روبوت"), ("💻", "computer", "حاسوب"), ("📖", "book", "كتاب")],
      title="new words", dur=18, set="shop",
      stop=Q("🚁 It's a …", ["helicopter", "computer"], 0, id="g2en1-boost-f1")),
    S("shop", "girl", "أنا بحبّ كتاب The monster! It's funny!", p="girl:hold", card=("👹", "The monster")),
    S("shop", "boy", "وأنا كتاب The helicopter! It's noisy! Whirr!", p="boy:cheer", card=("🚁", "It's noisy!"),
      stop=Q("🚁 Sami's book is …", ["noisy", "scary"], 0, id="g2en1-boost-f2")),
    W("seller", "كلمات بنوصف فيها: fantastic رائع، cool حلو كثير، great عظيم، noisy مزعج، funny مضحك، scary مخيف.",
      [("🌟", "fantastic", "رائع"), ("😎", "cool", "جميل"), ("👍", "great", "عظيم"), ("📢", "noisy", "مزعج"), ("😂", "funny", "مضحك"), ("😱", "scary", "مخيف")],
      title="describing words", dur=18, set="shop"),
    SORT("seller", "كلمة حلوة ولّا كلمة مخيفة؟",
         [("😀", "nice"), ("😱", "scary")],
         [("🌟", "fantastic", 0), ("👹", "monster", 1), ("😎", "cool", 0), ("👻", "dark night", 1), ("👍", "great", 0), ("😂", "funny", 0)], title="nice or scary?", dur=18, set="shop",
         stop=Q("😂 funny is a …", ["nice word", "scary word"], 0, id="g2en1-boost-f3")),
    S("shop", "boy", "وفي كتاب عن روبوت: The robot. It's cool!", p="boy:point", card=("🤖", "It's cool!")),
    S("shop", "seller", "What's your favourite book?", p="seller:point"),
    CH("girl", "ليان وسامي جاوبوا.",
       [("🧔", "What's your favourite book?"), ("👧", "My favourite book is «The monster». It's funny!", True), ("👦", "My favourite book is «The helicopter». It's great!", True)],
       dur=17, set="shop"),
    SN("seller", "What's your favourite book? يعني شو كتابك المفضّل؟ والجواب: My favourite book is …",
       [("What's your favourite book?", ["favourite"], "ما كتابُك المفضّل؟", "📖"), ("My favourite book is «The robot».", ["My", "favourite"], "كتابي المفضّلُ «الروبوت».", "🤖"),
        ("It's fantastic!", ["fantastic!"], "إنّه رائع!", "🌟")], dur=15, set="shop",
       stop=Q("📖 What's your favourite book?", ["My favourite book is «The puppet».", "It's a pencil."], 0, id="g2en1-boost-f4")),
    S("shop", "girl", "اشترينا الكتابين! Fantastic!", p="girl:cheer", cam="wide", card=[("👹", "The monster"), ("🚁", "The helicopter")]),
], practice=ep(add=[
    fill("g2en1-boost-p1", "😂 The book is ___!", ["funny", "scary"], prompt="Choose the word."),
    choice("g2en1-boost-p2", "🧸 What's this?", ["puppet", "helicopter"]),
]))


# ------------------------------------------------------------------ u5-02 science, senses: «صباحُ الحواسِّ الخمس»
# One morning at home every sense gets its turn: a rainbow from the window, the doorbell, Dad's flower, a sour
# lemon, the soft cat. Mum names the five senses and the body parts; the twins sort the things by sense.
F(T + "u5-02-senses.json", "صباحُ الحواسِّ الخمس", [
    S("home", "mom", "صباح الخير يا علماء! We have got five senses! خمس حواسّ.", p="mom:point", cam="wide", card=("🖐️", "five senses")),
    S("home", "girl", "Look! قوس قزح من الشبّاك! I see a rainbow with my eyes.", p="girl:point", card=("🌈", "I see a rainbow.")),
    S("home", "boy", "Ding dong! الجرس! I hear a bell with my ears.", p="boy:point", card=("🔔", "I hear a bell.")),
    S("home", "dad", "جبتلكم وردة: I smell a flower with my nose. شمّوها!", p="dad:hold", card=("🌹", "I smell a flower."),
      stop=Q("🌹 I smell a flower with my …", ["nose", "ears"], 0, id="g2en1-senses-f1")),
    S("home", "mom", "وهاي ليمونة. ذوقوها: I taste a lemon with my tongue.", p="mom:hold", card=("🍋", "I taste a lemon.")),
    S("home", "boy", "Sour! حامضة كثير!", p="boy:think", card=("😖", "Sour!"),
      stop=Q("🍋 I taste a lemon with my …", ["tongue", "eyes"], 0, id="g2en1-senses-f2")),
    S("home", "girl", "وقطّتنا ناعمة: I touch a soft cat with my hands.", p="girl:hold", card=("🐈", "I touch a soft cat.")),
    W("mom", "الحواسّ الخمسة: sight النظر بالعيون eyes، hearing السمع بالأذنين ears، smell الشمّ بالأنف nose، taste الذوق باللسان tongue، و touch اللمس بالإيدين hands.",
      [("👀", "sight", "eyes"), ("👂", "hearing", "ears"), ("👃", "smell", "nose"), ("👅", "taste", "tongue"), ("✋", "touch", "hands")], title="our five senses", dur=22, set="home",
      stop=Q("👀 sight: we see with our …", ["eyes", "hands"], 0, id="g2en1-senses-f3")),
    SORT("mom", "يلّا نصنّف: أيّ حاسّة منستعمل؟",
         [("👀", "see"), ("👂", "hear"), ("👃", "smell"), ("👅", "taste"), ("✋", "touch")],
         [("🌈", "rainbow", 0), ("🔔", "bell", 1), ("🌹", "flower", 2), ("🍋", "lemon", 3), ("🐈", "soft cat", 4)], title="my five senses", dur=20, set="home"),
    S("home", "dad", "How many senses have we got?", p="dad:point",
      stop=Q("How many senses have we got?", ["five", "ten"], 0, id="g2en1-senses-f4")),
    S("home", "girl", "Five senses! غمّض عيونك يا سامي: What can you hear?", p="girl:cheer"),
    S("home", "boy", "I hear a bird! وبشمّ ريحة فطور ماما!", p="boy:cheer", cam="wide"),
], practice=ep(add=[
    choice("g2en1-senses-p1", "🔔 I hear a bell with my …", ["ears", "nose"]),
    tf("g2en1-senses-p2", "✋ We touch with our hands.", True),
]))


# ------------------------------------------------------------------ u5-03 festivals: «يومانِ للاحتفال»
# Independence Day in May: flags, the parade, the air show, decorations and fireworks at night. Some days later,
# Earth Day in the park: pick up rubbish, recycle cans, bottles and paper, plant a tree.
F(T + "u5-03-festivals.json", "يومانِ للاحتفال", [
    S("street", "dad", "اليوم عيد الاستقلال! It's Independence Day in Jordan!", p="dad:point", cam="wide", card=("🇯🇴", "Independence Day")),
    S("street", "girl", "Independence Day in Jordan is in May! والأعلام بكل مكان!", p="girl:cheer", card=("🇯🇴", "in May"),
      stop=Q("🇯🇴 When is Independence Day in Jordan?", ["in May", "in October"], 0, id="g2en1-fest1-f1")),
    W("dad", "بالعيد منشوف: the flag العلم، a parade استعراض، an air show عرض طيّارات، fireworks ألعاب ناريّة، و decorations زينة.",
      [("🇯🇴", "flag", "العلم"), ("🥁", "parade", "استعراض"), ("✈️", "air show", "عرضٌ جوّيّ"), ("🎆", "fireworks", "ألعابٌ ناريّة"), ("🎊", "decorations", "زينة")],
      title="Independence Day", dur=18, set="street"),
    S("street", "boy", "Look at the parade! وشوف الطيّارات بالسما: an air show!", p="boy:point", card=[("🥁", "a parade"), ("✈️", "an air show")]),
    night(S("street", "girl", "وبالليل: Fireworks! Wow!", p="girl:cheer", card=("🎆", "fireworks at night"),
            stop=Q("🎆 When do we see fireworks?", ["at night", "in the morning"], 0, id="g2en1-fest1-f2")), "blue"),
    night(S("street", "dad", "There are decorations everywhere. It's a big celebration!", p="dad:cheer", cam="wide", card=("🎊", "a big celebration")), "blue"),
    S("park", "dad", "وبعد كم يوم، يوم الأرض: On Earth Day we help our planet.", p="dad:point", cam="wide", card=("🌍", "Earth Day")),
    SN("dad", "بيوم الأرض منلمّ الزبالة، ومنعيد التدوير، ومنزرع شجرة.",
       [("On Earth Day we help our planet.", ["help"], "في يومِ الأرضِ نساعدُ كوكبَنا.", "🌍"), ("We pick up rubbish.", ["pick", "up"], "نلتقطُ النفايات.", "🗑️"),
        ("We recycle cans, bottles and paper.", ["recycle"], "نعيدُ تدويرَ العلبِ والقناني والورق.", "♻️"), ("We plant a tree!", ["plant"], "نزرعُ شجرة!", "🌳")],
       title="Earth Day", dur=20, set="park",
       stop=Q("🗑️ On Earth Day we …", ["pick up rubbish", "throw rubbish"], 0, id="g2en1-fest1-f3")),
    SORT("dad", "كل إشي بصندوقه: cans، bottles، paper.",
         [("🥫", "cans"), ("🍶", "bottles"), ("📰", "paper")],
         [("🥫", "can", 0), ("🍶", "bottle", 1), ("📰", "newspaper", 2), ("🥤", "drink can", 0), ("💧", "water bottle", 1), ("📦", "box", 2)], title="recycle", dur=20, set="park"),
    S("park", "boy", "And we plant a tree! Let's plant a tree!", p="boy:hold", card=("🌳", "Let's plant a tree!"),
      stop=Q("🌱 What do we plant on Earth Day?", ["a tree", "a car"], 0, id="g2en1-fest1-f4")),
    S("park", "girl", "Pick up rubbish and recycle! كوكبنا صار أنظف!", p="girl:cheer", cam="wide", card=("♻️", "Pick up rubbish and recycle!")),
], practice=ep(add=[
    tf("g2en1-fest1-p1", "Independence Day in Jordan is in May.", True),
    bins("g2en1-fest1-p2", "Which bin?", [("🥫", "cans"), ("🍶", "bottles"), ("📰", "paper")], [("🥫", "can", 0), ("🍶", "bottle", 1), ("📰", "newspaper", 2)]),
]))


# ------------------------------------------------------------------ u5-04 Kite Festival Day: «طيّاراتُ التوأم»
# The twins make kites with Dad for Kite Festival Day: kite, string, sky, tail, the kite shapes; on the windy day
# they hold the strings, the kites go up into the sky and Layan describes her orange fish kite.
F(T + "u5-04-kites.json", "طيّاراتُ التوأم", [
    S("home", "dad", "بكرا مهرجان الطيّارات الورق! Kite Festival Day! يلّا نعمل طيّارات.", p="dad:point", cam="wide", card=("🪁", "Kite Festival Day")),
    W("dad", "كلمات الطيّارة: kite طيّارة ورق، string خيط، sky سما، و tail ذيل.",
      [("🪁", "kite", "طائرةٌ ورقيّة"), ("🧵", "string", "خيط"), ("☁️", "sky", "سماء"), ("🎀", "tail", "ذيل")], title="kite words", dur=14, set="home",
      stop=Q("🧵 What's this?", ["string", "tail"], 0, id="g2en1-fest2-f1")),
    S("home", "girl", "أنا بدّي طيّارة شكلها سمكة! A fish kite!", p="girl:hold", card=("🐟", "a fish kite")),
    S("home", "girl", "لوّنتها برتقالي، وعملتلها ذيل طويل كثير!", p="girl:cheer", card=[("🟠", "orange"), ("🎀", "a long tail")]),
    W("dad", "أشكال الطيّارات: bird عصفور، fish سمكة، horse حصان، teddy دبدوب.",
      [("🐦", "bird", "عصفور"), ("🐟", "fish", "سمكة"), ("🐴", "horse", "حصان"), ("🧸", "teddy", "دبدوب")], title="kite shapes", dur=13, set="home"),
    S("home", "boy", "وأنا طيّارة شكلها حصان: a horse kite!", p="boy:cheer", card=("🐴", "a horse kite"),
      stop=Q("🐴 Sami's kite is a …", ["horse kite", "bird kite"], 0, id="g2en1-fest2-f2")),
    S("park", "dad", "وصلنا! It's windy! في هوا!", p="dad:cheer", cam="wide", card=("💨", "It's windy!")),
    S("park", "girl", "Look! A bird kite. It's blue!", p="girl:point", card=("🐦", "a blue bird kite")),
    S("park", "dad", "Hold the string! امسكوا الخيط… Up, up, up into the sky!", p="dad:point", card=("🧵", "Hold the string!"),
      stop=Q("Hold the …", ["string", "tail"], 0, id="g2en1-fest2-f3")),
    SN("girl", "ليان وصفت طيّارتها.",
       [("Look at my kite!", ["kite!"], "انظرْ إلى طائرتي!", "🪁"), ("It's a fish kite. It's orange.", ["fish", "orange."], "إنّها طائرةٌ على شكلِ سمكة. لونُها برتقاليّ.", "🐟"),
        ("It's got a long tail.", ["long", "tail."], "لها ذيلٌ طويل.", "🎀"), ("It's in the sky!", ["sky!"], "إنّها في السماء!", "☁️")], title="My kite", dur=18, set="park",
       stop=Q("The fish kite has got a long …", ["tail", "string"], 0, id="g2en1-fest2-f4")),
    S("park", "boy", "My horse kite is in the sky, too! وصلت للغيم!", p="boy:cheer"),
    S("park", "dad", "Kite Festival Day is fun! برافو عليكم.", p="dad:cheer", cam="wide", card=("🪁", "Kite Festival Day")),
], practice=ep(add=[
    choice("g2en1-fest2-p1", "🐟 It's a … kite.", ["fish", "bird"]),
    tf("g2en1-fest2-p2", "It's windy on Kite Festival Day.", True),
]))
