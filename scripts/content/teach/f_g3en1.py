"""Grade 3 English, term 1: lesson films. Each lesson has its own story with the twins' family; the explanation is
spoken in Arabic (Jordanian), and only the English being taught is said in English. Every point of the lesson is
shown on the English inserts (life/EnInsert.tsx: words, sentences, chats, comparing, word forms), the clock
(life/TimeInsert.tsx), the bar graph (life/Data3Insert.tsx) and the shared cards, sort, path and fork. The book's
chants, songs, readings, tongue twisters and values are said and shown in the film, because after the film come only
the labs, the book's exercises, the games and the quiz (no text pages). In the story lessons the book's own story is
told again as a story of the twins; its questions about the book's characters make way for ours."""
from lib import B, F, I, Q, S
from f_g4sc1 import bins, choice, fill, match, order, tf
from f_g4en1 import CARDS, CH, FORK, PATH, QT, QZ, SN, SORT, VF, W, ep, say_en
from f_g4is1 import night

T = "grade3-english-t1/"


def away(shot, who="girl"):
    """the shot without one of the family (Layan is missing in «وين ليان؟»)"""
    shot["cast"] = [c for c in shot["cast"] if c["who"] != who]
    return shot


def CLOCK(who, say, h, m, read, illa=False, stop=None, dur=None, set="class"):
    """the clock: the hour hand, the minute hand sweeping round, the digital time and the English reading"""
    return I(who, say, "tread", stop=stop, dur=dur, set=set, h=h, m=m, read=read, **({"illa": True} if illa else {}))


# ================================================================== unit 0
# ------------------------------------------------------------------ u0-01 back to school: «أوّلُ يومٍ ورفيقةٌ جديدة»
# The first day back: Sami's bag is full of new things. Near and far, one and many: this, these, that, those; the
# alphabet chant with the class; a new girl, Asma, and how to ask for and spell a name.
F(T + "u0-01-school.json", "أوّلُ يومٍ ورفيقةٌ جديدة", [
    S("class", "teacher", "Good morning, everyone! Welcome back! أهلاً فيكم بأوّل يوم بالمدرسة.", p="teacher:wave", cam="wide", card=("🏫", "Welcome back!")),
    S("class", "boy", "Good morning, teacher! مِس، شنطتي مليانة أغراض جديدة: أقلام، وألوان، وكتب!", p="boy:hold"),
    SN("teacher", "يلّا نحكي عنها بالإنجليزي. للشي القريب منّا منقول this: This is a pen. ولأكثر من واحد قريبين منقول these: These are pens.",
       [("This is a pen.", ["This"], "هذا قلم. (قريب، واحد)", "👇"), ("These are pens.", ["These"], "هذه أقلام. (قريبة، أكثرُ من واحد)", "👇👇"),
        ("These are my crayons.", ["These"], "هذه ألواني.", "🖍️")], title="near: this / these", dur=18,
       stop=Q("✏️✏️ (near) ___ are pencils.", ["These", "This"], 0, id="g3en1-sch-f1")),
    S("class", "girl", "وهداك الكتاب البعيد عالرفّ؟ وهديك الطابات بآخر الصف؟", p="girl:point"),
    SN("teacher", "للشي البعيد منقول that: That is a book. ولأكثر من واحد بعاد منقول those: Those are books.",
       [("That is a book.", ["That"], "ذلك كتاب. (بعيد، واحد)", "👉"), ("Those are books.", ["Those"], "تلك كتب. (بعيدة، أكثرُ من واحد)", "👉👉"),
        ("Those are balls.", ["Those"], "تلك كرات.", "⚽")], title="far: that / those", dur=17,
       stop=Q("📕 (far) ___ is a book.", ["That", "These"], 0, id="g3en1-sch-f2")),
    SORT("teacher", "يلّا نسأل حالنا سؤالين: قريب ولّا بعيد؟ واحد ولّا أكثر؟ وبعدين منختار الكلمة.",
         [("👇", "This is a …"), ("👇👇", "These are …"), ("👉", "That is a …"), ("👉👉", "Those are …")],
         [("🖊️", "pen (near)", 0), ("✏️✏️", "pencils (near)", 1), ("📕", "book (far)", 2), ("🖍️🖍️", "crayons (far)", 3), ("🎒", "bag (near)", 0), ("⚽⚽", "balls (far)", 3)],
         title="near or far? one or many?", dur=22,
         stop=Q("🖍️🖍️ (far) ___ are crayons.", ["Those", "That"], 0, id="g3en1-sch-f3")),
    S("class", "boy", "These are my pencils. Wow! Fourteen pencils! و Those pencils are cool!", p="boy:cheer", card=("✏️", "fourteen pencils")),
    SN("teacher", "وهلّق صفّقوا وغنّوا معي الحروف بالترتيب: Clap your hands and chant with me!",
       [("Clap your hands and chant with me.", ["Clap", "chant"], "صفّقْ وغنِّ معي.", "👏"), ("A B C D E F G", ["A", "B", "C"], ""),
        ("H I J K L M N O P", [], ""), ("Q R S T U V, W X Y Z!", ["Z!"], "")], title="♪ the alphabet chant", dur=22,
       stop=Q("What comes after G?", ["H", "F"], 0, id="g3en1-sch-f4")),
    S("class", "teacher", "عنّا طالبة جديدة بالصف! تعالي يا حبيبتي. This is our new friend.", p="teacher:point", cam="wide", card=("👧🏽", "a new friend")),
    CH("girl", "ليان سلّمت عليها وسألتها عن اسمها، وبعدين كيف بتتهجّاه حرف حرف.",
       [("👧", "Hello. What's your name?", True), ("👧🏽", "My name's Asma."), ("👧", "How do you spell Asma?", True), ("👧🏽", "A-s-m-a."),
        ("👧", "A-s-m-a? That's right.", True)], title="spelling names", dur=20,
       stop=Q("How do you spell Sami?", ["S-a-m-i", "S-m-a-i"], 0, id="g3en1-sch-f5")),
    S("class", "boy", "وأنا! My name's Sami. S-a-m-i!", p="boy:cheer", card=[("🏷️", "S-a-m-i"), ("🏷️", "L-a-y-a-n"), ("🏷️", "A-s-m-a")]),
    S("class", "girl", "Asma, this is my pen، وهاي هديّة إلك عشان أوّل يوم.", p="girl:hold", card=("🖊️", "This is a pen.")),
    S("class", "teacher", "برافو عليكم! سنة حلوة إلكم كلّكم.", p="teacher:cheer", cam="wide"),
], practice=ep(add=[
    fill("g3en1-sch-p1", "👉👉 ___ are books. (far)", ["Those", "These"], prompt="Choose the word."),
    order("g3en1-sch-p2", "Spell Layan.", ["L", "a", "y", "a", "n"]),
    tf("g3en1-sch-p3", "👇🖊️ This is a pen. (near)", True),
], drop=["g3en1-sch-name", "g3en1-sch-pencils", "g3en1-sch-bag"]))


# ------------------------------------------------------------------ u0-02 numbers 11–20: «طيّاراتٌ على الشجرة»
# A windy Friday in the park: the kites are stuck in the big tree. The twins count them from eleven to twenty with
# the kites chant; -teen against -ty; How many … can you see?; adding in words. At home Layan sings the song of the
# things on her desk; in class the teacher counts the desks.
F(T + "u0-02-numbers.json", "طيّاراتٌ على الشجرة", [
    S("park", "dad", "يا سلام على هالهوا! يوم مثالي للطيّارات الورق.", p="dad:point", cam="wide", card=("🪁", "a windy day")),
    S("park", "boy", "بابا شوف! الشجرة الكبيرة كلّها طيّارات عالقة! خلّينا نعدّهم بالإنجليزي.", p="boy:point"),
    W("dad", "منعدّ من أحدعش لعشرين: eleven, twelve, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen, twenty!",
      [("🪁", "eleven", "11"), ("🪁", "twelve", "12"), ("🪁", "thirteen", "13"), ("🪁", "fourteen", "14"), ("🪁", "fifteen", "15"),
       ("🪁", "sixteen", "16"), ("🪁", "seventeen", "17"), ("🪁", "eighteen", "18"), ("🪁", "nineteen", "19"), ("🪁", "twenty", "20")],
      title="numbers 11–20", dur=26, set="park",
      stop=Q("What comes after twelve?", ["thirteen", "eleven"], 0, id="g3en1-num-f1")),
    SN("teacher", "انتبهوا! thirteen يعني ثلطعش، و thirty يعني ثلاثين. و sixteen يعني ستطعش، و sixty يعني ستّين. اسمعوا آخر الكلمة: teen.",
       [("13 thirteen   30 thirty", ["thirteen"], "ثلاثةَ عشرَ / ثلاثون"), ("16 sixteen   60 sixty", ["sixteen"], "ستّةَ عشرَ / ستّون"),
        ("18 eighteen   80 eighty", ["eighteen"], "ثمانيةَ عشرَ / ثمانون")], title="-teen", dur=18,
       stop=Q("18 Say the number.", ["eighteen", "eighty"], 0, id="g3en1-num-f2")),
    SN("dad", "ويلّا نغنّي ونعدّ الطيّارات: Come on, everyone. Count with me!",
       [("11, 12, 13 kites in the tree.", ["kites"], "", "🪁"), ("Come on, everyone. Count with me.", ["Count"], "هيّا يا جميع، عُدّوا معي."),
        ("14, 15, 16 kites in the tree.", ["kites"], "", "🌳"), ("17, 18, 19, 20 in the tree!", ["20"], "", "🎉")], title="♪ count with me", dur=22, set="park"),
    S("park", "girl", "بابا، How many kites can you see?", p="girl:point"),
    CH("dad", "منسأل عن العدد بـ How many، ومنجاوب بـ I can see.",
       [("👧", "How many kites can you see?", True), ("👨", "I can see twenty kites!"), ("👦", "How many red kites can you see?", True), ("👨", "I can see eleven red kites.")],
       title="How many … can you see?", dur=16, set="park",
       stop=Q("🪁×20 How many kites can you see?", ["I can see twenty kites.", "I can see twelve kites."], 0, id="g3en1-num-f3")),
    S("park", "dad", "عشر طيّارات حمرا وتسعة زرق: ten plus nine؟", p="dad:point", card=("➕", "10 + 9 = ?"),
      stop=Q("10 + 9 = ?", ["nineteen", "ninety"], 0, id="g3en1-num-f4")),
    S("park", "boy", "Nineteen! وواحدة كمان صفراء: Twenty kites!", p="boy:cheer", card=("🪁", "twenty kites")),
    S("home", "girl", "بالليل رتّبت ليان أغراضها عالمكتب، وصارت تغنّي.", p="girl:hold", cam="wide"),
    SN("teacher", "أغنية الأغراض: this و these للقريب، و that و those للبعيد.",
       [("My things are on the desk. Let's have a look.", ["desk"], "أغراضي على المكتب. لنلقِ نظرة.", "🗂️"), ("These are crayons. This is a book.", ["These", "This"], "", "🖍️"),
        ("Those are pencils. That is a pen.", ["Those", "That"], "", "✏️"), ("Come on, everyone. Let's sing it again!", ["sing"], "هيّا يا جميع، لنغنِّها مرّةً أخرى!")],
       title="♪ my things", dur=20),
    S("class", "teacher", "وبالصف: How many desks can you see?", p="teacher:point", cam="wide"),
    S("class", "boy", "I can see fifteen desks! وخمسطعش كرسي كمان.", p="boy:cheer", card=("🪑", "fifteen desks"),
      stop=Q("🪑×14 How many desks can you see?", ["I can see fourteen desks.", "I can see forty desks."], 0, id="g3en1-num-f5")),
    S("class", "teacher", "شاطرين! صرتوا تعدّوا لعشرين بالإنجليزي.", p="teacher:cheer"),
], practice=ep(add=[
    order("g3en1-num-p1", "Count from eleven to fifteen.", ["eleven", "twelve", "thirteen", "fourteen", "fifteen"]),
    tf("g3en1-num-p2", "thirty = 13", False),
]))


