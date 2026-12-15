"""Grade 1 English, term 2: lesson films. Each lesson has its own short story with the twins Layan and Sami and their
family (the book's own children make way for ours, except the four new classmates of the welcome lesson, whose names
the exercises keep); the explanation is spoken in Arabic (Jordanian), and only the English being taught is said in
English. The helpers and inserts are the grade-4 ones (f_g4en1: words, sentences, chats, word forms; sort, cards,
path, fork). The book's stories, songs and chants are told and sung in the film, because after the film come only the
labs, the book's exercises, the games and the quiz (no text pages). Lines are kept very short for Grade 1 (age 6)."""
import json
from lib import F, Q, S
from f_g4sc1 import bins, choice, fill, tf
from f_g4en1 import CARDS, CH, FORK, PATH, SN, SORT, VF, W, ep

T = "grade1-english-t2/"


def epx(qfix=(), **k):
    """ep(), and `qfix` = [(old, new)] rewrites the prompt of a question (in the steps and in the quiz) that still names
    the book's children; the old prompt's voice clip goes with it"""
    base = ep(**k)

    def fix(q):
        p = q.get("prompt", "")
        for a, b in qfix:
            if a in p:
                p = p.replace(a, b); q["prompt"] = p; q.pop("audio", None)

    def fn(steps):
        out = base(steps)
        for i, s in enumerate(out):
            if s["type"] == "question": fix(s["q"])
            if s["type"] == "quiz":
                for x in s["questions"]: fix(x)
            if s["type"] in ("question", "quiz"):          # the same question inside a game's rounds
                js = json.dumps(s, ensure_ascii=False)
                for o, n in qfix: js = js.replace(o, n)
                out[i] = json.loads(js)
        return out
    return fn


# ================================================================== unit 0
# ------------------------------------------------------------------ u0-01 welcome: «صحابُنا الجداد»
# Back at school the twins meet four new classmates (Malek, Hala, Ann and Bill) who say who they are; the teacher
# goes over the classroom objects and the toys, Sami says what he has got, and the class sorts school things from toys.
F(T + "u0-01-welcome.json", "صحابُنا الجداد", [
    S("class", "teacher", "أهلاً يا حلوين! رجعنا عالمدرسة. Welcome back!", p="teacher:wave", cam="wide", card=("👋", "Welcome back!")),
    S("class", "girl", "مِس، في ولاد جداد بصفّنا!", p="girl:point"),
    CH("teacher", "كل واحد بيعرّف عن حاله: Hi! My name's يعني اسمي، و I'm five يعني عمري خمسة.",
       [("👦", "Hi! My name's Malek. This is my sister."), ("👧", "Hello! My name's Hala. I'm five."),
        ("👱‍♀️", "Hello! My name's Ann. This is my brother."), ("🧒", "Hi! My name's Bill. I'm six.")], title="Who's this?", dur=20,
       stop=Q("Who is five?", ["Hala", "Bill"], 0, id="g1en2-welcome-f1")),
    SN("teacher", "This is my sister يعني هاي أختي، و This is my brother يعني هاد أخوي.",
       [("This is my sister.", ["sister."], "هذه أختي.", "👧"), ("This is my brother.", ["brother."], "هذا أخي.", "👦")], dur=12),
    S("class", "boy", "وأنا: Hi! My name's Sami. I'm six. This is my sister, Layan!", p="boy:wave girl:cheer", card=("👦👧", "This is my sister.")),
    S("class", "girl", "Hello! My name's Layan. I'm six, too.", p="girl:wave",
      stop=Q("Bill is …", ["six", "five"], 0, id="g1en2-welcome-f2")),
    W("teacher", "خلّينا نتذكّر أغراض الصفّ: bag شنطة، book كتاب، crayon ألوان، eraser محّاية، pen قلم حبر، pencil قلم رصاص، pencil case مقلمة، و ruler مسطرة.",
      [("🎒", "bag", "حقيبة"), ("📕", "book", "كتاب"), ("🖍️", "crayon", "قلمُ تلوين"), ("🧽", "eraser", "ممحاة"),
       ("🖊️", "pen", "قلمُ حبر"), ("✏️", "pencil", "قلمُ رصاص"), ("👝", "pencil case", "مقلمة"), ("📏", "ruler", "مسطرة")], title="classroom objects", dur=22,
      stop=Q("📏 What's this?", ["ruler", "pen"], 0, id="g1en2-welcome-f3")),
    W("teacher", "والألعاب: ball طابة، car سيّارة، doll دمية، plane طيّارة، robot روبوت، teddy دبدوب، train قطار، و yoyo يويو.",
      [("⚽", "ball", "كرة"), ("🚗", "car", "سيّارة"), ("🪆", "doll", "دمية"), ("✈️", "plane", "طائرة"),
       ("🤖", "robot", "روبوت"), ("🧸", "teddy", "دبدوب"), ("🚂", "train", "قطار"), ("🪀", "yoyo", "يويو")], title="toys", dur=22,
      stop=Q("🤖 What's this?", ["robot", "car"], 0, id="g1en2-welcome-f4")),
    S("class", "boy", "مِس! بشنطتي في طابة! I've got a ball.", p="boy:hold", card=("⚽", "I've got a ball.")),
    SN("teacher", "I've got يعني عندي.",
       [("I've got a ball.", ["I've", "got"], "عندي كرة.", "⚽"), ("I've got a pencil.", ["I've", "got"], "عندي قلمُ رصاص.", "✏️")], dur=10),
    SORT("teacher", "الكتاب والقلم والمسطرة أغراض صفّ، والطابة والروبوت واليويو والدمية ألعاب.",
         [("🎒", "Classroom objects"), ("🧸", "Toys")],
         [("📕", "book", 0), ("⚽", "ball", 1), ("✏️", "pencil", 0), ("🤖", "robot", 1), ("📏", "ruler", 0), ("🪀", "yoyo", 1), ("🪆", "doll", 1)],
         title="School or toys?", dur=18),
    S("class", "teacher", "برافو! صرنا كلنا صحاب. Well done!", p="teacher:cheer girl:cheer boy:cheer", cam="wide", card=("🎉", "Well done!")),
], practice=epx(fix=[("يلّا نسلّم على Our Team مرّة ثانية.", "يلّا نسلّم على ليان وسامي وصحابهم الجداد.")],
    add=[
    tf("g1en2-welcome-p1", "⚽ A ball is a toy.", True),
    fill("g1en2-welcome-p2", "This is my ___. 👧", ["sister", "brother"], prompt="Complete."),
]))


# ================================================================== unit 5
# ------------------------------------------------------------------ u5-01 my body: «رياضةُ الصبح»
# Morning exercises with Dad: head, arms, legs, body; «This is my head», «These are my arms». Then the twins draw
# each other and Dad: He's got … for a boy, She's got … for a girl.
F(T + "u5-01-body.json", "رياضةُ الصبح", [
    S("home", "dad", "صباح الخير! يلّا رياضة الصبح! Touch your head!", p="dad:point", cam="wide", card=("🙂", "Touch your head!")),
    W("dad", "أجزاء جسمنا: head راس، arms إيدين، legs إجرين، و body جسم.",
      [("🙂", "head", "رأس"), ("💪", "arms", "ذراعان"), ("🦵", "legs", "ساقان"), ("🧍", "body", "جسم")], title="my body", dur=14, set="home",
      stop=Q("🙂 What's this?", ["head", "arms"], 0, id="g1en2-body1-f1")),
    S("home", "girl", "This is my head!", p="girl:point", card=("🙂", "This is my head.")),
    S("home", "boy", "And these are my arms! وهدول legs.", p="boy:cheer", card=[("💪", "arms"), ("🦵", "legs")]),
    S("home", "dad", "Touch your arms! Touch your legs! وهلّق نطّوا بكل جسمكم: body!", p="dad:point girl:cheer boy:cheer", card=("🧍", "Touch your arms!")),
    SN("dad", "لواحد منقول This is my، ولثنين منقول These are my.",
       [("This is my head.", ["This", "is"], "هذا رأسي.", "🙂"), ("These are my arms.", ["These", "are"], "هذه ذراعاي.", "💪"),
        ("These are my legs.", ["These", "are"], "هذه ساقاي.", "🦵")], dur=14, set="home",
       stop=Q("🦵 What are these?", ["legs", "arms"], 0, id="g1en2-body1-f2")),
    S("home", "mom", "خلصت الرياضة! يلّا نرسم بعض.", p="mom:point", cam="wide"),
    S("home", "girl", "رسمت بابا! He's got a big head!", p="girl:hold", card=("👨", "He's got a big head.")),
    S("home", "boy", "وأنا رسمت ليان! She's got long legs!", p="boy:hold", card=("👧", "She's got long legs.")),
    S("home", "girl", "And she's got two arms! ههه، شاطر يا سامي.", p="girl:cheer", card=("💪", "She's got two arms.")),
    SN("mom", "للولد منقول He's got، وللبنت منقول She's got.",
       [("He's got a big head.", ["He's", "got"], "لديه رأسٌ كبير.", "👦"), ("She's got two arms.", ["She's", "got"], "لديها ذراعان.", "👧"),
        ("He's got long legs.", ["He's", "got"], "لديه ساقان طويلتان.", "🦵")], dur=16, set="home",
       stop=Q("👧 ___ got long hair.", ["She's", "He's"], 0, id="g1en2-body1-f3")),
    S("home", "dad", "وهاد جسم كامل: head, arms, legs and body!", p="dad:point", card=("🧍", "body")),
    S("home", "mom", "شاطرين! أشّروا وقولوا: arms, legs, head, body!", p="mom:cheer girl:cheer boy:cheer", cam="wide", card=("🧍", "arms, legs, head, body")),
], practice=epx(add=[
    tf("g1en2-body1-p1", "🧍 This is a body.", True),
    choice("g1en2-body1-p2", "👦 He's got two …", ["arms", "heads"]),
]))


