"""Grade 1 English, term 1: lesson films. Each lesson has its own short story with the twins' family; the explanation
is spoken in Arabic (Jordanian), and only the English being taught is said in English. Every point of the lesson is
shown on the English inserts (life/EnInsert.tsx: words, sentences, chats, word forms) and the shared cards, sort, path
and fork. The book's songs, stories, project texts and picture dictionaries are said and shown in the film, because
after the film come only the labs, the book's exercises, the games and the quiz (no text pages). In the story lessons
the book's own story is told again as a story of the twins (Our Team keep their names in the other lessons); the
questions about the book's children are rewritten for ours. Lines are kept very short for Grade 1 (age six)."""
from lib import F, Q, S
from f_g4sc1 import bins, choice, fill, order, tf
from f_g4en1 import CARDS, CH, FORK, PATH, SN, SORT, VF, W, ep

T = "grade1-english-t1/"
KIDS = ("girl", "boy")


# ================================================================== unit 0
# ------------------------------------------------------------------ u0-01 hello: «أوّلُ حصّةِ إنجليزي»
# The twins' first English lesson in Grade 1: Hello, Hi, Good morning and Goodbye, the friends of the book (Our Team),
# counting Sami's crayons from one to ten, the six colours, and putting each picture with its colour.
F(T + "u0-01-hello.json", "أوّلُ حصّةِ إنجليزي", [
    S("class", "teacher", "Hello, children! Welcome to English! أهلاً فيكم بأوّل حصّة إنجليزي.", p="teacher:wave", cam="wide", card=("👋", "Welcome to English!")),
    S("class", "boy", "Hello, Miss! وبعرف كمان: Hi!", p="boy:wave", card=("🙋", "Hi!")),
    SN("teacher", "منسلّم: Hello! أو Hi! الصبح منقول: Good morning! ولمّا نروّح منقول: Goodbye!",
       [("Hello!", ["Hello!"], "مرحباً!", "👋"), ("Hi!", ["Hi!"], "أهلاً!", "🙋"), ("Good morning!", ["morning!"], "صباحُ الخير!", "🌞"),
        ("Goodbye!", ["Goodbye!"], "مع السلامة!", "🚪")], title="Say hello", dur=16,
       stop=Q("🌞 It's morning. You say …", ["Good morning!", "Goodbye!"], 0, id="g1en1-hello-f1")),
    S("class", "girl", "Good morning, Miss!", p="girl:wave"),
    CARDS("teacher", "وبكتابنا في أصحاب اسمهم Our Team: Malek و Hala و Ann و Bill.",
          [("👦", "Malek"), ("👧", "Hala"), ("👧🏼", "Ann"), ("👦🏼", "Bill")], cols=4, title="Our Team", dur=12),
    S("class", "boy", "مِس، معي ألوان كثير! بدّي أعدّهم.", p="boy:hold", card=("🖍️", "How many?")),
    W("teacher", "يلّا نعدّ للعشرة: one, two, three, four, five, six, seven, eight, nine, ten.",
      [("1️⃣", "one", "1"), ("2️⃣", "two", "2"), ("3️⃣", "three", "3"), ("4️⃣", "four", "4"), ("5️⃣", "five", "5"),
       ("6️⃣", "six", "6"), ("7️⃣", "seven", "7"), ("8️⃣", "eight", "8"), ("9️⃣", "nine", "9"), ("🔟", "ten", "10")], title="numbers 1–10", dur=22,
      stop=Q("7️⃣ is …", ["seven", "five"], 0, id="g1en1-hello-f2")),
    S("class", "boy", "One, two, three, four, five, six! Six crayons!", p="boy:cheer", card=("🖍️", "six crayons")),
    W("teacher", "شو ألوانهم؟ red أحمر، blue أزرق، yellow أصفر، green أخضر، orange برتقالي، و brown بنّي.",
      [("🔴", "red", "أحمر"), ("🔵", "blue", "أزرق"), ("🟡", "yellow", "أصفر"), ("🟢", "green", "أخضر"), ("🟠", "orange", "برتقاليّ"), ("🟤", "brown", "بنّيّ")],
      title="colours", dur=18,
      stop=Q("🟠 is …", ["orange", "brown"], 0, id="g1en1-hello-f3")),
    S("class", "girl", "أنا بحبّ green، متل الضفدع!", p="girl:point", card=("🐸", "green")),
    SORT("teacher", "يلّا نحطّ كل صورة مع لونها.",
         [("🔴", "red"), ("🔵", "blue"), ("🟡", "yellow"), ("🟢", "green")],
         [("🍎", "apple", 0), ("🌊", "sea", 1), ("☀️", "sun", 2), ("🍃", "leaf", 3), ("🚗", "car", 0), ("🍌", "banana", 2), ("🐸", "frog", 3)],
         title="What colour is it?", dur=18,
         stop=Q("🌊 The sea is …", ["blue", "red"], 0, id="g1en1-hello-f4")),
    S("class", "teacher", "Well done! يعني برافو عليكم!", p="teacher:cheer", card=("🎉", "Well done!")),
    S("class", "boy", "خلصت الحصّة. Goodbye, Miss!", p="boy:wave",
      stop=Q("🚪 You go home. You say …", ["Goodbye!", "Good morning!"], 0, id="g1en1-hello-f5")),
    S("class", "teacher", "Goodbye, children!", p="teacher:wave", cam="wide"),
], practice=ep(add=[
    order("g1en1-hello-p1", "Count from one to five.", ["one", "two", "three", "four", "five"]),
    tf("g1en1-hello-p2", "🐸 The frog is green.", True),
]))


# ================================================================== unit 1
# ------------------------------------------------------------------ u1-01 family: «شو اسمك؟»
# The teacher asks the twins their names and ages; the book's Malek and his sister Hala introduce themselves; the words
# girl, boy, cat, friend; Malek's friends Bill and Ann; then the class sorts boys and girls.
F(T + "u1-01-family.json", "شو اسمك؟", [
    S("class", "teacher", "Hello, children! بدّي أعرف أساميكم. What's your name?", p="teacher:point", cam="wide", card=("❓", "What's your name?")),
    S("class", "boy", "My name's Sami!", p="boy:wave", card=("👦", "My name's Sami.")),
    SN("teacher", "لنعرف اسم حدا منسأل: What's your name? والجواب: My name's … يعني اسمي.",
       [("What's your name?", ["What's", "name?"], "ما اسمُك؟", "❓"), ("My name's Sami.", ["My", "name's"], "اسمي سامي.", "👦"),
        ("My name's Layan.", ["My", "name's"], "اسمي ليان.", "👧")], title="What's your name?", dur=14,
       stop=Q("What's your name?", ["My name's Layan.", "I'm six."], 0, id="g1en1-fam1-f1")),
    S("class", "teacher", "And how old are you, Sami?", p="teacher:point"),
    S("class", "boy", "I'm six! وليان كمان six، إحنا توأم.", p="boy:cheer", card=("6️⃣", "I'm six.")),
    SN("teacher", "عن العمر منسأل: How old are you? يعني قدّيش عمرك؟ والجواب: I'm six.",
       [("How old are you?", ["How", "old"], "كم عمرُك؟", "🎂"), ("I'm six.", ["six."], "عمري ستُّ سنوات.", "6️⃣")], title="How old are you?", dur=12),
    CH("teacher", "وبكتابنا Malek وأخته Hala بيعرّفوا عن حالهم.",
       [("👦", "Hi! My name's Malek. I'm six."), ("👧", "Hello! My name's Hala. I'm five.", True)], title="Malek and Hala", dur=14,
       stop=Q("How old is Hala?", ["five", "six"], 0, id="g1en1-fam1-f2")),
    S("class", "girl", "Malek ولد: boy. و Hala بنت: girl، متلي!", p="girl:point", card=[("👦", "boy"), ("👧", "girl")]),
    W("teacher", "كلمات جديدة: girl بنت، boy ولد، cat قطّة، friend صاحب. وعن الناس منسأل Who's this؟ وعن الأشياء What's this؟",
      [("👧", "girl", "بنت"), ("👦", "boy", "ولد"), ("🐱", "cat", "قطّة"), ("🤝", "friend", "صديق")], title="new words", dur=16,
      stop=Q("🤝 Bill is my …", ["friend", "cat"], 0, id="g1en1-fam1-f3")),
    S("class", "teacher", "Malek بيقول: Bill and Ann are my friends. يعني بيل وآن أصحابي.", p="teacher:point", card=("🤝", "Bill and Ann are my friends.")),
    SORT("teacher", "يلّا نصنّف: boy ولّا girl؟",
         [("👦", "boy"), ("👧", "girl")],
         [("👦", "Malek", 0), ("👧", "Hala", 1), ("👦🏼", "Bill", 0), ("👧🏼", "Ann", 1), ("🧒", "Sami", 0), ("👧🏽", "Layan", 1)], title="boy or girl?", dur=16,
         stop=Q("👧🏼 Ann is a …", ["girl", "boy"], 0, id="g1en1-fam1-f4")),
    S("class", "girl", "Hello! What's your name? How old are you?", p="girl:wave"),
    S("class", "teacher", "برافو! كل واحد يسأل اللي جنبه: What's your name? How old are you?", p="teacher:cheer", cam="wide"),
], practice=ep(add=[
    fill("g1en1-fam1-p1", "How old are you? I'm ___. 6️⃣", ["six", "five"], prompt="Choose the word."),
    choice("g1en1-fam1-p2", "🤝 Bill and Ann are my …", ["friends", "cats"]),
]))