# ================================================================== unit 1
# ------------------------------------------------------------------ u1-01 daily routines: «فيديو يومِ سامي»
# Sami films his school day for the class: the ten routines in order from get up to go to bed. Then Friday comes:
# the Friday chant, I / We don't …, and Mum's «did you know?» about dinner and supper.
F(T + "u1-01-routines.json", "فيديو يومِ سامي", [
    S("home", "mom", "سامي! الساعة سبعة، قوم! Good morning!", p="mom:point", cam="wide", card=("⏰", "Good morning!")),
    S("home", "boy", "صباح الخير ماما! المعلّمة طلبت نصوّر فيديو عن يومنا. بلّشت: I get up!", p="boy:hold", card=("📱", "my day")),
    W("teacher", "أعمال كل يوم: get up بصحى، have breakfast بفطر، go to school بروح عالمدرسة، have art lessons عندي حصّة فنّ، play with my friends بلعب مع أصحابي، go home بروّح، have lunch بتغدّى، do homework بحلّ الواجب، have dinner بتعشّى، go to bed بنام.",
      [("⏰", "get up", "أستيقظ"), ("🥣", "have breakfast", "أتناولُ الفطور"), ("🏫", "go to school", "أذهبُ إلى المدرسة"), ("🎨", "have art lessons", "لديَّ حصّةُ فنّ"),
       ("⚽", "play with my friends", "ألعبُ معَ أصدقائي"), ("🏠", "go home", "أعودُ إلى البيت"), ("🍛", "have lunch", "أتناولُ الغداء"), ("📚", "do homework", "أحلُّ الواجب"),
       ("🍽️", "have dinner", "أتناولُ العشاء"), ("🛏️", "go to bed", "أذهبُ إلى النوم")], title="my day", dur=32,
      stop=Q("🏠 What do you do?", ["go home", "go to bed"], 0, id="g3en1-rt1-f1")),
    S("class", "boy", "وهاي أنا بالمدرسة: We have art lessons! وبالفرصة I play with my friends.", p="boy:cheer", cam="wide", card=("🎨", "We have art lessons.")),
    PATH("teacher", "وهيك يوم سامي بالترتيب: get up، وبعدين have breakfast، و go to school، و go home، و do homework، وبالآخر go to bed.",
         [("⏰", "get up"), ("🥣", "have breakfast"), ("🏫", "go to school"), ("🏠", "go home"), ("📚", "do homework"), ("🛏️", "go to bed")], title="in order", dur=20,
         stop=Q("What do you do first?", ["get up", "have dinner"], 0, id="g3en1-rt1-f2")),
    S("home", "girl", "ووقت العشا صوّرني: I have dinner with my family. وبعدين I go to bed.", p="girl:hold"),
    S("home", "dad", "بكرا الجمعة، ما في مدرسة! شو رح تصوّر يا سامي؟", p="dad:point", card=("🗓️", "Friday")),
    SN("dad", "في أغنية عن الجمعة: It's Friday today. I don't go to school today.",
       [("It's Friday today. I don't go to school today.", ["don't"], "اليومُ الجمعة. لا أذهبُ إلى المدرسةِ اليوم.", "🗓️"),
        ("I have breakfast and I play. This is my day!", ["play."], "أتناولُ الفطورَ وألعب. هذا يومي!", "🥣"),
        ("We don't have art lessons today.", ["don't"], "ليس لدينا حصّةُ فنٍّ اليوم.", "🎨"), ("We have dinner and we play. This is my day!", ["have"], "نتناولُ العشاءَ ونلعب. هذا يومي!", "🍽️")],
       title="♪ It's Friday today", dur=22, set="home"),
    SN("teacher", "لمّا ما بنعمل الشي، منحطّ don't قبل الفعل: I play ألعب، I don't play ما بلعب. و We have lunch، We don't have lunch.",
       [("I play with my friends.", ["play"], "ألعبُ معَ أصدقائي.", "⚽"), ("I don't play with my friends.", ["don't"], "لا ألعبُ معَ أصدقائي.", "🚫"),
        ("We have lunch.", ["have"], "نتناولُ الغداء.", "🍛"), ("We don't have lunch.", ["don't"], "لا نتناولُ الغداء.", "🚫")], title="I / We don't …", dur=20,
       stop=Q("🗓️ It's Friday. We ___ go to school.", ["don't", "do"], 0, id="g3en1-rt1-f3")),
    S("home", "boy", "يوم الجمعة: I don't go to school. I play with my friends!", p="boy:cheer", cam="wide"),
    S("home", "mom", "وبتعرفوا؟ ببريطانيا في ناس بتسمّي العشا dinner، وناس بتسمّيه supper.", p="mom:point", card=("🍽️", "dinner = supper"),
      stop=Q("🍽️ In the UK, some people call dinner …", ["supper", "breakfast"], 0, id="g3en1-rt1-f4")),
    S("home", "girl", "خلص الفيديو! It's a happy day! This is my day!", p="girl:cheer", cam="wide"),
], practice=ep(add=[
    fill("g3en1-rt1-p1", "We ___ have art lessons on Friday.", ["don't", "do"], prompt="Choose the word."),
    tf("g3en1-rt1-p2", "🍽️ In the UK, some people say supper for dinner.", True),
]))


# ------------------------------------------------------------------ u1-02 story «Bo is colourful!»: «مشمش الملوّنة»
# A Saturday with no school: tennis first, then lunch in the park, after that the art club. The neighbours' cat
# Mishmish jumps on the paint table: what a mess! Everyone tidies up together, blue and yellow make green, and the
# cat is colourful. Sami paints a picture of her.
F(T + "u1-02-story.json", "مشمش الملوّنة", [
    S("park", "dad", "اليوم سبت، يعني It's Saturday! You don't go to school today.", p="dad:point", cam="wide", card=("🗓️", "It's Saturday!")),
    SN("dad", "برنامج اليوم: First, you play tennis. Then, we have lunch in the park. After that, you have an art lesson!",
       [("First, you play tennis.", ["First"], "أوّلاً، تلعبون التنس.", "🎾"), ("Then, we have lunch in the park.", ["Then"], "ثمّ نتغدّى في الحديقة.", "🧺"),
        ("After that, you have an art lesson!", ["After", "that"], "بعدَ ذلك، لديكم حصّةُ فنّ!", "🎨")], title="Saturday", dur=18, set="park"),
    CH("girl", "ليان سألت بابا عن التنس.",
       [("👧", "When do we have tennis lessons?", True), ("👨", "We have tennis lessons in the morning."), ("👦", "And when do we have the art lesson?", True), ("👨", "In the afternoon!")],
       dur=14, set="park",
       stop=Q("When do they have tennis lessons?", ["in the morning", "at night"], 0, id="g3en1-st1-f1")),
    S("class", "teacher", "أهلاً بنادي الفنّ! Look! These are paintbrushes. واليوم: Let's paint flowers today!", p="teacher:hold", cam="wide", card=("🖌️", "These are paintbrushes.")),
    W("teacher", "أغراض الرسم: paintbrushes فراشي، paints ألوان، flowers ورد، table طاولة.",
      [("🖌️", "paintbrushes", "فراشي الرسم"), ("🎨", "paints", "ألوانُ الرسم"), ("🌸", "flowers", "ورود"), ("🪑", "table", "طاولة")], title="the art lesson", dur=14,
      stop=Q("🎨 The paints are on the …", ["table", "floor"], 0, id="g3en1-st1-f2")),
    S("class", "girl", "Yay! The paints are on the table. بدّي أرسم وردة صفرا.", p="girl:cheer"),
    S("class", "boy", "يا ساتر! قطّة الجيران مشمش فاتت من الشبّاك! Mishmish is on the table, too! Look out!", p="boy:point", card=("🐱", "Look out!")),
    S("class", "teacher", "Mishmish, no! ووقعت الألوان والورد عالأرض!", p="teacher:think", cam="wide",
      stop=Q("🐱 The cat is on the table! You say:", ["Look out!", "Good night!"], 0, id="g3en1-st1-f3")),
    SN("teacher", "لمّا يصير هيك منقول: Oh, no! What a mess! يعني يا لها من فوضى. وبعدين: Let's tidy up! خلّينا نرتّب.",
       [("Oh, no! The flowers! What a mess!", ["mess!"], "يا إلهي! الورود! يا لها من فوضى!", "😱"), ("Let's tidy up!", ["tidy", "up!"], "هيّا نرتّب!", "🧹"),
        ("Yes, let's clean the floor.", ["clean"], "نعم، لننظّفِ الأرض.", "🧽")], title="What a mess!", dur=18),
    S("class", "girl", "كلّنا مع بعض! أنا بلمّ الفراشي، وسامي بمسح الأرض. We tidy up together!", p="girl:hold"),
    S("class", "boy", "Look! مشمش مشيت عالأزرق والأصفر، وصارت إجريها خضرا!", p="boy:point", card=[("🔵", "blue"), ("🟡", "yellow"), ("🟢", "green")]),
    SN("teacher", "صح! الأزرق والأصفر بيعملوا أخضر: Blue and yellow make green. ومشمش صارت ملوّنة: Mishmish is colourful!",
       [("Blue and yellow make green!", ["make", "green!"], "الأزرقُ والأصفرُ يصنعانِ الأخضر!", "🟢"), ("Mishmish is colourful!", ["colourful!"], "مشمش ملوّنة!", "🌈"),
        ("Let's paint Mishmish. Good idea!", ["paint"], "لنرسمْ مشمش. فكرةٌ جيّدة!", "🖼️")], dur=18,
       stop=Q("Blue and ___ make green.", ["yellow", "red"], 0, id="g3en1-st1-f4")),
    S("class", "teacher", "Oh, dear! شوفوا رسمة سامي لمشمش الملوّنة! Great picture, Sami!", p="teacher:cheer", card=("🖼️", "Great picture!")),
    S("class", "teacher", "والعبرة: لمّا تصير فوضى، ما منقول مش ذنبي. كلّنا منشتغل مع بعض ومنرتّب: We tidy up together!", p="teacher:point", card=("🤝", "We tidy up together!"),
      stop=Q("🧹 What a mess! What do you say?", ["Let's tidy up together!", "It's not my mess."], 0, id="g3en1-st1-value")),
    S("class", "boy", "What a cool art lesson! وباي يا مشمش!", p="boy:cheer", cam="wide"),
], practice=ep(fix=[("وقت القصّة! Bo و Atomic رايحين على حصّة الفنّ. شو رح يصير؟", "وقت القصّة! ليان وسامي رايحين على نادي الفنّ يوم السبت. شو رح يصير؟"),
                     ('"title": "Bo is colourful!"', '"title": "Mishmish is colourful!"')],
    add=[
    order("g3en1-st1-p1", "Put our story in order.", ["🎾 They play tennis.", "🎨 They go to the art lesson.", "🐱 Mishmish is on the table.", "🧹 They tidy up together.", "🖼️ Sami paints Mishmish."]),
    choice("g3en1-st1-p2", "🐱 Who is colourful at the end?", ["Mishmish", "the teacher"]),
], drop=["g3en1-st1-story"],
   qdrop=["g3en1-st1-quiz-2"],
   qadd=[QZ("g3en1-st1-qz6", "Mishmish is on the …", ["table", "bus"]), QT("g3en1-st1-qz7", "They don't go to school on Saturday.", True)]))


# ------------------------------------------------------------------ u1-03 times of the day: «مقابلةُ ليان»
# Layan's homework: interview the family with «When do you …?». Morning, afternoon, evening and night; the song;
# in the morning but at night; the routines sorted into the times of the day; Dad's clock at seven and half past.
F(T + "u1-03-times.json", "مقابلةُ ليان", [
    S("home", "girl", "بابا، عندي واجب: لازم أعمل مقابلة مع العيلة وأسألكم: When do you …? يعني إمتى بتعملوا الأشياء.", p="girl:hold", cam="wide", card=("🎤", "When do you …?")),
    S("home", "dad", "تفضّلي يا صحفيّة! بس أوّل شي لازم تعرفي أوقات اليوم بالإنجليزي.", p="dad:cheer"),
    CARDS("dad", "اليوم إله أربع أوقات: morning الصبح، afternoon بعد الظهر، evening المسا، و night الليل.",
          [("🌅", "morning", "الصباح"), ("☀️", "afternoon", "بعدَ الظهر"), ("🌇", "evening", "المساء"), ("🌙", "night", "الليل")], cols=4, title="times of the day", dur=16, set="home",
          stop=Q("☀️ What time of the day?", ["afternoon", "night"], 0, id="g3en1-tm1-f1")),
    CH("girl", "ليان بلّشت المقابلة.",
       [("👧", "When do you have breakfast?", True), ("👨", "We have breakfast in the morning."), ("👧", "When do you have lunch?", True), ("👩", "We have lunch in the afternoon.")],
       title="the interview", dur=16, set="home",
       stop=Q("When do you have breakfast?", ["in the morning", "at night"], 0, id="g3en1-tm1-f2")),
    S("home", "boy", "وأنا كمان بدّي أجاوب! بس بالغنّية.", p="boy:cheer"),
    SN("teacher", "هاي أغنية When، يعني إمتى. اسمعوا السؤال والجواب.",
       [("When do you have breakfast? We have breakfast in the morning.", ["When", "morning."], "", "🌅"), ("When do you have lunch? We have lunch in the afternoon.", ["When", "afternoon."], "", "☀️"),
        ("When do you have dinner? We have dinner in the evening.", ["When", "evening."], "", "🌇"), ("When do you go to bed? We go to bed at night.", ["When", "night."], "", "🌙")],
       title="♪ When do you …?", dur=24,
       stop=Q("When do you have dinner?", ["in the evening", "in the morning"], 0, id="g3en1-tm1-f3")),
    SN("teacher", "انتبهوا: منقول in the morning، in the afternoon، in the evening، بس at night. ومع we الفعل بيضلّ متل ما هو: We go home.",
       [("When do you go home?", ["When"], "متى تعودون إلى البيت؟", "❓"), ("We go home in the afternoon.", ["in", "the", "afternoon."], "نعودُ إلى البيتِ بعدَ الظهر.", "🏠"),
        ("We go to bed at night.", ["at", "night."], "نذهبُ إلى النومِ في الليل.", "🛏️")], title="in the … / at night", dur=18,
       stop=Q("We go to bed ___ night.", ["at", "in"], 0, id="g3en1-tm1-f4")),
    SORT("girl", "ليان رتّبت أجوبة العيلة على دفترها: كل شغلة بوقتها.",
         [("🌅", "in the morning"), ("☀️", "in the afternoon"), ("🌇", "in the evening"), ("🌙", "at night")],
         [("🥣", "have breakfast", 0), ("🏫", "go to school", 0), ("🍛", "have lunch", 1), ("🏠", "go home", 1), ("🍽️", "have dinner", 2), ("🛏️", "go to bed", 3)],
         title="When do you …?", dur=20, set="home"),
    S("home", "dad", "وسؤال كمان: When do you get up? I get up in the morning، عالساعة سبعة بالزبط.", p="dad:point"),
    CLOCK("dad", "شوفوا الساعة: العقرب القصير على سبعة، والطويل على اثنعش: seven o'clock. وبعد نصّ ساعة: half past seven، وقت الفطور.", 7, 30, "half past seven", dur=16, set="home"),
    night(S("home", "mom", "خلصت المقابلة؟ صار الليل! When do you go to bed?", p="mom:point", cam="wide"), "dark"),
    night(S("home", "girl", "We go to bed at night! Good night!", p="girl:cheer", card=("🌙", "Good night!")), "dark"),
], practice=ep(add=[
    choice("g3en1-tm1-p1", "When do you go home?", ["We go home in the afternoon.", "We go home at night."]),
    tf("g3en1-tm1-p2", "🌅 We have breakfast in the evening.", False),
]))