# ------------------------------------------------------------------ u5-02 story «The funny train»: «قطارُ الملاهي»
# The book's story told by the twins at the fun fair with Dad: a funny train with big red faces and big eyes; they sit
# down and hold on tight (be safe); round and round; a cat and a dog: no animals on the train. Then face, feet, hair,
# hands, «He hasn't got hair» and the song.
F(T + "u5-02-story.json", "قطارُ الملاهي", [
    S("park", "dad", "وصلنا مدينة الملاهي! We're at the fun fair!", p="dad:point", cam="wide", card=("🎡", "the fun fair")),
    S("park", "boy", "Look! A funny train!", p="boy:point", card=("🚂", "A funny train!")),
    S("park", "girl", "The train has got big red faces and big eyes! ههه!", p="girl:cheer", card=[("😀", "big red faces"), ("👀", "big eyes")]),
    S("park", "dad", "يلّا نركب. Sit down and hold on tight! اقعدوا وامسكوا منيح.", p="dad:point", card=("🙌", "Sit down and hold on tight!"),
      stop=Q("Be safe! Sit down and …", ["hold on tight", "jump up"], 0, id="g1en2-body2-f1")),
    S("park", "boy", "We hold on tight. We are safe! The train goes round and round. Wheee!", p="boy:cheer girl:cheer", card=("🔄", "Wheee!")),
    S("park", "girl", "Look! A cat and a dog! بدهم يركبوا!", p="girl:point", card=[("🐱", "a cat"), ("🐶", "a dog")]),
    S("park", "dad", "No animals on the train! وهاي العبرة: Be safe!", p="dad:point", card=("🚫🐾", "No animals on the train!"),
      stop=Q("How are the children safe?", ["They hold on tight.", "They stand up."], 0, id="g1en2-body2-f2")),
    W("dad", "ووجوه القطار علّمتنا كلمات: face وجه، feet أقدام، hair شعر، و hands إيدين.",
      [("😀", "face", "وجه"), ("🦶", "feet", "قدمان"), ("💇", "hair", "شعر"), ("🙌", "hands", "يدان")], title="new words", dur=14, set="park",
      stop=Q("🙌 What are these?", ["hands", "feet"], 0, id="g1en2-body2-f3")),
    S("park", "boy", "بابا، وجه القطار ما إله شعر! He hasn't got hair!", p="boy:point", card=("🚂", "He hasn't got hair!")),
    SN("dad", "لمّا ما يكون عنده إشي منقول hasn't got.",
       [("He hasn't got hair.", ["hasn't", "got"], "ليس لديه شعر.", "👨‍🦲"), ("She hasn't got a hat.", ["hasn't", "got"], "ليس لديها قبّعة.", "🚫🎩")], dur=12, set="park",
       stop=Q("👨‍🦲 He ___ got hair.", ["hasn't", "has"], 0, id="g1en2-body2-f4")),
    SN("girl", "وغنّينا ونحرّك جسمنا!",
       [("Head and body, arms and legs, I can move them all!", ["Head", "body,", "arms", "legs,"], "", "🕺"),
        ("Face and hair, hands and feet, I can move them all!", ["Face", "hair,", "hands", "feet,"], "", "👏")], title="♪ I can move them all!", dur=16, set="park"),
    S("park", "dad", "Clap your hands and stamp your feet! أحلى رحلة!", p="dad:cheer girl:cheer boy:cheer", cam="wide", card=("👏", "Clap your hands!")),
], practice=epx(fix=[("أهلاً! Our Team بمدينة الملاهي. يلّا نسمع القصّة.", "أهلاً! ليان وسامي بمدينة الملاهي. يلّا نشوف القصّة.")],
    qfix=[("Where are Our Team?", "Where are Layan and Sami?")],
    add=[
    tf("g1en2-body2-p1", "Animals can go on the train.", False),
    choice("g1en2-body2-p2", "🦶 What are these?", ["feet", "hands"]),
]))


# ------------------------------------------------------------------ u5-03 phonics Hh Ll Gg Ff: «صندوقُ الأصوات»
# In class the teacher opens a box of sounds: h (head, hair, hand, hat), l (leg, leaf, lion, log), g (gate, girl,
# goat, green), f (face, feet, five, four); the twins sort the words by their first sound.
F(T + "u5-03-phonics.json", "صندوقُ الأصوات", [
    S("class", "teacher", "شوفوا هالصندوق! جوّاه أصوات: h, l, g, f.", p="teacher:hold", cam="wide", card=("📦", "h l g f")),
    W("teacher", "حرف H صوته هـ، متل النفَس: h, h, head. h, h, hair. h, h, hand. h, h, hat.",
      [("🙂", "head", "h"), ("💇", "hair", "h"), ("✋", "hand", "h"), ("🎩", "hat", "h")], title="Hh", dur=14,
      stop=Q("🎩 hat starts with …", ["h", "l"], 0, id="g1en2-ph5-f1")),
    W("teacher", "حرف L صوته ل: l, l, leg. l, l, leaf. l, l, lion. l, l, log.",
      [("🦵", "leg", "l"), ("🍃", "leaf", "l"), ("🦁", "lion", "l"), ("🪵", "log", "l")], title="Ll", dur=14),
    S("class", "boy", "مِس! lion متل l, l, lion! Roar!", p="boy:cheer", card=("🦁", "l, l, lion")),
    SORT("teacher", "يلّا نسمع أوّل صوت ونفرز: h ولّا l؟",
         [("🔤", "Hh"), ("🔤", "Ll")],
         [("🎩", "hat", 0), ("🍃", "leaf", 1), ("🙂", "head", 0), ("🦁", "lion", 1), ("✋", "hand", 0), ("🪵", "log", 1)], title="h or l?", dur=16,
         stop=Q("🦁 lion starts with …", ["l", "h"], 0, id="g1en2-ph5-f2")),
    W("teacher", "حرف G صوته گ: g, g, gate. g, g, girl. g, g, goat. g, g, green.",
      [("🚪", "gate", "g"), ("👧", "girl", "g"), ("🐐", "goat", "g"), ("🟢", "green", "g")], title="Gg", dur=14),
    S("class", "girl", "أنا girl! g, g, girl!", p="girl:cheer", card=("👧", "g, g, girl")),
    W("teacher", "وحرف F صوته ف: f, f, face. f, f, feet. f, f, five. f, f, four.",
      [("😀", "face", "f"), ("🦶", "feet", "f"), ("5️⃣", "five", "f"), ("4️⃣", "four", "f")], title="Ff", dur=14,
      stop=Q("5️⃣ five starts with …", ["f", "g"], 0, id="g1en2-ph5-f3")),
    SORT("teacher", "وهلّق: g ولّا f؟",
         [("🔤", "Gg"), ("🔤", "Ff")],
         [("🚪", "gate", 0), ("😀", "face", 1), ("👧", "girl", 0), ("5️⃣", "five", 1), ("🐐", "goat", 0), ("4️⃣", "four", 1)], title="g or f?", dur=16,
         stop=Q("🐐 goat starts with …", ["g", "f"], 0, id="g1en2-ph5-f4")),
    S("class", "teacher", "برافو! صرتوا تعرفوا أصوات h و l و g و f.", p="teacher:cheer girl:cheer boy:cheer", cam="wide", card=("🔤", "h, l, g, f")),
], practice=epx(add=[
    choice("g1en2-ph5-p1", "✋ hand starts with …", ["h", "f"]),
    tf("g1en2-ph5-p2", "4️⃣ four starts with f.", True),
]))