# ------------------------------------------------------------------ u1-02 story «The family picnic»: «نزهةُ العيلة»
# Friends Zaid and Huda visit the twins. Mum is in the kitchen: «Can I help, Mum?»; Dad is in the garden: a cat in
# the tree! Sami helps Dad, Layan helps Mum with the food, everyone eats. Be helpful. Then the family words, This is
# my …, and the family song.
F(T + "u1-02-story.json", "نزهةُ العيلة", [
    S("home", "girl", "ماما، زيد وهدى إجوا! Hello, Zaid! Hello, Huda!", p="girl:wave", cam="wide", card=("👋", "Hello!")),
    S("home", "mom", "أهلاً فيهم! أنا بالمطبخ: Mum is in the kitchen.", p="mom:hold", card=("🍳", "Mum is in the kitchen.")),
    S("home", "girl", "Can I help, Mum?", p="girl:point", card=("🙋", "Can I help, Mum?")),
    SN("mom", "لمّا بدنا نساعد منسأل: Can I help? يعني بقدر أساعد؟",
       [("Can I help, Mum?", ["Can", "help,"], "هل أستطيعُ أن أساعدَكِ يا أمّي؟", "🙋")], dur=10, set="home",
       stop=Q("Mum is busy. You say …", ["Can I help, Mum?", "Goodbye, Mum!"], 0, id="g1en1-fam2-f1")),
    S("park", "boy", "بابا بالحديقة. Look! A cat in the tree!", p="boy:point", cam="wide", card=("🐱", "A cat in the tree!"),
      stop=Q("🐱 Look! The cat is …", ["in the tree", "in the bag"], 0, id="g1en1-fam2-f2")),
    S("park", "dad", "تعالوا كلّكم! The family and friends come to the garden.", p="dad:point", card=("🧺", "a picnic")),
    S("park", "boy", "أنا بساعد بابا: Sami helps Dad.", p="boy:hold", card=("👦", "Sami helps Dad.")),
    S("home", "girl", "وأنا بساعد ماما بالأكل: Layan helps Mum with the food.", p="girl:hold", card=("🍞", "Layan helps Mum with the food."),
      stop=Q("Layan helps Mum with …", ["the food", "the cat"], 0, id="g1en1-fam2-f3")),
    S("park", "dad", "Everyone eats! والقطّة مبسوطة: The cat is happy, too!", p="dad:cheer", cam="wide", card=("😺", "The cat is happy, too!")),
    SN("dad", "والعبرة: ساعد أهلك. Be helpful!",
       [("Be helpful!", ["helpful!"], "كُنْ مُساعِداً!", "🤲")], dur=8, set="park",
       stop=Q("Dad is busy. You …", ["help Dad", "play alone"], 0, id="g1en1-fam2-f4")),
    W("mom", "كلمات العيلة: mum ماما، dad بابا، brother أخ، sister أخت.",
      [("👩", "mum", "أمّ"), ("👨", "dad", "أب"), ("👦", "brother", "أخ"), ("👧", "sister", "أخت")], title="my family", dur=13, set="home"),
    SN("mom", "ولمّا نعرّف حدا منقول: Who's this? This is my mum.",
       [("Who's this?", ["Who's"], "مَن هذا؟", "❓"), ("This is my mum.", ["This", "is", "my"], "هذه أمّي.", "👩"),
        ("This is my brother.", ["brother."], "هذا أخي.", "👦")], dur=13, set="home",
       stop=Q("👦 Layan says: This is my …", ["brother", "sister"], 0, id="g1en1-fam2-f5")),
    SN("girl", "ونغنّي أغنية العيلة.",
       [("This is my mum, this is my dad,", ["mum,", "dad,"], "", "👩"), ("this is my sister and brother, too!", ["sister", "brother,"], "", "👧"),
        ("This is my family, my family and me!", ["family,"], "", "👨‍👩‍👧‍👦")], title="♪ My family", dur=15, set="home"),
    S("home", "boy", "This is my family, my family and me!", p="boy:cheer", cam="wide"),
], practice=ep(fix=[("أهلاً! Ann و Bill عند بيت Malek. يلّا نسمع القصّة ونشوف شو صار.", "أهلاً! زيد وهدى عند بيت ليان وسامي. يلّا نشوف شو صار."),
                    ("Ann helps Mum", "Layan helps Mum")],
   add=[
    tf("g1en1-fam2-p1", "Sami helps Dad.", True),
    choice("g1en1-fam2-p2", "Mum is in the kitchen. You say …", ["Can I help, Mum?", "Look! A cat!"]),
]))


# ------------------------------------------------------------------ u1-03 phonics s d c a: «صيّادو الأصوات»
# In class the teacher plays the sound hunt: s, d, c and a, each with its words; the twins find their own (sister,
# Dad, cat, apple) and sort the words by their first sound.
F(T + "u1-03-phonics.json", "صيّادو الأصوات", [
    S("class", "teacher", "اليوم منسمع أصوات أربع حروف: s و d و c و a.", p="teacher:point", cam="wide", card=("🔤", "Ss  Dd  Cc  Aa")),
    W("teacher", "حرف S صوته سسس: s, s, sun. s, s, six. s, s, sing. s, s, sister.",
      [("☀️", "sun", "s"), ("6️⃣", "six", "s"), ("🎤", "sing", "s"), ("👧", "sister", "s")], title="Ss", dur=14,
      stop=Q("🎤 sing starts with …", ["s", "d"], 0, id="g1en1-ph1-f1")),
    S("class", "boy", "ليان sister إلي! s, s, sister!", p="boy:point", card=("👧", "sister")),
    W("teacher", "حرف D صوته د: d, d, dad. d, d, dig. d, d, doll. d, d, duck.",
      [("👨", "dad", "d"), ("⛏️", "dig", "d"), ("🪆", "doll", "d"), ("🦆", "duck", "d")], title="Dd", dur=14,
      stop=Q("🪆 doll starts with …", ["d", "s"], 0, id="g1en1-ph1-f2")),
    S("class", "girl", "وبابا dad! d, d, dad!", p="girl:cheer", card=("👨", "dad")),
    SORT("teacher", "يلّا نسمع أوّل صوت: s ولّا d؟",
         [("🐍", "s"), ("🦆", "d")],
         [("☀️", "sun", 0), ("⛏️", "dig", 1), ("6️⃣", "six", 0), ("🪆", "doll", 1), ("👧", "sister", 0), ("👨", "dad", 1)], title="s or d?", dur=16),
    W("teacher", "حرف C صوته ك: c, c, cat. c, c, cap. c, c, cup. c, c, cut.",
      [("🐱", "cat", "c"), ("🧢", "cap", "c"), ("☕", "cup", "c"), ("✂️", "cut", "c")], title="Cc", dur=14,
      stop=Q("☕ cup starts with …", ["c", "a"], 0, id="g1en1-ph1-f3")),
    S("class", "boy", "c, c, cat! متل القطّة!", p="boy:cheer", card=("🐱", "cat")),
    W("teacher", "حرف A صوته آ: a, a, apple. a, a, ant. a, a, arrow. و a, a, Ann من Our Team!",
      [("🍎", "apple", "a"), ("🐜", "ant", "a"), ("➡️", "arrow", "a"), ("👧🏼", "Ann", "a")], title="Aa", dur=14,
      stop=Q("➡️ arrow starts with …", ["a", "c"], 0, id="g1en1-ph1-f4")),
    S("class", "girl", "a, a, apple! معي تفّاحة للفرصة.", p="girl:hold", card=("🍎", "apple")),
    SORT("teacher", "وهلّق: c ولّا a؟",
         [("🐱", "c"), ("🍎", "a")],
         [("🧢", "cap", 0), ("🐜", "ant", 1), ("✂️", "cut", 0), ("➡️", "arrow", 1), ("☕", "cup", 0), ("👧🏼", "Ann", 1)], title="c or a?", dur=16),
    S("class", "teacher", "ومنكتب كلمة sun: s, u, n. Sun!", p="teacher:point", card=("☀️", "s · u · n")),
    S("class", "boy", "s, d, c, a! صرنا صيّادين أصوات!", p="boy:cheer", cam="wide"),
], practice=ep(add=[
    bins("g1en1-ph1-p1", "s or d?", [("🐍", "s"), ("🦆", "d")], [("👧", "sister", 0), ("⛏️", "dig", 1), ("🎤", "sing", 0), ("🪆", "doll", 1)]),
    tf("g1en1-ph1-p2", "✂️ cut starts with c.", True),
]))