# ------------------------------------------------------------------ u1-04 breakfasts around the world: «فطورٌ حول العالم»
# Friday breakfast: Mum's mfarrakeh, and Dad's laptop shows breakfasts in the UK, South Africa and Japan; the popular
# Jordanian breakfast. On Sunday the twins oversleep: What time is it? We're late! In class: pl and bl, the tongue
# twister, and a breakfast café menu.
F(T + "u1-04-culture.json", "فطورٌ حول العالم", [
    S("home", "mom", "فطور الجمعة جاهز! عملتلكم مفرّكة.", p="mom:hold", cam="wide", card=("🥔", "mfarrakeh")),
    S("home", "boy", "يمّ! بابا، شو بيفطروا الولاد ببلاد ثانية؟", p="boy:think"),
    SN("mom", "المفرّكة أكلة أردنيّة: بطاطا وبيض. Some families in Jordan have mfarrakeh for breakfast. This is a dish of potatoes and eggs.",
       [("Some families in Jordan have mfarrakeh for breakfast.", ["mfarrakeh"], "بعضُ العائلاتِ في الأردنّ تفطرُ المفرّكة.", "🇯🇴"),
        ("This is a dish of potatoes and eggs.", ["potatoes", "eggs."], "هذا طبقٌ من البطاطا والبيض.", "🥔")], dur=16, set="home",
       stop=Q("🥔 Mfarrakeh is a dish of potatoes and …", ["eggs", "fish"], 0, id="g3en1-cu1-f1")),
    CARDS("dad", "Breakfasts are different around the world: ببريطانيا بعض الناس بيفطروا توست وحبوب وشاي. بجنوب أفريقيا عصيدة ذرة مع سكّر وحليب. وباليابان فطور كبير: سمك ومخلّلات وخضار، ورز وشوربة.",
          [("🇬🇧", "the UK", "toast, cereal and tea"), ("🇯🇴", "Jordan", "mfarrakeh"), ("🇿🇦", "South Africa", "corn porridge with sugar and milk"),
           ("🇯🇵", "Japan", "fish, pickles, vegetables, rice and soup")], cols=4, title="breakfasts around the world", dur=24, set="home",
          stop=Q("What do some people in the UK have?", ["toast, cereal and tea", "fish and rice"], 0, id="g3en1-cu1-f2")),
    S("home", "girl", "وفي فطور أردني مشهور كثير، فطور الجمعة عند ستّي!", p="girl:cheer"),
    W("dad", "This is a popular breakfast in Jordan. We have foul فول، falafel فلافل، hummus حمّص، tea شاي، و flatbread خبز.",
      [("🫘", "foul", "فول"), ("🧆", "falafel", "فلافل"), ("🥣", "hummus", "حمّص"), ("🍵", "tea", "شاي"), ("🫓", "flatbread", "خبزٌ عربيّ")], title="a popular breakfast in Jordan", dur=18, set="home",
      stop=Q("What do we have in Jordan?", ["foul, falafel and hummus", "fish and soup"], 0, id="g3en1-cu1-jordan")),
    S("home", "boy", "يوم الأحد الصبح… سامي ولسّا نايم!", p="boy:think", cam="wide"),
    CH("girl", "ليان صحيت وشافت الساعة.",
       [("👦", "What time is it?", True), ("👧", "It's eight o'clock."), ("👦", "Oh, no!", True), ("👧", "What's wrong?"), ("👦", "We're late for school. Let's hurry!", True)],
       title="What time is it?", dur=16, set="home",
       stop=Q("It's eight o'clock. What's wrong?", ["We're late for school.", "It's a party."], 0, id="g3en1-cu1-late")),
    CLOCK("mom", "العقرب الطويل على اثنعش، والقصير على ثمانية: It's eight o'clock. يلّا بسرعة!", 8, 0, "It's eight o'clock.", dur=13, set="home",
          stop=Q("🕗 What time is it?", ["It's eight o'clock.", "It's two o'clock."], 0, id="g3en1-cu1-f3")),
    S("street", "boy", "Let's hurry! ركضنا ووصلنا قبل الجرس بثانية!", p="boy:cheer", cam="wide"),
    SORT("teacher", "اليوم منسمع صوتين: pl متل play و plane و plum و plug، و bl متل blue و black و block و blond.",
         [("🔉", "pl"), ("🔊", "bl")],
         [("⚽", "play", 0), ("✈️", "plane", 0), ("🟣", "plum", 0), ("🔌", "plug", 0), ("🔵", "blue", 1), ("⚫", "black", 1), ("🧱", "block", 1), ("👱", "blond", 1)],
         title="pl or bl?", dur=22,
         stop=Q("___ane ✈️", ["pl", "bl"], 0, id="g3en1-cu1-ph")),
    SN("teacher", "وجملة سريعة فيها الصوتين، جرّبوا تقولوها: The blond boy plays with a black and blue plane.",
       [("The blond boy plays", ["blond", "plays"], "", "👱"), ("with a black and blue plane.", ["black", "blue", "plane."], "", "✈️")], title="tongue twister", dur=14),
    S("class", "girl", "مِس، خلّينا نعمل مقهى فطور بالصف! كل مجموعة بتكتب قائمة: toast, foul, falafel and tea!", p="girl:cheer", card=("☕", "Breakfast Café")),
], practice=ep(add=[
    match("g3en1-cu1-p1", "Match the word and the sound.", [("plum", "pl"), ("block", "bl"), ("plug", "pl"), ("black", "bl")]),
    tf("g3en1-cu1-p2", "In South Africa, some people have corn porridge for breakfast.", True),
]))


# ================================================================== unit 2
# ------------------------------------------------------------------ u2-01 clothes: «جواربُ سامي»
# Sami is late and puts his trainers on before his socks. The ten clothes, one scarf and two scarves; the family
# album and the chant: we're / you're / they're wearing; and Mum's order for dressing: socks first, then trainers.
F(T + "u2-01-clothes.json", "جواربُ سامي", [
    S("home", "boy", "يلّا بسرعة! لبست البوط… بس وين الكلسات؟", p="boy:think", cam="wide", card=("👟", "")),
    S("home", "mom", "يا سامي! أوّل شي الكلسات، وبعدين البوط: socks first, then trainers!", p="mom:point", card=[("🧦", "socks first"), ("👟", "then trainers")]),
    W("mom", "أسماء الملابس: dress فستان، sandals صندل، socks كلسات، hat برنيطة، scarf شال، jeans جينز، pyjamas بيجاما، trainers بوط رياضة، baseball cap كاب، و shirt قميص.",
      [("👗", "dress", "فستان"), ("🩴", "sandals", "صندل"), ("🧦", "socks", "جوارب"), ("👒", "hat", "قبّعة"), ("🧣", "scarf", "وشاح"),
       ("👖", "jeans", "بنطالُ جينز"), ("🛌", "pyjamas", "ملابسُ نوم"), ("👟", "trainers", "حذاءٌ رياضيّ"), ("🧢", "baseball cap", "قبّعةٌ رياضيّة"), ("👔", "shirt", "قميص")],
      title="clothes", dur=30, set="home",
      stop=Q("🧦 What are these?", ["socks", "sandals"], 0, id="g3en1-cl2-f1")),
    VF("mom", "وانتبهوا: شال واحد scarf، بس شالين scarves.", [("one scarf", "two scarves", "🧣")], title="one and two", dur=10, set="home",
       stop=Q("🧣🧣🧣 three …", ["scarves", "scarfs"], 0, id="g3en1-cl2-f2")),
    S("home", "girl", "ماما، تعالي نتفرّج عألبوم الصور! كل صورة فيها لبس مختلف.", p="girl:hold", card=("📷", "the family album")),
    SN("mom", "في أغنية عن اللبس: مع we و you و they منقول are wearing.",
       [("We're wearing jeans, shirts and trainers. We look cool.", ["We're", "wearing"], "", "👖"), ("You're wearing a dress, a hat and sandals. You look cool.", ["You're", "wearing"], "", "👗"),
        ("They're wearing pyjamas, socks and scarves.", ["They're", "wearing"], "", "🛌"), ("Red baseball caps, too. That's not cool!", ["caps,"], "", "🧢")],
       title="♪ we're ready to play", dur=24, set="home"),
    SN("teacher", "We're يعني إحنا، You're يعني إنت أو إنتو، و They're يعني هم. وبعدها wearing يعني لابسين.",
       [("We're wearing jeans and trainers.", ["We're", "wearing"], "نحن نرتدي الجينزَ والأحذيةَ الرياضيّة.", "👫"),
        ("You're wearing a dress.", ["You're", "wearing"], "أنتِ ترتدين فستاناً.", "👗"), ("They're wearing baseball caps and shirts.", ["They're", "wearing"], "هم يرتدون قبّعاتٍ وقمصاناً.", "🧢")],
       title="We're / You're / They're wearing …", dur=20,
       stop=Q("👨‍👩 (Mum and Dad) ___ wearing hats.", ["They're", "He's"], 0, id="g3en1-cl2-f3")),
    CH("boy", "سامي وليان صاروا يوصفوا الصور.",
       [("👦", "Look, Layan! You're wearing a dress, a hat and sandals.", True), ("👧", "And you're wearing jeans and a shirt. You look cool!"),
        ("👦", "Look at our cousins. They're wearing pyjamas and scarves!", True), ("👧", "That's not cool!")], dur=18, set="home"),
    S("home", "girl", "وهاي صورة بابا وماما بالعرس: They're wearing hats!", p="girl:point", card=("👒", "They're wearing hats.")),
    S("home", "mom", "ويلّا يا سامي، البس من جديد بالترتيب.", p="mom:point"),
    PATH("boy", "Shirt، jeans، وبعدين socks، وبعدين trainers، وآخر شي scarf و baseball cap.",
         [("👕", "shirt"), ("👖", "jeans"), ("🧦", "socks"), ("👟", "trainers"), ("🧣", "scarf"), ("🧢", "baseball cap")], title="I'm ready!", dur=16, set="home",
         stop=Q("What do you put on first?", ["socks", "trainers"], 0, id="g3en1-cl2-f4")),
    S("home", "boy", "We're ready to play! يلّا ليان!", p="boy:cheer", cam="wide", card=("😎", "We look cool!")),
], practice=ep(add=[
    fill("g3en1-cl2-p1", "👗 You ___ wearing a dress.", ["are", "is"], prompt="Choose the word."),
    tf("g3en1-cl2-p2", "We put on trainers first, then socks.", False),
]))


# ------------------------------------------------------------------ u2-02 story «Dress-up Day»: «يومُ التنكّر»
# Dress-up day at school: Layan and Asma in dresses and sandals, Omar and Zaid in blue scarves and red hats. Sami's
# jeans and shirt are too small! His idea: pyjamas and a hat. At the end the class collects old clothes to recycle
# and reuse.
F(T + "u2-02-story.json", "يومُ التنكّر", [
    S("class", "teacher", "Are you ready for dress-up day?", p="teacher:wave", cam="wide", card=("🎭", "dress-up day")),
    S("class", "girl", "Yes, Miss! Look! We've got our clothes. I like dress-up days!", p="girl:cheer"),
    SN("girl", "أنا وأسماء لابسين فساتين وصنادل.",
       [("We're wearing dresses. This is fun.", ["dresses."], "نرتدي فساتين. هذا ممتع.", "👗"), ("We're wearing sandals, too.", ["sandals,", "too."], "ونرتدي صنادلَ أيضاً.", "🩴")], dur=12,
       stop=Q("They're wearing dresses and …", ["sandals", "trainers"], 0, id="g3en1-st2-f1")),
    S("class", "teacher", "وعمر وزيد شو لابسين؟ They're wearing a blue scarf and red hats. Their socks are red, too. They look cool!", p="teacher:point",
      card=[("🧣", "a blue scarf"), ("👒", "red hats"), ("🧦", "red socks")]),
    S("class", "teacher", "Hurry, Sami! You're first!", p="teacher:point"),
    S("class", "boy", "Oh, no! Those jeans are too small! And these shirts, too!", p="boy:think", cam="wide", card=("👖", "too small!")),
    SN("teacher", "too small يعني صغير كثير. ولمّا نعلق بمشكلة منسأل: What can we do? والحلّ: I've got an idea!",
       [("Those jeans are too small!", ["too", "small!"], "ذلك الجينزُ صغيرٌ جدّاً!", "👖"), ("What can we do?", ["What", "do?"], "ماذا نستطيعُ أن نفعل؟", "🤔"),
        ("I've got an idea!", ["idea!"], "لديّ فكرة!", "💡")], dur=16,
       stop=Q("👕 These shirts are too …", ["small", "red"], 0, id="g3en1-st2-small")),
    S("class", "boy", "I've got an idea! بلبس بيجامتي وبرنيطة!", p="boy:cheer"),
    CH("teacher", "سامي وزيد رجعوا بلبس جديد.",
       [("👩‍🏫", "Here are Sami and Zaid. They're wearing…"), ("👧", "Oh! You're wearing pyjamas… and hats!", True), ("👩‍🏫", "You look amazing!"),
        ("👩‍🏫", "Wow! Look at all these clothes! What a cool dress-up day! Well done, everyone!")], dur=18,
       stop=Q("What are Sami and Zaid wearing?", ["pyjamas and hats", "dresses"], 0, id="g3en1-st2-f2")),
    S("class", "girl", "مِس، والجينز الصغير؟ شو نعمل فيه؟", p="girl:think"),
    SN("teacher", "الملابس القديمة مش زبالة! منعيد استعمالها أو منعطيها لغيرنا: recycle and reuse.",
       [("Let's recycle those trainers.", ["recycle"], "لنُعِدْ تدويرَ ذلك الحذاء.", "♻️"), ("Thanks for the clothes.", ["Thanks"], "شكراً على الملابس.", "🙏"),
        ("Can we recycle these pyjamas, too?", ["recycle"], "هل نستطيعُ إعادةَ تدويرِ هذه البيجامات أيضاً؟", "🛌")], dur=16),
    FORK("teacher", "قميص صار صغير عليك؟ شو بنعمل فيه؟", "Recycle and reuse ✅", "Throw it away ❌",
         [("🎁", "Give it to someone."), ("♻️", "Recycle it."), ("✂️", "Reuse it.")], [("🗑️", "Throw it in the bin.")], title="old clothes", dur=16,
         stop=Q("👕 This shirt is too small. What can you do?", ["Give it to someone. Recycle and reuse!", "Throw it in the bin."], 0, id="g3en1-st2-value")),
    S("class", "boy", "أنا رح أجيب كل الملابس الصغيرة عندي لصندوق التدوير! Recycle and reuse!", p="boy:cheer", cam="wide", card=("♻️", "Recycle and reuse!")),
], practice=ep(fix=[("اليوم يوم التنكّر بالمدرسة! بس في مشكلة. يلّا نقرأ.", "اليوم يوم التنكّر بمدرسة ليان وسامي! بس في مشكلة. يلّا نشوف القصّة.")],
    add=[
    order("g3en1-st2-p1", "Put our story in order.", ["🎭 It's dress-up day.", "👖 Sami's jeans are too small!", "🛌 Sami and Zaid wear pyjamas and hats.", "♻️ The class recycles the clothes."]),
    tf("g3en1-st2-p2", "Layan and Asma are wearing dresses.", True),
    choice("g3en1-st2-p3", "👖 Sami's jeans are too small. What does he wear?", ["pyjamas and a hat", "a dress and sandals"]),
], drop=["g3en1-st2-atomic", "g3en1-st2-boys", "g3en1-st2-girls", "g3en1-st2-story"],
   qdrop=["g3en1-st2-quiz-1", "g3en1-st2-quiz-5"],
   qadd=[QZ("g3en1-st2-qz6", "Omar and Zaid are wearing red …", ["hats", "dresses"]), QT("g3en1-st2-qz7", "Sami is wearing pyjamas and a hat.", True)]))


