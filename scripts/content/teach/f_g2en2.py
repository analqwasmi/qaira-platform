"""Grade 2 English, term 2: lesson films. Each lesson has its own short story with the twins Layan and Sami and their
family (never the book's own team: Bo, Atomic, Tom, Laila); the explanation is spoken in Arabic (Jordanian), and only
the English being taught is said in English. The helpers and inserts are the grade-4 ones (f_g4en1: words, sentences,
chats, word forms; sort, cards, path, fork). The book's picture stories are told again by the twins in the same order,
so the story questions stay; the few that name the book's team are rewritten to name ours (`fix`). The short readings
(Eman's animals in Jordan, Saleem's Eid) come in as videos from the twins' friends. After the film: the labs, exercises,
games and the quiz; no text pages."""
from lib import F, I, Q, S
from f_g4sc1 import choice, fill, tf
from f_g4en1 import CARDS, CH, FORK, PATH, SN, SORT, VF, W, ep

T = "grade2-english-t2/"


# ================================================================== unit 0
# ------------------------------------------------------------------ u0-01 welcome back: «وين دمية ليان؟»
# Layan can't find her doll: the family looks through the toys (in, on, under); Sami packs his pencil case; Dad shows the
# family photos (Who's this? He's got blue eyes); cousin Huda asks politely to play with Sami's new kite; Be tidy!
F(T + "u0-01-hello.json", "وين دمية ليان؟", [
    S("home", "girl", "ماما! وين دميتي؟ Where's my doll? شعرها أحمر!", p="girl:think", cam="wide", card=("🪆", "Where's my doll?")),
    S("home", "mom", "يلّا ندوّر بين الألعاب. منتذكّر أساميها بالإنجليزي؟", p="mom:point"),
    W("mom", "الألعاب: kite طيّارة ورق، plane طيّارة، yoyo يويو، building set مكعّبات، action figure بطل، teddy دبدوب، doll دمية، و dinosaur ديناصور.",
      [("🪁", "kite", "طائرةٌ ورقيّة"), ("✈️", "plane", "طائرة"), ("🪀", "yoyo", "يويو"), ("🧱", "building set", "مكعّبات"),
       ("🦸", "action figure", "دميةُ بطل"), ("🧸", "teddy", "دبدوب"), ("🪆", "doll", "دمية"), ("🦖", "dinosaur", "ديناصور")], title="toys", dur=22, set="home",
      stop=Q("🧱 What's this?", ["building set", "action figure"], 0, id="g2en2-hello-s1")),
    S("home", "boy", "شوفي! إشي إله شعر أحمر! It's got red hair. It's under the kite!", p="boy:point", card=("🪁", "under the kite")),
    SN("mom", "in يعني جوّا، on يعني فوق، و under يعني تحت. الدمية تحت الطيّارة، والدبدوب فوق الرفّ، والديناصور جوّا الصندوق.",
       [("The doll is under the kite.", ["under"], "الدميةُ تحتَ الطائرةِ الورقيّة.", "🪆"), ("The teddy is on the shelf. It's got blue eyes.", ["on"], "الدبدوبُ على الرفّ. عيناه زرقاوان.", "🧸"),
        ("The dinosaur is in the box. It's got black arms.", ["in"], "الديناصورُ في الصندوق. ذراعاه سوداوان.", "🦖")], title="in, on, under", dur=18, set="home",
       stop=Q("🧸 The teddy is ___ the shelf.", ["on", "under"], 0, id="g2en2-hello-s2")),
    S("home", "girl", "لقيتها! شكراً سامي!", p="girl:cheer", card=("🪆", "My doll!")),
    W("boy", "وأنا بجهّز مقلمتي للمدرسة: pencil قلم رصاص، pencil case مقلمة، scissors مقص، eraser محّاية، pen قلم حبر، ruler مسطرة، و pencil sharpener برّاية.",
      [("✏️", "pencil", "قلمُ رصاص"), ("👝", "pencil case", "مقلمة"), ("✂️", "scissors", "مقصّ"), ("🧽", "eraser", "ممحاة"),
       ("🖊️", "pen", "قلمُ حبر"), ("📏", "ruler", "مسطرة"), ("🔧", "pencil sharpener", "مبراة")], title="classroom objects", dur=20, set="home",
      stop=Q("📏 What's this?", ["ruler", "pen"], 0, id="g2en2-hello-s3")),
    SN("boy", "المسطرة جوّا المقلمة، والقلم فوق الطاولة، والمقص تحت الكرسي.",
       [("The ruler is in the pencil case.", ["in"], "المسطرةُ في المقلمة.", "📏"), ("The pen is on the desk.", ["on"], "القلمُ على الطاولة.", "🖊️"),
        ("The scissors are under the chair.", ["under"], "المقصُّ تحتَ الكرسيّ.", "✂️")], dur=14, set="home"),
    W("dad", "وهاي صور العيلة: brother أخ، sister أخت، grandad سيدي، granny ستّي، uncle عمّي، aunt عمّتي، و cousin ابن عمّي.",
      [("👦", "brother", "أخ"), ("👧", "sister", "أخت"), ("👴", "grandad", "جدّ"), ("👵", "granny", "جدّة"),
       ("👨", "uncle", "عمّ"), ("👩", "aunt", "عمّة"), ("🧒", "cousin", "ابنُ العمّ")], title="family", dur=20, set="home"),
    SN("dad", "ومنسأل: Who's this? مين هاد؟ ومنوصف: He's got للولد، و She's got للبنت، و I've got لحالي.",
       [("Who's this? It's my uncle.", ["Who's", "this?"], "مَن هذا؟ إنّه عمّي.", "👨"), ("He's got blue eyes.", ["He's", "got"], "عيناه زرقاوان.", "🔵"),
        ("She's got green eyes.", ["She's", "got"], "عيناها خضراوان.", "🟢"), ("My name is Layan. I've got brown hair.", ["I've", "got"], "اسمي ليان. شعري بنّيّ.", "👧")], dur=20, set="home",
       stop=Q("👴 Who's this?", ["It's my grandad.", "It's my sister."], 0, id="g2en2-hello-s4")),
    CH("boy", "وإجت بنت عمّي هدى، وشافت طيّارتي الورق الجديدة، واستأذنت بأدب.",
       [("🧒", "Excuse me. What's this? Is this your kite?"), ("👦", "Yes, it is. It's my new kite.", True), ("🧒", "Can I play with it, please?"),
        ("👦", "Yes, of course. Let's play together.", True), ("🧒", "Thank you!")], title="sharing your toys", dur=18, set="home",
       stop=Q("Is this your kite? ✅", ["Yes, it is.", "Thank you!"], 0, id="g2en2-hello-s5")),
    S("home", "mom", "وبعد اللعب، كل لعبة بترجع عالصندوق. Be tidy!", p="mom:point girl:cheer boy:cheer", cam="wide", card=("📦", "Be tidy!")),
], practice=ep(fix=[("يلّا نلعب بألعاب Our Team ونتذكّر", "يلّا نلعب بألعاب ليان وسامي ونتذكّر"),
                    ('"e": "🤖", "t": "Bo is in the box."', '"e": "✈️", "t": "The plane is in the box."'), ("Bo is in the box.", "The plane is in the box.")],
    add=[
    tf("g2en2-hello-p1", "🦖 The dinosaur is in the box.", True),
    fill("g2en2-hello-p2", "👨 ___ got blue eyes.", ["He's", "She's"], prompt="Complete."),
]))


# ================================================================== unit 5
# ------------------------------------------------------------------ u5-01 animals: «سامي بيساعد الحيوانات»
# Dad takes the twins to help at an animal rescue centre: the ten animals, one mouse → two mice, one fish → two fish,
# «What are these? They're …», «What's this? It's a …», where each animal goes (water, cage, garden) and the chant.
F(T + "u5-01-animals.json", "سامي بيساعد الحيوانات", [
    S("road", "dad", "اليوم رايحين نساعد بمركز إنقاذ الحيوانات! Let's help the animals!", p="dad:point", cam="wide", card=("🏥", "the rescue centre")),
    S("park", "girl", "شوف يا سامي! في قطط وبطّ وأرانب!", p="girl:point", cam="wide"),
    W("dad", "خلّونا نتعلّم أساميهم: cat قطّة، duck بطّة، rabbit أرنب، hamster هامستر، و mouse فار.",
      [("🐱", "cat", "قطّة"), ("🦆", "duck", "بطّة"), ("🐰", "rabbit", "أرنب"), ("🐹", "hamster", "هامستر"), ("🐭", "mouse", "فأر")], title="animals (1)", dur=16, set="park",
      stop=Q("🐰 What's this?", ["rabbit", "cat"], 0, id="g2en2-an1-s1")),
    W("dad", "وكمان: parrot ببغاء، tortoise سلحفاة، snake أفعى، fish سمكة، و spider عنكبوت.",
      [("🦜", "parrot", "ببغاء"), ("🐢", "tortoise", "سلحفاة"), ("🐍", "snake", "أفعى"), ("🐟", "fish", "سمكة"), ("🕷️", "spider", "عنكبوت")], title="animals (2)", dur=16, set="park",
      stop=Q("🦜 What's this?", ["parrot", "duck"], 0, id="g2en2-an1-s2")),
    S("park", "boy", "بابا، بهالقفص في فار… لا، في فيران كثير!", p="boy:point", card=("🐭🐭", "")),
    VF("dad", "لمّا يكونوا أكثر من واحد منزيد s: cat بتصير cats. بس انتبهوا: mouse بتصير mice، و fish بتضلّ fish!",
       [("cat", "cats", "🐱"), ("rabbit", "rabbits", "🐰"), ("duck", "ducks", "🦆"), ("mouse", "mice", "🐭"), ("fish", "fish", "🐟")], title="one → two", dur=16, set="park",
       stop=Q("🐭🐭 two …", ["mice", "mouses"], 0, id="g2en2-an1-s3")),
    CH("girl", "ليان سألت بابا عن الحيوانات.",
       [("👧", "What are these?"), ("👨", "They're hamsters.", True), ("👧", "What's this?"), ("👨", "It's a tortoise.", True)], title="What are these?", dur=14, set="park"),
    SN("dad", "لأكثر من واحد منسأل What are these? والجواب They're. ولواحد منسأل What's this? والجواب It's a.",
       [("What are these? They're cats.", ["these?", "They're"], "ما هذه؟ إنّها قطط.", "🐱🐱"), ("What's this? It's a tortoise.", ["this?", "It's"], "ما هذا؟ إنّها سلحفاة.", "🐢")], dur=14, set="park",
       stop=Q("🐱🐱 What are these?", ["They're cats.", "It's a cat."], 0, id="g2en2-an1-s4")),
    SORT("dad", "وكل حيوان إله مكان: السمك والبطّ بالمي، والهامستر والببغاء والفيران بالقفص، والسلاحف والأرانب بالحديقة.",
         [("💧", "water"), ("🏠", "cage"), ("🌳", "garden")],
         [("🐟", "fish", 0), ("🦆", "ducks", 0), ("🐹", "hamsters", 1), ("🦜", "parrots", 1), ("🐭", "mice", 1), ("🐢", "tortoises", 2), ("🐰", "rabbits", 2)],
         title="the rescue centre", dur=18, set="park"),
    SN("girl", "وغنّينا ونحنا بنطعميهم!",
       [("What are these? They're cats. What are these? They're hamsters.", ["They're"], "", "🎵"), ("Cats, hamsters and rabbits. Ducks and mice.", ["mice."], "", "🐰"),
        ("One, two, three animals, four. Can you help me find some more?", ["more?"], "", "🔢")], title="♪ What are these?", dur=16, set="park"),
    S("park", "dad", "شاطرين! Take care of animals!", p="dad:cheer girl:cheer boy:cheer", cam="wide", card=("💚", "Take care of animals!")),
], practice=ep(add=[
    fill("g2en2-an1-p1", "🐟🐟 They're ___.", ["fish", "fishes"], prompt="Complete."),
    tf("g2en2-an1-p2", "🐱🐱 What are these? They're cats.", True),
]))