# ------------------------------------------------------------------ u1-04 project: «مسرحُ دمى الأصابع»
# Layan makes finger puppets of the family with Mum: This is my mum / dad / sister / brother; a puppet for the cat,
# which is a pet, not family; the unit's picture dictionary; then a puppet show for Dad.
F(T + "u1-04-project.json", "مسرحُ دمى الأصابع", [
    S("home", "girl", "ماما، بدّي أعمل دمى أصابع للعيلة!", p="girl:hold", cam="wide", card=("🖐️", "finger puppets")),
    S("home", "mom", "فكرة حلوة! كل إصبع فرد من العيلة: mum, dad, brother, sister.", p="mom:point",
      card=[("👩", "mum"), ("👨", "dad"), ("👦", "brother"), ("👧", "sister")]),
    S("home", "boy", "أنا رسمت بابا على إصبعي: This is my dad!", p="boy:hold", card=("👨", "This is my dad.")),
    SN("mom", "لمّا نفرجي الدمية منقول: This is my …",
       [("This is my mum.", ["This", "is", "my"], "هذه أمّي.", "👩"), ("This is my dad.", ["dad."], "هذا أبي.", "👨"),
        ("This is my sister.", ["sister."], "هذه أختي.", "👧"), ("This is my brother.", ["brother."], "هذا أخي.", "👦")], title="This is my …", dur=16, set="home",
       stop=Q("👧 Who's this?", ["This is my sister.", "This is my brother."], 0, id="g1en1-proj1-f1")),
    S("home", "girl", "وعملت دمية لقطّتنا: This is my cat!", p="girl:cheer", card=("🐱", "This is my cat.")),
    S("home", "dad", "القطّة حيوان أليف: a pet. مش من العيلة.", p="dad:point", card=("🐱", "a pet")),
    SORT("dad", "يلّا نصنّف: family ولّا pet؟",
         [("👨‍👩‍👧‍👦", "family"), ("🐾", "pet")],
         [("👩", "mum", 0), ("🐱", "cat", 1), ("👨", "dad", 0), ("🐟", "fish", 1), ("👧", "sister", 0), ("👦", "brother", 0)], title="family or pet?", dur=16, set="home",
         stop=Q("🐟 A fish is a …", ["pet", "sister"], 0, id="g1en1-proj1-f2")),
    S("home", "girl", "ودمية لصاحبتي: This is my friend!", p="girl:hold", card=("🤝", "This is my friend.")),
    W("mom", "نتذكّر كلمات الوحدة: boy, brother, cat, dad, friend, girl, mum, sister.",
      [("👦", "boy", "ولد"), ("👦", "brother", "أخ"), ("🐱", "cat", "قطّة"), ("👨", "dad", "أب"),
       ("🤝", "friend", "صديق"), ("👧", "girl", "بنت"), ("👩", "mum", "أمّ"), ("👧", "sister", "أخت")], title="picture dictionary", dur=20, set="home",
      stop=Q("👦 Sami is a …", ["boy", "girl"], 0, id="g1en1-proj1-f3")),
    S("home", "boy", "يلّا المسرحيّة! Hello! This is my mum. This is my dad.", p="boy:cheer", cam="wide", card=("🎭", "puppet show")),
    S("home", "girl", "This is my brother, Sami. And this is my cat!", p="girl:cheer"),
    S("home", "mom", "Well done! مسرحيّة حلوة كثير!", p="mom:cheer", cam="wide"),
], practice=ep(add=[
    bins("g1en1-proj1-p1", "Family or pet?", [("👨‍👩‍👧‍👦", "family"), ("🐾", "pet")], [("👩", "mum", 0), ("🐱", "cat", 1), ("👦", "brother", 0), ("🐟", "fish", 1)]),
    fill("g1en1-proj1-p2", "👨 This is my ___.", ["dad", "mum"], prompt="Choose the word."),
]))


# ================================================================== unit 2
# ------------------------------------------------------------------ u2-01 school bag: «شنطةُ أوّلِ يوم»
# The twins buy a bag, a pen, a ruler and an eraser at the shop, then pack the bag at home: I've got a pen / an
# eraser. Sami wants to pack his ball and teddy too, but toys stay at home.
F(T + "u2-01-bag.json", "شنطةُ أوّلِ يوم", [
    S("shop", "seller", "أهلاً! بدكم أغراض المدرسة؟", p="seller:wave", cam="wide", card=("🏪", "school things")),
    S("shop", "boy", "آه! بدّي شنطة: a bag!", p="boy:point", card=("🎒", "a bag")),
    W("seller", "bag شنطة، pen قلم، ruler مسطرة، و eraser محّاية.",
      [("🎒", "bag", "حقيبة"), ("🖊️", "pen", "قلم"), ("📏", "ruler", "مسطرة"), ("🧽", "eraser", "ممحاة")], title="school things", dur=13, set="shop",
      stop=Q("🧽 It's an …", ["eraser", "bag"], 0, id="g1en1-bag1-f1")),
    S("shop", "girl", "وأنا بدّي pen و ruler و eraser. Thank you!", p="girl:cheer", card=[("🖊️", "pen"), ("📏", "ruler"), ("🧽", "eraser")]),
    S("home", "girl", "يلّا نعبّي الشنطة! What's in my school bag?", p="girl:hold", cam="wide", card=("🎒", "What's in my school bag?")),
    S("home", "boy", "I've got a pen! و I've got a ruler!", p="boy:cheer", card=[("🖊️", "a pen"), ("📏", "a ruler")]),
    SN("mom", "I've got يعني عندي: I've got a pen. I've got a ruler.",
       [("I've got a pen.", ["I've", "got"], "عندي قلم.", "🖊️"), ("I've got a ruler.", ["I've", "got"], "عندي مسطرة.", "📏")], title="I've got …", dur=12, set="home",
       stop=Q("📏 I've got a …", ["ruler", "bag"], 0, id="g1en1-bag1-f2")),
    S("home", "girl", "وأنا: I've got an eraser!", p="girl:hold", card=("🧽", "I've got an eraser.")),
    SN("mom", "انتبهوا: منقول an eraser، مش a eraser.",
       [("I've got an eraser.", ["an"], "عندي ممحاة.", "🧽")], dur=9, set="home",
       stop=Q("🧽 I've got ___ eraser.", ["an", "a"], 0, id="g1en1-bag1-f3")),
    S("home", "boy", "وبدّي أحطّ الطابة والدبدوب كمان!", p="boy:hold", card=[("⚽", "ball"), ("🧸", "teddy")]),
    S("home", "mom", "لا يا حبيبي! A ball is a toy. الألعاب بتضلّ بالبيت: Toys stay at home!", p="mom:point", card=("🏠", "Toys stay at home!")),
    FORK("mom", "شو بنحطّ بالشنطة؟", "school bag 🎒", "stay at home 🏠",
         [("🖊️", "pen"), ("📏", "ruler"), ("🧽", "eraser"), ("✏️", "pencil")], [("⚽", "ball"), ("🧸", "teddy")], dur=14, set="home",
         stop=Q("🧸 The teddy …", ["stays at home", "goes to school"], 0, id="g1en1-bag1-f4")),
    S("home", "girl", "My school bag is ready for school!", p="girl:cheer", cam="wide", card=("🎒", "ready for school!")),
], practice=ep(add=[
    fill("g1en1-bag1-p1", "🧽 I've got ___ eraser.", ["an", "a"], prompt="Choose the word."),
    bins("g1en1-bag1-p2", "School bag or home?", [("🎒", "school bag"), ("🏠", "home")], [("🖊️", "pen", 0), ("⚽", "ball", 1), ("📏", "ruler", 0), ("🧸", "teddy", 1)]),
]))


