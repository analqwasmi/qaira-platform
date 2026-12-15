"""Grade 8 English (Jordan High Note), semester 1 · Unit 4 «School life» (Student's Book pp 36–47).
1A Vocabulary and grammar: places in a school, the Present Continuous (now and temporary situations).
2A Vocabulary: school subjects, classroom objects, syllables and word stress.
3A Grammar: No Pens Day Wednesday, Takeover Day, Present Simple and Present Continuous.
4A Reading and vocabulary: «App development at a school» (The Lab, Boston), finding specific information, education collocations, the King Abdullah II Schools for Excellence.
5A Listening and vocabulary: unusual journeys to school (ladders in China, the Rideau Canal, a flight to school), adjectives.
6A Speaking: asking for, giving and refusing permission.
7A Writing: an internet forum post about a school day (Mariam in Amman), pronouns.
Life Skills: how to manage exam stress (pp 46–47)."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from en import *
from sci import LEVELS, DEF

B = Book(8, "english", 1, lang="en")
B.unit(4, "School life")

# ------------------------------------------------------------------------------------------------ 1A
L = B.lesson(1, "u4-01-school-places-present-continuous", "Vocabulary and Grammar: school places, Present Continuous", "36–37",
             "Places in a school: art room, canteen, computer room, gym, hallway, library, playing fields, science lab, staffroom; the conversation in the hallway: Omar isn't going to basketball practice, he's doing a science project with Laith and Malek in the library at lunchtime; Raed: basketball practice is starting in the gym; Malek is sitting in the staffroom with Mrs Alwakil, he isn't feeling very well and he's waiting for his mum; the Grade 7 class are using the computers; Laith is finding out information in a book and making notes in his notebook; "
             "the Present Continuous (am/is/are + -ing) for actions happening now: + I'm having lunch at the moment. She's getting up now. They're playing games. − I'm not talking to anyone. He isn't coming. You aren't listening. ? Are you doing your homework? Yes, I am./No, I'm not. Where is she going?; spelling: do → doing, write → writing, swim → swimming; complete from the conversation (aren't talking, isn't feeling, is finding out, is doing, are using); write sentences about your classroom (do an exercise, play a game, read, sit on chairs, talk); Watch Out!: the Present Continuous also for temporary situations (I'm doing some new subjects this term); now or temporary? (We're leaving right now: now; I'm learning English at school this year: temporary; I can't talk now, I'm having breakfast: now); speaking: TV shows you're watching, books you're reading, after-school activities this term.",
             ["Names nine places in a school", "Forms the Present Continuous in affirmative, negative and questions with the right spelling", "Uses the Present Continuous for actions now and temporary situations"])
L.big("الآنَ، في هذه اللحظة، أنت تقرأُ هذه الجملة! بالإنجليزيّة: You're reading this sentence right now. هذا هو الزمنُ المستمرّ.", None, emoji="⏱️")
L.trial("Try first:", [QC("Look! The students ___ football.", ["are playing", "play", "plays"], 0)])
L.film("What's happening now?", [
    H("الوحدةُ الرابعة: School life، الحياةُ في المدرسة. نبدأُ بأماكنِ المدرسة، ثمّ بالمضارعِ المستمرّ.", "School life", kick="Unit 4", sub="Present Continuous"),
    WORDS("أماكنُ في المدرسة: أيُّها تذهبُ إليه كلَّ يوم؟",
          [("🎨", "art room", "غرفةُ الفنّ"), ("🍽️", "canteen", "المقصف"), ("💻", "computer room", "مختبرُ الحاسوب"), ("🏀", "gym", "الصالةُ الرياضيّة"), ("🚪", "hallway", "الممرّ"), ("📚", "library", "المكتبة"), ("⚽", "playing fields", "الملاعب"), ("🧪", "science lab", "مختبرُ العلوم"), ("☕", "staffroom", "غرفةُ المعلّمين")], title="School places",
          stop=QC("Where do teachers sit and work between lessons?", ["the staffroom", "the canteen", "the gym"], 0)),
    CHAT("في الممرّ: عمر ينتظرُ صديقَه، فيمرُّ رائد.",
         [("🧑", "Hi Omar. What are you doing in the hallway? Basketball practice is starting in the gym now.", True), ("👦", "I'm not going to basketball practice today. I'm doing a science project with Laith and Malek, so we're staying in the library at lunchtime."), ("🧑", "With Malek? He's sitting in the staffroom with Mrs Alwakil. He's not feeling very well. He's waiting for his mum.", True)], title="In the hallway",
         stop=QC("Where is Malek now?", ["in the staffroom", "in the gym", "in the library"], 0)),
    CHAT("وفي المكتبة مع ليث.",
         [("👦", "Laith? I'm back. Malek isn't coming. He's going home."), ("🧒", "OK. We can't use the computers because the Grade 7 class are using them. But I'm finding out lots of information in this book.", True), ("👦", "Great! Are you writing it down?"), ("🧒", "Yes, I'm making notes in my notebook.", True)], title="In the library"),
    SENT("المضارعُ المستمرّ: am أو is أو are، ثمّ الفعلُ مع ing. نستعملُه لما يحدثُ الآن.",
         [("I'm having lunch at the moment.", ["'m having"], "+", "🥪"), ("He isn't coming.", ["isn't coming"], "−", "🚫"), ("Are you doing your homework? Yes, I am.", ["Are", "doing"], "?", "📒"), ("Where is she going?", ["is", "going"], "Wh-?", "❓")], title="Present Continuous",
         stop=QC("They ___ games now.", ["are playing", "is playing", "playing"], 0)),
    VFORM("قواعدُ التهجئة: نضيفُ ing، ونحذفُ e في آخرِ الفعل، ونضاعفُ الحرفَ الأخيرَ بعدَ حرفِ علّةٍ قصيرٍ واحد.",
          [("do", "doing", "➕"), ("write", "writing", "✂️", "/e/"), ("swim", "swimming", "✖️2", "/m/"), ("sit", "sitting", "✖️2", "/t/"), ("make", "making", "✂️", "/e/")], title="Spelling",
          stop=QC("run → ?", ["running", "runing", "runeing"], 0)),
    THEN("ومن الانتباه: المستمرُّ أيضاً لموقفٍ مؤقّت، لا يحدثُ بالضبطِ لحظةَ الكلام، مثل: I'm doing some new subjects this term.", "Now 🔴", "Temporary ⏳",
         [("🏃", "We're leaving right now. Do you want to come?", 0), ("🍳", "I can't talk now. I'm having breakfast.", 0), ("🇬🇧", "I'm learning English at school this year.", 1), ("📖", "I'm reading a great book this month.", 1)], title="Watch out!"),
])
L.life("شو بيصير بالصف؟", [
    S("class", "teacher", "Look around. What's happening in our classroom?", card=("👀", "What's happening?")),
    S("class", "boy", "I'm doing an exercise. Hamza is reading a book.", card=("📘", "is reading")),
    S("class", "girl", "A few students are talking … and they aren't listening! 😄", p="girl:point", card=("💬", "are talking")),
    S("class", "teacher", "And this term, what are you learning?", card=("⏳", "this term")),
    S("class", "boy", "This term I'm learning to play chess in the club.", stop=QC("«I'm learning chess this term» is …", ["a temporary situation", "happening right now only", "a fact forever"], 0)),
    CAREER("teacher", "مين بيوصف اللي بيصير لحظة بلحظة بشغله؟ المعلّق الرياضي: He's running, he's shooting!", "radio-studio", "المعلّقُ الرياضيّ"),
])
L.level(1, [
    QM("Match the place and the activity.", [("gym", "play basketball"), ("library", "read and do projects"), ("canteen", "have lunch"), ("science lab", "do experiments"), ("staffroom", "teachers sit and work"), ("computer room", "use computers")]),
    QTF("Omar is going to basketball practice.", False),
    QTF("The Grade 7 class are using the computers.", True),
    QTF("Laith is making notes in his notebook.", True),
])
L.level(2, [
    "Complete with the Present Continuous (affirmative or negative).",
    QF("Complete:", "Omar and Raed ___ (talk) in the staffroom.", ["aren't talking", "isn't talking", "don't talk"], 0),
    QF("Complete:", "Malek ___ (feel) well.", ["isn't feeling", "aren't feeling", "doesn't feeling"], 0),
    QF("Complete:", "Laith ___ (find out) information.", ["is finding out", "are finding out", "finding out"], 0),
    QF("Complete:", "Omar ___ (do) a project.", ["is doing", "does", "are doing"], 0),
    QF("Complete:", "The Grade 7 students ___ (use) the computers.", ["are using", "is using", "uses"], 0),
    QBINS("Now or a temporary situation?", [("Now 🔴", ""), ("Temporary ⏳", "")], [("We're leaving right now.", 0), ("I can't talk now. I'm having breakfast.", 0), ("I'm learning English at school this year.", 1), ("I'm doing some new subjects this term.", 1)]),
])
L.level(3, [
    QWRITE("Write five sentences about people in your classroom now. Use: do an exercise, play a game, read, sit on chairs, talk.", ["I'm …", "One person …", "A few students …", "Our teacher …", "A lot of students …"], min=30,
           checks=[("am/is/are + -ing", r"\b(am|is|are|'m|'s|'re)\s+(not\s+)?\w+ing\b")],
           model="I'm doing an exercise now. One person is reading a book. A few students aren't playing a game. Our teacher is talking. A lot of students are sitting on chairs."),
    QWRITE("Answer: What TV shows are you watching at the moment? Are you doing any after-school activities this term?", ["two answers"], min=15,
           model="I'm watching a nature show about the sea. This term I'm doing a football club after school."),
])
L.quiz([QC("She ___ (write) a letter now.", ["is writing", "is writeing", "writes"], 0), QC("___ you listening?", ["Are", "Is", "Do"], 0), QC("We play basketball in the …", ["gym", "staffroom", "library"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 2A
L = B.lesson(2, "u4-02-subjects-objects", "Vocabulary: school subjects and classroom objects", "38",
             "School subjects and definitions: in Biology we learn about animals and plants; History important events from the past; Physics electricity and atoms; Chemistry elements and substances; Physical Education (PE) exercise and sport; Art draw and paint; Maths numbers; Drama how to act; Digital Skills how to use computers and write computer programs; Geography countries and weather; Foreign Languages how to speak, read and write in a different language; listen and match six lessons with subjects (with your teacher); classroom objects: calculator, dictionary, folders, headphones, highlighter, keys, notebook, ruler, school backpack, textbook, tissues; "
             "pronunciation: syllables and word stress (SCI-ence, CHEM-is-try, CAL-cu-la-tor, bi-OL-o-gy, ed-u-CA-tion); describe a subject or object for your partner to guess (We have it on Mondays. We learn about animals and plants. It's Biology.).",
             ["Names eleven school subjects and what we learn in each", "Names eleven classroom objects", "Counts syllables and puts the stress in the right place"])
L.big("الأحياء، والكيمياء، والجغرافيا… وحقيبتُك فيها مسطرةٌ وقاموسٌ وقلمُ تظليل. كيف تقولُها كلَّها بالإنجليزيّة، وبالنبرةِ الصحيحة؟", None, emoji="🎒")
L.trial("Try first:", [QC("In ___, we learn about animals and plants.", ["Biology", "History", "Drama"], 0)])
L.film("Subjects and objects", [
    H("نتعلّمُ أسماءَ المواد، وأدواتِ الصفّ، وأين نضعُ النبرةَ في الكلمة.", "School subjects", kick="Lesson 2A", sub="Classroom objects"),
    SL("المواد وما نتعلّمُه في كلٍّ منها.",
       ["Biology: animals and plants 🌿", "History: important events from the past 🏛️", "Physics: electricity and atoms ⚡", "Chemistry: elements and substances 🧪", "PE: exercise and sport 🏃", "Art: draw and paint 🎨"], title="Subjects 1"),
    SL("والبقيّة.",
       ["Maths: numbers 🔢", "Drama: how to act 🎭", "Digital Skills: use computers and write programs 💻", "Geography: countries and weather 🌍", "Foreign Languages: speak, read and write in a different language 🗣️"], title="Subjects 2",
       stop=QC("In ___, we study elements and substances.", ["Chemistry", "Physics", "Geography"], 0)),
    WORDS("أدواتُ الصفّ وما في الحقيبة.",
          [("🧮", "calculator", "آلةٌ حاسبة"), ("📕", "dictionary", "قاموس"), ("🗂️", "folders", "ملفّات"), ("🎧", "headphones", "سمّاعات"), ("🖍️", "highlighter", "قلمُ تظليل"), ("🔑", "keys", "مفاتيح"), ("📓", "notebook", "دفتر"), ("📏", "ruler", "مسطرة"), ("🎒", "school backpack", "حقيبةٌ مدرسيّة"), ("📘", "textbook", "كتابٌ مدرسيّ"), ("🤧", "tissues", "محارمُ ورقيّة")], title="Classroom objects",
          stop=QC("You use a ___ to make words bright yellow.", ["highlighter", "ruler", "calculator"], 0)),
    SENT("النطق: نعدُّ المقاطع، ونقولُ المقطعَ المنبورَ بقوّة. المنبورُ مكتوبٌ بالأحرفِ الكبيرة.",
         [("SCI-ence (2)", ["SCI"], None, "🔬"), ("CHEM-is-try (3)", ["CHEM"], None, "🧪"), ("CAL-cu-la-tor (4)", ["CAL"], None, "🧮"), ("bi-OL-o-gy (4)", ["OL"], None, "🌿"), ("ed-u-CA-tion (4)", ["CA"], None, "🎓")], title="Syllables and stress",
          stop=QC("Where's the stress in «education»?", ["ed-u-CA-tion", "ED-u-ca-tion", "ed-U-ca-tion"], 0)),
    CHAT("لعبةُ التخمين: صِفْ مادّةً أو أداة، وصديقُك يخمّن.",
         [("👧", "We have it on Mondays. We learn about animals and plants."), ("👦", "It's Biology!", True), ("👧", "You use it in Maths to do difficult sums."), ("👦", "It's a calculator!", True)], title="Guess!"),
])
L.life("جدول بكرة", [
    S("home", "mom", "شو عندك بكرة؟ جهّز شنطتك.", card=("🎒", "school backpack")),
    S("home", "boy", "Tomorrow we have Maths, so I need my calculator and my ruler.", card=("🧮", "calculator")),
    S("home", "boy", "And English: my textbook, my notebook and the dictionary.", card=("📕", "dictionary")),
    S("home", "mom", "وما تنسى المفاتيح والمحارم!", card=("🔑", "keys · tissues")),
    S("home", "boy", "OK! And my favourite subject, Science… SCI-ence!", p="boy:happy", stop=QC("For Maths you need a …", ["calculator", "headphones", "highlighter"], 0)),
    CAREER("mom", "مين بيعمل جدول الحصص للمدرسة كلها؟ منسّق الجداول: Biology on Monday, Drama on Thursday.", "amman-library", "منسّقُ الجدولِ المدرسيّ", set="home"),
])
L.level(1, [
    QM("Match the subject and what you learn.", [("Biology", "animals and plants"), ("History", "important events from the past"), ("Physics", "electricity and atoms"), ("Chemistry", "elements and substances"), ("Geography", "countries and weather"), ("Drama", "how to act")]),
    QM("Match the object and the picture.", [("🧮", "calculator"), ("📏", "ruler"), ("🎧", "headphones"), ("🖍️", "highlighter"), ("📓", "notebook"), ("🤧", "tissues")]),
])
L.level(2, [
    QF("Complete:", "In ___, we exercise and play sport.", ["PE", "Art", "Maths"], 0),
    QF("Complete:", "In ___, we learn how to use computers and write computer programs.", ["Digital Skills", "Drama", "Physics"], 0),
    QF("Complete:", "In ___, we learn how to speak, read and write in a different language.", ["Foreign Languages", "History", "Geography"], 0),
    QF("Complete:", "In ___, we learn how to draw and paint.", ["Art", "Maths", "Biology"], 0),
    QBINS("How many syllables?", [("2", ""), ("3", ""), ("4", "")], [("science", 0), ("folders", 0), ("chemistry", 1), ("history", 1), ("calculator", 2), ("biology", 2), ("education", 2), ("dictionary", 2)]),
])
L.level(3, [
    QWRITE("Describe two school subjects or objects for a partner to guess. Don't say the word!", ["what you do with it", "when you have it"], min=20,
           model="We have it twice a week. We learn about countries, mountains and weather. (Geography) You put it on your ears to listen to music. (headphones)"),
    QWRITE("What's your favourite subject? What do you learn in it, and what do you need for it?", ["subject", "what you learn", "objects"], min=20,
           model="My favourite subject is Physics. We learn about electricity and atoms. I need my calculator, my notebook and my textbook."),
])
L.quiz([QC("In ___, we study numbers.", ["Maths", "Drama", "Art"], 0), QC("CHEM-is-try has … syllables.", ["three", "two", "four"], 0), QC("You look up new words in a …", ["dictionary", "folder", "ruler"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 3A
L = B.lesson(3, "u4-03-simple-vs-continuous", "Grammar: Present Simple and Present Continuous", "39",
             "No Pens Day Wednesday: it happens once a year, every year in the UK; the aim is to improve students' listening and speaking skills; thousands of schools join; for one day students put down their pens and don't write anything; Dalia Allaham, a student in Brighton: «On Wednesdays, we usually practise writing essays, but today we're talking about our favourite characters in the book that we're reading this term»; the Present Simple for regular actions and facts (We have art lessons twice a week; always, usually, every day, once a week); the Present Continuous for actions happening now and temporary situations (Today we're practising coding. This term I'm learning to paint; (right) now, at the moment, this week/month/term); PS, PC for now or PC temporary; "
             "choose (have, Are you eating, happens, 'm learning, Do you eat); Takeover Day email (happens, become, are, 'm sitting, have, 'm enjoying, are listening); speaking: what do you usually do after school on Wednesdays? are you learning to do something new at the moment?",
             ["Tells the Present Simple and the Present Continuous apart by their use and time expressions", "Chooses the right form in sentences and a text", "Talks about routines and things happening now or this term"])
L.big("يومٌ كاملٌ في المدرسةِ بلا أقلام! لا كتابة، فقط كلامٌ واستماع. يحدثُ مرّةً في السنة… واليومَ يحدثُ الآن!", None, emoji="🚫✏️")
L.trial("Try first:", [QC("We usually ___ essays on Wednesdays, but today we ___ about books.", ["write / 're talking", "are writing / talk", "writes / talking"], 0)])
L.film("Usually… but today", [
    H("زمنان: المضارعُ البسيطُ للعادةِ والحقيقة، والمستمرُّ لما يحدثُ الآن أو هذه الفترة.", "Present Simple vs Present Continuous", kick="Lesson 3A", sub="No Pens Day Wednesday"),
    EPAGE("«يومُ الأربعاءِ بلا أقلام» في بريطانيا: الهدفُ أن يتحسّنَ الاستماعُ والكلام.",
          ["No Pens Day Wednesday happens once a year, every year in the UK.", "The aim of the day is to improve students' listening and speaking skills.", "For one day, students put down their pens. They don't write anything all day.", "'On Wednesdays, we usually practise writing essays, but today we're talking about our favourite characters in the book that we're reading this term.'"], title="No Pens Day Wednesday", hl=["happens", "usually practise", "we're talking", "we're reading"],
          stop=QC("What's the aim of the day?", ["to improve listening and speaking", "to save pens", "to write more essays"], 0)),
    SP("المقارنة: انظرْ إلى كلماتِ الوقت، فهي تدلُّك على الزمن.",
       ("Present Simple · regular / facts", ["We have art lessons twice a week.", "always · usually · every day · once a week", "No Pens Day happens once a year."]),
       ("Present Continuous · now / temporary", ["Today we're practising coding.", "This term I'm learning to paint.", "(right) now · at the moment · this week/month/term"]), title="PS or PC?",
       stop=QC("Sports Day ___ once a year at our school.", ["happens", "is happening"], 0)),
    THEN("نصنّفُ جملَ النصّ: عادة، أو الآن، أو مؤقّت.", "PS · regular", "PC · now or temporary",
         [("📅", "No Pens Day Wednesday happens once a year.", 0), ("✍️", "On Wednesdays, we usually practise writing essays.", 0), ("💬", "Today we're talking about our favourite characters. (now)", 1), ("📖", "the book we're reading this term (temporary)", 1)], title="Which tense?"),
    EPAGE("يومُ تبادلِ الأدوار، Takeover Day: الطلّابُ يأخذونَ أدوارَ الكبار ليومٍ واحد.",
          ["Takeover Day happens once a year in my school.", "Some students become teachers for the day, others are cooks or school secretaries.", "I'm the assistant head teacher of my school today. At the moment, I'm sitting in a meeting about school meals.", "Head teachers have a lot of difficult meetings, but I'm enjoying this one. All the other teachers are listening to my opinions!"], title="Takeover Day", hl=["happens", "become", "are", "'m sitting", "have", "'m enjoying", "are listening"]),
])
L.life("الأربعاء", [
    S("class", "boy", "We usually have PE on Wednesdays. Why aren't we going to the gym?", p="boy:think", card=("🏀", "usually")),
    S("class", "teacher", "Today we're having a special day: we're talking, not writing!", card=("🚫✏️", "today")),
    S("class", "girl", "Cool! And this term I'm learning to code at the club.", card=("💻", "this term")),
    S("class", "teacher", "Great. Do you practise every day?", card=("📅", "every day")),
    S("class", "girl", "No, I practise twice a week.", stop=QC("«twice a week» goes with …", ["the Present Simple", "the Present Continuous"], 0)),
    CAREER("teacher", "مين بينظّم أيام مميزة بالمدرسة؟ منسّق الأنشطة: This week we're running Takeover Day.", "stadium", "منسّقُ الأنشطةِ المدرسيّة"),
])
L.level(1, [
    QBINS("PS, PC for now or PC temporary?", [("PS", "📅"), ("PC now", "🔴"), ("PC temporary", "⏳")],
          [("No Pens Day happens once a year.", 0), ("We usually practise writing essays.", 0), ("Today we're talking about our favourite characters.", 1), ("the book we're reading this term", 2), ("This term I'm learning to paint.", 2), ("We have art lessons twice a week.", 0)]),
    QBINS("Time expressions", [("Present Simple", ""), ("Present Continuous", "")], [("always", 0), ("every day", 0), ("once a week", 0), ("right now", 1), ("at the moment", 1), ("this term", 1)]),
])
L.level(2, [
    "Choose the correct form.",
    QF("Choose:", "We ___ Maths classes twice a week.", ["have", "are having"], 0),
    QF("Choose:", "___? Please don't eat near the computer.", ["Are you eating", "Do you eat"], 0),
    QF("Choose:", "Sports Day ___ once a year at our school.", ["happens", "is happening"], 0),
    QF("Choose:", "I ___ to write computer code this term.", ["'m learning", "learn"], 0),
    QF("Choose:", "___ meat or are you a vegetarian?", ["Do you eat", "Are you eating"], 0),
    "Complete the Takeover Day email.",
    QF("Complete:", "Some students ___ (become) teachers for the day.", ["become", "are becoming", "becomes"], 0),
    QF("Complete:", "At the moment, I ___ (sit) in a meeting about school meals.", ["'m sitting", "sit", "'m siting"], 0),
    QF("Complete:", "Head teachers ___ (have) a lot of difficult meetings,", ["have", "are having", "has"], 0),
    QF("Complete:", "but I ___ (enjoy) this one.", ["'m enjoying", "enjoy", "enjoys"], 0),
    QF("Complete:", "All the other teachers ___ (listen) to my opinions!", ["are listening", "listen", "is listening"], 0),
])
L.level(3, [
    QWRITE("Answer: What do you usually do after school on Wednesdays? Are you learning to do something new at the moment?", ["a routine (PS)", "something new (PC)"], min=25,
           checks=[("Present Simple", r"\b(usually|always|often|every)\b"), ("Present Continuous", r"\b(am|is|are|'m|'s|'re)\s+\w+ing\b")],
           model="On Wednesdays I usually go home, have lunch and do my homework. At the moment I'm learning to swim at the club near my house."),
])
L.quiz([QC("Look! It ___.", ["'s raining", "rains"], 0), QC("I ___ to school by bus every day.", ["go", "'m going"], 0), QC("«this term» goes with …", ["the Present Continuous (temporary)", "the Present Simple only"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 4A
L = B.lesson(4, "u4-04-reading-app-school", "Reading and Vocabulary: App development at a school", "40–41",
             "Imagine any school: order what's important (subjects, the building, opinions, sports, the distance from your house, friends at the same school); Active Reading, finding specific information: think about what information you need (a number, a name, a date), read quickly to find the parts with the information, don't worry about the rest; «App development at a school» by Abeer Alqadi: The Lab in Boston, USA, a school for students aged 14 to 19; students mix lessons with real work; the day starts at 9 a.m. and finishes at 5 p.m. like a working day; a free breakfast, smart uniforms, the school looks like the office of an internet tech company; an assembly in the school hall at 9 a.m., lessons usually start at 9.20; "
             "App Development Day: teams design, write and make an app with help from real app designers; students often test apps for app development companies near the school and sometimes get money for it; the canteen serves food all day, so students take a break when they need to; about 250 students; typical subjects (Maths, Foreign Languages, History), exams, and a qualification in designing apps; the students look happy and motivated; education collocations: do a subject / a project, take an exam / a break, get a qualification / good/bad grades, pass an exam; the King Abdullah II Schools for Excellence in each governorate (pass, subjects, projects); reflect: practical subjects, would you like to study at The Lab?",
             ["Finds specific information (numbers, places, times) in an article", "Uses education collocations with do, take, get and pass", "Discusses practical subjects and school life"])
L.big("مدرسةٌ تبدأُ في التاسعةِ وتنتهي في الخامسة مثلَ الشركات، وطلّابُها يصمّمونَ تطبيقاتٍ حقيقيّةً ويأخذونَ عليها مالاً!", "server-room", emoji="📱")
L.trial("Try first:", [QC("You ___ an exam. (succeed)", ["pass", "do", "take a"], 0)])
L.film("The Lab", [
    H("درسُ قراءة: مدرسةٌ لتطويرِ التطبيقات. المهارة: إيجادُ معلومةٍ محدّدة، رقماً أو اسماً أو وقتاً، بسرعة.", "App development at a school", kick="Lesson 4A", sub="Finding specific information"),
    SL("مهارةُ القراءة: إيجادُ المعلومةِ المحدّدة.",
       ["• Read the questions first. What do you need: a number, a name or a date?", "• Read the text quickly and find the parts with the information.", "• Don't worry about the rest of the text."], title="Active Reading"),
    EPAGE("الكاتبةُ عبير القاضي تزورُ مدرسةَ The Lab في بوسطن.",
          ["Today I'm visiting The Lab in Boston in the USA. It's a school for students between the ages of 14 and 19.", "Students mix lessons with real work and each day starts at 9 a.m. and finishes at 5 p.m., like a typical working day.", "Some students are already enjoying a free breakfast inside. They're all wearing uniforms.", "The school looks like the office of an internet tech company!"], title="Part 1", hl=["Boston", "14 and 19", "9 a.m.", "5 p.m.", "free breakfast"],
          stop=QC("How old are the students at the school?", ["14 to 19", "9 to 5", "about 250"], 0)),
    EPAGE("يومُ تطويرِ التطبيقات: فرقٌ تصمّمُ تطبيقاً، ومعها مصمّمونَ حقيقيّون.",
          ["Today is App Development Day and the students are doing projects in teams all day.", "Each team is designing, writing and making an app. The adults aren't teachers, they're real app designers.", "Students often test apps for the companies near the school and sometimes they get money for it.", "'The school serves food all day so students can take a break when they need to, like in the working world.'"], title="Part 2", hl=["doing projects", "test apps", "get money", "serves food all day", "take a break"],
          stop=QC("When does the canteen serve food?", ["all day", "at 1 p.m. only", "never"], 0)),
    EPAGE("الخاتمة: موادُّ عاديّة، وامتحانات، وشهادةٌ في تصميمِ التطبيقات.",
          ["In total, there are about 250 students at The Lab.", "They do typical subjects like Maths, Foreign Languages and History. They take exams, too.", "At the end of their time at the school, they also get a qualification in designing apps.", "The students look happy and motivated. They want to pass their exams and get good grades."], title="Part 3", hl=["about 250", "do typical subjects", "take exams", "get a qualification", "pass their exams", "get good grades"]),
    SP("تلازماتُ التعليم: أيُّ فعلٍ يأتي مع أيِّ كلمة؟",
       ("do / take", ["do a subject · do a project", "take an exam · take a break"]),
       ("get / pass", ["get a qualification · get good/bad grades", "pass an exam"]), title="Education collocations",
       stop=QC("Students ___ good grades.", ["get", "pass", "do"], 0)),
    EPAGE("وفي الأردن: مدارسُ الملكِ عبدِ اللهِ الثاني للتميّز، في كلِّ محافظة.",
          ["Jordan aims to have a King Abdullah II School for Excellence in each governorate of the country.", "Students are all of high ability and are expected to pass their exams with top marks.", "They do normal subjects such as Maths and English but also have labs for computers, science and vocational training.", "They can also do special projects in facilities which include a theatre and music hall."], title="Schools for Excellence", hl=["pass", "subjects", "projects"]),
])
L.life("مدرسة أحلامي", [
    S("class", "teacher", "Imagine you can study at any school. What's important to you?", card=("🏫", "dream school")),
    S("class", "boy", "For me, the subjects. I want to do a project in robotics.", card=("🤖", "do a project")),
    S("class", "girl", "And friends at the same school! وقريبة من البيت.", card=("📍", "distance")),
    S("class", "boy", "And I want to take a break when I need it, like at The Lab 😄", card=("☕", "take a break")),
    S("class", "teacher", "But you still need to pass your exams!", stop=QC("You ___ a break.", ["take", "pass", "get"], 0)),
    CAREER("boy", "مين بيصمم التطبيقات؟ مصمّم التطبيقات: We test apps for companies.", "server-room", "مصمّمُ التطبيقات"),
])
L.level(1, [
    "Complete the school profile.",
    QM("Match.", [("Name", "The Lab"), ("Where", "Boston, USA"), ("The school day starts", "9 a.m."), ("The school day finishes", "5 p.m."), ("Number of students", "about 250"), ("Subjects", "typical subjects and designing apps")]),
    QTF("Breakfast at the school is free.", True),
    QTF("The adults helping on App Development Day are teachers.", False),
    QTF("Students sometimes get money for testing apps.", True),
])
L.level(2, [
    QC("What do students often do for the app development companies near the school?", ["They test apps.", "They clean the offices.", "They sell apps in shops."], 0),
    QC("Which adjectives describe the students at the end?", ["happy and motivated", "tired and bored", "smart and quiet"], 0),
    QBINS("Which verb?", [("do", ""), ("take", ""), ("get", ""), ("pass", "")], [("a subject", 0), ("a project", 0), ("an exam", 1), ("a break", 1), ("a qualification", 2), ("good grades", 2)]),
    QF("Choose:", "Students are expected to ___ their exams with top marks.", ["pass", "make", "take"], 0),
    QF("Choose:", "They do normal ___ such as Maths and English.", ["subjects", "activities", "languages"], 0),
    QF("Choose:", "They can also do special ___ in a theatre and music hall.", ["projects", "practice", "qualifications"], 0),
])
L.level(3, [
    QWRITE("Reflect: Do you think practical subjects like designing computer games are useful or a waste of time? Would you like to study at a school like The Lab?", ["your opinion", "a reason", "would you like to"], min=30,
           model="I think practical subjects are very useful because we learn skills for real jobs. I'd like to study at a school like The Lab because I love computers and I want to design apps."),
])
L.quiz([QC("The Lab is in …", ["Boston, USA", "Amman", "London"], 0), QC("get a …", ["qualification", "exam", "project"], 0), QC("To find a number in a text, you …", ["read quickly and look for it", "read every word slowly", "start from the end only"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 5A
L = B.lesson(5, "u4-05-listening-journeys", "Listening and Vocabulary: unusual journeys to school", "42",
             "How long does your journey to school take? What do you do on the journey?; things in the photos: canal, ladder, plane, skaters; a podcast about three unusual journeys to school: students in China from a tiny village in the mountains who climb ladders on a cliff, students and workers who skate on the frozen Rideau Canal in Canada, and Theo Brown, a student who lives in Poland and flies to school or university in London because London is expensive (details and the correct answers with your teacher's recording); key details (understand the main facts); adjectives: dangerous, expensive, freezing, fun, tiny (a tiny village in the mountains, a dangerous journey for children, it's freezing, a fun way to get to school, London is really expensive).",
             ["Names things connected with journeys (canal, ladder, plane, skaters)", "Listens for key details in a podcast", "Uses adjectives to describe journeys (dangerous, expensive, freezing, fun, tiny)"])
L.big("سلالمُ على جبلٍ شاهق، وقناةٌ متجمّدةٌ تتزلّجُ عليها، وطائرةٌ كلَّ أسبوع… طرقٌ غريبةٌ للوصولِ إلى المدرسة!", None, emoji="🪜")
L.trial("Try first:", [QC("Very, very cold = …", ["freezing", "tiny", "fun"], 0)])
L.film("Unusual journeys to school", [
    H("درسُ استماع: بودكاست عن ثلاثِ رحلاتٍ غريبةٍ إلى المدرسة. نلتقطُ التفاصيلَ المهمّة.", "Unusual journeys", kick="Lesson 5A", sub="Key details"),
    WORDS("أشياءُ في الصور.",
          [("🌊", "canal", "قناةٌ مائيّة"), ("🪜", "ladder", "سُلَّم"), ("✈️", "plane", "طائرة"), ("⛸️", "skaters", "متزلّجون")], title="In the photos"),
    TALE("الرحلةُ الأولى في الصين: طلّابٌ من قريةٍ صغيرةٍ جدّاً في الجبال، يتسلّقونَ سلالمَ على جرفٍ عالٍ للوصولِ إلى المدرسة. رحلةٌ خطيرة! والتسجيلُ الكاملُ مع معلّمِك.",
         "mountain", [("🪜", 820, 520, "sway", 1.4), ("🧒", 780, 420, "bounce", 0.9, (820, 300)), ("🏘️", 1200, 220, "pop", 1.0), ("🏫", 400, 760, "pop", 1.1)], cap="China · a tiny village",
         stop=QC("The Chinese students are from a ___ village.", ["tiny", "freezing", "expensive"], 0)),
    TALE("الرحلةُ الثانية في كندا: قناةُ ريدو تتجمّدُ في الشتاء، فيتزلّجُ الناسُ عليها إلى المدرسةِ والعمل. الجوُّ متجمّد، لكنّها طريقةٌ ممتعة!",
         "snow", [("⛸️", 600, 600, "walk", 1.3, (1300, 600)), ("🎒", 640, 520, "walk", 0.7, (1340, 520)), ("❄️", 900, 200, "fall", 0.8)], cap="Canada · the Rideau Canal",
         stop=QC("Ice-skating! That's a ___ way to get to school.", ["fun", "tiny", "dangerous"], 0)),
    TALE("الرحلةُ الثالثة: الطالبُ ثيو براون يدرسُ في لندن، لكنّ لندن غاليةٌ جدّاً، فيعيشُ في بولندا ويطيرُ إلى الدراسة!",
         "city", [("✈️", 400, 300, "fly", 1.3, (1400, 260)), ("🏙️", 1400, 600, "pop", 1.2), ("💷", 800, 650, "bounce", 1.0)], cap="Theo Brown · Poland → London",
         stop=QC("London is really ___, so Theo lives in Poland.", ["expensive", "freezing", "fun"], 0)),
    WORDS("صفاتٌ للرحلات.",
          [("⚠️", "dangerous", "خطير"), ("💸", "expensive", "غالٍ"), ("🥶", "freezing", "متجمّدٌ جدّاً"), ("🎉", "fun", "ممتع"), ("🐜", "tiny", "صغيرٌ جدّاً")], title="Adjectives"),
])
L.life("طريقي عالمدرسة", [
    S("street", "girl", "How long does your journey to school take?", card=("⏱️", "How long?")),
    S("street", "boy", "About twenty minutes by bus. I usually listen to music.", card=("🚌", "by bus")),
    S("street", "girl", "I walk. It takes ten minutes, and in winter it's freezing!", card=("🥶", "freezing")),
    S("street", "boy", "At least we don't climb ladders like the students in China 😄", p="boy:happy", card=("🪜", "ladders")),
    S("street", "girl", "That's a dangerous journey!", stop=QC("A journey that can hurt you is …", ["dangerous", "fun", "tiny"], 0)),
    CAREER("boy", "مين بيخطط خطوط الباصات للمدارس؟ مخطّط النقل: The journey takes twenty minutes.", "abdali", "مخطّطُ النقل", set="street"),
])
L.level(1, [
    QM("Match the word and the picture.", [("🌊", "canal"), ("🪜", "ladder"), ("✈️", "plane"), ("⛸️", "skaters")]),
    QM("Match the journey and the place.", [("climbing ladders", "China"), ("skating on a canal", "Canada"), ("taking a plane", "Poland to London")]),
])
L.level(2, [
    "Complete the sentences from the podcast.",
    QF("Complete:", "These Chinese students are from a ___ village in the mountains.", ["tiny", "fun", "expensive"], 0),
    QF("Complete:", "That looks like a ___ journey for children.", ["dangerous", "tiny", "fun"], 0),
    QF("Complete:", "It looks cold – in fact, it's ___!", ["freezing", "expensive", "dangerous"], 0),
    QF("Complete:", "Ice-skating! That's a ___ way to get to school.", ["fun", "tiny", "freezing"], 0),
    QF("Complete:", "But London is really ___, so Theo lives in Poland.", ["expensive", "dangerous", "tiny"], 0),
])
L.level(3, [
    QWRITE("Describe your journey to school. How long does it take? How do you go? What do you usually do? Use two adjectives.", ["time", "transport", "what you do", "two adjectives"], min=30,
           checks=[("How long", r"(minute|hour)"), ("an adjective", r"\b(dangerous|expensive|freezing|fun|tiny|long|short|boring|cold)\b")],
           model="My journey to school takes about fifteen minutes. I go by car with my dad. I usually talk to him or look at the city. In winter the mornings are freezing, but the journey is short and fun."),
])
L.quiz([QC("very small = …", ["tiny", "expensive", "freezing"], 0), QC("People skate on a frozen …", ["canal", "ladder", "plane"], 0), QC("It costs a lot of money = it's …", ["expensive", "fun", "dangerous"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 6A
L = B.lesson(6, "u4-06-speaking-permission", "Speaking: asking for, giving and refusing permission", "43",
             "Muna and Nada in the library: Muna asks to borrow three things from Nada; Nada gives her two (the second is her calculator, Muna's is at home, but Nada needs it soon for Physics homework and suggests a calculator app on the phone) and refuses the last one because she's using it at the moment (listen to the full recording with your teacher); Speaking box: asking for permission (Can I borrow your phone, please? Could I borrow your calculator? Is it OK if I use your ruler?); saying yes (Yes, of course. Yes, sure. Here you are. Yes, that's fine. That's no problem.); saying no and giving a reason (No, sorry. I don't have one. I'm sorry, you can't. I'm using it now.); "
             "complete the conversations (Can I ask you a question? Yes, of course/sure. Is it OK if I use your dictionary? Sorry, but you can't. It's at home. Could I borrow your highlighter? Yes, that's fine. Here you are.); pairs: borrow your phone, look at your answers, open the window, go out with my friends, take a break, use your highlighter, move your backpack; role play.",
             ["Asks for permission politely with Can I, Could I and Is it OK if I", "Says yes politely", "Says no politely and gives a reason"])
L.big("تحتاجُ آلةً حاسبةً من صديقك، أو تريدُ أن تفتحَ النافذةَ في الصفّ. كيف تستأذنُ بأدب؟ وكيف ترفضُ بلطف؟", None, emoji="🙋")
L.trial("Try first:", [QC("A polite way to ask:", ["Could I borrow your ruler?", "Give me your ruler.", "Ruler, now!"], 0)])
L.film("Can I borrow …?", [
    H("درسُ محادثة: نطلبُ الإذن، ونقبل، ونرفضُ مع ذكرِ السبب.", "Asking for permission", kick="Lesson 6A", sub="Speaking"),
    CHAT("في المكتبة: منى تجلسُ قربَ صديقتِها ندى وتستعيرُ منها أشياء. (هنا الحوارُ مختصر، والتسجيلُ الكاملُ مع معلّمِك)",
         [("👧", "Hi, is anyone sitting here?"), ("👩", "Hi, Muna. No … That's all my stuff. Sorry.", True), ("👧", "Thanks. Can I borrow your …, please?"), ("👩", "Yes, of course. Here you are.", True)], title="In the library"),
    CHAT("ثمّ تطلبُ آلتَها الحاسبة: آلةُ منى في البيت، وندى عندها واجبُ فيزياء.",
         [("👧", "Nada, could I borrow your calculator? Mine is at home."), ("👩", "Yes, sure. But I have Physics homework today, so I need it soon. There are apps, you know … for your phone.", True), ("👧", "I know, but I don't have one. Just one more thing … Is it OK if I use your …?"), ("👩", "No, sorry, you can't. I'm using it at the moment. OK?", True)], title="One more thing …",
         stop=QC("Why does Nada say no to the last thing?", ["She's using it at the moment.", "She doesn't have one.", "It's at home."], 0)),
    SL("صندوقُ المحادثة: نطلب.",
       ["Can I borrow your phone, please?", "Could I borrow your calculator?", "Is it OK if I use your ruler?"], title="Asking for permission"),
    SP("ونجيبُ بنعم، أو بلا مع ذكرِ السبب.",
       ("Saying yes", ["Yes, of course.", "Yes, sure. Here you are.", "Yes, that's fine.", "That's no problem."]),
       ("Saying no + a reason", ["No, sorry. (I don't have one.)", "I'm sorry, you can't. (I'm using it now.)"]), title="Answering",
       stop=QC("A polite «no»:", ["I'm sorry, you can't. I'm using it now.", "No.", "Never!"], 0)),
])
L.life("بالصف", [
    S("class", "boy", "Excuse me, Miss. Is it OK if I open the window?", card=("🪟", "Is it OK if …?")),
    S("class", "teacher", "Yes, that's fine. It's hot today.", card=("✅", "Yes, that's fine")),
    S("class", "girl", "Could I borrow your highlighter, Sami?", card=("🖍️", "Could I …?")),
    S("class", "boy", "I'm sorry, you can't. I'm using it now. But you can use my pencil.", p="boy:point", card=("🙅", "a reason")),
    S("class", "girl", "That's no problem. Thanks!", stop=QC("«Yes, sure. ___ are.»", ["Here you", "There you", "Here we"], 0)),
    CAREER("teacher", "مين بيعير الكتب للناس بشغله؟ أمين المكتبة: Yes, of course. Here you are.", "amman-library", "أمينُ المكتبة"),
])
L.level(1, [
    QBINS("Asking, yes or no?", [("Asking", "🙋"), ("Yes", "✅"), ("No", "🙅")],
          [("Can I borrow your phone, please?", 0), ("Is it OK if I use your ruler?", 0), ("Could I borrow your calculator?", 0), ("Yes, of course.", 1), ("That's no problem.", 1), ("Yes, that's fine.", 1), ("I'm sorry, you can't.", 2), ("No, sorry. I don't have one.", 2)]),
    QTF("Nada gives Muna all three things.", False),
    QTF("Muna's calculator is at home.", True),
])
L.level(2, [
    "Complete the conversations.",
    QF("Complete:", "A: ___ ask you a question? B: Yes, of course.", ["Can I", "Do I", "Am I"], 0),
    QF("Complete:", "A: Is it ___ I use your dictionary?", ["OK if", "fine to", "if OK"], 0),
    QF("Complete:", "B: ___, but you can't. It's at home.", ["Sorry", "Sure", "Of course"], 0),
    QF("Complete:", "A: Could ___ your highlighter?", ["I borrow", "you borrow", "I lend"], 0),
    QF("Complete:", "B: Yes, that's fine. ___ are.", ["Here you", "There you", "Here it"], 0),
    QO("Put the conversation in order.", ["Could I borrow your ruler, please?", "Yes, sure. Here you are.", "Thank you!"]),
])
L.level(3, [
    QSAY("Ask for permission and answer. Say it out loud.", [("📱", "Can I borrow your phone, please? No, sorry. I don't have it with me."), ("🪟", "Is it OK if I open the window? Yes, of course."), ("☕", "Could I take a break? Yes, that's fine.")]),
    QWRITE("Write two short conversations: one where the answer is yes and one where it is no with a reason. Use: look at your answers, go out with my friends, move your backpack.", ["asking", "yes", "no + reason"], min=30,
           checks=[("asking", r"(Can I|Could I|Is it OK if I)"), ("a reason", r"\b(because|I'm|I’m|It's|It’s)\b")],
           model="A: Is it OK if I move your backpack? B: Yes, sure. That's no problem.\nA: Could I look at your answers? B: I'm sorry, you can't. It's a test!"),
])
L.quiz([QC("Could I borrow your pen? – Yes, ___.", ["of course", "you can't", "I'm using it"], 0), QC("When you say no, you should …", ["give a reason", "say nothing", "walk away"], 0), QC("Is it OK ___ I use your ruler?", ["if", "that", "for"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 7A
L = B.lesson(7, "u4-07-writing-forum-post", "Writing: an internet forum post", "44–45",
             "The forum question «What is a typical day like at an international school in Jordan?» and Mariam's answer: she's 14, in Grade 8 at an international school in Amman; she arrives on the bus at 7.45 a.m., the school day starts at 8.15; two hours of lessons including Arabic, English, Maths, Science and PE; English is her best subject; at 10.30 a.m. a half-hour break, she usually chats with her friends; three more lessons, then a break from 1.15 to 1.30 p.m., she often has a quick snack; two more lessons before school ends at 2.50 p.m.; a lot of afternoon clubs and activities (art, crafts club and sports); this term she's doing robotics; three topics she mentions (extra activities after school, her favourite subject, sports); "
             "Writing box: introduce yourself (name, school, age, year), what happens in the morning, what happens at break, the afternoon and after-school activities; Watch Out!: use pronouns to avoid repeating nouns (English → it, sandwiches → them, Mrs Alsarrai → she, the playing fields → they); compare your school and Mariam's school; writing task: write about your school, use pronouns and the linking words and, but and then.",
             ["Reads a forum post about a school day for times and details", "Uses pronouns to avoid repeating nouns", "Writes a forum post about a typical day at school with and, but and then"])
L.big("سؤالٌ في منتدى على الإنترنت: كيف يبدو يومٌ عاديٌّ في مدرستِك؟ مريم من عمّان أجابت… والآن دورُك!", None, emoji="💬")
L.trial("Try first:", [QC("I love English. ___ is my best subject.", ["It", "They", "She"], 0)])
L.film("A typical day", [
    H("درسُ كتابة: منشورٌ في منتدى على الإنترنت عن يومٍ مدرسيّ. نتعلّمُ الضمائرَ لنتجنّبَ التكرار.", "An internet forum post", kick="Lesson 7A", sub="Writing"),
    EPAGE("جوابُ مريم: الصباح.",
          ["I'm at an international school in Amman. I'm 14 and I'm in Grade 8.", "I arrive at school on the bus at 7.45 a.m. Our school day starts at 8.15.", "Then we have two hours of lessons. These include Arabic, English, Maths, Science and PE.", "I really enjoy English. It's my best subject."], title="Mariam · morning", hl=["7.45 a.m.", "8.15", "It's my best subject"],
          stop=QC("What's Mariam's best subject?", ["English", "Maths", "PE"], 0)),
    EPAGE("الاستراحات، والعصر.",
          ["At 10.30 a.m. there is a half-hour break. I usually have a chat with my friends.", "Then there are three more lessons before another break from 1.15 p.m. to 1.30 p.m. I often have a quick snack.", "We have two more lessons before school ends at 2.50 p.m.,", "but there are a lot of afternoon clubs and activities which include art, crafts club and sports. This term, I'm doing robotics!"], title="Mariam · breaks and afternoon", hl=["10.30 a.m.", "1.15", "2.50 p.m.", "robotics"],
          stop=QC("When does school end?", ["at 2.50 p.m.", "at 1.30 p.m.", "at 10.30 a.m."], 0)),
    SL("صندوقُ الكتابة: أربعةُ أجزاء.",
       ["1 Introduce yourself: I'm at … school in … I'm in Grade …", "2 The morning: Our school day starts at … Then we have …", "3 Break: I usually chat with … I often have …", "4 Afternoon: We have … lessons before school ends at … There are a lot of afternoon clubs which include … This term, I'm doing …"], title="Writing box"),
    VFORM("انتبه! نستعملُ الضمائرَ بدلَ تكرارِ الاسم.",
          [("English is my best subject.", "It is my best subject.", "📘", "/it/"), ("I can't stand sandwiches!", "I can't stand them!", "🥪", "/them/"), ("Mrs Alsarrai is not in school today.", "She is not in school today.", "👩‍🏫", "/she/"), ("The playing fields are really big!", "They are really big!", "⚽", "/they/")], title="Watch out! Pronouns",
          stop=QC("We have great playing fields. ___ are really big!", ["They", "It", "Them"], 0)),
    SENT("ونربطُ الجملَ بـ and وbut وthen.",
         [("I arrive at 7.45 and the school day starts at 8.15.", ["and"], None, "➕"), ("School ends at 2.50, but there are a lot of clubs.", ["but"], None, "↔️"), ("Then we have two hours of lessons.", ["Then"], None, "➡️")], title="Linking words"),
])
L.life("مدرستي ومدرسة مريم", [
    S("class", "girl", "Our school day starts at 7.30, earlier than Mariam's!", card=("⏰", "7.30")),
    S("class", "boy", "We don't have robotics, but we have a great science lab. It's new!", card=("🧪", "It's new")),
    S("class", "girl", "At break I usually play with my friends. Then we have three lessons.", card=("➡️", "Then")),
    S("class", "boy", "I like our Maths teacher. She's funny.", p="boy:happy", card=("👩‍🏫", "She")),
    S("class", "girl", "يلّا نكتب منشور عن مدرستنا!", stop=QC("Mr Ali is our PE teacher. ___ is very kind.", ["He", "It", "They"], 0)),
    CAREER("girl", "مين بيدير المنتديات والمواقع ويراجع المنشورات؟ مشرف المحتوى الرقمي: Write a clear post, please.", "server-room", "مشرفُ المحتوى الرقميّ"),
])
L.level(1, [
    "Which three topics does Mariam mention?",
    QBINS("Mentioned or not?", [("Mentioned ✅", ""), ("Not mentioned ✗", "")], [("extra activities after school", 0), ("her favourite subject", 0), ("sports", 0), ("the computers at school", 1), ("the food at lunchtime", 1)]),
    QM("Match the time and what happens.", [("7.45 a.m.", "Mariam arrives on the bus"), ("8.15", "the school day starts"), ("10.30 a.m.", "a half-hour break"), ("1.15–1.30 p.m.", "another break"), ("2.50 p.m.", "school ends")]),
])
L.level(2, [
    "Replace the underlined words with a pronoun.",
    QF("Choose:", "I never bring sandwiches to school. I can't stand ___!", ["them", "it", "they"], 0),
    QF("Choose:", "We like the Maths teacher, Mrs Alsarrai, but ___ is not in school today.", ["she", "her", "it"], 0),
    QF("Choose:", "We have great playing fields at our school. ___ are really big!", ["They", "It", "Them"], 0),
    QF("Choose:", "You can buy soup, rice and salads. A lot of ___ is very healthy.", ["it", "them", "they"], 0),
    QERR("Which sentence repeats a noun instead of using a pronoun?", ["I really enjoy English. It's my best subject.", "Our library is big. The library has 3,000 books.", "My friends are kind. They help me."], 1,
         ["Our library is big. It has 3,000 books.", "Our library is big. They has 3,000 books.", "Our library is big. She has 3,000 books."], 0, why="We use «it» for one thing."),
])
L.level(3, [
    QWRITE("Writing task: write a forum post about a typical day at your school. Use the Writing box, pronouns and the linking words and, but and then.", ["introduce yourself", "the morning", "break", "the afternoon and activities"], min=80,
           checks=[("Grade", r"Grade\s*\d"), ("a time", r"\d{1,2}[.:]\d{2}"), ("then", r"\b[Tt]hen\b"), ("but", r"\bbut\b"), ("a pronoun", r"\b(It|They|She|He|it|they|them)\b")],
           model="I'm at a public school in Irbid. I'm 13 and I'm in Grade 8.\n\nI walk to school with my brother and I arrive at 7.30 a.m. Our school day starts at 7.45 with an assembly. Then we have three lessons. These include Arabic, Maths and Science. I really enjoy Science. It's my favourite subject.\n\nAt 10 a.m. there is a break. I usually chat with my friends in the playground and I often have a sandwich.\n\nWe have four more lessons before school ends at 1.30 p.m., but there are some clubs in the afternoon. This term, I'm doing the reading club."),
])
L.quiz([QC("Mariam's school is in …", ["Amman", "Irbid", "Aqaba"], 0), QC("Pronouns help us …", ["avoid repeating nouns", "add more nouns", "write longer sentences only"], 0), QC("This term, I ___ robotics.", ["'m doing", "do", "does"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ Life Skills
L = B.lesson(8, "ls2-01-exam-stress", "Life Skills: how to manage exam stress", "46–47",
             "Order situations from least to most stressful (you lose your phone, you wake up late with no time for breakfast, no internet during a school project, end of year exams start tomorrow, you are sitting an important exam); what can you do to avoid stress?; «Taking stress out of exams» by Zeina Alsa'ati, director of the Student Support Centre: pre-exam stress makes you feel bad and stops you thinking clearly; tips: 1 Be organised and start early (a good study plan, which subjects every day and how much time, don't wait until just before the exam); 2 Make it interesting (a short break every 45–60 minutes, change the subject when you feel tired, study with a friend); 3 Don't be afraid to ask (ask your teacher for help); "
             "4 Healthy body, healthy brain (don't study all the time, do sport, go to the gym or for a walk); 5 Eat and sleep well (eight hours' sleep, a healthy diet, avoid drinks with caffeine); 6 Don't keep your stress to yourself (talk to your mum, dad, a friend or a teacher); Life Skills box: start revising early, take short breaks, eight hours' sleep, a healthy diet, physical exercise, ask your teacher, talk to someone, go to bed early the night before, a good breakfast, don't be late, read the exam paper carefully, make a plan and answer the easy questions first; project: plan a revision timetable for a test in two weeks and present it.",
             ["Orders stressful situations and suggests ways to avoid stress", "Matches six tips with their headings in an article", "Plans a revision timetable with study, breaks, exercise and sleep"])
L.big("ليلةَ الامتحان: قلبٌ يدقّ، وأفكارٌ مشوّشة. التوتّرُ طبيعيّ، لكنْ هناك طرقٌ ذكيّةٌ لتخفيفِه.", "alarm-clock", emoji="😮‍💨")
L.trial("Try first:", [QC("A good way to reduce exam stress:", ["make a study plan and start early", "study all night without sleep", "drink a lot of coffee"], 0)])
L.film("Taking stress out of exams", [
    H("مهاراتُ الحياة: كيف تديرُ توتّرَ الامتحانات؟ ستُّ نصائحَ من مديرةِ مركزِ دعمِ الطلّاب.", "How to manage exam stress", kick="Life Skills", sub="Units 3–4"),
    LEVELS("نرتّبُ المواقفَ من الأقلِّ توتّراً إلى الأكثر، وكلٌّ يرتّبُها بطريقتِه.",
           [("You lose your phone.", "📱"), ("You wake up late, no breakfast.", "⏰"), ("No internet during a school project.", "📶"), ("End of year exams start tomorrow.", "📅"), ("You are sitting an important exam.", "📝")]),
    EPAGE("المقدّمة: التوتّرُ قبلَ الامتحانِ يشعرُك بالسوء ويمنعُك من التفكيرِ بوضوح.",
          ["Pre-exam stress is one of the biggest problems in students' lives.", "It makes you feel bad and stops you from thinking clearly.", "So here are my tips to help you revise, relax and reduce the stress of exams."], title="Zeina Alsa'ati · Student Support Centre"),
    SL("النصائحُ من 1 إلى 3.",
       ["1 Be organised and start early: have a good study plan. Decide which subjects to study every day. Don't wait until just before the exam.", "2 Make it interesting: take a short break every 45–60 minutes. Change the subject when you feel tired. Study with a friend.", "3 Don't be afraid to ask: ask your teacher for help. All teachers want their students to do well."], title="Tips 1–3",
       stop=QC("How often should you take a short break?", ["every 45–60 minutes", "every 5 minutes", "every 3 hours"], 0)),
    SL("والنصائحُ من 4 إلى 6.",
       ["4 Healthy body, healthy brain: don't study all the time. Do some sport, go to the gym or just go for a walk!", "5 Eat and sleep well: try to get eight hours' sleep every night. Eat a healthy diet and avoid drinks with caffeine.", "6 Don't keep your stress to yourself: talk to your mum, your dad, a friend or a teacher. We all need help sometimes."], title="Tips 4–6",
       stop=QC("How many hours' sleep should you try to get?", ["eight", "five", "twelve"], 0)),
    EPAGE("صندوقُ مهاراتِ الحياة: الملخّص.",
          ["Start revising a long time before the exam, but don't study all the time – take short breaks often.", "Take care of yourself: get eight hours' sleep, have a healthy diet and get lots of physical exercise.", "Ask your teacher to explain complicated things and talk to someone if you feel stressed.", "The night before the exam, go to bed early. In the morning have a good breakfast, but don't be late.", "Read the exam paper carefully, make a plan and answer the easy questions first."], title="Life Skills box", hl=["revising", "breaks", "eight", "exercise", "teacher", "talk", "early", "late", "carefully", "answer"]),
])
L.life("قبل الامتحان", [
    S("home", "boy", "My Maths exam is in two weeks. I'm so stressed!", p="boy:think", card=("😰", "stressed")),
    S("home", "dad", "Let's make a study plan. Which subjects every day?", card=("📅", "a study plan")),
    S("home", "boy", "Maths for one hour, then a short break, then English.", card=("☕", "short breaks")),
    S("home", "dad", "And a walk in the evening, and eight hours' sleep. No energy drinks!", card=("😴", "eight hours")),
    S("home", "boy", "And if I don't understand something, I'll ask my teacher.", p="boy:happy", stop=QC("Tip: «Don't keep your stress to …»", ["yourself", "your teacher", "the exam"], 0)),
    CAREER("dad", "مين بيساعد الطلاب يخففوا توترهم؟ المرشد التربوي: Talk to someone, we all need help sometimes.", "amman-library", "المرشدُ التربويّ", set="home"),
])
L.level(1, [
    "Match the headings and the tips.",
    QM("Match.", [("Tip 1: have a study plan", "Be organised and start early"), ("Tip 2: breaks and studying with a friend", "Make it interesting"), ("Tip 3: ask your teacher", "Don't be afraid to ask"), ("Tip 4: sport and walking", "Healthy body, healthy brain"), ("Tip 5: sleep and diet", "Eat and sleep well"), ("Tip 6: talk to someone", "Don't keep your stress to yourself")]),
    QTF("It's a good idea to study all the time before an exam.", False),
    QTF("Drinks with caffeine can stop you from sleeping well.", True),
])
L.level(2, [
    "Complete the Life Skills box.",
    QF("Complete:", "Start ___ a long time before the exam.", ["revising", "sleeping", "talking"], 0),
    QF("Complete:", "Don't study all the time – take short ___ often.", ["breaks", "exams", "notes"], 0),
    QF("Complete:", "Try to get ___ hours' sleep every night.", ["eight", "three", "eleven"], 0),
    QF("Complete:", "Get lots of physical ___.", ["exercise", "caffeine", "stress"], 0),
    QF("Complete:", "Ask your ___ to explain complicated things.", ["teacher", "phone", "friend's dog"], 0),
    QF("Complete:", "The night before the exam, go to bed ___.", ["early", "late", "never"], 0),
    QF("Complete:", "Have a good breakfast, but don't be ___ for your exam.", ["late", "early", "ready"], 0),
    QF("Complete:", "Read the exam paper ___, make a plan and ___ the easy questions first.", ["carefully / answer", "quickly / skip", "never / answer"], 0),
])
L.level(3, [
    QWRITE("Project: you have an important test in two weeks. Plan your revision timetable: which subjects, when and where to study, breaks and friends, exercise, sleep.", ["subjects", "when and where", "breaks", "exercise", "sleep"], min=50,
           checks=[("subjects", r"(Maths|English|Science|Arabic|History|Physics|Biology|Chemistry|Geography)"), ("a break", r"break"), ("sleep", r"sleep|bed")],
           model="Week 1: I study Maths from 4 to 5 p.m. and English from 5.15 to 6 p.m. at my desk at home. I take a 15-minute break between the subjects. At 6.30 I go for a walk with my friend. Week 2: I revise Science and do old exam questions. I sleep at 9.30 p.m. every night and get eight hours' sleep. On Friday I see my friends and relax."),
])
L.quiz([QC("Pre-exam stress stops you …", ["thinking clearly", "eating", "walking"], 0), QC("In an exam, answer ___ questions first.", ["the easy", "the hardest", "no"], 0), QC("«Healthy body, healthy brain» is about …", ["exercise", "sleep only", "asking teachers"], 0)])
L.save()