# ------------------------------------------------------------------ u5-02 story: «مفاجأةُ السلحفاة»
# The book's story told by the twins at the rescue centre: ducks and small baby rabbits, white mice and snakes, a big
# spider with eight legs, a basket of eggs; the centre's cat jumps at it, «Be careful, Sami»; no feathers but a shell:
# six baby tortoises. Take care of animals.
F(T + "u5-02-story.json", "مفاجأةُ السلحفاة", [
    S("park", "dad", "Look. Let's help the animals!", p="dad:point", cam="wide", card=("🏥", "Let's help the animals!")),
    S("park", "girl", "Good idea! Yes! I like animals!", p="girl:cheer"),
    SN("dad", "هدول بطّ، وهدول أرانب صغار، صغار كثير!",
       [("These are ducks.", ["ducks."], "هذه بطّات.", "🦆"), ("And these are baby rabbits. They're small!", ["baby", "small!"], "وهذه أرانبُ صغيرة. إنّها صغيرة!", "🐰")], dur=12, set="park",
       stop=Q("🐰 These are baby …", ["rabbits", "ducks"], 0, id="g2en2-an2-s1")),
    CH("boy", "وبعدين شفنا فيران بيض… وأفاعي! سامي خاف شوي.",
       [("👦", "What are these?"), ("👨", "They're white mice.", True), ("👨", "And these are snakes.", True), ("👦", "Oh!"), ("👧", "It's OK, Sami. Don't worry!")],
       title="What are these?", dur=16, set="park"),
    S("park", "girl", "Wow! It's a big spider! It's got eight legs!", p="girl:point", card=("🕷️", "eight legs"),
      stop=Q("🕷️ How many legs has it got?", ["eight", "two"], 0, id="g2en2-an2-s2")),
    S("park", "boy", "Look! What are these?", p="boy:point", card=("🥚", "")),
    S("park", "dad", "They're eggs. بيض غريب! لازم ندفّيه.", p="dad:hold", card=("🥚", "They're eggs.")),
    S("park", "girl", "Oh, no! قطّة المركز نطّت عالسلّة! Bad cat!", p="girl:point", card=("🐈", "Bad cat!")),
    S("park", "dad", "Be careful, Sami. امسك السلّة منيح.", p="dad:point"),
    S("park", "boy", "OK. طقّ! البيضة عم تفقس! Is it a baby parrot?", p="boy:think", card=("🐣", "Is it a baby parrot?"),
      stop=Q("No feathers. Is it a baby parrot?", ["No, it isn't.", "Yes, it is."], 0, id="g2en2-an2-s3")),
    SN("dad", "ما إله ريش، بس إله قوقعة: هاي سلحفاة صغيرة!",
       [("No, it isn't. Look, no feathers.", ["no", "feathers."], "لا. انظرْ، لا يوجدُ ريش.", "🪶"), ("But it's got a shell.", ["shell."], "لكنْ عندَها قوقعة.", "🐚"),
        ("Six eggs. OK, that's good.", ["Six"], "ستُّ بيضات. هذا جيّد.", "🥚"), ("It's a baby tortoise!", ["tortoise!"], "إنّها سلحفاةٌ صغيرة!", "🐢")], dur=18, set="park"),
    S("park", "boy", "Yes! Now let's go outside and see the mum!", p="boy:cheer girl:cheer", card=("🐢", "the mum")),
    FORK("dad", "ومنتعلّم: منعطي الحيوانات أكل ومي، ومنمسكها بلطف. وما منشدّ ذنب القطّة، وما منصرّخ عالعصافير.",
         "✅ Yes", "❌ No",
         [("💧", "Give the cat water."), ("🥕", "Give the rabbit food."), ("🐹", "Hold the hamster gently.")],
         [("🐈", "Pull the cat's tail."), ("🐦", "Shout at the birds.")], title="Take care of animals", dur=18, set="park",
         stop=Q("🐹 You …", ["hold the hamster gently", "shout at the hamster"], 0, id="g2en2-an2-s4")),
    S("home", "girl", "بالبيت رسمت بيضة غريبة. شو في جوّاها؟ ديناصور!", p="girl:hold boy:cheer", cam="wide", card=("🥚🦖", "a strange egg")),
], practice=ep(fix=[("أهلاً! فريق المساعدين بمركز إنقاذ الحيوانات. يلّا نسمع القصّة.", "أهلاً! ليان وسامي بمركز إنقاذ الحيوانات. يلّا نشوف القصّة.")],
    add=[
    tf("g2en2-an2-p1", "The baby tortoise has got feathers.", False),
    choice("g2en2-an2-p2", "🦆🦆 What are these?", ["They're ducks.", "It's a duck."]),
]))


# ------------------------------------------------------------------ u5-03 animal bodies: «لعبةُ خمّن الحيوان»
# A guessing game at home: fur, tail, teeth, wings, feathers, shell; big, small, long, short; «It's got …»; Mum's cat
# and Dad's tortoise, Layan's parrot; feathers, fur or a shell; the twins ask each other about their toy animals.
F(T + "u5-03-body.json", "لعبةُ خمّن الحيوان", [
    S("home", "mom", "يلّا نلعب: بوصف حيوان وإنتو بتخمّنوا شو هو!", p="mom:point", cam="wide", card=("❓", "What is it?")),
    W("mom", "أجسام الحيوانات: fur فرو، tail ذنب، teeth أسنان، wings جناحين، feathers ريش، و shell قوقعة.",
      [("🐱", "fur", "فرو"), ("🐒", "tail", "ذيل"), ("🦷", "teeth", "أسنان"), ("🪽", "wings", "أجنحة"), ("🪶", "feathers", "ريش"), ("🐢", "shell", "صدفة")],
      title="animal bodies", dur=18, set="home",
      stop=Q("🦷 What are these?", ["teeth", "tails"], 0, id="g2en2-an3-s1")),
    W("mom", "وكلمات بتوصف: big كبير، small صغير، long طويل، و short قصير.",
      [("🐘", "big", "كبير"), ("🐭", "small", "صغير"), ("🐍", "long", "طويل"), ("🐹", "short", "قصير")], title="big, small, long, short", dur=12, set="home"),
    SN("mom", "اسمعوا: إله فرو بنّي وذنب طويل، وإله أربع إجرين وأسنان صغار. شو هو؟",
       [("It's got brown fur and it's got a long tail.", ["It's", "got", "fur", "long"], "عندَه فروٌ بنّيّ وذيلٌ طويل.", "🟤"),
        ("It's got four legs and it's got small teeth.", ["It's", "got", "small"], "عندَه أربعُ أرجلٍ وأسنانٌ صغيرة.", "🦷"), ("What is it?", ["What"], "ما هو؟", "❓")], dur=16, set="home",
       stop=Q("What is it?", ["It's a cat.", "It's a tortoise."], 0, id="g2en2-an3-s2")),
    S("home", "boy", "It's a cat! متل قطّة جيراننا!", p="boy:cheer", card=("🐱", "It's a cat.")),
    SN("dad", "دوري! إله أربع إجرين وراس صغير، وذنب قصير، وإله قوقعة.",
       [("It's got four legs and it's got a small head.", ["small", "head."], "عندَه أربعُ أرجلٍ ورأسٌ صغير.", "🦵"),
        ("It's got a short tail and it's got a shell.", ["short", "shell."], "عندَه ذيلٌ قصيرٌ وصدفة.", "🐚"), ("It's a tortoise.", ["tortoise."], "إنّها سلحفاة.", "🐢")], dur=16, set="home"),
    S("home", "girl", "وأنا: It's small. It's got red feathers and a tail. It's got two wings.", p="girl:point"),
    S("home", "boy", "Is it a parrot?", p="boy:think"),
    S("home", "girl", "Yes, it is!", p="girl:cheer", card=("🦜", "Yes, it is!"),
      stop=Q("It's got big teeth. Is it a parrot?", ["No, it isn't.", "Yes, it is."], 0, id="g2en2-an3-s3")),
    SORT("mom", "الببغاء والبطّة إلهم ريش، والقطّة والأرنب والهامستر إلهم فرو، والسلحفاة والبزّاقة إلهم قوقعة.",
         [("🪶", "feathers"), ("🐱", "fur"), ("🐚", "a shell")],
         [("🦜", "parrot", 0), ("🦆", "duck", 0), ("🐱", "cat", 1), ("🐰", "rabbit", 1), ("🐹", "hamster", 1), ("🐢", "tortoise", 2), ("🐌", "snail", 2)],
         title="What has it got?", dur=18, set="home",
         stop=Q("🐌 A snail has got …", ["a shell", "feathers"], 0, id="g2en2-an3-s4")),
    CH("girl", "وبالآخر سألنا بعض عن ألعابنا الحيوانات.",
       [("👧", "Have you got a toy animal?"), ("👦", "Yes, I have.", True), ("👧", "Me, too. What kind of toy animal have you got?"),
        ("👦", "I've got a rabbit. What about you?", True), ("👧", "I've got a tortoise.")], title="toy animals", dur=18, set="home",
       stop=Q("What about you?", ["I've got a tortoise.", "Yes, it is."], 0, id="g2en2-an3-s5")),
    S("home", "mom", "شاطرين! وصفتوا الحيوانات منيح.", p="mom:cheer girl:cheer boy:cheer", cam="wide", card=("🐾", "It's got …")),
], practice=ep(add=[
    tf("g2en2-an3-p1", "🦜 A parrot has got feathers.", True),
    fill("g2en2-an3-p2", "🐒 It's got a long ___.", ["tail", "shell"], prompt="Complete."),
]))