# ------------------------------------------------------------------ u5-04 project «A funny friend»: «صاحبُنا المضحك»
# At home the twins make a funny paper friend with Mum, part by part, and describe him: He's got a big head, purple
# hair, a happy face, an orange body, green arms, yellow hands, red legs, big blue feet. Then the picture dictionary,
# and «She hasn't got a hat».
F(T + "u5-04-project.json", "صاحبُنا المضحك", [
    S("home", "mom", "جبت ورق وألوان. يلّا نعمل صاحب مضحك!", p="mom:hold", cam="wide", card=("✂️", "A funny friend")),
    W("mom", "منتذكّر: head راس، body جسم، arms إيدين، و legs إجرين.",
      [("🙂", "head", "رأس"), ("🧍", "body", "جسم"), ("💪", "arms", "ذراعان"), ("🦵", "legs", "ساقان")], title="my body", dur=12, set="home",
      stop=Q("🧍 What's this?", ["body", "head"], 0, id="g1en2-proj5-f1")),
    W("mom", "وكمان: face وجه، hair شعر، hands كفوف، و feet أقدام.",
      [("😀", "face", "وجه"), ("💇", "hair", "شعر"), ("🙌", "hands", "يدان"), ("🦶", "feet", "قدمان")], title="more words", dur=12, set="home",
      stop=Q("🦶 What are these?", ["feet", "hands"], 0, id="g1en2-proj5-f2")),
    S("home", "boy", "أوّل إشي الراس: He's got a big head!", p="boy:hold", card=("🙂", "a big head")),
    S("home", "girl", "He's got purple hair! وهاد وجهه: a happy face!", p="girl:cheer", card=[("💜", "purple hair"), ("😀", "a happy face")]),
    SN("mom", "وبنكمّل جزء جزء.",
       [("He's got an orange body.", ["orange", "body."], "لديه جسمٌ برتقاليّ.", "🧡"), ("He's got two green arms.", ["green", "arms."], "لديه ذراعان خضراوان.", "💚"),
        ("He's got two yellow hands.", ["yellow", "hands."], "لديه يدان صفراوان.", "💛"), ("He's got two red legs.", ["red", "legs."], "لديه ساقان حمراوان.", "❤️")], dur=18, set="home"),
    S("home", "boy", "And he's got two big blue feet! ههه!", p="boy:cheer", card=("💙", "two big blue feet"),
      stop=Q("🤪 Our funny friend has got … hair.", ["purple", "green"], 0, id="g1en2-proj5-f3")),
    S("home", "dad", "صاحب مضحك كثير! بس ما إله قبّعة.", p="dad:point", card=("🚫🎩", "")),
    SN("dad", "ولما ما يكون عنده إشي منقول hasn't got.",
       [("He hasn't got a hat.", ["hasn't", "got"], "ليس لديه قبّعة.", "🚫🎩"), ("She hasn't got a hat.", ["hasn't", "got"], "ليس لديها قبّعة.", "👧")], dur=10, set="home",
       stop=Q("👧 She ___ got a hat. 🚫🎩", ["hasn't", "has"], 0, id="g1en2-proj5-f4")),
    W("mom", "وهاي كل كلمات الوحدة، اسمعوا وردّدوا.",
      [("💪", "arms", ""), ("🧍", "body", ""), ("😀", "face", ""), ("🦶", "feet", ""), ("💇", "hair", ""), ("🙌", "hands", ""), ("🙂", "head", ""), ("🦵", "legs", "")],
      title="picture dictionary", dur=18, set="home"),
    S("home", "mom", "فرجوا صاحبكم المضحك لسيدو ووصفوه بالإنجليزي!", p="mom:cheer girl:cheer boy:cheer", cam="wide", card=("🤪", "My funny friend")),
], practice=epx(add=[
    tf("g1en2-proj5-p1", "🤪 Our funny friend has got two big blue feet.", True),
    fill("g1en2-proj5-p2", "He's got two green ___. 💚", ["arms", "heads"], prompt="Complete."),
]))


# ================================================================== unit 6
# ------------------------------------------------------------------ u6-01 clothes: «وين جاكيتي؟»
# A cold morning before school: skirt, jumper, T-shirt, jacket; Sami can't find his things: «Where's my jacket?
# It's on the chair.» «Where's my T-shirt? It's on the bed.»
F(T + "u6-01-clothes.json", "وين جاكيتي؟", [
    S("home", "mom", "يلّا عالمدرسة! والجو برد اليوم.", p="mom:point", cam="wide", card=("🥶", "It's cold!")),
    W("mom", "الملابس: skirt تنّورة، jumper كنزة، T-shirt بلوزة، و jacket جاكيت.",
      [("🎀", "skirt", "تنّورة"), ("🧶", "jumper", "كنزةُ صوف"), ("👕", "T-shirt", "قميصٌ قصير"), ("🧥", "jacket", "سترة")], title="clothes", dur=16, set="home",
      stop=Q("🧥 What's this?", ["jacket", "jumper"], 0, id="g1en2-cl1-f1")),
    S("home", "girl", "أنا لابسة تنّورتي وكنزتي: skirt and jumper!", p="girl:cheer", card=[("🎀", "skirt"), ("🧶", "jumper")]),
    S("home", "boy", "ماما! Where's my jacket?", p="boy:think", card=("🧥", "Where's my jacket?")),
    S("home", "mom", "شوف! It's on the chair.", p="mom:point", card=("🪑", "It's on the chair.")),
    SN("mom", "Where's my يعني وين، والجواب It's on the يعني عَ.",
       [("Where's my jacket?", ["Where's"], "أين سترتي؟", "🧥"), ("It's on the chair.", ["It's", "on"], "إنّها على الكرسيّ.", "🪑")], dur=12, set="home"),
    S("home", "boy", "وكمان: Where's my T-shirt?", p="boy:think", card=("👕", "Where's my T-shirt?")),
    S("home", "girl", "It's on the bed!", p="girl:point", card=("🛏️", "It's on the bed."),
      stop=Q("👕 on the 🛏️. Where's my T-shirt?", ["It's on the bed.", "It's on the chair."], 0, id="g1en2-cl1-f2")),
    S("home", "girl", "وأنا! Where's my skirt?", p="girl:think", card=("🎀", "Where's my skirt?")),
    S("home", "boy", "It's on the chair, Layan!", p="boy:point", card=("🪑", "It's on the chair.")),
    CH("dad", "وبابا كمان بيدوّر!",
       [("👨", "Where's my jumper?"), ("👦", "It's on the chair.", True), ("👧", "Where's my skirt?"), ("👩", "It's on the bed.", True)], title="Where's my …?", dur=14, set="home",
       stop=Q("___ my jacket?", ["Where's", "It's"], 0, id="g1en2-cl1-f3")),
    S("home", "boy", "لبست جاكيتي! هلّق دفيت. يلّا ليان!", p="boy:cheer", card=("🧥", "My jacket!")),
    S("home", "mom", "يلّا، لبسنا ودفينا! Bye!", p="mom:wave girl:cheer boy:cheer", cam="wide", card=("🧥", "Bye!")),
], practice=epx(add=[
    choice("g1en2-cl1-p1", "🎀 What's this?", ["skirt", "jacket"]),
    tf("g1en2-cl1-p2", "🧶 This is a jumper.", True),
]))