# ------------------------------------------------------------------ u2-03 our, your, their: «صندوقُ الأغراضِ الضائعة»
# The school's lost-and-found box is full. The six things; our, your and their; the song «What colour are their
# glasses?»; the colours sorted; the twins describe the children of class 3B, and every thing goes back to its owner.
F(T + "u2-03-things.json", "صندوقُ الأغراضِ الضائعة", [
    S("class", "teacher", "شوفوا صندوق الأغراض الضائعة! مليان، ولازم نرجّع كل شي لصاحبه.", p="teacher:hold", cam="wide", card=("📦", "lost and found")),
    W("teacher", "شو في بالصندوق؟ glasses نظّارات، keys مفاتيح، handbag شنطة إيد، backpack شنطة ظهر، phone تلفون، و computer كمبيوتر.",
      [("👓", "glasses", "نظّارة"), ("🔑", "keys", "مفاتيح"), ("👜", "handbag", "حقيبةُ يد"), ("🎒", "backpack", "حقيبةُ ظهر"), ("📱", "phone", "هاتف"), ("💻", "computer", "حاسوب")],
      title="our things", dur=20,
      stop=Q("🔑 What are these?", ["keys", "glasses"], 0, id="g3en1-th2-f1")),
    SN("teacher", "ولمّا نحكي لمين الشي: our يعني تبعنا، your يعني تبعك أو تبعكم، و their يعني تبعهم.",
       [("Our pens are blue and red.", ["Our"], "أقلامُنا زرقاءُ وحمراء. (we)", "🖊️"), ("Your keys are grey.", ["Your"], "مفاتيحُكم رماديّة. (you)", "🔑"),
        ("Their phones are green.", ["Their"], "هواتفُهم خضراء. (they)", "📱")], title="our / your / their", dur=18,
       stop=Q("(we) ___ glasses are blue.", ["Our", "Their"], 0, id="g3en1-th2-our")),
    CH("teacher", "المعلّمة سألت التوأم عن شنطهم.",
       [("👩‍🏫", "What colour are your backpacks?"), ("👧", "Our backpacks are green!", True), ("👩‍🏫", "And what colour are your phones?"), ("👦", "Our phones are green, too!", True)], dur=14,
       stop=Q("(you) ___ backpacks are green.", ["Your", "Our"], 0, id="g3en1-th2-f2")),
    SN("teacher", "ويلّا نغنّي أغنية الألوان مع their و our و your.",
       [("What colour are their glasses? Their glasses are blue.", ["their", "Their"], "", "👓"), ("And their handbags are, too.", ["their"], "", "👜"),
        ("What colour are our keys? Our keys are grey. And our computer is, too.", ["our", "Our"], "", "🔑"),
        ("What colour are your backpacks? Your backpacks are green.", ["your", "Your"], "", "🎒")], title="♪ What colour are their glasses?", dur=24),
    SORT("girl", "ليان صنّفت الأغراض حسب لونها.",
         [("🔵", "blue"), ("⚪", "grey"), ("🟢", "green")],
         [("👓", "Their glasses are blue.", 0), ("👜", "Their handbags are blue, too.", 0), ("🔑", "Our keys are grey.", 1), ("💻", "Our computer is grey, too.", 1),
          ("🎒", "Your backpacks are green.", 2), ("📱", "Your phones are green, too.", 2)], title="what colour?", dur=20,
         stop=Q("(they) ___ keys are grey.", ["Their", "Our"], 0, id="g3en1-th2-f3")),
    S("class", "boy", "ولاد صفّ ثالث ب لابسين قمصان برتقالي: They're wearing shirts. Their shirts are orange.", p="boy:point", card=("👕", "Their shirts are orange.")),
    S("class", "girl", "وإنتو لابسين صنادل بنّي: You're wearing sandals. Your sandals are brown.", p="girl:point", card=("🩴", "Your sandals are brown."),
      stop=Q("(you) ___ sandals are brown.", ["Your", "Their"], 0, id="g3en1-th2-f4")),
    S("class", "teacher", "Their glasses are blue؟ هاي نظّارات صفّ ثالث ب! خذوها.", p="teacher:hold", card=("👓", "Their glasses are blue.")),
    S("class", "boy", "والمفاتيح الرمادي؟ Our keys are grey! هاي مفاتيح صفّنا!", p="boy:cheer"),
    S("class", "girl", "وهاد الكمبيوتر الرمادي كمان إلنا: Our computer is grey, too!", p="girl:hold", card=("💻", "Our computer is grey, too.")),
    S("class", "teacher", "رجع كل شي لصاحبه. شكراً يا شطّار!", p="teacher:cheer", cam="wide", card=("📦", "")),
], practice=ep(add=[
    match("g3en1-th2-p1", "Match.", [("we", "our"), ("you", "your"), ("they", "their")]),
    fill("g3en1-th2-p2", "(they) ___ handbags are blue.", ["Their", "Our"], prompt="Choose the word."),
]))


# ------------------------------------------------------------------ u2-04 big parades, prices: «قبلَ العيد»
# The week before Eid al-Fitr: on TV, parades in Switzerland, Japan and Scotland. In the clothes shop the twins ask the
# price in JD; Dad tries on a thobe, a kuffiyah and an ogal and Layan takes the Eid photo. In class: dr, tr and br,
# the tongue twister, and a poster about a special day.
F(T + "u2-04-culture.json", "قبلَ العيد", [
    S("home", "dad", "تعالوا شوفوا عالتلفزيون: استعراضات كبيرة بالعالم! Parades are popular around the world.", p="dad:point", cam="wide", card=("📺", "big parades")),
    CARDS("dad", "People wear colourful clothes: بسويسرا الناس راكبين على عربة مزيّنة، لابسين قمصان فخمة وأقنعة. باليابان لابسين كيمونو. وباسكتلندا الرجال لابسين kilts.",
          [("🎭", "Switzerland", "a float, fancy shirts, masks"), ("👘", "Japan", "kimonos"), ("🏴", "Scotland", "kilts")], cols=3, title="parades", dur=20, set="home",
          stop=Q("👘 People wear kimonos in …", ["Japan", "Scotland"], 0, id="g3en1-cu2-f1")),
    SN("dad", "شوفوا هالرجال: Are they wearing skirts? لا! No, they're wearing kilts. هاي لبسة اسكتلندا التقليديّة.",
       [("These people are riding on a float.", ["float."], "هؤلاءِ الناسُ يركبون عربةً مزيّنة.", "🎭"), ("They're wearing fancy shirts and masks.", ["masks."], "يرتدون قمصاناً فاخرةً وأقنعة.", "🎭"),
        ("Are they wearing skirts? No, they're wearing kilts.", ["kilts."], "هل يرتدون تنانير؟ لا، يرتدون الكِلت.", "🏴")], dur=18, set="home",
       stop=Q("What are the men in Scotland wearing?", ["kilts", "kimonos"], 0, id="g3en1-cu2-f2")),
    S("shop", "seller", "أهلاً وسهلاً! ملابس العيد وصلت.", p="seller:wave", cam="wide", card=("🛍️", "Eid clothes")),
    CH("girl", "ليان بدها تعرف سعر الكاب لسامي. منسأل عن السعر بـ How much.",
       [("👧", "Excuse me.", True), ("🧔", "Yes, can I help you?"), ("👧", "How much is this baseball cap?", True), ("🧔", "It's 10 JD."), ("👧", "Here you are.", True), ("🧔", "Thank you.")],
       title="How much is this?", dur=18, set="shop",
       stop=Q("🧢 How much is this baseball cap?", ["It's 10 JD.", "It's blue."], 0, id="g3en1-cu2-price")),
    S("shop", "boy", "وأنا بدّي شال: How much is this scarf?", p="boy:point"),
    S("shop", "seller", "It's 8 JD. ولونه حلو عليك!", p="seller:hold", card=("🧣", "8 JD"),
      stop=Q("You want a scarf. What do you say?", ["How much is this scarf?", "What colour is this scarf?"], 0, id="g3en1-cu2-ask")),
    W("seller", "وهاد لبس العيد للرجال، وبابا جرّبه: thobe ثوب، kuffiyah كوفيّة، و ogal عقال.",
      [("🥻", "thobe", "ثوب"), ("🧣", "kuffiyah", "كوفيّة"), ("⭕", "ogal", "عقال")], title="Eid clothes", dur=12, set="shop"),
    S("home", "girl", "صباح العيد صوّرت بابا: This is a photo of my father at Eid Al-Fitr. He's wearing a thobe, kuffiyah and ogal.", p="girl:hold", cam="wide", card=("📸", "Eid Al-Fitr")),
    SORT("teacher", "وبالصف أصوات جديدة: dr متل dress و drum، tr متل trainers و tree و train، و br متل bread و brush.",
         [("🥁", "dr"), ("🚆", "tr"), ("🍞", "br")],
         [("👗", "dress", 0), ("🥁", "drum", 0), ("👟", "trainers", 1), ("🌳", "tree", 1), ("🚆", "train", 1), ("🍞", "bread", 2), ("🪥", "brush", 2)], title="dr, tr or br?", dur=22,
         stop=Q("___ain 🚆", ["tr", "dr"], 0, id="g3en1-cu2-f3")),
    SN("teacher", "جملة سريعة: She trips over the tree and drops her drum.",
       [("She trips over the tree", ["trips", "tree"], "", "🌳"), ("and drops her drum.", ["drops", "drum."], "", "🥁")], title="tongue twister", dur=12),
    S("class", "girl", "ومجموعتنا عملت بوستر عن يوم مميّز: صورة بابا بالعيد!", p="girl:cheer", cam="wide", card=("🖼️", "a special day: Eid")),
], practice=ep(add=[
    match("g3en1-cu2-p1", "Match the word and the sound.", [("drum", "dr"), ("tree", "tr"), ("bread", "br")]),
    tf("g3en1-cu2-p2", "At Eid, Layan's father is wearing a kimono.", False),
]))


# ================================================================== unit 3
# ------------------------------------------------------------------ u3-01 activities: «جولةٌ في مركزِ الأنشطة»
# The twins' first visit to the activity centre with Dad: the ten activities; the chant; what Ali does and doesn't
# do and what Sara does and doesn't do (he plays / she doesn't play); then each twin chooses.
F(T + "u3-01-activities.json", "جولةٌ في مركزِ الأنشطة", [
    S("street", "dad", "وصلنا مركز الأنشطة! Let's visit the activity centre!", p="dad:point", cam="wide", card=("🏢", "the activity centre")),
    S("street", "girl", "واو! في ملاعب وغرف كثيرة! شو بيعملوا الولاد هون؟", p="girl:think"),
    W("dad", "الأنشطة: watch TV بتحضر تلفزيون، play table tennis، read books بتقرأ كتب، play badminton، play video games، play tennis، play basketball، roller skate تزلّج بالعجلات، skateboard تزلّج عاللوح، و do karate.",
      [("📺", "watch TV", "أشاهدُ التلفاز"), ("🏓", "play table tennis", "ألعبُ تنسَ الطاولة"), ("📚", "read books", "أقرأُ الكتب"), ("🏸", "play badminton", "ألعبُ الريشة"),
       ("🎮", "play video games", "ألعبُ ألعابَ الفيديو"), ("🎾", "play tennis", "ألعبُ التنس"), ("🏀", "play basketball", "ألعبُ كرةَ السلّة"), ("🛼", "roller skate", "أتزلّجُ بالعجلات"),
       ("🛹", "skateboard", "أتزلّجُ على اللوح"), ("🥋", "do karate", "أمارسُ الكاراتيه")], title="activities", dur=32, set="street",
      stop=Q("🛼 What's the activity?", ["roller skate", "skateboard"], 0, id="g3en1-ac3-f1")),
    S("street", "boy", "شوف! هاد صاحبي علي بيلعب تنس. وهاي سارة بتلعب ريشة!", p="boy:point", card=[("🎾", "Ali"), ("🏸", "Sara")]),
    SN("dad", "لمّا نحكي عن ولد he أو بنت she، منزيد s عالفعل: He plays tennis. She plays badminton.",
       [("He plays tennis.", ["plays"], "هو يلعبُ التنس.", "🎾"), ("She plays badminton.", ["plays"], "هي تلعبُ الريشة.", "🏸"),
        ("He reads books.", ["reads"], "هو يقرأُ الكتب.", "📚"), ("She roller skates. He skateboards.", ["skates.", "skateboards."], "هي تتزلّجُ بالعجلات. هو يتزلّجُ على اللوح.", "🛹")],
       title="He / She + s", dur=20, set="street",
       stop=Q("🎾 Ali ___ tennis.", ["plays", "play"], 0, id="g3en1-ac3-plays")),
    S("street", "boy", "وعلي بيقرأ كتب بالمكتبة كمان. He reads books!", p="boy:point", card=("📚", "He reads books.")),
    S("street", "girl", "بس سارة ما بتلعب سلّة. كيف منقولها؟", p="girl:think"),
    SN("dad", "للنفي مع he و she منقول doesn't، والفعل بيرجع بدون s: She doesn't play basketball. He doesn't watch TV.",
       [("She doesn't play basketball.", ["doesn't"], "هي لا تلعبُ كرةَ السلّة.", "🏀"), ("He doesn't play table tennis.", ["doesn't"], "هو لا يلعبُ تنسَ الطاولة.", "🏓"),
        ("She doesn't watch TV.", ["doesn't"], "هي لا تشاهدُ التلفاز.", "📺")], title="doesn't", dur=18, set="street",
       stop=Q("🏀❌ Sara ___ play basketball.", ["doesn't", "don't"], 0, id="g3en1-ac3-doesnt")),
    SN("teacher", "وهاي أغنية مركز الأنشطة.",
       [("He plays tennis. She plays badminton.", ["plays"], "", "🎾"), ("He doesn't play table tennis.", ["doesn't"], "", "🏓"),
        ("She roller skates. He skateboards. She doesn't do karate.", ["skates.", "doesn't"], "", "🛼"), ("Come to the activity centre!", ["Come"], "", "🏢")],
       title="♪ the activity centre", dur=22),
    S("street", "boy", "أنا بدّي أعمل كاراتيه! وعلي بيعمل كاراتيه كمان: He does karate!", p="boy:cheer", card=("🥋", "He does karate.")),
    S("street", "girl", "وأنا بدّي أتزلّج بالعجلات متل سارة: She roller skates!", p="girl:cheer", card=("🛼", "She roller skates."),
      stop=Q("📚 He ___ books.", ["reads", "read"], 0, id="g3en1-ac3-reads")),
    S("street", "dad", "ممتاز! المرّة الجاية منيجي سوا، وكل واحد بيعمل نشاطه.", p="dad:cheer", cam="wide"),
], practice=ep(add=[
    bins("g3en1-ac3-p1", "Right or wrong?", [("✅", "right"), ("❌", "wrong")],
         [("🎾", "He plays tennis.", 0), ("🏸", "She play badminton.", 1), ("🏀", "She doesn't play basketball.", 0), ("📺", "He don't watch TV.", 1)]),
    tf("g3en1-ac3-p2", "🥋 Sami does karate.", True),
]))