# ------------------------------------------------------------------ u5-04 phonics, animals in Jordan: «حيواناتُ بلدنا»
# In class: the sounds ai, bb, rr, ll and the chant; Layan's friend Eman sends a video about the oryx and the striped
# hyena; the class rescue-centre project (It's a … It's got …).
F(T + "u5-04-phonics.json", "حيواناتُ بلدنا", [
    S("class", "teacher", "اليوم منسمع أصوات جديدة، وبعدين منتعرّف على حيوانات من الأردن!", p="teacher:wave", cam="wide", card=("🔤", "ai, bb, rr, ll")),
    SN("teacher", "صوت ai متل rain و tail، و bb متل rabbit، و rr متل parrot، و ll متل shell.",
       [("ai: rain, tail", ["ai:"], "", "🌧️"), ("bb: rabbit", ["bb:"], "", "🐰"), ("rr: parrot", ["rr:"], "", "🦜"), ("ll: shell", ["ll:"], "", "🐚")], title="phonics", dur=16,
       stop=Q("🌧️ rain has got …", ["ai", "ll"], 0, id="g2en2-an4-s1")),
    SORT("teacher", "يلّا نفرز: rain و tail و snail فيهم ai، و rabbit فيها bb، و parrot و carrot فيهم rr، و shell و ball فيهم ll.",
         [("🔤", "ai"), ("🔤", "bb"), ("🔤", "rr"), ("🔤", "ll")],
         [("🌧️", "rain", 0), ("🐰", "rabbit", 1), ("🦜", "parrot", 2), ("🐚", "shell", 3), ("🐒", "tail", 0), ("🥕", "carrot", 2), ("⚽", "ball", 3), ("🐌", "snail", 0)],
         title="Which sound?", dur=20,
         stop=Q("🥕 carrot has got …", ["rr", "bb"], 0, id="g2en2-an4-s2")),
    SN("girl", "وقلنا الأغنية بسرعة!",
       [("A parrot and a rabbit in the rain.", ["parrot", "rabbit", "rain."], "ببغاءٌ وأرنبٌ تحتَ المطر.", "🌧️"), ("A shell and a tail – what's the name?", ["shell", "tail"], "صدفةٌ وذيل، ما الاسم؟", "🐚")],
       title="♪ chant", dur=12),
    S("class", "teacher", "صاحبتكم إيمان بعتتلنا فيديو عن حيوانات بتعيش بالأردن.", p="teacher:hold", card=("🎥", "a video from Eman")),
    CH("teacher", "إيمان عرّفتنا على المها والضبع المخطّط.",
       [("👧🏽", "My name's Eman. I'm from Jordan."), ("👧🏽", "This is an oryx. It's the national animal of Jordan."), ("👧🏽", "The oryx is white and brown. It's got two horns. It lives in the desert."),
        ("👧🏽", "This is a striped hyena. It's got black stripes on its fur."), ("👧🏽", "The striped hyena also lives in Jordan.")], title="Animals in Jordan", dur=24,
       stop=Q("The oryx lives in the …", ["desert", "sea"], 0, id="g2en2-an4-s3")),
    CARDS("teacher", "المها حيوان الأردن الوطني: أبيض وبنّي وإله قرنين. والضبع المخطّط على فروه خطوط سودا.",
          [("🦌", "the oryx", "white and brown, two horns"), ("🏜️", "the desert", "the oryx lives here"), ("🐾", "the striped hyena", "black stripes on its fur")],
          cols=3, title="Animals in Jordan", dur=16,
          stop=Q("The oryx is …", ["white and brown", "black and red"], 0, id="g2en2-an4-s4")),
    S("class", "boy", "لازم نعتني فيهم! We need to take care of these animals.", p="boy:point", card=("💚", "Take care of these animals.")),
    PATH("teacher", "ومشروعنا: مركز إنقاذ للصفّ. كل واحد بيختار حيوان، بيرسمه، بيكتب عنه، منجمع الحيوانات، وبيعرضه عالصفّ.",
         [("🐾", "Choose an animal."), ("🖍️", "Draw your animal."), ("✍️", "Write: It's a … It's got …"), ("🧩", "Put your animals together."), ("🎤", "Present your animal.")],
         title="Project: a class rescue centre", dur=18),
    S("class", "girl", "It's a rabbit. It's got white fur and a short tail.", p="girl:hold", card=("🐰", "It's a rabbit.")),
    S("class", "boy", "It's a parrot. It's got green feathers and two wings.", p="boy:hold", card=("🦜", "It's a parrot.")),
    S("class", "teacher", "رائعين! Our class rescue centre!", p="teacher:cheer girl:cheer boy:cheer", cam="wide", card=("🏥", "Our class rescue centre!")),
], practice=ep(add=[
    fill("g2en2-an4-p1", "🐌 sn___l", ["ai", "rr"], prompt="Complete the word."),
    tf("g2en2-an4-p2", "The striped hyena lives in Jordan.", True),
]))


# ================================================================== unit 6
# ------------------------------------------------------------------ u6-01 food: «سلّةُ الخضرا»
# Shopping at the greengrocer's: the ten food words, tomato → tomatoes, potato → potatoes; «I like … / I don't like …»;
# fruit, vegetables or rice and pasta; the chant.
F(T + "u6-01-food.json", "سلّةُ الخضرا", [
    S("shop", "seller", "أهلاً يا حلوين! شو بدّكم اليوم؟", p="seller:wave", cam="wide", card=("🧺", "Welcome!")),
    S("shop", "girl", "ماما بعتتنا نشتري فواكه وخضرا للغدا!", p="girl:hold"),
    W("seller", "عندي فواكه: apple تفّاحة، orange برتقالة، و banana موزة. وخضرا: tomato بندورة، و carrot جزرة.",
      [("🍎", "apple", "تفّاحة"), ("🍊", "orange", "برتقالة"), ("🍌", "banana", "موزة"), ("🍅", "tomato", "بندورة"), ("🥕", "carrot", "جزرة")], title="food (1)", dur=16, set="shop",
      stop=Q("🍌 What's this?", ["banana", "orange"], 0, id="g2en2-fd1-s1")),
    W("seller", "وكمان: potato بطاطا، bean فاصوليا، pea بازيلا، rice رزّ، و pasta معكرونة.",
      [("🥔", "potato", "بطاطا"), ("🫘", "bean", "فاصولياء"), ("🫛", "pea", "بازيلاء"), ("🍚", "rice", "أرزّ"), ("🍝", "pasta", "معكرونة")], title="food (2)", dur=16, set="shop",
      stop=Q("🥔 What's this?", ["potato", "tomato"], 0, id="g2en2-fd1-s2")),
    S("shop", "boy", "بدّي تلات بندورات… three tomatos؟", p="boy:think", card=("🍅🍅🍅", "three …?")),
    VF("seller", "لأكثر من واحد منزيد s، بس tomato و potato منزيد es: tomatoes و potatoes.",
       [("apple", "apples", "🍎"), ("carrot", "carrots", "🥕"), ("pea", "peas", "🫛"), ("tomato", "tomatoes", "🍅"), ("potato", "potatoes", "🥔")], title="one → two", dur=16, set="shop",
       stop=Q("🥔🥔🥔 three …", ["potatoes", "potatos"], 0, id="g2en2-fd1-s3")),
    SN("girl", "منقول I like للأكل اللي بنحبّه، و I don't like للّي ما بنحبّه.",
       [("I like apples.", ["like"], "أحبُّ التفّاح.", "😋"), ("I don't like pasta.", ["don't", "like"], "لا أحبُّ المعكرونة.", "😖"), ("I like beans, too.", ["too."], "وأحبُّ الفاصولياءَ أيضاً.", "🫘")],
       dur=14, set="shop",
       stop=Q("🍝😖 I ___ pasta.", ["don't like", "like"], 0, id="g2en2-fd1-s4")),
    S("shop", "boy", "وأنا I don't like carrots! بس بحبّ البرتقال.", p="boy:think", card=("🥕😖", "I don't like carrots.")),
    SORT("seller", "التفّاح والبرتقال والموز فواكه، والجزر والبطاطا والبازيلا خضرا، والرزّ والمعكرونة لحالهم.",
         [("🍎", "fruit"), ("🥕", "vegetables"), ("🍚", "rice and pasta")],
         [("🍎", "apples", 0), ("🥕", "carrots", 1), ("🍚", "rice", 2), ("🍊", "oranges", 0), ("🥔", "potatoes", 1), ("🍝", "pasta", 2), ("🍌", "bananas", 0), ("🫛", "peas", 1)],
         title="Fruit or vegetables?", dur=18, set="shop"),
    SN("girl", "وغنّينا ونحنا راجعين!",
       [("I like apples and I like oranges. I like bananas, too.", ["like", "too."], "", "🍎"), ("I like beans, but I don't like carrots.", ["don't"], "", "🫘"),
        ("I don't like carrots. Do you?", ["don't"], "", "🥕")], title="♪ I like apples", dur=16, set="shop"),
    S("shop", "seller", "مع السلامة! أكل طيّب!", p="seller:wave girl:cheer boy:cheer", cam="wide", card=("🧺", "Enjoy your food!")),
], practice=ep(add=[
    fill("g2en2-fd1-p1", "🍅 one tomato – two ___", ["tomatoes", "tomatos"], prompt="Complete."),
    tf("g2en2-fd1-p2", "🥕 A carrot is a vegetable.", True),
]))


# ------------------------------------------------------------------ u6-02 story: «حديقةُ بيتنا»
# The book's story told by the twins and Dad in their garden: carrot, bean and tomato seeds; «I like potatoes, but I
# don't like peas»; rice is a plant, pasta isn't; the garden grows; water; «I'm hungry. — Me, too.»; bananas. Eat
# healthy food.
F(T + "u6-02-story.json", "حديقةُ بيتنا", [
    S("park", "dad", "Let's plant some vegetables!", p="dad:point", cam="wide", card=("🌱", "Let's plant some vegetables!")),
    S("park", "girl", "Good idea! Look! Carrot, bean and tomato seeds.", p="girl:hold", card=[("🥕", "carrot"), ("🫘", "bean"), ("🍅", "tomato")]),
    SN("girl", "ليان بتحبّ كل هالخضرا!",
       [("I like tomatoes.", ["like"], "أحبُّ البندورة.", "🍅"), ("I like carrots and I like beans, too.", ["like", "too."], "أحبُّ الجزرَ وأحبُّ الفاصولياءَ أيضاً.", "🥕")], dur=12, set="park"),
    S("park", "boy", "Hey, look. These are peas. I like potatoes, but I don't like peas. Let's plant potatoes.", p="boy:point", card=("🥔", "Let's plant potatoes."),
      stop=Q("Sami doesn't like …", ["peas", "potatoes"], 0, id="g2en2-fd2-s1")),
    CH("dad", "وسامي سأل عن الرزّ والمعكرونة.",
       [("👨", "OK. And rice, too."), ("👧", "I like rice. Is rice a plant?"), ("👨", "Yes, it is.", True), ("👦", "Is pasta a plant? I like pasta."), ("👨", "No, it isn't, Sami.", True)],
       title="Is it a plant?", dur=18, set="park",
       stop=Q("Who likes pasta?", ["Sami", "Dad"], 0, id="g2en2-fd2-s2")),
    S("park", "dad", "بعد كم أسبوع… Wow! Look at this garden! Look at all the vegetables!", p="dad:cheer", cam="wide", card=("🥬", "Look at all the vegetables!")),
    S("park", "girl", "Oh, no! Have we got water?", p="girl:think"),
    S("park", "boy", "Look, I've got water!", p="boy:hold", card=("💧", "I've got water!")),
    S("park", "boy", "I'm hungry.", p="boy:think"),
    S("park", "girl", "Me, too.", p="girl:think",
      stop=Q("I'm hungry. — …", ["Me, too.", "It's a carrot."], 0, id="g2en2-fd2-s3")),
    S("park", "dad", "Come with me. Wow! Look! Yum! Do you like bananas?", p="dad:hold", card=("🍌", "Do you like bananas?")),
    S("park", "girl", "Yes, I like bananas. This garden is fun!", p="girl:cheer boy:cheer"),
    SORT("dad", "والفواكه والخضرا بتقوّينا: التفّاح والجزر والفاصوليا والمي كل يوم. أمّا الكيك والحلو والشيبس، أحياناً بس.",
         [("✅", "Eat it every day"), ("🕐", "Eat it sometimes")],
         [("🍎", "apples", 0), ("🍰", "cake", 1), ("🥕", "carrots", 0), ("🍬", "sweets", 1), ("🫘", "beans", 0), ("🍟", "chips", 1), ("💧", "water", 0)],
         title="Eat healthy food", dur=18, set="park",
         stop=Q("🍟 chips: eat it …", ["sometimes", "every day"], 0, id="g2en2-fd2-s4")),
    S("home", "mom", "شو رأيكم نخطّط لحديقة خضرا بالمدرسة؟ شو بتزرعوا؟", p="mom:point girl:cheer boy:cheer", cam="wide", card=("🥗", "Eat healthy food.")),
], practice=ep(fix=[("أهلاً! فريق المساعدين بيزرعوا حديقة. يلّا نسمع.", "أهلاً! ليان وسامي بيزرعوا حديقة. يلّا نشوف.")],
    add=[
    tf("g2en2-fd2-p1", "Pasta is a plant.", False),
    choice("g2en2-fd2-p2", "Do you like bananas? 😋", ["Yes, I like bananas.", "No, it isn't."]),
]))


