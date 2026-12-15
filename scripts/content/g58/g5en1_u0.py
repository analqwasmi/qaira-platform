"""Grade 5 English (Jordan Team Together), semester 1 · Welcome back (Pupil's Book pp 4–7).
Lesson 1 (book lessons 1 and 3): free-time activities, a weekly planner (What does … do on …?), describing appearance
(curly/straight/long/short/dark/fair hair, a beard, a moustache), the family poem, write a poem.
Lesson 2 (book lesson 2): present simple with before / after / when.
The book's comic is retold with QAIRA's own characters; every word, structure and task of the pages is covered."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from en import *

B = Book(5, "english", 1, lang="en")
B.unit(0, "Welcome back")

# ------------------------------------------------------------------------------------------------ lesson 1
L = B.lesson(1, "u0-01-free-time-looks", "Welcome back: free time and how people look", "4–5, 7",
             "Free-time activities (play football, play basketball, go swimming, Science Club, visit Granny, tennis lesson); a back-to-school story retold (a new boy from America with short, curly, fair hair; Science Club on Tuesdays; Granny visits on Wednesdays; a tennis lesson after dinner); "
             "read and complete sentences about the story; act out the story; a weekly planner: What does Katy do on Sundays? On Sundays Katy plays football; describe a person to a partner (He has brown hair, and he's having a tennis lesson. That boy!); "
             "appearance (curly hair, straight hair, dark hair, fair hair, long hair, short hair, a beard, a moustache); other adjectives to describe people; the poem «My family's unusual» (tall, a beard, straight hair, short, long dark curly hair, a moustache, fair hair); describe a person from the poem, your partner guesses; always say long/short first; write a poem about your family.",
             ["Talks about free-time activities and a weekly routine with the present simple (What does … do on …?)", "Describes people's appearance in the right word order (long, dark, curly hair; a beard; a moustache)", "Reads a short poem and writes a poem about their own family"])
L.big("صديقٌ جديدٌ في الصفّ، ولا تعرفُ اسمَه بعد… كيف تصفُه بالإنجليزيّة لصديقك حتّى يعرفَه من بين ثلاثين طالباً؟", "amman-skyline")
L.trial("Try first: how much do you remember from Grade 4?", [
    QC("Which one is a free-time activity?", ["play football", "a moustache", "curly"], 0),
    QC("Choose the right order:", ["She's got long, dark hair.", "She's got dark, long hair.", "She's got hair long dark."], 0),
])
L.film("Back at school", [
    H("أهلاً بعودتكم! في هذا الدرسِ نتحدّثُ بالإنجليزيّةِ عن أنشطةِ وقتِ الفراغ، وعن جدولِ الأسبوع، ثمّ نتعلّمُ كيفَ نصفُ شكلَ الناس: الشعرَ واللحيةَ والشارب.", "Welcome back", kick="Welcome", sub="Free time · appearance"),
    TALE("أوّلُ يومٍ بعدَ العطلة: سلمى سعيدةٌ بالعودة، وتقول: It was great to be back at school! وفي الصفِّ طالبٌ جديد: He's called Charlie. He's American and he's got short, curly, fair hair.",
         "school", [("🏫", 450, 420, "glow", 1.5), ("👧", 850, 560, "bounce", 1.1), ("👦", 1100, 560, "walk", 1.1)], cap="A new boy",
         stop=QC("What does the new boy look like?", ["short, curly, fair hair", "long, straight, dark hair", "a beard"], 0)),
    WORDS("أنشطةُ وقتِ الفراغ: play football، play basketball، go swimming، Science Club، visit Granny، tennis lesson. لاحظ: play مع الألعاب، وgo مع السباحة، وvisit مع الأشخاص.",
          [("⚽", "play football", "يلعبُ كرةَ القدم"), ("🏀", "play basketball", "يلعبُ كرةَ السلّة"), ("🏊", "go swimming", "يذهبُ للسباحة"), ("🔬", "Science Club", "نادي العلوم"), ("👵", "visit Granny", "يزورُ الجدّة"), ("🎾", "tennis lesson", "درسُ تنس")], title="Free-time activities"),
    CHAT("ثمّ يتّفقُ الأصدقاءُ على موعد: When can we meet? After dinner? لا، عند سلمى درسُ تنس. What about Tuesday? لا، عمر يذهبُ إلى نادي العلومِ أيّامَ الثلاثاء. وفي الأربعاءِ تزورُهم الجدّة.",
         [("👦", "Can we meet after dinner tonight?"), ("👧", "No, after we have dinner, I've got a tennis lesson.", True), ("👦", "What about Tuesday?"), ("🧑", "No, I go to Science Club on Tuesdays.", True), ("👧", "And on Wednesdays, Granny comes to visit!", True)], title="When can we meet?",
         stop=QC("When does Omar go to Science Club?", ["on Tuesdays", "on Sundays", "after dinner"], 0)),
    I("هذا جدولُ أسبوعِ كاتي. نسألُ بـ What does Katy do on Sundays? ونجيب: On Sundays Katy plays football. انتبهْ إلى حرفِ s في plays: مع he وshe وKaty يأخذُ الفعلُ s.", "tt",
      days=["Sun", "Mon", "Tue", "Wed", "Thu"], times=["after school"], cells=[dict(d=0, t=0, e="⚽", s="football"), dict(d=1, t=0, e="🎨", s="Art Club"), dict(d=2, t=0, e="🏊", s="swimming"), dict(d=3, t=0, e="🔬", s="Science Club"), dict(d=4, t=0, e="👵", s="Granny")],
      hl=[0, 0], on="On Sundays", at="Katy plays football.", title="Weekly planner"),
    SENT("نسألُ ونجيب: What does Katy do on Sundays? On Sundays Katy plays football. What do Millie and Katy do on Thursdays? They visit Granny.",
         [("What does Katy do on Sundays?", ["does", "do"], "ماذا تفعلُ كاتي أيّامَ الأحد؟", "❓"), ("On Sundays Katy plays football.", ["plays"], "أيّامَ الأحدِ تلعبُ كاتي كرةَ القدم.", "⚽"), ("On Thursdays they visit Granny.", ["visit"], "أيّامَ الخميسِ يزورونَ الجدّة.", "👵")], title="Ask and answer",
         stop=QC("On Mondays Katy ___ to Art Club.", ["goes", "go", "going"], 0)),
    WORDS("والآن وصفُ الشكل: curly hair شعرٌ مجعّد، straight hair شعرٌ ناعم، dark hair شعرٌ داكن، fair hair شعرٌ أشقر، long hair طويل، short hair قصير، a beard لحية، a moustache شارب.",
          [("👩‍🦱", "curly hair", "شعرٌ مجعّد"), ("👱‍♀️", "straight hair", "شعرٌ ناعم"), ("🧑🏽", "dark hair", "شعرٌ داكن"), ("👱", "fair hair", "شعرٌ أشقر"), ("👩", "long hair", "شعرٌ طويل"), ("👦", "short hair", "شعرٌ قصير"), ("🧔", "a beard", "لحية"), ("👨", "a moustache", "شارب")], title="Appearance"),
    SENT("قاعدةُ الترتيب: When you talk about hair, always say long or short first. نقولُ الطولَ أوّلاً، ثمّ اللون، ثمّ النوع: She's got long, dark, curly hair. ولا نقول: dark, long hair.",
         [("She's got long, dark, curly hair.", ["long", "dark", "curly"], "طول ← لون ← نوع", "👩‍🦱"), ("He's got short, fair hair.", ["short", "fair"], "شعرُه قصيرٌ أشقر", "👱"), ("He's got a beard and his hair is straight.", ["a beard", "straight"], "له لحية، وشعرُه ناعم", "🧔")], title="Long or short first!",
         stop=QC("Which is right?", ["She's got long, curly hair.", "She's got curly, long hair."], 0)),
    EPAGE("قصيدةُ العائلةِ الغريبة: نقرؤها ونبحثُ عن كلماتِ الوصف.", ["My family's unusual. We don't look the same!", "We all look very different, and I think it's great!", "This is my dad, he's very tall! He's got a beard, his hair is straight.", "This is my mum, she's rather short! She's only one metre fifty-eight.",
         "I'm Manal, I'm very tall! I've got long, dark, curly hair.", "This is my brother, his name is Jaber. He's got a moustache and his hair is fair."], title="My family's unusual", hl=["tall", "beard", "straight", "short", "long", "dark", "curly", "moustache", "fair"]),
])
L.life("مين هو؟", [
    S("class", "girl", "في واحد جديد بالصف! He's got short, curly, fair hair.", p="girl:happy", card=("👦", "short, curly, fair hair")),
    S("class", "boy", "إسّا بتقصدي اللي قاعد جنب الشبّاك؟ He's wearing glasses?", p="boy:think", card=("👓", "glasses?")),
    S("class", "girl", "لا، اللي شعره long? لا! short and curly. شوف الترتيب: الطول أوّل.", card=("📏", "long/short first")),
    S("class", "boy", "آه عرفته! He's from America. What does he do on Tuesdays?", card=("🔬", "on Tuesdays")),
    S("class", "girl", "He goes to Science Club, زيّك بالزبط!", stop=QC("What does the new boy do on Tuesdays?", ["He goes to Science Club.", "He plays tennis.", "He visits Granny."], 0)),
    CAREER("teacher", "مين بيوصف الناس بدقّة بشغله؟ رسّام الوجوه بالشرطة: بيرسم الشخص من وصف الشهود: long, dark hair, a beard…", "courtroom", "رسّامُ الوجوه"),
])
L.level(1, [
    "Read about the story and choose the missing words.",
    QF("Choose:", "Salma is happy after her first day back at ___.", ["school", "home", "the park"], 0),
    QF("Choose:", "There's a new ___ in Salma's class.", ["boy", "teacher", "dog"], 0),
    QF("Choose:", "He's from ___.", ["America", "Jordan", "China"], 0),
    QF("Choose:", "On Tuesdays, Omar goes to ___.", ["Science Club", "a tennis lesson", "Granny's house"], 0),
    QF("Choose:", "On Wednesdays, Granny comes to ___.", ["visit", "swim", "cook"], 0),
    QM("Match the words and the pictures.", [("⚽", "play football"), ("🏀", "play basketball"), ("🏊", "go swimming"), ("🎾", "tennis lesson"), ("🔬", "Science Club"), ("👵", "visit Granny")]),
    QM("Match.", [("👩‍🦱", "curly hair"), ("👱‍♀️", "straight hair"), ("🧔", "a beard"), ("👨", "a moustache"), ("👦", "short hair"), ("👩", "long hair")]),
])
L.level(2, [
    "Look at the weekly planner: Sunday: Katy, play football · Monday: Katy, go to Art Club; Millie, play basketball · Tuesday: Millie and Katy, have a swimming lesson · Wednesday: Millie, go to Science Club · Thursday: Millie and Katy, visit Granny.",
    QC("What does Katy do on Sundays?", ["On Sundays Katy plays football.", "On Sundays Katy play football.", "On Sundays Katy goes swimming."], 0),
    QC("What does Millie do on Mondays?", ["She plays basketball.", "She goes to Art Club.", "She visits Granny."], 0),
    QC("What do Millie and Katy do on Tuesdays?", ["They have a swimming lesson.", "They has a swimming lesson.", "They play football."], 0),
    QC("Who goes to Science Club on Wednesdays?", ["Millie", "Katy", "Granny"], 0),
    QO("Put the words in order.", ["She's", "got", "long,", "dark,", "curly", "hair."]),
    QBINS("Long/short first! Which sentences are right?", [("Right", "✅"), ("Wrong", "❌")],
          [("He's got short, fair hair.", 0), ("She's got long, straight hair.", 0), ("He's got fair, short hair.", 1), ("She's got curly, long hair.", 1)]),
    QBINS("Read the poem «My family's unusual». Who is it?", [("Dad", "👨"), ("Mum", "👩"), ("Manal", "👧"), ("Jaber", "👦")],
          [("very tall, a beard, straight hair", 0), ("rather short, one metre fifty-eight", 1), ("very tall, long, dark, curly hair", 2), ("a moustache, fair hair", 3)]),
    QSAY("Describe a person to your partner. Say it aloud:", [("🎾", "He has brown hair, and he's having a tennis lesson."), ("👩‍🦱", "She's got long, dark, curly hair."), ("🧔", "He's got a beard and his hair is straight.")]),
])
L.level(3, [
    QWRITE("How many other adjectives to describe people do you know? Write five.", ["five adjectives", "spelled correctly"], min=5,
           model="tall, short, young, old, slim, friendly, kind"),
    QWRITE("Write a poem about your family (four lines or more). Use: tall/short, long/short hair, curly/straight, dark/fair, a beard, a moustache.", ["four lines or more", "long/short first", "capital letters and full stops"], min=20,
           checks=[("hair", r"hair"), ("has got / 's got", r"(has|'s|’s|have|'ve) got")], start="My family's unusual.\n",
           model="My family's unusual.\nMy dad is very tall, he's got a beard.\nMy mum has got long, straight, dark hair.\nMy sister is short, her hair is curly and fair.\nWe don't look the same, and I think it's great!"),
])
L.quiz([
    QC("go ___", ["swimming", "football", "basketball"], 0),
    QC("What does she ___ on Fridays?", ["do", "does", "doing"], 0),
    QC("The right order:", ["short, fair hair", "fair, short hair"], 0),
    QC("Hair on a man's top lip is:", ["a moustache", "a beard", "curly"], 0),
])
L.save()

# ------------------------------------------------------------------------------------------------ lesson 2
L = B.lesson(2, "u0-02-before-after-when", "Grammar: before, after and when", "6",
             "Look back: tick the sentence in the picture (I go to Science Club on Tuesdays. / No, after we have dinner, I've got a tennis lesson. / What are you doing, Bo?); listen and repeat: I have a shower before I go to school. When Jameela gets home, she plays with her cat. After Raed and his family have dinner, they watch TV; "
             "look and circle the correct word (before/after/when): After I go swimming, I have a shower; After I do my homework, I watch TV; When we get home from school, we have a sandwich; Dad always makes dinner before Granny arrives; in pairs, read, ask and answer: What do you do before you go to school? when you get home? after you have dinner? when your parents get home from work? (Before I go to school, I brush my hair.)",
             ["Uses before, after and when to join two actions in the present simple", "Orders daily actions in time and puts the comma after the first part", "Asks and answers about their own daily routine"])
L.big("أنتَ تفعلُ عشراتِ الأشياءِ كلَّ يوم بترتيبٍ ثابت. كلمةٌ صغيرةٌ واحدة تخبرُ السامعَ أيُّها أوّلاً: before أم after أم when؟", "alarm-clock")
L.trial("Try first:", [
    QC("I have a shower ___ I go to school. (first the shower)", ["before", "after"], 0),
])
L.film("First, then", [
    H("في هذا الدرسِ نربطُ بين فعلين بثلاثِ كلمات: before قبل، وafter بعد، وwhen عندما. ونتحدّثُ بها عن يومنا.", "before · after · when", kick="Grammar", sub="the present simple"),
    SENT("before قبل: I have a shower before I go to school. الحمّامُ أوّلاً، ثمّ المدرسة. when عندما: When Jameela gets home, she plays with her cat. after بعد: After Raed and his family have dinner, they watch TV.",
         [("I have a shower before I go to school.", ["before"], "أستحمُّ قبلَ أن أذهبَ إلى المدرسة.", "🚿"), ("When Jameela gets home, she plays with her cat.", ["When"], "عندما تصلُ جميلةُ البيت، تلعبُ مع قطّتها.", "🐱"), ("After Raed and his family have dinner, they watch TV.", ["After"], "بعدَ أن يتعشّى رائدٌ وعائلتُه، يشاهدونَ التلفاز.", "📺")], title="before · when · after"),
    FLOW("نرتّبُ الحدثين على خطِّ الزمن: الأوّلُ ثمّ الثاني. with after: الحدثُ الذي بعدها هو الأوّل. with before: الحدثُ الذي بعدها هو الثاني.",
         [("I go swimming", "🏊"), ("I have a shower", "🚿")], title="After I go swimming, I have a shower.", dur=18,
         stop=QC("After I go swimming, I have a shower. What comes first?", ["swimming", "the shower"], 0)),
    SENT("انتبهْ إلى الفاصلة: إذا بدأنا الجملةَ بـ When أو After أو Before نضعُ فاصلةً بعدَ الجزءِ الأوّل: When we get home from school, we have a sandwich. وإذا جاءت في الوسط فلا فاصلة: Dad always makes dinner before Granny arrives.",
         [("When we get home from school, we have a sandwich.", ["When", ","], "فاصلة بعد الجزء الأوّل", "🥪"), ("Dad always makes dinner before Granny arrives.", ["before"], "في الوسط: بلا فاصلة", "🍲")], title="The comma",
         stop=QC("Which sentence is right?", ["After I do my homework, I watch TV.", "After I do my homework I, watch TV."], 0)),
    CHAT("ونسألُ زميلَنا عن يومه: What do you do before you go to school? Before I go to school, I brush my hair.",
         [("👦", "What do you do before you go to school?"), ("👧", "Before I go to school, I brush my hair.", True), ("👦", "What do you do when you get home?"), ("👧", "When I get home, I have lunch.", True)], title="Ask and answer"),
])
L.life("روتين الصبح", [
    S("home", "boy", "ماما، I brush my teeth after I have breakfast، صح؟", p="boy:think", card=("🪥", "after breakfast")),
    S("home", "mom", "صح! بس قبل ما تطلع: before you go to school, put on your shoes!", card=("👟", "before you go")),
    S("home", "girl", "وأنا when I get home, I do my homework أوّل إشي.", p="girl:point", card=("📚", "when I get home")),
    S("home", "dad", "وبعدها؟ After you do your homework…", card=("📺", "after homework")),
    S("home", "girl", "…I watch TV!", stop=QC("When does Salma do her homework?", ["when she gets home", "before breakfast", "after she watches TV"], 0)),
    CAREER("teacher", "مين بيرتّب الأحداث بشغله؟ منظّم المواعيد بالمستشفى: before the operation, after the test…", "stethoscope", "منظّمُ المواعيد"),
])
L.level(1, [
    "Look back! Which sentences are from the back-to-school story?",
    QBINS("Tick the sentences from the story.", [("In the story", "✅"), ("Not in the story", "")],
          [("I go to Science Club on Tuesdays.", 0), ("No, after we have dinner, I've got a tennis lesson.", 0), ("I go to the cinema on Fridays.", 1)]),
    "Look and circle the correct word.",
    QF("Choose:", "___ I go swimming, I have a shower.", ["After", "Before", "When"], 0),
    QF("Choose:", "___ I do my homework, I watch TV.", ["After", "Before", "When"], 0),
    QF("Choose:", "___ we get home from school, we have a sandwich.", ["When", "Before", "After"], 0),
    QF("Choose:", "Dad always makes dinner ___ Granny arrives.", ["before", "after", "when"], 0),
])
L.level(2, [
    QO("Put the words in order.", ["When", "Jameela", "gets", "home,", "she", "plays", "with", "her", "cat."]),
    QO("Put the words in order.", ["I", "have", "a", "shower", "before", "I", "go", "to", "school."]),
    QC("After Raed and his family have dinner, they ___ TV.", ["watch", "watches", "watching"], 0),
    QC("When she ___ home, she plays with her cat.", ["gets", "get", "getting"], 0),
    QSAY("Answer the questions about you. Say it aloud:", [("🏫", "Before I go to school, I brush my hair."), ("🏠", "When I get home, I have lunch."), ("🍽️", "After I have dinner, I read a book.")]),
])
L.level(3, [
    QWRITE("In pairs, read, ask and answer. Write your answers: What do you do before you go to school? When you get home? After you have dinner? When your parents get home from work?", ["four answers", "before / when / after", "a comma after the first part"], min=25,
           checks=[("before", r"[Bb]efore"), ("when", r"[Ww]hen"), ("after", r"[Aa]fter")],
           model="Before I go to school, I brush my hair.\nWhen I get home, I have lunch.\nAfter I have dinner, I read a book.\nWhen my parents get home from work, we have tea together."),
])
L.quiz([
    QC("I wash my hands ___ I eat. (first I wash)", ["before", "after"], 0),
    QC("___ I get up, I have breakfast.", ["After", "Before"], 0),
    QC("When he ___ home, he plays football.", ["gets", "get"], 0),
])
L.save()