# ------------------------------------------------------------------ u3-02 story «Where's Laila?»: «وين ليان؟»
# A Saturday at the activity centre: Sami and Asma look for Layan with her timetable: tennis at nine, the skateboard
# park at ten, roller skating at eleven… she isn't there! Surprise: Layan, Mum and Dad wait with a picnic under the
# tree. Playing and eating together with family and friends.
F(T + "u3-02-story.json", "وين ليان؟", [
    S("street", "boy", "It's Saturday! أنا وبابا وليان بمركز الأنشطة. بس… وين راحت ليان؟ Where's Layan?", p="boy:think", cam="wide", only=("boy", "dad"), card=("❓", "Where's Layan?")),
    away(I("boy", "جدول ليان معي: Layan plays tennis at nine o'clock. She skateboards at ten o'clock. She roller skates at eleven o'clock.", "tt", set="street",
      days=["Saturday"], times=["9 o'clock", "10 o'clock", "11 o'clock"],
      cells=[dict(d=0, t=0, e="🎾", s="tennis"), dict(d=0, t=1, e="🛹", s="skateboard"), dict(d=0, t=2, e="🛼", s="roller skate")],
      hl=[0, 0], on="on Saturday", at="at nine o'clock", dur=18,
      stop=Q("Layan plays tennis at …", ["nine o'clock", "eleven o'clock"], 0, id="g3en1-st3-f1"))),
    S("street", "boy", "هلّق الساعة عشرة: She skateboards at ten o'clock. Let's go to the skateboard park!", p="boy:point", cam="close", at=610, only=("boy", "dad")),
    S("street", "dad", "مش هون كمان! She isn't here. She roller skates at eleven o'clock. Let's look there!", p="dad:point", cam="wide", only=("boy", "dad")),
    SN("teacher", "منسأل عن مكان حدا بـ Where's …? يعني وين؟ والجواب She isn't here يعني مش هون.",
       [("Where's Layan?", ["Where's"], "أين ليان؟", "❓"), ("She skateboards at ten o'clock.", ["at", "ten"], "تتزلّجُ على اللوحِ في الساعةِ العاشرة.", "🛹"),
        ("She isn't here.", ["isn't"], "إنّها ليست هنا.", "🚫"), ("Let's look there!", ["Let's"], "لنبحثْ هناك!", "👀")], dur=18,
       stop=Q("🛹 When does Layan skateboard?", ["at ten o'clock", "at nine o'clock"], 0, id="g3en1-st3-f2")),
    S("park", "boy", "She isn't at the roller skating! Where is she?", p="boy:think", cam="wide", only=("boy", "dad")),
    S("park", "boy", "Look! There's Layan and Mum under the tree!", p="boy:point", cam="close", at=570, only=("boy", "dad"), card=("🌳", "under the tree")),
    S("park", "girl", "Surprise! It's a picnic! أنا وماما حضّرنا كل إشي.", p="girl:cheer", cam="wide", card=[("🧺", "a picnic"), ("🥪", "sandwiches"), ("🧃", "juice")],
      stop=Q("Where is Layan?", ["at a picnic under a tree", "at school"], 0, id="g3en1-st3-f3")),
    CH("girl", "ماما عزمت الكل.",
       [("👧", "Surprise! It's a picnic!", True), ("👩", "We have sandwiches and juice."), ("👩", "Come and eat with us!"), ("👦", "This is a happy Saturday!")], dur=14, set="park"),
    PATH("dad", "خلّينا نتذكّر يوم ليان بالترتيب.",
         [("🎾", "tennis at nine"), ("🛹", "skateboards at ten"), ("🛼", "roller skates at eleven"), ("🧺", "a picnic under the tree")], title="Layan's Saturday", dur=14, set="park"),
    S("park", "girl", "We play and we have fun together! أحلى إشي نقضّي وقت مع العيلة والأصحاب.", p="girl:cheer", card=("❤️", "We have fun together!")),
    S("park", "dad", "صح! العطلة وقت حلو نلعب فيه سوا وناكل سوا.", p="dad:point",
      stop=Q("It's the weekend. What can you do?", ["Have a picnic with my family.", "Sit alone all day."], 0, id="g3en1-st3-value")),
], practice=ep(fix=[("وقت القصّة! Laila بمركز الأنشطة، بس وينها؟ يلّا ندوّر عليها.", "وقت القصّة! ليان بمركز الأنشطة، بس وينها؟ يلّا ندوّر عليها."),
                     ('"title": "Where\'s Laila?"', '"title": "Where\'s Layan?"')],
    add=[
    choice("g3en1-st3-p1", "What does Layan do at eleven o'clock?", ["She roller skates.", "She plays tennis."]),
    tf("g3en1-st3-p2", "Layan is with her family.", True),
    match("g3en1-st3-p3", "Match the time and the activity.", [("nine o'clock", "tennis"), ("ten o'clock", "skateboard"), ("eleven o'clock", "roller skate")]),
], drop=["g3en1-st3-nine", "g3en1-st3-ten", "g3en1-st3-where", "g3en1-st3-family"],
   qdrop=["g3en1-st3-quiz-1", "g3en1-st3-quiz-4", "g3en1-st3-quiz-5"],
   qadd=[QZ("g3en1-st3-qz6", "Layan roller skates at …", ["eleven o'clock", "ten o'clock"]), QZ("g3en1-st3-qz7", "Who is at the picnic?", ["Layan's family", "the teacher"]),
         QT("g3en1-st3-qz8", "Layan plays tennis at nine o'clock.", True)]))