# ------------------------------------------------------------------ u6-02 story «The blue jacket»: «عرضُ المدرسة»
# The book's story told in the twins' class: «Get ready for the show! Be on time!»; Sami can't find his blue jacket:
# is it in the box? No! It's on the chair. They are all on time. Then boots, dress, jeans, socks, «How are you? I'm
# fine, thank you», «I'm wearing …» and the song.
F(T + "u6-02-story.json", "عرضُ المدرسة", [
    S("class", "teacher", "Get ready for the show! Be on time! تجهّزوا وخلّيكم عالوقت.", p="teacher:point", cam="wide", card=("⏰", "Be on time!")),
    S("class", "boy", "Oh no! Where's my blue jacket?", p="boy:think", card=("🧥", "Where's my blue jacket?")),
    S("class", "girl", "Is it in the box?", p="girl:point", card=("📦", "Is it in the box?")),
    S("class", "boy", "No! مش بالصندوق!", p="boy:think",
      stop=Q("What can't Sami find?", ["his blue jacket", "his boots"], 0, id="g1en2-cl2-f1")),
    S("class", "girl", "Look! It's on the chair!", p="girl:cheer", card=("🪑", "It's on the chair!")),
    S("class", "teacher", "Sami is wearing his blue jacket. They are all on time! Be on time!", p="teacher:cheer boy:cheer", card=("⏰", "They are all on time!"),
      stop=Q("Where is the jacket?", ["It's on the chair.", "It's in the box."], 0, id="g1en2-cl2-f2")),
    W("teacher", "ولبس العرض فيه كلمات جديدة: boots جزمة، dress فستان، jeans جينز، و socks كلسات.",
      [("🥾", "boots", "حذاءٌ طويل"), ("👗", "dress", "فستان"), ("👖", "jeans", "بنطالُ جينز"), ("🧦", "socks", "جوارب")], title="new words", dur=14,
      stop=Q("🧦 What are these?", ["socks", "boots"], 0, id="g1en2-cl2-f3")),
    CH("teacher", "قبل العرض سألت المعلّمة: How are you? يعني كيفكم؟",
       [("👩‍🏫", "How are you?"), ("👧", "I'm fine, thank you.", True), ("👩‍🏫", "How are you, Sami?"), ("👦", "I'm fine, thank you.", True)], title="How are you?", dur=12,
       stop=Q("How are you?", ["I'm fine, thank you.", "It's on the bed."], 0, id="g1en2-cl2-f4")),
    SN("teacher", "ولمّا نحكي شو لابسين منقول I'm wearing.",
       [("I'm wearing jeans.", ["I'm", "wearing"], "أنا ألبسُ الجينز.", "👖"), ("I'm wearing a dress.", ["I'm", "wearing"], "أنا ألبسُ فستاناً.", "👗")], dur=10),
    SN("girl", "وبالعرض غنّينا!",
       [("How are you? I'm fine, thank you!", ["How", "fine,"], "", "🎵"), ("I'm wearing my boots and my blue jacket too!", ["wearing", "boots", "jacket"], "", "🥾")],
       title="♪ How are you?", dur=12),
    S("class", "teacher", "برافو! كلكم إجيتوا عالوقت. Be on time!", p="teacher:cheer girl:cheer boy:cheer", cam="wide", card=("🎭", "Be on time!")),
], practice=epx(fix=[("أهلاً! Our Team بيتجهّزوا لحفلة بالمدرسة. يلّا نسمع.", "أهلاً! ليان وسامي بيتجهّزوا لحفلة بالمدرسة. يلّا نشوف.")],
    qfix=[("What can't Malek find?", "What can't Sami find?")],
    add=[
    tf("g1en2-cl2-p1", "🥾 These are boots.", True),
    choice("g1en2-cl2-p2", "👗 I'm wearing a …", ["dress", "sock"]),
]))


# ------------------------------------------------------------------ u6-03 phonics Jj Uu Oo Nn: «صيدُ الأصوات بالبيت»
# At home Mum and the twins hunt sounds: j (jacket, jam, jeans, jelly, jump), u (up, under, umbrella), o (on, octopus,
# olive, orange), n (nine, nest, net, nut), and sort them.
F(T + "u6-03-phonics.json", "صيدُ الأصوات بالبيت", [
    S("home", "mom", "يلّا نلعب صيد الأصوات بالبيت: j, u, o, n!", p="mom:point", cam="wide", card=("🔤", "j u o n")),
    W("mom", "حرف J صوته ج: j, j, jacket. j, j, jam. j, j, jeans. j, j, jelly. j, j, jump.",
      [("🧥", "jacket", "j"), ("🍓", "jam", "j"), ("👖", "jeans", "j"), ("🍮", "jelly", "j"), ("🦘", "jump", "j")], title="Jj", dur=16, set="home",
      stop=Q("🍓 jam starts with …", ["j", "u"], 0, id="g1en2-ph6-f1")),
    S("home", "boy", "لقيت بالخزانة: jacket و jeans! j, j!", p="boy:hold", card=[("🧥", "jacket"), ("👖", "jeans")]),
    W("mom", "حرف U صوته أَ قصيرة: u, u, up. u, u, under. u, u, umbrella.",
      [("⬆️", "up", "u"), ("⬇️", "under", "u"), ("☂️", "umbrella", "u")], title="Uu", dur=12, set="home"),
    SORT("mom", "j ولّا u؟ اسمعوا أوّل صوت.",
         [("🔤", "Jj"), ("🔤", "Uu")],
         [("🧥", "jacket", 0), ("☂️", "umbrella", 1), ("🍓", "jam", 0), ("⬆️", "up", 1), ("🍮", "jelly", 0), ("⬇️", "under", 1)], title="j or u?", dur=16,
         set="home", stop=Q("☂️ umbrella starts with …", ["u", "j"], 0, id="g1en2-ph6-f2")),
    S("home", "girl", "وبالمطبخ: زيتون وبرتقال! olive and orange!", p="girl:point", card=[("🫒", "olive"), ("🍊", "orange")]),
    W("mom", "حرف O صوته أُو قصيرة: o, o, on. o, o, octopus. o, o, olive. o, o, orange.",
      [("🔛", "on", "o"), ("🐙", "octopus", "o"), ("🫒", "olive", "o"), ("🍊", "orange", "o")], title="Oo", dur=14, set="home"),
    W("mom", "وحرف N صوته ن: n, n, nine. n, n, nest. n, n, net. n, n, nut.",
      [("9️⃣", "nine", "n"), ("🪺", "nest", "n"), ("🥅", "net", "n"), ("🥜", "nut", "n")], title="Nn", dur=14, set="home",
      stop=Q("🪺 nest starts with …", ["n", "o"], 0, id="g1en2-ph6-f3")),
    SORT("mom", "o ولّا n؟",
         [("🔤", "Oo"), ("🔤", "Nn")],
         [("🐙", "octopus", 0), ("9️⃣", "nine", 1), ("🫒", "olive", 0), ("🪺", "nest", 1), ("🍊", "orange", 0), ("🥜", "nut", 1)], title="o or n?", dur=16,
         set="home", stop=Q("🐙 octopus starts with …", ["o", "n"], 0, id="g1en2-ph6-f4")),
    S("home", "mom", "صيّادين شاطرين! j, u, o, n!", p="mom:cheer girl:cheer boy:cheer", cam="wide", card=("🏆", "j, u, o, n")),
], practice=epx(add=[
    choice("g1en2-ph6-p1", "🥜 nut starts with …", ["n", "u"]),
    tf("g1en2-ph6-p2", "🍮 jelly starts with j.", True),
]))


# ------------------------------------------------------------------ u6-04 project «Paper dolls»: «دميةُ الورق»
# Layan and Sami dress a paper doll piece by piece with Mum: «I'm wearing an orange T-shirt … brown boots»; then the
# picture dictionary and «Where's my jacket? It's on the chair.»
F(T + "u6-04-project.json", "دميةُ الورق", [
    S("home", "girl", "ماما، قصّينا دمية من ورق! يلّا نلبّسها.", p="girl:hold", cam="wide", card=("✂️", "Paper dolls")),
    W("mom", "منتذكّر: skirt، jumper، T-shirt، و jacket.",
      [("🎀", "skirt", "تنّورة"), ("🧶", "jumper", "كنزةُ صوف"), ("👕", "T-shirt", "قميصٌ قصير"), ("🧥", "jacket", "سترة")], title="clothes (1)", dur=12, set="home",
      stop=Q("🧶 What's this?", ["jumper", "jacket"], 0, id="g1en2-proj6-f1")),
    W("mom", "وكمان: boots، dress، jeans، و socks.",
      [("🥾", "boots", "حذاءٌ طويل"), ("👗", "dress", "فستان"), ("👖", "jeans", "بنطالُ جينز"), ("🧦", "socks", "جوارب")], title="clothes (2)", dur=12, set="home",
      stop=Q("👖 What are these?", ["jeans", "socks"], 0, id="g1en2-proj6-f2")),
    S("home", "girl", "الدمية بتحكي: I'm wearing a purple dress and a pink skirt!", p="girl:cheer", card=[("👗", "a purple dress"), ("🎀", "a pink skirt")]),
    SN("mom", "I'm wearing يعني أنا لابس.",
       [("I'm wearing an orange T-shirt.", ["I'm", "wearing"], "ألبسُ قميصاً برتقاليّاً.", "👕"), ("I'm wearing a green jumper.", ["wearing"], "ألبسُ كنزةً خضراء.", "🧶"),
        ("I'm wearing white socks.", ["wearing"], "ألبسُ جوارب بيضاء.", "🧦")], dur=16, set="home"),
    S("home", "boy", "ودميتي: I'm wearing a blue jacket, blue jeans and brown boots!", p="boy:hold", card=[("🧥", "a blue jacket"), ("👖", "blue jeans"), ("🥾", "brown boots")],
      stop=Q("🧥 I'm wearing a blue …", ["jacket", "dress"], 0, id="g1en2-proj6-f3")),
    S("home", "boy", "أوف! Where's my jacket? جاكيت الدمية ضاع!", p="boy:think"),
    S("home", "dad", "It's on the chair!", p="dad:point", card=("🪑", "It's on the chair."),
      stop=Q("Where's my jacket?", ["It's on the chair.", "I'm fine."], 0, id="g1en2-proj6-f4")),
    W("mom", "وهاي كل كلمات الوحدة، اسمعوا وردّدوا.",
      [("🥾", "boots", ""), ("👗", "dress", ""), ("🧥", "jacket", ""), ("👖", "jeans", ""), ("🧶", "jumper", ""), ("🎀", "skirt", ""), ("🧦", "socks", ""), ("👕", "T-shirt", "")],
      title="picture dictionary", dur=18, set="home"),
    S("home", "mom", "عرض أزياء الدمى! قولوا: I'm wearing …", p="mom:cheer girl:cheer boy:cheer", cam="wide", card=("👗", "I'm wearing …")),
], practice=epx(add=[
    fill("g1en2-proj6-p1", "I'm ___ brown boots. 🥾", ["wearing", "fine"], prompt="Complete."),
    tf("g1en2-proj6-p2", "🧦 These are socks.", True),
]))