# ------------------------------------------------------------------ u2-02 story «Lama's bag»: «شنطةُ ليان تحتَ الشجرة»
# Layan plays in the school garden and leaves her bag under the tree. In class: «Open your bags, please!» — I haven't
# got a pencil, I haven't got a book! She runs to the tree: Here's my bag! Look after your things. Then the new words,
# I haven't got a crayon, and the school-bag song.
F(T + "u2-02-story.json", "شنطةُ ليان تحتَ الشجرة", [
    S("street", "dad", "يلّا عالمدرسة! Layan goes to school with her bag.", p="dad:point", cam="wide", card=("🎒", "Layan's bag")),
    S("park", "girl", "بالفرصة لعبت بحديقة المدرسة، وحطّيت شنطتي تحت الشجرة.", p="girl:hold", cam="wide", only=KIDS, card=("🌳", "under the tree")),
    S("park", "boy", "ليان، رنّ الجرس! يلّا عالصفّ!", p="boy:point", only=KIDS,
      stop=Q("🌳 Layan puts her bag …", ["under the tree", "on the chair"], 0, id="g1en1-bag2-f1")),
    S("class", "teacher", "Open your bags, please! افتحوا شناطكم.", p="teacher:point", cam="wide", card=("🎒", "Open your bags, please!")),
    S("class", "girl", "Oh no! شنطتي مش معي! I haven't got a pencil. I haven't got a book!", p="girl:think",
      card=[("✏️", "I haven't got a pencil."), ("📕", "I haven't got a book!")]),
    SN("teacher", "I haven't got يعني ما عندي.",
       [("I've got a pencil.", ["I've"], "عندي قلمُ رصاص.", "✏️"), ("I haven't got a pencil.", ["haven't"], "ليس عندي قلمُ رصاص.", "🚫")], title="I haven't got …", dur=12,
       stop=Q("🚫📕 I ___ got a book.", ["haven't", "have"], 0, id="g1en1-bag2-f2")),
    S("park", "girl", "ركضت عالشجرة… Here's my bag!", p="girl:cheer", cam="wide", only=KIDS, card=("🎒", "Here's my bag!"),
      stop=Q("Layan runs to …", ["the tree", "the door"], 0, id="g1en1-bag2-f3")),
    SN("teacher", "والعبرة: انتبه على أغراضك وخلّي شنطتك معك.",
       [("Look after your things!", ["Look", "after"], "حافظْ على أغراضِك!", "🎒")], dur=9),
    W("teacher", "وبشنطة ليان: pencil قلم رصاص، pencil case مقلمة، book كتاب، crayon ألوان.",
      [("✏️", "pencil", "قلمُ رصاص"), ("👝", "pencil case", "مقلمة"), ("📕", "book", "كتاب"), ("🖍️", "crayon", "قلمُ تلوين")], title="new words", dur=14,
      stop=Q("📕 It's a …", ["book", "crayon"], 0, id="g1en1-bag2-f4")),
    S("class", "boy", "وأنا: I haven't got a crayon! ليان، معك؟", p="boy:think", card=("🖍️", "I haven't got a crayon.")),
    S("class", "girl", "Yes! Here you are, Sami.", p="girl:hold", card=("🖍️", "Here you are!")),
    SN("teacher", "يلّا نغنّي أغنية الشنطة.",
       [("Pencil, pencil case, book and crayon,", ["Pencil,", "book", "crayon,"], "", "✏️"), ("in my school bag, in my school bag!", ["school", "bag!"], "", "🎒"),
        ("I've got a pencil, I've got a book,", ["I've", "got"], "", "📕"), ("look in my school bag!", ["look"], "", "👀")], title="♪ My school bag", dur=18),
    S("class", "girl", "شنطتي معي دايماً! Look after your things!", p="girl:cheer", cam="wide"),
], practice=ep(fix=[("أهلاً! Lama رايحة على المدرسة. يلّا نسمع شو صار مع شنطتها.", "أهلاً! ليان رايحة على المدرسة. يلّا نشوف شو صار مع شنطتها."),
                    ("Lama", "Layan")],
   add=[
    tf("g1en1-bag2-p1", "Layan puts her bag under the tree.", True),
    order("g1en1-bag2-p2", "Put the story in order.", ["🎒 Layan goes to school.", "🌳 Her bag is under the tree.", "😟 I haven't got a pencil!", "🏃 Here's my bag!"]),
]))


# ------------------------------------------------------------------ u2-03 phonics p r e b: «لعبةُ الأصوات بالدكّانة»
# At the stationery shop the seller plays a sound game: p, r, e and b, each with its words; Layan wants a pink pencil
# case, Sami a red ruler; they sort the words by their first sound and spell red.
F(T + "u2-03-phonics.json", "لعبةُ الأصوات بالدكّانة", [
    S("shop", "seller", "أهلاً! اليوم عنّا لعبة أصوات: p و r و e و b.", p="seller:wave", cam="wide", card=("🔤", "Pp  Rr  Ee  Bb")),
    W("seller", "حرف P صوته پ، والشفايف بتنفخ: p, p, pen. p, p, pencil. p, p, pencil case. p, p, pink.",
      [("🖊️", "pen", "p"), ("✏️", "pencil", "p"), ("👝", "pencil case", "p"), ("🩷", "pink", "p")], title="Pp", dur=15, set="shop",
      stop=Q("🩷 pink starts with …", ["p", "r"], 0, id="g1en1-ph2-f1")),
    S("shop", "girl", "p, p, pink! بدّي pencil case pink!", p="girl:cheer", card=("👝", "a pink pencil case")),
    W("seller", "حرف R صوته ر: r, r, rabbit. r, r, red. r, r, ruler. r, r, run.",
      [("🐰", "rabbit", "r"), ("🔴", "red", "r"), ("📏", "ruler", "r"), ("🏃", "run", "r")], title="Rr", dur=14, set="shop",
      stop=Q("🏃 run starts with …", ["r", "p"], 0, id="g1en1-ph2-f2")),
    S("shop", "boy", "وأنا بدّي ruler red! r, r, red!", p="boy:point", card=("📏", "a red ruler")),
    SORT("seller", "p ولّا r؟ اسمعوا أوّل صوت.",
         [("🩷", "p"), ("🐰", "r")],
         [("🖊️", "pen", 0), ("🔴", "red", 1), ("👝", "pencil case", 0), ("📏", "ruler", 1), ("🩷", "pink", 0), ("🐰", "rabbit", 1)], title="p or r?", dur=16, set="shop"),
    W("seller", "حرف E صوته إ: e, e, egg. e, e, elbow. e, e, elephant.",
      [("🥚", "egg", "e"), ("💪", "elbow", "e"), ("🐘", "elephant", "e")], title="Ee", dur=12, set="shop",
      stop=Q("💪 elbow starts with …", ["e", "b"], 0, id="g1en1-ph2-f3")),
    S("shop", "girl", "وهاي محّاية شكلها elephant! e, e, elephant!", p="girl:hold", card=("🐘", "elephant")),
    W("seller", "حرف B صوته ب: b, b, bag. b, b, ball. b, b, book. b, b, boy.",
      [("🎒", "bag", "b"), ("⚽", "ball", "b"), ("📕", "book", "b"), ("👦", "boy", "b")], title="Bb", dur=14, set="shop",
      stop=Q("🎒 bag starts with …", ["b", "e"], 0, id="g1en1-ph2-f4")),
    S("shop", "boy", "أنا boy! b, b, boy! وبدّي book.", p="boy:cheer", card=("📕", "book")),
    SORT("seller", "e ولّا b؟",
         [("🥚", "e"), ("⚽", "b")],
         [("🥚", "egg", 0), ("👦", "boy", 1), ("🐘", "elephant", 0), ("📕", "book", 1), ("💪", "elbow", 0), ("⚽", "ball", 1)], title="e or b?", dur=16, set="shop"),
    S("shop", "seller", "ومنكتب red: r, e, d. Red!", p="seller:point", card=("🔴", "r · e · d")),
    S("shop", "girl", "p, r, e, b! Thank you!", p="girl:cheer", cam="wide"),
], practice=ep(add=[
    bins("g1en1-ph2-p1", "p or r?", [("🩷", "p"), ("🐰", "r")], [("🩷", "pink", 0), ("📏", "ruler", 1), ("👝", "pencil case", 0), ("🏃", "run", 1)]),
    tf("g1en1-ph2-p2", "📕 book starts with b.", True),
]))


# ------------------------------------------------------------------ u2-04 project: «شنطةٌ من ورق»
# At home the twins make a paper school bag and pack the seven school things; the ball stays out (it's a toy). Layan
# says what is and isn't in her bag, and they go over the unit's picture dictionary.
F(T + "u2-04-project.json", "شنطةٌ من ورق", [
    S("home", "girl", "ماما، المِس قالت نعمل شنطة مدرسة من ورق!", p="girl:hold", cam="wide", card=("🎒", "a paper school bag")),
    S("home", "mom", "يلّا! ونعبّيها بأغراض المدرسة. بتتذكّروا أساميها؟", p="mom:point"),
    W("mom", "نتذكّر الكلمات: bag, book, crayon, eraser, pen, pencil, pencil case, ruler.",
      [("🎒", "bag", "حقيبة"), ("📕", "book", "كتاب"), ("🖍️", "crayon", "قلمُ تلوين"), ("🧽", "eraser", "ممحاة"),
       ("🖊️", "pen", "قلم"), ("✏️", "pencil", "قلمُ رصاص"), ("👝", "pencil case", "مقلمة"), ("📏", "ruler", "مسطرة")], title="picture dictionary", dur=20, set="home",
      stop=Q("✏️ It's a …", ["pencil", "pen"], 0, id="g1en1-proj2-f1")),
    PATH("mom", "سبع أغراض للشنطة: pen, pencil, ruler, book, crayon, eraser, و pencil case.",
         [("🖊️", "pen"), ("✏️", "pencil"), ("📏", "ruler"), ("📕", "book"), ("🖍️", "crayon"), ("🧽", "eraser"), ("👝", "pencil case")], title="pack the bag", dur=18, set="home",
         stop=Q("🖍️ It's a …", ["crayon", "ruler"], 0, id="g1en1-proj2-f2")),
    S("home", "boy", "pen، pencil، ruler، book… كلّهم بالشنطة!", p="boy:cheer", card=("🎒", "seven school things")),
    S("home", "boy", "وهاي الطابة؟ بحطّها؟", p="boy:hold", card=("⚽", "a ball?")),
    S("home", "mom", "لا! A ball is a toy. مش للمدرسة.", p="mom:point", card=("⚽", "It's a toy!"),
      stop=Q("⚽ The ball …", ["is a toy", "is for school"], 0, id="g1en1-proj2-f3")),
    SN("girl", "ليان حكت عن شنطتها.",
       [("In my school bag:", ["school", "bag:"], "في حقيبتي المدرسيّة:", "🎒"), ("I've got a book.", ["I've", "got"], "عندي كتاب.", "📕"),
        ("I've got a pencil case.", ["I've", "got"], "عندي مقلمة.", "👝"), ("I haven't got a ball!", ["haven't"], "ليس عندي كرة!", "⚽")], title="My school bag", dur=16, set="home",
       stop=Q("⚽ I ___ got a ball.", ["haven't", "have"], 0, id="g1en1-proj2-f4")),
    S("home", "boy", "وأنا: I've got a crayon. I haven't got a teddy!", p="boy:cheer", card=("🖍️", "I've got a crayon.")),
    S("home", "mom", "برافو! وانتبهوا على أغراضكم: Look after your things!", p="mom:cheer", card=("🎒", "Look after your things!")),
    S("home", "girl", "My school bag is ready! بكرا بفرجيها للمِس.", p="girl:cheer", cam="wide"),
], practice=ep(add=[
    choice("g1en1-proj2-p1", "🧸 A teddy is …", ["a toy", "a school thing"]),
    fill("g1en1-proj2-p2", "⚽ I haven't got a ___.", ["ball", "book"], prompt="Choose the word."),
]))