# ------------------------------------------------------------------ u6-03 likes: «مين بيحبّ الجبنة؟»
# Packing a picnic: the nine food and drink words; «Do you like …? Yes, I do. / No, I don't.» and the song; food or
# drink; at the picnic the twins ask politely: «Can I have …, please? — Here you are.»
F(T + "u6-03-likes.json", "مين بيحبّ الجبنة؟", [
    S("home", "mom", "بكرة رحلة! يلّا نحضّر الأكل والشرب.", p="mom:point", cam="wide", card=("🧺", "a picnic")),
    W("mom", "الأكل: chicken جاج، meat لحمة، bread خبز، fish سمك، eggs بيض، و cheese جبنة.",
      [("🍗", "chicken", "دجاج"), ("🥩", "meat", "لحم"), ("🍞", "bread", "خبز"), ("🐟", "fish", "سمك"), ("🥚", "eggs", "بيض"), ("🧀", "cheese", "جبنة")], title="food", dur=16, set="home",
      stop=Q("🍞 What's this?", ["bread", "cheese"], 0, id="g2en2-fd3-s1")),
    W("mom", "والشرب: water مي، juice عصير، و milk حليب.",
      [("💧", "water", "ماء"), ("🧃", "juice", "عصير"), ("🥛", "milk", "حليب")], title="drinks", dur=10, set="home"),
    CH("mom", "ماما سألت شو بنحبّ: Do you like …? والجواب Yes, I do. أو No, I don't.",
       [("👩", "Do you like cheese, Layan?"), ("👧", "Yes, I do.", True), ("👩", "Do you like eggs, Sami?"), ("👦", "No, I don't.", True)], title="Do you like …?", dur=14, set="home",
       stop=Q("Do you like cheese? 😋", ["Yes, I do.", "No, I don't."], 0, id="g2en2-fd3-s2")),
    SN("boy", "وسامي غنّى أغنية عن الأكل اللي بيحبّه.",
       [("Do you like chicken? Yes, I do. I like meat and I like fish, too.", ["Do", "you", "like", "do."], "", "🍗"),
        ("Do you like eggs? No, I don't. I don't like eggs or cheese.", ["don't."], "", "🥚"), ("But I like fish.", ["like"], "", "🐟")], title="♪ Do you like chicken?", dur=18, set="home"),
    SORT("mom", "الجاج والخبز والجبنة والسمك أكل، والمي والعصير والحليب شرب.",
         [("🍽️", "food"), ("🥤", "drinks")],
         [("🍗", "chicken", 0), ("💧", "water", 1), ("🍞", "bread", 0), ("🧃", "juice", 1), ("🧀", "cheese", 0), ("🥛", "milk", 1), ("🐟", "fish", 0)],
         title="Food or drink?", dur=16, set="home",
         stop=Q("🥛 milk is a …", ["drink", "food"], 0, id="g2en2-fd3-s3")),
    S("park", "dad", "وصلنا! يلّا ناكل.", p="dad:point", cam="wide", card=("🧺", "Let's eat!")),
    CH("girl", "بالرحلة طلبنا الأكل بأدب: Can I have …, please?",
       [("👧", "Can I have a carrot, please?"), ("👨", "Yes. What about a drink?", True), ("👧", "Can I have some juice, please?"), ("👨", "Here you are.", True), ("👧", "Thank you.")],
       title="Can I have …, please?", dur=16, set="park",
       stop=Q("Can I have some water, please?", ["Here you are.", "No, I don't."], 0, id="g2en2-fd3-s4")),
    S("park", "boy", "Do you like fish, Dad?", p="boy:point"),
    S("park", "dad", "Yes, I do! وبحبّ الأكل مع عيلتي أكثر.", p="dad:cheer girl:cheer boy:cheer", cam="wide", card=("😋", "Yes, I do!")),
], practice=ep(add=[
    choice("g2en2-fd3-p1", "Do you like eggs? 😖", ["No, I don't.", "Yes, I do."]),
    tf("g2en2-fd3-p2", "🧃 Juice is a drink.", True),
]))


# ------------------------------------------------------------------ u6-04 ea, bread: «فرنُ الطابون»
# In class the sound ea and the parrot chant; then the bakery: bread in lots of countries, manakish with za'atar and
# olive oil, shrak with mansaf, taboon with hummus; the favourite-meal poster.
F(T + "u6-04-phonics.json", "فرنُ الطابون", [
    S("class", "teacher", "اسمعوا صوت ea بهالكلمات: beak، peas، head، feather.", p="teacher:point", cam="wide", card=("🔤", "ea")),
    SORT("teacher", "peas و beak و head و feather و bread و meat كلهم فيهم ea. بس fish و milk لا.",
         [("🔤", "ea"), ("🚫", "no ea")],
         [("🫛", "peas", 0), ("🐟", "fish", 1), ("🦜", "beak", 0), ("🙂", "head", 0), ("🥛", "milk", 1), ("🪶", "feather", 0), ("🍞", "bread", 0), ("🥩", "meat", 0)],
         title="Find ea", dur=20,
         stop=Q("🥩 meat has got …", ["ea", "ll"], 0, id="g2en2-fd4-s1")),
    SN("teacher", "وهاي أغنية عن ببغاء بيحبّ الأكل!",
       [("A beak, feathers and a big red head.", ["beak,", "feathers", "head."], "منقار، ريش، ورأسٌ أحمرُ كبير.", "🦜"),
        ("This parrot likes peas and it likes bread.", ["peas", "bread."], "هذا الببغاءُ يحبُّ البازيلاءَ ويحبُّ الخبز.", "🍞")], title="♪ chant", dur=14,
       stop=Q("The parrot likes peas and …", ["bread", "milk"], 0, id="g2en2-fd4-s2")),
    S("shop", "seller", "أهلاً بالفرن! People like bread in lots of different countries. وهاد خبز من الأردن!", p="seller:point", cam="wide", card=("🥖", "bread")),
    CARDS("seller", "المناقيش منوكلها مع الزعتر وزيت الزيتون، والشراك مع المنسف، وخبز الطابون كثير مشهور ومنوكله مع الحمّص.",
          [("🫓", "manakish", "with za'atar and olive oil"), ("🍲", "shrak", "with mansaf"), ("🥙", "taboon", "with hummus")], cols=3, title="Bread from Jordan", dur=18, set="shop",
          stop=Q("Which bread do we eat with mansaf?", ["shrak", "taboon"], 0, id="g2en2-fd4-s3")),
    S("shop", "girl", "This bread is called manakish. I like it with za'atar and olive oil!", p="girl:cheer", card=("🫓", "manakish")),
    S("shop", "boy", "Taboon bread is popular. بحبّه مع الحمّص!", p="boy:cheer", card=("🥙", "taboon")),
    PATH("mom", "بالبيت عملنا مشروع: بوستر الأكلة المفضّلة. منرسم، منكتب، منفرجي الصفّ، ومنلزّق الرسومات عالبوستر.",
         [("🖍️", "Draw your favourite meal."), ("✍️", "Write: This is my favourite meal."), ("🗣️", "Show it to the class."), ("🖼️", "Put your drawings onto a poster.")],
         title="Project: my favourite meal", dur=16, set="home"),
    SN("girl", "وهاي جملي عالبوستر.",
       [("This is my favourite meal.", ["favourite", "meal."], "هذه وجبتي المفضّلة.", "🍽️"), ("I like bread with hummus and cheese.", ["bread", "with"], "أحبُّ الخبزَ مع الحمّصِ والجبنة.", "🥙")],
       dur=12, set="home"),
    S("home", "mom", "What's your favourite meal? شو أكلتكم المفضّلة؟", p="mom:point girl:cheer boy:cheer", cam="wide", card=("🍽️", "What's your favourite meal?")),
], practice=ep(add=[
    fill("g2en2-fd4-p1", "🍞 br___d", ["ea", "ai"], prompt="Complete the word."),
    tf("g2en2-fd4-p2", "Manakish is bread from Jordan.", True),
]))


