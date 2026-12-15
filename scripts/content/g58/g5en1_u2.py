"""Grade 5 English (Jordan Team Together), semester 1 · Unit 2 «Then and now» (Pupil's Book pp 18–27).
1 Vocabulary: technology (computer, keyboard, mouse, tablet, email, letter, telephone, mobile phone, smartwatch, carry, call, study).
2 Story: then and now (retold with QAIRA's characters): a speaking tube and a secret code; values: I am creative.
3 Grammar: the past simple (was/were, did/didn't, regular and irregular verbs, time expressions); Ali's story in Aqaba.
4 Vocabulary and grammar: post a letter, send an email … and could / couldn't (When I was two, I could …).
5 Culture: world museums (+ museum guide project) · English in action: asking for information · pronunciation (inform/information).
6 Skills: a science blog about cardboard, listening (where did each child go?), speaking about a visit, writing a report about a visit."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from en import *

PH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../../public/lessons/photos")
has = lambda n: os.path.exists(os.path.join(PH, n + ".jpg"))

B = Book(5, "english", 1, lang="en")
B.unit(2, "Then and now")

# ------------------------------------------------------------------------------------------------ 1
L = B.lesson(1, "u2-01-technology", "Vocabulary: technology then and now", "18–19",
             "Unit opener: photos of Hamed's mum and dad then and now (when they were teenagers, when I was little, now): how many things can you find that use electricity? What's wrong in the picture? What are they doing in the photos? Which are the oldest photos?; "
             "technology words: computer, keyboard, mouse, tablet, email, letter, telephone, mobile phone, smartwatch, carry, call, study; look for the words in the picture and write the missing word; What is it? listen and point; describe a word to your partner (I've got this thing at home. I do homework on it. My mum works on it. A computer? Yes!).",
             ["Names twelve technology words and actions", "Describes a thing by what we do with it, for a partner to guess", "Compares technology then and now"])
L.big("قبلَ عشرين سنةً لم يكن في جيبِ أحدٍ هاتف… كيف كانَ الناسُ يتواصلون؟ وماذا سيتغيّرُ بعدَ عشرين سنةً أخرى؟", "old-phone" if has("old-phone") else None, emoji="☎️")
L.trial("Try first:", [QC("You wear this on your wrist. It tells the time and counts your steps. It's a …", ["smartwatch", "keyboard", "letter"], 0)])
L.film("Then and now", [
    H("الوحدةُ الثانية: بين الماضي والحاضر. نتعلّمُ كلماتِ التكنولوجيا، ثمّ نحكي عن الماضي.", "Then and now", kick="Unit 2", sub="Technology"),
    TALE("ألبومُ صورِ عائلةِ عمر: أبوه وأمّه في جرش وهما مراهقان، ثمّ يومَ كانَ عمرُ صغيراً، ثمّ الآن. في الصورِ القديمةِ هاتفٌ بسلك، وفي الجديدةِ هواتفُ في كلِّ يد.",
         "room", [("🖼️", 450, 330, "pop", 1.4), ("☎️", 800, 300, "pop", 1.2), ("📱", 1150, 330, "pop", 1.2), ("👨‍👩‍👦", 800, 600, "bounce", 1.2)], cap="Then and now"),
    WORDS("أجهزة: computer الحاسوب، keyboard لوحةُ المفاتيح، mouse الفأرة، tablet الجهازُ اللوحيّ، telephone الهاتف، mobile phone الهاتفُ المحمول.",
          [("🖥️", "computer", "حاسوب"), ("⌨️", "keyboard", "لوحةُ مفاتيح"), ("🖱️", "mouse", "فأرة"), ("📲", "tablet", "جهازٌ لوحيّ"), ("☎️", "telephone", "هاتف"), ("📱", "mobile phone", "هاتفٌ محمول")], title="Technology 1"),
    WORDS("ورسائلُ وأفعال: email بريدٌ إلكترونيّ، letter رسالةٌ ورقيّة، smartwatch ساعةٌ ذكيّة، carry يحمل، call يتّصل، study يدرس.",
          [("📧", "email", "بريدٌ إلكترونيّ"), ("✉️", "letter", "رسالة"), ("⌚", "smartwatch", "ساعةٌ ذكيّة"), ("🎒", "carry", "يحمل"), ("📞", "call", "يتّصل"), ("📖", "study", "يدرس")], title="Technology 2",
          stop=QC("You type on it. It's a …", ["keyboard", "mouse", "letter"], 0)),
    THEN("ماذا تغيّر؟ في الماضي هاتفٌ واحدٌ في البيت، ورسائلُ ورقيّة، وحاسوبٌ كبير. والآن هاتفٌ محمولٌ وبريدٌ إلكترونيّ وساعةٌ ذكيّة.",
         "Then", "Now",
         [("☎️", "a telephone in the house", 0), ("✉️", "letters", 0), ("🖥️", "a really big computer", 0), ("📱", "mobile phones", 1), ("📧", "emails", 1), ("⌚", "smartwatches", 1)], title="Then and now"),
    CHAT("لعبةُ الوصف: أصفُ الشيءَ بما نفعلُه به، وصديقي يخمّن.",
         [("👧", "I've got this thing at home. I do homework on it."), ("👧", "My mum works on it."), ("👦", "A computer?", True), ("👧", "Yes!")], title="Describe a word",
         stop=QC("«You can carry it and call your friends.» It's a …", ["mobile phone", "keyboard", "letter"], 0)),
])
L.life("هاتف جدّو", [
    S("home", "boy", "جدّو، شو هاد الجهاز الغريب؟", card=("☎️", "What's that?")),
    S("home", "dad", "That's a telephone. كان عنّا واحد بس بالبيت كلّه!", card=("🏠", "one telephone in the house")),
    S("home", "girl", "طيب كيف كنتو تحكوا مع أصحابكم برّا البيت؟", p="girl:think", card=("❓", "call your friends?")),
    S("home", "dad", "كنّا نكتب letters ونبعتها بالبريد، وتوصل بعد أسبوع.", card=("✉️", "letters")),
    S("home", "boy", "وإحنا هسّا بنبعت email بثانية!", stop=QC("What did people write to their friends then?", ["letters", "emails", "smartwatches"], 0)),
    CAREER("teacher", "مين بيطوّر الأجهزة اللي بنستعملها؟ مهندس البرمجيات: He makes apps for tablets and mobile phones.", "server-room" if has("server-room") else "gears", "مهندسُ البرمجيّات"),
])
L.level(1, [
    QM("Match.", [("🖥️", "computer"), ("⌨️", "keyboard"), ("🖱️", "mouse"), ("📲", "tablet"), ("☎️", "telephone"), ("📱", "mobile phone")]),
    QM("Match.", [("📧", "email"), ("✉️", "letter"), ("⌚", "smartwatch"), ("🎒", "carry"), ("📞", "call"), ("📖", "study")]),
    QBINS("Then or now?", [("Then (old)", "🕰️"), ("Now (new)", "🆕")], [("a telephone with a wire", 0), ("a smartwatch", 1), ("a letter in the post", 0), ("a tablet", 1), ("a really big computer", 0), ("a mobile phone in your pocket", 1)]),
    QF("Write the missing word:", "I use the ___ to click on the screen.", ["mouse", "letter", "smartwatch"], 0),
])
L.level(2, [
    "What is it? Read and choose.",
    QC("You write it on paper and post it.", ["a letter", "an email", "a tablet"], 0),
    QC("You send it from a computer or a mobile phone.", ["an email", "a letter", "a keyboard"], 0),
    QC("You wear it, and it can count your steps.", ["a smartwatch", "a mouse", "a telephone"], 0),
    QC("It's a small computer. You touch the screen.", ["a tablet", "a keyboard", "a letter"], 0),
    QSAY("Describe a word to your partner. Say it:", [("🏠", "I've got this thing at home."), ("📚", "I do homework on it.")]),
])
L.level(3, [
    QWRITE("Describe a technology word for your partner to guess. Write three clues: I've got this thing … I use it to … It's …", ["three clues", "don't say the word!"], min=15,
           model="I've got this thing in my pocket. I use it to call my friends and take photos. It's small and I can carry it everywhere. (a mobile phone)"),
])
L.quiz([QC("«call» means:", ["يتّصل", "يحمل", "يدرس"], 0), QC("A ___ has letters and numbers on it. You type on it.", ["keyboard", "mouse", "smartwatch"], 0), QC("«carry» means:", ["يحمل", "يتّصل", "يكتب"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 2
L = B.lesson(2, "u2-02-story-speaking-tube", "Story: the speaking tube", "20–21, 58",
             "Before you read: how many different types of phone can you find in the story?; listen and read (retold): a school project about how things were different ten years ago and more (Your mum and dad look so young! Were they in Jerash? Yes, they were. Was everything very different ten years ago? Not really. Mum and Dad didn't have a tablet, but they had a computer. You could send emails, but people still wrote letters. That's a telephone. Everyone had one. But you couldn't walk around with them. Now everyone has mobile phones. Wow, that computer was really big!); "
             "a speaking tube: a hundred years ago, people in big houses used them like a phone; the friends make one with two cans, a hose and some string, and carry the other end to the next house; a secret code (move the first sound to the end and add -ay: Ellohay = Hello); after you read: match the sentence halves; values: I am creative; act out the story; make sentences in the code about what you did last weekend (Iay layedpay ootballfay! = I played football!).",
             ["Follows a story about technology then and now", "Matches sentence halves to show understanding", "Values creativity: makes a simple invention and a secret code"])
L.big("قبلَ مئةِ عام، كيف كانَ الناسُ يتكلّمونَ من غرفةٍ إلى غرفة دونَ هاتف؟ بأنبوبٍ طويلٍ فقط!", "speaking-tube" if has("speaking-tube") else None)
L.trial("Before you read:", [QC("How many types of phone do you know?", ["a telephone, a mobile phone, a speaking tube", "only a mobile phone"], 0)])
L.film("The speaking tube", [
    H("قصّةُ الوحدة: مشروعُ عمر عن الماضي والحاضر، واختراعٌ قديمٌ يصنعُه الأصدقاءُ بأنفسهم.", "The speaking tube", kick="Story", sub="Unit 2"),
    TALE("عمرُ يعرضُ مشروعَه: كيف كانت الأشياءُ مختلفةً قبلَ عشرِ سنواتٍ وأكثر. وتنظرُ سلمى إلى صورِ والديه في جرش: Your mum and dad look so young!",
         "school", [("🖼️", 600, 330, "pop", 1.4), ("🏛️", 1000, 330, "pop", 1.2), ("👀", 800, 580, "bounce", 1.0)], cap="My project: Then and now"),
    CHAT("هل كانَ كلُّ شيءٍ مختلفاً؟ ليسَ تماماً: كانَ عندَهم حاسوبٌ لا جهازٌ لوحيّ، وبريدٌ إلكترونيّ، لكنّ الناسَ ظلّوا يكتبونَ الرسائل.",
         [("👧", "Was everything very different ten years ago?"), ("👦", "Not really. They didn't have a tablet, but they had a computer.", True), ("👧", "Wow, that computer was really big!"), ("👦", "Everyone had a telephone. But you couldn't walk around with it!", True)], title="Ten years ago",
         stop=QC("Did Omar's parents have a tablet?", ["No, they didn't.", "Yes, they did."], 0)),
    P("وفي الكتابِ صورةٌ عجيبة: أنبوبُ الكلام. قبلَ مئةِ عام، استعملَه الناسُ في البيوتِ الكبيرةِ مثلَ الهاتف: تتكلّمُ في طرف، فيسمعُك مَن في الطرفِ الآخر.", "speaking-tube", cap="a speaking tube") if has("speaking-tube") else
    TALE("وفي الكتابِ صورةٌ عجيبة: أنبوبُ الكلام. قبلَ مئةِ عام، استعملَه الناسُ في البيوتِ الكبيرةِ مثلَ الهاتف.", "room", [("📯", 800, 400, "glow", 1.6)], cap="a speaking tube"),
    TALE("فقالت سلمى: Let's make something like this! بعدَ نصفِ ساعة: وجدَ عمرُ علبتينِ وخرطوماً، ووجدت سلمى خيطاً، وحملا الطرفَ الآخرَ إلى بيتِ الجيران.",
         "town", [("🥫", 500, 520, "pop", 1.1), ("🥫", 1100, 520, "pop", 1.1), ("〰️", 800, 480, "sway", 1.6), ("🧵", 800, 620, "pop", 1.0)], cap="Half an hour later …",
         stop=QC("What did they use to make the speaking tube?", ["two cans, a hose and some string", "a tablet and a mouse", "a letter and a pen"], 0)),
    VFORM("وصنعوا شيفرةً سرّيّة: ننقلُ الصوتَ الأوّلَ إلى آخرِ الكلمة، ونضيفُ ay. فتصبحُ Hello كلمةَ Ellohay.",
          [("Hello", "Ellohay", "👋"), ("Omar", "Omarway", "👦"), ("football", "ootballfay", "⚽"), ("played", "ayedplay", "🎮")], title="Our secret code"),
    SL("قيمةُ القصّة: I am creative. أنا مبدع: أصنعُ من أشياءَ بسيطةٍ اختراعاً جديداً.", ["💡 I am creative."], title="Values"),
])
L.life("هاتف العلب", [
    S("home", "girl", "بدنا نعمل speaking tube بين غرفتي وغرفتك!", card=("🥫", "a speaking tube")),
    S("home", "boy", "I found two cans. وإنتِ؟", card=("🥫🥫", "two cans")),
    S("home", "girl", "I found some string! بنشدّه منيح عشان يوصل الصوت.", card=("🧵", "some string")),
    S("home", "mom", "شاطرين! الصوت بيمشي بالخيط المشدود. You are very creative!", card=("💡", "creative")),
    S("home", "boy", "Ellohay, isterway! يعني: Hello, sister!", stop=QC("Why must the string be tight?", ["so the sound can travel", "so it looks nice", "so it is long"], 0)),
    CAREER("teacher", "مين بيصمّم طرق جديدة للتواصل؟ مهندس الاتصالات: He makes phones and networks work.", "radio-studio", "مهندسُ الاتّصالات"),
])
L.level(1, [
    "After you read: match the sentence halves.",
    QM("Match.", [("Omar's project is about", "how things were different ten years ago."), ("Ten years ago, people sent", "emails and letters."), ("100 years ago, people in big houses", "used speaking tubes to talk to each other."), ("Salma has an idea", "for a secret code."), ("The children make a speaking tube", "to go between their two houses.")]),
    QTF("Everyone had a mobile phone ten years ago.", False),
    QTF("You couldn't walk around with a telephone.", True),
    QC("How did Omar and Salma feel about the speaking tube?", ["excited and creative", "lazy", "rude"], 0),
])
L.level(2, [
    QO("Put the story in order.", ["Omar shows his project.", "Salma looks at the photos from Jerash.", "They see a picture of a speaking tube.", "They find two cans, a hose and some string.", "They talk in their secret code."]),
    QC("Code: «Ellohay» =", ["Hello", "Yellow", "Hotel"], 0),
    QC("Code: «Iay layedpay ootballfay!» =", ["I played football!", "I play basketball!", "I like football!"], 0),
    QSAY("Act out the story. Say:", [("😮", "Wow, that computer was really big!"), ("💡", "Let's make something like this!")]),
])
L.level(3, [
    QWRITE("Make a sentence in the secret code about what you did last weekend. Then write it in English.", ["a code sentence", "the English sentence"], min=6,
           model="Iay isitedvay ymay andmagray. = I visited my grandma."),
    QWRITE("Values: Write about something creative you made from simple things.", ["what you made", "what you used"], min=12, model="I made a bird feeder. I used an old bottle and some string."),
])
L.quiz([QC("Was everything different? — Not ___.", ["really", "real", "very"], 0), QC("100 years ago, people in big houses used ___ like a phone.", ["speaking tubes", "smartwatches", "tablets"], 0), QC("«I am creative» means I …", ["make new things", "sleep a lot", "am rude"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 3
L = B.lesson(3, "u2-03-past-simple", "Grammar: the past simple", "22",
             "Look back: tick the sentence in the picture (Now everyone has mobile phones. / Mum and Dad didn't have a tablet, but they had a computer. / 100 years ago, people in big houses used them like a phone.); listen and repeat: Was everything very different ten years ago? That computer was really big! Did you have a phone ten years ago? Yes, we did! We had a phone in the house, but we didn't have a mobile phone; "
             "time expressions: last month / last weekend, a long time ago, two days ago, ten years ago; regular verbs (play → played, try → tried), irregular verbs (have → had, find → found, go → went, eat → ate, come → came, be → was/were); put the pictures in order; retell Ali's story: thirty years ago, when he was a child, Ali's dad went on holiday to Aqaba … (be, go, play, eat, not/go, start, come); tell your partner a story from your childhood with one piece of crazy information (What happened? Where were you? Who was with you?).",
             ["Uses was/were, did/didn't and the past simple of regular and irregular verbs", "Uses past time expressions (ago, last …)", "Retells and tells a short story in the past"])
L.big("ثلاثونَ عاماً مضت… والدُ علي في العقبة، والبحرُ يسحبُه بعيداً! كيف نحكي قصّةً حدثت في الماضي؟", "aqaba")
L.trial("Try first:", [QC("Yesterday I ___ football.", ["played", "play", "plays"], 0)])
L.film("Telling the past", [
    H("الماضي البسيط: ما حدثَ وانتهى. نتعلّمُ was، were، ثمّ did، didn't، والأفعالَ المنتظمةَ والشاذّة.", "The past simple", kick="Grammar", sub="was · were · did · -ed"),
    SENT("الفعلُ be في الماضي: was للمفرد، أمّا were فللجمعِ ومع you.",
         [("Was everything very different ten years ago?", ["Was"], "هل كانَ كلُّ شيءٍ مختلفاً؟", "❓"), ("That computer was really big!", ["was"], "كانَ ذلك الحاسوبُ كبيراً", "🖥️"), ("Were they in Jerash? Yes, they were.", ["Were", "were"], "هل كانوا في جرش؟", "🏛️")], title="was / were"),
    SENT("السؤالُ بـ did، أمّا النفيُ فبـ didn't، والفعلُ بعدَهما في أصلِه.",
         [("Did you have a phone ten years ago?", ["Did", "have"], "هل كانَ عندَكم هاتف؟", "☎️"), ("Yes, we did!", ["did"], "نعم", "✅"), ("We had a phone, but we didn't have a mobile phone.", ["had", "didn't have"], "كانَ عندنا هاتف، لكن ليسَ محمولاً", "📱")], title="did / didn't",
         stop=QC("___ you have a tablet ten years ago?", ["Did", "Was", "Were"], 0)),
    VFORM("الأفعالُ المنتظمةُ تأخذُ ed، مثل: play تصبحُ played. والفعلُ try تصبحُ tried. أمّا الشاذّةُ فنحفظُها.",
          [("play", "played", "⚽", "/-ed/"), ("try", "tried", "💪", "/y → ied/"), ("start", "started", "🏁", "/-ed/"), ("have", "had", "🎁", "irregular"), ("find", "found", "🔍", "irregular"), ("go", "went", "🚶", "irregular"), ("eat", "ate", "🍦", "irregular"), ("come", "came", "🏄", "irregular")], title="Regular and irregular"),
    SL("كلماتُ الزمنِ الماضي تأتي في أوّلِ الجملةِ أو آخرِها.", ["last month · last weekend", "a long time ago", "two days ago · ten years ago"], title="Time expressions"),
    P("قصّةُ والدِ علي: قبلَ ثلاثينَ عاماً ذهبَ مع عائلتِه إلى العقبة. لعبَ مع أخته، وأكلا البوظة، ثمّ سبحَ بعيداً عن المنقذين، فبدأَ البحرُ يسحبُه، حتّى جاءَ المنقذونَ على ألواحِهم.", "aqaba", cap="Aqaba, thirty years ago",
      stop=QC("Ali's dad ___ swimming near the lifeguards.", ["didn't go", "didn't went", "not go"], 0)),
])
L.life("الأسبوع الماضي", [
    S("class", "teacher", "What did you do last weekend?", card=("📅", "last weekend")),
    S("class", "boy", "I visited my grandma. And we ate Mansaf!", card=("🍲", "we ate Mansaf")),
    S("class", "girl", "I played basketball… and I met a lion!", p="girl:happy", card=("🦁", "a crazy story!")),
    S("class", "boy", "A lion؟ No way! هاي المعلومة المجنونة!", card=("😂", "the crazy information")),
    S("class", "teacher", "صح! Every story needs a past verb: visited, ate, played.", stop=QC("Which verb is irregular?", ["ate", "visited", "played"], 0)),
    CAREER("teacher", "مين شغله يحكي عن الماضي؟ المؤرّخ: He writes what happened a long time ago.", "jerash", "المؤرّخ"),
])
L.level(1, [
    "Look back! Tick the sentences from the story.",
    QBINS("In the story or not?", [("In the story", "✅"), ("Not in the story", "")], [("Now everyone has mobile phones.", 0), ("Mum and Dad didn't have a tablet, but they had a computer.", 0), ("100 years ago, people in big houses used them like a phone.", 0), ("Ten years ago, everyone had a smartwatch.", 1)]),
    QM("Match the verb and its past.", [("play", "played"), ("try", "tried"), ("have", "had"), ("find", "found"), ("go", "went"), ("eat", "ate")]),
    QF("Choose:", "That computer ___ really big!", ["was", "were", "did"], 0),
    QF("Choose:", "___ you have a phone ten years ago?", ["Did", "Was", "Do"], 0),
    QF("Choose:", "We had a phone, but we ___ a mobile phone.", ["didn't have", "didn't had", "not have"], 0),
])
L.level(2, [
    "Retell Ali's story. Write the past tense of the verbs in brackets.",
    QF("Choose:", "Thirty years ago, when he ___ (be) a child, Ali's dad ___ (go) on holiday to Aqaba.", ["was · went", "were · goed", "is · go"], 0),
    QF("Choose:", "He ___ (go) to the beach. He ___ (play) with his sister.", ["went · played", "goed · plaied", "go · play"], 0),
    QF("Choose:", "They ___ (eat) ice creams. Then he ___ (go) swimming.", ["ate · went", "eated · goed", "eat · go"], 0),
    QF("Choose:", "He ___ (not/go) swimming near the lifeguards.", ["didn't go", "didn't went", "wasn't go"], 0),
    QF("Choose:", "Suddenly he ___ (start) moving out to sea.", ["started", "starts", "startted"], 0),
    QF("Choose:", "He ___ (be) a long way out when the lifeguards ___ (come) to get him.", ["was · came", "were · comed", "is · come"], 0),
    QO("Put the pictures of the story in order.", ["Ali's dad goes to the beach.", "He plays with his sister.", "They eat ice creams.", "He goes swimming far from the lifeguards.", "The lifeguards come on their surfboards."]),
])
L.level(3, [
    QWRITE("Tell your partner a story from your childhood. Include one piece of crazy information! What happened? Where were you? Who was with you?", ["past verbs", "where / who", "one crazy fact"], min=30,
           checks=[("a past -ed verb", r"\b\w+ed\b"), ("was / were", r"\b(was|were)\b")],
           model="Two years ago, I was at Dibeen Forest with my family. We had a picnic and I played football with my cousin. Then a squirrel took my sandwich! And then it said «thank you»!"),
    QSAY("Say it:", [("🕰️", "Was everything very different ten years ago?"), ("☎️", "We had a phone, but we didn't have a mobile phone.")]),
])
L.quiz([QC("find → ?", ["found", "finded", "fond"], 0), QC("They ___ in Jerash last year.", ["were", "was", "did"], 0), QC("I ___ my homework two days ago.", ["did", "do", "does"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 4
L = B.lesson(4, "u2-04-could", "Vocabulary and grammar: what could you do?", "23",
             "Actions: post a letter, send an email, make a face, tell a story, hold a pen, win a race, make a sandwich, tie a shoelace; listen and sing «What could you do when you were two?» (a QAIRA song: When I was two, I could hold a big pen, but I couldn't write the number ten … When I was four, I could make a face, but I couldn't tie a shoelace … six: tell a story … eight: post a letter, but sending an email was better); "
             "listen and repeat: When I was one, I could walk but I couldn't talk. Could you talk when you were two? Yes, I could. / No, I couldn't; in pairs ask and answer: What could you do when you were five? What couldn't you do?; information-gap pair work (Activity Book).",
             ["Names eight actions (post a letter, tie a shoelace …)", "Talks about past ability with could / couldn't", "Asks and answers Could you … when you were …?"])
L.big("في الثانيةِ من عمرِك لم تكن تستطيعُ ربطَ حذائك… وماذا عن اليوم؟ كيف نتكلّمُ عن قدراتِنا في الماضي؟", None, emoji="👟")
L.trial("Try first:", [QC("When I was one, I ___ walk, but I couldn't talk.", ["could", "can", "cans"], 0)])
L.film("What could you do?", [
    H("نتعلّمُ أفعالاً جديدة، ثمّ نستعملُ could للقدرةِ في الماضي، ثمّ couldn't لعدمِ القدرة.", "could · couldn't", kick="Vocabulary & grammar", sub="past ability"),
    WORDS("ثمانيةُ أفعال: post a letter يرسلُ رسالةً بالبريد، send an email يرسلُ بريداً إلكترونيّاً، make a face يصنعُ وجهاً مضحكاً، tell a story يحكي قصّة.",
          [("📮", "post a letter", "يرسلُ رسالةً بالبريد"), ("📧", "send an email", "يرسلُ بريداً إلكترونيّاً"), ("😜", "make a face", "يصنعُ وجهاً مضحكاً"), ("📖", "tell a story", "يحكي قصّة"),
           ("🖊️", "hold a pen", "يمسكُ قلماً"), ("🏅", "win a race", "يفوزُ بسباق"), ("🥪", "make a sandwich", "يصنعُ شطيرة"), ("👟", "tie a shoelace", "يربطُ رباطَ الحذاء")], title="Actions"),
    EPAGE("أغنيةُ الدرس: ماذا كنتَ تستطيعُ أن تفعلَ وأنتَ صغير؟",
          ["What could you do when you were two?", "When I was two, I could hold a big pen, but I couldn't write the number ten.", "What could you do when you were four?", "When I was four, I could make a face, but I really couldn't tie a shoelace!",
           "When I was six, I could tell a story. When I was eight, I could post a letter, but I thought sending an email was better!"], title="What could you do?", hl=["could", "couldn't"]),
    SENT("التركيب: could للقدرةِ في الماضي، أمّا couldn't فللنفي، والفعلُ بعدَهما في أصلِه.",
         [("When I was one, I could walk, but I couldn't talk.", ["could", "couldn't"], "كنتُ أستطيعُ المشي، ولم أستطعِ الكلام", "👶"), ("Could you talk when you were two?", ["Could"], "هل كنتَ تستطيعُ الكلام؟", "❓"), ("Yes, I could. / No, I couldn't.", ["could", "couldn't"], "نعم / لا", "💬")], title="could / couldn't",
         stop=QC("When I was four, I ___ tie a shoelace. It was difficult!", ["couldn't", "could", "can"], 0)),
    CHAT("ونسألُ زميلَنا عن طفولتِه.",
         [("👦", "What could you do when you were five?"), ("👧", "I could make a sandwich and tell a story.", True), ("👦", "What couldn't you do?"), ("👧", "I couldn't post a letter!", True)], title="Ask and answer"),
])
L.life("أوّل رسالة", [
    S("home", "boy", "ماما، Could you write when you were five?", card=("✏️", "Could you write?")),
    S("home", "mom", "No, I couldn't. بس I could hold a pen وأرسم.", card=("🖊️", "I could hold a pen")),
    S("home", "girl", "وبالثامنة؟", card=("8️⃣", "when you were eight")),
    S("home", "mom", "When I was eight, I could post a letter لجدّتي بإربد!", card=("📮", "post a letter")),
    S("home", "boy", "And now you send emails!", stop=QC("What could Mum do when she was eight?", ["post a letter", "send an email", "drive a car"], 0)),
    CAREER("teacher", "مين بيساعد الأطفال يتعلّموا مهارات جديدة؟ معلّمة رياض الأطفال: The children couldn't read, and now they can!", "amman-library", "معلّمةُ الروضة"),
])
L.level(1, [
    QM("Match.", [("📮", "post a letter"), ("📧", "send an email"), ("😜", "make a face"), ("📖", "tell a story"), ("🖊️", "hold a pen"), ("🏅", "win a race"), ("🥪", "make a sandwich"), ("👟", "tie a shoelace")]),
    QF("Choose:", "When I was two, I could hold a big pen, but I ___ write the number ten.", ["couldn't", "could", "can't"], 0),
    QF("Choose:", "___ you talk when you were two?", ["Could", "Can", "Did"], 0),
    QF("Choose:", "Yes, I ___.", ["could", "couldn't", "can"], 0),
])
L.level(2, [
    QO("Put the words in order.", ["What", "could", "you", "do", "when", "you", "were", "five?"]),
    QC("«When I was eight, I could post a letter, but I thought sending an email was ___!»", ["better", "good", "best"], 0),
    QC("Could you tie a shoelace when you were one?", ["No, I couldn't.", "No, I can't.", "Yes, I can."], 0),
    QSAY("Answer about you. Say it:", [("5️⃣", "When I was five, I could make a face."), ("👟", "But I couldn't tie a shoelace!")]),
])
L.level(3, [
    QWRITE("Write about you: What could you do when you were three? five? seven? What couldn't you do?", ["could", "couldn't", "three ages"], min=25,
           checks=[("could", r"\bcould\b"), ("couldn't", r"couldn[’']?t")],
           model="When I was three, I could make a face, but I couldn't hold a pen. When I was five, I could tell a story. When I was seven, I could tie a shoelace and make a sandwich."),
])
L.quiz([QC("«could» is the past of …", ["can", "do", "go"], 0), QC("I ___ talk when I was one.", ["couldn't", "can't to", "couldn't to"], 0), QC("«win a race» means:", ["يفوزُ بسباق", "يكتبُ رسالة", "يمسكُ قلماً"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 5
JM = "jordan-museum" if has("jordan-museum") else None
L = B.lesson(5, "u2-05-museums-information", "Culture and English in action: museums", "24–25",
             "Culture: world museums (What are your favourite museums?): the Jordan Museum in Amman (ancient objects from Jordan's past, some of the oldest statues ever made, around 9,000 years old); the Shanghai Museum of Science and Technology in China (technology from today and Chinese inventions from hundreds of years ago, a science workshop about robot design, a film about space exploration); the Natural History Museum in London (a T-Rex and a blue whale, plants and volcanoes, an earthquake room where the floor shakes); fun fact: the Jordan Museum is the biggest museum in Jordan; which museum do you want to visit and why?; project: write a guide to a museum in your country (You can see … You can learn about …) and act as tour guides, class vote; "
             "English in action: asking for information (circle what you can see in a natural history museum / a science museum: robots, dinosaurs, planes, plants, butterflies; I'd like some information about the Science Museum, please. What can you see and do there? You can learn about space rockets, planes, computers … What time does it open and close? It's open every day from 10 am until 6 pm. You're welcome! Enjoy your visit!); pronunciation: inform → information, describe → description (the stress moves).",
             ["Describes museums and what you can see and learn there", "Asks for and gives information about a place politely", "Hears the stress change in inform/information and describe/description"])
L.big("في متحفِ الأردنّ تماثيلُ عمرُها تسعةُ آلافِ سنة، من أقدمِ ما صنعَ الإنسان… ماذا تحكي لنا؟", JM)
L.trial("Before you read:", [QC("Where can you see a T-Rex?", ["a natural history museum", "a car museum", "a supermarket"], 0)])
L.film("World museums", [
    H("رحلةٌ إلى ثلاثةِ متاحفَ حولَ العالم، ثمّ نتعلّمُ كيفَ نطلبُ معلوماتٍ عن مكانٍ بأدب.", "World museums", kick="Culture", sub="Amman · Shanghai · London"),
    (P("المتحفُ الأوّل: متحفُ الأردنّ في عمّان، وهو أكبرُ متحفٍ في الأردنّ. فيه آثارٌ من ماضي بلدِنا، وتماثيلُ عين غزال التي يقاربُ عمرُها تسعةَ آلافِ سنة.", JM, cap="The Jordan Museum, Amman") if JM else
     TALE("المتحفُ الأوّل: متحفُ الأردنّ في عمّان، وهو أكبرُ متحفٍ في الأردنّ. فيه تماثيلُ عين غزال التي يقاربُ عمرُها تسعةَ آلافِ سنة.", "museum", [("🗿", 800, 420, "glow", 1.6)], cap="The Jordan Museum")),
    P("المتحفُ الثاني: متحفُ العلومِ والتكنولوجيا في شنغهاي بالصين: تكنولوجيا اليوم، واختراعاتٌ صينيّةٌ من مئاتِ السنين، وورشةٌ لتصميمِ الروبوتات.", "shanghai", cap="Shanghai, China"),
    TALE("المتحفُ الثالث: متحفُ التاريخِ الطبيعيّ في لندن: هيكلُ ديناصور T-Rex، وحوتٌ أزرق، وغرفةٌ تهتزُّ أرضُها مثلَ الزلزال!",
         "hall", [("🦖", 520, 440, "pop", 1.8), ("🐋", 1100, 380, "swim", 1.6, (1000, 380)), ("🌋", 800, 600, "shake", 1.0)], cap="Natural History Museum, London",
         stop=QC("What is an earthquake?", ["when the earth shakes", "a big fish", "a kind of robot"], 0)),
    SENT("نصفُ المتحفَ في دليلٍ سياحيّ.",
         [("The Children's Museum is in Amman, in Jordan.", ["is in"], "متحفُ الأطفالِ في عمّان", "🏛️"), ("You can see a real plane.", ["You can see"], "يمكنُك أن ترى", "✈️"), ("You can learn about science.", ["You can learn about"], "يمكنُك أن تتعلّمَ عن", "🔬")], title="A museum guide"),
    CHAT("English in action: نطلبُ معلوماتٍ عن متحفٍ بالهاتف.",
         [("👦", "Hello. I'd like some information about the Science Museum, please."), ("👩", "Yes, of course. What do you want to know?", True), ("👦", "What can you see and do there?"), ("👩", "You can learn about space rockets, planes and computers!", True)], title="Asking for information"),
    CHAT("ونسألُ عن مواعيدِ الدوام، ونشكر.",
         [("👦", "What time does it open and close?"), ("👩", "It's open every day from 10 am until 6 pm.", True), ("👦", "OK. Thank you very much!"), ("👩", "You're welcome! Enjoy your visit!", True)], title="Opening times",
         stop=QC("When does the museum close?", ["at 6 pm", "at 10 am", "at 6 am"], 0)),
    VFORM("اللفظ: حين نضيفُ ation أو tion يتغيّرُ موضعُ النبرة: inform تصبحُ information، والكلمةُ describe تصبحُ description.",
          [("inFORM", "inforMAtion", "ℹ️"), ("deSCRIBE", "deSCRIPtion", "📝")], title="Pronunciation"),
])
L.life("رحلة المتحف", [
    S("class", "teacher", "رح نزور متحف. Which museum do you want to visit?", card=("🏛️", "Which museum?")),
    S("class", "girl", "I want to visit the Jordan Museum because I love history.", card=("🗿", "because I love history")),
    S("class", "boy", "وأنا بدّي متحف السيّارات! You can see King Hussein's cars.", card=("🚗", "the Royal Automobile Museum")),
    S("class", "teacher", "خلّينا نتّصل ونسأل: What time does it open?", card=("📞", "What time does it open?")),
    S("class", "girl", "وبنصوّت كصف! Let's have a class vote.", stop=QC("Why does Layan want to visit the Jordan Museum?", ["because she loves history", "because it's small", "because she loves cars"], 0)),
    CAREER("teacher", "مين بيشرح للزوّار بالمتحف؟ المرشد المتحفيّ: Welcome! Here you can see statues 9,000 years old.", JM or "jerash", "المرشدُ المتحفيّ"),
])
L.level(1, [
    QTF("The Jordan Museum is the biggest museum in Jordan.", True),
    QTF("The statues in the Jordan Museum are around 900 years old.", False),
    QC("Where can you do a science workshop about robot design?", ["in Shanghai", "in London", "in Amman"], 0),
    QC("Where can you see a blue whale?", ["the Natural History Museum", "the Jordan Museum", "a car museum"], 0),
    QBINS("Natural history museum or science museum?", [("Natural history", "🦖"), ("Science", "🚀")], [("dinosaurs", 0), ("plants", 0), ("butterflies", 0), ("robots", 1), ("planes", 1)]),
])
L.level(2, [
    QO("Put the conversation in order.", ["Hello. I'd like some information about the Science Museum, please.", "Yes, of course. What do you want to know?", "What can you see and do there?", "You can learn about space rockets, planes and computers.", "What time does it open and close?", "It's open every day from 10 am until 6 pm."]),
    QF("Choose:", "I'd ___ some information about the museum, please.", ["like", "likes", "liking"], 0),
    QC("Which syllable is strong in «information»?", ["-ma-", "in-", "-tion"], 0),
    QSAY("Pronunciation: read aloud.", [("ℹ️", "I'd like to inform you that there's a lot of information in the museum."), ("🦖", "I can describe the dinosaur. I'll write a good description.")]),
])
L.level(3, [
    QWRITE("Project: write a guide to a museum in your country. What can you see there? What can you do there?", ["the name and the city", "You can see …", "You can learn about …"], min=30,
           checks=[("You can see", r"[Yy]ou can see"), ("You can learn", r"learn about")],
           model="The Jordan Museum is in Amman, in Jordan. It's the biggest museum in Jordan. You can see the Ain Ghazal statues. They are around 9,000 years old! You can learn about the history of Jordan."),
    QSAY("In pairs, ask for information about a different museum. Say it:", [("🏛️", "I'd like some information about the Children's Museum, please."), ("🕙", "What time does it open and close?")]),
])
L.quiz([QC("«You're welcome!» is the answer to …", ["Thank you!", "Hello!", "Goodbye!"], 0), QC("It's open ___ 10 am ___ 6 pm.", ["from · until", "at · on", "in · to"], 0), QC("describe → ?", ["description", "describation", "describing"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 6
BLOG = ["1 Hello, everyone! Today, I visited a museum and found out a lot of amazing information about cardboard!",
        "2 In 1879, a Scottish engineer called Robert Gair invented the cardboard box. In 1906, a cereal company started using very thin cardboard boxes for its cereal.",
        "3 Today, we use cardboard boxes for many different things because cardboard is so strong.",
        "4 Do you know why cardboard is so strong? Inside each piece of cardboard, there are a lot of triangles. Triangles are really strong: they can carry a lot.",
        "5 I learned that there are triangle shapes everywhere: in bridges, in houses, on bikes and even on kites!"]
REPORT = ["Report: My visit to the Jordan National Gallery of Fine Arts",
          "On 20 September, I visited the Jordan National Gallery of Fine Arts in Amman with my family. It is one of the biggest art museums in Jordan. It's a museum of art from Jordan and other countries, too.",
          "It's special because there are three buildings and you can see art in the gardens, too. It's beautiful.",
          "We walked around the building. Then we went inside and looked at the art. You could see many different types of art, but my favourite thing was a painting by a Jordanian artist. I learned a lot about Jordanian and world art when I was there."]
L = B.lesson(6, "u2-06-skills-blog-report", "Skills: a science blog and a report about a visit", "26–27",
             "Reading: before you read, what do you already know about cardboard?; listen and read Mustafa's science blog «How cardboard is like a bridge» (1879 Robert Gair invented the cardboard box; 1906 cereal boxes; cardboard is strong because there are triangles inside; triangles in bridges, houses, bikes and kites); after you read: write the paragraph number for each heading (Introduction, History of cardboard, Cardboard today, Why cardboard is strong, Triangles everywhere); "
             "listening: where did each child go? (Salwa, Aisha, Jameel: Science Museum, zoo, Car Museum, funfair); speaking: talk about a visit to a museum (Where did you go? What did you see there? I went to … I saw … It was …); writing: read Kamal's report «My visit to the Jordanian National Museum of Fine Arts» (20 September, three buildings, art in the gardens, a favourite painting) — where did Kamal go?; tip: a report about a visit starts with the date and is organised into paragraphs; plan (Where did you go? What's special about it? What could you do there? What did you learn?), write (On …, I visited … It's special because … You could see … I learned …), check (a date? paragraphs?).",
             ["Matches paragraphs of a blog to their headings", "Understands and tells about a visit in the past", "Writes a report about a visit: date first, then paragraphs"])
L.big("لماذا يحملُ صندوقُ الكرتون الخفيفُ أشياءَ ثقيلة؟ السرُّ شكلٌ هندسيٌّ تراهُ في الجسورِ أيضاً!", None, emoji="📦")
L.trial("Before you read:", [QC("What is cardboard made from?", ["paper", "glass", "metal"], 0)])
L.film("Cardboard and bridges", [
    H("مهاراتُ الوحدة: نقرأُ مدوّنةً علميّة، ونستمعُ ونتحدّثُ عن زيارة، ثمّ نكتبُ تقريراً عن زيارة.", "Skills", kick="Unit 2", sub="read · listen · speak · write"),
    EPAGE("مدوّنةُ مصطفى العلميّة: How cardboard is like a bridge.", BLOG[:3], title="How cardboard is like a bridge", hl=["1879", "invented", "1906", "strong"]),
    EPAGE("وتتابعُ المدوّنة.", BLOG[3:], hl=["triangles", "strong", "bridges", "kites"]),
    TALE("السرّ: داخلَ الكرتونِ المموّج طبقةٌ متعرّجةٌ تصنعُ مثلّثات، والمثلّثُ شكلٌ قويٌّ لا ينثني بسهولة؛ لذلك نراهُ في الجسورِ والدرّاجاتِ والطائراتِ الورقيّة.",
         "city", [("📦", 450, 480, "pop", 1.4), ("🔺", 800, 360, "glow", 1.4), ("🌉", 1150, 480, "pop", 1.5), ("🚲", 800, 620, "walk", 1.0, (1000, 620))], cap="Triangles are strong!",
         stop=QC("Why is cardboard so strong?", ["There are a lot of triangles inside.", "It is made of metal.", "It is very thick."], 0)),
    SL("في الاستماع: ثلاثةُ أطفالٍ يحكونَ عن رحلاتِهم: سلوى وعائشة وجميل. إلى أينَ ذهبَ كلٌّ منهم؟", ["🔬 Science Museum · 🦒 zoo", "🚗 Car Museum · 🎡 funfair", "I went to … I saw … It was …"], title="Where did they go?"),
    EPAGE("تقريرُ كمال عن زيارتِه.", REPORT, hl=["20", "September", "special", "learned"]),
    SENT("نصيحةُ الكتابة: نبدأُ التقريرَ بتاريخِ الزيارة، ثمّ نقسّمُه إلى فقرات.",
         [("On 20 September, I visited …", ["On 20 September"], "التاريخُ أوّلاً", "📅"), ("It's special because …", ["special because"], "ما المميّز؟", "⭐"), ("You could see …", ["You could see"], "ماذا يمكنُ أن ترى؟", "👀"), ("I learned …", ["I learned"], "ماذا تعلّمت؟", "💡")], title="Writing a report",
         stop=QC("Where did Kamal go?", ["to an art museum in Amman", "to a zoo", "to a car museum"], 0)),
])
L.life("رحلة متحف السيّارات", [
    S("home", "dad", "Where did you go today?", card=("🚌", "Where did you go?")),
    S("home", "boy", "I went to the Royal Automobile Museum with my class!", card=("🚗", "I went to …")),
    S("home", "mom", "What did you see there?", card=("👀", "What did you see?")),
    S("home", "boy", "I saw very old cars. They were amazing!", card=("🏎️", "I saw … It was …")),
    S("home", "girl", "اكتبها تقرير! Start with the date.", stop=QC("How does a report about a visit start?", ["with the date", "with a joke", "with Goodbye"], 0)),
    CAREER("teacher", "مين بيكتب تقارير عن الأماكن؟ صحفيّ السفر: On 3 May, I visited Petra…", "petra-treasury", "صحفيُّ السفر"),
])
L.level(1, [
    QREAD("How cardboard is like a bridge", BLOG, gloss=[("engineer", "مهندس"), ("invented", "اخترع"), ("cereal", "رقائقُ الحبوب"), ("triangles", "مثلّثات"), ("bridges", "جسور")], src="Mustafa's science blog", prompt="Read the blog. Tap the coloured words for their meaning."),
    "After you read: write the paragraph number for each heading.",
    QM("Match the heading and the paragraph.", [("Introduction", "1"), ("History of cardboard", "2"), ("Cardboard today", "3"), ("Why cardboard is strong", "4"), ("Triangles everywhere", "5")]),
    QN("When did Robert Gair invent the cardboard box?", 1879),
    QC("Who started using thin cardboard boxes in 1906?", ["a cereal company", "a bike company", "a museum"], 0),
])
L.level(2, [
    "Listening: read what each child says. Where did he or she go?",
    QM("Match.", [("Salwa: «I saw a lion and two giraffes.»", "the zoo"), ("Aisha: «I went on a big wheel. It was fun!»", "the funfair"), ("Jameel: «I saw a robot and a rocket.»", "the Science Museum")]),
    QC("Where did Kamal go?", ["the Jordan National Gallery of Fine Arts", "the Jordan Museum", "the zoo"], 0),
    QC("Why is the gallery special?", ["There are three buildings and art in the gardens.", "It's very small.", "There are dinosaurs."], 0),
    QSAY("Speaking: talk about a visit.", [("🏛️", "I went to the Jordan Museum."), ("🗿", "I saw very old statues. They were amazing!")]),
])
L.level(3, [
    QWRITE("Write a report about your visit to a museum or another interesting place. Plan: Where did you go? What's special about it? What could you do there? What did you learn? Check: a date? paragraphs?", ["starts with a date", "paragraphs", "It's special because", "I learned"], min=50,
           checks=[("a date", r"\bOn \d+|\bOn \w+day|\d{1,2} (January|February|March|April|May|June|July|August|September|October|November|December)"), ("special because", r"special because"), ("I learned", r"learned|learnt")], start="On ",
           model="On 5 March, I visited the Royal Automobile Museum in Amman with my class.\n\nIt's special because you can see cars from the history of Jordan. You could see very old cars and motorbikes.\n\nMy favourite thing was a red car from 1955. I learned a lot about the history of cars."),
])
L.quiz([QC("Triangles are really ___.", ["strong", "weak", "soft"], 0), QC("A report about a visit starts with …", ["the date", "a question", "a song"], 0), QC("I ___ to the zoo last week.", ["went", "go", "goes"], 0)])
L.save()