# ================================================================== unit 3
# ------------------------------------------------------------------ u3-01 classroom: «جولةٌ في صفّنا»
# The twins ask the teacher what things are called: What's this? It's a door / a window / a whiteboard; Who's this?
# This is our teacher; then the touch-and-say game.
F(T + "u3-01-classroom.json", "جولةٌ في صفّنا", [
    S("class", "teacher", "Good morning, children! Look at our classroom!", p="teacher:wave", cam="wide", card=("🏫", "Look at our classroom!")),
    S("class", "boy", "مِس، شو اسم هاد بالإنجليزي؟", p="boy:point", card=("🚪", "?")),
    SN("teacher", "منسأل: What's this? يعني شو هاد؟ والجواب: It's a door.",
       [("What's this?", ["What's", "this?"], "ما هذا؟", "❓"), ("It's a door.", ["It's"], "إنّه باب.", "🚪")], title="What's this?", dur=11,
       stop=Q("🚪 What's this?", ["It's a door.", "It's a window."], 0, id="g1en1-room1-f1")),
    S("class", "girl", "وهاد اللي بنشوف منه الشارع؟ What's this?", p="girl:point", card=("🪟", "What's this?")),
    S("class", "teacher", "It's a window. هاد شبّاك.", p="teacher:point", card=("🪟", "It's a window.")),
    W("teacher", "كلمات الصفّ: teacher معلّمة، whiteboard اللوح، door باب، window شبّاك.",
      [("👩‍🏫", "teacher", "معلّمة"), ("⬜", "whiteboard", "لوح"), ("🚪", "door", "باب"), ("🪟", "window", "نافذة")], title="our classroom", dur=13,
      stop=Q("⬜ It's a …", ["whiteboard", "door"], 0, id="g1en1-room1-f2")),
    S("class", "boy", "And this? It's a whiteboard!", p="boy:cheer", card=("⬜", "It's a whiteboard.")),
    S("class", "girl", "وإنتِ يا مِس؟ Who's this?", p="girl:point"),
    S("class", "teacher", "للناس منسأل Who's this؟ والجواب: This is our teacher. يعني هاي معلّمتنا.", p="teacher:cheer", card=("👩‍🏫", "This is our teacher."),
      stop=Q("👩‍🏫 This is our …", ["teacher", "window"], 0, id="g1en1-room1-f3")),
    PATH("teacher", "لعبة المس وقول: المس الشبّاك: It's a window. المس الباب: It's a door. المس اللوح: It's a whiteboard. والمعلّمة: It's a teacher.",
         [("🪟", "window"), ("🚪", "door"), ("⬜", "whiteboard"), ("👩‍🏫", "teacher")], title="Touch and say", dur=17),
    S("class", "girl", "لمست اللوح: It's a whiteboard! ولمست الشبّاك: It's a window!", p="girl:cheer", card=[("⬜", "whiteboard"), ("🪟", "window")]),
    S("class", "boy", "لمست الباب: It's a door!", p="boy:cheer", card=("🚪", "It's a door!"),
      stop=Q("🚪 Sami touches it. It's a …", ["door", "window"], 0, id="g1en1-room1-f4")),
    S("class", "teacher", "Well done! أشّروا على إشي واسألوا أصحابكم: What's this?", p="teacher:cheer", cam="wide"),
], practice=ep(add=[
    choice("g1en1-room1-p1", "⬜ What's this?", ["It's a whiteboard.", "It's a teacher."]),
    tf("g1en1-room1-p2", "🚪 It's a window.", False),
]))


# ------------------------------------------------------------------ u3-02 story «Find the pens»: «وين راحت الأقلام؟»
# In class the pens fall on the floor: Layan puts them in the pen pot, Sami moves the book from the chair to the desk.
# The classroom is tidy. Be tidy. Then chair, desk, floor, wall, on, the teacher's «Put the …» and the song.
F(T + "u3-02-story.json", "وين راحت الأقلام؟", [
    S("class", "teacher", "Good morning, children!", p="teacher:wave", cam="wide"),
    S("class", "girl", "Good morning, teacher!", p="girl:wave"),
    S("class", "boy", "Oh no! The pens are on the floor!", p="boy:point", card=("🖊️", "The pens are on the floor."),
      stop=Q("🖊️ The pens are on the …", ["floor", "window"], 0, id="g1en1-room2-f1")),
    S("class", "girl", "أنا بلمّهم وبحطّهم بالعلبة: in the pen pot.", p="girl:hold", card=("🫙", "in the pen pot")),
    S("class", "boy", "والكتاب على الكرسي: The book is on the chair. بحطّه على الطاولة.", p="boy:hold", card=("📕", "The book is on the chair.")),
    S("class", "teacher", "Sami puts the book on the desk. شاطر!", p="teacher:cheer", card=("📕", "on the desk"),
      stop=Q("Sami puts the book on the …", ["desk", "floor"], 0, id="g1en1-room2-f2")),
    S("class", "teacher", "The classroom is tidy. Well done, children!", p="teacher:cheer", cam="wide", card=("✨", "The classroom is tidy.")),
    SN("teacher", "والعبرة: خلّي كل إشي بمكانه.",
       [("Be tidy!", ["tidy!"], "كُنْ مُرتَّباً!", "✨")], dur=8,
       stop=Q("The pens are on the floor. You …", ["put them in the pen pot", "leave them"], 0, id="g1en1-room2-f3")),
    W("teacher", "كلمات جديدة: chair كرسي، desk طاولة، floor أرض، wall حيط.",
      [("🪑", "chair", "كرسيّ"), ("🗄️", "desk", "طاولة"), ("⬇️", "floor", "أرض"), ("🧱", "wall", "جدار")], title="new words", dur=13,
      stop=Q("🧱 It's a …", ["wall", "floor"], 0, id="g1en1-room2-f4")),
    SN("teacher", "و on يعني على. لإشي واحد منقول is، ولأكثر من واحد منقول are.",
       [("The book is on the chair.", ["is", "on"], "الكتابُ على الكرسيّ.", "📕"), ("The pens are on the floor.", ["are", "on"], "الأقلامُ على الأرض.", "🖊️")],
       title="on", dur=13),
    PATH("teacher", "واسمعوا كلامي: Put the book on the chair. Put the pens on the floor. Put the ruler on the desk. Put the teddy on the chair.",
         [("📕", "book → on the chair"), ("🖊️", "pens → on the floor"), ("📏", "ruler → on the desk"), ("🧸", "teddy → on the chair")], title="Put the …", dur=17),
    SN("teacher", "يلّا نغنّي أغنية الصفّ.",
       [("Chair and desk, floor and wall,", ["Chair", "desk,", "floor", "wall,"], "", "🪑"), ("in my classroom, I can see them all!", ["classroom,"], "", "🏫"),
        ("The book is on the chair, the pens are on the floor,", ["on"], "", "📕"), ("tidy, tidy, tidy up!", ["tidy,"], "", "✨")], title="♪ Tidy up", dur=18),
    S("class", "girl", "Tidy, tidy, tidy up! صفّنا مرتّب!", p="girl:cheer", cam="wide"),
], practice=ep(add=[
    fill("g1en1-room2-p1", "📕 The book is ___ the desk.", ["on", "is"], prompt="Choose the word."),
    tf("g1en1-room2-p2", "Layan puts the pens in the pen pot.", True),
]))