# ================================================================== unit 7
# ------------------------------------------------------------------ u7-01 weather: «شبّاكُ الطقس»
# The class weather window: the nine weather words; «What's the weather like? It's …», «It isn't …»; the song; hot or
# cold.
F(T + "u7-01-weather.json", "شبّاكُ الطقس", [
    S("class", "teacher", "اطّلعوا من الشبّاك! What's the weather like today?", p="teacher:point", cam="wide", card=("🪟", "What's the weather like today?")),
    W("teacher", "كلمات الطقس: sunny مشمس، cloudy غايم، rainy ماطر، windy فيه هوا، و foggy فيه ضباب.",
      [("☀️", "sunny", "مشمس"), ("☁️", "cloudy", "غائم"), ("🌧️", "rainy", "ماطر"), ("🌬️", "windy", "عاصف"), ("🌫️", "foggy", "ضبابيّ")], title="weather (1)", dur=16,
      stop=Q("☁️ It's …", ["cloudy", "foggy"], 0, id="g2en2-wx1-s1")),
    W("teacher", "وكمان: stormy فيه عاصفة، snowy فيه ثلج، hot شوب، و cold برد.",
      [("⛈️", "stormy", "عاصف ومُرعد"), ("❄️", "snowy", "مُثلج"), ("🥵", "hot", "حارّ"), ("🥶", "cold", "بارد")], title="weather (2)", dur=14,
      stop=Q("🥵 It's …", ["hot", "cold"], 0, id="g2en2-wx1-s2")),
    S("class", "girl", "الشجر عم يتحرّك! It's windy!", p="girl:point", card=("🌬️", "It's windy!")),
    CH("teacher", "منسأل: What's the weather like? والجواب: It's …",
       [("👩‍🏫", "What's the weather like?"), ("👦", "It's cloudy.", True), ("👩‍🏫", "Is it rainy?"), ("👧", "No. It isn't rainy. It's windy.", True)], title="What's the weather like?", dur=14),
    SN("teacher", "ولمّا الطقس مش هيك منقول It isn't.",
       [("It's hot and it's sunny.", ["It's"], "الجوُّ حارٌّ ومشمس.", "☀️"), ("It isn't windy or cloudy.", ["isn't"], "ليس عاصفاً ولا غائماً.", "🚫")], dur=12,
       stop=Q("🌧️ It's rainy. It ___ sunny.", ["isn't", "is"], 0, id="g2en2-wx1-s3")),
    SN("boy", "وغنّينا أغنية الطقس!",
       [("What's the weather like today? What's the weather like?", ["weather", "like"], "", "🎵"), ("It's hot and it's sunny. It isn't windy or cloudy.", ["isn't"], "", "☀️")],
       title="♪ What's the weather like?", dur=14),
    SORT("teacher", "المشمس والشوب بنحسّ فيهم بالحرّ، والثلج والعاصفة والبرد بنحسّ فيهم بالبرد.",
         [("🥵", "hot"), ("🥶", "cold")],
         [("☀️", "sunny", 0), ("❄️", "snowy", 1), ("🥵", "hot", 0), ("⛈️", "stormy", 1), ("🥶", "cold", 1)], title="Hot or cold?", dur=14,
         stop=Q("❄️ snowy is …", ["cold", "hot"], 0, id="g2en2-wx1-s4")),
    S("home", "boy", "بالبيت: بابا! What's the weather like?", p="boy:point", cam="wide"),
    S("home", "dad", "It's cold and it's rainy. خذوا الشمسيّة بكرة!", p="dad:point", card=("🌧️", "It's cold and rainy.")),
    S("home", "girl", "It isn't sunny. بكرة منطّلع برّا ومنقول كيف الطقس!", p="girl:cheer boy:cheer", cam="wide"),
], practice=ep(add=[
    choice("g2en2-wx1-p1", "🌫️ What's the weather like?", ["It's foggy.", "It's sunny."]),
    tf("g2en2-wx1-p2", "🥶 It's cold. It isn't hot.", True),
]))


# ------------------------------------------------------------------ u7-02 story: «يومٌ عالبحر»
# The book's story told by the twins at the beach: Sami in shorts on a cold day, then fog, a coat, a sandcastle; hot and
# sunny, «Put on your hat»; the wind takes Layan's teddy, it lands in the sandcastle; «Hurry up! Run!»; milk and biscuits
# at home. Be prepared.
F(T + "u7-02-story.json", "يومٌ عالبحر", [
    S("park", "dad", "وصلنا البحر! يلّا نلعب بالرمل.", p="dad:point", cam="wide", card=("🏖️", "the beach")),
    S("park", "girl", "What's the weather like, Sami?", p="girl:point"),
    S("park", "boy", "It's cold. Brr! I'm wearing shorts!", p="boy:think", card=("🩳", "I'm wearing shorts!")),
    S("park", "dad", "Is it rainy?", p="dad:think"),
    S("park", "girl", "No, it isn't rainy. It's foggy. وسامي لابس شورت!", p="girl:point", card=("🌫️", "It's foggy."),
      stop=Q("🌫️ What's the weather like now?", ["It's foggy.", "It's sunny."], 0, id="g2en2-wx2-s1")),
    S("park", "boy", "Hey! Let's make a sandcastle!", p="boy:cheer"),
    S("park", "dad", "Good idea! Here you are, Sami. Put this on.", p="dad:hold", card=("🧥", "Put this on.")),
    S("park", "dad", "بعد شوي… It's hot and sunny now. Put on your hat, Sami.", p="dad:point", card=("👒", "Put on your hat."),
      stop=Q("☀️ It's hot. Put on your …", ["hat", "coat"], 0, id="g2en2-wx2-s2")),
    S("park", "girl", "Oh, no! It's windy! الهوا أخذ دبدوبي! Where's the teddy?", p="girl:think", card=("🌬️", "Where's the teddy?")),
    S("park", "boy", "Hey, look! The teddy is in the sandcastle!", p="boy:point", card=("🏰🧸", "in the sandcastle")),
    S("park", "girl", "Good job, Sami! وهلّق الغيم إجا… Hurry up! Run!", p="girl:cheer"),
    PATH("dad", "الطقس كان مجنون: بالأوّل برد، بعدين ضباب، بعدين شوب وشمس، وآخر شي هوا.",
         [("🥶", "It's cold."), ("🌫️", "It's foggy."), ("☀️", "It's hot and sunny."), ("🌬️", "It's windy.")], title="The weather is wild today!", dur=14, set="park",
         stop=Q("What's the weather like first?", ["It's cold.", "It's windy."], 0, id="g2en2-wx2-s3")),
    S("home", "mom", "Milk and biscuits for you!", p="mom:hold", cam="wide", card=("🥛🍪", "Milk and biscuits for you!")),
    S("home", "boy", "Yum! Wild weather is good!", p="boy:cheer girl:cheer"),
    FORK("mom", "بس لازم نكون مستعدّين: منطّلع عالطقس ومنلبس اللبس المناسب. Be prepared!",
         "✅ Yes", "❌ No",
         [("🧥", "It's cold. Put on your coat."), ("👒", "It's sunny. Put on your hat.")],
         [("🩳", "It's cold. Wear shorts."), ("🥾", "It's hot. Wear boots.")], title="Be prepared", dur=16, set="home",
         stop=Q("🥶 It's cold. You …", ["put on your coat", "wear shorts"], 0, id="g2en2-wx2-s4")),
], practice=ep(fix=[("أهلاً! فريق المساعدين عالبحر، والطقس بيتغيّر كل شوي!", "أهلاً! ليان وسامي عالبحر، والطقس بيتغيّر كل شوي!"),
                    ("Tom is wearing …", "Sami is wearing …"), ("Where's Atomic?", "Where's the teddy?"), ("Atomic is in the …", "The teddy is in the …"),
                    ("ارسم قلعة رمل لـ Atomic", "ارسم قلعة رمل للدبدوب")],
    add=[
    tf("g2en2-wx2-p1", "Sami is wearing shorts on a cold day.", True),
    choice("g2en2-wx2-p2", "🌬️ It's windy. Where's the teddy?", ["in the sandcastle", "in the car"]),
]))


# ------------------------------------------------------------------ u7-03 clothes: «خزانةُ الصيف والشتا»
# Snow outside: Mum and the twins swap summer and winter clothes; the eight clothes; «I'm wearing …»; the garden song;
# hot day or cold day; «Put on your coat! / Take off your jumper!» and the guessing game.
F(T + "u7-03-clothes.json", "خزانةُ الصيف والشتا", [
    S("home", "mom", "الدنيا ثلج برّا! Brrr! يلّا نطلّع أواعي الشتا.", p="mom:point", cam="wide", card=("❄️", "It's snowy!")),
    W("mom", "أواعي الصيف: T-shirt بلوزة نصّ كمّ، skirt تنّورة، shorts شورت، و shoes حذاء.",
      [("👕", "T-shirt", "قميصٌ قصير"), ("👗", "skirt", "تنّورة"), ("🩳", "shorts", "سروالٌ قصير"), ("👟", "shoes", "حذاء")], title="clothes (1)", dur=12, set="home",
      stop=Q("🩳 What are these?", ["shorts", "trousers"], 0, id="g2en2-wx3-s1")),
    W("mom", "وأواعي الشتا: jumper كنزة، coat معطف، trousers بنطلون، و boots بوط.",
      [("🧶", "jumper", "كنزة"), ("🧥", "coat", "معطف"), ("👖", "trousers", "بنطال"), ("🥾", "boots", "حذاءٌ طويل")], title="clothes (2)", dur=12, set="home",
      stop=Q("🧶 What's this?", ["jumper", "skirt"], 0, id="g2en2-wx3-s2")),
    S("home", "girl", "شوفي ماما! I'm wearing a jumper and trousers!", p="girl:cheer", card=("🧶👖", "I'm wearing a jumper and trousers.")),
    SN("mom", "منقول I'm wearing يعني أنا لابس.",
       [("I'm wearing a coat.", ["I'm", "wearing"], "أرتدي معطفاً.", "🧥"), ("I'm wearing boots.", ["I'm", "wearing"], "أرتدي حذاءً طويلاً.", "🥾")], dur=10, set="home"),
    SN("girl", "وغنّينا أغنية الحديقة بالصيف وبالشتا.",
       [("It's sunny in my garden. It's very hot today.", ["sunny", "hot"], "", "☀️"), ("I'm wearing a skirt and a T-shirt. And shoes on my feet.", ["wearing"], "", "👗"),
        ("It's snowy in my garden. It's very cold today.", ["snowy", "cold"], "", "❄️"), ("I'm wearing a coat and trousers. And boots on my feet.", ["wearing"], "", "🧥")],
       title="♪ It's sunny in my garden", dur=20, set="home",
       stop=Q("It's very hot. I'm wearing a skirt and a …", ["T-shirt", "coat"], 0, id="g2en2-wx3-s3")),
    SORT("mom", "يوم الشوب منلبس بلوزة وشورت وبرنيطة، ويوم البرد معطف وبوط وكنزة.",
         [("☀️", "hot day"), ("❄️", "cold day")],
         [("👕", "T-shirt", 0), ("🧥", "coat", 1), ("🩳", "shorts", 0), ("🥾", "boots", 1), ("👒", "sun hat", 0), ("🧶", "jumper", 1)], title="Hot day or cold day?", dur=16, set="home"),
    S("home", "boy", "قعدت جنب الصوبة… Phew! It's hot!", p="boy:think", card=("🔥", "Phew! It's hot!")),
    CH("mom", "منعطي تعليمات: Put on يعني البس، و Take off يعني اشلح.",
       [("👦", "Phew! It's hot."), ("👩", "Take off your jumper!", True), ("👦", "Good idea."), ("👧", "Brrr. It's cold."), ("👩", "Put on your coat!", True), ("👧", "Good idea.")],
       title="Put on / Take off", dur=18, set="home",
       stop=Q("Brrr! It's snowy. ___ your boots!", ["Put on", "Take off"], 0, id="g2en2-wx3-s4")),
    S("home", "girl", "لعبة تخمين: I'm wearing a coat and boots. What's the weather like?", p="girl:point"),
    S("home", "boy", "It's cold! It's snowy!", p="boy:cheer girl:cheer", cam="wide", card=("❄️", "It's cold!")),
], practice=ep(add=[
    choice("g2en2-wx3-p1", "Phew! It's hot. I'm wearing …", ["shorts and a T-shirt", "a coat and boots"]),
    fill("g2en2-wx3-p2", "It's cold. ___ your coat!", ["Put on", "Take off"], prompt="Complete."),
]))