# ================================================================== unit 7
# ------------------------------------------------------------------ u7-01 animals: «زيارةُ حديقةِ الحيوانات»
# Dad takes the twins to the zoo: giraffe, zebra, tiger, monkey; one: «It's a giraffe»; more than one: «They're
# tigers! They're zebras!»
F(T + "u7-01-animals.json", "زيارةُ حديقةِ الحيوانات", [
    S("park", "dad", "وصلنا حديقة الحيوانات! Look!", p="dad:point", cam="wide", card=("🏞️", "the zoo")),
    W("dad", "الحيوانات: giraffe زرافة، zebra حمار وحشي، tiger نمر، و monkey قرد.",
      [("🦒", "giraffe", "زرافة"), ("🦓", "zebra", "حمارٌ وحشيّ"), ("🐅", "tiger", "نمر"), ("🐒", "monkey", "قرد")], title="animals", dur=16, set="park",
      stop=Q("🐒 What's this?", ["monkey", "zebra"], 0, id="g1en2-an1-f1")),
    S("park", "girl", "And it's a giraffe! طويلة كثير!", p="girl:point", card=("🦒", "It's a giraffe.")),
    S("park", "boy", "Look! نمرين! They're tigers! Roar!", p="boy:cheer", card=("🐅🐅", "They're tigers!")),
    SN("dad", "لواحد منقول It's a، ولأكثر من واحد منقول They're ومنزيد s.",
       [("It's a tiger.", ["It's", "a"], "إنّه نمر.", "🐅"), ("They're tigers.", ["They're", "tigers."], "إنّها نمور.", "🐅🐅")], dur=12, set="park",
       stop=Q("🐅🐅 They're …", ["tigers", "tiger"], 0, id="g1en2-an1-f2")),
    S("park", "girl", "وهدول مخطّطين أبيض وأسود! They're zebras!", p="girl:point", card=("🦓🦓", "They're zebras!")),
    S("park", "dad", "وهدول زرافتين طوال! They're giraffes!", p="dad:point", card=("🦒🦒", "They're giraffes!")),
    S("park", "girl", "وشوفوا القرد! It's a monkey. بياكل موز!", p="girl:cheer", card=("🐒", "It's a monkey.")),
    S("park", "boy", "وهناك قرود كثير بتنطّ! They're monkeys!", p="boy:cheer", card=("🐒🐒", "They're monkeys!")),
    SN("dad", "اسمعوا كمان مرّة.",
       [("They're zebras.", ["They're"], "إنّها حميرٌ وحشيّة.", "🦓🦓"), ("They're giraffes.", ["They're"], "إنّها زرافات.", "🦒🦒"),
        ("They're monkeys.", ["They're"], "إنّها قرود.", "🐒🐒")], dur=12, set="park",
       stop=Q("🦓🦓 They're …", ["zebras", "tigers"], 0, id="g1en2-an1-f3")),
    S("park", "dad", "بتقدروا تزأروا متل النمر؟ Roar!", p="dad:point girl:cheer boy:cheer", card=("🐅", "Roar!")),
    S("park", "girl", "Roar! أحلى يوم مع الحيوانات!", p="girl:cheer boy:cheer", cam="wide"),
], practice=epx(add=[
    choice("g1en2-an1-p1", "🐅 What's this?", ["It's a tiger.", "They're tigers."]),
    tf("g1en2-an1-p2", "🐒🐒 They're monkeys.", True),
]))


# ------------------------------------------------------------------ u7-02 story «At the zoo»: «سطلُ الحارس الأحمر»
# The book's story told by the twins at the zoo: the zookeeper has got a red bucket; a long green snake; «What are
# these? They're lizards!»; fresh water for the frogs; spiders. We look after animals. Frog, lizard, snake, spider,
# and the song.
F(T + "u7-02-story.json", "سطلُ الحارس الأحمر", [
    S("park", "dad", "رجعنا عحديقة الحيوانات، ومعنا الحارس. شوفوا! The zookeeper has got a red bucket.", p="dad:point", cam="wide", card=("🪣", "a red bucket")),
    S("park", "boy", "Look! A snake! It's long and green.", p="boy:point", card=("🐍", "It's long and green."),
      stop=Q("What has the zookeeper got?", ["a red bucket", "a bag"], 0, id="g1en2-an2-f1")),
    CH("girl", "ليان شافت حيوانات صغار عالصخرة.",
       [("👧", "What are these?"), ("🧑‍🌾", "They're lizards!", True)], title="What are these?", dur=8, set="park"),
    S("park", "dad", "والحارس بيعطي الضفادع مي نظيفة. The zookeeper gives the frogs fresh water.", p="dad:point", card=("💧🐸", "fresh water")),
    CH("boy", "وسامي شاف شي ثاني بالزاوية.",
       [("👦", "What are these?"), ("🧑‍🌾", "They're spiders! We look after animals.", True)], title="What are these?", dur=10, set="park",
       stop=Q("🦎🦎 What are these?", ["They're lizards.", "They're frogs."], 0, id="g1en2-an2-f2")),
    W("dad", "الحيوانات الجديدة: frog ضفدع، lizard سحلية، snake أفعى، و spider عنكبوت.",
      [("🐸", "frog", "ضفدع"), ("🦎", "lizard", "سحلية"), ("🐍", "snake", "أفعى"), ("🕷️", "spider", "عنكبوت")], title="new words", dur=14, set="park",
      stop=Q("🕷️ What's this?", ["spider", "frog"], 0, id="g1en2-an2-f3")),
    SN("dad", "What are these? يعني شو هدول؟ والجواب They're.",
       [("What are these?", ["What", "these?"], "ما هذه؟", "🐸🐸"), ("They're frogs.", ["They're"], "إنّها ضفادع.", "🐸")], dur=10, set="park",
       stop=Q("🐸🐸 ___ are these?", ["What", "Where"], 0, id="g1en2-an2-f4")),
    FORK("dad", "والعبرة: منعتني بالحيوانات، منعطيها أكل ومي، ومنكون لطيفين معها.", "✅ Yes", "❌ No",
         [("💧", "Give them water."), ("🥕", "Give them food."), ("💚", "Be kind.")], [("😠", "Shout at them.")], title="Look after animals", dur=14, set="park"),
    SN("girl", "وغنّينا!",
       [("What are these? What are these?", ["What", "these?"], "", "🎵"), ("They're spiders, spiders, one, two, three!", ["They're", "spiders,"], "", "🕷️")],
       title="♪ What are these?", dur=12, set="park"),
    S("park", "boy", "Look after animals! منكون لطيفين مع الحيوانات.", p="boy:cheer girl:cheer", cam="wide", card=("💚", "Look after animals!")),
], practice=epx(fix=[("أهلاً! May وأصحابها بحديقة الحيوانات مع الحارس. يلّا نسمع.", "أهلاً! ليان وسامي بحديقة الحيوانات مع الحارس. يلّا نشوف.")],
    add=[
    tf("g1en2-an2-p1", "The zookeeper gives the frogs fresh water.", True),
    choice("g1en2-an2-p2", "🐍 The snake is …", ["long and green", "small and red"]),
]))