# ------------------------------------------------------------------ u3-03 phonics t m w i: «من البيت للصفّ»
# At home Sami counts his teddies (t) and Mum brings milk (m); in class the teacher waves (w) and an insect sits on
# the window (i). The twins sort the words and spell ten.
F(T + "u3-03-phonics.json", "من البيت للصفّ", [
    S("home", "boy", "ماما، عندي دببة كثير! One, two… ten teddies!", p="boy:cheer", cam="wide", card=("🧸", "ten teddies")),
    W("mom", "حرف T صوته ت: t, t, teddy. t, t, ten. t, t, two. و t, t, teacher.",
      [("🧸", "teddy", "t"), ("🔟", "ten", "t"), ("2️⃣", "two", "t"), ("👩‍🏫", "teacher", "t")], title="Tt", dur=14, set="home",
      stop=Q("2️⃣ two starts with …", ["t", "m"], 0, id="g1en1-ph3-f1")),
    S("home", "mom", "وهاي كاسة حليب: milk!", p="mom:hold", card=("🥛", "milk")),
    W("mom", "حرف M صوته م، والشفايف مسكّرة: m, m, milk. m, m, moon. m, m, mouse. m, m, mum.",
      [("🥛", "milk", "m"), ("🌙", "moon", "m"), ("🐭", "mouse", "m"), ("👩", "mum", "m")], title="Mm", dur=14, set="home",
      stop=Q("🥛 milk starts with …", ["m", "t"], 0, id="g1en1-ph3-f2")),
    S("home", "girl", "m, m, mum! إنتِ mum!", p="girl:cheer", card=("👩", "mum")),
    SORT("mom", "t ولّا m؟",
         [("🧸", "t"), ("🌙", "m")],
         [("👩‍🏫", "teacher", 0), ("🐭", "mouse", 1), ("2️⃣", "two", 0), ("👩", "mum", 1), ("🔟", "ten", 0), ("🌙", "moon", 1)], title="t or m?", dur=16, set="home"),
    S("class", "teacher", "Good morning! اليوم صوت w وصوت i.", p="teacher:wave", cam="wide", card=("🔤", "Ww  Ii")),
    W("teacher", "حرف W صوته و، والشفايف مدوّرة: w, w, wall. w, w, water. w, w, wave. w, w, whiteboard.",
      [("🧱", "wall", "w"), ("💧", "water", "w"), ("👋", "wave", "w"), ("⬜", "whiteboard", "w")], title="Ww", dur=15,
      stop=Q("⬜ whiteboard starts with …", ["w", "i"], 0, id="g1en1-ph3-f3")),
    S("class", "boy", "w, w, wave! Hello, Miss!", p="boy:wave", card=("👋", "wave")),
    W("teacher", "حرف I صوته إ قصيرة: i, i, igloo. i, i, in. i, i, ink. i, i, insect.",
      [("🛖", "igloo", "i"), ("📥", "in", "i"), ("🖋️", "ink", "i"), ("🐞", "insect", "i")], title="Ii", dur=14,
      stop=Q("🖋️ ink starts with …", ["i", "w"], 0, id="g1en1-ph3-f4")),
    S("class", "girl", "مِس، شوفي! insect على الشبّاك! i, i, insect!", p="girl:point", card=("🐞", "insect")),
    SORT("teacher", "w ولّا i؟",
         [("👋", "w"), ("🐞", "i")],
         [("⬜", "whiteboard", 0), ("📥", "in", 1), ("🧱", "wall", 0), ("🛖", "igloo", 1), ("💧", "water", 0), ("🐞", "insect", 1)], title="w or i?", dur=16),
    S("class", "teacher", "ومنكتب ten: t, e, n. Ten!", p="teacher:point", card=("🔟", "t · e · n")),
    S("class", "boy", "t, m, w, i! سمعناهم كلّهم!", p="boy:cheer", cam="wide"),
], practice=ep(add=[
    bins("g1en1-ph3-p1", "w or i?", [("👋", "w"), ("🐞", "i")], [("💧", "water", 0), ("🖋️", "ink", 1), ("👋", "wave", 0), ("🛖", "igloo", 1)]),
    tf("g1en1-ph3-p2", "🐭 mouse starts with m.", True),
]))


# ------------------------------------------------------------------ u3-04 project: «علبةُ الأقلام»
# The class makes pen pots: The pens are in my pen pot, the pen pot is on the desk. The teacher goes over the unit's
# words, then everyone tidies the classroom: six things go where she says.
F(T + "u3-04-project.json", "علبةُ الأقلام", [
    S("class", "teacher", "اليوم منعمل علبة أقلام: a pen pot!", p="teacher:hold", cam="wide", card=("🫙", "a pen pot")),
    S("class", "girl", "أنا لوّنت علبتي وحطّيت فيها أقلامي!", p="girl:hold", card=("🫙", "my pen pot")),
    SN("teacher", "منقول: The pens are in my pen pot. يعني جوّا العلبة. The pen pot is on the desk. يعني على الطاولة.",
       [("The pens are in my pen pot.", ["in"], "الأقلامُ في علبتي.", "🖊️"), ("The pen pot is on the desk.", ["on"], "العلبةُ على الطاولة.", "🗄️")],
       title="My pen pot", dur=14,
       stop=Q("🫙 The pen pot is on the …", ["desk", "floor"], 0, id="g1en1-proj3-f1")),
    S("class", "boy", "in يعني جوّا، و on يعني فوق!", p="boy:point", card=[("📥", "in"), ("⬆️", "on")]),
    W("teacher", "نتذكّر كلمات الوحدة: chair, desk, door, floor, teacher, wall, whiteboard, window.",
      [("🪑", "chair", "كرسيّ"), ("🗄️", "desk", "طاولة"), ("🚪", "door", "باب"), ("⬇️", "floor", "أرض"),
       ("👩‍🏫", "teacher", "معلّمة"), ("🧱", "wall", "جدار"), ("⬜", "whiteboard", "لوح"), ("🪟", "window", "نافذة")], title="picture dictionary", dur=20,
      stop=Q("🪑 It's a …", ["chair", "door"], 0, id="g1en1-proj3-f2")),
    S("class", "girl", "Who's this? This is our teacher!", p="girl:point", card=("👩‍🏫", "This is our teacher.")),
    S("class", "teacher", "Yes! وهاي علبتي: The pens are in my pen pot. وهلّق رتّبوا الصفّ، اسمعوا كلامي!", p="teacher:point", cam="wide", card=("🫙", "The pens are in my pen pot.")),
    PATH("teacher", "Put the book on the chair. Put the pens on the floor. Put the ruler on the desk. Put the crayon on the desk. Put the bag on the floor. Put the teddy on the chair.",
         [("📕", "book → on the chair"), ("🖊️", "pens → on the floor"), ("📏", "ruler → on the desk"), ("🖍️", "crayon → on the desk"),
          ("🎒", "bag → on the floor"), ("🧸", "teddy → on the chair")], title="Put the …", dur=22,
         stop=Q("🎒 Put the bag on the …", ["floor", "chair"], 0, id="g1en1-proj3-f3")),
    S("class", "girl", "The teddy is on the chair!", p="girl:cheer", card=("🧸", "The teddy is on the chair.")),
    S("class", "boy", "And the bag is on the floor!", p="boy:cheer", card=("🎒", "The bag is on the floor."),
      stop=Q("🧸 The teddy is on the …", ["chair", "floor"], 0, id="g1en1-proj3-f4")),
    S("class", "teacher", "Well done! Be tidy! فرجوا علب الأقلام لعيلتكم.", p="teacher:cheer", cam="wide"),
], practice=ep(add=[
    fill("g1en1-proj3-p1", "🖊️ The pens are ___ my pen pot.", ["in", "on"], prompt="Choose the word."),
    tf("g1en1-proj3-p2", "🎒 The bag is on the chair.", False),
]))