# ------------------------------------------------------------------ u3-03 days of the week: «جدولُ الثلّاجة»
# Layan sticks her busy week on the fridge. The seven days in order, the weekend (Friday and Saturday), the song;
# Sami checks her timetable with Mum: Does she …? Yes, she does. No, she doesn't. And Friday is for Granny.
F(T + "u3-03-week.json", "جدولُ الثلّاجة", [
    S("home", "girl", "ماما، علّقت جدولي عالثلّاجة! My busy week: سبع أيّام، وكل يوم إشي حلو.", p="girl:hold", cam="wide", card=("🗓️", "My busy week")),
    W("mom", "أيّام الأسبوع: Sunday الأحد، Monday الاثنين، Tuesday الثلاثاء، Wednesday الأربعاء، Thursday الخميس، Friday الجمعة، و Saturday السبت.",
      [("1️⃣", "Sunday", "الأحد"), ("2️⃣", "Monday", "الاثنين"), ("3️⃣", "Tuesday", "الثلاثاء"), ("4️⃣", "Wednesday", "الأربعاء"), ("5️⃣", "Thursday", "الخميس"),
       ("6️⃣", "Friday", "الجمعة"), ("7️⃣", "Saturday", "السبت")], title="the days of the week", dur=24, set="home",
      stop=Q("What comes after Sunday?", ["Monday", "Tuesday"], 0, id="g3en1-wk3-f1")),
    SN("mom", "بالأسبوع سبع أيّام: There are seven days in a week. وعنّا بالأردن الجمعة والسبت عطلة: Friday and Saturday are the weekend.",
       [("There are seven days in a week.", ["seven", "days"], "في الأسبوعِ سبعةُ أيّام.", "7️⃣"), ("Friday and Saturday are the weekend.", ["weekend."], "الجمعةُ والسبتُ عطلةُ نهايةِ الأسبوع.", "🎉")],
       dur=14, set="home",
       stop=Q("The weekend is …", ["Friday and Saturday", "Sunday and Monday"], 0, id="g3en1-wk3-f2")),
    SN("teacher", "ويلّا نغنّي أغنية الأيّام.",
       [("Sunday, Monday, Tuesday, too.", ["Sunday,", "Monday,", "Tuesday,"], "", "🎵"), ("Wednesday, Thursday, what do you do?", ["Wednesday,", "Thursday,"], "", "❓"),
        ("Friday, Saturday, it's the weekend!", ["weekend!"], "", "🎉"), ("Let's play together with our friends!", ["play"], "", "⚽")], title="♪ the days of the week", dur=20),
    I("girl", "هاد جدولي: karate يوم الأحد، tennis يوم الثلاثاء، badminton يوم الأربعاء، roller skate يوم الخميس، والسبت read books.", "tt", set="home",
      days=["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], times=["after school"],
      cells=[dict(d=0, t=0, e="🥋", s="karate"), dict(d=2, t=0, e="🎾", s="tennis"), dict(d=3, t=0, e="🏸", s="badminton"), dict(d=4, t=0, e="🛼", s="skate"),
             dict(d=5, t=0, e="👵", s="Granny"), dict(d=6, t=0, e="📚", s="books")],
      hl=[2, 0], on="on Tuesday", at="after school", dur=20),
    S("home", "mom", "ويوم الاثنين فاضي؟ Monday is free! بتلعبي مع أصحابك.", p="mom:point"),
    S("home", "boy", "ماما، خلّيني أسألك عن جدول ليان بالإنجليزي!", p="boy:point"),
    CH("boy", "سامي بيسأل وماما بتجاوب. مع he و she منسأل بـ Does.",
       [("👦", "Does she play tennis on Sunday?", True), ("👩", "No, she doesn't. She plays tennis on Tuesday."), ("👦", "Does she do karate on Sunday?", True), ("👩", "Yes, she does!")],
       dur=18, set="home",
       stop=Q("🎾 Tuesday ✅ Does she play tennis on Tuesday?", ["Yes, she does.", "No, she doesn't."], 0, id="g3en1-wk3-f3")),
    SN("teacher", "القاعدة: Does she …? أو Does he …? والجواب القصير: Yes, she does. أو No, he doesn't.",
       [("Does she play tennis on Sunday? Yes, she does.", ["Does", "does."], "هل تلعبُ التنسَ يومَ الأحد؟ نعم.", "🎾"),
        ("Does he do karate on Monday? No, he doesn't.", ["Does", "doesn't."], "هل يمارسُ الكاراتيه يومَ الاثنين؟ لا.", "🥋")], title="Does she …?", dur=16,
       stop=Q("___ he play badminton?", ["Does", "Do"], 0, id="g3en1-wk3-f4")),
    S("home", "girl", "دوري أسأل: Does Sami do karate on Monday?", p="girl:point"),
    S("home", "mom", "No, he doesn't! هو بيلعب كرة سلّة يوم الاثنين.", p="mom:point", card=("🏀", "Monday"),
      stop=Q("🥋 Monday ❌ Does he do karate on Monday?", ["No, he doesn't.", "Yes, he does."], 0, id="g3en1-wk3-doesnt")),
    S("home", "dad", "ويوم الجمعة؟ It's the weekend! منزور ستّكم كلّنا سوا.", p="dad:cheer", cam="wide", card=("👵", "Friday: Granny!")),
], practice=ep(add=[
    order("g3en1-wk3-p1", "Put the days in order.", ["Wednesday", "Thursday", "Friday", "Saturday"]),
    tf("g3en1-wk3-p2", "There are five days in a week.", False),
]))


# ------------------------------------------------------------------ u3-04 rugby, What do you like doing?: «طابةٌ بيضاويّة»
# Dad watches a rugby match on TV: the oval ball, fifteen players, running and passing, three points over the posts.
# Asma phones Layan: What do you like doing? I like reading books. In class: sk, sw and st, the tongue twister, and a
# page for the class sports book.
F(T + "u3-04-culture.json", "طابةٌ بيضاويّة", [
    S("home", "dad", "تعالوا! مباراة رغبي عالتلفزيون: Let's watch rugby!", p="dad:point", cam="wide", card=("🏉", "rugby")),
    S("home", "boy", "بابا، ليش الطابة مش مدوّرة؟ شكلها متل البيضة!", p="boy:think"),
    CARDS("dad", "Rugby is a popular sport ببريطانيا ونيوزيلندا وجنوب أفريقيا. The ball is not round. It's oval! يعني بيضاويّة.",
          [("🇬🇧", "the UK"), ("🇳🇿", "New Zealand"), ("🇿🇦", "South Africa"), ("🏉", "an oval ball", "not round")], cols=4, title="rugby", dur=16, set="home",
          stop=Q("🏉 What shape is a rugby ball?", ["oval", "round"], 0, id="g3en1-cu3-ball")),
    SN("dad", "بالفريق خمسطعش لاعب. بيركضوا بالطابة وبيمرّروها لأصحابهم. وإذا لاعب شاط الطابة فوق العمودين بياخد ثلاث نقاط.",
       [("There are fifteen players in a team.", ["fifteen"], "في الفريقِ خمسةَ عشرَ لاعباً.", "👥"), ("They run with the ball and pass it to their friends.", ["run", "pass"], "يركضون بالكرةِ ويمرّرونها لأصدقائِهم.", "🏃"),
        ("A player can kick the ball over the posts.", ["kick"], "يستطيعُ اللاعبُ ركلَ الكرةِ فوقَ العمودين.", "🥅"), ("That's three points!", ["three", "points!"], "هذه ثلاثُ نقاط!", "3️⃣")],
       dur=22, set="home",
       stop=Q("How many players are in a rugby team?", ["fifteen", "five"], 0, id="g3en1-cu3-players")),
    S("home", "boy", "شاطها فوق العمودين! Three points!", p="boy:cheer", cam="wide",
      stop=Q("Kick the ball over the posts: how many points?", ["three", "ten"], 0, id="g3en1-cu3-points")),
    S("home", "girl", "رياضة حلوة، بس أنا بحبّ كرة السلّة أكثر!", p="girl:think"),
    S("home", "girl", "صاحبتي أسماء عم تتّصل. بدها تعرف شو بحبّ أعمل.", p="girl:hold", card=("📱", "Asma")),
    CH("girl", "أسماء وليان حكوا عن هواياتهم.",
       [("👧🏽", "What do you like doing?"), ("👧", "I like playing basketball. What about you?", True), ("👧🏽", "I like reading books."),
        ("👧", "Let's go to the library on Saturday!", True), ("👧🏽", "OK!")], title="What do you like doing?", dur=18, set="home",
       stop=Q("What do you like doing?", ["I like playing basketball.", "It's Saturday."], 0, id="g3en1-cu3-like")),
    SN("teacher", "بعد I like منزيد ing للفعل: I like playing، I like reading.",
       [("I like playing basketball.", ["playing"], "أحبُّ لعبَ كرةِ السلّة.", "🏀"), ("I like reading books.", ["reading"], "أحبُّ قراءةَ الكتب.", "📚"),
        ("What about you?", ["What", "about"], "وماذا عنك؟", "❓")], title="I like + -ing", dur=16,
       stop=Q("I like ___ tennis.", ["playing", "plays"], 0, id="g3en1-cu3-f1")),
    SORT("teacher", "وبالصف صوت جديد: sk متل skate و skirt، sw متل swim و swing و sweets، و st متل star و stop.",
         [("⛸️", "sk"), ("🏊", "sw"), ("⭐", "st")],
         [("⛸️", "skate", 0), ("👗", "skirt", 0), ("🏊", "swim", 1), ("🎠", "swing", 1), ("🍬", "sweets", 1), ("⭐", "star", 2), ("🛑", "stop", 2)], title="sk, sw or st?", dur=22,
         stop=Q("___im 🏊", ["sw", "st"], 0, id="g3en1-cu3-ph")),
    SN("teacher", "وجملة سريعة: He skates, then stops and eats sweets.",
       [("He skates, then stops", ["skates,", "stops"], "", "⛸️"), ("and eats sweets.", ["sweets."], "", "🍬")], title="tongue twister", dur=12),
    S("class", "boy", "وأنا كتبت صفحة عن رياضتي المفضّلة لكتاب الرياضة بالصف: rugby!", p="boy:cheer", cam="wide", card=("🏉", "My favourite sport")),
], practice=ep(add=[
    match("g3en1-cu3-p1", "Match the word and the sound.", [("skirt", "sk"), ("swing", "sw"), ("stop", "st")]),
    tf("g3en1-cu3-p2", "A rugby ball is round.", False),
]))


# ================================================================== unit 4
# ------------------------------------------------------------------ u4-01 jobs: «رسمةُ المستقبل»
# Drawing day in class: «What do you want to be?». The ten jobs; the chant «I want to be …»; Layan writes «a artist»
# and learns a / an (an before a, e, i, o, u); the jobs and their places on the class wall.
F(T + "u4-01-jobs.json", "رسمةُ المستقبل", [
    S("class", "teacher", "اليوم كل واحد بيرسم حاله لمّا يكبر: What do you want to be?", p="teacher:point", cam="wide", card=("🖍️", "What do you want to be?")),
    W("teacher", "المهن: teacher معلّم، doctor دكتور، nurse ممرّض، firefighter إطفائي، astronaut رائد فضاء، pilot طيّار، police officer شرطي، builder عامل بناء، chef طبّاخ، و artist فنّان.",
      [("👩‍🏫", "teacher", "معلّم"), ("🧑‍⚕️", "doctor", "طبيب"), ("👩‍⚕️", "nurse", "ممرّض"), ("🧑‍🚒", "firefighter", "إطفائيّ"), ("🧑‍🚀", "astronaut", "رائدُ فضاء"),
       ("🧑‍✈️", "pilot", "طيّار"), ("👮", "police officer", "شرطيّ"), ("👷", "builder", "عاملُ بناء"), ("🧑‍🍳", "chef", "طاهٍ"), ("🧑‍🎨", "artist", "فنّان")], title="jobs", dur=30,
      stop=Q("🧑‍⚕️ What's the job?", ["doctor", "builder"], 0, id="g3en1-jb4-f1")),
    S("class", "boy", "أنا رسمت طيّارة! I want to be a pilot. I want to fly a plane!", p="boy:cheer", card=("🧑‍✈️", "I want to be a pilot.")),
    SN("teacher", "I want to be يعني بدّي أصير. اسمعوا الأنشودة.",
       [("I want to be a doctor. I want to help people.", ["want", "to", "be"], "أريدُ أن أصبحَ طبيباً. أريدُ أن أساعدَ الناس.", "🧑‍⚕️"),
        ("I want to be a pilot. I want to fly a plane.", ["want", "to", "be"], "أريدُ أن أصبحَ طيّاراً. أريدُ أن أقودَ طائرة.", "✈️"),
        ("I want to be an astronaut. I want to go to space!", ["want", "to", "be"], "أريدُ أن أصبحَ رائدَ فضاء. أريدُ أن أذهبَ إلى الفضاء!", "🚀"),
        ("What do you want to be?", ["What"], "ماذا تريدُ أن تصبح؟", "❓")], title="♪ I want to be …", dur=24,
       stop=Q("I want to be a pilot. I want to …", ["fly a plane", "help people"], 0, id="g3en1-jb4-f2")),
    S("class", "boy", "وصاحبي علي رسم صاروخ: I want to be an astronaut. I want to go to space!", p="boy:point", card=("🚀", "an astronaut")),
    S("class", "girl", "وأنا كتبت تحت رسمتي: I want to be a artist.", p="girl:hold", card=("🧑‍🎨", "I want to be a artist.")),
    SN("teacher", "قرّبت يا ليان! قبل الكلمة اللي بتبلّش بـ a, e, i, o, u منقول an بدل a: an artist، an astronaut.",
       [("I want to be a teacher.", ["a"], "أريدُ أن أصبحَ معلّمة.", "👩‍🏫"), ("I want to be an artist.", ["an"], "أريدُ أن أصبحَ فنّانة.", "🧑‍🎨"),
        ("We say an before a, e, i, o, u.", ["an", "a,", "e,", "i,", "o,", "u."], "نقولُ an قبلَ a, e, i, o, u", "🔤")], title="a / an", dur=20,
       stop=Q("🧑‍🚀 I want to be ___ astronaut.", ["an", "a"], 0, id="g3en1-jb4-an")),
    SORT("teacher", "يلّا نصنّف: a ولّا an؟",
         [("🅰️", "a …"), ("🔤", "an …")],
         [("👩‍🏫", "teacher", 0), ("🧑‍⚕️", "doctor", 0), ("🧑‍✈️", "pilot", 0), ("🧑‍🚀", "astronaut", 1), ("🧑‍🎨", "artist", 1), ("🧑‍🍳", "chef", 0)], title="a or an?", dur=18,
         stop=Q("👷 I want to be ___ builder.", ["a", "an"], 0, id="g3en1-jb4-f3")),
    S("class", "girl", "صلّحتها: I want to be an artist!", p="girl:cheer", card=("🧑‍🎨", "I want to be an artist.")),
    CARDS("teacher", "وعلّقنا الرسمات على الحيط، كل مهنة بمكانها: the chef in a kitchen، the teacher at school، the doctor in a hospital، و the pilot in a plane.",
          [("🧑‍🍳", "chef", "kitchen"), ("👩‍🏫", "teacher", "school"), ("🧑‍⚕️", "doctor", "hospital"), ("🧑‍✈️", "pilot", "plane")], cols=4, title="jobs and places", dur=16,
          stop=Q("🧑‍🍳 A chef works in a …", ["kitchen", "plane"], 0, id="g3en1-jb4-f4")),
    S("class", "girl", "مِس، و What do you want to be إنتِ لمّا كنتِ صغيرة؟", p="girl:point"),
    S("class", "teacher", "لمّا كنت صغيرة كان حلمي أصير teacher، وصرت! رسمات رائعة! وإنت شو بدّك تصير؟ I want to be …", p="teacher:cheer", cam="wide"),
], practice=ep(add=[
    fill("g3en1-jb4-p1", "🧑‍🎨 I want to be ___ artist.", ["an", "a"], prompt="Choose the word."),
    say_en("g3en1-jb4-p2", "Say it.", [("🧑‍🚀", "I want to be an astronaut."), ("🧑‍⚕️", "I want to be a doctor.")]),
]))


# ------------------------------------------------------------------ u4-02 story «The job fair»: «معرضُ المهنِ في مدرستنا»
# The school job fair: Aunt Rana the artist, Uncle Khaled the pilot, Mrs Huda the chef and her cakes. Sami eats too
# much cake and has a stomach ache; Dr Faris gives him some medicine. Layan wants to be a doctor and help people:
# work hard and follow your dreams.
F(T + "u4-02-story.json", "معرضُ المهنِ في مدرستنا", [
    S("class", "teacher", "Welcome to our job fair! اليوم أهالي الطلّاب بيحكولنا عن شغلهم.", p="teacher:wave", cam="wide", card=("🎪", "the job fair")),
    S("class", "girl", "Look, it's Aunt Rana! عمّتي! What does she do?", p="girl:point"),
    S("class", "teacher", "She's an artist. She paints beautiful pictures. شوفوا لوحاتها الملوّنة!", p="teacher:point", card=("🧑‍🎨", "She's an artist."),
      stop=Q("What does Aunt Rana do?", ["She's an artist.", "She's a chef."], 0, id="g3en1-st4-f1")),
    S("class", "boy", "وهاد خالي خالد! This is Uncle Khaled. He's a pilot. He flies planes to many countries. I want to be a pilot!", p="boy:cheer", card=("🧑‍✈️", "He's a pilot.")),
    SN("teacher", "منقول He's للرجل و She's للمرأة، ومنحكي شو بيعمل: He flies planes. She paints pictures.",
       [("She's an artist. She paints beautiful pictures.", ["She's", "paints"], "هي فنّانة. ترسمُ لوحاتٍ جميلة.", "🎨"),
        ("He's a pilot. He flies planes to many countries.", ["He's", "flies"], "هو طيّار. يقودُ الطائراتِ إلى بلدانٍ كثيرة.", "✈️"),
        ("Mrs Huda is a chef. She makes delicious food.", ["chef.", "makes"], "السيّدةُ هدى طاهية. تصنعُ طعاماً لذيذاً.", "🧑‍🍳")], title="What does she do?", dur=20,
       stop=Q("🧑‍✈️ Uncle Khaled is a …", ["pilot", "doctor"], 0, id="g3en1-st4-f2")),
    S("class", "girl", "وهاي طاولة الطبخ! Mrs Huda is a chef. She makes delicious food. شوفوا الكيك!", p="girl:point", cam="wide", card=("🧑‍🍳", "Mrs Huda is a chef.")),
    S("class", "boy", "Mmm! Can I have a cake, please? وكمان وحدة… وكمان وحدة!", p="boy:hold", card=("🍰", "Can I have a cake, please?")),
    S("class", "boy", "آه! بطني! Oh, no!", p="boy:think", cam="wide"),
    S("class", "girl", "Sami has a stomach ache. Too much cake!", p="girl:point", card=("🤢", "a stomach ache"),
      stop=Q("Why has Sami got a stomach ache?", ["Too much cake!", "Too much water!"], 0, id="g3en1-st4-f3")),
    S("class", "teacher", "Dr Faris is a doctor. He gives Sami some medicine. وبعد شوي صار أحسن.", p="teacher:point", card=("💊", "some medicine")),
    S("class", "boy", "Thank you, Dr Faris!", p="boy:cheer"),
    SN("teacher", "خلّينا نعيد اللي صار مع سامي بالإنجليزي.",
       [("Can I have a cake, please?", ["Can", "please?"], "هل يمكنني أن آخذَ كعكة، من فضلك؟", "🍰"), ("Oh, no! Sami has a stomach ache. Too much cake!", ["stomach", "ache."], "يا إلهي! سامي يؤلمُه بطنُه. كعكٌ كثيرٌ جدّاً!", "🤢"),
        ("He gives Sami some medicine.", ["medicine."], "يعطي سامي بعضَ الدواء.", "💊"), ("Thank you, Dr Faris!", ["Thank", "you,"], "شكراً يا دكتور فارس!", "🙏")], dur=20),
    CARDS("teacher", "مين قابلنا بالمعرض؟ فنّانة بترسم، وطيّار بيطيّر طيّارات، وطبّاخة بتعمل أكل طيّب، ودكتور بيساعد الناس.",
          [("🧑‍🎨", "Aunt Rana", "an artist: paints pictures"), ("🧑‍✈️", "Uncle Khaled", "a pilot: flies planes"), ("🧑‍🍳", "Mrs Huda", "a chef: makes delicious food"),
           ("🧑‍⚕️", "Dr Faris", "a doctor: helps people")], cols=4, title="the job fair", dur=18,
          stop=Q("Who helps Sami?", ["Dr Faris, the doctor", "Uncle Khaled, the pilot"], 0, id="g3en1-st4-f4")),
    S("class", "girl", "أنا قرّرت! I want to be a doctor. I want to help people.", p="girl:cheer", card=("🧑‍⚕️", "I want to be a doctor.")),
    S("class", "teacher", "Follow your dreams, Layan! اجتهدي ولاحقي حلمك: Work hard and follow your dreams!", p="teacher:cheer", cam="wide", card=("⭐", "Follow your dreams!"),
      stop=Q("I want to be an astronaut. What can I do?", ["Work hard and follow my dream.", "Stop dreaming."], 0, id="g3en1-st4-value")),
], practice=ep(fix=[("اليوم معرض المهن بالمدرسة! ناس بييجوا يحكوا عن شغلهم. يلّا نقرأ.", "اليوم معرض المهن بمدرسة ليان وسامي! ناس بييجوا يحكوا عن شغلهم. يلّا نشوف القصّة.")],
    add=[
    order("g3en1-st4-p1", "Put our story in order.", ["🧑‍🎨 Aunt Rana paints.", "🧑‍✈️ Uncle Khaled flies planes.", "🍰 Sami eats cake.", "💊 Dr Faris gives Sami medicine."]),
    tf("g3en1-st4-p2", "Mrs Huda makes cakes.", True),
    choice("g3en1-st4-p3", "💊 Dr Faris gives Sami some …", ["medicine", "cake"]),
], drop=["g3en1-st4-maha", "g3en1-st4-hani", "g3en1-st4-kareem", "g3en1-st4-cake", "g3en1-st4-story"],
   qdrop=["g3en1-st4-quiz-1", "g3en1-st4-quiz-2", "g3en1-st4-quiz-3", "g3en1-st4-quiz-4", "g3en1-st4-quiz-5"],
   qadd=[QZ("g3en1-st4-qz6", "Mrs Huda is a …", ["chef", "pilot"]), QZ("g3en1-st4-qz7", "Sami has a …", ["stomach ache", "new bike"]),
         QZ("g3en1-st4-qz8", "What does Layan want to be?", ["a doctor", "a builder"]), QZ("g3en1-st4-qz9", "Aunt Rana paints …", ["pictures", "cars"]),
         QT("g3en1-st4-qz10", "Uncle Khaled flies planes.", True)]))


# ------------------------------------------------------------------ u4-03 transport, by + transport: «شبّاكُ الصباح»
# Early morning from the balcony the twins watch the neighbours go to work: the six kinds of transport; the song «Off
# to work they go»; by bus, by car, by train; he goes / she goes; Dad goes by car and the twins by school bus.
F(T + "u4-03-transport.json", "شبّاكُ الصباح", [
    S("home", "girl", "سامي تعال عالبلكونة! الجيران كلّهم طالعين عالشغل.", p="girl:point", cam="wide", card=("🌅", "Off to work!")),
    S("home", "boy", "بيب بيب! كل واحد رايح بإشي مختلف!", p="boy:cheer"),
    S("home", "dad", "صباح الخير يا ولاد! بتعرفوا أساميهم بالإنجليزي؟ خلّيني أعلّمكم.", p="dad:point"),
    W("dad", "وسائل النقل: bus باص، car سيّارة، motorbike موتور، train قطار، underground مترو تحت الأرض، و boat قارب.",
      [("🚌", "bus", "حافلة"), ("🚗", "car", "سيّارة"), ("🏍️", "motorbike", "درّاجةٌ ناريّة"), ("🚆", "train", "قطار"), ("🚇", "underground", "قطارُ الأنفاق"), ("⛴️", "boat", "قارب")],
      title="transport", dur=20, set="home",
      stop=Q("🚗 What's this?", ["car", "bus"], 0, id="g3en1-tr4-f1")),
    S("home", "girl", "شوف المعلّمة جارتنا: الباص وقف إلها! She goes to work by bus.", p="girl:point", card=("🚌", "by bus")),
    SN("dad", "منقول by مع وسيلة النقل: by bus بالباص، by car بالسيّارة، by train بالقطار. ومع he و she: goes.",
       [("She goes to work by bus.", ["goes", "by"], "تذهبُ إلى العملِ بالحافلة.", "🚌"), ("He goes to work by car.", ["goes", "by"], "يذهبُ إلى العملِ بالسيّارة.", "🚗"),
        ("He goes to work by motorbike.", ["goes", "by"], "يذهبُ إلى العملِ بالدرّاجةِ الناريّة.", "🏍️")], title="by + transport", dur=18, set="home",
       stop=Q("🚆 She goes to work ___ train.", ["by", "on"], 0, id="g3en1-tr4-f2")),
    SN("teacher", "وفي أغنية: Off to work they go!",
       [("Off to work they go!", ["Off", "work"], "", "🎵"), ("The teacher goes by bus. The doctor goes by car.", ["by", "bus.", "car."], "", "🚌"),
        ("The pilot goes by train.", ["by", "train."], "", "🚆"), ("Beep, beep! Choo, choo! Off to work they go!", ["Beep,", "Choo,"], "", "🚗")], title="♪ Off to work they go", dur=20,
       stop=Q("How does the teacher go to work?", ["by bus", "by boat"], 0, id="g3en1-tr4-f3")),
    CARDS("boy", "وشوف الباقي: الطبّاخ بالمترو، والفنّانة بالموتور، والعامل بالقارب!",
          [("🧑‍🍳", "chef", "by underground"), ("🧑‍🎨", "artist", "by motorbike"), ("👷", "builder", "by boat"), ("🧑‍⚕️", "doctor", "by car")], cols=4, title="Off to work!", dur=16, set="home"),
    S("home", "girl", "والدكتور جارنا؟ The doctor goes by car. بيرجع بالليل.", p="girl:point", card=("🧑‍⚕️", "by car")),
    S("home", "dad", "وأنا رايح عالشغل: I go to work by car. وإنتو؟", p="dad:hold", card=("🚗", "by car")),
    S("home", "boy", "We go to school by bus! الباص الأصفر وصل!", p="boy:cheer", cam="wide",
      stop=Q("🚗 He ___ to work by car.", ["goes", "go"], 0, id="g3en1-tr4-goes")),
    S("street", "girl", "باي بابا! Off to school we go!", p="girl:cheer", cam="wide", card=("🚌", "by bus")),
], practice=ep(add=[
    match("g3en1-tr4-p1", "Match.", [("🚆", "train"), ("⛴️", "boat"), ("🏍️", "motorbike"), ("🚗", "car")]),
    fill("g3en1-tr4-p2", "The pilot goes to work by ___.", ["train", "boat"], prompt="Choose the word."),
]))


# ------------------------------------------------------------------ u4-04 school buses, tickets: «رحلةُ الباصِ إلى عمّان»
# Class survey: how do we go to school? Ten by bus, eight by car, five on foot, and the yellow school buses of India.
# On Friday the family takes the bus to Amman: Four bus tickets, please. What time is the next bus? In class: wh and
# the whale with a wheel and a whistle.
F(T + "u4-04-culture.json", "رحلةُ الباصِ إلى عمّان", [
    S("class", "teacher", "سؤال للصف: How do you go to school? كل واحد بيرفع إيده.", p="teacher:point", cam="wide", card=("❓", "How do you go to school?")),
    S("class", "boy", "أنا وليان by bus! وصاحبي علي by car، وأسماء بتيجي مشي.", p="boy:point"),
    I("teacher", "هاد رسم صفّنا: ten children go by bus، eight go by car، و five walk to school.", "tbar",
      rows=[dict(e="🚌", t="by bus", n=10), dict(e="🚗", t="by car", n=8), dict(e="🚶", t="walk", n=5)], title="our class", dur=18,
      stop=Q("In our class, how many children go by bus?", ["ten", "five"], 0, id="g3en1-cu4-graph")),
    CARDS("teacher", "وبالهند كثير ولاد بيروحوا بباص المدرسة، وباصاتهم صفرا! وفي ولاد بيروحوا بالبسكليت أو مشي، وفي اللي بيروحوا بالسيّارة مع أهلهم.",
          [("🚌", "India", "yellow school buses"), ("🚲", "by bike"), ("🚶", "on foot"), ("🚗", "by car", "with their parents")], cols=4, title="going to school", dur=18,
          stop=Q("What colour are school buses in India?", ["yellow", "red"], 0, id="g3en1-cu4-india")),
    SN("teacher", "Some children go by bike or on foot. Some go by car with their parents.",
       [("Many children in India go to school by school bus.", ["school", "bus."], "كثيرٌ من الأطفالِ في الهندِ يذهبون بحافلةِ المدرسة.", "🇮🇳"),
        ("The buses are yellow!", ["yellow!"], "الحافلاتُ صفراء!", "🟡"), ("Some children go by bike or on foot.", ["bike", "foot."], "بعضُ الأطفالِ يذهبون بالدرّاجةِ أو مشياً.", "🚲")], dur=16),
    S("street", "dad", "يوم الجمعة منروح لستّكم بعمّان بالباص. بس أوّل شي التذاكر!", p="dad:point", cam="wide", card=("🎫", "bus tickets")),
    CH("girl", "ليان بدها تشتري التذاكر من الشبّاك.",
       [("👧", "Four bus tickets, please.", True), ("🧔", "Here you are."), ("👧", "What time is the next bus?", True), ("🧔", "At eight o'clock."), ("👧", "Thank you!", True)],
       title="Tickets, please!", dur=16, set="street",
       stop=Q("What time is the next bus?", ["At eight o'clock.", "By bus."], 0, id="g3en1-cu4-next")),
    S("street", "dad", "Thank you! الباص الجاي الساعة ثمانية، يعني بعد ربع ساعة.", p="dad:hold", card=("🕗", "the next bus: at eight o'clock")),
    S("street", "boy", "ليش أربع تذاكر؟ أنا وليان وبابا وماما: four!", p="boy:think",
      stop=Q("You want two tickets. What do you say?", ["Two bus tickets, please.", "Two buses, thanks."], 0, id="g3en1-cu4-ticket")),
    SORT("teacher", "وصوت جديد: wh متل what و when و wheel و whistle و whale. بس window و water بـ w بس.",
         [("🐋", "wh"), ("💧", "w")],
         [("❓", "what", 0), ("🕐", "when", 0), ("🛞", "wheel", 0), ("📯", "whistle", 0), ("🐋", "whale", 0), ("🪟", "window", 1), ("💧", "water", 1)], title="wh or w?", dur=22,
         stop=Q("___eel 🛞", ["wh", "w"], 0, id="g3en1-cu4-ph")),
    SN("teacher", "وجملة مضحكة: The whale has a wheel and a whistle!",
       [("The whale has a wheel", ["whale", "wheel"], "", "🐋"), ("and a whistle!", ["whistle!"], "", "📯")], title="tongue twister", dur=12),
    S("class", "girl", "مِس، بدّنا نعمل رسم بياني لصفّنا ونعلّقه!", p="girl:cheer", cam="wide", card=("📊", "How do we go to school?")),
], practice=ep(add=[
    tf("g3en1-cu4-p1", "In our class, five children walk to school.", True),
    fill("g3en1-cu4-p2", "Four bus tickets, ___.", ["please", "go"], prompt="Choose the word."),
]))


# ================================================================== unit 5
# ------------------------------------------------------------------ u5-01 language booster: «كاميرا سامي»
# Sami's new camera: his favourite hobby is taking photos; his sister Layan's is drawing. The daily activities again,
# and / but, and Sami's three sentences about his hobby.
F(T + "u5-01-booster.json", "كاميرا سامي", [
    S("home", "boy", "شوفوا كاميرتي الجديدة! My favourite hobby is taking photos!", p="boy:hold", cam="wide", card=("📷", "taking photos")),
    S("home", "girl", "وأنا هوايتي الرسم! My favourite hobby is drawing.", p="girl:cheer", card=("✏️", "drawing")),
    W("mom", "خلّينا نتذكّر أعمالنا اليوميّة: watch TV بحضر تلفزيون، do homework بحلّ الواجب، go to bed بروح عالتخت، go to sleep بنام، read a book بقرأ كتاب، و play video games بلعب ألعاب فيديو.",
      [("📺", "watch TV", "أشاهدُ التلفاز"), ("📚", "do homework", "أحلُّ الواجب"), ("🛏️", "go to bed", "أذهبُ إلى السرير"), ("😴", "go to sleep", "أنام"),
       ("📖", "read a book", "أقرأُ كتاباً"), ("🎮", "play video games", "ألعبُ ألعابَ الفيديو")], title="remember", dur=20, set="home",
      stop=Q("😴 What do you do?", ["go to sleep", "do homework"], 0, id="g3en1-bst-f1")),
    S("home", "boy", "بالمسا: I read a book and I watch TV. وبلعب ألعاب فيديو، بس مش بالليل.", p="boy:hold", card=("🎮", "not in the evening")),
    S("home", "mom", "صح، بالليل بتروح عالتخت وبتنام بكير: you go to bed and you go to sleep.", p="mom:point"),
    S("home", "boy", "رح أكتب عن يومي وهوايتي للمدرسة.", p="boy:hold"),
    SN("teacher", "and يعني و، بتجمع جملتين متشابهات: I read a book and I watch TV. و but يعني بس، بتجيب عكس: I play video games, but I don't play in the evening.",
       [("I read a book and I watch TV.", ["and"], "أقرأُ كتاباً وأشاهدُ التلفاز.", "📖"), ("I play video games, but I don't play in the evening.", ["but"], "ألعبُ ألعابَ الفيديو، لكنّي لا ألعبُ في المساء.", "🎮"),
        ("I like football, but I don't like tennis.", ["but"], "أحبُّ كرةَ القدم، لكنّي لا أحبُّ التنس.", "⚽")], title="and / but", dur=22,
       stop=Q("I like football, ___ I don't like tennis.", ["but", "and"], 0, id="g3en1-bst-f2")),
    S("home", "mom", "وإذا حكيت: I do my homework و I go to bed، شو بتحطّ بالنص؟", p="mom:point",
      stop=Q("I do my homework ___ I go to bed.", ["and", "but"], 0, id="g3en1-bst-and")),
    SN("boy", "وهاي جمل سامي عن هوايته وهواية أخته.",
       [("My favourite hobby is taking photos.", ["favourite", "hobby"], "هوايتي المفضّلةُ التصوير.", "📷"), ("I take photos of my family and flowers.", ["and"], "أصوّرُ عائلتي والأزهار.", "🌸"),
        ("My sister's favourite hobby is drawing.", ["sister's"], "هوايةُ أختي المفضّلةُ الرسم.", "✏️")], title="my favourite hobby", dur=18, set="home",
       stop=Q("What's his sister's hobby?", ["drawing", "swimming"], 0, id="g3en1-bst-sister")),
    S("home", "girl", "صوّرني وأنا برسم! I like drawing, but I don't like painting.", p="girl:hold", card=("✏️", "I like drawing, but I don't like painting.")),
    S("home", "boy", "Click! صورة حلوة. والكتابة: بحرف كبير بأوّل الجملة، ونقطة بآخرها.", p="boy:cheer", card=("📷", "My favourite hobby is taking photos.")),
    S("home", "mom", "شاطرين! وإنت، What's your favourite hobby؟ اكتب عنها ثلاث جمل.", p="mom:cheer", cam="wide"),
], practice=ep(add=[
    fill("g3en1-bst-p1", "I watch TV ___ I read a book.", ["and", "but"], prompt="Choose the word."),
    tf("g3en1-bst-p2", "Layan's favourite hobby is drawing.", True),
]))


# ------------------------------------------------------------------ u5-02 telling the time: «ساعةُ سامي الجديدة»
# Grandad gave Sami a watch with hands, and he can't read it. At the maths club: the hour hand and the minute hand,
# sixty minutes in an hour; the minute hand on 12, 3, 6, 9 and 8: o'clock, quarter past, half past, quarter to,
# twenty to. Then: What time do you get up?
F(T + "u5-02-time.json", "ساعةُ سامي الجديدة", [
    S("class", "teacher", "أهلاً بنادي الرياضيّات! اليوم منصير محقّقين: How do we tell the time?", p="teacher:point", cam="wide", card=("🔍", "Maths club")),
    S("class", "boy", "مِس، سيدي جابلي ساعة بعقارب، بس ما بعرف أقرأها!", p="boy:think", card=("⌚", "")),
    SN("teacher", "الساعة إلها عقربين: القصير للساعات hour hand، والطويل للدقايق minute hand. وبالساعة ستّين دقيقة.",
       [("A clock has two hands.", ["two", "hands."], "للساعةِ عقربان.", "🕰️"), ("The short hand is the hour hand.", ["hour", "hand."], "العقربُ القصيرُ عقربُ الساعات.", "⏱️"),
        ("The long hand is the minute hand.", ["minute", "hand."], "العقربُ الطويلُ عقربُ الدقائق.", "⏲️"), ("There are 60 minutes in one hour.", ["60", "minutes"], "في الساعةِ ستّون دقيقة.", "6️⃣")],
       title="two hands", dur=22,
       stop=Q("The long hand is the …", ["minute hand", "hour hand"], 0, id="g3en1-clk-f1")),
    CLOCK("teacher", "لمّا العقرب الطويل على اثنعش منقول o'clock. القصير على ثمانية: eight o'clock.", 8, 0, "eight o'clock", dur=13),
    CLOCK("teacher", "لمّا الطويل على ثلاثة منقول quarter past يعني وربع: quarter past two.", 2, 15, "quarter past two", dur=15,
          stop=Q("The minute hand is on 3. It's …", ["quarter past", "half past"], 0, id="g3en1-clk-f2")),
    CLOCK("teacher", "وعلى ستّة منقول half past يعني ونصّ: half past nine.", 9, 30, "half past nine", dur=15),
    S("class", "girl", "وإذا العقرب الطويل على تسعة؟", p="girl:think"),
    CLOCK("teacher", "على تسعة منقول quarter to يعني إلّا ربع، لأنّه ضايل ربع ساعة للساعة الجاية: quarter to six.", 5, 45, "quarter to six", illa=True, dur=18,
          stop=Q("Minute hand on 9:", ["quarter to", "quarter past"], 0, id="g3en1-clk-f3")),
    CLOCK("teacher", "وعلى ثمانية منقول twenty to يعني إلّا عشرين: twenty to four.", 3, 40, "twenty to four", illa=True, dur=17),
    CARDS("teacher", "خلّينا نجمعهم: الطويل على 12 o'clock، على 3 quarter past، على 6 half past، على 9 quarter to، وعلى 8 twenty to.",
          [("🕛", "on 12", "o'clock"), ("🕒", "on 3", "quarter past"), ("🕡", "on 6", "half past"), ("🕘", "on 9", "quarter to"), ("🕗", "on 8", "twenty to")], cols=5,
          title="the minute hand", dur=18,
          stop=Q("quarter to five =", ["4:45", "5:15"], 0, id="g3en1-clk-f4")),
    CH("girl", "ليان وسامي سألوا بعض بالإنجليزي.",
       [("👧", "What time do you get up?", True), ("👦", "I get up at seven o'clock."), ("👧", "What time do you go to bed?", True), ("👦", "At half past eight.")], dur=16,
       stop=Q("What time do you get up?", ["I get up at seven o'clock.", "I get up in bed."], 0, id="g3en1-clk-ask")),
    S("class", "boy", "هلّق بعرف أقرأ ساعتي! It's quarter past ten. وقت الفرصة!", p="boy:cheer", cam="wide", card=("⌚", "quarter past ten")),
], practice=ep(add=[
    match("g3en1-clk-p1", "Match.", [("8:00", "eight o'clock"), ("2:15", "quarter past two"), ("9:30", "half past nine"), ("5:45", "quarter to six")]),
    tf("g3en1-clk-p2", "The short hand is the minute hand.", False),
]))


# ------------------------------------------------------------------ u5-03 months and seasons: «شجرةُ الفصولِ الأربعة»
# Layan draws one tree four times for the festival wall: the twelve months in order, the four seasons and their
# months (cold, flowers grow, hot, leaves fall), the seasons song; each twin chooses a favourite season.
F(T + "u5-03-seasons.json", "شجرةُ الفصولِ الأربعة", [
    S("home", "girl", "بابا، شوف رسمتي: نفس الشجرة أربع مرّات! كل مرّة بفصل.", p="girl:hold", cam="wide", card=("🌳", "the four-seasons tree")),
    S("home", "dad", "رسمة حلوة! بس قبل الفصول، خلّينا نعدّ أشهر السنة بالإنجليزي.", p="dad:cheer"),
    W("dad", "اثنعش شهر: January, February, March, April, May, June, July, August, September, October, November, December.",
      [("❄️", "January", "كانون الثاني"), ("⛄", "February", "شباط"), ("🌷", "March", "آذار"), ("🌸", "April", "نيسان"), ("🌼", "May", "أيّار"), ("☀️", "June", "حزيران"),
       ("🏖️", "July", "تمّوز"), ("🍉", "August", "آب"), ("🍂", "September", "أيلول"), ("🍁", "October", "تشرين الأوّل"), ("🌧️", "November", "تشرين الثاني"), ("🎄", "December", "كانون الأوّل")],
      title="twelve months", dur=32, set="home",
      stop=Q("What comes after August?", ["September", "July"], 0, id="g3en1-ssn-f1")),
    S("home", "boy", "يعني بالسنة twelve months! وكم فصل؟", p="boy:think",
      stop=Q("How many months are in a year?", ["twelve", "seven"], 0, id="g3en1-ssn-f5")),
    CARDS("dad", "أربع فصول: winter الشتا، كانون الأوّل وكانون الثاني وشباط، برد. spring الربيع، آذار ونيسان وأيّار، الورد بيطلع. summer الصيف، حزيران وتمّوز وآب، شوب. و autumn الخريف، أيلول وتشرين الأوّل وتشرين الثاني، الورق بيوقع.",
          [("❄️", "winter", "December, January, February: It's cold!"), ("🌸", "spring", "March, April, May: Flowers grow!"), ("☀️", "summer", "June, July, August: It's hot!"),
           ("🍂", "autumn", "September, October, November: Leaves fall.")], cols=4, title="the four seasons", dur=28, set="home",
          stop=Q("❄️ Winter is …", ["cold", "hot"], 0, id="g3en1-ssn-f2")),
    SN("teacher", "ويلّا نغنّي أغنية الفصول: Seasons, seasons, all year round!",
       [("Spring is here: March, April, May!", ["Spring"], "", "🌸"), ("Summer is hot: June, July, August.", ["Summer"], "", "☀️"),
        ("Autumn leaves fall: September, October, November.", ["Autumn"], "", "🍂"), ("Winter is cold: December, January, February.", ["Winter"], "", "❄️")],
       title="♪ seasons, seasons, all year round", dur=26,
       stop=Q("🍂 The leaves fall in …", ["autumn", "spring"], 0, id="g3en1-ssn-leaves")),
    SORT("girl", "ليان كتبت الأشهر تحت كل شجرة.",
         [("❄️", "winter"), ("🌸", "spring"), ("☀️", "summer"), ("🍂", "autumn")],
         [("❄️", "December", 0), ("⛄", "January", 0), ("🌷", "March", 1), ("🌸", "April", 1), ("☀️", "June", 2), ("🏖️", "July", 2), ("🍂", "September", 3), ("🍁", "October", 3)],
         title="the four-seasons tree", dur=22, set="home",
         stop=Q("🌸 March, April, May are in …", ["spring", "winter"], 0, id="g3en1-ssn-f3")),
    S("home", "boy", "أنا بحبّ summer: It's hot! ومنروح عالبحر بالعقبة.", p="boy:cheer", card=("☀️", "I like summer.")),
    S("home", "girl", "وأنا بحبّ spring: Flowers grow! Which season do you like, Dad?", p="girl:point"),
    S("home", "mom", "وأنا بحبّ autumn: Leaves fall، والجوّ حلو.", p="mom:cheer", card=("🍂", "I like autumn.")),
    S("home", "dad", "أنا بحبّ winter، والمطر عالشبّاك! In winter it's cold.", p="dad:cheer", cam="wide", card=("🌧️", "I like winter."),
      stop=Q("☀️ It's hot in …", ["summer", "winter"], 0, id="g3en1-ssn-f4")),
    S("class", "girl", "وعلّقنا الشجرة بلوحة المهرجان: four seasons, twelve months!", p="girl:cheer", cam="wide", card=("🌳", "four seasons, twelve months")),
], practice=ep(add=[
    order("g3en1-ssn-p1", "Put the months in order.", ["July", "August", "September", "October", "November", "December"]),
    tf("g3en1-ssn-p2", "December is in summer.", False),
]))


# ------------------------------------------------------------------ u5-04 Independence Day: «يومُ الخامسِ والعشرين من أيّار»
# The family celebrates Independence Day: Layan's paper-flag crafts, the parade with the band, the air show, mansaf
# and dessert with the family in the evening, then the fireworks; the class poem.
F(T + "u5-04-independence.json", "يومُ الخامسِ والعشرين من أيّار", [
    S("home", "dad", "اليوم خمسة وعشرين أيّار: Happy Independence Day, Jordan! كل عام والأردن بخير.", p="dad:cheer", cam="wide", card=("🇯🇴", "Happy Independence Day!")),
    S("home", "girl", "وأنا عملت أعلام من ورق وأشغال يدويّة: I made crafts!", p="girl:hold", card=("🧵", "crafts")),
    W("dad", "كلمات العيد: flag علم، fireworks ألعاب ناريّة، crafts أشغال يدويّة، parade استعراض، mansaf منسف، air show عرض طيران، band فرقة موسيقيّة، و dessert حلو.",
      [("🇯🇴", "flag", "علم"), ("🎆", "fireworks", "ألعابٌ ناريّة"), ("🧵", "crafts", "أشغالٌ يدويّة"), ("🥁", "parade", "استعراض"), ("🍲", "mansaf", "منسف"),
       ("✈️", "air show", "عرضٌ جوّيّ"), ("🎺", "band", "فرقةٌ موسيقيّة"), ("🍮", "dessert", "حلوى")], title="Independence Day", dur=26, set="home",
      stop=Q("🎺 What's this?", ["band", "parade"], 0, id="g3en1-ind-f1")),
    S("street", "dad", "يلّا عالشارع، الاستعراض بلّش!", p="dad:point", cam="wide"),
    S("street", "boy", "إجى الاستعراض! We wave the flag and watch the parade!", p="boy:cheer", card=("🇯🇴", "We wave the flag.")),
    S("street", "girl", "واسمعوا الفرقة! There's a band! وشوفوا السما: an air show!", p="girl:point", card=[("🎺", "a band"), ("✈️", "an air show")],
      stop=Q("What do we wave?", ["the flag", "the mansaf"], 0, id="g3en1-ind-f2")),
    SN("teacher", "هيك منحكي عن عيد الاستقلال بالإنجليزي.",
       [("On the twenty-fifth of May we celebrate Independence Day in Jordan.", ["twenty-fifth", "May"], "", "🇯🇴"),
        ("We wave the flag and watch the parade.", ["flag", "parade."], "نلوّحُ بالعلمِ ونشاهدُ الاستعراض.", "🥁"),
        ("There's a band and an air show.", ["band", "air", "show."], "هناك فرقةٌ موسيقيّةٌ وعرضٌ جوّيّ.", "✈️")], dur=20,
       stop=Q("When is Independence Day in Jordan?", ["the twenty-fifth of May", "the first of January"], 0, id="g3en1-ind-date")),
    S("home", "mom", "بالمسا العيلة كلّها مجتمعة: In the evening, we eat mansaf and dessert with our family.", p="mom:hold", cam="wide", card=[("🍲", "mansaf"), ("🍮", "dessert")],
      stop=Q("What do they eat?", ["mansaf and dessert", "pizza"], 0, id="g3en1-ind-eat")),
    night(S("street", "dad", "Then we watch the fireworks! شوفوا السما كيف بتلمع!", p="dad:point", cam="wide", card=("🎆", "fireworks")), "dark"),
    night(S("street", "boy", "Fireworks sparkle in the sky! واو!", p="boy:cheer"), "dark"),
    SN("teacher", "وأنشودة صفّنا عن عيد الاستقلال، قولوها معي.",
       [("Red, green, white and black, our flag is high.", ["flag"], "أحمرُ وأخضرُ وأبيضُ وأسود، علمُنا عالٍ.", "🇯🇴"), ("Fireworks sparkle in the sky.", ["Fireworks"], "الألعابُ الناريّةُ تتلألأُ في السماء.", "🎆"),
        ("We sing, we dance, we clap and play.", ["sing,", "dance,", "clap"], "نغنّي، نرقص، نصفّقُ ونلعب.", "👏"), ("Happy Independence Day!", ["Happy"], "عيدُ استقلالٍ سعيد!", "🎉")],
       title="our poem", dur=22,
       stop=Q("🎆 When do they watch the fireworks?", ["in the evening", "in the morning"], 0, id="g3en1-ind-evening")),
    night(S("home", "girl", "Happy Independence Day! وبكرا برسم الألعاب الناريّة.", p="girl:cheer", cam="wide", card=("🎆", "Happy Independence Day!")), "dark"),
], practice=ep(add=[
    match("g3en1-ind-p1", "Match.", [("🎆", "fireworks"), ("🥁", "parade"), ("🍲", "mansaf"), ("🎺", "band")]),
    tf("g3en1-ind-p2", "Our flag is red, green, white and black.", True),
]))