# ------------------------------------------------------------------ u7-03 phonics Zz Kk Qq Xx Vv Yy: «ثعلبٌ في صندوق»
# The last sounds in class: z (zebra, zero, zoo), k (king, kite, kitten), q (queen, question, quiet), x at the end
# (box, fox, six), v (van, vet, violin), y (yellow, yoghurt, yoyo). A fox in a box!
F(T + "u7-03-phonics.json", "ثعلبٌ في صندوق", [
    S("class", "teacher", "اليوم آخر أصوات الحروف! z, k, q, x, v, y.", p="teacher:point", cam="wide", card=("🔤", "z k q x v y")),
    W("teacher", "حرف Z صوته ز: zebra, zero, zoo. وحرف K صوته ك: king, kite, kitten.",
      [("🦓", "zebra", "z"), ("0️⃣", "zero", "z"), ("🏞️", "zoo", "z"), ("🤴", "king", "k"), ("🪁", "kite", "k"), ("🐱", "kitten", "k")], title="Zz · Kk", dur=18),
    W("teacher", "وحرف Q صوته كو: queen, question, quiet.",
      [("👸", "queen", "q"), ("❓", "question", "q"), ("🤫", "quiet", "q")], title="Qq", dur=10,
      stop=Q("👸 queen starts with …", ["q", "z"], 0, id="g1en2-ph7-f1")),
    SORT("teacher", "z ولّا k ولّا q؟",
         [("🔤", "Zz"), ("🔤", "Kk"), ("🔤", "Qq")],
         [("🦓", "zebra", 0), ("🪁", "kite", 1), ("❓", "question", 2), ("🏞️", "zoo", 0), ("🐱", "kitten", 1), ("🤫", "quiet", 2)], title="z, k or q?", dur=16,
         stop=Q("🦓 zebra starts with …", ["z", "k"], 0, id="g1en2-ph7-f2")),
    S("class", "boy", "مِس! شو بالصندوق؟", p="boy:point", card=("📦", "box")),
    S("class", "teacher", "A fox in a box! حرف X بيجي بآخر الكلمة وصوته كس: box, fox, six.", p="teacher:hold", card=[("📦", "box"), ("🦊", "fox"), ("6️⃣", "six")],
      stop=Q("🦊 fox ends with …", ["x", "v"], 0, id="g1en2-ph7-f3")),
    W("teacher", "حرف V صوته ڤ، أسنانك على شفّتك: van, vet, violin.",
      [("🚐", "van", "v"), ("🧑‍⚕️", "vet", "v"), ("🎻", "violin", "v")], title="Vv", dur=10),
    W("teacher", "وحرف Y صوته ي: yellow, yoghurt, yoyo.",
      [("💛", "yellow", "y"), ("🥛", "yoghurt", "y"), ("🪀", "yoyo", "y")], title="Yy", dur=10),
    SORT("teacher", "v ولّا y؟",
         [("🔤", "Vv"), ("🔤", "Yy")],
         [("🚐", "van", 0), ("💛", "yellow", 1), ("🧑‍⚕️", "vet", 0), ("🥛", "yoghurt", 1), ("🎻", "violin", 0), ("🪀", "yoyo", 1)], title="v or y?", dur=16,
         stop=Q("🪀 yoyo starts with …", ["y", "v"], 0, id="g1en2-ph7-f4")),
    S("class", "girl", "خلّصنا كل الحروف! A fox in a box!", p="girl:cheer boy:cheer", card=("🦊📦", "A fox in a box!")),
    S("class", "teacher", "برافو! هيك صرتوا تعرفوا أصوات كل الحروف!", p="teacher:cheer girl:cheer boy:cheer", cam="wide", card=("🏆", "a … z")),
], practice=epx(add=[
    choice("g1en2-ph7-p1", "🐱 kitten starts with …", ["k", "q"]),
    tf("g1en2-ph7-p2", "📦 box ends with x.", True),
]))


# ------------------------------------------------------------------ u7-04 project «Animal masks»: «حفلةُ الأقنعة»
# The twins make animal masks with Mum and Dad: the eight animals; I'm a tiger! Roar! I'm a monkey! Ooh ooh! I'm a
# snake! Ssss!; legs or no legs (a snake hasn't got legs, a spider has got eight, a frog can jump); picture dictionary.
F(T + "u7-04-project.json", "حفلةُ الأقنعة", [
    S("home", "mom", "يلّا نعمل أقنعة حيوانات!", p="mom:hold", cam="wide", card=("🎭", "Animal masks")),
    W("mom", "منتذكّر: giraffe، zebra، tiger، و monkey.",
      [("🦒", "giraffe", "زرافة"), ("🦓", "zebra", "حمارٌ وحشيّ"), ("🐅", "tiger", "نمر"), ("🐒", "monkey", "قرد")], title="animals (1)", dur=12, set="home",
      stop=Q("🐅 What's this?", ["tiger", "zebra"], 0, id="g1en2-proj7-f1")),
    W("mom", "وكمان: frog، lizard، snake، و spider.",
      [("🐸", "frog", "ضفدع"), ("🦎", "lizard", "سحلية"), ("🐍", "snake", "أفعى"), ("🕷️", "spider", "عنكبوت")], title="animals (2)", dur=12, set="home"),
    S("home", "boy", "I'm a tiger! Roar!", p="boy:cheer", card=("🐅", "I'm a tiger! Roar!")),
    S("home", "girl", "I'm a monkey! Ooh ooh!", p="girl:cheer", card=("🐒", "I'm a monkey! Ooh ooh!")),
    S("home", "dad", "وأنا: I'm a snake! Ssss!", p="dad:point", card=("🐍", "I'm a snake! Ssss!"),
      stop=Q("🐅 I'm a tiger! I say …", ["Roar!", "Ssss!"], 0, id="g1en2-proj7-f2")),
    S("home", "boy", "بابا، الأفعى إلها إجرين؟", p="boy:think"),
    SN("dad", "لا! A snake hasn't got legs. بس العنكبوت إله ثماني إجرين، والضفدع بينطّ.",
       [("A snake hasn't got legs!", ["hasn't"], "ليس للأفعى أرجل!", "🐍"), ("A spider has got eight legs!", ["eight", "legs!"], "للعنكبوتِ ثماني أرجل!", "🕷️"),
        ("A frog has got four legs. It can jump!", ["jump!"], "للضفدعِ أربعُ أرجل. يستطيعُ أن يقفز!", "🐸")], dur=16, set="home",
       stop=Q("🐍 Has a snake got legs?", ["No", "Yes"], 0, id="g1en2-proj7-f3")),
    SORT("dad", "يلّا نفرز: إلها إجرين ولّا لا؟",
         [("🦵", "It's got legs"), ("🚫", "It hasn't got legs")],
         [("🦒", "giraffe", 0), ("🐍", "snake", 1), ("🐅", "tiger", 0), ("🐸", "frog", 0), ("🦎", "lizard", 0), ("🕷️", "spider", 0)], title="Legs or no legs?", dur=16,
         set="home", stop=Q("🦎 A lizard …", ["has got legs", "hasn't got legs"], 0, id="g1en2-proj7-f4")),
    W("mom", "وهاي كل كلمات الوحدة، اسمعوا وردّدوا.",
      [("🐸", "frog", ""), ("🦒", "giraffe", ""), ("🦎", "lizard", ""), ("🐒", "monkey", ""), ("🐍", "snake", ""), ("🕷️", "spider", ""), ("🐅", "tiger", ""), ("🦓", "zebra", "")],
      title="picture dictionary", dur=18, set="home"),
    S("home", "mom", "حفلة أقنعة حلوة! What are you?", p="mom:cheer girl:cheer boy:cheer", cam="wide", card=("🎭", "What are you?")),
], practice=epx(add=[
    tf("g1en2-proj7-p1", "🕷️ A spider has got eight legs.", True),
    choice("g1en2-proj7-p2", "🐒 I'm a monkey! I say …", ["Ooh ooh!", "Roar!"]),
]))


