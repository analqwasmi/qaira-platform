"""Grade 8 English (Jordan High Note), semester 2 · Unit 8 «Smart future» (Student's Book pp 26–37).
1A Vocabulary and grammar: «Tomorrow's world», gadgets, will/won't for predictions, will be able to.
2A Vocabulary: computer equipment and computer verbs.
3A Grammar: adverbs of manner.
4A Listening and vocabulary: conversations about technology, discover / invent / develop / test / produce.
5A Speaking: giving opinions, agreeing and disagreeing (the Internet of Things).
6A Reading and vocabulary: «Will your computer ever know how you are feeling?», pronouns, feelings.
7A Writing: a notice (LOST! / FOR SALE!).
Life Skills: how to use the Internet in a safe way (pp 36–37)."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from en import *
from sci import LEVELS, DEF

B = Book(8, "english", 2, lang="en")
B.unit(8, "Smart future")

# ------------------------------------------------------------------------------------------------ 1A
L = B.lesson(1, "u8-01-gadgets-will", "Vocabulary and Grammar: gadgets, will/won't for predictions", "26–27",
             "Gadgets: 3D printer, charger, drone, health tracker, smartphone, tablet, smartwatch, virtual reality headset, wireless headphones; «Tomorrow's world: a guide to the next thirty years»: A What will shopping be like? (by 2030 people will buy over thirty percent of things online, drones will deliver most of them in less than half an hour, many real shops won't have checkouts, you will be able to take things and pay automatically and get a receipt later); B How will money change? (in 2040 most countries will use digital money, no paper notes or coins, we will pay with smartphones or smartwatches, batteries will be better so we won't need to carry a charger); C Where will we live? (by 2050 the population will be 9.6 billion, seventy-five percent will live in cities, in huge smart apartment buildings over ten kilometres tall, virtual reality part of everyday life, houses won't need windows, virtual windows); D How will we look after our health? (by 2055 technology will analyse our health all day, clothes with tiny health trackers will contact our doctor, 3D printers will make body parts such as skin or even a heart); "
             "will/won't + infinitive for predictions: + In a few years, I will ('ll) leave home. − In twenty years, people will not (won't) use paper money. ? Will you study languages at university? Yes, I will./No, I won't. Wh-? When will you leave home?; time expressions: next year, in ten years, by 2050; Watch Out!: can → will be able to (We will be able to go on holiday without leaving our homes); practice: robot assistants, petrol cars won't exist by 2050, scientists will live on the Moon, people won't need to study languages by 2200; personal predictions with buy, go, drive, live.",
             ["Names nine modern gadgets", "Makes predictions with will and won't", "Uses will be able to for future ability"])
L.big("دروناتٌ توصلُ مشترياتِك في نصفِ ساعة، ونقودٌ رقميّة، وطابعاتٌ ثلاثيّةُ الأبعادِ تطبعُ قلباً! كيف سيكونُ العالمُ بعدَ ثلاثين سنة؟", "robot-surgery", emoji="🤖")
L.trial("Try first:", [QC("By 2040, there ___ any paper notes or coins.", ["won't be", "isn't", "not will be"], 0)])
L.film("Tomorrow's world", [
    H("الوحدةُ الثامنة: مستقبلٌ ذكيّ. نتنبّأُ بالمستقبل بـ will.", "Smart future", kick="Unit 8", sub="Tomorrow's world"),
    WORDS("الأجهزةُ الذكيّة.",
          [("🖨️", "3D printer", "طابعةٌ ثلاثيّةُ الأبعاد"), ("🔌", "charger", "شاحن"), ("🛸", "drone", "طائرةٌ بلا طيّار"), ("⌚", "health tracker", "متتبّعُ الصحّة"), ("📱", "smartphone", "هاتفٌ ذكيّ"), ("📲", "tablet", "جهازٌ لوحيّ"), ("⌚", "smartwatch", "ساعةٌ ذكيّة"), ("🥽", "virtual reality headset", "نظّارةُ الواقعِ الافتراضيّ"), ("🎧", "wireless headphones", "سمّاعاتٌ لاسلكيّة")], title="Gadgets"),
    EPAGE("A بحلول 2030: التسوّق. B بحلول 2040: المال.",
          ["By 2030, people will buy over thirty percent of things online and drones will deliver most of them in less than half an hour.", "Many shops won't have checkouts anymore. You will be able to take the things that you need and you will automatically pay.", "In 2040, most countries will use digital money. There won't be any paper notes or coins and we will use smartphones or smartwatches to pay.", "Their batteries will be better, so we won't need to carry a charger with us all the time!"],
          title="A shopping · B money", hl=["will buy", "will deliver", "won't have", "will be able to", "won't be", "won't need"],
          stop=QC("Heading A: What will ___ be like?", ["shopping", "money", "health"], 0)),
    EPAGE("C بحلول 2050: أين سنسكن؟ D بحلول 2055: صحّتُنا.",
          ["By 2050, the population of the world will be 9.6 billion and seventy-five percent of people will live in cities, in huge smart apartment buildings over ten kilometres tall.", "Virtual reality will be a big part of our lives. Houses won't even need windows – virtual windows will look completely real.", "We will use technology to analyse our health all day. Our clothes will have tiny health trackers which will contact our doctor.", "3D printers will be able to make new body parts such as skin or even a heart!"],
          title="C live · D health", hl=["will be 9.6 billion", "will live", "won't even need", "will contact", "will be able to"],
          stop=QC("What will contact our doctor?", ["tiny health trackers in our clothes", "drones", "virtual windows"], 0)),
    DEF("نستخدمُ will أو won't مع المصدر للتنبّؤِ بالمستقبل.", "التنبّؤ", "will/won't + infinitive", "predictions about the future"),
    SP("جدولُ will.",
       ("+ and −", ["In a few years, I will ('ll) leave home.", "In twenty years, people will not (won't) use paper money."]),
       ("? and Wh-?", ["Will you study languages at university?", "Yes, I will. / No, I won't.", "When will you leave home?"]), title="Will",
       stop=QC("We use will + …", ["infinitive (without to)", "to + infinitive", "-ing"], 0)),
    SP("Watch Out! can في المستقبل تصبح will be able to.",
       ("Present", ["We can travel all over the world."]),
       ("Future", ["We will be able to go on holiday without leaving our homes.", "Time expressions: next year, in ten years, by 2050"]), title="will be able to",
       stop=QC("In 2060, robots ___ cook for us.", ["will be able to", "will can", "can will"], 0)),
])
L.life("بعد عشرين سنة", [
    S("home", "boy", "Dad, do you think I will have a robot assistant?", card=("🤖", "Will … ?")),
    S("home", "dad", "Yes, you will! And you won't need a driving licence. Cars will drive themselves.", card=("🚗", "won't need")),
    S("home", "boy", "Will we be able to go to the Moon on holiday?", card=("🌙", "will be able to")),
    S("home", "dad", "Maybe in 100 years!", stop=QC("«won't» = …", ["will not", "want not", "was not"], 0)),
    CAREER("dad", "مين بيصمّم الدرونات والروبوتات؟ مهندس الروبوتات: Drones will deliver most things in less than half an hour.", "pepper-robot", "مهندسُ الروبوتات", set="home"),
])
L.level(1, [
    QM("Match the heading and the text.", [("A What will shopping be like?", "Drones will deliver things."), ("B How will money change?", "There won't be any paper notes."), ("C Where will we live?", "Huge smart apartment buildings"), ("D How will we look after our health?", "Clothes with health trackers")]),
    QM("Match the gadget and what it does.", [("charger", "gives power to a battery"), ("drone", "flies without a pilot"), ("health tracker", "checks your health"), ("3D printer", "makes objects"), ("wireless headphones", "play music without a cable")]),
])
L.level(2, [
    "Complete with will or won't.",
    QF("Complete:", "In ten years, many homes ___ have a robot assistant to help clean.", ["will", "won't", "are"], 0),
    QF("Complete:", "By 2050, petrol cars ___ exist any more and all transport will be electric.", ["won't", "will", "don't"], 0),
    QF("Complete:", "In 100 years, thousands of scientists ___ live on the Moon.", ["will", "won't", "do"], 0),
    QF("Complete:", "By 2200, people ___ need to study languages because there will be only one language.", ["won't", "will", "aren't"], 0),
    QC("We use will/won't to talk about …", ["future predictions", "future plans that are arranged", "the past"], 0),
    QERR("Find the mistake.", ["I will to buy a new phone.", "She won't drive.", "Will you live here?"], 0, ["I will buy a new phone.", "I will buying a new phone.", "I wills buy a new phone."], 0, why="will + infinitive without to."),
])
L.level(3, [
    QWRITE("Make four predictions about you with will/won't (buy, go, drive, live). Then write two questions for your partner.", ["four predictions", "two questions"], min=35,
           checks=[("will", r"\bwill\b"), ("won't", r"\b(won't|will not)\b"), ("question", r"\bWill you\b.*\?")],
           model="In the next few weeks, I won't buy a new smartphone. I will go to university in the next five years. In 20 years, I will drive an electric car. I won't live at my parents' house in 2040. Will you study abroad? Where will you live in 2040?"),
])
L.quiz([QC("By 2040, we ___ use smartphones to pay.", ["will", "won't to", "are will"], 0), QC("Future of «can»:", ["will be able to", "will can", "coulds"], 0), QC("A gadget for virtual reality:", ["a headset", "a charger", "a drone"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 2A
L = B.lesson(2, "u8-02-computer-equipment", "Vocabulary: computer equipment", "28",
             "«Second-hand computer equipment: buy cheaper, sell faster!»: desktop computer (4.2GHz, 16GB RAM, 414 JOD), hard disk (500GB, 82 JOD), laptop battery, scanner, screen (61cm LED monitor, 165 JOD), speakers, USB cable, wireless keyboard, wireless mouse; computer verbs: charge (the battery on your phone), switch off (your computer when you go to bed), type (without looking at the keyboard), turn up (your speakers), print and scan; icon verbs: attach, copy, delete, download, install, save; What do you do with emails and texts after you read them? How many apps did you install last week? Is checking your phone after going to bed a good idea?",
             ["Names ten pieces of computer equipment", "Uses charge, switch off, type, turn up, print, scan", "Knows the icon verbs attach, copy, delete, download, install, save"])
L.big("فأرةٌ لاسلكيّة، وقرصٌ صلب، وماسحٌ ضوئيّ… وأفعالٌ نستخدمُها كلَّ يوم: احفظ، احذف، نزّل، ثبّت. لغةُ الحاسوبِ بالإنجليزيّة.", "server-room", emoji="💻")
L.trial("Try first:", [QC("You ___ an app on your phone.", ["install", "type", "scan"], 0)])
L.film("Computer equipment", [
    H("درسُ مفردات: معدّاتُ الحاسوب.", "Computer equipment", kick="Lesson 2A", sub="Vocabulary"),
    WORDS("إعلانٌ لمعدّاتٍ مستعملة: «اشترِ أرخص، وبِعْ أسرع!»",
          [("🖥️", "desktop computer", "حاسوبٌ مكتبيّ"), ("💽", "hard disk", "قرصٌ صلب"), ("🔋", "laptop battery", "بطّاريّةُ حاسوبٍ محمول"), ("📠", "scanner", "ماسحٌ ضوئيّ"), ("📺", "screen", "شاشة")], title="Equipment 1"),
    WORDS("بقيّةُ الإعلان.",
          [("🔊", "speakers", "سمّاعات"), ("🔌", "USB cable", "كابل USB"), ("⌨️", "wireless keyboard", "لوحةُ مفاتيح لاسلكيّة"), ("🖱️", "wireless mouse", "فأرةٌ لاسلكيّة")], title="Equipment 2",
          stop=QC("A 500GB ___ keeps your files.", ["hard disk", "mouse", "speaker"], 0)),
    SL("أفعالُ الأجهزة.",
       ["How often do you need to charge the battery on your phone?", "Do you switch off your computer when you go to bed?", "Can you type without looking at the keyboard?", "Do you turn up your speakers when you're home alone?", "Can your printer print and scan?"], title="Verbs",
       stop=QC("Make the music louder: ___ the speakers.", ["turn up", "switch off", "scan"], 0)),
    WORDS("أفعالُ الأيقونات.",
          [("📎", "attach", "يُرفق"), ("📋", "copy", "ينسخ"), ("🗑️", "delete", "يحذف"), ("⬇️", "download", "ينزّل"), ("📲", "install", "يثبّت"), ("💾", "save", "يحفظ")], title="Icon verbs",
          stop=QC("The paperclip icon 📎 means …", ["attach", "delete", "save"], 0)),
])
L.life("الحاسوبُ الجديد", [
    S("home", "girl", "Mum, the new laptop is here! I'm going to install some apps.", card=("📲", "install")),
    S("home", "mom", "OK, but save your homework first. And attach it to the email for your teacher.", card=("💾", "save · attach")),
    S("home", "girl", "Done! Can I download a game now?", card=("⬇️", "download")),
    S("home", "mom", "Yes, but switch off the laptop at nine!", stop=QC("To stop a computer, you ___ it.", ["switch off", "turn up", "type"], 0)),
    CAREER("mom", "مين بيصلّح الحواسيب؟ فنّي الحاسوب: Your hard disk is broken. I'll install a new one.", "server-room", "فنّيُّ الحاسوب", set="home"),
])
L.level(1, [
    QM("Match the icon and the verb.", [("📎", "attach"), ("📋", "copy"), ("🗑️", "delete"), ("⬇️", "download"), ("📲", "install"), ("💾", "save")]),
    QBINS("Input or output?", [("You put information in", "⌨️"), ("The computer gives information out", "🔊")], [("keyboard", 0), ("mouse", 0), ("scanner", 0), ("screen", 1), ("speakers", 1), ("printer", 1)]),
])
L.level(2, [
    QF("Complete:", "How often do you need to ___ the battery on your phone?", ["charge", "type", "print"], 0),
    QF("Complete:", "Do you ___ your computer when you go to bed?", ["switch off", "turn up", "scan"], 0),
    QF("Complete:", "Can you ___ without looking at the keyboard?", ["type", "charge", "install"], 0),
    QF("Complete:", "Do you ___ your speakers when you're home alone?", ["turn up", "switch off", "attach"], 0),
    QF("Complete:", "Can your printer ___ and ___?", ["print / scan", "type / charge", "save / delete"], 0),
    QTF("A wireless mouse needs a USB cable to the computer.", False),
])
L.level(3, [
    QWRITE("Answer: What do you do with emails and text messages after you read them? Do you check your phone after going to bed? Is it a good idea?", ["emails and texts", "phone at night", "your opinion"], min=30,
           checks=[("a computer verb", r"\b(delete|save|copy|download|install|switch off|charge)\b")],
           model="I usually delete text messages after I read them, but I save important emails. I sometimes check my phone after going to bed, but it isn't a good idea because I can't sleep well. Now I switch off my phone and charge it in the kitchen."),
])
L.quiz([QC("You use a ___ to move the arrow on the screen.", ["mouse", "scanner", "charger"], 0), QC("Remove a file:", ["delete", "save", "install"], 0), QC("Make a paper copy of a document:", ["print", "type", "download"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 3A
L = B.lesson(3, "u8-03-adverbs-manner", "Grammar: adverbs of manner", "29",
             "Three gadgets and three conversations (listening with your teacher); sentences: The tracker beeps quietly at first and then it starts beeping loudly. It's brilliant! It works really well. I could charge my phone really easily with this gadget; rules: we add -ly to most adjectives to make adverbs; for adjectives ending in -y we change -y to -i and add -ly; the adverbs for good and fast are irregular; Grammar box: we use adverbs of manner to describe how we do things: loud/loudly, beautiful/beautifully, easy/easily; irregular good/well, fast/fast, hard/hard; practice: My brother speaks English perfectly, read this carefully, eat healthily, You played really well; adjective or adverb: My sister bakes really well, although she is not a professional baker; He isn't a careful driver. He always drives too fast; My computer wasn't cheap, but it starts up really slowly.",
             ["Forms adverbs of manner with -ly and -ily", "Knows the irregular adverbs well, fast, hard", "Chooses between an adjective and an adverb"])
L.big("يعملُ الجهازُ «جيّداً» أم «بسرعة» أم «بهدوء»؟ ظرفُ الحالِ يصفُ كيف نفعلُ الأشياء.", None, emoji="🏃")
L.trial("Try first:", [QC("It works really ___.", ["well", "good", "goodly"], 0)])
L.film("How do they work?", [
    H("درسُ قواعد: ظروفُ الحال (adverbs of manner).", "Adverbs of manner", kick="Lesson 3A", sub="Grammar"),
    SL("ثلاثُ جمل عن ثلاثةِ أجهزة. لاحظِ الكلماتِ التي تصفُ «كيف».",
       ["The tracker beeps quietly at first and then it starts beeping loudly.", "It's brilliant! It works really well.", "I could charge my phone really easily with this gadget."], title="Gadgets (8.2)",
       stop=QC("«loudly» describes …", ["how the tracker beeps", "the tracker's colour", "where the tracker is"], 0)),
    DEF("ظرفُ الحالِ يصفُ كيف نفعلُ الأشياء.", "ظرفُ الحال", "adverb of manner", "describes how we do things"),
    VFORM("القواعد: نضيفُ ly للصفة، وإذا انتهت بـ y نقلبُها i ثمّ نضيفُ ly.",
          [("loud", "loudly", "🔊"), ("beautiful", "beautifully", "🌸"), ("quiet", "quietly", "🤫"), ("easy", "easily", "👌", "/y→ily/"), ("healthy", "healthily", "🥗", "/y→ily/"), ("careful", "carefully", "⚠️")], title="-ly",
          stop=QC("happy → ?", ["happily", "happyly", "happly"], 0)),
    SP("الشاذّة: لا تأخذُ ly.",
       ("Irregular", ["good → well", "fast → fast", "hard → hard"]),
       ("Examples", ["You played really well.", "He always drives too fast.", "She studies hard."]), title="Irregular adverbs",
       stop=QC("He's a fast runner. He runs …", ["fast", "fastly", "well"], 0)),
    SP("صفةٌ أم ظرف؟ الصفةُ تصفُ الاسم، والظرفُ يصفُ الفعل.",
       ("Adjective + noun", ["She is not a professional baker.", "He isn't a careful driver.", "My computer wasn't cheap."]),
       ("Verb + adverb", ["My sister bakes really well.", "He always drives too fast.", "It starts up really slowly."]), title="Adjective or adverb?"),
])
L.life("مباراةُ اليوم", [
    S("park", "boy", "Did you see the match? Our team played really well!", card=("⚽", "well")),
    S("park", "girl", "Yes! Omar ran fast and kicked the ball hard.", card=("🏃", "fast · hard")),
    S("park", "boy", "And the fans sang loudly. It was amazing!", card=("📣", "loudly")),
    S("park", "girl", "The coach spoke quietly to the players at half-time.", p="girl:happy", stop=QC("Adverb of «good»:", ["well", "goodly", "good"], 0)),
    CAREER("girl", "مين بيعلّم اللاعبين يلعبوا صح؟ المدرّب: Pass the ball carefully and run fast!", "stadium", "المدرّبُ الرياضيّ", set="park"),
])
L.level(1, [
    QBINS("How do we make the adverb?", [("+ ly", ""), ("y → ily", ""), ("irregular", "")], [("loud", 0), ("beautiful", 0), ("quiet", 0), ("careful", 0), ("perfect", 0), ("easy", 1), ("healthy", 1), ("happy", 1), ("good", 2), ("fast", 2), ("hard", 2)]),
    QM("Match the beginnings and endings.", [("The tracker beeps quietly at first", "and then it starts beeping loudly."), ("It's brilliant! It", "works really well."), ("I could charge my phone", "really easily with this gadget.")]),
])
L.level(2, [
    QF("Complete:", "My brother speaks English ___. He lived in London for ten years. (perfect)", ["perfectly", "perfect", "perfectily"], 0),
    QF("Complete:", "You need to read this ___. It's very important. (careful)", ["carefully", "careful", "carefuly"], 0),
    QF("Complete:", "Can I have a salad? I'm trying to eat ___. (healthy)", ["healthily", "healthy", "healthyly"], 0),
    QF("Complete:", "Well done! You played really ___. (good)", ["well", "good", "goodly"], 0),
    "Adjective or adverb?",
    QF("Complete:", "My sister bakes really well, although she is not a ___ baker. (professional)", ["professional", "professionally", "professionaly"], 0),
    QF("Complete:", "He isn't a ___ driver. He always drives too ___. (careful, fast)", ["careful / fast", "carefully / fastly", "careful / fastly"], 0),
    QF("Complete:", "My computer wasn't ___, but it starts up really ___. (cheap, slow)", ["cheap / slowly", "cheaply / slow", "cheap / slow"], 0),
])
L.level(3, [
    QWRITE("Write about a gadget or a person you know. How do they work or do things? Use four adverbs, one irregular.", ["four adverbs", "one irregular (well, fast, hard)"], min=30,
           checks=[("-ly adverb", r"\b\w+ly\b"), ("irregular adverb", r"\b(well|fast|hard)\b")],
           model="My grandma's new smartwatch works really well. It counts her steps carefully and beeps quietly when she needs to drink water. My grandma walks fast in the morning and sleeps peacefully at night. She uses it easily now."),
])
L.quiz([QC("easy → ?", ["easily", "easyly", "easly"], 0), QC("She works ___. (hard)", ["hard", "hardly", "hardily"], 0), QC("He's a ___ driver.", ["careful", "carefully", "carefulily"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 4A
L = B.lesson(4, "u8-04-listening-technology", "Listening and Vocabulary: technology", "30",
             "Three photos and three conversations about technology (with your teacher): a problem with a computer (the keyboard, the hard disk or the battery), a boy's experience with a virtual reality headset (frightened, excited, surprised), what a smart speaker does (it can't understand questions, tells you what to do, or can answer questions); technology verbs: develop, discover, invent, produce, test; predictions for the next ten years: astronomers will discover more Earth-like planets, … produce very cheap 3D video phones, we will stop testing cosmetics on animals, companies will develop video games that are even more realistic, somebody will invent a better alternative to the Internet; agree or disagree and make your own predictions (I think scientists will discover new sources of energy).",
             ["Identifies the main points in conversations about technology", "Tells apart discover, invent, develop, produce and test", "Makes and discusses predictions about technology"])
L.big("هل نكتشفُ كوكباً يشبهُ الأرض؟ أم نخترعُ بديلاً للإنترنت؟ خمسةُ أفعالٍ للعلماء والمخترعين، وتنبّؤاتٌ للسنواتِ العشرِ القادمة.", "iss", emoji="🔭")
L.trial("Try first:", [QC("Astronomers will ___ more Earth-like planets.", ["discover", "invent", "test"], 0)])
L.film("Technology talk", [
    H("درسُ استماعٍ ومفردات: التكنولوجيا.", "Technology", kick="Lesson 4A", sub="Listening and Vocabulary"),
    SL("الاستماع: ثلاثُ محادثات. نسمعُها مع المعلّم ونطابقُها بالصور، ونجيبُ: ما مشكلةُ الحاسوب؟ وكيف شعرَ الولدُ بنظّارةِ الواقعِ الافتراضيّ؟ وماذا تفعلُ السمّاعةُ الذكيّة؟",
       ["1 What do the boys think the problem is with the computer?", "2 How did the boy feel about his experience with a virtual reality headset?", "3 What can a smart speaker do?"], title="Three conversations (8.3)"),
    WORDS("أفعالُ العلم والتكنولوجيا.",
          [("🔭", "discover", "يكتشفُ شيئاً موجوداً"), ("💡", "invent", "يخترعُ شيئاً جديداً"), ("🛠️", "develop", "يطوّر"), ("🏭", "produce", "يُنتج"), ("🧪", "test", "يختبر")], title="Technology verbs",
          stop=QC("You ___ something that already exists but nobody knew about.", ["discover", "invent", "produce"], 0)),
    SP("discover أم invent؟",
       ("discover = find something that exists", ["Astronomers will discover more Earth-like planets.", "Scientists will discover new sources of energy."]),
       ("invent = make something new", ["Somebody will invent a better alternative to the Internet.", "Who invented the telephone?"]), title="discover vs invent"),
    SL("تنبّؤاتٌ للسنواتِ العشرِ القادمة. هل توافق؟",
       ["Astronomers will discover more Earth-like planets.", "Companies will produce very cheap 3D video phones.", "We will stop testing cosmetics on animals.", "Companies will develop video games that are even more realistic.", "Somebody will invent a better alternative to the Internet."], title="In the next ten years …",
       stop=QC("We will stop ___ cosmetics on animals.", ["testing", "inventing", "discovering"], 0)),
])
L.life("السمّاعةُ الذكيّة", [
    S("home", "boy", "Hey speaker, what's the weather like tomorrow?", card=("🔊", "a smart speaker")),
    S("home", "girl", "Wow, it can answer questions! Who invented it?", card=("💡", "invent")),
    S("home", "boy", "I don't know. But I think companies will develop even smarter speakers.", card=("🛠️", "develop")),
    S("home", "girl", "I agree. And scientists will discover new things with AI!", p="girl:happy", stop=QC("Companies ___ new phones every year.", ["produce", "discover", "test on animals"], 0)),
    CAREER("girl", "مين بيكتشف كواكب جديدة؟ عالم الفلك: Astronomers will discover more Earth-like planets.", "jupiter", "عالمُ الفلك", set="home"),
])
L.level(1, [
    QM("Match the verb and the meaning.", [("discover", "find something that already exists"), ("invent", "make something completely new"), ("develop", "make something better over time"), ("produce", "make a lot of something in a factory"), ("test", "check that something works")]),
    QTF("You can «invent» a new planet.", False),
])
L.level(2, [
    QF("Choose:", "Astronomers will ___ more Earth-like planets.", ["discover", "develop", "produce"], 0),
    QF("Choose:", "We will stop ___ cosmetics on animals.", ["testing", "inventing", "discovering"], 0),
    QF("Choose:", "Companies will ___ video games that are even more realistic.", ["develop", "test", "discover"], 0),
    QF("Choose:", "Somebody will ___ a better alternative to the Internet.", ["invent", "discover", "test"], 0),
    QF("Choose:", "Factories will ___ very cheap 3D video phones.", ["produce", "discover", "test"], 0),
])
L.level(3, [
    QSAY("Say if you agree or disagree with a prediction, and why.", [("👍", "I think astronomers will discover more Earth-like planets because …"), ("👎", "I don't think somebody will invent a better alternative to the Internet because …")]),
    QWRITE("Make three predictions about technology in the next ten years with discover, invent, develop, produce or test.", ["three predictions", "three different verbs"], min=25,
           checks=[("will", r"\bwill\b"), ("tech verb", r"\b(discover|invent|develop|produce|test)\b")],
           model="I think scientists will discover a cure for many diseases. Companies will develop cars that can fly. Somebody will invent a robot teacher, but I don't think it will be as good as a real teacher."),
])
L.quiz([QC("Make something completely new:", ["invent", "discover", "test"], 0), QC("Check that something works:", ["test", "produce", "invent"], 0), QC("A smart speaker …", ["can answer questions", "is a printer", "charges phones"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 5A
L = B.lesson(5, "u8-05-speaking-opinions", "Speaking: opinions, agreeing and disagreeing", "31",
             "«The Internet of Things»: in Jordan, in homes with an Internet connection, around four to five devices are usually connected to the Internet, and this number will increase as speeds become faster and more smart gadgets are available; smart lights, fridges and even mirrors; you control them with an app on your phone and some work with AI assistants; Adel turns on the lights and the TV and listens to a book (and something goes wrong, with your teacher); Speaking box: giving opinions (Personally,) I think … In my opinion, … (Personally,) I don't think … I'm sure that …; agreeing: Yes, I agree. You're right. Exactly. I agree with him/her/you. I think so, too.; disagreeing: (I'm sorry, but) I don't agree. That's (probably) true, but … I'm not sure (about that). I don't think so.; "
             "practice: But personally, I don't think it will make our lives easier; I agree with Hani; I'm sorry, but I don't agree; You're right, Hani; in my opinion, we'll use these gadgets a lot; I'm not sure about that; conversations about electric cars, technology and jobs, virtual reality (Personally, about, In my opinion, think, right, sure, agree, Exactly!); discuss: young people online, AI assistants, free Internet access, personal robots.",
             ["Explains the Internet of Things", "Gives opinions with I think, In my opinion, I'm sure that", "Agrees and disagrees politely"])
L.big("مرآةٌ ذكيّة وثلّاجةٌ متّصلةٌ بالإنترنت! هل تجعلُ حياتَنا أسهل؟ قلْ رأيَك، ووافقْ أو اعترضْ بأدب.", None, emoji="🗣️")
L.trial("Try first:", [QC("Which one disagrees politely?", ["I'm sorry, but I don't agree.", "Exactly.", "You're right."], 0)])
L.film("The Internet of Things", [
    H("درسُ محادثة: الآراء والموافقة والاعتراض.", "Opinions", kick="Lesson 5A", sub="Speaking"),
    EPAGE("ما «إنترنتُ الأشياء»؟",
          ["In Jordan, in homes with an Internet connection, around four to five devices are usually connected to the Internet.", "This number will increase as speeds become faster and more smart gadgets are available.", "There are already smart lights, fridges and even mirrors! These gadgets are part of ‘the Internet of Things’.", "You can control them with an app on your mobile phone and some work with AI assistants – you just say what you want them to do."],
          title="The Internet of Things", hl=["four to five devices", "smart lights, fridges and even mirrors", "the Internet of Things", "AI assistants"],
          stop=QC("How do you control smart gadgets?", ["with an app or an AI assistant", "with a key", "you can't"], 0)),
    SL("الاستماع: عادل يشغّلُ الأضواءَ والتلفاز ويستمعُ إلى كتاب، ثمّ يحدثُ خطأ! نسمعُ مع المعلّم.", ["How does Adel turn on the lights and the TV?", "How does he listen to a book?", "What goes wrong?"], title="Adel's smart home (8.4)"),
    SP("إبداءُ الرأي.",
       ("Giving opinions", ["(Personally,) I think …", "In my opinion, …", "(Personally,) I don't think …", "I'm sure that …"]),
       ("Examples", ["But personally, I don't think it will make our lives easier.", "In my opinion, we'll use these gadgets a lot in the future."]), title="Opinions"),
    SP("الموافقةُ والاعتراض.",
       ("Agreeing", ["Yes, I agree.", "You're right.", "Exactly.", "I agree with him/her/you.", "I think so, too."]),
       ("Disagreeing", ["(I'm sorry, but) I don't agree.", "That's (probably) true, but …", "I'm not sure (about that).", "I don't think so."]), title="Agree · Disagree",
       stop=QC("«I'm not sure about that» means you …", ["disagree politely", "agree completely", "give a fact"], 0)),
    CHAT("ثلاثُ محادثات.",
         [("👦", "Personally, I think that in ten years' time, most cars will be electric.", False), ("👧", "I'm not sure about that. They're too expensive.", True), ("👦", "In my opinion, technology will become one of our biggest problems.", False), ("👧", "I think so, too. Lots of people won't have jobs.", True), ("👦", "I'm sure that in five years' time, virtual reality will be part of everyday life.", False), ("👧", "Yes, I agree. Virtual reality is amazing now!", True), ("👦", "Exactly! It'll be amazing!", False)], title="Conversations (8.6)"),
])
L.life("نقاشٌ في الصفّ", [
    S("class", "teacher", "Many young people spend too much time online. What do you think?", card=("📱", "What do you think?")),
    S("class", "boy", "I agree. Personally, I think we should do more sport.", card=("👍", "I agree · Personally")),
    S("class", "girl", "That's probably true, but we also learn a lot online.", card=("🤔", "That's true, but …")),
    S("class", "teacher", "Good! You both gave your opinion politely.", stop=QC("«That's probably true, but …» is …", ["a polite way to disagree", "strong agreement", "a question"], 0)),
    CAREER("teacher", "مين بيبرمج المساعدات الذكية؟ مبرمج الذكاء الاصطناعي: In my opinion, every home will have an AI assistant.", "server-room", "مبرمجُ الذكاءِ الاصطناعيّ"),
])
L.level(1, [
    QBINS("Opinion, agree or disagree?", [("Opinion", "💭"), ("Agree", "👍"), ("Disagree", "👎")], [("Personally, I think …", 0), ("In my opinion, …", 0), ("I'm sure that …", 0), ("You're right.", 1), ("Exactly.", 1), ("I think so, too.", 1), ("I don't agree.", 2), ("I'm not sure about that.", 2), ("I don't think so.", 2)]),
    QTF("In Jordan, homes with Internet usually have around four to five connected devices.", True),
])
L.level(2, [
    QF("Choose:", "___, I think that in ten years' time, most cars will be electric.", ["Personally", "I'm sure", "Exactly"], 0),
    QF("Choose:", "I'm not sure ___ that. They're too expensive.", ["about", "with", "of"], 0),
    QF("Choose:", "___, technology will become one of our biggest problems.", ["In my opinion", "Exactly", "You're right"], 0),
    QF("Choose:", "I ___ so, too. Lots of people won't have jobs.", ["think", "don't think", "agree"], 0),
    QF("Choose:", "You're ___. And no jobs means no money!", ["right", "sure", "agree"], 0),
    QF("Choose:", "I'm ___ that in five years' time, virtual reality will be part of everyday life.", ["sure", "agree", "right"], 0),
    QF("Choose:", "Yes, I ___. Virtual reality is amazing now.", ["agree", "think", "sure"], 0),
    QF("Choose:", "___ It'll be amazing!", ["Exactly!", "Personally.", "I'm not sure."], 0),
])
L.level(3, [
    QSAY("Give your opinion on each statement. Your partner agrees or disagrees.", [("📱", "Many young people spend too much time online."), ("🤖", "We will all have personal robots in the future.")]),
    QWRITE("Choose a statement: «Every home will have an AI assistant» or «Everyone in the world needs free Internet access». Give your opinion, a reason, and one polite disagreement from a friend.", ["your opinion", "a reason", "a friend disagrees"], min=30,
           checks=[("opinion phrase", r"\b(I think|In my opinion|Personally|I'm sure that)\b"), ("disagree phrase", r"(I don't agree|not sure|That's (probably )?true, but|I don't think so)")],
           model="In my opinion, everyone in the world needs free Internet access because students can learn online and people can find jobs. My friend Laith said, «That's probably true, but it's very expensive for poor countries.» I'm sure that it will happen one day."),
])
L.quiz([QC("Which one agrees?", ["I think so, too.", "I don't think so.", "I'm not sure."], 0), QC("Smart lights and fridges are part of …", ["the Internet of Things", "virtual reality", "3D printing"], 0), QC("Polite disagreement:", ["I'm sorry, but I don't agree.", "No way, you're wrong!", "Exactly."], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 6A
L = B.lesson(6, "u8-06-reading-emotions", "Reading and Vocabulary: computers and emotions", "32–33",
             "«Will your computer ever know how you are feeling?»: in some ways computers are already smarter than us (they solve problems quickly and without mistakes, they don't need to eat or sleep), but humans are creative (they can write original stories and even invent new technology) and can feel and recognise emotions (we know when someone is in a good or bad mood, important in interaction); scientists are studying how computers can read human emotions: a US company develops software that uses cameras to look at faces, it collected over six million videos of people from seventy-five countries; it isn't always possible to identify emotion from a face, so researchers at a US university developed a computer that can hear your heart and breathing wirelessly (they say that eighty-seven percent of the time their machine understands our emotions correctly); a robotics company sells a robot that analyses your face and voice, knows when you are happy, surprised or amazed and tries to help when you are sad, worried or angry, shows its own emotions (for example, it looks happy when it sees you in the morning), even gets scared in the dark; the first 1,000 robots sold in a few minutes; "
             "future use in online education: recognise when students find a subject too easy or too difficult or are bored and change activities; within fifteen years computers will understand our emotions perfectly; Active Reading: understanding pronouns (read the sentence carefully, read before and after to find the noun, check the noun matches: they can't refer to a singular noun); gaps 1 C, 2 B, 3 E, 4 D (A is extra); feelings: happy, surprised, amazed, sad, worried, angry, scared, bored, stressed, excited, mood; survey: fifty percent of teenagers feel more confident typing messages, texting is quick, easy and gives more time to think.",
             ["Finds what a pronoun refers to", "Completes a text with missing sentences", "Talks about feelings and communication"])
L.big("هاتفُك سيعرفُ مشاعرَك أكثرَ من صديقِك المقرّب؟ نقرأُ عن حواسيبَ وروبوتاتٍ تقرأُ الوجوه، ونتعلّمُ كيف نتتبّعُ الضمائر.", "pepper-robot", emoji="😊")
L.trial("Try first:", [QC("«In some ways, they are already smarter than us.» they = …", ["computers", "humans", "emotions"], 0)])
L.film("Will your computer know how you feel?", [
    H("درسُ قراءة: الحواسيبُ والمشاعر.", "Computers and emotions", kick="Lesson 6A", sub="Reading and Vocabulary"),
    LEVELS("Active Reading: الضمائر. الضميرُ يحلُّ محلَّ اسم. لتعرفَ ما يعودُ عليه:",
           [("Read the sentence with the pronoun carefully.", "1️⃣"), ("Read the sentences before and after to find the noun.", "2️⃣"), ("Check the noun matches: «they» can't refer to a singular noun.", "3️⃣")]),
    EPAGE("الفقرةُ الأولى: الحاسوبُ والدماغ.",
          ["Will computers become as intelligent as the human brain one day? In some ways, they are already smarter than us.", "They can solve problems quickly and without making mistakes. And they don't need to eat or sleep, of course.", "But humans are creative. They can write original stories and even invent new technology.", "Humans can also feel and recognise emotions. We know when another person is in a good or bad mood."],
          title="Paragraph 1", hl=["they", "They", "creative", "emotions", "mood"],
          stop=QC("What do humans need that computers don't need?", ["to eat and sleep", "electricity", "cameras"], 0)),
    EPAGE("كيف تقرأُ الحواسيبُ المشاعر؟",
          ["A US company is developing software that uses cameras to look at human faces. It collected over six million videos of people from seventy-five countries.", "But it isn't always possible to identify someone's emotion from their face. That's why researchers developed a computer that can hear your heart and your breathing wirelessly.", "They say that eighty-seven percent of the time their machine understands our emotions correctly."],
          title="Reading emotions", hl=["cameras", "six million videos", "heart", "breathing", "eighty-seven percent"],
          stop=QC("In «They say that 87% …», They = …", ["the researchers", "the faces", "the countries"], 0)),
    EPAGE("روبوتٌ يعرفُ المشاعر، والمستقبل.",
          ["A robot analyses your face and your voice. It knows when you are happy, surprised or amazed and tries to help when you are sad, worried or angry.", "The robot can also show its own emotions. For example, it looks happy when it sees you in the morning. It even gets scared in the dark!", "The company sold the first 1,000 robots in just a few minutes.", "One interesting idea is to use them in online education. Computers will recognise when students are finding a subject too easy or too difficult, or even when they're bored."],
          title="The robot · the future", hl=["happy", "surprised", "amazed", "sad", "worried", "angry", "scared", "bored"],
          stop=QC("Who will computers help by understanding their emotions?", ["students", "astronomers", "drivers"], 0)),
    WORDS("كلماتُ المشاعر.",
          [("😊", "happy", "سعيد"), ("😮", "surprised", "متفاجئ"), ("🤩", "amazed", "مذهول"), ("😢", "sad", "حزين"), ("😟", "worried", "قلق"), ("😠", "angry", "غاضب"), ("😨", "scared", "خائف"), ("🥱", "bored", "ملول"), ("😫", "stressed", "متوتّر"), ("🤗", "excited", "متحمّس")], title="Feelings"),
    SL("استطلاع: نصفُ المراهقين يشعرون بثقةٍ أكبر حين يكتبون الرسائل، لأنّ الكتابةَ سريعةٌ وسهلة وتعطيهم وقتاً للتفكير.",
       ["A recent survey suggests that many teenagers prefer to communicate online than face-to-face.", "Fifty percent of teenagers said they feel more confident when they can type messages.", "They prefer texting because it's quick, easy and gives them more time to think."], title="Reflect: communication"),
])
L.life("مزاجي اليوم", [
    S("home", "girl", "I'm in a bad mood. I'm worried about the Maths test.", card=("😟", "worried · a bad mood")),
    S("home", "mom", "Why don't you talk to me instead of texting your friends all evening?", card=("🗣️", "face-to-face")),
    S("home", "girl", "You're right. Talking face-to-face helps. I feel better now!", p="girl:happy", card=("😊", "a good mood")),
    S("home", "mom", "And you'll be amazed how well you'll do tomorrow!", stop=QC("Someone who is «in a good mood» feels …", ["happy", "angry", "scared"], 0)),
    CAREER("mom", "مين بيساعد الناس بمشاعرهم؟ المرشد التربوي: I can see you're worried. Let's talk.", "stethoscope", "المرشدُ التربويّ", set="home"),
])
L.level(1, [
    QM("Match the gap and the sentence.", [("Gap 1", "They can write original stories and even invent new technology."), ("Gap 2", "They say that eighty-seven percent of the time their machine understands our emotions correctly."), ("Gap 3", "For example, it looks happy when it sees you in the morning."), ("Gap 4", "One interesting idea is to use them in online education.")]),
    QBINS("Positive or negative feeling?", [("Positive", "😊"), ("Negative", "😟")], [("happy", 0), ("amazed", 0), ("excited", 0), ("sad", 1), ("worried", 1), ("angry", 1), ("scared", 1), ("bored", 1), ("stressed", 1)]),
])
L.level(2, [
    QC("Which sentence is the extra one?", ["They'll be able to recognise how you are feeling.", "They can write original stories and even invent new technology.", "One interesting idea is to use them in online education."], 0),
    QC("Does the author think computers will understand our emotions perfectly one day?", ["Some scientists believe it will happen within fifteen years.", "No, never.", "It already happened."], 0),
    QN("How many countries were the six million videos from?", 75),
    QN("How many robots did the company sell in just a few minutes?", 1000),
    QTF("It is always possible to identify someone's emotion from their face.", False),
    QTF("The robot gets scared in the dark.", True),
])
L.level(3, [
    QWRITE("Complete for you: I'm usually in a good mood when … I get worried when … I feel amazed when … Then: do you prefer texting or talking face-to-face? Why?", ["good mood", "worried", "amazed", "texting or talking"], min=40,
           checks=[("good mood", r"good mood"), ("worried", r"\bworried\b"), ("amazed", r"\bamazed\b")],
           model="I'm usually in a good mood when I play football with my friends. I get worried when I have an exam. I feel amazed when I see the stars in Wadi Rum. I prefer talking face-to-face because I can see how my friends feel, but texting is quick and easy."),
])
L.quiz([QC("A pronoun replaces a …", ["noun", "verb", "adverb"], 0), QC("«they» can't refer to …", ["a singular noun", "computers", "people"], 0), QC("The robot analyses your face and your …", ["voice", "shoes", "school"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 7A
L = B.lesson(7, "u8-07-writing-notice", "Writing: a notice", "34–35",
             "What do you often lose? What do you do with old gadgets?; notice A (LOST! REWARD 19 JOD: wireless Rhythm AX1 headphones, somewhere in school, on Tuesday 7th February, Please help! These headphones were a present and my favourite possession, contact Alia Alra'i, Grade 8): someone wants to find something; notice B (Hamzah is selling his Bean Z1 fitness tracker, only six months old, in perfect condition, he got it from his brother but never uses it, send an email if interested): someone wants to sell something; which notice attracts attention, unnecessary or missing information; Writing box: to attract attention write a big heading (LOST! FOR SALE!) and include an accurate photo; make it clear and easy to read: use bullet points, don't include unnecessary information; include all the necessary information: a simple description (colour, name …), where and when you lost it (LOST!), your name and contact details, a reward (LOST!) or the price (FOR SALE!); rewrite notice B; listening: Asma sells her laptop, Fawzi lost something (details with your teacher); writing task: a LOST! or FOR SALE! notice.",
             ["Tells a LOST! notice from a FOR SALE! notice", "Knows what a clear notice needs: heading, photo, bullet points, description, contact, reward or price", "Writes a LOST! or FOR SALE! notice"])
L.big("أضعتَ سمّاعاتِك؟ أو تريدُ بيعَ جهازٍ قديم؟ إعلانٌ صغيرٌ واضحٌ على لوحةِ المدرسةِ يحلُّ المشكلة.", None, emoji="📌")
L.trial("Try first:", [QC("A FOR SALE! notice must include …", ["the price", "a reward", "where you lost it"], 0)])
L.film("LOST! and FOR SALE!", [
    H("درسُ كتابة: الإعلانُ القصير (notice).", "A notice", kick="Lesson 7A", sub="Writing"),
    SL("الإعلانُ A: شيءٌ مفقود.",
       ["LOST! REWARD 19 JOD", "WHAT? My wireless Rhythm AX1 headphones", "WHERE? Somewhere in school", "WHEN? On Tuesday 7th February", "Please help! These headphones were a present and my favourite possession.", "CONTACT: Alia Alra'i, Grade 8"], title="Notice A",
       stop=QC("Notice A: someone wants to …", ["find something", "sell something", "buy something"], 0)),
    SL("الإعلانُ B: شيءٌ للبيع.",
       ["I'm selling my Bean Z1 fitness tracker.", "It's only six months old and it's in perfect condition.", "I got it from my brother when he bought a new one, but I never use it.", "Send me an email if you're interested.", "Hamzah"], title="Notice B",
       stop=QC("What's missing from notice B?", ["a heading, the price and contact details", "the name of the item", "its age"], 0)),
    SP("صندوقُ الكتابة.",
       ("Attract attention · clear", ["Write a big heading: LOST! FOR SALE!", "Include an accurate photo of the item.", "Use bullet points.", "Don't include unnecessary information."]),
       ("Necessary information", ["A simple description (colour, name …).", "Where and when you lost it (LOST!).", "Your name and contact details.", "A reward (LOST!) or the price (FOR SALE!)."]), title="Writing: a notice",
       stop=QC("«I got it from my brother when he bought a new one» is …", ["unnecessary information", "the price", "contact details"], 0)),
    SL("نعيدُ كتابةَ الإعلانِ B بشكلٍ أوضح.",
       ["FOR SALE!", "• Bean Z1 fitness tracker", "• Only six months old – perfect condition", "• Price: … JOD", "• Contact: Hamzah, Grade 8 – email …"], title="Notice B rewritten"),
    SL("الاستماع: أسماء تبيعُ حاسوبَها المحمول، وفوزي أضاعَ شيئاً اليوم. نسمعُ مع المعلّم ونكملُ التفاصيل: النوع، والسعر، والعمر، والحالة، والمكان، والوقت، والمكافأة.",
       ["Asma wants to sell her laptop. It's a … with a 13-inch screen.", "Fawzi lost his … today. He wants to offer a reward."], title="Two notices (8.8)"),
])
L.life("أضعتُ ساعتي", [
    S("class", "boy", "I lost my smartwatch in the gym! What can I do?", card=("⌚", "lost")),
    S("class", "teacher", "Make a notice. Write a big heading: LOST!", card=("📌", "LOST!")),
    S("class", "boy", "OK: black Bean smartwatch, in the gym, Monday at 2 p.m. Reward: 5 JOD.", card=("📝", "what · where · when · reward")),
    S("class", "teacher", "Good. And don't forget your name and contact details!", stop=QC("A LOST! notice offers a …", ["reward", "price", "discount"], 0)),
    CAREER("teacher", "مين بيصمّم الإعلانات؟ المصمّم الجرافيكي: Write a big heading and use bullet points.", "qalam-pens", "المصمّمُ الجرافيكيّ"),
])
L.level(1, [
    QBINS("LOST!, FOR SALE! or both?", [("LOST!", "🔎"), ("FOR SALE!", "💰"), ("Both", "📌")], [("a reward", 0), ("where you lost it", 0), ("when you lost it", 0), ("the price", 1), ("its condition", 1), ("a big heading", 2), ("contact details", 2), ("a simple description", 2)]),
    QTF("A good notice includes lots of extra information.", False),
])
L.level(2, [
    QC("Which notice is better at attracting your attention?", ["A, because it has a big heading", "B, because it's longer", "B, because it has no heading"], 0),
    QC("Is «Please help! These headphones were a present» useful?", ["Yes, it makes people want to help, but it isn't necessary information.", "Yes, it's the most important information.", "No, it's the price."], 0),
    QF("Complete:", "To make your notice clear, use ___.", ["bullet points", "long paragraphs", "small letters"], 0),
    QF("Complete:", "In a LOST! notice, say where and ___ you lost the object.", ["when", "why", "how much"], 0),
    QO("Put the LOST! notice in order.", ["LOST!", "What: black wireless headphones", "Where: the school library", "When: Monday morning", "Reward: 10 JOD", "Contact: Sami, Grade 8"]),
])
L.level(3, [
    QWRITE("Write a LOST! or FOR SALE! notice. Use a big heading, bullet points, a description, and a reward or price, and your contact details.", ["heading", "description", "where/when or condition", "reward or price", "contact"], min=25,
           checks=[("heading", r"(LOST|FOR SALE)"), ("reward or price", r"\b(reward|Reward|REWARD|price|Price|PRICE|JOD)\b"), ("contact", r"\b(contact|Contact|CONTACT|email|call)\b")],
           model="FOR SALE!\n• Laptop with a 13-inch screen\n• Two years old – very good condition\n• Price: 150 JOD\n• Contact: Asma, Grade 8 – asma@school.jo"),
])
L.quiz([QC("A big heading for something you want to sell:", ["FOR SALE!", "LOST!", "HELLO!"], 0), QC("Don't include …", ["unnecessary information", "contact details", "a description"], 0), QC("Notice B is from …", ["Hamzah", "Alia", "Asma"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ Life Skills
L = B.lesson(8, "ls4-01-internet-safety", "Life Skills: how to use the Internet in a safe way", "36–37",
             "Good things and problems with social media; forum posts: 1 Chloe, 14: someone sent a message to Alice from her account, probably her friend Anna because Chloe once told her her password, it was embarrassing, she apologised (B: I'm going to change my password and I won't share it with anyone ever again); 2 Maha, 13: organised a surprise family dinner for her cousin's graduation, made a public family group on social media and didn't write that the dinner was for her cousin, so the cousin thought she wasn't invited and was upset (A: My dad told me to check my privacy settings every time I post); 3 Nader, 15: posted a selfie with his best friend Farid, he looked great but Farid looked ridiculous, Farid is angry and won't answer his phone (C: I'll be more careful when I share photos online in the future); advice: a think about your privacy settings, it isn't a good idea if complete strangers can see what you're posting online, so check your settings carefully; b think carefully before you post a photo, would the others be happy to see it on social media?; c keep your passwords secret, don't share them, that way you protect your identity; d never say anything horrible about another person online, don't be a cyberbully, if someone is horrible to you tell your parents or teacher; "
             "Life Skills box: don't share your password, don't share personal information, be nice to other people, check your privacy settings, be careful when you post photos; reflect: respect people online, is a person you only know online a real friend?; project: an Internet safety action plan (I will change my passwords. I won't …).",
             ["Recognises common problems on social media", "Follows five rules for using the Internet safely", "Writes a personal Internet safety action plan"])
L.big("رسالةٌ أُرسلت باسمِك، وصورةٌ أغضبت صديقَك، ومجموعةٌ عامّةٌ كشفت سرّاً. كيف نحمي أنفسَنا وغيرَنا على الإنترنت؟", "server-room", emoji="🔐")
L.trial("Try first:", [QC("Should you share your password with your best friend?", ["No, never.", "Yes, always.", "Only on Fridays."], 0)])
L.film("Staying safe online", [
    H("مهاراتٌ حياتيّة: كيف نستخدمُ الإنترنت بأمان.", "Internet safety", kick="Life Skills", sub="How to use the Internet in a safe way"),
    EPAGE("1 كلوي، 14 سنة: كلمةُ السرّ.",
          ["Someone sent a message to Alice from my account. Only, it wasn't me! Someone pretended to be me.", "I think it was my friend, Anna, because I once told her my password.", "It was so embarrassing when I saw Alice in class the next day. I explained what happened and said I was very sorry.", "Anyway, I'm going to change my password and I won't share it with anyone ever again."],
          title="Chloe, 14", hl=["pretended to be me", "my password", "embarrassing", "change my password"],
          stop=QC("What was Chloe's mistake?", ["She told a friend her password.", "She posted a photo.", "She made a public group."], 0)),
    EPAGE("2 مها، 13 سنة: مجموعةٌ عامّة.",
          ["I decided to organise a surprise family dinner for my cousin's graduation. I made a family group on social media.", "Unfortunately, I made two mistakes. The group was public and my cousin saw it.", "And I didn't write that the dinner was for her. So she thought I was planning a dinner without her! She was so upset.", "My dad told me to check my privacy settings every time I post so I share things with the right people."],
          title="Maha, 13", hl=["public", "two mistakes", "upset", "privacy settings"],
          stop=QC("What were Maha's two mistakes?", ["The group was public and she didn't say the dinner was for her cousin.", "She lost her phone and her password.", "She posted a bad photo."], 0)),
    EPAGE("3 نادر، 15 سنة: صورةٌ بلا تفكير.",
          ["I posted a selfie of me and my best friend, Farid. It was a really cool photo of me. I looked great!", "But it was a terrible photo of Farid. He looked completely ridiculous!", "Now he's really angry with me and won't answer his phone. I did it without thinking.", "I'll be more careful when I share photos online in the future."],
          title="Nader, 15", hl=["without thinking", "angry", "more careful"]),
    SL("نصائحُ الاستماع (8.9).",
       ["a Think about your privacy settings. It isn't a good idea if complete strangers can see what you're posting online, so check your settings carefully.", "b Think carefully before you post a photo. Would the other people in the photo be happy to see it on social media?", "c Keep your passwords secret. Don't share them with anyone. That way, you can protect your identity.", "d Never say anything horrible about another person online. Don't be a cyberbully. If someone is horrible to you, tell your parents or your teacher."], title="Staying safe online"),
    LEVELS("صندوقُ المهارات: خمسُ قواعد.",
           [("Don't share your password.", "🔑"), ("Don't share personal information.", "🙈"), ("Be nice to other people.", "💛"), ("Check your privacy settings on social media.", "⚙️"), ("Be careful when you post photos.", "📷")],
           stop=QC("If someone is horrible to you online, …", ["tell your parents or your teacher", "be horrible back", "share your password"], 0)),
])
L.life("خطّةُ الأمان", [
    S("home", "boy", "Dad, a stranger sent me a message. He wants my address.", card=("⚠️", "a stranger")),
    S("home", "dad", "Don't answer. Never share personal information with strangers.", card=("🙈", "personal information")),
    S("home", "boy", "OK. I'll block him and check my privacy settings.", card=("⚙️", "privacy settings")),
    S("home", "dad", "Good. And keep your password secret, even from friends.", stop=QC("A person you only know online is …", ["not always who they say they are", "always a real friend", "your teacher"], 0)),
    CAREER("dad", "مين بيحمي الحواسيب من المخترقين؟ خبير الأمن السيبراني: Keep your passwords secret to protect your identity.", "server-room", "خبيرُ الأمنِ السيبرانيّ", set="home"),
])
L.level(1, [
    QM("Match the post and the sentence.", [("Chloe", "I'm going to change my password and I won't share it again."), ("Maha", "My dad told me to check my privacy settings every time I post."), ("Nader", "I'll be more careful when I share photos online.")]),
    QM("Match the tip and the post.", [("a privacy settings", "Maha"), ("b think before you post a photo", "Nader"), ("c keep your passwords secret", "Chloe")]),
])
L.level(2, [
    "Complete the advice.",
    QF("Complete:", "Think about your privacy ___.", ["settings", "passwords", "photos"], 0),
    QF("Complete:", "It isn't a good idea if complete ___ can see what you're posting online.", ["strangers", "friends", "parents"], 0),
    QF("Complete:", "So ___ your settings carefully.", ["check", "share", "post"], 0),
    QF("Complete:", "Think carefully before you ___ a photo.", ["post", "share", "check"], 0),
    QF("Complete:", "Keep your ___ secret. Don't share them with anyone.", ["passwords", "photos", "settings"], 0),
    QF("Complete:", "That way, you can protect your ___.", ["identity", "horrible", "social"], 0),
    QF("Complete:", "Never say anything ___ about another person online. Don't be a ___.", ["horrible / cyberbully", "online / stranger", "social / identity"], 0),
])
L.level(3, [
    QWRITE("Write your Internet safety action plan: five sentences with I will / I won't.", ["five sentences", "I will", "I won't"], min=30,
           checks=[("I will", r"\bI will\b|\bI'll\b"), ("I won't", r"\bI won't\b|\bI will not\b"), ("a safety word", r"\b(password|privacy|settings|photo|personal|strangers)\b")],
           model="1 I will change my passwords. 2 I won't share my password with anyone. 3 I will check my privacy settings every month. 4 I won't post photos of my friends without asking them. 5 I won't talk to strangers online."),
])
L.quiz([QC("Chloe's problem came from …", ["sharing her password", "a public group", "a selfie"], 0), QC("A cyberbully is someone who …", ["is horrible to people online", "fixes computers", "makes notices"], 0), QC("Who should you tell if someone is horrible to you online?", ["your parents or your teacher", "nobody", "strangers"], 0)])
L.save()