# ------------------------------------------------------------------ u7-04 ir, or, Eid al-Fitr: «صباحُ العيد»
# Before Eid, the sounds ir and or in class; Sami's friend Saleem sends an Eid video (the date and the moon, breakfast,
# Granny and Grandad, mamoul, the mosque, presents, new clothes from the souq, three days); the festival-guide project.
F(T + "u7-04-phonics.json", "صباحُ العيد", [
    S("class", "teacher", "بكرة العيد! بس أوّل، صوتين جداد: ir و or.", p="teacher:point", cam="wide", card=("🔤", "ir, or")),
    SN("teacher", "صوت ir متل bird و shirt، وصوت or متل fork و shorts.",
       [("ir: bird, shirt", ["ir:"], "", "🐦"), ("or: fork, shorts", ["or:"], "", "🍴"),
        ("A bird with a fork, and a boy wearing a shirt and shorts.", ["bird", "fork,", "shirt", "shorts."], "طائرٌ معه شوكة، وولدٌ يلبسُ قميصاً وسروالاً قصيراً.", "👦")], title="phonics", dur=16,
       stop=Q("🐦 bird has got …", ["ir", "or"], 0, id="g2en2-wx4-s1")),
    SORT("teacher", "bird و shirt و girl و skirt فيهم ir، و fork و shorts و corn و horse فيهم or.",
         [("🔤", "ir"), ("🔤", "or")],
         [("🐦", "bird", 0), ("🍴", "fork", 1), ("👕", "shirt", 0), ("🩳", "shorts", 1), ("👧", "girl", 0), ("🌽", "corn", 1), ("👗", "skirt", 0), ("🐴", "horse", 1)],
         title="ir or or?", dur=18,
         stop=Q("🐴 horse has got …", ["or", "ir"], 0, id="g2en2-wx4-s2")),
    S("home", "boy", "Eid Mubarak! صاحبي سليم بعتلي فيديو عن العيد.", p="boy:cheer", cam="wide", card=("🌙", "Eid Mubarak!")),
    CH("boy", "سليم حكالنا عن عيد الفطر.",
       [("🧒", "Eid Mubarak! My name is Saleem."), ("🧒", "My favourite festival is Eid al-Fitr."), ("🧒", "We celebrate in the spring, summer, autumn or winter."),
        ("🧒", "The date changes each year because of the moon.")], title="Eid al-Fitr", dur=18, set="home",
       stop=Q("We celebrate Eid in …", ["spring, summer, autumn or winter", "winter only"], 0, id="g2en2-wx4-s3")),
    PATH("dad", "وشو منعمل بالعيد؟ بأوّل العيد منفطر فطور صغير، منزور ستّي وسيدي وناكل سوا، منروح عالجامع، ومناخد هدايا وأواعي جديدة من السوق.",
         [("🥣", "We have a small breakfast."), ("👵👴", "We see Granny and Grandad."), ("🍽️", "We have a meal together."), ("🕌", "We go to the mosque."),
          ("🎁", "We get presents."), ("👗", "We get new clothes from the market (souq).")], title="At Eid", dur=22, set="home",
       stop=Q("Where do we get new clothes?", ["from the market (souq)", "from the mosque"], 0, id="g2en2-wx4-s4")),
    S("home", "girl", "وسليم بيحبّ المعمول متلي! I like biscuits (mamoul).", p="girl:hold", card=("🍪", "mamoul")),
    S("home", "dad", "والعيد بيضلّ تلات أيّام. The festival lasts for three days. It's fun!", p="dad:cheer", card=("3️⃣", "three days")),
    PATH("mom", "ومشروعنا: دليل الأعياد. منختار عيد، منلاقي صور أو منرسم، منكتب، منفرجي الصفّ، ومنعمل دليل للصفّ.",
         [("🎉", "Choose a festival."), ("🖍️", "Find photos or draw pictures."), ("✍️", "Write: This is … festival. It's in winter."), ("🗣️", "Show it to the class."),
          ("📖", "Make a class festival guide.")], title="Project: a festival guide", dur=18, set="home"),
    S("home", "girl", "This is Eid al-Fitr. It's fun! Eid Mubarak!", p="girl:cheer boy:cheer", cam="wide", card=("🌙", "Eid Mubarak!")),
], practice=ep(add=[
    fill("g2en2-wx4-p1", "👧 g___l", ["ir", "or"], prompt="Complete the word."),
    tf("g2en2-wx4-p2", "The date of Eid changes each year because of the moon.", True),
]))


# ================================================================== unit 8
# ------------------------------------------------------------------ u8-01 home: «وين ماما؟»
# Sami wants to show Mum his drawing and looks for her room by room: the ten home words; «Where's …? She isn't in …
# She's in …», he / she; the song.
F(T + "u8-01-home.json", "وين ماما؟", [
    S("home", "boy", "Where's my mum? بدّي أفرجيها رسمتي!", p="boy:hold", cam="wide", card=("🖍️", "Where's my mum?")),
    W("girl", "يلّا ندوّر بكل البيت: flat شقّة، house بيت، hall ممرّ، kitchen مطبخ، و living room صالون.",
      [("🏢", "flat", "شقّة"), ("🏠", "house", "بيت"), ("🚪", "hall", "مَمَرّ"), ("🍳", "kitchen", "مطبخ"), ("🛋️", "living room", "غرفةُ الجلوس")], title="home (1)", dur=16, set="home",
      stop=Q("🛋️ It's the …", ["living room", "kitchen"], 0, id="g2en2-hm1-s1")),
    W("girl", "وكمان: bedroom غرفة نوم، bathroom حمّام، balcony برندة، garden حديقة، و garage كراج.",
      [("🛏️", "bedroom", "غرفةُ النوم"), ("🛁", "bathroom", "الحمّام"), ("🌇", "balcony", "شرفة"), ("🌳", "garden", "حديقة"), ("🚗", "garage", "مِرْآب")], title="home (2)", dur=16, set="home",
      stop=Q("🌇 It's the …", ["balcony", "bathroom"], 0, id="g2en2-hm1-s2")),
    S("home", "boy", "She isn't in the kitchen!", p="boy:think", card=("🍳", "She isn't in the kitchen.")),
    SN("girl", "لمّا مش موجودة منقول She isn't in. وانتبهوا: على البرندة on the balcony.",
       [("She isn't in the bedroom.", ["isn't"], "ليست في غرفةِ النوم.", "🛏️"), ("She isn't in the bathroom.", ["isn't"], "ليست في الحمّام.", "🛁"),
        ("She isn't on the balcony.", ["isn't", "on"], "ليست على الشرفة.", "🌇")], dur=14, set="home",
       stop=Q("🛁 She ___ in the bathroom.", ["isn't", "is"], 0, id="g2en2-hm1-s3")),
    S("home", "boy", "Where is she? Can you see?", p="boy:think"),
    S("home", "girl", "Yes! She's in the garden!", p="girl:point", card=("🌳", "She's in the garden!")),
    SN("dad", "للبنت منقول She's، وللولد He's: وين بابا؟ He's in the garage.",
       [("Where's my mum? She's in the garden.", ["Where's", "She's", "in"], "أين أمّي؟ إنّها في الحديقة.", "👩"),
        ("Where's my dad? He's in the garage. He isn't in the bedroom.", ["Where's", "He's", "isn't"], "أين أبي؟ إنّه في المِرْآب. ليسَ في غرفةِ النوم.", "👨")], dur=16, set="home",
       stop=Q("👩 Where's Mum? ___ in the garden.", ["She's", "He's"], 0, id="g2en2-hm1-s4")),
    SN("boy", "وغنّينا أغنية: وين ماما؟",
       [("Where's my mum? She isn't in the bedroom.", ["isn't"], "", "🛏️"), ("She isn't in the bathroom. She isn't on the balcony.", ["isn't"], "", "🛁"),
        ("Where is she? Can you see? Yes. She's in the garden.", ["She's"], "", "🌳")], title="♪ Where's my mum?", dur=18, set="home"),
    S("home", "mom", "أنا هون! شو هالرسمة الحلوة؟", p="mom:cheer", card=("🖼️", "")),
    S("home", "boy", "It's our house! كل الغرف فيه!", p="boy:cheer girl:cheer", cam="wide", card=("🏠", "It's our house!")),
], practice=ep(fix=[("Laila's family are at home.", "This family is at home.")],
    add=[
    choice("g2en2-hm1-p1", "👨 Where's Dad?", ["He's in the garage.", "She's in the garage."]),
    tf("g2en2-hm1-p2", "🛁 We have a bath in the bathroom.", True),
]))


# ------------------------------------------------------------------ u8-02 story: «كبسولةُ ماما»
# The book's story told by the twins: cousin Huda visits («Is Layan at home?»), Layan is tidying up her bedroom and finds
# a map and an old photo of a girl in their garden; Dad helps them follow the map (the lemon tree, the house, the
# garage, under the swing): a time capsule, things from the past; the girl in the photo is Mum. Be curious.
F(T + "u8-02-story.json", "كبسولةُ ماما", [
    CH("mom", "رنّ الجرس… هاي هدى بنت عمّ ليان وسامي.",
       [("🧒", "Hello. Is Layan at home?"), ("👩", "Yes, she is. She's in the living room.", True), ("🧒", "Thank you.")], title="Is Layan at home?", dur=12, set="home"),
    S("home", "boy", "Hi, Huda! Layan? She's in the bedroom. She's tidying up. Come up here!", p="boy:wave", cam="wide",
      stop=Q("What's Layan doing?", ["She's tidying up.", "She's eating."], 0, id="g2en2-hm2-s1")),
    S("home", "girl", "تعالوا شوفوا شو لقيت بالخزانة! It's a map!", p="girl:hold", card=("🗺️", "It's a map!")),
    S("home", "girl", "And look at this. صورة قديمة لبنت! Who is she?", p="girl:hold", card=("🖼️", "Who is she?")),
    S("home", "boy", "I don't know, but she's in my garden! I know! It's treasure! And it's in the garden!", p="boy:point",
      stop=Q("Where's the treasure?", ["in the garden", "in the kitchen"], 0, id="g2en2-hm2-s2")),
    S("park", "dad", "Let's find it! What's in this box? يلّا نقرا الخريطة.", p="dad:hold", cam="wide", card=("🗺️", "Let's find it!")),
    SN("dad", "الخريطة بتقول: شجرة الليمون، البيت، والكراج… والكنز تحت المرجوحة!",
       [("This is the lemon tree.", ["lemon", "tree."], "هذه شجرةُ الليمون.", "🍋"), ("This is the house… and this is the garage.", ["house…", "garage."], "هذا البيت… وهذا المِرْآب.", "🏠"),
        ("So the treasure is under the swing!", ["under", "swing!"], "إذن الكنزُ تحتَ الأرجوحة!", "🛝")], dur=16, set="park",
       stop=Q("🍋 This is the lemon …", ["tree", "garage"], 0, id="g2en2-hm2-s3")),
    S("park", "boy", "Dad is helping, too! Look!", p="boy:cheer", card=("⛏️", "")),
    S("park", "girl", "Oh! It isn't treasure. It's a box with things from the past.", p="girl:think", card=("📦", "things from the past")),
    S("park", "dad", "Yes. It's a time capsule! How interesting! وهاي البنت بالصورة… هي ماما وهي صغيرة!", p="dad:cheer", card=("⏳", "a time capsule")),
    I("dad", "بالكبسولة أشياء من الماضي: صورة قديمة، وقرش قديم، ورسالة قديمة. ومن اليوم منحطّ تابلت ورسمة.", "then", set="park", dur=16,
      a="from the past", b="from today", title="Old or new?",
      items=[dict(e="🖼️", t="an old photo", k=0), dict(e="📱", t="a tablet", k=1), dict(e="🪙", t="an old coin", k=0), dict(e="🖍️", t="my drawing", k=1), dict(e="✉️", t="an old letter", k=0)],
      stop=Q("✉️ an old letter is …", ["from the past", "from today"], 0, id="g2en2-hm2-s4")),
    S("home", "mom", "صحيح، هاي أنا! خلّيكم فضوليّين واسألوا عن الماضي. Be curious!", p="mom:cheer girl:cheer boy:cheer", cam="wide", card=("🔍", "Be curious.")),
    S("home", "girl", "يلّا نعمل كبسولة زمن إلنا! شو منحطّ فيها؟", p="girl:hold boy:cheer", card=("⏳", "our time capsule")),
], practice=ep(fix=[("أهلاً! فريق المساعدين لقوا خريطة. معقول كنز؟ يلّا نسمع.", "أهلاً! ليان وسامي لقوا خريطة. معقول كنز؟ يلّا نشوف."),
                    ("Where's Laila in frame 2?", "Where's Layan? She's tidying up."), ("Is Laila at home?", "Is Layan at home?")],
    add=[
    tf("g2en2-hm2-p1", "The time capsule is under the swing.", True),
    choice("g2en2-hm2-p2", "🪙 an old coin is …", ["from the past", "from today"]),
]))