# ================================================================== unit 4
# ------------------------------------------------------------------ u4-01 toys: «روبوتُ سامي الجديد»
# Dad brings Sami a new robot: I'm happy! The toys ball, car, robot, teddy and What colour is it?; Mum has them colour
# the toys; Layan's teddy is lost (I'm sad) and found; what makes us happy or sad.
F(T + "u4-01-toys.json", "روبوتُ سامي الجديد", [
    S("home", "dad", "سامي، جبتلك هديّة!", p="dad:hold", cam="wide", card=("🎁", "a present")),
    S("home", "boy", "Wow! A robot! I've got a new toy. I'm happy!", p="boy:cheer", card=("🤖", "I'm happy!")),
    W("dad", "أسماء الألعاب: ball طابة، car سيّارة، robot روبوت، teddy دبدوب.",
      [("⚽", "ball", "كرة"), ("🚗", "car", "سيّارة"), ("🤖", "robot", "روبوت"), ("🧸", "teddy", "دبدوب")], title="my toys", dur=13, set="home",
      stop=Q("🚗 It's a …", ["car", "ball"], 0, id="g1en1-toy1-f1")),
    S("home", "girl", "What colour is it?", p="girl:point", card=("🤖", "What colour is it?")),
    S("home", "boy", "It's green!", p="boy:cheer", card=("🟢", "It's green.")),
    SN("dad", "منسأل عن اللون: What colour is it? يعني شو لونه؟ والجواب: It's green.",
       [("What colour is it?", ["What", "colour"], "ما لونُه؟", "❓"), ("It's green.", ["green."], "إنّه أخضر.", "🤖")], title="What colour is it?", dur=12, set="home",
       stop=Q("⚽🔵 What colour is it?", ["It's blue.", "It's red."], 0, id="g1en1-toy1-f2")),
    S("home", "girl", "طابتي: It's blue!", p="girl:hold", card=("⚽", "It's blue.")),
    S("home", "boy", "وسيّارتي: It's red! والدبدوب: It's brown.", p="boy:point", card=[("🚗", "red"), ("🧸", "brown")]),
    S("home", "mom", "يلّا نلوّن الألعاب: Make the car red. Make the ball blue. Make the robot green.", p="mom:point",
      card=[("🚗", "red car"), ("⚽", "blue ball"), ("🤖", "green robot")]),
    S("home", "girl", "Oh no! دبدوبي ضاع… I'm sad.", p="girl:think", card=("😢", "I'm sad.")),
    SN("mom", "I'm happy يعني مبسوط، و I'm sad يعني زعلان.",
       [("I'm happy!", ["happy!"], "أنا سعيد!", "😀"), ("I'm sad.", ["sad."], "أنا حزين.", "😢")], title="happy · sad", dur=10, set="home",
       stop=Q("🧸 Layan's teddy is lost. She's …", ["sad", "happy"], 0, id="g1en1-toy1-f3")),
    S("home", "boy", "لقيته تحت الكنباية! Here's your teddy!", p="boy:hold", card=("🧸", "Here's your teddy!")),
    FORK("mom", "شو بيخلّينا happy، وشو بيخلّينا sad؟", "happy 😀", "sad 😢",
         [("🎁", "a new toy"), ("🤝", "play with friends"), ("🧸", "share toys")], [("💔", "a broken toy"), ("🔍", "my teddy is lost"), ("🌧️", "no park today")],
         dur=15, set="home"),
    S("home", "girl", "I'm happy! يلّا نلعب مع بعض.", p="girl:cheer", cam="wide"),
], practice=ep(add=[
    choice("g1en1-toy1-p1", "🤖🟢 What colour is it?", ["It's green.", "It's brown."]),
    fill("g1en1-toy1-p2", "🧸 It's ___. 🟤", ["brown", "blue"], prompt="Choose the word."),
]))


# ------------------------------------------------------------------ u4-02 story «Let's share»: «يلّا نتشارك!»
# At the park Layan's favourite toy is her doll, but she is sad: she hasn't got a train. Sami gives her his:
# «Here you are! Let's share!» Everyone is happy. Then train, plane, doll, yoyo, What's your favourite toy?, the song.
F(T + "u4-02-story.json", "يلّا نتشارك!", [
    S("park", "dad", "وصلنا الحديقة! The children are in the park.", p="dad:point", cam="wide", card=("🌳", "in the park")),
    S("park", "boy", "Look! A train and a plane! هاي ألعابي.", p="boy:hold", card=[("🚂", "a train"), ("✈️", "a plane")]),
    S("park", "dad", "Layan, what's your favourite toy?", p="dad:point"),
    S("park", "girl", "It's my doll!", p="girl:hold", card=("🪆", "It's my doll.")),
    SN("dad", "منسأل: What's your favourite toy? يعني شو لعبتك المفضّلة؟ والجواب: It's my doll.",
       [("What's your favourite toy?", ["favourite"], "ما لعبتُك المفضّلة؟", "❓"), ("It's my doll.", ["my"], "إنّها دميتي.", "🪆")], dur=12, set="park",
       stop=Q("🪆 What's Layan's favourite toy?", ["her doll", "a plane"], 0, id="g1en1-toy2-f1")),
    S("park", "girl", "بس أنا بدّي ألعب بالقطار… I haven't got a train.", p="girl:think", card=("😢", "I haven't got a train.")),
    S("park", "dad", "Layan is sad. She hasn't got a train.", p="dad:think", card=("😢", "Layan is sad."),
      stop=Q("😢 Layan is sad. She hasn't got a …", ["train", "doll"], 0, id="g1en1-toy2-f2")),
    S("park", "boy", "Here you are, Layan! Let's share!", p="boy:hold", card=("🚂", "Here you are!")),
    S("park", "dad", "The children share their toys. Everyone is happy!", p="dad:cheer", cam="wide", card=("😀", "Everyone is happy!")),
    SN("dad", "والعبرة: شارك أصحابك بألعابك.",
       [("Share!", ["Share!"], "شارِكْ!", "🤝"), ("Let's share!", ["share!"], "لنتشاركْ!", "🧸")], dur=9, set="park",
       stop=Q("Your friend hasn't got a toy. You say …", ["Let's share!", "Go home!"], 0, id="g1en1-toy2-f3")),
    W("dad", "كلمات جديدة: train قطار، plane طيّارة، doll دمية، yoyo يويو.",
      [("🚂", "train", "قطار"), ("✈️", "plane", "طائرة"), ("🪆", "doll", "دمية"), ("🪀", "yoyo", "يويو")], title="new toys", dur=13, set="park",
      stop=Q("🪀 It's a …", ["yoyo", "train"], 0, id="g1en1-toy2-f4")),
    S("park", "boy", "My favourite toy is my yoyo! Round and round!", p="boy:cheer", card=("🪀", "my yoyo")),
    SN("dad", "يلّا نغنّي أغنية الألعاب.",
       [("Train and plane, doll and yoyo,", ["Train", "plane,", "doll", "yoyo,"], "", "🚂"), ("let's play together, let's share!", ["share!"], "", "🤝"),
        ("What's your favourite toy?", ["favourite"], "", "❓"), ("It's my yoyo, round and round!", ["yoyo,"], "", "🪀")], title="♪ Let's share", dur=18, set="park"),
    S("park", "girl", "Let's play together! صرنا كلّنا مبسوطين.", p="girl:cheer", cam="wide"),
], practice=ep(fix=[("أهلاً! Our Team بالحديقة ومعهم ألعابهم. يلّا نسمع القصّة.", "أهلاً! ليان وسامي بالحديقة ومعهم ألعابهم. يلّا نشوف القصّة."),
                    ("Why is Sue sad?", "Why is Layan sad?")],
   add=[
    tf("g1en1-toy2-p1", "Sami shares his train with Layan.", True),
    choice("g1en1-toy2-p2", "🪆 What's your favourite toy?", ["It's my doll.", "It's red."]),
]))


# ------------------------------------------------------------------ u4-03 phonics: «بطاقاتُ الأصوات»
# Mum's sound cards: say each sound, then put them together to read a word: the a words (cat, mat, sad, cap, map,
# tap, bat), the e words (red, web, bed, wet) and sit; the twins sort them by the sound in the middle.
F(T + "u4-03-phonics.json", "بطاقاتُ الأصوات", [
    S("home", "mom", "معي بطاقات أصوات. منقول كل صوت، وبعدين منجمّعهم ومنقرأ كلمة!", p="mom:hold", cam="wide", card=("🃏", "c · a · t")),
    S("home", "girl", "c… a… t… Cat!", p="girl:cheer", card=("🐱", "c-a-t → cat")),
    VF("mom", "بصوت a: c-a-t بتصير cat، m-a-t بتصير mat، و s-a-d بتصير sad.",
       [("c-a-t", "cat", "🐱", "قطّة"), ("m-a-t", "mat", "🟫", "سجّادةٌ صغيرة"), ("s-a-d", "sad", "😢", "حزين")], title="a words", dur=14, set="home",
       stop=Q("m-a-t is …", ["mat", "map"], 0, id="g1en1-ph4-f1")),
    S("home", "boy", "دوري! r… e… d… Red!", p="boy:cheer", card=("🔴", "r-e-d → red")),
    VF("mom", "بصوت e: r-e-d بتصير red، w-e-b بتصير web، b-e-d بتصير bed، و w-e-t بتصير wet.",
       [("r-e-d", "red", "🔴", "أحمر"), ("w-e-b", "web", "🕸️", "شبكةُ عنكبوت"), ("b-e-d", "bed", "🛏️", "سرير"), ("w-e-t", "wet", "💦", "مبلول")],
       title="e words", dur=16, set="home",
       stop=Q("b-e-d is …", ["bed", "red"], 0, id="g1en1-ph4-f2")),
    S("home", "girl", "s… i… t… Sit! يعني اقعد.", p="girl:point", card=("🪑", "s-i-t → sit")),
    S("home", "mom", "صح! وهاي بصوت i. Sit, Sami! اقعد جنبي.", p="mom:point"),
    VF("mom", "وكمان بصوت a: c-a-p بتصير cap، m-a-p بتصير map، t-a-p بتصير tap، و b-a-t بتصير bat.",
       [("c-a-p", "cap", "🧢", "قبّعة"), ("m-a-p", "map", "🗺️", "خريطة"), ("t-a-p", "tap", "🚰", "حنفيّة"), ("b-a-t", "bat", "🦇", "خفّاش")],
       title="more a words", dur=16, set="home",
       stop=Q("t-a-p is …", ["tap", "cap"], 0, id="g1en1-ph4-f3")),
    S("home", "boy", "cat، mat، sad، cap، map، tap، bat… كلّهم فيهم a!", p="boy:cheer", card=[("🐱", "cat"), ("🗺️", "map"), ("🦇", "bat")]),
    SORT("mom", "يلّا نصنّف: بنصّ الكلمة a ولّا e ولّا i؟",
         [("🐱", "a"), ("🔴", "e"), ("🪑", "i")],
         [("🐱", "cat", 0), ("🔴", "red", 1), ("🪑", "sit", 2), ("🗺️", "map", 0), ("🕸️", "web", 1), ("🦇", "bat", 0), ("🛏️", "bed", 1)], title="a, e or i?", dur=18, set="home",
         stop=Q("🕸️ web has the sound …", ["e", "a"], 0, id="g1en1-ph4-f4")),
    S("home", "girl", "w… e… t… Wet! إيدي wet من الماي.", p="girl:cheer", card=("💦", "w-e-t → wet")),
    S("home", "mom", "برافو! صرتوا تقرأوا كلمات لحالكم!", p="mom:cheer", cam="wide"),
], practice=ep(add=[
    choice("g1en1-ph4-p1", "Read: s-a-d", ["sad", "sit"]),
    tf("g1en1-ph4-p2", "t-a-p is tap.", True),
]))