# ================================================================== unit 8
# ------------------------------------------------------------------ u8-01 food: «ليموناضة ماما»
# A hot day: Mum makes lemonade from lemons; lemonade, lemons, apples, cakes; «I like apples. I like cakes.»
F(T + "u8-01-food.json", "ليموناضة ماما", [
    S("home", "mom", "اليوم حرّ! مين بدّه ليموناضة؟", p="mom:hold", cam="wide", card=("☀️", "It's hot!")),
    W("mom", "الأكل والشرب: lemonade ليموناضة، lemons ليمون، apples تفّاح، و cakes كيك.",
      [("🥤", "lemonade", "عصيرُ ليمون"), ("🍋", "lemons", "ليمون"), ("🍎", "apples", "تفّاح"), ("🍰", "cakes", "كعك")], title="food", dur=14, set="home",
      stop=Q("🍋 What are these?", ["lemons", "cakes"], 0, id="g1en2-fd1-f1")),
    S("home", "boy", "منعصر الليمون… وبيصير lemonade!", p="boy:hold", card=[("🍋", "lemons"), ("🥤", "lemonade")]),
    S("home", "girl", "I like lemonade! يمّ!", p="girl:cheer", card=("🥤", "I like lemonade!")),
    S("home", "dad", "وأنا جبت تفّاح وكيك من الدكّانة! Apples and cakes!", p="dad:hold", card=[("🍎", "apples"), ("🍰", "cakes")]),
    S("home", "girl", "One, two, three apples!", p="girl:point", card=("🍎🍎🍎", "three apples")),
    SN("mom", "لمّا بنحبّ إشي منقول I like.",
       [("I like apples.", ["I", "like"], "أحبُّ التفّاح.", "🍎"), ("I like cakes.", ["I", "like"], "أحبُّ الكعك.", "🍰")], dur=10, set="home",
       stop=Q("😋🍎 I ___ apples.", ["like", "am"], 0, id="g1en2-fd1-f2")),
    S("home", "boy", "And I like apples and cakes!", p="boy:cheer", card=[("🍎", "apples"), ("🍰", "cakes")]),
    S("home", "dad", "وأنا كمان! I like cakes!", p="dad:cheer", card=("🍰", "I like cakes!"),
      stop=Q("🥤 What's this?", ["lemonade", "lemons"], 0, id="g1en2-fd1-f3")),
    CH("mom", "ماما سألت كل واحد شو بيحبّ.",
       [("👩", "What do you like, Layan?"), ("👧", "I like lemonade.", True), ("👩", "And you, Sami?"), ("👦", "I like apples.", True)], title="I like …", dur=12, set="home",
       stop=Q("🍰 I like …", ["cakes", "socks"], 0, id="g1en2-fd1-f4")),
    SN("girl", "ومنقولها كلنا مع بعض!",
       [("I like lemonade.", ["like"], "أحبُّ عصيرَ الليمون.", "🥤"), ("I like apples.", ["like"], "أحبُّ التفّاح.", "🍎"), ("I like cakes.", ["like"], "أحبُّ الكعك.", "🍰")],
       title="I like …", dur=12, set="home"),
    S("home", "mom", "صحّة وهنا! شو بتحبّ إنت؟ قول: I like …", p="mom:cheer girl:cheer boy:cheer", cam="wide", card=("😋", "I like …")),
], practice=epx(add=[
    tf("g1en2-fd1-p1", "🍎 These are apples.", True),
    fill("g1en2-fd1-p2", "I like ___. 🥤", ["lemonade", "lemons"], prompt="Complete."),
]))


# ------------------------------------------------------------------ u8-02 story «The picnic party»: «حفلةٌ في الحديقة»
# The book's story told by the twins at a picnic party in the park with Dad: grapes, carrots, juice and sweets;
# «Would you like grapes? Yes, please!» «Would you like carrots? No, thank you. I don't like carrots.» «Thank you for
# the party!» Be polite. Then the song.
F(T + "u8-02-story.json", "حفلةٌ في الحديقة", [
    S("park", "dad", "حفلة بالحديقة! We're at a party in the park!", p="dad:point", cam="wide", card=("🧺", "a party in the park")),
    W("dad", "شو جبنا؟ carrots جزر، grapes عنب، juice عصير، و sweets حلو.",
      [("🥕", "carrots", "جزر"), ("🍇", "grapes", "عنب"), ("🧃", "juice", "عصير"), ("🍬", "sweets", "حلوى")], title="food", dur=14, set="park",
      stop=Q("🍇 What are these?", ["grapes", "carrots"], 0, id="g1en2-fd2-f1")),
    S("park", "girl", "There are grapes, carrots, juice and sweets! يمّ!", p="girl:point", card=[("🍇", "grapes"), ("🥕", "carrots"), ("🧃", "juice"), ("🍬", "sweets")]),
    CH("dad", "بابا عزم ليان على عنب.",
       [("👨", "Would you like grapes?"), ("👧", "Yes, please!", True)], title="Would you like …?", dur=8, set="park",
       stop=Q("Would you like grapes?", ["Yes, please!", "Go away!"], 0, id="g1en2-fd2-f2")),
    CH("dad", "وعزم سامي على جزر.",
       [("👨", "Would you like carrots?"), ("👦", "No, thank you. I don't like carrots.", True)], title="No, thank you.", dur=10, set="park"),
    SN("dad", "لمّا ما بنحبّ إشي منقول I don't like، وبأدب: No, thank you.",
       [("I don't like carrots.", ["don't", "like"], "لا أحبُّ الجزر.", "🙅🥕"), ("Yes, please!", ["please!"], "نعم، من فضلك!", "🙏"),
        ("No, thank you.", ["thank", "you."], "لا، شكراً.", "🙂")], dur=14, set="park",
       stop=Q("🙅🥕 I don't like …", ["carrots", "cakes"], 0, id="g1en2-fd2-f3")),
    S("park", "boy", "Would you like juice, Layan?", p="boy:hold", card=("🧃", "Would you like juice?")),
    S("park", "girl", "Yes, please! Thank you, Sami.", p="girl:cheer", card=("🙏", "Yes, please!")),
    S("park", "girl", "وبالآخر: Thank you for the party!", p="girl:cheer boy:cheer", card=("💐", "Thank you for the party!")),
    FORK("dad", "إنتو مؤدّبين! Be polite! منقول please و thank you.", "Polite ✅", "Not polite ❌",
         [("🙏", "Yes, please!"), ("🙂", "No, thank you."), ("💐", "Thank you!")], [("😠", "Give me!")], title="Be polite", dur=14, set="park",
         stop=Q("Would you like juice?", ["Yes, please.", "Give me!"], 0, id="g1en2-fd2-f4")),
    SN("girl", "وغنّينا بالحفلة!",
       [("I like grapes and I like juice, yes please, thank you!", ["like", "please,"], "", "🍇"),
        ("I don't like carrots, no thank you!", ["don't", "thank"], "", "🥕")], title="♪ Yes, please!", dur=12, set="park"),
    S("park", "dad", "تذكّروا دايماً: please و thank you!", p="dad:cheer girl:cheer boy:cheer", cam="wide", card=("🙏", "Be polite!")),
], practice=epx(fix=[("أهلاً! Meg و Tom بحفلة بالحديقة. يلّا نسمع.", "أهلاً! ليان وسامي بحفلة بالحديقة. يلّا نشوف.")],
    add=[
    tf("g1en2-fd2-p1", "Sami likes carrots.", False),
    choice("g1en2-fd2-p2", "🧃 Would you like juice?", ["Yes, please!", "I'm six."]),
]))


# ------------------------------------------------------------------ u8-03 phonics, CVC words: «مطبخُ الكلمات»
# In the kitchen Mum and the twins «cook» words: say each sound, then put them together: log, vet, pan, hen, bus, hat;
# sun, jug, bag, fox, pot, yes.
F(T + "u8-03-phonics.json", "مطبخُ الكلمات", [
    S("home", "mom", "اليوم منطبخ كلمات! منلفظ كل صوت، وبعدين منجمّعهم.", p="mom:hold", cam="wide", card=("🍳", "Sound and say")),
    S("home", "boy", "شو هاي؟ p, a, n.", p="boy:think", card=("🍳", "p - a - n")),
    S("home", "girl", "Pan! مقلاية!", p="girl:cheer", card=("🍳", "pan")),
    VF("mom", "اسمعوا: p, a, n: pan. h, e, n: hen. l, o, g: log. v, e, t: vet.",
       [("p-a-n", "pan", "🍳"), ("h-e-n", "hen", "🐔"), ("l-o-g", "log", "🪵"), ("v-e-t", "vet", "🧑‍⚕️")], title="sound and say", dur=16, set="home",
       stop=Q("h, e, n is …", ["hen", "hat"], 0, id="g1en2-ph8-f1")),
    VF("mom", "وكمان: b, u, s: bus. h, a, t: hat.",
       [("b-u-s", "bus", "🚌"), ("h-a-t", "hat", "🎩")], dur=10, set="home",
       stop=Q("Read: h-a-t", ["hat", "hen"], 0, id="g1en2-ph8-f2")),
    S("home", "boy", "دوري! s, u, n…", p="boy:think", card=("☀️", "s - u - n")),
    S("home", "dad", "Sun! شمس!", p="dad:cheer", card=("☀️", "sun")),
    VF("mom", "s, u, n: sun. j, u, g: jug. b, a, g: bag. f, o, x: fox. p, o, t: pot. y, e, s: yes.",
       [("s-u-n", "sun", "☀️"), ("j-u-g", "jug", "🫖"), ("b-a-g", "bag", "👜"), ("f-o-x", "fox", "🦊"), ("p-o-t", "pot", "🍲"), ("y-e-s", "yes", "✅")],
       title="say, order and write", dur=22, set="home",
       stop=Q("s, u, n is …", ["sun", "bus"], 0, id="g1en2-ph8-f3")),
    S("home", "girl", "وأنا كتبت: f, o, x: fox!", p="girl:hold", card=("🦊", "fox"),
      stop=Q("Read: p-o-t", ["pot", "bag"], 0, id="g1en2-ph8-f4")),
    S("home", "mom", "طبخنا كلمات طيّبة! صرتوا تقرأوا لحالكم.", p="mom:cheer girl:cheer boy:cheer", cam="wide", card=("📖", "I can read!")),
], practice=epx(add=[
    choice("g1en2-ph8-p1", "Read: l-o-g", ["log", "leg"]),
    tf("g1en2-ph8-p2", "y-e-s is yes.", True),
]))