# ------------------------------------------------------------------ u8-03 helping at home: «كلّنا منساعد»
# Guests are coming: the six jobs; «I'm / He's / She's …ing», make → making; the song; which room; «Can you help me,
# please? — Sure. What can I do?»
F(T + "u8-03-help.json", "كلّنا منساعد", [
    S("home", "mom", "الضيوف جايين المسا! Let's all help at home!", p="mom:point", cam="wide", card=("🏠", "Let's all help at home!")),
    W("mom", "شغل البيت: tidy up نرتّب، make the bed نرتّب التخت، water the plants نسقي الزرع، clean the floor ننظّف الأرض، lay the table نجهّز السفرة، و wash the car نغسل السيّارة.",
      [("🧸", "tidy up", "نرتّب"), ("🛏️", "make the bed", "نرتّبُ السرير"), ("🪴", "water the plants", "نسقي النباتات"),
       ("🧽", "clean the floor", "ننظّفُ الأرض"), ("🍽️", "lay the table", "نُعِدُّ المائدة"), ("🚗", "wash the car", "نغسلُ السيّارة")], title="jobs at home", dur=20, set="home",
      stop=Q("🚗 What's this job?", ["wash the car", "lay the table"], 0, id="g2en2-hm3-s1")),
    S("home", "girl", "I'm making the bed!", p="girl:hold", card=("🛏️", "I'm making the bed.")),
    VF("mom", "لمّا نعمل الشغلة هلّق منزيد ing: make بتصير making، و tidy بتصير tidying.",
       [("make", "making", "🛏️"), ("tidy", "tidying", "🧸"), ("water", "watering", "🪴"), ("clean", "cleaning", "🧽"), ("lay", "laying", "🍽️"), ("wash", "washing", "🚗")],
       title="now: …ing", dur=16, set="home"),
    SN("mom", "ومنقول: I'm لأنا، و She's للبنت، و He's للولد.",
       [("I'm watering the plants.", ["I'm", "watering"], "أنا أسقي النباتات.", "🪴"), ("She's making the bed.", ["She's", "making"], "هي ترتّبُ السرير.", "🛏️"),
        ("He's cleaning the floor.", ["He's", "cleaning"], "هو ينظّفُ الأرض.", "🧽")], dur=14, set="home",
       stop=Q("🧽 He's ___ the floor.", ["cleaning", "clean"], 0, id="g2en2-hm3-s2")),
    SN("girl", "وغنّينا ونحنا بنشتغل!",
       [("Asma's in her bedroom. She's making the bed.", ["She's", "making"], "", "🛏️"), ("Malek's in the bathroom. He's cleaning the floor.", ["He's", "cleaning"], "", "🧽"),
        ("I'm in the garden with my mum. I'm watering the plants.", ["I'm", "watering"], "", "🪴"), ("I'm at home with my family. Let's all help at home.", ["help"], "", "🏠")],
       title="♪ Let's all help at home", dur=20, set="home"),
    SORT("mom", "السفرة والأرض بالمطبخ، والتخت والترتيب بغرفة النوم، والزرع والسيّارة برّا بالحديقة والكراج.",
         [("🍳", "kitchen"), ("🛏️", "bedroom"), ("🌳", "garden and garage")],
         [("🍽️", "lay the table", 0), ("🛏️", "make the bed", 1), ("🪴", "water the plants", 2), ("🧽", "clean the floor", 0), ("🧸", "tidy up", 1), ("🚗", "wash the car", 2)],
         title="Which room?", dur=18, set="home",
         stop=Q("🍽️ We lay the table in the …", ["kitchen", "bathroom"], 0, id="g2en2-hm3-s3")),
    CH("mom", "ماما طلبت مساعدة، وسامي عرض يساعد.",
       [("👩", "Can you help me, please?"), ("👦", "Sure. What can I do?", True), ("👩", "Can you help me lay the table?"), ("👦", "Yes, of course.", True), ("👩", "Thank you.")],
       title="Can you help me?", dur=16, set="home",
       stop=Q("Can you help me lay the table?", ["Yes, of course.", "She's in the garden."], 0, id="g2en2-hm3-s4")),
    S("home", "girl", "وبابا؟ He's washing the car!", p="girl:point", card=("🚗", "He's washing the car.")),
    S("home", "dad", "خلصنا! يعطيكم العافية يا ولاد.", p="dad:cheer mom:cheer girl:cheer boy:cheer", cam="wide", card=("✨", "Let's all help at home!")),
], practice=ep(add=[
    fill("g2en2-hm3-p1", "🪴 I'm ___ the plants.", ["watering", "water"], prompt="Complete."),
    tf("g2en2-hm3-p2", "We make the bed in the bedroom.", True),
]))


# ------------------------------------------------------------------ u8-04 oo, unusual homes: «كتابُ البيوت الغريبة»
# Layan reads in her bedroom under the moon: long oo (moon, bedroom) and short oo (look, book); her book of unusual homes:
# a tent in Wadi Rum, a tree home, a cave in Petra, a dining room on a boat, a house in Dana; the class-book project.
F(T + "u8-04-phonics.json", "كتابُ البيوت الغريبة", [
    S("home", "girl", "I'm in my bedroom. I'm reading a book. There's the moon! Look!", p="girl:hold", cam="wide", card=("🌙", "There's the moon!")),
    SN("mom", "سمعتي صوت oo؟ مرّة طويل متل moon و bedroom، ومرّة قصير متل look و book.",
       [("long oo: moon, bedroom", ["moon,", "bedroom"], "", "🌙"), ("short oo: look, book", ["look,", "book"], "", "📕"),
        ("The girl is in the bedroom. She's reading a book.", ["bedroom.", "book."], "البنتُ في غرفةِ النوم. إنّها تقرأُ كتاباً.", "👧")], title="oo", dur=16, set="home",
       stop=Q("📕 book has got …", ["short oo", "long oo"], 0, id="g2en2-hm4-s1")),
    SORT("mom", "moon و bedroom و food و zoo فيهم oo طويلة، و book و look و cook و foot فيهم oo قصيرة.",
         [("🔤", "long oo"), ("🔤", "short oo")],
         [("🌙", "moon", 0), ("📕", "book", 1), ("🛏️", "bedroom", 0), ("👀", "look", 1), ("🍲", "food", 0), ("🧑‍🍳", "cook", 1), ("🦁", "zoo", 0), ("🦶", "foot", 1)],
         title="Long oo or short oo?", dur=18, set="home"),
    S("home", "girl", "كتابي عن بيوت غريبة! تعالوا شوفوا!", p="girl:hold", card=("📖", "Unusual homes")),
    CARDS("mom", "بيوت غريبة: خيمة بوادي رم، بيت فوق شجرة، بيت بمغارة بالبترا، غرفة سفرة على قارب، وبيت بضانا بين الشجر.",
          [("⛺", "a tent", "Wadi Rum"), ("🌳", "a tree home", "two chairs"), ("🪨", "a cave", "Petra"), ("⛵", "a boat", "a dining room"), ("🍃", "a house", "Dana, Jordan")],
          cols=5, title="Unusual homes", dur=20, set="home",
          stop=Q("⛵ This dining room is on a …", ["boat", "tree"], 0, id="g2en2-hm4-s2")),
    SN("mom", "اقرئيلنا عنهم يا ليان.",
       [("This bedroom is in a tent. Can you see the bed and the lamp?", ["tent."], "غرفةُ النومِ هذه في خيمة.", "⛺"),
        ("This home is in a tree! This is the living room.", ["tree!"], "هذا البيتُ فوقَ شجرة!", "🌳"),
        ("This home is in a cave in Petra. It is the bedroom, too.", ["cave", "Petra."], "هذا البيتُ في كهفٍ في البترا.", "🪨"),
        ("This dining room is on a boat. There's a table and two chairs.", ["boat."], "غرفةُ الطعامِ هذه على قارب.", "⛵")], dur=22, set="home",
       stop=Q("🌳 This home is in a …", ["tree", "cave"], 0, id="g2en2-hm4-s3")),
    S("home", "boy", "وأنا بحبّ بيت ضانا: Look at the trees and leaves! بس بدّي بيت فوق شجرة!", p="boy:cheer", card=("🍃", "Dana, Jordan")),
    PATH("mom", "ومشروع الصفّ: كتاب البيوت الغريبة. منختار بيت، منلاقي صور أو منرسم، منكتب، منحكي للصفّ، ومنعمل الكتاب.",
         [("🏠", "Choose an unusual home."), ("🖍️", "Find photos or draw a picture."), ("✍️", "Write: This is … It's in …"), ("🗣️", "Tell the class."), ("📖", "Make a class book.")],
         title="Project: a class book", dur=18, set="home"),
    SN("girl", "وهاي صفحتي بالكتاب.",
       [("This is a tent. It's in Wadi Rum.", ["It's", "in"], "هذه خيمة. إنّها في وادي رم.", "⛺"), ("This is the bedroom.", ["bedroom."], "هذه غرفةُ النوم.", "🛏️")], dur=12, set="home"),
    S("home", "mom", "صفحة حلوة! وإنتو، أي بيت غريب عجبكم؟", p="mom:cheer girl:cheer boy:cheer", cam="wide", card=("📖", "our class book")),
], practice=ep(add=[
    fill("g2en2-hm4-p1", "🌙 m___n", ["oo", "ai"], prompt="Complete the word."),
    tf("g2en2-hm4-p2", "There are tents in Wadi Rum.", True),
]))