# ------------------------------------------------------------------ u4-04 project: «صندوقُ ألعابِ التوأم»
# The twins make a toy box with Mum: the unit's eight toys, My car is red, My plane is yellow, My favourite toy is my
# train, it's orange; they colour seven toys as Mum says and share the box.
F(T + "u4-04-project.json", "صندوقُ ألعابِ التوأم", [
    S("home", "mom", "يلّا نعمل صندوق ألعاب: a toy box!", p="mom:hold", cam="wide", card=("📦", "a toy box")),
    W("mom", "نتذكّر الألعاب: ball, car, doll, plane, robot, teddy, train, yoyo.",
      [("⚽", "ball", "كرة"), ("🚗", "car", "سيّارة"), ("🪆", "doll", "دمية"), ("✈️", "plane", "طائرة"),
       ("🤖", "robot", "روبوت"), ("🧸", "teddy", "دبدوب"), ("🚂", "train", "قطار"), ("🪀", "yoyo", "يويو")], title="picture dictionary", dur=20, set="home",
      stop=Q("🚂 It's a …", ["train", "plane"], 0, id="g1en1-proj4-f1")),
    S("home", "boy", "بحطّ سيّارتي: My car is red!", p="boy:hold", card=("🚗", "My car is red.")),
    S("home", "girl", "وطيّارتي: My plane is yellow!", p="girl:hold", card=("✈️", "My plane is yellow."),
      stop=Q("✈️ Layan's plane is …", ["yellow", "red"], 0, id="g1en1-proj4-f2")),
    SN("mom", "منحكي عن لون اللعبة: My car is red. My plane is yellow.",
       [("My car is red.", ["red."], "سيّارتي حمراء.", "🚗"), ("My plane is yellow.", ["yellow."], "طائرتي صفراء.", "✈️")], title="My toy box", dur=11, set="home"),
    S("home", "girl", "ودميتي: My doll is pink!", p="girl:cheer", card=("🪆", "My doll is pink.")),
    S("home", "mom", "What's your favourite toy, Sami?", p="mom:point"),
    S("home", "boy", "My favourite toy is my train. It's orange!", p="boy:cheer", card=("🚂", "It's orange!"),
      stop=Q("🚂 Sami's train is …", ["orange", "blue"], 0, id="g1en1-proj4-f3")),
    PATH("mom", "ولوّنوا كل لعبة باللون اللي بتسمعوه: a red car, a blue ball, a yellow plane, a green robot, an orange train, a pink doll, a red yoyo.",
         [("🚗", "red car"), ("⚽", "blue ball"), ("✈️", "yellow plane"), ("🤖", "green robot"), ("🚂", "orange train"), ("🪆", "pink doll"), ("🪀", "red yoyo")],
         title="Make the … ", dur=20, set="home"),
    S("home", "boy", "A green robot, an orange train, a red yoyo… لوّنّاهم كلّهم!", p="boy:cheer", card=[("🤖", "green"), ("🚂", "orange"), ("🪀", "red")]),
    S("home", "girl", "الصندوق إلنا الإثنين: Let's share our toys!", p="girl:cheer", card=("🤝", "Let's share our toys!"),
      stop=Q("🤝 Sami and Layan … their toys.", ["share", "break"], 0, id="g1en1-proj4-f4")),
    S("home", "dad", "Well done! صندوق حلو كثير!", p="dad:cheer", cam="wide"),
], practice=ep(add=[
    fill("g1en1-proj4-p1", "🚗 My car is ___. 🔴", ["red", "yellow"], prompt="Choose the word."),
    choice("g1en1-proj4-p2", "🧸 What's this?", ["teddy", "robot"]),
]))


# ================================================================== unit 5
# ------------------------------------------------------------------ u5-01 days of the week: «روزنامةُ الأسبوع»
# Layan writes the days of the week on the calendar with Mum: seven days from Sunday, what comes after and before,
# school days and the weekend in Jordan; on Sunday in class they sing the days song.
F(T + "u5-01-days.json", "روزنامةُ الأسبوع", [
    S("home", "girl", "ماما، بدّي أكتب أيّام الأسبوع عالروزنامة بالإنجليزي!", p="girl:hold", cam="wide", card=("🗓️", "days of the week")),
    PATH("mom", "الأسبوع بيبلّش بالأحد: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.",
         [("☀️", "Sunday", "الأحد"), ("📘", "Monday", "الاثنين"), ("📗", "Tuesday", "الثلاثاء"), ("📙", "Wednesday", "الأربعاء"),
          ("📕", "Thursday", "الخميس"), ("🕌", "Friday", "الجمعة"), ("🎈", "Saturday", "السبت")], title="days of the week", dur=24, set="home",
         stop=Q("Sunday, ___, Tuesday", ["Monday", "Friday"], 0, id="g1en1-days-f1")),
    S("home", "boy", "عدّيتهم: سبعة! Seven days!", p="boy:cheer", card=("7️⃣", "seven days")),
    SN("mom", "بالأسبوع سبع أيّام.",
       [("There are seven days in a week.", ["seven", "days"], "في الأسبوعِ سبعةُ أيّام.", "🗓️")], dur=9, set="home",
       stop=Q("There are ___ days in a week.", ["seven", "ten"], 0, id="g1en1-days-f2")),
    S("home", "girl", "شو بيجي بعد Monday؟", p="girl:think"),
    S("home", "mom", "بعد Monday بيجي Tuesday. وقبل Saturday بيجي Friday.", p="mom:point",
      card=[("📘", "Monday → Tuesday"), ("🕌", "Friday → Saturday")],
      stop=Q("What day comes after Tuesday?", ["Wednesday", "Sunday"], 0, id="g1en1-days-f3")),
    S("home", "boy", "وبأيّ أيّام منروح عالمدرسة؟", p="boy:think"),
    SORT("mom", "بالأردن أوّل يوم مدرسة Sunday، والعطلة Friday و Saturday: the weekend.",
         [("🏫", "school day"), ("🏠", "weekend")],
         [("☀️", "Sunday", 0), ("📘", "Monday", 0), ("📗", "Tuesday", 0), ("📙", "Wednesday", 0), ("📕", "Thursday", 0), ("🕌", "Friday", 1), ("🎈", "Saturday", 1)],
         title="school day or weekend?", dur=20, set="home",
         stop=Q("🕌 Friday is …", ["the weekend", "a school day"], 0, id="g1en1-days-f4")),
    S("class", "teacher", "Good morning! Today is Sunday. أوّل يوم مدرسة بالأسبوع.", p="teacher:wave", cam="wide", card=("☀️", "Today is Sunday.")),
    SN("teacher", "يلّا نغنّي أغنية الأيّام.",
       [("Sunday, Monday, Tuesday, Wednesday,", ["Sunday,"], "", "🗓️"), ("Thursday, Friday, Saturday!", ["Saturday!"], "", "🎈"),
        ("Seven days, seven days,", ["Seven"], "", "7️⃣"), ("seven days in a week!", ["week!"], "", "🎵")], title="♪ Days of the week", dur=16),
    S("class", "girl", "Seven days in a week! وبكرا Monday!", p="girl:cheer"),
    S("class", "teacher", "Well done! بتعرفوا شو اليوم؟ قولوه بالإنجليزي.", p="teacher:cheer", cam="wide"),
], practice=ep(fix=[("أهلاً! Meg عندها أسبوع مليان شغل. يلّا نتعلّم أيّام الأسبوع بالإنجليزي.", "أهلاً! ليان وسامي عندهم أسبوع مليان شغل. يلّا نتعلّم أيّام الأسبوع بالإنجليزي.")],
   add=[
    order("g1en1-days-p1", "Put the days in order.", ["Wednesday", "Thursday", "Friday", "Saturday"]),
    tf("g1en1-days-p2", "Friday is the weekend in Jordan.", True),
]))