# ------------------------------------------------------------------ u8-04 project «A food plate»: «صحنُ الغدا»
# The twins fill a paper food plate with Mum: fruit (apples, grapes, lemons), vegetables (carrots), drinks (juice,
# lemonade) and sweet food (cakes, sweets, not too many); «I like apples and grapes. I like juice. I don't like
# sweets.»; picture dictionary; please and thank you.
F(T + "u8-04-project.json", "صحنُ الغدا", [
    S("home", "mom", "يلّا نعمل صحن أكل من ورق!", p="mom:hold", cam="wide", card=("🍽️", "A food plate")),
    W("mom", "منتذكّر: lemonade، lemons، apples، و cakes.",
      [("🥤", "lemonade", "عصيرُ ليمون"), ("🍋", "lemons", "ليمون"), ("🍎", "apples", "تفّاح"), ("🍰", "cakes", "كعك")], title="food (1)", dur=12, set="home",
      stop=Q("🍰 What are these?", ["cakes", "lemons"], 0, id="g1en2-proj8-f1")),
    W("mom", "وكمان: carrots، grapes، juice، و sweets.",
      [("🥕", "carrots", "جزر"), ("🍇", "grapes", "عنب"), ("🧃", "juice", "عصير"), ("🍬", "sweets", "حلوى")], title="food (2)", dur=12, set="home",
      stop=Q("🍇 What are these?", ["grapes", "carrots"], 0, id="g1en2-proj8-f2")),
    SORT("mom", "التفّاح والعنب والليمون فواكه، والجزر خضرا، والعصير والليموناضة شرب، والكيك والحلو أكل حلو.",
         [("🍎", "Fruit"), ("🥕", "Vegetables"), ("🥤", "Drinks"), ("🍰", "Sweet food")],
         [("🍎", "apples", 0), ("🥕", "carrots", 1), ("🧃", "juice", 2), ("🍰", "cakes", 3), ("🍇", "grapes", 0), ("🥤", "lemonade", 2), ("🍬", "sweets", 3), ("🍋", "lemons", 0)],
         title="A food plate", dur=20, set="home",
         stop=Q("🥕 Carrots are …", ["vegetables", "drinks"], 0, id="g1en2-proj8-f3")),
    S("home", "girl", "I like apples and grapes. I like juice.", p="girl:hold", card=[("🍎", "apples"), ("🍇", "grapes"), ("🧃", "juice")]),
    S("home", "boy", "And I don't like sweets كثير.", p="boy:think", card=("🍬", "I don't like sweets.")),
    S("home", "mom", "Carrots are good for you! والحلو؟ Not too many!", p="mom:point", card=("🍬", "Not too many!")),
    SN("mom", "I like للّي بنحبّه، و I don't like للّي ما بنحبّه.",
       [("I like apples and grapes.", ["like"], "أحبُّ التفّاحَ والعنب.", "🍎"), ("I like juice.", ["like"], "أحبُّ العصير.", "🧃"),
        ("I don't like sweets.", ["don't", "like"], "لا أحبُّ الحلوى.", "🍬")], dur=14, set="home",
       stop=Q("🧃 Juice is a …", ["drink", "fruit"], 0, id="g1en2-proj8-f4")),
    S("home", "dad", "Would you like grapes, Layan?", p="dad:hold"),
    S("home", "girl", "Yes, please! Thank you!", p="girl:cheer", card=("🙏", "Yes, please! Thank you!")),
    W("mom", "وهاي كل كلمات الوحدة، اسمعوا وردّدوا.",
      [("🍎", "apples", ""), ("🍰", "cakes", ""), ("🥕", "carrots", ""), ("🍇", "grapes", ""), ("🧃", "juice", ""), ("🥤", "lemonade", ""), ("🍋", "lemons", ""), ("🍬", "sweets", "")],
      title="picture dictionary", dur=18, set="home"),
    S("home", "mom", "صحن صحّي وطيّب! قولوا: I like … و I don't like …", p="mom:cheer girl:cheer boy:cheer", cam="wide", card=("🍽️", "I like … / I don't like …")),
], practice=epx(add=[
    tf("g1en2-proj8-p1", "🍋 Lemons are fruit.", True),
    choice("g1en2-proj8-p2", "🍰 Cakes are …", ["sweet food", "drinks"]),
]))


# ================================================================== unit 9
# ------------------------------------------------------------------ u9-01 Learning Club, road signs: «عالطريق للمدرسة»
# Dad walks the twins to school and they read the road signs: Stop! Look left and right. Wait for the green light.
# Green light: Walk! Cross here, at the zebra crossing. No people! No animals! Go or stop? Be safe!
F(T + "u9-01-signs.json", "عالطريق للمدرسة", [
    S("street", "dad", "يلّا عالمدرسة مشي! بس لازم نعرف إشارات الطريق.", p="dad:point", cam="wide", card=("🚸", "Road signs")),
    S("street", "dad", "أوّل إشي: Stop! Look left and right. وقّفوا واطّلعوا يمين وشمال.", p="dad:point", card=("🛑", "Stop! Look left and right."),
      stop=Q("🛑 means …", ["Stop!", "Walk!"], 0, id="g1en2-signs-f1")),
    S("street", "girl", "الإشارة حمرا! Wait for the green light.", p="girl:point", card=("🔴", "Wait!")),
    S("street", "boy", "صارت خضرا! Green light. Walk!", p="boy:cheer", card=("🟢", "Walk!"),
      stop=Q("🟢 The light is green. You …", ["walk", "stop"], 0, id="g1en2-signs-f2")),
    S("street", "dad", "ومنقطع من هون بس: Cross here, at the zebra crossing.", p="dad:point", card=("🦓", "Cross here!"),
      stop=Q("Where do you cross?", ["Cross here! 🦓", "Anywhere!"], 0, id="g1en2-signs-f3")),
    W("dad", "إشارات الطريق: Stop وقّف، Wait استنّى، Walk امشي، Cross here اقطع من هون، No people ممنوع الناس، و No animals ممنوع الحيوانات.",
      [("🛑", "Stop!", "قِفْ"), ("✋", "Wait!", "انتظرْ"), ("🚶", "Walk!", "امشِ"), ("🦓", "Cross here!", "اعبرْ من هنا"),
       ("🚷", "No people!", "ممنوعٌ مرورُ الناس"), ("🚫🐕", "No animals!", "ممنوعٌ دخولُ الحيوانات")], title="road signs", dur=22, set="street"),
    S("street", "girl", "بابا، شو هاي الإشارة؟ 🚷", p="girl:point", card=("🚷", "No people!")),
    S("street", "dad", "No people! يعني ما منمشي من هون.", p="dad:point",
      stop=Q("🚷 means …", ["No people!", "No animals!"], 0, id="g1en2-signs-f4")),
    SORT("dad", "يلّا نفرز: منمشي ولّا منوقّف؟",
         [("🟢", "Go!"), ("🔴", "Stop!")],
         [("🚶", "Walk!", 0), ("🛑", "Stop!", 1), ("🦓", "Cross here!", 0), ("✋", "Wait!", 1), ("🚷", "No people!", 1), ("🐕‍🦺", "No animals!", 1)], title="Go or stop?", dur=16, set="street"),
    S("street", "boy", "Red means stop، و green means walk!", p="boy:cheer", card=[("🔴", "stop"), ("🟢", "walk")]),
    S("street", "dad", "وصلنا بأمان! Be safe!", p="dad:cheer girl:cheer boy:cheer", cam="wide", card=("🏫", "Be safe!")),
], practice=epx(fix=[("أهلاً! Meg رايحة على المدرسة.", "أهلاً! ليان وسامي رايحين على المدرسة.")],
    add=[
    tf("g1en2-signs-p1", "🔴 The light is red. You stop.", True),
    choice("g1en2-signs-p2", "✋ means …", ["Wait!", "Walk!"]),
]))