# ================================================================== unit 9
# ------------------------------------------------------------------ u9-01 club, the beach: «من النادي للشاطئ»
# At the sports club: the eight activities, «I enjoy … / I don't enjoy …», «What shall we do today? Let's … What about
# …?»; ball or no ball; then a day at the beach: sand, shells and plants, rocks and rock pools, crabs, starfish, rubbish.
F(T + "u9-01-club.json", "من النادي للشاطئ", [
    S("park", "dad", "وصلنا النادي! شو بدّكم تلعبوا؟", p="dad:point", cam="wide", card=("🏟️", "the club")),
    W("dad", "بالنادي: play hockey هوكي، play badminton ريشة، play tennis تنس، play football فوتبول، play table tennis تنس طاولة، ride a bike بسكليت، play basketball سلّة، و fly a kite طيّارة ورق.",
      [("🏑", "play hockey", "الهوكي"), ("🏸", "play badminton", "الريشة"), ("🎾", "play tennis", "التنس"), ("⚽", "play football", "كرةُ القدم"),
       ("🏓", "play table tennis", "تنسُ الطاولة"), ("🚲", "ride a bike", "أركبُ الدرّاجة"), ("🏀", "play basketball", "كرةُ السلّة"), ("🪁", "fly a kite", "أُطيّرُ طائرةً ورقيّة")],
      title="activities", dur=24, set="park",
      stop=Q("🏑 play …", ["hockey", "tennis"], 0, id="g2en2-club-s1")),
    CH("girl", "ليان وسامي اتّفقوا شو يلعبوا.",
       [("👧", "What shall we do today?"), ("👦", "Let's play football.", True), ("👧", "No, thanks. I don't enjoy football."), ("👦", "What about table tennis?", True),
        ("👧", "Good idea. I like table tennis. It's fun!")], title="What shall we do today?", dur=18, set="park",
       stop=Q("What about table tennis?", ["Good idea.", "It's in the box."], 0, id="g2en2-club-s2")),
    SN("dad", "I enjoy يعني بنبسط فيها، و I don't enjoy يعني ما بنبسط فيها.",
       [("I enjoy tennis.", ["enjoy"], "أستمتعُ بالتنس.", "😋"), ("I don't enjoy hockey.", ["don't", "enjoy"], "لا أستمتعُ بالهوكي.", "😖"),
        ("Do you enjoy badminton? Yes, I do.", ["Do", "enjoy", "do."], "هل تستمتعُ بالريشة؟ نعم.", "🏸")], dur=14, set="park",
       stop=Q("😋 I ___ tennis.", ["enjoy", "don't enjoy"], 0, id="g2en2-club-s3")),
    SORT("dad", "الفوتبول والسلّة والتنس فيهم طابة. البسكليت والطيّارة الورق والريشة بلا طابة.",
         [("⚽", "with a ball"), ("🚫", "without a ball")],
         [("⚽", "play football", 0), ("🚲", "ride a bike", 1), ("🏀", "play basketball", 0), ("🪁", "fly a kite", 1), ("🎾", "play tennis", 0), ("🏸", "play badminton", 1)],
         title="Ball or no ball?", dur=16, set="park"),
    S("park", "dad", "وبكرة رايحين عالشاطئ! What's a beach like?", p="dad:point", cam="wide", card=("🏖️", "What's a beach like?")),
    CARDS("dad", "الشواطئ جنب البحر وفيها رمل. بالرمل في صدف ونباتات، وفي صخور، وبين الصخور برك صغيرة. منسبح بالبحر وبالبرك الكبيرة.",
          [("🌊", "near the sea"), ("🏖️", "sand", "shells and plants"), ("🪨", "rocks", "rock pools"), ("🏊", "swim", "in the sea and big rock pools")],
          cols=4, title="A day on the beach", dur=18, set="park",
          stop=Q("In the rocks you can find …", ["rock pools", "snow"], 0, id="g2en2-club-s4")),
    S("park", "girl", "Look! A crab and a starfish!", p="girl:point", card=[("🦀", "crab"), ("⭐", "starfish")]),
    SORT("dad", "بالشاطئ في حيوانات متل السلطعون ونجمة البحر، ونباتات متل الطحالب. وأحياناً زبالة متل القناني والأكياس.",
         [("🦀", "animals"), ("🌿", "plants"), ("🗑️", "rubbish")],
         [("🦀", "crab", 0), ("🌿", "seaweed", 1), ("🍾", "bottle", 2), ("⭐", "starfish", 0), ("🛍️", "plastic bag", 2)],
         title="On the beach", dur=16, set="park",
         stop=Q("🛍️ a plastic bag is …", ["rubbish", "an animal"], 0, id="g2en2-club-s5")),
    S("park", "boy", "Sometimes you can see rubbish, too. منلمّها بالكيس!", p="boy:hold", card=("🗑️", "rubbish")),
    S("park", "girl", "بكرة بسأل صحابي بالصفّ: Do you enjoy …?", p="girl:cheer boy:cheer", cam="wide", card=("📋", "Do you enjoy …?")),
], practice=ep(fix=[("أهلاً بنادي Atomic! بتحبّ الرياضة؟", "أهلاً بالنادي! بتحبّ الرياضة؟"), ("Atomic's Learning Club", "Learning Club")],
    add=[
    choice("g2en2-club-p1", "🚲 I …", ["ride a bike", "fly a bike"]),
    tf("g2en2-club-p2", "Beaches have got sand.", True),
]))


# ------------------------------------------------------------------ u9-02 three special days: «تقويمُ الصفّ»
# The class calendar of three special days: World Braille Day (dots you touch to read, the song), World Environment Day
# (protect nature, the song; protects or hurts nature), Hijri New Year (family, meals, prayers, kindness, the song);
# the three projects.
F(T + "u9-02-festivals.json", "تقويمُ الصفّ", [
    S("class", "teacher", "عالتقويم في تلات أيّام مميّزة! يلّا نحتفل فيهم.", p="teacher:point", cam="wide", card=("🗓️", "three special days")),
    W("teacher", "أوّل يوم: World Braille Day. كلماته: touch نلمس، read نقرأ، play نلعب، write نكتب، sign لافتة، dots نقاط، book كتاب، و game لعبة.",
      [("☝️", "touch", "ألمس"), ("📖", "read", "أقرأ"), ("🎲", "play", "ألعب"), ("✍️", "write", "أكتب"), ("🪧", "sign", "لافتة"), ("⠿", "dots", "نقاط"), ("📕", "book", "كتاب"), ("🧩", "game", "لعبة")],
      title="World Braille Day", dur=22,
      stop=Q("⠿ What are these?", ["dots", "signs"], 0, id="g2en2-fest-s1")),
    SN("teacher", "الناس اللي ما بيشوفوا بيقرأوا بطريقة برايل: بيلمسوا النقاط بأصابعهم.",
       [("People who can't see read Braille.", ["Braille."], "الذين لا يرَون يقرأونَ بطريقةِ برايل.", "⠿"), ("They touch the dots!", ["touch", "dots!"], "يلمسونَ النقاط!", "☝️"),
        ("It's World Braille Day today, with lots of things to do and play.", ["World", "Braille", "Day"], "", "🎵"), ("Touch and count the dots to read. Can you play a game with me?", ["Touch", "dots"], "", "🎲")],
       dur=20,
       stop=Q("Braille has got …", ["dots", "feathers"], 0, id="g2en2-fest-s2")),
    W("teacher", "تاني يوم: World Environment Day. كلماته: protect نحمي، nature الطبيعة، animals حيوانات، share نشارك، world العالم، think نفكّر، ocean المحيط، و talk نحكي.",
      [("🛡️", "protect", "أحمي"), ("🌿", "nature", "الطبيعة"), ("🐾", "animals", "حيوانات"), ("🤝", "share", "أشارك"), ("🌍", "world", "العالم"), ("💭", "think", "أفكّر"),
       ("🌊", "ocean", "المحيط"), ("🗣️", "talk", "أتحدّث")], title="World Environment Day", dur=22),
    SN("girl", "وغنّينا: يلّا نشارك أفكارنا ونحمي الطبيعة!",
       [("World Environment Day is fun. Let's share ideas, everyone.", ["share", "ideas,"], "", "🎵"), ("Learn about our world and see how we can protect nature, you and me!", ["protect", "nature,"], "", "🌍"),
        ("I want to protect nature. Our world is special.", ["protect", "special."], "أريدُ أن أحميَ الطبيعة. عالمُنا مميّز.", "💚")], dur=18),
    FORK("teacher", "منحمي الطبيعة: منحطّ الزبالة بالسلّة، منزرع شجرة، منسكّر الحنفيّة، ومنخلّي المحيط نظيف. وما منرمي كاسات بالبحر، وما منقطف الورد.",
         "🌿 protects nature", "❌ hurts nature",
         [("🗑️", "Put rubbish in the bin."), ("🌳", "Plant a tree."), ("🚰", "Turn off the tap."), ("🌊", "Keep the ocean clean.")],
         [("🥤", "Throw a cup in the sea."), ("🌸", "Pull the flowers.")], title="Protect nature", dur=20,
         stop=Q("🌳 Plant a tree.", ["It protects nature.", "It hurts nature."], 0, id="g2en2-fest-s3")),
    W("teacher", "وتالت يوم: Hijri New Year، رأس السنة الهجريّة. كلماته: family عيلة، moon قمر، meal أكلة، gift هديّة، neighbours جيران، prayer صلاة، kindness لطف، و peace سلام.",
      [("👨‍👩‍👧", "family", "العائلة"), ("🌙", "moon", "القمر"), ("🍽️", "meal", "وجبة"), ("🎁", "gift", "هديّة"), ("🏘️", "neighbours", "الجيران"), ("🤲", "prayer", "صلاة"),
       ("💛", "kindness", "اللطف"), ("🕊️", "peace", "السلام")], title="Hijri New Year", dur=22),
    SN("boy", "وبهاليوم منزور العيلة، وبيجوا الجيران، وفي لطف بكل مكان.",
       [("At Hijri New Year we are happy, to be with friends and family.", ["family."], "", "🎵"), ("With special meals and prayers, there is kindness everywhere.", ["kindness"], "", "💛"),
        ("Today is a special day. We like to visit family.", ["visit", "family."], "اليومُ يومٌ مميّز. نحبُّ زيارةَ العائلة.", "🏠"),
        ("Our neighbours are here! I love my family.", ["neighbours"], "جيرانُنا هنا! أحبُّ عائلتي.", "🏘️")], dur=22,
       stop=Q("🌙 At Hijri New Year there are special meals and …", ["prayers", "snow"], 0, id="g2en2-fest-s4")),
    CARDS("teacher", "ومشاريعنا: نكتب أسامينا ببرايل، نرسم لوحة للمحيط، ونعمل كرت لطف: You are my friend!",
          [("⠿", "Write your name in Braille."), ("🌊", "Make an ocean picture."), ("💌", "Make a kindness card.", "You are my friend!")], cols=3, title="Projects", dur=16),
    S("class", "girl", "هاد كرتي لسامي: You are my friend!", p="girl:hold", card=("💌", "You are my friend!")),
    S("class", "boy", "وأنا كتبت اسمي ببرايل! شكراً يا ليان.", p="boy:cheer girl:cheer", cam="wide", card=("⠿", "my name in Braille")),
], practice=ep(add=[
    tf("g2en2-fest-p1", "🌊 We keep the ocean clean.", True),
    choice("g2en2-fest-p2", "☝️ We ___ the dots to read Braille.", ["touch", "throw"]),
]))
