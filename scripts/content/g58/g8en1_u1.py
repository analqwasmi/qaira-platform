"""Grade 8 English (Jordan High Note), semester 1 · Unit 1 «The things we do» (Student's Book pp 4–13).
1A Vocabulary and grammar: daily routines around the world, Present Simple affirmative and negative, he/she/it spelling, collocations with do/get/go/go to/have, the sounds of -s.
2A Vocabulary: free-time activities and how often (once/twice/three times a week …), Fawzi's diary.
3A Grammar: adverbs of frequency (never … always) and their position, Present Simple questions and short answers.
4A Reading and vocabulary: «Stereotypes! Are they true?», reading for the main idea, phrasal verbs get back / look up / stay in / put on.
5A Speaking: likes and dislikes (love, like, enjoy, quite like, don't mind, don't like, can't stand, hate + -ing).
6A Listening and vocabulary: a personal podcast about Saturdays, dictation, verbs with prepositions.
7A Writing: a personal profile in three paragraphs, linking words and/but/so/because."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from en import *
from sci import LEVELS, DEF

B = Book(8, "english", 1, lang="en")
B.unit(1, "The things we do")

# ------------------------------------------------------------------------------------------------ 1A
L = B.lesson(1, "u1-01-routines-present-simple", "Vocabulary and Grammar: different routines", "4–5",
             "Unit opener «Different routines»: four posts from teenagers around the world (Lan-Fen in China does exercise with 5,000 students before school; Yuna in Japan gets up at 6 a.m., has school until 5 p.m. and extra lessons, gets home at 9 p.m. and then does homework; Luis in Spain has dinner at 9.30 p.m.; Aiden in the USA has no school at the weekend and plays chess with his dad) and the Jordanian replies (Alia, Maha, Rakan, Sami); which post is about free time, a meal, a morning activity, a typical school day; "
             "Present Simple for regular activities (a) and facts (b): I go out with my friends on Saturdays; They don't have lessons on Sundays; My cousin lives in the UK; He doesn't go to my school; spelling for he/she/it: lives, plays, watches (-o, -ch, -sh, -s, -x + -es), studies (consonant + y → -ies); choose the correct verbs about the posts; collocations: go to school/work/bed, do exercise/homework/housework, have a shower/lessons/breakfast/lunch/dinner, go home/out with friends/shopping, get home/dressed/up; pronunciation of -s: /s/ starts, eats, likes; /z/ plays, goes, lives, studies; /ɪz/ teaches, watches; speaking: what do you usually do on Saturdays?",
             ["Uses the Present Simple affirmative and negative for regular activities and facts", "Spells he/she/it forms correctly (-s, -es, -ies) and says the three sounds of -s", "Uses daily-routine collocations with do, get, go, go to and have"])
L.big("طالبٌ في اليابان يعودُ إلى بيتِه التاسعةَ ليلاً، وطالبٌ في إسبانيا يتعشّى التاسعةَ والنصف… كيف يبدو يومُك أنت؟ وكيف تحكيه بالإنجليزيّة؟", "amman-skyline", emoji="⏰")
L.trial("Try first:", [
    QC("My mum ___ to work at 7.30 a.m.", ["goes", "go", "going"], 0),
    QC("They ___ lessons on Sundays.", ["don't have", "doesn't have", "not have"], 0),
])
L.film("Different routines", [
    H("الوحدةُ الأولى: The things we do، أي الأشياءُ التي نفعلُها كلَّ يوم. نقرأُ منشوراتٍ لطلّابٍ من حولِ العالم، ونتعلّمُ الزمنَ الذي نحكي به الروتين: المضارعَ البسيط، Present Simple.", "The things we do", kick="Unit 1", sub="Different routines"),
    EPAGE("المنشورُ الأوّل من الصين: لان فِن تمارسُ الرياضةَ مع كلِّ طلّابِ مدرستِها قبلَ الدروس، وعددُهم خمسةُ آلاف! وتردُّ عليها عاليا من الأردن: في مدرستي ستّمئةُ طالبٍ فقط.",
          ["Lan-Fen (China): At my school, we do exercise before lessons.", "All the students do it together, and there are 5,000 of us!", "Alia (Jordan): Wow! My school has only 600 students."], title="A · China", hl=["do exercise", "before lessons"]),
    EPAGE("ومن اليابان: يونا تستيقظُ السادسةَ صباحاً، وتبقى في المدرسةِ حتّى الخامسة، ثمّ عندَها دروسٌ إضافيّة، فتصلُ البيتَ التاسعةَ ليلاً، ثمّ تكتبُ واجباتِها! وتعلّقُ مها: That's a LONG day!",
          ["Yuna (Japan): I get up at 6 a.m. and I have school until 5 p.m.", "Then I have extra lessons. I get home at 9 p.m. and then I do my homework.", "Maha: That's a LONG day!"], title="B · Japan", hl=["get up", "get home", "do my homework"]),
    EPAGE("ومن إسبانيا: لويس يتعشّى التاسعةَ والنصفَ ليلاً. ويردُّ راكان من الأردن: نحن نأكلُ نحوَ السابعة، أو الثامنةَ في العطلة، وأنامُ في العاشرة.",
          ["Luis (Spain): We usually have dinner at 9.30 p.m.", "Rakan (Jordan): We eat at about 7 p.m., or 8 p.m. at the weekend. I go to bed at 10!"], title="C · Spain", hl=["have dinner", "go to bed"]),
    EPAGE("ومن أمريكا: إيدن ليس عندَه مدرسةٌ يومَي السبتِ والأحد، فيلعبُ الشطرنجَ مع أبيه، وواجباتُه قليلةٌ يومَ الجمعة. ويردُّ سامي من الأردن.",
          ["Aiden (USA): We don't have school on Saturdays and Sundays.", "I play chess with my dad at the weekend.", "We don't get much homework on Fridays."], title="D · The USA", hl=["don't have", "play chess"],
          stop=QC("Which post is about free time?", ["D · Aiden", "A · Lan-Fen", "C · Luis"], 0)),
    SP("متى نستعملُ المضارعَ البسيط؟ لشيئين: نشاطٍ يتكرّرُ بانتظام، مثل: أخرجُ مع أصدقائي أيّامَ السبت، ولحقيقةٍ ثابتة، مثل: ابنُ عمّي يعيشُ في بريطانيا.",
       ("a · regular activity", ["I go out with my friends on Saturdays.", "We get up at 10 a.m. at weekends.", "They don't have lessons on Sundays."]),
       ("b · fact", ["My cousin lives in the UK.", "My mum goes to work at 7.30 a.m.", "He doesn't go to my school."]), title="Present Simple",
       stop=QC("«My cousin lives in the UK.» This is …", ["a fact", "a regular activity"], 0)),
    SENT("في النفي نضعُ don't قبلَ الفعل مع I وyou وwe وthey، ونضعُ doesn't مع he وshe وit، ويرجعُ الفعلُ بلا s.",
         [("They don't have lessons on Sundays.", ["don't have"], "ليس عندَهم دروسٌ يومَ الأحد", "🚫"), ("He doesn't go to my school.", ["doesn't go"], "لا يذهبُ إلى مدرستي", "🏫"), ("Yuna doesn't start school at 6.", ["doesn't start"], "يونا لا تبدأُ المدرسةَ السادسة", "🇯🇵")], title="don't / doesn't",
         stop=QC("She ___ to my school.", ["doesn't go", "doesn't goes", "don't go"], 0)),
    VFORM("ومع he وshe وit نضيفُ s للفعلِ المثبت. وفي التهجئةِ ثلاثُ حالات: نضيفُ s فقط، أو es بعدَ o وch وsh وs وx، أو نحوّلُ y إلى ies إذا سبقَها حرفٌ ساكن.",
          [("live", "lives", "🏠", "/+s/"), ("play", "plays", "♟️", "/+s/"), ("go", "goes", "🚶", "/+es/"), ("watch", "watches", "📺", "/+es/"), ("finish", "finishes", "🏁", "/+es/"), ("study", "studies", "📚", "/y → ies/")], title="he / she / it",
          stop=QC("He ___ English every day.", ["studies", "studys", "studyes"], 0)),
    WORDS("كلماتٌ تأتي معاً، أي collocations: نقولُ do للتمارينِ والواجبات، وhave للوجباتِ والدروسِ والاستحمام، وget للاستيقاظِ واللبسِ والوصول، وgo لما نذهبُ إليه.",
          [("💪", "do exercise / homework / housework", "يتمرّن / يكتبُ واجبَه / أعمالُ البيت"), ("🍳", "have breakfast / lunch / dinner", "يتناولُ الفطور / الغداء / العشاء"), ("🚿", "have a shower / lessons", "يستحمّ / عندَه دروس"), ("⏰", "get up / dressed / home", "يستيقظ / يلبس / يصلُ البيت"), ("🏫", "go to school / work / bed", "يذهبُ إلى المدرسة / العمل / النوم"), ("🛍️", "go home / out with friends / shopping", "يعودُ إلى البيت / يخرج / يتسوّق")], title="Collocations",
          stop=QC("I ___ dressed at 7 a.m.", ["get", "do", "have"], 0)),
    SENT("انتبهْ: نقولُ go to school وgo to bed، لكنّنا نقولُ go home بلا to، وget home بلا to أيضاً.",
         [("I go to school at 7.", ["go to school"], None, "🏫"), ("I go home at 2.", ["go home"], "بلا to", "🏠"), ("I get home at 2.30.", ["get home"], "أصلُ البيت", "🚪")], title="go to … / go home"),
    VFORM("وللصوتِ في آخرِ الفعلِ ثلاثةُ أشكال: صوتُ s بعدَ t وk، مثل starts، وصوتُ z بعدَ الأصواتِ المجهورة، مثل plays، وصوتُ iz بعدَ ch وsh، مثل watches.",
          [("starts", "/s/", "🔈"), ("eats", "/s/", "🍽️"), ("likes", "/s/", "👍"), ("plays", "/z/", "♟️"), ("goes", "/z/", "🚶"), ("lives", "/z/", "🏠"), ("studies", "/z/", "📚"), ("teaches", "/ɪz/", "👩‍🏫"), ("watches", "/ɪz/", "📺")], title="-s: /s/ /z/ /ɪz/"),
])
L.life("يوم السبت عندكم", [
    S("class", "teacher", "What do you usually do on Saturdays? احكولي بالإنجليزي.", card=("📅", "on Saturdays")),
    S("class", "boy", "I get up at 9, I have breakfast with my family, and I go out with my friends.", p="boy:happy", card=("🍳", "have breakfast")),
    S("class", "girl", "أنا بنام لمتأخر… I get up at 10! وبعدين I do my homework.", card=("⏰", "get up at 10")),
    S("class", "teacher", "وأخوكِ؟ صار he… لازم نزيد s: He plays football.", card=("➕", "he plays")),
    S("class", "girl", "My brother doesn't do homework on Saturdays. He watches TV!", stop=QC("My brother ___ TV on Saturdays.", ["watches", "watch", "watchs"], 0)),
    CAREER("teacher", "مين بيكتب جدول يوم كامل بشغله؟ مضيفة الطيران بتحكي: I get up at 4 a.m. and I go to the airport.", "amman-airport", "طاقمُ الطائرة"),
])
L.level(1, [
    "Which post is it? A Lan-Fen · B Yuna · C Luis · D Aiden",
    QM("Match the post and its topic.", [("D · Aiden", "free time"), ("C · Luis", "a meal"), ("A · Lan-Fen", "a morning activity"), ("B · Yuna", "a typical school day")]),
    QBINS("Regular activity (a) or fact (b)?", [("a · regular activity", "🔁"), ("b · fact", "📌")],
          [("I go out with my friends on Saturdays.", 0), ("We get up at 10 a.m. at weekends.", 0), ("They don't have lessons on Sundays.", 0), ("My cousin lives in the UK.", 1), ("He doesn't go to my school.", 1)]),
    QM("Write the he/she/it form.", [("live", "lives"), ("play", "plays"), ("watch", "watches"), ("go", "goes"), ("study", "studies"), ("finish", "finishes")]),
])
L.level(2, [
    "Choose the correct verbs.",
    QF("Choose:", "Lan-Fen ___ to a very big school.", ["goes", "doesn't go"], 0),
    QF("Choose:", "Yuna ___ school at 6 a.m.", ["doesn't start", "starts"], 0),
    QF("Choose:", "Rakan ___ dinner at about 7 p.m.", ["has", "doesn't have"], 0),
    QF("Choose:", "Aiden ___ chess at the weekend.", ["plays", "doesn't play"], 0),
    QBINS("do, get, go, go to or have?", [("do", ""), ("get", ""), ("go", ""), ("go to", ""), ("have", "")],
          [("exercise", 0), ("housework", 0), ("dressed", 1), ("up", 1), ("shopping", 2), ("home", 2), ("bed", 3), ("work", 3), ("a shower", 4), ("lunch", 4)]),
    QBINS("How do you say the -s?", [("/s/", ""), ("/z/", ""), ("/ɪz/", "")], [("starts", 0), ("eats", 0), ("likes", 0), ("plays", 1), ("goes", 1), ("lives", 1), ("studies", 1), ("teaches", 2), ("watches", 2)]),
    QERR("One sentence has a mistake. Find it and fix it.", ["My cousin lives in the UK.", "My sister don't go to my school.", "We get up at 10 a.m. at weekends."], 1,
         ["My sister doesn't go to my school.", "My sister doesn't goes to my school.", "My sister not go to my school."], 0, why="With he/she/it we use doesn't + the verb without -s."),
])
L.level(3, [
    QWRITE("What do you usually do on Saturdays? Write about your day. Use do, get, go, go to and have.", ["get up", "have breakfast", "go out / go shopping", "a negative sentence"], min=30,
           checks=[("get", r"\bget\b"), ("have", r"\bhave\b"), ("a negative (don't)", r"\bdon'?t\b")],
           model="On Saturdays, I get up at 9 a.m. I have breakfast with my family. Then I do my homework. In the afternoon, I go out with my friends or I go shopping with my mum. I don't go to bed early. I usually go to bed at 11."),
    QWRITE("Write three sentences about a person in your family. Use he or she.", ["he/she + verb-s", "a fact", "a negative with doesn't"], min=18, checks=[("doesn't", r"doesn'?t")],
           model="My dad works in a hospital. He gets up at 6 a.m. He doesn't have lunch at home."),
])
L.quiz([QC("He ___ his homework after dinner.", ["does", "do", "dos"], 0), QC("Which verb ends in /ɪz/?", ["watches", "plays", "likes"], 0), QC("We ___ home at 2.30.", ["get", "do", "have"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 2A
L = B.lesson(2, "u1-02-free-time-frequency", "Vocabulary: free-time activities and how often", "6",
             "Free-time activities: hang out with friends, go shopping, play computer games, go to a friend's house, listen to music, read books, go to the library, play games on your mobile phone, play sport, write a blog, go to the park, watch TV or films; which do you do, which don't you do; "
             "Fawzi's diary for one week (homework at 4 p.m. Sunday to Thursday, tennis lessons on Sunday and Tuesday, football on Monday, Thursday and Saturday, art club on Wednesday, make breakfast on Friday, go to the park on Friday, watch a film on Saturday); how often: once a week, twice a week, three times a week, five times a week, every day; also a day / a month / a year; speaking: ask and answer how often you do things.",
             ["Names twelve free-time activities with the right verbs", "Says how often with once / twice / three times + a day / a week / a month / a year", "Reads a weekly diary and counts how often an activity happens"])
L.big("كم مرّةً في الأسبوعِ تمسكُ هاتفَك لتلعب؟ وكم مرّةً تذهبُ إلى المكتبة؟ الجوابُ الصادقُ قد يفاجئك!", None, emoji="📅")
L.trial("Try first:", [QC("I play football on Monday and Thursday. I play football ___ a week.", ["twice", "once", "three times"], 0)])
L.film("Free time", [
    H("ماذا تفعلُ في وقتِ فراغك؟ نتعلّمُ اثنَي عشرَ نشاطاً، وكلُّ نشاطٍ له فعلُه الخاصّ: play أو go أو read أو listen.", "Free time", kick="Lesson 2A", sub="How often?"),
    WORDS("الأنشطةُ الستّةُ الأولى. لاحظْ: نقولُ go shopping بلا to، لكنْ go to a friend's house وgo to the library مع to.",
          [("👫", "hang out with friends", "يقضي الوقتَ مع الأصدقاء"), ("🛍️", "go shopping", "يتسوّق"), ("🎮", "play computer games", "يلعبُ ألعابَ الحاسوب"), ("🏠", "go to a friend's house", "يذهبُ إلى بيتِ صديق"), ("🎧", "listen to music", "يستمعُ إلى الموسيقى"), ("📖", "read books", "يقرأُ الكتب")], title="Free time 1"),
    WORDS("والستّةُ الأخرى: المكتبة، وألعابُ الهاتف، والرياضة، والمدوّنة، والحديقة، والتلفاز والأفلام.",
          [("📚", "go to the library", "يذهبُ إلى المكتبة"), ("📱", "play games on your mobile phone", "يلعبُ على هاتفه"), ("⚽", "play sport", "يمارسُ الرياضة"), ("✍️", "write a blog", "يكتبُ مدوّنة"), ("🌳", "go to the park", "يذهبُ إلى الحديقة"), ("📺", "watch TV or films", "يشاهدُ التلفازَ أو الأفلام")], title="Free time 2",
          stop=QC("___ to music", ["listen", "play", "go"], 0)),
    EPAGE("هذه مفكّرةُ فوزي لأسبوعٍ كامل. الواجبُ كلَّ يومٍ من الأحدِ إلى الخميس في الرابعة، ودروسُ التنسِ يومَي الأحدِ والثلاثاء، وكرةُ القدمِ ثلاثَ مرّات.",
          ["Sunday: 4 p.m. homework · 6 p.m. tennis lesson", "Monday: 4 p.m. homework · 5.30 p.m. football", "Tuesday: 4 p.m. homework · 6 p.m. tennis lesson", "Wednesday: 4 p.m. homework · 6 p.m. art club", "Thursday: 4 p.m. homework · 5.30 p.m. football", "Friday: 9 a.m. make breakfast · 4 p.m. go to the park", "Saturday: 9.30 a.m. football · 6 p.m. watch a film"], title="Fawzi's diary", hl=["homework", "tennis", "football"],
          stop=QN("How many times a week does Fawzi play football?", 3)),
    SENT("نعبّرُ عن عددِ المرّات: once مرّةً واحدة، وtwice مرّتين، ومن ثلاثٍ فما فوق نقولُ: three times، five times. ثمّ نقول: a week، أو a day، أو a month، أو a year.",
         [("Fawzi goes to art club once a week.", ["once a week"], "مرّةً في الأسبوع", "🎨"), ("He has tennis lessons twice a week.", ["twice a week"], "مرّتين في الأسبوع", "🎾"), ("He plays football three times a week.", ["three times a week"], "ثلاثَ مرّات", "⚽"), ("He does homework five times a week.", ["five times a week"], "خمسَ مرّات", "📝")], title="How often?",
         stop=QC("He has tennis lessons ___ a week.", ["twice", "two times", "once"], 0)),
    SP("الكلمةُ بعدَ الرقمِ تتغيّرُ حسبَ المدّة: في اليوم، في الأسبوع، في الشهر، في السنة.",
       ("once · twice · three times", ["once a day", "twice a week", "three times a month", "once a year"]),
       ("every …", ["every day", "every week", "every Saturday", "every summer"]), title="a day · a week · a month · a year"),
    CHAT("ونسألُ بـ How often do you …? ونجيبُ بالعدد.",
         [("👦", "How often do you go to the library?"), ("👧", "Once a month. And you?", True), ("👦", "Never! But I play sport five times a week."), ("👧", "Wow! I listen to music every day.", True)], title="Ask and answer"),
])
L.life("قدّيش بتلعب؟", [
    S("home", "mom", "قدّيش مرّة بالأسبوع بتلعب على الموبايل؟", card=("📱", "How often?")),
    S("home", "boy", "Mmm… every day. ساعتين باليوم.", p="boy:think", card=("📅", "every day")),
    S("home", "mom", "وقدّيش مرّة بتروح عالمكتبة؟", card=("📚", "the library")),
    S("home", "boy", "Once a month… طيب، بلّش أروح twice a month!", p="boy:happy", card=("✌️", "twice a month")),
    S("home", "mom", "اتفقنا. وبنروح عالحديقة كل جمعة: every Friday.", stop=QC("«Twice a month» means …", ["two times in a month", "every day", "once a year"], 0)),
    CAREER("mom", "مين بيحسب قدّيش مرّة بنعمل الأشياء بشغله؟ مدرّب الرياضة: You train three times a week.", "stadium", "مدرّبُ الفريق", set="home"),
])
L.level(1, [
    QM("Match the verbs and the activities.", [("hang out", "with friends"), ("listen", "to music"), ("write", "a blog"), ("watch", "TV or films"), ("read", "books"), ("play", "sport")]),
    QBINS("go, go to or play?", [("go", ""), ("go to", ""), ("play", "")], [("shopping", 0), ("the library", 1), ("the park", 1), ("a friend's house", 1), ("computer games", 2), ("sport", 2)]),
    QTF("Fawzi does his homework at 4 p.m.", True),
    QTF("Fawzi goes to art club twice a week.", False),
])
L.level(2, [
    "Look at Fawzi's diary. How often does he …?",
    QC("do homework", ["five times a week", "twice a week", "once a week"], 0),
    QC("have a tennis lesson", ["twice a week", "three times a week", "once a week"], 0),
    QC("play football", ["three times a week", "twice a week", "every day"], 0),
    QC("go to art club", ["once a week", "twice a week", "never"], 0),
    QC("make breakfast", ["once a week", "every day", "twice a week"], 0),
    QF("Choose:", "I go to the dentist ___ a year.", ["twice", "two", "second"], 0),
    QSAY("Ask a partner:", [("❓", "How often do you go to the park?"), ("🙂", "I go to the park once a week.")]),
])
L.level(3, [
    QWRITE("Write your own diary for a week, then write four sentences: how often do you do your activities?", ["once a week", "twice a week", "three times a week", "every day"], min=25,
           checks=[("once / twice / times", r"\b(once|twice|times)\b"), ("a week / a day / a month", r"\ba (week|day|month|year)\b")],
           model="I do my homework every day. I go to the library once a month. I play football twice a week, on Monday and Thursday. I go to my grandparents' house once a week, on Friday."),
])
L.quiz([QC("three times ___ month", ["a", "the", "in"], 0), QC("I ___ out with friends at the weekend.", ["hang", "play", "write"], 0), QC("Two times = ?", ["twice", "once", "double"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 3A
L = B.lesson(3, "u1-03-adverbs-questions", "Grammar: adverbs of frequency and Present Simple questions", "7",
             "A quiz «Signs you are an excessive phone user» (you always check your phone before you get up; your battery usually dies before the end of the day; you often check messages; you're never without your phone); adverbs of frequency: never (0%), hardly ever, sometimes, often, usually, always (100%); position: before the main verb (I sometimes hang out …) but after be (My phone is always …); choose the right position; "
             "Present Simple questions with do/does: Do you go out on Saturdays? Yes, I do. / No, I don't. Does he work at weekends? Yes, he does. / No, he doesn't. What time do you get up on Sundays? How does your dad go to work? (no -s on the main verb after does); put the words in order (Does your sister play games on her phone? How often does your dad play sport? Do you write a blog? How often do you go shopping? Where do you hang out with your friends? How often does your best friend text you?); speaking: Do you ever switch your phone off? How often do you take photos on your phone?",
             ["Orders the six adverbs of frequency from never to always", "Puts adverbs of frequency before the main verb and after be", "Makes Present Simple yes/no and Wh- questions with do/does and gives short answers"])
L.big("هل تنظرُ إلى هاتفِك قبلَ أن تنهضَ من السرير؟ دائماً؟ أحياناً؟ أبداً؟ اختبارٌ صغيرٌ قد يكشفُ عادةً لا تنتبهُ لها.", None, emoji="📱")
L.trial("Try first:", [QC("Choose the correct sentence:", ["I always check my phone.", "I check always my phone.", "Always I check my phone."], 0)])
L.film("How often?", [
    H("نقرأُ اختباراً عن الإفراطِ في استعمالِ الهاتف، ونتعلّمُ ظروفَ التكرار، أي adverbs of frequency، ثمّ نتعلّمُ كيف نسألُ بالمضارعِ البسيط.", "Adverbs of frequency", kick="Lesson 3A", sub="+ Present Simple questions"),
    EPAGE("هذه علاماتٌ تدلُّ على أنّك تستعملُ هاتفَك أكثرَ من اللازم. انتبهْ إلى الكلماتِ الملوّنة: هي تقولُ كم مرّةً يحدثُ الشيء.",
          ["Signs you are an excessive phone user:", "You always check your phone before you get up.", "Your battery usually dies before the end of the day.", "You often check messages in the middle of a conversation.", "You are never without your phone."], title="Phone quiz", hl=["always", "usually", "often", "never"]),
    LEVELS("نرتّبُها على سلّمٍ من صفرٍ إلى مئة: never أبداً، وhardly ever نادراً جدّاً، وsometimes أحياناً، وoften غالباً، وusually عادةً، وalways دائماً.",
           [("never · 0%", "⚪"), ("hardly ever", "🔹"), ("sometimes", "🔷"), ("often", "🟦"), ("usually", "🟪"), ("always · 100%", "🟣")],
           stop=QC("Which is more often?", ["usually", "sometimes", "hardly ever"], 0)),
    SENT("أين نضعُ الظرف؟ قبلَ الفعلِ الرئيسيّ: I sometimes hang out. لكنّه يأتي بعدَ فعلِ be: My phone is always with me.",
         [("I sometimes hang out with my friends.", ["sometimes", "hang out"], "قبلَ الفعل", "👫"), ("I hardly ever watch TV.", ["hardly ever", "watch"], "نادراً ما أشاهد", "📺"), ("My phone is always in my pocket.", ["is", "always"], "بعدَ be", "📱"), ("I'm never late for school.", ["'m", "never"], "بعدَ be", "⏰")], title="Where does it go?",
         stop=QC("Choose:", ["She is usually tired.", "She usually is tired."], 0)),
    SENT("والسؤال: نضعُ do قبلَ I وyou وwe وthey، ونضعُ does قبلَ he وshe وit. وبعدَ does يرجعُ الفعلُ بلا s. والجوابُ القصير: Yes, I do أو No, he doesn't.",
         [("Do you go out on Saturdays?", ["Do", "go"], "هل تخرجُ أيّامَ السبت؟", "❓"), ("Yes, I do. / No, I don't.", ["do", "don't"], None, "🙂"), ("Does he work at weekends?", ["Does", "work"], "هل يعملُ في العطلة؟", "❓"), ("Yes, he does. / No, he doesn't.", ["does", "doesn't"], None, "🙂")], title="Yes/No questions",
         stop=QC("___ your sister play games on her phone?", ["Does", "Do", "Is"], 0)),
    SENT("وأسئلةُ المعلومات تبدأُ بكلمةِ سؤال، ثمّ do أو does، ثمّ الفاعل، ثمّ الفعل.",
         [("What time do you get up on Sundays?", ["What time", "do"], "متى تستيقظُ يومَ الأحد؟", "⏰"), ("How does your dad go to work?", ["How", "does", "go"], "كيف يذهبُ أبوك إلى العمل؟", "🚗"), ("How often does your best friend text you?", ["How often", "does", "text"], "كم مرّةً يراسلُك صديقُك؟", "💬")], title="Wh- questions"),
    THEN("لاحظ الفرق: في الجملةِ المثبتةِ نضيفُ s للفعل، أمّا في السؤالِ فالـ s تذهبُ إلى does، ويرجعُ الفعلُ كما هو.", "✅ correct", "❌ wrong",
         [("📞", "Does she text you every day?", 0), ("📞", "Does she texts you every day?", 1), ("🚗", "How does your dad go to work?", 0), ("🚗", "How does your dad goes to work?", 1)], title="does + verb (no -s)"),
])
L.life("مدمن موبايل؟", [
    S("street", "girl", "Do you ever switch your phone off?", card=("📴", "switch off")),
    S("street", "boy", "Hmm… I hardly ever switch it off. بس بالمدرسة بطفيه.", p="boy:think", card=("🔋", "hardly ever")),
    S("street", "girl", "How often do you take photos on your phone?", card=("📸", "take photos")),
    S("street", "boy", "I often take photos. And my battery usually dies at night!", p="boy:happy", card=("🪫", "usually")),
    S("street", "girl", "يعني أنت excessive phone user شوي 😄", stop=QC("Where does the adverb go? «My battery ___ at night.»", ["usually dies", "dies usually"], 0)),
    CAREER("girl", "مين بيدرس عاداتنا مع الأجهزة بشغله؟ مصمّم التطبيقات: How often do people open the app?", "server-room", "مصمّمُ التطبيقات", set="street"),
])
L.level(1, [
    QO("Put the adverbs in order: 0% → 100%.", ["never", "hardly ever", "sometimes", "often", "usually", "always"]),
    "Choose the correct option.",
    QC("Choose:", ["I hardly ever watch TV in the morning.", "I watch hardly ever TV in the morning."], 0),
    QC("Choose:", ["I sometimes hang out with my friends.", "Sometimes hang out I with my friends."], 0),
    QC("Choose:", ["My phone is always with me.", "My phone always is with me."], 0),
    QC("Choose:", ["I often check my messages.", "I check often my messages."], 0),
    QC("Choose:", ["I usually go to bed at 10.", "I go usually to bed at 10."], 0),
])
L.level(2, [
    "Put the words in order to make questions.",
    QO("Make a question.", ["Does", "your sister", "play", "games", "on her phone?"]),
    QO("Make a question.", ["How often", "does", "your dad", "play", "sport?"]),
    QO("Make a question.", ["Do", "you", "write", "a blog?"]),
    QO("Make a question.", ["Where", "do", "you", "hang out", "with your friends?"]),
    QO("Make a question.", ["How often", "does", "your best friend", "text", "you?"]),
    QF("Choose:", "Does he work at weekends? No, he ___.", ["doesn't", "don't", "isn't"], 0),
    QF("Choose:", "Do you go out on Saturdays? Yes, I ___.", ["do", "does", "am"], 0),
    QERR("One question has a mistake. Find it.", ["What time do you get up on Sundays?", "How does your dad goes to work?", "Do you write a blog?"], 1,
         ["How does your dad go to work?", "How do your dad goes to work?", "How your dad goes to work?"], 0, why="After does, the verb has no -s."),
])
L.level(3, [
    QWRITE("Answer the questions about you in full sentences: Do you ever switch your phone off? How often do you take photos on your phone? How often do you check messages?", ["an adverb of frequency in each answer"], min=20,
           checks=[("an adverb of frequency", r"\b(never|hardly ever|sometimes|often|usually|always)\b")],
           model="I sometimes switch my phone off at night. I often take photos on my phone, usually of my family. I hardly ever check messages at school."),
    QWRITE("Write three questions to ask your partner about his or her free time. Use Do …? and How often …?", ["Do you …?", "How often do you …?", "Does your …?"], min=12, checks=[("a question mark", r"\?")],
           model="Do you play sport at the weekend? How often do you go to the library? Does your brother play computer games?"),
])
L.quiz([QC("0% = ?", ["never", "always", "sometimes"], 0), QC("___ your mum work at weekends?", ["Does", "Do", "Is"], 0), QC("She is ___ late.", ["never", "hardly", "ever never"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 4A
L = B.lesson(4, "u1-04-reading-stereotypes", "Reading and Vocabulary: Stereotypes! Are they true?", "8–9",
             "Active reading, the main idea: read quickly, don't worry about new words, find the key words; four stereotypes about teenagers (a they don't think about the future, b they aren't interested in the real world, c they don't do any exercise, d they're only interested in computer games) and four teenagers' comments: Eman (reads news online every day and talks about events at school, looks things up), Osama (loves football and history books, often likes the same TV as his parents), Hamed (has ideas about his future job, but friends and hobbies matter more now; doesn't always want to be serious when he gets back from school), Mariam (does sport twice a week, volleyball on Saturdays, cycles to school, hardly ever eats fast food); "
             "match the comments and the stereotypes; answer the questions (who cares about the real world, whose taste is similar to his parents', who thinks more about hobbies than a job, who does a lot of sport); phrasal verbs from the text: get back (return), look up (find information), stay in (not leave home), put on (play music or a film); complete the questions and ask a partner; reflect: stereotypes about adults (They never listen to young people / They work all the time / They often talk about their jobs / They always watch TV in the evenings).",
             ["Reads quickly for the main idea of each comment using key words", "Matches comments to stereotypes and finds details in a text", "Understands and uses the phrasal verbs get back, look up, stay in and put on"])
L.big("يقولون عن المراهقين: لا يفكّرون إلّا في الألعاب، ولا يتحرّكون من أمامِ الشاشة… هل هذا صحيح؟ أربعةُ مراهقين يردّون.", None, emoji="🤔")
L.trial("Try first:", [QC("A stereotype is …", ["a fixed idea about a group of people that is often not true", "a type of music", "a school rule"], 0)])
L.film("Stereotypes! Are they true?", [
    H("درسُ قراءة. المهارة: الفكرةُ الرئيسيّة، main idea. نقرأُ بسرعة، ولا نقلقُ من الكلماتِ الجديدة، ونبحثُ عن الكلماتِ المفتاحيّة.", "Stereotypes!", kick="Lesson 4A", sub="Reading for the main idea"),
    DEF("الصورةُ النمطيّة: فكرةٌ ثابتةٌ نعمّمُها على مجموعةٍ كاملةٍ من الناس، وكثيراً ما تكونُ غيرَ صحيحة.", "الصورةُ النمطيّة", "a stereotype", "a fixed idea that people have about what a group of people is like, which is often not true"),
    SL("أربعُ صورٍ نمطيّةٍ عن المراهقين. سنقرأُ أربعةَ تعليقات، ونطابقُ كلَّ تعليقٍ مع الصورةِ التي يردُّ عليها.",
       ["a · They don't think about the future.", "b · They aren't interested in the real world.", "c · They don't do any exercise.", "d · They're only interested in computer games."], title="Four stereotypes"),
    EPAGE("إيمان: هي نادراً ما تقرأُ الصحفَ الورقيّة، لكنّها تقرأُ الأخبارَ على الإنترنت كلَّ يوم، وتتحدّثُ مع زملائِها عن الأحداث، وتبحثُ عن المعلومات. إذاً هي تردُّ على الصورةِ b.",
          ["Eman: I hardly ever read newspapers, but I read the news online every day.", "At school, we talk about events in the world,", "and I often look up information online."], title="Eman", hl=["news online every day", "look up"],
          stop=QC("Eman's comment answers stereotype …", ["b · the real world", "d · computer games", "c · exercise"], 0)),
    EPAGE("أسامة: يحبُّ كرةَ القدمِ وكتبَ التاريخ، وعندما يشغّلُ والداه التلفاز يريدُ أن يشاهدَ الشيءَ نفسَه. إذاً هو يردُّ على الصورةِ d: ليس مهتمّاً بالألعابِ فقط.",
          ["Osama: I love football and I read history books.", "My brother is 13 and he plays games, but not all the time.", "When my parents put on the TV, I often want to watch the same things!"], title="Osama", hl=["football", "history books", "put on"]),
    EPAGE("حامد: عندَه أفكارٌ عن مهنتِه في المستقبل، لكنّ الأصدقاءَ والهواياتِ أهمُّ عندَه الآن، وعندما يعودُ من المدرسةِ لا يريدُ دائماً أن يكونَ جادّاً. إذاً هو يردُّ على الصورةِ a.",
          ["Hamed: I've got ideas about my future job,", "but at the moment my friends and hobbies are more important.", "When I get back from school, I don't always want to be serious!"], title="Hamed", hl=["future job", "get back"]),
    EPAGE("مريم: تمارسُ الرياضةَ مرّتين في الأسبوع، والكرةَ الطائرةَ أيّامَ السبتِ في الثامنة، وتذهبُ إلى المدرسةِ على الدرّاجة، ونادراً ما تأكلُ الوجباتِ السريعة. تقول: بعضُ المراهقين يبقونَ في البيتِ طوالَ الوقت، لكنْ ليس كلُّهم. إذاً هي تردُّ على الصورةِ c.",
          ["Mariam: I do sport twice a week. I play volleyball on Saturdays at eight.", "I cycle to school and I hardly ever eat fast food.", "Some teenagers stay in all the time, but not all of us!"], title="Mariam", hl=["twice a week", "cycle", "stay in"],
          stop=QC("Who does a lot of sport?", ["Mariam", "Hamed", "Eman"], 0)),
    WORDS("أفعالٌ مركّبة، phrasal verbs، من النصّ: فعلٌ وحرفٌ يصنعانِ معنىً جديداً.",
          [("🔙", "get back", "يعود = return"), ("🔎", "look up", "يبحثُ عن معلومة"), ("🏠", "stay in", "يبقى في البيت = not leave home"), ("▶️", "put on", "يشغّلُ موسيقى أو فيلماً")], title="Phrasal verbs",
          stop=QC("I don't know this word. I'll ___ it ___ in a dictionary.", ["look … up", "put … on", "get … back"], 0)),
    SENT("نستعملُها في أسئلةٍ نسألُها لزملائنا.",
         [("When you get back from school, what do you do first?", ["get back"], "عندما تعودُ من المدرسة", "🎒"), ("Do you ever stay in on Saturday night?", ["stay in"], "تبقى في البيت", "🏠"), ("How often do you put on your favourite song?", ["put on"], "تشغّلُ أغنيتَك المفضّلة", "🎵"), ("What information do you often look up on your phone?", ["look up"], "تبحثُ عن معلومات", "🔎")], title="Ask a partner"),
])
L.life("الكبار كمان عندهم صورة نمطية", [
    S("class", "teacher", "منقول عن المراهقين أشياء مش صحيحة. وعن الكبار؟ شو بنقول؟", card=("🧓", "stereotypes about adults")),
    S("class", "boy", "They never listen to young people!", p="boy:point", card=("👂", "never listen")),
    S("class", "girl", "They work all the time… بس بابا بيلعب معي شطرنج كل جمعة.", card=("♟️", "not true for my dad")),
    S("class", "boy", "And they always watch TV in the evenings!", card=("📺", "always watch TV")),
    S("class", "teacher", "شفتوا؟ الصورة النمطية بتعمّم، والناس مختلفين.", stop=QC("A stereotype is often …", ["not true for everyone", "true for everyone", "a fact"], 0)),
    CAREER("teacher", "مين بيكتب تعليقات وآراء الناس بشغله؟ الصحفي: He looks up the facts before he writes.", "radio-studio", "الصحفيّ"),
])
L.level(1, [
    QM("Match the comment and the stereotype.", [("Eman", "b · not interested in the real world"), ("Osama", "d · only interested in computer games"), ("Hamed", "a · don't think about the future"), ("Mariam", "c · don't do any exercise")]),
    QBINS("Active reading: what should you do?", [("Do it ✅", ""), ("Don't ✗", "")], [("read the text quickly", 0), ("look for key words", 0), ("stop at every new word", 1), ("read every word slowly the first time", 1)]),
    QM("Match the phrasal verbs and the meanings.", [("get back", "return"), ("look up", "find information"), ("stay in", "not leave home"), ("put on", "play music or a film")]),
])
L.level(2, [
    "Read and choose the person: Eman, Osama, Hamed or Mariam.",
    QC("This person cares about the real world.", ["Eman", "Osama", "Hamed"], 0),
    QC("This person's taste is often similar to his parents'.", ["Osama", "Hamed", "Mariam"], 0),
    QC("This person thinks more about hobbies than getting a job.", ["Hamed", "Eman", "Osama"], 0),
    QC("This person does a lot of sport.", ["Mariam", "Eman", "Hamed"], 0),
    QTF("Mariam often eats fast food.", False),
    QTF("Eman reads the news online every day.", True),
    QF("Complete:", "When you ___ from school, what do you do first?", ["get back", "put on", "stay in"], 0),
    QF("Complete:", "Do you ever ___ on Saturday night?", ["stay in", "look up", "get back"], 0),
    QF("Complete:", "How often do you ___ your favourite song?", ["put on", "look up", "get back"], 0),
    QF("Complete:", "What information do you often ___ on your phone?", ["look up", "put on", "stay in"], 0),
])
L.level(3, [
    QWRITE("Choose one stereotype about teenagers. Is it true for you? Write a short comment like Eman's or Mariam's.", ["the stereotype", "what you really do", "how often"], min=30,
           checks=[("an adverb of frequency", r"\b(never|hardly ever|sometimes|often|usually|always)\b")],
           model="People say teenagers don't do any exercise, but that isn't true for me. I walk to school every day and I play basketball three times a week. I hardly ever stay in at the weekend."),
    QWRITE("Reflect: write two stereotypes about adults. Do you agree?", ["two stereotypes", "agree / don't agree"], min=15,
           model="People say adults never listen to young people. I don't agree, my mum always listens to me. They also say adults work all the time. That's true for my uncle!"),
])
L.quiz([QC("«stay in» means:", ["not leave home", "return", "find information"], 0), QC("To find the main idea, you …", ["read quickly and look for key words", "translate every word", "read only the title"], 0), QC("Mariam ___ to school.", ["cycles", "drives", "flies"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 5A
L = B.lesson(5, "u1-05-speaking-likes", "Speaking: likes and dislikes", "10",
             "Dialogue: Fatima and her mum choose a graduation present for her brother Faisal (a computer game? too expensive, and Fatima can't stand computer games; books? two tickets to a football match: Fatima quite likes watching football and doesn't like staying in); Speaking box: asking about likes (What's your favourite film? What kind of books does he like reading? Does he enjoy reading short stories?), saying what you like (I love / like / enjoy …, I quite like …, I don't mind …), saying what you don't like (I don't like …, I can't stand …, I hate …) + verb-ing; "
             "complete with do, go, hang out, play, watch (I quite like going …, I like hanging out …, Does your dad like doing exercise? What computer games do you like playing? I love watching videos, I can't stand watching action films); pair work: decide on a graduation present for a friend.",
             ["Asks about likes and dislikes (What's your favourite …? Does he enjoy …?)", "Uses love, like, enjoy, quite like, don't mind, don't like, can't stand, hate + verb-ing", "Discusses and agrees on a present with a partner"])
L.big("أخوكَ نجحَ وتخرّج، وتريدُ أن تشتريَ له هديّة. كيف تعرفُ ما يحبّ؟ تسأل! ونتعلّمُ اليومَ كيف نسألُ عن الأذواق.", None, emoji="🎁")
L.trial("Try first:", [QC("I can't stand ___ computer games.", ["playing", "play", "to playing"], 0)])
L.film("A present for Faisal", [
    H("درسُ محادثة. فاطمةُ وأمُّها تختارانِ هديّةَ تخرّجٍ لفيصل. سنتعلّمُ كيف نسألُ عمّا يحبُّه الناس، وكيف نقولُ ما نحبُّه وما نكرهُه.", "Likes and dislikes", kick="Lesson 5A", sub="Speaking"),
    CHAT("تبدأُ الأمُّ بفكرة: لعبةُ حاسوب. لكنّ فاطمةَ تعترض: إنّها غالية، وهي نفسُها لا تطيقُ ألعابَ الحاسوب.",
         [("👩", "What about a computer game for Faisal?", True), ("👧", "They're expensive, Mum. And I can't stand computer games!"), ("👩", "What kind of books does he like reading?", True), ("👧", "Hmm… does he enjoy reading short stories? I don't think so.")], title="Fatima and Mum",
         stop=QC("Why not a computer game?", ["It's expensive.", "Faisal hates games.", "The shop is closed."], 0)),
    CHAT("ثمّ تأتي الفكرةُ الأفضل: تذكرتانِ لمباراةِ كرةِ قدم، فيذهبُ فيصلُ مع فاطمة!",
         [("👧", "I know! Two tickets to a football match!"), ("👩", "Do you like football?", True), ("👧", "I quite like watching football. And I don't like staying in!"), ("👩", "Great idea!", True)], title="The best idea",
         stop=QC("The present is …", ["two tickets to a football match", "books", "a computer game"], 0)),
    LEVELS("نرتّبُ عباراتِ الإعجابِ من الأقوى إلى الأضعف: love، ثمّ like وenjoy، ثمّ quite like، ثمّ don't mind أي لا مانعَ عندي، ثمّ don't like، ثمّ can't stand أي لا أطيق، ثمّ hate.",
           [("I love …", "😍"), ("I like / enjoy …", "😀"), ("I quite like …", "🙂"), ("I don't mind …", "😐"), ("I don't like …", "🙁"), ("I can't stand …", "😣"), ("I hate …", "😡")],
           stop=QC("Which is stronger?", ["I can't stand it.", "I don't like it."], 0)),
    SENT("والقاعدةُ المهمّة: بعدَ هذه الأفعالِ يأتي الفعلُ الثاني منتهياً بـ ing.",
         [("I love watching videos.", ["love", "watching"], "أحبُّ مشاهدةَ الفيديوهات", "😍"), ("I don't mind doing housework.", ["don't mind", "doing"], "لا مانعَ عندي", "😐"), ("I can't stand watching action films.", ["can't stand", "watching"], "لا أطيقُ أفلامَ الحركة", "😣"), ("She enjoys reading short stories.", ["enjoys", "reading"], "تستمتعُ بقراءةِ القصص", "📖")], title="+ verb-ing"),
    SP("وللسؤالِ عن الأذواقِ عباراتٌ جاهزة.",
       ("Asking", ["What's your favourite film?", "What kind of books does he like reading?", "Does he enjoy reading short stories?"]),
       ("Answering", ["My favourite film is …", "He likes reading adventure books.", "No, he doesn't. He hates it!"]), title="Speaking box"),
])
L.life("هدية لصاحبنا", [
    S("park", "boy", "رامي نجح! What's his favourite thing?", card=("🎓", "a graduation present")),
    S("park", "girl", "He loves playing basketball, بس ما بيحب القراءة.", card=("🏀", "loves playing basketball")),
    S("park", "boy", "Does he enjoy listening to music?", card=("🎧", "enjoy listening")),
    S("park", "girl", "He doesn't mind it… بس basketball أحسن. شو رأيك بكرة جديدة؟", p="girl:think", card=("😐", "doesn't mind")),
    S("park", "boy", "Great idea! يلّا نشتريها.", stop=QC("Rami ___ playing basketball.", ["loves", "can't stand", "hates"], 0)),
    CAREER("girl", "مين بيسأل الناس عن أذواقهم بشغله؟ البائع بالمحل: What kind of games does he like playing?", "city-mall", "البائع", set="park"),
])
L.level(1, [
    QO("Order from 😍 to 😡.", ["I love", "I like", "I quite like", "I don't mind", "I don't like", "I can't stand", "I hate"]),
    QTF("Fatima can't stand computer games.", True),
    QTF("Fatima doesn't like watching football at all.", False),
    QTF("Fatima doesn't like staying in.", True),
])
L.level(2, [
    "Complete with do, go, hang out, play or watch in the -ing form.",
    QF("Complete:", "I quite like ___ shopping with my sister.", ["going", "go", "to go"], 0),
    QF("Complete:", "I like ___ with my friends at the weekend.", ["hanging out", "hang out", "hangs out"], 0),
    QF("Complete:", "Does your dad like ___ exercise?", ["doing", "do", "does"], 0),
    QF("Complete:", "What computer games do you like ___?", ["playing", "play", "played"], 0),
    QF("Complete:", "I love ___ videos online.", ["watching", "watch", "watches"], 0),
    QF("Complete:", "I can't stand ___ action films.", ["watching", "watch", "to watching"], 0),
    QSAY("Ask your partner:", [("🎬", "What's your favourite film?"), ("📚", "What kind of books do you like reading?")]),
])
L.level(3, [
    QWRITE("Your friend is graduating. Write a short dialogue with a partner and decide on a present.", ["What does he/she like …?", "love / enjoy / can't stand + -ing", "a decision"], min=35,
           checks=[("-ing", r"\w+ing\b"), ("a question", r"\?")],
           model="A: What does Lina like doing in her free time?\nB: She loves reading and she enjoys drawing.\nA: Does she like watching films?\nB: Not really. She can't stand action films.\nA: What about a new sketchbook and some pencils?\nB: Great idea!"),
])
L.quiz([QC("«I don't mind it» means:", ["It's OK for me.", "I love it.", "I hate it."], 0), QC("She enjoys ___ stories.", ["reading", "read", "to read"], 0), QC("Which is a question about likes?", ["What kind of music do you like?", "What time is it?", "Where do you live?"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 6A
L = B.lesson(6, "u1-06-listening-podcast", "Listening and Vocabulary: Alia's personal podcast", "11",
             "Activities: cleaning the house, reading magazines, sleeping late, walking in the rain, watching cartoons, watching reality TV; which do you like or not like doing; Alia's personal podcast about Saturdays with her friends Lama, Nawal and Zeina (QAIRA retells the podcast in its own words, the recording is with the teacher): who Lama is, how she prefers reading magazines, where Nawal's dad is on Saturday mornings, what Nawal's sister has on Saturday mornings, what Zeina's sister thinks of reality TV; listening for specific information; "
             "dictation of sentences from the podcast; verbs with prepositions: dream about, listen to, tell (anyone) about, agree with, wait for; write five true sentences with these verbs; speaking: what do you like doing on Saturdays?",
             ["Names six more everyday activities and says how they feel about them", "Listens for specific information about people's Saturdays", "Uses the verbs dream about, listen to, tell … about, agree with and wait for"])
L.big("هل تحبُّ المشيَ تحتَ المطر؟ بعضُ الناسِ يعشقونه، وبعضُهم لا يطيقُه! اليومَ نستمعُ إلى بودكاست عن أشياءَ صغيرةٍ تفرّحُنا يومَ السبت.", None, emoji="🎙️")
L.trial("Try first:", [QC("I'm waiting ___ the bus.", ["for", "to", "about"], 0)])
L.film("Alia's personal podcast", [
    H("درسُ استماع. عاليا تسجّلُ بودكاست شخصيّاً عن يومِ السبتِ مع صديقاتِها: لمى ونوال وزينة. المهارة: الاستماعُ لمعلومةٍ محدّدة.", "Alia's podcast", kick="Lesson 6A", sub="Listening for specific information"),
    WORDS("ستُّ عاداتٍ يومَ العطلة. أيُّها تحبّ؟ وأيُّها لا تطيق؟",
          [("🧹", "cleaning the house", "تنظيفُ البيت"), ("📰", "reading magazines", "قراءةُ المجلّات"), ("😴", "sleeping late", "النومُ لوقتٍ متأخّر"), ("🌧️", "walking in the rain", "المشيُ تحتَ المطر"), ("🐭", "watching cartoons", "مشاهدةُ الرسومِ المتحرّكة"), ("📺", "watching reality TV", "برامجُ تلفزيونِ الواقع")], title="Saturday activities",
          stop=QC("I love ___ in the rain.", ["walking", "walk", "walks"], 0)),
    TALE("هذه نسخةٌ نرويها نحن من البودكاست، والتسجيلُ الكاملُ مع معلّمِك. تبدأُ عاليا: أهلاً! اليومَ أسألُ صديقاتي: ماذا تحبّينَ أن تفعلي يومَ السبت؟",
         "room", [("🎙️", 820, 470, "glow", 1.4), ("👧", 600, 540, "sway", 1.1), ("🎧", 1050, 360, "bounce", 1.0)], cap="Alia's personal podcast"),
    CHAT("لمى، ابنةُ خالةِ عاليا، تحبُّ قراءةَ المجلّات، لكنّها تفضّلُ الورقيّةَ على الشاشة.",
         [("🎙️", "Lama is my cousin. What do you love doing on Saturdays?"), ("👧", "I love reading magazines, but on paper, not on my phone!", True)], title="Lama · retold",
         stop=QC("How does Lama prefer reading magazines?", ["on paper", "on her phone", "on TV"], 0)),
    CHAT("نوال تحبُّ النومَ لوقتٍ متأخّر، لأنّ أباها في العملِ صباحَ السبت، وأختَها عندَها درسُ سباحة، فالبيتُ هادئ.",
         [("👧", "I enjoy sleeping late. My dad is at work on Saturday mornings,", True), ("👧", "and my sister has a swimming lesson, so the house is quiet!", True)], title="Nawal · retold",
         stop=QC("Where is Nawal's dad on Saturday mornings?", ["at work", "at the park", "at home"], 0)),
    CHAT("وزينة تحبُّ برامجَ تلفزيونِ الواقع، لكنّ أختَها لا توافقُها أبداً: تقولُ إنّها مملّة!",
         [("👧", "I love watching reality TV.", True), ("👧", "My sister doesn't agree with me. She thinks it's boring!", True)], title="Zeina · retold"),
    SENT("أفعالٌ تأتي مع حروفِ جرٍّ ثابتة، نحفظُها معاً: dream about يحلمُ بـ، وlisten to يستمعُ إلى، وtell someone about يخبرُ عن، وagree with يوافق، وwait for ينتظر.",
         [("I often dream about a trip to Petra.", ["dream about"], "أحلمُ بـ", "💭"), ("I listen to podcasts on the bus.", ["listen to"], "أستمعُ إلى", "🎧"), ("Don't tell anyone about my secret!", ["tell anyone about"], "لا تخبرْ أحداً عن", "🤫"), ("I agree with you.", ["agree with"], "أوافقُك", "🤝"), ("I'm waiting for my friend.", ["waiting for"], "أنتظرُ صديقي", "⏳")], title="Verbs + prepositions",
         stop=QC("Do you agree ___ me?", ["with", "to", "for"], 0)),
])
L.life("إملاء بالإنجليزي", [
    S("class", "teacher", "Dictation! باقرأ جملة، وانتو بتكتبوها.", card=("✍️", "dictation")),
    S("class", "teacher", "My sister is waiting for the bus.", card=("⏳", "waiting for")),
    S("class", "boy", "Waiting to the bus؟", p="boy:think", card=("❓", "to?")),
    S("class", "girl", "لا، wait for! زي ما بنقول listen to و agree with.", p="girl:point", card=("📌", "wait for")),
    S("class", "teacher", "ممتاز. الحرف لازم ينحفظ مع الفعل.", stop=QC("I listen ___ music every day.", ["to", "for", "with"], 0)),
    CAREER("teacher", "مين بيسجّل بودكاست بشغله؟ مقدّم البرامج الإذاعية: Thank you for listening to my podcast!", "radio-studio", "مقدّمُ البرامج"),
])
L.level(1, [
    QM("Match the words and the pictures.", [("🧹", "cleaning the house"), ("📰", "reading magazines"), ("😴", "sleeping late"), ("🌧️", "walking in the rain"), ("🐭", "watching cartoons"), ("📺", "watching reality TV")]),
    "Listen (retold) and choose.",
    QC("Who is Lama?", ["Alia's cousin", "Alia's teacher", "Alia's sister"], 0),
    QC("What does Nawal's sister have on Saturday mornings?", ["a swimming lesson", "a tennis lesson", "a test"], 0),
    QC("What does Zeina's sister think of reality TV?", ["It's boring.", "It's great.", "It's funny."], 0),
])
L.level(2, [
    QM("Match the verbs and the prepositions.", [("dream", "about"), ("listen", "to"), ("agree", "with"), ("wait", "for"), ("tell anyone", "about")]),
    QF("Complete:", "Do you ever dream ___ your future?", ["about", "for", "with"], 0),
    QF("Complete:", "Please don't tell anyone ___ the party!", ["about", "to", "for"], 0),
    QF("Complete:", "We're waiting ___ the teacher.", ["for", "to", "about"], 0),
    QF("Complete:", "I don't agree ___ my brother about films.", ["with", "for", "to"], 0),
    "Dictation: listen and write.",
    QSAY("Say and write:", [("⏳", "My sister is waiting for the bus."), ("🎧", "I listen to music when I clean the house.")]),
])
L.level(3, [
    QWRITE("Write five true sentences about you with dream about, listen to, tell … about, agree with and wait for.", ["one sentence for each verb"], min=30,
           checks=[("dream about", r"dream\w* about"), ("listen to", r"listen\w* to"), ("agree with", r"agree\w* with"), ("wait for", r"wait\w* for")],
           model="I dream about visiting Japan. I listen to podcasts in the car. I always tell my mum about my day. I usually agree with my best friend. I hate waiting for the bus in the rain."),
])
L.quiz([QC("«sleeping late» means:", ["getting up late", "going to bed early", "being late for school"], 0), QC("Listen ___ me!", ["to", "for", "with"], 0), QC("I agree ___ you.", ["with", "to", "about"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 7A
L = B.lesson(7, "u1-07-writing-profile", "Writing: a personal profile", "12–13",
             "Dana's personal profile: she is 14, lives in a village in Jordan with her parents and sister, they go to the same school; she gets up at 7 and usually gets home at 2.30, but on Mondays and Wednesdays she isn't back until 5 because of volleyball and gym clubs (gym is her favourite, but she isn't always good at it); she enjoys different things but doesn't like being alone; on Thursdays she goes out with her cousin Malak to the park and loves watching birds; her best friend has board games, so they play at her house; "
             "Writing box: paragraph 1 introduce yourself, paragraph 2 your daily life, paragraph 3 your free time with like/enjoy/love/can't stand/hate + -ing; Watch out: linking words and, but, so, because; complete Nadia's profile (I live in Irbid, in Jordan; he doesn't live with us; I get up very early; I get home at about 2.30 p.m.; I love gadgets; going shopping); writing task: your own personal profile.",
             ["Reads a model profile and finds what each paragraph is about", "Joins ideas with and, but, so and because", "Writes a three-paragraph personal profile"])
L.big("لو طُلبَ منك أن تعرّفَ بنفسِك لطالبٍ في بلدٍ آخر، في ثلاثِ فقراتٍ فقط… ماذا تختار؟ هذا ما نكتبُه اليوم: ملفٌّ شخصيّ.", None, emoji="📝")
L.trial("Try first:", [QC("I like football, ___ I can't stand basketball.", ["but", "so", "because"], 0)])
L.film("A personal profile", [
    H("درسُ كتابة. نقرأُ الملفَّ الشخصيَّ لدانا، ونرى كيف قسّمته إلى ثلاثِ فقرات، ثمّ نتعلّمُ أدواتِ الربط، ثمّ نكتبُ ملفّنا.", "A personal profile", kick="Lesson 7A", sub="Writing"),
    EPAGE("الفقرةُ الأولى: دانا تعرّفُ بنفسِها: عمرُها، وبلدُها، ومع مَن تعيش.",
          ["Hi! I'm Dana and I'm 14. I'm from Jordan.", "I live in a village with my parents and my sister.", "My sister and I go to the same school."], title="Paragraph 1 · Introduce yourself", hl=["I'm 14", "I live"]),
    EPAGE("الفقرةُ الثانية: يومُها: تستيقظُ السابعة، وتعودُ عادةً الثانيةَ والنصف، لكنْ يومَي الاثنينِ والأربعاءِ لا تعودُ قبلَ الخامسة، بسببِ نادي الكرةِ الطائرةِ ونادي الجمباز.",
          ["I get up at 7 a.m. and I usually get home at 2.30 p.m.", "On Mondays and Wednesdays, I'm not back until 5 because I've got volleyball and gym clubs.", "Gym club is my favourite, but I'm not always good at it!"], title="Paragraph 2 · Daily life", hl=["get up", "usually", "because", "but"],
          stop=QC("Why does Dana get home at 5 on Mondays?", ["She has volleyball and gym clubs.", "She goes shopping.", "She visits her cousin."], 0)),
    EPAGE("الفقرةُ الثالثة: وقتُ فراغِها: تستمتعُ بأشياءَ كثيرة، لكنّها لا تحبُّ أن تكونَ وحدَها. يومَ الخميسِ تخرجُ مع ابنةِ عمّها ملاك إلى الحديقة وتحبُّ مراقبةَ الطيور، وصديقتُها المقرّبةُ عندَها ألعابُ طاولة، لذلك يلعبانِ في بيتِها.",
          ["I enjoy doing different things, but I don't like being alone.", "On Thursdays, I go out with my cousin Malak to the park. I love watching birds!", "My best friend has got board games, so we play at her house."], title="Paragraph 3 · Free time", hl=["enjoy doing", "don't like being", "love watching", "so"]),
    SP("هذا هو المخطّطُ الذي نتّبعُه.",
       ("Writing box", ["¶1 Introduce yourself: name, age, where you live, family", "¶2 Your daily life: routines, times, how often", "¶3 Your free time: like / enjoy / love / can't stand / hate + -ing"]),
       ("Useful language", ["I'm … and I'm … years old.", "I usually …  / On Mondays, I …", "I love watching … / I can't stand …"]), title="Plan your profile"),
    SP("أدواتُ الربط: and للإضافة، وbut للتناقض، وso للنتيجة، وbecause للسبب.",
       ("and · but", ["and ➕ adds information", "but ↔️ shows a contrast"]),
       ("so · because", ["so ➡️ gives a result", "because ❓ gives a reason"]), title="Watch out! and · but · so · because",
       stop=QC("I was tired, ___ I went to bed early.", ["so", "because", "but"], 0)),
    SENT("أمثلةٌ واضحة: النتيجةُ بعدَ so، والسببُ بعدَ because.",
         [("My friend has board games, so we play at her house.", ["so"], "نتيجة", "🎲"), ("I'm back at 5 because I've got gym club.", ["because"], "سبب", "🤸"), ("I like gym, but I'm not always good at it.", ["but"], "تناقض", "↔️"), ("I live with my parents and my sister.", ["and"], "إضافة", "➕")], title="Linking words"),
])
L.life("نكتب الملف سوا", [
    S("class", "teacher", "اكتبوا ملفكم الشخصي. ¶1 مين انتو؟", card=("1️⃣", "Introduce yourself")),
    S("class", "girl", "I'm Sara and I'm 13. I live in Zarqa with my family.", card=("🏠", "Zarqa")),
    S("class", "teacher", "¶2 يومك. استعملوا because و so.", card=("2️⃣", "Daily life")),
    S("class", "girl", "I get up very early because school starts at 7.30.", p="girl:happy", card=("⏰", "because")),
    S("class", "teacher", "و¶3 وقت فراغك مع -ing: I love drawing…", stop=QC("Paragraph 3 is about …", ["your free time", "your age", "your school times"], 0)),
    CAREER("teacher", "مين بيكتب ملفات شخصية بشغله؟ الكاتب بموقع الشركة: He writes a short profile for every new worker.", "server-room", "كاتبُ المحتوى"),
])
L.level(1, [
    QM("What is each paragraph about?", [("Paragraph 1", "introduce yourself"), ("Paragraph 2", "your daily life"), ("Paragraph 3", "your free time")]),
    QTF("Dana is 14 and she lives in a city.", False),
    QTF("Dana doesn't like being alone.", True),
    QTF("Dana plays board games at her own house.", False),
    QM("Match the linking word and its use.", [("and", "adds information"), ("but", "shows a contrast"), ("so", "gives a result"), ("because", "gives a reason")]),
])
L.level(2, [
    "Complete Dana's sentences with and, but, so or because.",
    QF("Complete:", "I enjoy doing different things, ___ I don't like being alone.", ["but", "so", "because"], 0),
    QF("Complete:", "My best friend has board games, ___ we play at her house.", ["so", "because", "but"], 0),
    QF("Complete:", "I'm not back until 5 ___ I've got gym club.", ["because", "so", "and"], 0),
    QF("Complete:", "I live with my parents ___ my sister.", ["and", "but", "so"], 0),
    "Complete Nadia's profile.",
    QC("Paragraph 1: I'm Nadia and I'm 13. …", ["I live in Irbid, in Jordan.", "I get home at 2.30.", "I love gadgets."], 0),
    QC("My brother is at university, so …", ["he doesn't live with us.", "I love gadgets.", "I get up early."], 0),
    QC("School starts at 7.30, so …", ["I get up very early.", "he doesn't live with us.", "I go shopping."], 0),
    QC("I'm interested in technology. …", ["I love gadgets.", "I live in Irbid.", "I get home at 2.30."], 0),
    QF("Complete:", "At the weekend, I enjoy ___ with my mum.", ["going shopping", "go shopping", "goes shopping"], 0),
])
L.level(3, [
    QWRITE("Write your own personal profile in three paragraphs: ¶1 introduce yourself, ¶2 your daily life, ¶3 your free time. Use and, but, so and because.", ["¶1 name, age, home, family", "¶2 routines and times", "¶3 love / enjoy / can't stand + -ing", "and · but · so · because"], min=80,
           checks=[("because", r"\bbecause\b"), ("so", r"\bso\b"), ("but", r"\bbut\b"), ("-ing after like/love/enjoy", r"\b(like|love|enjoy|hate|stand|mind)\w* \w+ing\b"), ("an adverb of frequency", r"\b(never|hardly ever|sometimes|often|usually|always)\b")],
           model="Hi! I'm Yazan and I'm 13. I'm from Jordan and I live in Salt with my parents and my two brothers.\n\nI get up at 6.30 a.m. because school starts early. I usually get home at 2 p.m. On Tuesdays, I'm not back until 4 because I've got football practice. I do my homework after lunch, so I'm free in the evening.\n\nIn my free time, I love reading adventure books and I enjoy playing chess with my grandfather. I don't mind cleaning my room, but I can't stand waiting for the bus!"),
])
L.quiz([QC("Which word gives a reason?", ["because", "so", "and"], 0), QC("How many paragraphs are in a personal profile?", ["three", "one", "five"], 0), QC("I don't like being alone, ___ I often visit my cousin.", ["so", "because", "but"], 0)])
L.save()
