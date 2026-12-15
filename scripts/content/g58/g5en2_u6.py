"""Grade 5 English (Jordan Team Together), semester 2 · Unit 6 «Staying healthy» (Pupil's Book pp 18–27) + Learning Club 3 (pp 28–31).
1 Vocabulary: illnesses (I've got a cold / a headache / a sore throat / a stomach ache / a high temperature / a toothache / a runny nose / an earache / a cough / a rash; I feel dizzy / sick); guessing game.
2 Story (retold with QAIRA's crew): dizzy after football, the visit to the doctor; values: I help my friends when they are ill; design a waiting room.
3 Grammar: should / shouldn't for advice; Should I …? Yes, you should. / No, you shouldn't.
4 Vocabulary and grammar: healthy lifestyles (healthy, unhealthy, fit, unfit, do exercise, relax, eat a balanced diet, eat junk food); to + verb for purpose.
5 Culture: Healthy Food Day in Jordan + healthy lunch project · English in action: at the doctor's · pronunciation: un- / ir-.
6 Skills: top 5 tips on how to stay healthy (reading); how Omar keeps fit and relaxes (listening); speaking; writing a description with brackets.
7 Learning Club 3: places in the town and the countryside; definitions (A small river is called a stream. A place where you see … is called …).
8 CLIL (Art): What do landscape paintings look like? (landscape, seascape, cityscape, foreground, background, warm and cold colours, materials)."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from en import *
from sci import CALL

PH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../../public/lessons/photos")
has = lambda n: os.path.exists(os.path.join(PH, n + ".jpg"))
pic = lambda n, alt: n if has(n) else alt

B = Book(5, "english", 2, lang="en")
B.unit(6, "Staying healthy")

ILL = [("🤧", "a cold", "زكام"), ("🤕", "a headache", "صداع"), ("😣", "a sore throat", "التهابُ الحلق"), ("🤢", "a stomach ache", "ألمُ المعدة"), ("🤒", "a high temperature", "حرارةٌ مرتفعة"), ("🦷", "a toothache", "ألمُ الأسنان"),
       ("👃", "a runny nose", "سيلانُ الأنف"), ("👂", "an earache", "ألمُ الأذن"), ("😷", "a cough", "سعال"), ("🔴", "a rash", "طفحٌ جلديّ"), ("😵‍💫", "dizzy", "دائخ"), ("🤮", "sick", "أشعرُ بالغثيان")]

# ------------------------------------------------------------------------------------------------ 1
L = B.lesson(1, "u6-01-illnesses", "Vocabulary: illnesses", "18–19",
             "Unit opener: How many illnesses do you know? What's wrong in the picture?; listen, point and repeat: I've got a cold, a headache, a sore throat, a stomach ache, a high temperature, a toothache, a runny nose, an earache, a cough, a rash; I feel dizzy, sick; look for the words in the big picture (which word is missing?); listen, read and say: I've got a sore throat! I've got a runny nose! I feel dizzy! I've got a cough! I've got a cold!; guessing game: Oh, my head! Have you got a headache? Yes, I have!",
             ["Names twelve illnesses and how we feel", "Uses I've got a … / I feel …", "Plays a guessing game: Have you got a …?"])
L.big("في عيادةِ المدرسةِ صباحَ الأحد: هذا يمسكُ رأسَه، وتلك تسعل، وآخرُ يمسكُ أذنَه. كيف يشرحُ كلٌّ منهم ما يؤلمُه بالإنجليزيّة؟", "stethoscope")
L.trial("Try first:", [QC("Oh, my tooth! I've got a …", ["toothache", "headache", "cough"], 0)])
L.film("What's wrong?", [
    H("الوحدةُ السادسة: نبقى أصحّاء. نبدأُ بأسماءِ الأمراضِ والأعراض.", "Staying healthy", kick="Unit 6", sub="Illnesses"),
    TALE("في عيادةِ المدرسة، تسألُ الممرّضةُ كلَّ طالب: What's wrong?",
         "school", [("👩‍⚕️", 450, 480, "pop", 1.2), ("🤕", 750, 520, "shake", 1.0), ("😷", 950, 520, "shake", 1.0), ("🤒", 1150, 520, "shake", 1.0)], cap="What's wrong?"),
    WORDS("نستمعُ ونكرّرُ اثنتي عشرةَ كلمة.", ILL, title="Illnesses"),
    SENT("انتبه: مع الأمراضِ نقولُ I've got a، أمّا الدوارُ والغثيانُ فمع I feel.",
         [("I've got a headache.", ["I've got"], "عندي صداع", "🤕"), ("I've got an earache.", ["an"], "an قبلَ الحرفِ المتحرّك", "👂"), ("I feel dizzy.", ["I feel"], "أشعرُ بالدوار", "😵‍💫"), ("I feel sick.", ["I feel"], "أشعرُ بالغثيان", "🤮")], title="I've got … / I feel …",
         stop=QC("Choose: I ___ dizzy.", ["feel", "'ve got a", "have"], 0)),
    I("نطابقُ الجملةَ بالصورة.", "chat", items=[dict(e="😣", t="I've got a sore throat!"), dict(e="👃", t="I've got a runny nose!", r=True), dict(e="😵‍💫", t="I feel dizzy!"), dict(e="😷", t="I've got a cough!", r=True), dict(e="🤧", t="I've got a cold!")], title="Listen, read and say"),
    CHAT("لعبةُ التخمين: أمثّلُ وزميلي يخمّن.",
         [("👧", "Oh, my head!"), ("👦", "Have you got a headache?", True), ("👧", "Yes, I have!"), ("👦", "Oh, my ear!", True), ("👧", "Have you got an earache?")], title="Guessing game",
         stop=QC("«Oh, my tooth!» — Have you got …?", ["a toothache", "an earache", "a rash"], 0)),
])
L.life("مش رايح المدرسة؟", [
    S("home", "boy", "Dad, I've got a stomach ache… and a headache… and a cough!", card=("🤢", "a stomach ache")),
    S("home", "dad", "Hmm. Have you got a test today?", card=("📝", "a test today?")),
    S("home", "boy", "Yes… a maths test.", card=("😅", "a maths test")),
    S("home", "dad", "Let's take your temperature. It's normal! You're fine!", stop=QC("Was the boy really ill?", ["No, he was worried about a test.", "Yes, he had a high temperature."], 0)),
    CAREER("teacher", "مين بيستقبل الطلاب المرضى بالمدرسة؟ ممرّضة المدرسة: What's wrong? Where does it hurt?", "thermometer", "ممرّضةُ المدرسة"),
])
L.level(1, [
    QM("Match.", [(e, w) for e, w, m in ILL[:6]]),
    QM("Match.", [(e, w) for e, w, m in ILL[6:]]),
])
L.level(2, [
    QC("Choose: I've got ___ earache.", ["an", "a", "—"], 0),
    QC("Choose: I feel ___.", ["dizzy", "a cold", "a cough"], 0),
    QC("«Atchoo! I need a tissue!» — I've got …", ["a runny nose", "a toothache", "a rash"], 0),
    QC("«My skin is red and it itches.» — I've got …", ["a rash", "a sore throat", "an earache"], 0),
    QC("«I'm very hot! It's 39 °C.» — I've got …", ["a high temperature", "a stomach ache", "a cough"], 0),
    QSAY("Play the guessing game. Say it:", [("🤕", "Oh, my head!"), ("❓", "Have you got a headache?")]),
])
L.level(3, [
    QWRITE("Write three clues for a guessing game (Oh, my …! I can't …). Then write the answer.", ["three clues", "I've got a … / I feel …"], min=12,
           model="Oh, my throat! I can't eat. It hurts when I talk. (I've got a sore throat.)"),
])
L.quiz([QC("Your ear hurts. You've got …", ["an earache", "a headache", "a rash"], 0), QC("I feel ___.", ["sick", "a cold", "a cough"], 0), QC("You've got a cold. You often have …", ["a runny nose", "a toothache", "a rash"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 2
L = B.lesson(2, "u6-02-story-doctor", "Story: a visit to the doctor's", "20–21",
             "Before you read: how many illnesses can you find?; listen and read (retold with QAIRA's crew): What happened? I was playing football when suddenly … I don't feel very well. I feel dizzy. You shouldn't play football when you're feeling dizzy. You should go to the doctor's. I don't want to be ill! I'm going to Amman to watch the big football match this weekend!; a friend stays with him and waits for his mum; questions: Do you feel dizzy now? Not now, but I felt dizzy at school. Have you got a runny nose? No, I haven't. Do you feel sick? No, I don't. Have you got a cough? Yes, I have!; I should take your temperature: hold this under your tongue for one minute; You should be in hospital! Call an ambulance!; at the doctor's: My temperature isn't that high! Don't worry, you'll be OK for your match at the weekend. Get some rest and drink plenty of water!; did he have a high temperature?; after you read: complete the sentences; act out; values: I help my friends when they are ill; design the perfect doctor's waiting room.",
             ["Understands a story about feeling ill and visiting the doctor", "Answers Have you got …? / Do you feel …? questions", "Values: helps friends when they are ill"])
L.big("سقطَ عمرُ في الملعبِ وهو يلعبُ كرةَ القدم، ويشعرُ بالدوار. وصديقُه ليث متأكّدٌ أنّه يحتاجُ إلى سيّارةِ إسعاف! هل هو محقّ؟", None, emoji="⚽")
L.trial("Try first:", [QC("You feel dizzy. You ___ play football.", ["shouldn't", "should", "must"], 0)])
L.film("Omar feels dizzy", [
    H("قصّةُ الوحدة: زيارةٌ إلى الطبيب.", "Omar feels dizzy", kick="Story", sub="Unit 6"),
    TALE("كانَ عمرُ يلعبُ كرةَ القدمِ مع أصدقائه، عندما سقطَ فجأة: I was playing football when suddenly…",
         "field", [("⚽", 600, 520, "bounce", 0.9), ("🧍", 850, 480, "fall", 1.2), ("💫", 860, 330, "spin", 0.8)], cap="What happened, Omar?"),
    CHAT("تسألُه سلمى: هل أنت بخير؟",
         [("👧", "Are you OK, Omar?"), ("👦", "I don't feel very well. I feel dizzy.", True), ("👧", "You shouldn't play football when you're feeling dizzy. You should go to the doctor's.")], title="Are you OK?"),
    CHAT("لكنّ عمرَ لا يريدُ أن يمرض، فعندَه مباراةٌ كبيرة.",
         [("👦", "I don't want to be ill! I'm going to Amman to watch the big match this weekend!"), ("👧", "Laith, you should stay with Omar and wait for his mum.", True)], title="The big match"),
    CHAT("وليثُ يلعبُ دورَ الطبيب! أسئلةٌ بأجوبةٍ قصيرة.",
         [("🧒", "Have you got a runny nose?"), ("👦", "No, I haven't.", True), ("🧒", "Have you got a cough?"), ("👦", "Yes, I have!", True)], title="Doctor Laith",
         stop=QC("Have you got a runny nose? — No, I …", ["haven't", "don't", "am not"], 0)),
    TALE("يقيسُ ليث الحرارةَ، ثمّ يصرخُ مذعوراً: You should be in hospital!",
         "room", [("🌡️", 600, 420, "shake", 1.2), ("😱", 900, 420, "shake", 1.3), ("🚑", 1200, 520, "walk", 1.0)], cap="Call an ambulance!!!"),
    TALE("في عيادةِ الطبيب يتبيّنُ أنّ الحرارةَ ليست مرتفعةً كثيراً: My temperature isn't that high!",
         "hall", [("👨‍⚕️", 600, 480, "pop", 1.3), ("👦", 900, 520, "bounce", 1.0), ("🌡️", 1150, 360, "pop", 0.8)], cap="Don't worry, Omar!"),
    SL("نصيحةُ الطبيب لعمر.", ["Don't worry, you'll be OK for your match.", "Get some rest", "and drink plenty of water!"], "The doctor's advice",
       stop=QC("What does the doctor tell Omar to do?", ["rest and drink plenty of water", "go to hospital", "play football"], 0)),
    H("قيمةُ القصّة: أساعدُ أصدقائي عندما يمرضون.", "I help my friends when they are ill.", kick="Values", sub="Laith stayed with Omar."),
])
L.life("صديقي مريض", [
    S("class", "girl", "Ali isn't at school today. He's got a high temperature.", card=("🤒", "a high temperature")),
    S("class", "boy", "Let's make him a card!", card=("💌", "a card")),
    S("class", "girl", "And I can send him the homework.", card=("📚", "the homework")),
    S("class", "teacher", "Great idea! We help our friends when they are ill.", stop=QC("How do they help Ali?", ["They make a card and send the homework.", "They visit the doctor.", "They play football."], 0)),
    CAREER("teacher", "مين بيستقبلنا بعيادة الطبيب؟ موظّف الاستقبال: Please sit in the waiting room.", "stethoscope", "موظّفُ الاستقبال"),
])
L.level(1, [
    "After you read. Complete the sentences.",
    QF("Choose:", "At school, Omar feels ___.", ["dizzy", "hungry", "happy"], 0),
    QF("Choose:", "At the weekend, Omar is going to watch a big ___.", ["football match", "film", "show"], 0),
    QF("Choose:", "___ stays with Omar and waits for his mum.", ["Laith", "Salma", "The doctor"], 0),
    QF("Choose:", "Laith takes Omar's ___.", ["temperature", "ball", "phone"], 0),
    QF("Choose:", "Laith thinks Omar should be in ___.", ["hospital", "bed", "school"], 0),
    QF("Choose:", "The doctor tells Omar to rest and drink plenty of ___.", ["water", "juice", "milk"], 0),
])
L.level(2, [
    QTF("Omar had a very high temperature.", False),
    QC("Do you feel sick? — No, I …", ["don't", "haven't", "am"], 0),
    QC("Have you got a cough? — Yes, I …", ["have", "do", "am"], 0),
    QSAY("Act out the story. Say:", [("😵‍💫", "I don't feel very well. I feel dizzy."), ("👩‍⚕️", "You should go to the doctor's.")]),
])
L.level(3, [
    QWRITE("Design the perfect doctor's waiting room! What things are there? Write three sentences.", ["There is / There are …", "three things"], min=15,
           model="There are comfortable chairs and a fish tank. There is a small library with books for children. There are games, so you don't feel bored."),
])
L.quiz([QC("Hold the thermometer under your …", ["tongue", "arm", "foot"], 0), QC("I help my friends when they are …", ["ill", "late", "tall"], 0), QC("Get some …", ["rest", "junk food", "football"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 3
L = B.lesson(3, "u6-03-should", "Grammar: should and shouldn't", "22",
             "Look back: tick the sentence in the picture (I don't feel very well. I feel dizzy. / You should go to the doctor's. / I should take your temperature.); listen and repeat: You should go to the doctor's! You shouldn't go to school! Should I take some medicine? Yes, you should. / No, you shouldn't.; listen, point and match with the advice: put cream on it, sit down, not scratch it, not go swimming, blow your nose, go home; choose someone from the picture and give advice: I've got a rash. You should … You shouldn't …",
             ["Gives advice with should / shouldn't + verb", "Asks Should I …? and answers with short answers", "Matches illnesses with the right advice"])
L.big("صديقُك عندَه طفحٌ جلديٌّ ويحكّه بقوّة، ويريدُ أن يذهبَ إلى المسبح! بماذا تنصحُه؟", None, emoji="🩹")
L.trial("Try first:", [QC("I've got a rash. — You ___ scratch it!", ["shouldn't", "should", "can"], 0)])
L.film("Giving advice", [
    H("نعطي النصيحةَ بـ should، ونحذّرُ بـ shouldn't.", "should / shouldn't", kick="Grammar", sub="Advice"),
    SENT("نستمعُ ونكرّر.",
         [("You should go to the doctor's!", ["should"], "يجبُ أن تذهبَ إلى الطبيب", "👍"), ("You shouldn't go to school!", ["shouldn't"], "لا يجبُ أن تذهبَ إلى المدرسة", "👎"), ("Should I take some medicine?", ["Should"], "هل آخذُ دواءً؟", "💊"), ("Yes, you should. / No, you shouldn't.", ["should", "shouldn't"], "نعم / لا", "✅")], title="Listen and repeat"),
    VFORM("القاعدة: بعدَ should يأتي الفعلُ بلا to وبلا s.",
          [("He should", "rest.", "🛌"), ("She shouldn't", "go swimming.", "🏊"), ("He shoulds ❌", "He should ✅", "🚫"), ("should to ❌", "should ✅", "🚫")], title="should + verb",
          stop=QC("Choose the correct sentence:", ["She should rest.", "She shoulds rest.", "She should to rest."], 0)),
    THEN("نطابقُ المشكلةَ بالنصيحة.", "Problem", "Advice",
         [("🔴", "I've got a rash.", 0), ("🧴", "You should put cream on it. You shouldn't scratch it.", 1), ("🤧", "I've got a cold.", 0), ("🤧", "You should blow your nose. You shouldn't go swimming.", 1)], title="Advice"),
    THEN("ومشكلتانِ أخريان.", "Problem", "Advice",
         [("😵‍💫", "I feel dizzy.", 0), ("🪑", "You should sit down.", 1), ("🤒", "I've got a high temperature.", 0), ("🏠", "You should go home.", 1)], title="More advice",
         stop=QC("I feel dizzy. — You should …", ["sit down", "go swimming", "run"], 0)),
    CHAT("نسألُ ونجيب.",
         [("👦", "I've got a rash."), ("👧", "You should put cream on it. You shouldn't scratch it!", True), ("👦", "Should I go swimming?"), ("👧", "No, you shouldn't!", True)], title="Ask and answer"),
])
L.life("مشوار المسبح", [
    S("street", "boy", "Let's go swimming! Oh… I've got a cold.", card=("🤧", "a cold")),
    S("street", "girl", "You shouldn't go swimming with a cold.", card=("🏊", "You shouldn't go swimming.")),
    S("street", "boy", "Should I stay at home?", card=("🏠", "Should I …?")),
    S("street", "girl", "Yes, you should. And you should drink warm tea.", stop=QC("What is the girl's advice?", ["stay at home and drink warm tea", "go swimming", "eat ice cream"], 0)),
    CAREER("teacher", "مين بيعطيك الدوا وبيشرحلك كيف تاخده؟ الصيدلانيّة: You should take it after meals.", "drip", "الصيدلانيّة"),
])
L.level(1, [
    "Look back! Which sentence gives advice?",
    QC("Choose:", ["You should go to the doctor's.", "I feel dizzy.", "I don't feel very well."], 0),
    QF("Choose:", "You ___ go to the doctor's!", ["should", "shoulds", "should to"], 0),
    QF("Choose:", "You ___ go to school with a high temperature.", ["shouldn't", "should", "don't should"], 0),
    QF("Choose:", "___ I take some medicine? — Yes, you should.", ["Should", "Do", "Am"], 0),
    QO("Order the words.", ["You", "shouldn't", "scratch", "it", "."]),
])
L.level(2, [
    QM("Match the problem with the advice.", [("I've got a rash.", "put cream on it"), ("I feel dizzy.", "sit down"), ("I've got a runny nose.", "blow your nose"), ("I feel sick.", "go home")]),
    QBINS("should or shouldn't? (I've got a cold.)", [("You should …", "👍"), ("You shouldn't …", "👎")],
          [("drink warm drinks", 0), ("rest", 0), ("go swimming", 1), ("eat a lot of ice cream", 1)]),
    QC("Should I scratch my rash? — …", ["No, you shouldn't.", "Yes, you should.", "No, I don't."], 0),
    QSAY("Give advice. Say it:", [("🔴", "You should put cream on it."), ("✋", "You shouldn't scratch it!")]),
])
L.level(3, [
    QWRITE("Your friend has got a toothache. Write advice: two things he should do and one thing he shouldn't do.", ["should …", "shouldn't …"], min=15,
           checks=[("should", r"\bshould\b"), ("shouldn't", r"shouldn't|should not")], model="You should go to the dentist. You should brush your teeth after meals. You shouldn't eat a lot of sweets."),
])
L.quiz([QC("He should ___ water.", ["drink", "drinks", "to drink"], 0), QC("You've got a cold. You shouldn't …", ["go swimming", "rest", "drink tea"], 0), QC("Should I go home? — Yes, you …", ["should", "do", "shouldn't"], 0)])
L.save()

HL = [("💚", "healthy", "صحّيّ"), ("🍟", "unhealthy", "غيرُ صحّيّ"), ("💪", "fit", "لائق"), ("🛋️", "unfit", "غيرُ لائق"), ("🏃", "do exercise", "يمارسُ الرياضة"), ("🧘", "relax", "يسترخي"), ("🥗", "eat a balanced diet", "يأكلُ غذاءً متوازناً"), ("🍔", "eat junk food", "يأكلُ الوجباتِ السريعة")]

# ------------------------------------------------------------------------------------------------ 4
L = B.lesson(4, "u6-04-healthy-lifestyles", "Vocabulary and grammar: healthy lifestyles and to + verb", "23",
             "Listen, point and repeat: healthy, unhealthy, fit, unfit, do exercise, relax, eat a balanced diet, eat junk food; a song about getting fit (retold as a QAIRA verse: I wasn't very healthy, but I wanted to be fit …); listen and repeat: I'm running to be fit and healthy. He went to the supermarket to buy fruit.; combine the sentences with to (I'm going for a walk twice a day to be fit and healthy. I'm going to the sports shop to buy some trainers. I'm going to eat less junk food to eat a balanced diet. I'm going to the greengrocer's to buy some vegetables.); information gap (Activity Book).",
             ["Names words about healthy lifestyles", "Uses to + verb to say why we do something", "Combines two sentences with to"])
L.big("لماذا تمشي كلَّ يوم؟ لماذا ذهبتَ إلى البقّالة؟ لكلِّ فعلٍ سبب، وفي الإنجليزيّةِ كلمةٌ صغيرةٌ واحدةٌ تربطُ الفعلَ بسببه.", None, emoji="🏃")
L.trial("Try first:", [QC("I'm running ___ be fit.", ["to", "for", "and"], 0)])
L.film("Fit and healthy", [
    H("كلماتُ نمطِ الحياةِ الصحّيّ، ثمّ to لبيانِ السبب.", "Fit and healthy", kick="Vocabulary", sub="to + verb"),
    WORDS("ثماني كلماتٍ وعبارات.", HL, title="Healthy lifestyles"),
    THEN("كلماتٌ متضادّة: un تعني «غير».", "😊", "😟", [("💚", "healthy", 0), ("🍟", "unhealthy", 1), ("💪", "fit", 0), ("🛋️", "unfit", 1), ("🥗", "eat a balanced diet", 0), ("🍔", "eat junk food", 1)], title="Opposites"),
    EPAGE("أنشودةٌ من QAIRA عن رحلةِ اللياقة.",
          ["I wasn't very healthy,", "I sat all day on my seat.", "I wanted to be fit,", "so I started to move my feet!", "I walked to school each morning,", "I ran to the end of the street.", "Now I'm fit and healthy,", "and I love my healthy treat!"],
          title="Move your feet!", hl=["healthy", "fit", "to be fit", "walked", "ran"]),
    SENT("نقولُ لماذا نفعلُ شيئاً: to ثمّ الفعل.",
         [("I'm running to be fit and healthy.", ["to be"], "أركضُ لأكونَ لائقاً", "🏃"), ("He went to the supermarket to buy fruit.", ["to buy"], "ذهبَ ليشتريَ فاكهة", "🍎")], title="to + verb",
         stop=QC("He went to the supermarket ___ fruit.", ["to buy", "for buy", "buying"], 0)),
    SENT("ندمجُ جملتين: الحاجةُ تصبحُ سبباً بعدَ to.", [("I need to be fit. I'm going for a walk.", [], "جملتان", "🚶"), ("I'm going for a walk to be fit.", ["to be"], "جملةٌ واحدة", "✅"), ("I'm going to the sports shop to buy trainers.", ["buy"], "أذهبُ لأشتريَ حذاءً رياضيّاً", "👟")], title="Combine the sentences"),
])
L.life("ليش رايح؟", [
    S("street", "girl", "Where are you going?", card=("❓", "Where are you going?")),
    S("street", "boy", "To the greengrocer's to buy some vegetables.", card=("🥕", "to buy vegetables")),
    S("street", "girl", "And I'm going to the park to do some exercise.", card=("🏃", "to do some exercise")),
    S("street", "boy", "Great! We're both getting fit and healthy!", stop=QC("Why is the girl going to the park?", ["to do some exercise", "to buy vegetables", "to eat junk food"], 0)),
    CAREER("teacher", "مين بيساعدك تصير لائق؟ المدرّب الرياضيّ: You should exercise to be fit.", "stadium", "المدرّبُ الرياضيّ"),
])
L.level(1, [
    QM("Match.", [(e, w) for e, w, m in HL]),
    QC("The opposite of fit is …", ["unfit", "disfit", "infit"], 0),
    QC("Burgers and chips every day is …", ["unhealthy", "healthy", "a balanced diet"], 0),
])
L.level(2, [
    "Combine the sentences with to.",
    QF("Choose:", "I'm going to the sports shop ___ some trainers.", ["to buy", "buy", "for buying"], 0),
    QF("Choose:", "I'm going to eat less junk food ___ a balanced diet.", ["to eat", "eat", "eating"], 0),
    QF("Choose:", "I'm going to the greengrocer's ___ some vegetables.", ["to buy", "to bought", "buys"], 0),
    QF("Choose:", "I'm going for a walk twice a day ___ fit and healthy.", ["to be", "be", "to being"], 0),
    QSAY("Say why. Say it:", [("🏃", "I'm running to be fit and healthy."), ("🍎", "He went to the supermarket to buy fruit.")]),
])
L.level(3, [
    QWRITE("Write three sentences about what you do and why. Use to.", ["I … to …", "three reasons"], min=18, checks=[("to + verb", r"\bto\s+(be|buy|eat|get|keep|stay|play|learn|help|see|relax|do|make)\b", 2)],
           model="I walk to school to be fit. I drink water to stay healthy. I read stories to relax."),
])
L.quiz([QC("You sit and watch TV all day. You are …", ["unfit", "fit", "balanced"], 0), QC("I went to the bakery ___ bread.", ["to buy", "buy", "for buy"], 0), QC("Fruit, vegetables, meat and bread = …", ["a balanced diet", "junk food", "exercise"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 5
L = B.lesson(5, "u6-05-healthy-food-doctor", "Culture and English in action: Healthy Food Day and at the doctor's", "24–25",
             "Culture: What do you usually have for school lunch?; Healthy Food Day in Jordan: many primary schools have it, at any time in the school year, so it's a fun surprise; teachers send electronic invitations to parents; parents think of healthy foods and teachers decide what students should bring (local fruits, vegetables, healthy snacks easy to get in Jordan); students get to be chefs and can wear chef hats; teachers give lessons on healthy food and how it helps us grow strong; teamwork: sharing meals and helping each other; ask and answer (favourite school lunch, Healthy Food Day at your school, why learn about healthy food); fun activity: create an invitation for Healthy Food Day; project: make a healthy lunch with five local food items (what food and why, where it comes from, why eat healthy food), present it and have a class vote. "
             "English in action: at the doctor's: when do you go to the doctor's or the hospital? (a headache, a broken leg, a cold, feeling sick); What's the matter? I'm feeling sick and dizzy, and my neck hurts, too. Where does it hurt? Here. I'll take your temperature. You've got a high temperature. When did you start feeling sick? Yesterday evening. You shouldn't go to school today. You should stay at home. Should I take any medicine? No, but you should rest.; role play (a rash, a cough, a stomach ache, a toothache, an earache). Pronunciation: un- and ir- (fit / unfit, healthy / unhealthy, balanced / unbalanced, regular / irregular, resistible / irresistible, responsible / irresponsible).",
             ["Reads about Healthy Food Day in Jordanian schools", "Plans a healthy lunch from local food", "Talks to a doctor: What's the matter? Where does it hurt?", "Uses and pronounces un- and ir-"])
L.big("يومٌ في المدرسةِ تصبحُ فيه طاهياً بقبّعةٍ بيضاء! وفي اليومِ التالي، تزورُ الطبيبَ لأنّك تشعرُ بالدوار. ماذا تقولُ في كلِّ موقف؟", None, emoji="👩‍🍳")
L.trial("Try first:", [QC("The doctor asks: «What's the ___?»", ["matter", "problem you", "wrong you"], 0)])
L.film("Healthy Food Day", [
    H("ثقافة: يومُ الطعامِ الصحّيِّ في مدارسِ الأردنّ، ثمّ حوارٌ عندَ الطبيب.", "Healthy Food Day", kick="Culture", sub="English in action"),
    TALE("في كثيرٍ من مدارسِ الأردنّ يومٌ للطعامِ الصحّيّ، ويأتي مفاجأةً في أيِّ وقتٍ من السنة.",
         "school", [("👩‍🍳", 500, 480, "pop", 1.3), ("🥗", 800, 480, "bounce", 1.0), ("🍎", 1000, 460, "bounce", 0.8), ("🥒", 1150, 500, "bounce", 0.8)], cap="Students get to be chefs!"),
    SL("أوّلاً يرسلُ المعلّمونَ دعواتٍ إلكترونيّةً إلى الأهل، ثمّ يقرّرونَ ما يحضرُه الطلّاب.",
       ["Teachers send electronic invitations to parents.", "Students bring local fruits, vegetables", "and other healthy snacks."], "How it works"),
    SL("وليس الأمرُ طعاماً فقط: دروسٌ عن الغذاءِ الصحّيّ، وعملٌ بروحِ الفريق.",
       ["Teachers give lessons on healthy food.", "Students work together,", "share meals and help each other."], "Not just eating",
       stop=QC("Who decides what food students should bring?", ["the teachers", "the students", "the chefs"], 0)),
    PICS("مشروعُ الوحدة: غداءٌ صحّيٌّ من خمسةِ أصنافٍ من منطقتِنا.", [("olive-harvest", "olives from Ajloun"), ("oranges", "oranges from the Jordan Valley"), ("wheat", "bread from wheat")], "A healthy lunch"),
    CHAT("عندَ الطبيب: سعيدٌ يشعرُ بالغثيانِ والدوار.",
         [("👨‍⚕️", "Hello, Saeed. What's the matter?"), ("👦", "I'm feeling sick and dizzy, and my neck hurts, too.", True), ("👨‍⚕️", "Where does it hurt?"), ("👦", "Here.", True), ("👨‍⚕️", "I'll take your temperature… Yes, you've got a high temperature.")], title="At the doctor's"),
    CHAT("ثمّ يسألُ الطبيبُ متى بدأ المرض، ويعطي النصيحة.",
         [("👨‍⚕️", "When did you start feeling sick?"), ("👦", "Yesterday evening.", True), ("👨‍⚕️", "You shouldn't go to school today. You should stay at home."), ("👦", "Should I take any medicine?", True), ("👨‍⚕️", "No, but you should rest.")], title="The doctor's advice",
         stop=QC("When did Saeed start feeling sick?", ["yesterday evening", "this morning", "last week"], 0)),
    THEN("النطق: البادئتان un، ثمّ ir، تقلبانِ المعنى.", "word", "opposite",
         [("💪", "fit", 0), ("🛋️", "unfit", 1), ("⚖️", "balanced", 0), ("🍩", "unbalanced", 1), ("📅", "regular", 0), ("🔀", "irregular", 1)], title="un- / ir-"),
    EPAGE("نقرأُ ونلاحظُ الكلماتِ الملوّنة.", ["I am fit and healthy. I eat a balanced diet.", "I do regular exercise.", "I am unfit and unhealthy. I eat an unbalanced diet.", "My exercise routine is irregular."], title="Listen and read", hl=["fit", "healthy", "balanced", "regular", "unfit", "unhealthy", "unbalanced", "irregular"]),
])
L.life("عند طبيب الأسنان", [
    S("class", "teacher", "Role play! I'm the dentist and you're the patient.", card=("🎭", "Role play!")),
    S("class", "teacher", "Hello. What's the matter?", card=("❓", "What's the matter?")),
    S("class", "girl", "I've got a toothache.", card=("🦷", "a toothache")),
    S("class", "teacher", "Where does it hurt?", card=("👉", "Where does it hurt?")),
    S("class", "girl", "Here, at the back. It started on Monday.", card=("📅", "on Monday")),
    S("class", "teacher", "You shouldn't eat sweets. You should brush your teeth twice a day.", stop=QC("What should she do?", ["brush her teeth twice a day", "eat more sweets", "stay in bed"], 0)),
    CAREER("teacher", "مين بيعالج الأسنان؟ طبيبة الأسنان: Open your mouth, please!", "stethoscope", "طبيبةُ الأسنان"),
])
L.level(1, [
    QREAD("Healthy Food Day!", ["Many primary schools in Jordan have Healthy Food Day for children of all ages. It can happen anytime during the school year, so it's always a fun surprise! First, teachers send electronic invitations to parents. Then, parents think of healthy foods and teachers decide what food students should bring.",
          "These usually include local fruits, vegetables or other healthy snacks, which are all easy to get in Jordan. On Healthy Food Day, students get to be chefs. They can even wear chef hats!",
          "But it's not just about eating. Teachers also give lessons on different types of healthy food, and how they help us to grow strong. The day also focuses on teamwork: students share meals and help each other to prepare their lunches."],
          gloss=[("invitations", "دعوات"), ("local", "محلّيّة"), ("snacks", "وجباتٌ خفيفة"), ("chefs", "طهاة"), ("teamwork", "العملُ الجماعيّ")], src="Pupil's Book, Unit 6 (adapted)", prompt="Read the text. Tap the coloured words for their meaning."),
    QTF("Healthy Food Day is always on the same day.", False),
    QTF("Teachers send electronic invitations to parents.", True),
    QC("What do students bring?", ["local fruits, vegetables and healthy snacks", "burgers and chips", "sweets"], 0),
    QC("The day also focuses on …", ["teamwork", "sport", "music"], 0),
])
L.level(2, [
    QF("Choose:", "What's the ___? — I've got an earache.", ["matter", "wrong", "hurt"], 0),
    QF("Choose:", "Where does it ___? — Here.", ["hurt", "hurts", "pain"], 0),
    QF("Choose:", "When did you start ___ sick?", ["feeling", "feel", "felt"], 0),
    QF("Choose:", "I'll ___ your temperature.", ["take", "make", "do"], 0),
    QM("Match the opposites.", [("fit", "unfit"), ("healthy", "unhealthy"), ("regular", "irregular"), ("responsible", "irresponsible")]),
    QSAY("Go to the doctor's. Say it:", [("❓", "What's the matter?"), ("🤢", "I'm feeling sick. My neck hurts.")]),
])
L.level(3, [
    QWRITE("Project: plan a healthy lunch with five food items from Jordan. What did you choose and why? Where does it come from?", ["five items", "why", "where it comes from"], min=30,
           model="Our healthy lunch has got bread, labaneh, olives, tomatoes and oranges. The olives come from Ajloun and the oranges come from the Jordan Valley. We chose them because they are fresh and healthy, and they help us grow strong."),
    QWRITE("Write a conversation at the doctor's (a rash, a cough, a stomach ache …).", ["What's the matter?", "Where does it hurt?", "You should / shouldn't …"], min=25,
           checks=[("What's the matter", r"[Ww]hat's the matter"), ("should", r"should")], model="Doctor: What's the matter? Boy: I've got a stomach ache. Doctor: When did it start? Boy: This morning. Doctor: You should rest and drink water. You shouldn't eat junk food."),
])
L.quiz([QC("regular → opposite?", ["irregular", "unregular", "disregular"], 0), QC("On Healthy Food Day, students are …", ["chefs", "doctors", "drivers"], 0), QC("— Where does it hurt? — …", ["Here.", "Yesterday.", "Yes, I do."], 0)])
L.save()

TIPS = [
    "1 Eat well, feel well! If you want to be healthy, eat a balanced diet! You should eat at least five portions of fruit and vegetables every day. You shouldn't eat a lot of junk food.",
    "2 Get out and about! Get moving to stay fit! You should do exercise for 30 minutes a day. Run around in the playground, play a sport or simply walk quickly to school!",
    "3 Sleep tight! You should sleep for nine to ten hours each night. Make your bedroom a calm, quiet place, and don't keep a phone or tablet by your bed.",
    "4 Drink water! Drinking water helps your body to work properly. Water also helps you get better when you are ill. So, if you've got a headache or a cough, you should drink some water!",
    "5 Have fun! What do you do to relax? Do exercise, read a book, watch a film or meet friends in the park. Relaxing and having fun are important ways to stay fit and healthy!",
]

# ------------------------------------------------------------------------------------------------ 6
L = B.lesson(6, "u6-06-skills-tips", "Skills: top 5 tips on how to stay healthy", "26–27",
             "Reading: look at the headings: what are the top five tips about?; Top 5 tips on how to stay healthy (eat well, feel well: a balanced diet, at least five portions of fruit and vegetables, not a lot of junk food; get out and about: exercise for 30 minutes a day; sleep tight: 9–10 hours, a calm quiet bedroom, no phone or tablet by the bed; drink water: it helps your body work properly and helps you get better; have fun: relaxing is important); were your ideas correct?; correct the sentences (seven portions → five; ten minutes → 30 minutes; keep a phone in your bedroom → don't; if you're feeling well you shouldn't drink water → we all need water; relaxing doesn't help → it does). "
             "Listening: what does Omar do to keep fit? to relax?; speaking: What do you do to stay healthy and relax? (I play tennis to stay healthy. I watch TV and read to relax.); writing: Staying fit and healthy by Nadia (walks to school, gymnastics once a week, a balanced diet (it isn't always easy …), meets friends to relax); write a description of how you stay fit and healthy: plan (exercise, food, relaxing), write (I like … I do … I eat … I …, to relax), check: use brackets to give extra information.",
             ["Reads health tips and corrects false sentences", "Listens for how someone keeps fit and relaxes", "Writes a description using brackets for extra information"])
L.big("خمسُ نصائحَ فقط تكفي لتبقى بصحّةٍ جيّدة. واحدةٌ منها عن الهاتفِ قربَ سريرك! هل تعرفُ ما هي؟", None, emoji="📱")
L.trial("Try first:", [QC("How many hours should children sleep each night?", ["9–10", "5–6", "12–14"], 0)])
L.film("Top 5 tips", [
    H("مهارات: نصائحُ للصحّة، واستماعٌ وتحدّثٌ وكتابة.", "Top 5 tips on how to stay healthy!", kick="Skills", sub="Reading · listening · speaking · writing"),
    SL("النصيحةُ الأولى والثانية: الغذاءُ المتوازنُ والحركة.", ["Eat at least five portions of fruit and vegetables a day.", "Do exercise for 30 minutes a day."], "Tips one and two"),
    SL("الثالثةُ والرابعة: النومُ الكافي وشربُ الماء.", ["Sleep for 9–10 hours each night.", "Don't keep a phone or tablet by your bed.", "Drink water: it helps you get better."], "Tips three and four",
       stop=QC("Where shouldn't you keep your phone?", ["by your bed", "in your bag", "in the kitchen"], 0)),
    SL("والخامسة: الاسترخاءُ والمرحُ مهمّانِ للصحّةِ أيضاً.", ["Relaxing and having fun are important", "ways to stay fit and healthy!"], "Tip five"),
    CHAT("الاستماع والتحدّث: ماذا يفعلُ عمرُ ليبقى لائقاً ويسترخي؟",
         [("👧", "What do you do to stay healthy, Omar?"), ("👦", "I ride my bike to stay healthy.", True), ("👧", "And what do you do to relax?"), ("👦", "I draw and listen to music to relax.", True)], title="How do you stay healthy?",
         stop=QC("What does Omar do to relax?", ["He draws and listens to music.", "He rides his bike.", "He plays football."], 0)),
    EPAGE("الكتابة: نادية تكتبُ عن نفسِها، وتضعُ معلوماتٍ إضافيّةً بين قوسين.",
          ["Staying fit and healthy  by Nadia", "I walk to school with my mum every day. I do gymnastics once a week at school.", "I try to eat a balanced diet (it isn't always easy because I sometimes like to eat junk food!).", "I like to meet my friends to relax. We watch films and we often go to the park."],
          title="Staying fit and healthy", hl=["walk", "gymnastics", "balanced", "relax"]),
    SENT("نستعملُ القوسين ( ) لنضيفَ معلومةً إضافيّة.", [("I do gymnastics (once a week at school).", ["(once", "a", "week", "at", "school)"], "معلومةٌ إضافيّة", "🤸"), ("I eat fruit (my favourite is mango).", ["(my", "favourite", "is", "mango)"], "معلومةٌ إضافيّة", "🥭")], title="Brackets ( )"),
])
L.life("نصيحة النوم", [
    S("home", "dad", "It's ten o'clock! Why are you still on your tablet?", card=("📱", "still on your tablet?")),
    S("home", "boy", "I'm watching a video to relax.", card=("📺", "to relax")),
    S("home", "dad", "You should sleep for nine to ten hours. Leave the tablet in the living room.", card=("🛏️", "9–10 hours")),
    S("home", "boy", "OK. Good night!", stop=QC("What is Dad's advice?", ["sleep and leave the tablet outside the bedroom", "watch more videos", "keep the tablet by the bed"], 0)),
    CAREER("teacher", "مين بيخطّطلك أكل صحّي؟ أخصائيّة التغذية: You should eat five portions of fruit and vegetables.", "oranges", "أخصائيّةُ التغذية"),
])
L.level(1, [
    QREAD("Top 5 tips on how to stay healthy!", TIPS, gloss=[("portions", "حصص"), ("properly", "بشكلٍ سليم"), ("calm", "هادئ"), ("relax", "تسترخي")], src="Pupil's Book, Unit 6 (adapted)", prompt="Read the text. Tap the coloured words for their meaning."),
    "Correct the sentences.",
    QC("A balanced diet should have at least ___ portions of fruit and vegetables a day.", ["five", "seven", "two"], 0),
    QC("Doing exercise for ___ a day keeps you fit and healthy.", ["30 minutes", "ten minutes", "five hours"], 0),
    QTF("You should always keep a phone in your bedroom.", False),
    QTF("If you're feeling well, you shouldn't drink water.", False),
    QTF("Relaxing helps you stay fit and healthy.", True),
])
L.level(2, [
    QREAD("Omar's healthy week", ["My name's Omar. To keep fit, I ride my bike to the park every afternoon, and on Fridays I go swimming with my dad.", "To relax, I draw pictures of animals and I listen to music. I don't play computer games a lot!"], src="a QAIRA listening text", prompt="Read (or listen) and remember the details."),
    QC("What does Omar do to keep fit?", ["He rides his bike.", "He plays tennis.", "He does gymnastics."], 0),
    QC("What does Omar do to relax?", ["He draws and listens to music.", "He plays computer games.", "He watches TV."], 0),
    QSAY("Talk about you. Say it:", [("🎾", "I play tennis to stay healthy."), ("📖", "I watch TV and read to relax.")]),
])
L.level(3, [
    QWRITE("Write a description of how you stay fit and healthy. Use brackets to give extra information.", ["What exercise do you do?", "What food do you eat?", "What do you do to relax?", "brackets ( )"], min=45,
           checks=[("brackets", r"\(.+\)"), ("to relax", r"to relax")],
           model="Staying fit and healthy\nI like sport. I play football with my cousins (every Friday afternoon). I walk to school every day.\nI try to eat a balanced diet. I eat a lot of fruit (my favourite is watermelon) and vegetables.\nI read comics and play with my cat to relax."),
])
L.quiz([QC("Brackets ( ) give …", ["extra information", "a question", "the title"], 0), QC("Drinking water helps your body to work …", ["properly", "slowly", "badly"], 0), QC("You should exercise for … a day.", ["30 minutes", "3 minutes", "3 hours"], 0)])
L.save()

PLACES = [("🏞️", "stream", "جدول"), ("🌳", "jungle", "غابةٌ استوائيّة"), ("🐄", "countryside", "الريف"), ("🌾", "field", "حقل"), ("🏜️", "desert", "صحراء"), ("🕳️", "cave", "كهف"), ("🌊", "ocean", "محيط"), ("🏖️", "coast", "ساحل")]

# ------------------------------------------------------------------------------------------------ 7
L = B.lesson(7, "lc3-01-places-definitions", "Learning Club 3: places and definitions", "28–29",
             "Language booster 3: how many places can you name in the town or country?; listen and tick; read and match: A small river is called a stream. A green place with a lot of plants is called a jungle. The land outside a town is called the countryside. A piece of land on a farm is called a field. A hot, dry place with a lot of sand is called a desert. A dark place underground is called a cave.; complete the definitions in pairs: A large sea is called an ocean. The land next to the sea is called the coast.; listen and circle (Talal visited his grandparents; they don't live in the town; a place where you see fields and animals is called the countryside; he saw some baby cows; a baby cow is called a calf); read and number the definitions: A place where you see lots of buses is called a bus station / lots of animals: a zoo / a show: a theatre / lots of sand: a desert / plants growing on a farm: a field; make true and false sentences and correct them (A small river is called an ocean. No. A small river is called a stream.); show what you know.",
             ["Names places in the town and the countryside", "Makes definitions: A … is called … / A place where you see … is called …", "Corrects false definitions"])
L.big("كيفَ تشرحُ لصديقٍ أجنبيٍّ معنى «وادي» إذا نسيتَ الكلمة؟ تصفُه! «مكانٌ يجري فيه الماءُ بين جبلين». هذا هو التعريف.", "mujib")
L.trial("Try first:", [QC("A small river is called a …", ["stream", "ocean", "desert"], 0)])
L.film("What is it called?", [
    H("نادي التعلّمِ الثالث: أماكنُ في المدينةِ والريف، وكيفَ نعرّفُها.", "Places and definitions", kick="Learning Club 3", sub="A … is called …"),
    WORDS("ثمانيةُ أماكنَ في الطبيعة.", PLACES, title="Places"),
    SENT("التعريفُ الأوّل: صفةٌ ثمّ اسمٌ ثمّ is called.",
         [("A small river is called a stream.", ["is called"], "النهرُ الصغيرُ يُسمّى جدولاً", "🏞️"), ("A large sea is called an ocean.", ["is called"], "البحرُ الكبيرُ يُسمّى محيطاً", "🌊"), ("The land next to the sea is called the coast.", ["is called"], "الأرضُ بجانبِ البحر: الساحل", "🏖️")], title="… is called …"),
    SENT("والتعريفُ الثاني يبدأُ بـ A place where you see",
         [("A place where you see lots of buses is called a bus station.", ["A place where you see"], "مكانٌ ترى فيه حافلاتٍ كثيرة", "🚌"), ("A place where you see a show is called a theatre.", ["A place where you see"], "مكانٌ ترى فيه عرضاً", "🎭"), ("A place where you see lots of animals is called a zoo.", ["A place where you see"], "مكانٌ ترى فيه حيواناتٍ كثيرة", "🦁")], title="A place where you see …",
         stop=QC("A place where you see lots of trains is called a …", ["train station", "theatre", "field"], 0)),
    TALE("زارَ طلالٌ جدَّيه في الريف، ورأى حقولاً وعجولاً صغيرة: A baby cow is called a calf.",
         "field", [("🏡", 450, 420, "pop", 1.2), ("🐄", 800, 520, "walk", 1.0), ("🐮", 1000, 560, "walk", 0.6), ("🌾", 1250, 520, "sway", 1.0)], cap="the countryside"),
    CHAT("لعبة: جملةٌ صحيحةٌ أو خاطئةٌ ونصحّحُها.",
         [("👦", "A small river is called an ocean."), ("👧", "No. A small river is called a stream.", True), ("👦", "A place where you see lots of trains is called a train station."), ("👧", "Yes, that's right.", True)], title="True or false?",
         stop=QC("A dark place underground is called …", ["a cave", "a coast", "a field"], 0)),
])
L.life("دليل سياحي صغير", [
    S("park", "girl", "In Jordan, a dry river valley is called a wadi.", card=("🏜️", "a wadi")),
    S("park", "boy", "And a place where you see lots of old Roman columns is called Jerash!", card=("🏛️", "Jerash")),
    S("park", "girl", "Ha! That's a city, not a definition!", card=("😄", "a city")),
    S("park", "boy", "OK, OK. A place where you see lots of fish is called an aquarium.", stop=QC("A place where you see lots of fish is called …", ["an aquarium", "a desert", "a cave"], 0)),
    CAREER("teacher", "مين بيشرح الأماكن للسيّاح؟ الدليل السياحيّ: This place is called Wadi Rum.", "wadi-rum", "الدليلُ السياحيّ"),
])
L.level(1, [
    QM("Read and match.", [("A small river", "a stream"), ("A green place with a lot of plants", "a jungle"), ("The land outside a town", "the countryside"), ("A piece of land on a farm", "a field"), ("A hot, dry place with a lot of sand", "a desert"), ("A dark place underground", "a cave")]),
    QF("Choose:", "A large sea is called an ___.", ["ocean", "stream", "island"], 0),
    QF("Choose:", "The land next to the sea is called the ___.", ["coast", "cave", "field"], 0),
])
L.level(2, [
    "Talal's visit: choose.",
    QC("Talal visited his …", ["grandparents", "friends"], 0),
    QC("They …", ["don't live in the town", "live in the town"], 0),
    QC("A place where you see fields and animals is called the …", ["countryside", "ocean"], 0),
    QC("A baby cow is called a …", ["calf", "kitten"], 0),
    QM("Number the definitions.", [("lots of buses", "a bus station"), ("lots of animals", "a zoo"), ("a show", "a theatre"), ("plants growing on a farm", "a field")]),
    QSAY("Correct the sentence. Say it:", [("❌", "No. A small river is called a stream."), ("✅", "Yes, that's right.")]),
])
L.level(3, [
    QWRITE("Write three definitions of places in your town. Use «A place where you see … is called …».", ["three definitions"], min=24, checks=[("A place where you see", r"[Aa] place where you see", 2)],
           model="A place where you see lots of books is called a library. A place where you see lots of planes is called an airport. A place where you see doctors and nurses is called a hospital."),
])
L.quiz([QC("A baby cow is called a …", ["calf", "lamb", "kitten"], 0), QC("A place where you see a show is called a …", ["theatre", "zoo", "field"], 0), QC("A hot, dry place with a lot of sand is called a …", ["desert", "jungle", "stream"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 8
L = B.lesson(8, "clil3-01-landscape-paintings", "CLIL (Art): what do landscape paintings look like?", "30–31",
             "Think: what do you know about landscapes?; listen and read: landscapes in art are paintings of outdoor scenes (sunny, rainy, snowy, at different times of the year; blue skies with clouds or dark stormy skies; forests, hills and lakes); some artists prefer seas and oceans (a seascape) or buildings and streets (a cityscape); the foreground is the part nearest to you (objects painted bigger); the background is at the back and looks far away (objects painted smaller); warm colours (yellow, orange, red) and cold colours (blue, grey); check: circle the correct word; describe a painting (This painting is a seascape / landscape / cityscape. It looks old / modern / sunny / cold / stormy. In the foreground / background you can see … The colours the artist used are …). Let's practise: materials artists use: pencils (light and dark; they can use a rubber), coloured pencils, oil paints and brushes (used for hundreds of years; colours work well together; thick or thin), watercolour paints (dry quickly; paint on top; wet or dry paper); write three questions about materials and ask a partner; show what you know: draw an outdoor scene and describe it (type, foreground and background, weather, colours).",
             ["Names landscape, seascape and cityscape", "Describes the foreground, background and colours of a painting", "Knows the materials artists use and why"])
L.big("لوحتانِ للبحر: واحدةٌ هادئةٌ بلونٍ برتقاليٍّ دافئ، وأخرى عاصفةٌ مظلمة. لماذا يختارُ الفنّانُ ألوانَه؟ وكيفَ يجعلُ الجبلَ يبدو بعيداً؟", pic("turner-seascape", "sea"))
L.trial("Try first:", [QC("A painting of the sea is called a …", ["seascape", "cityscape", "portrait"], 0)])
L.film("Landscape paintings", [
    H("درسُ فنّ بالإنجليزيّة: كيفَ تبدو لوحاتُ المناظرِ الطبيعيّة؟", "What do landscape paintings look like?", kick="CLIL · Art", sub="landscape · seascape · cityscape"),
    P("المنظرُ الطبيعيّ لوحةٌ لمشهدٍ في الهواءِ الطلق: حقول، وأشجار، وسماءٌ بغيوم. هذه لوحةُ كونستابل الشهيرة.", pic("hay-wain", "dana"), cap="a landscape"),
    P("إذا رسمَ الفنّانُ البحرَ سمّيناها seascape. هذه لوحةُ تيرنر لصيّادينَ في بحرٍ عاصف.", pic("turner-seascape", "sea"), cap="a seascape (stormy, cold colours)"),
    P("وإذا رسمَ شوارعَ المدينةِ ومبانيَها سمّيناها cityscape، مثلَ شارعِ باريس هذا.", pic("cityscape", "amman-skyline"), cap="a cityscape"),
    CALL("الجزءُ الأقربُ إلينا هو المقدّمة، والأشياءُ فيه أكبر. أمّا الخلفيّةُ فبعيدةٌ وأشياؤها أصغر.", pic("hay-wain", "dana"), [(0.6, 0.82, "foreground"), (0.75, 0.55, "background")], cap="foreground and background",
         stop=QC("The part of a landscape nearest to you is the …", ["foreground", "background", "sky"], 0)),
    P("الألوانُ الدافئة: الأصفرُ والبرتقاليُّ والأحمر. أمّا الأزرقُ والرماديُّ فباردة. انظرْ إلى الشمسِ البرتقاليّةِ عند مونيه.", pic("monet-sunrise", "sea"), cap="warm orange · cold blue"),
    SL("أدواتُ الرسّامين.", ["Pencils: they can use a rubber.", "Oil paints: thick or thin, for hundreds of years.", "Watercolours: they dry quickly."], "Materials",
       stop=QC("Why do some artists like watercolour paints?", ["They dry quickly.", "They are thick.", "You can use a rubber."], 0)),
    SENT("نصفُ لوحة.", [("This painting is a seascape.", ["seascape"], "هذه اللوحةُ منظرٌ بحريّ", "🖼️"), ("It looks cold and stormy.", ["cold", "stormy"], "تبدو باردةً وعاصفة", "🌩️"), ("In the foreground you can see a boat.", ["foreground"], "في المقدّمةِ نرى قارباً", "⛵")], title="Describe a painting"),
])
L.life("معرض المدرسة", [
    S("class", "girl", "Look at my painting! It's a landscape of Ajloun.", card=("🌲", "a landscape")),
    S("class", "boy", "In the foreground you can see big trees.", card=("🌳", "in the foreground")),
    S("class", "girl", "And in the background there's a small castle.", card=("🏰", "in the background")),
    S("class", "teacher", "Lovely! The green and yellow make it look warm and sunny.", stop=QC("Why is the castle small in the painting?", ["It's in the background.", "It's a small castle.", "She hasn't got paint."], 0)),
    CAREER("teacher", "مين بيرسم مناظر طبيعيّة؟ الرسّام: I paint the foreground first.", pic("hay-wain", "dana"), "الرسّام"),
])
L.level(1, [
    QREAD("What do landscape paintings look like?", ["Landscapes in art are paintings of outdoor scenes. Landscape artists paint sunny, rainy and snowy scenes at different times of the year. Landscapes of the countryside can have forests, hills and lakes.",
          "Some artists prefer seas and oceans, while others prefer buildings and streets. A painting of the sea is called a seascape. A painting of a scene from a city is called a cityscape.",
          "The part nearest to you is called the foreground. Artists paint objects in the foreground bigger. The part at the back is called the background: it looks far from you because the objects are smaller. Artists use yellow, orange and red to make a landscape look warm, and blue and grey to make it look cold."],
          gloss=[("outdoor", "في الهواءِ الطلق"), ("scenes", "مشاهد"), ("seascape", "منظرٌ بحريّ"), ("cityscape", "منظرُ مدينة"), ("foreground", "المقدّمة"), ("background", "الخلفيّة")], src="Pupil's Book, Learning Club 3 (adapted)", prompt="Read the text. Tap the coloured words for their meaning."),
    QC("Landscapes are paintings of outdoor …", ["scenes", "spaces", "streets"], 0),
    QC("Landscapes of the ___ can have hills and rivers in them.", ["countryside", "sea", "city"], 0),
    QC("Seascapes show scenes with …", ["seas", "streets", "snow"], 0),
    QC("The part of the landscape ___ you is the foreground.", ["nearest to", "behind", "opposite"], 0),
    QC("The part of a landscape ___ you is the background.", ["far from", "next to", "in front of"], 0),
])
L.level(2, [
    QBINS("Warm or cold colours?", [("warm", "☀️"), ("cold", "❄️")], [("yellow", 0), ("orange", 0), ("red", 0), ("blue", 1), ("grey", 1)]),
    QM("Match the material with the reason.", [("pencils", "you can use a rubber"), ("oil paints", "thick or thin colours"), ("watercolour paints", "they dry quickly")]),
    QC("Look at the stormy sea painting. It looks …", ["cold and stormy", "warm and sunny", "modern"], 0, image=IMG(pic("turner-seascape", "sea"))),
    QSAY("Describe a painting. Say it:", [("🖼️", "This painting is a landscape."), ("🌳", "In the foreground you can see trees.")]),
])
L.level(3, [
    QWRITE("Write three questions about the materials artists use. (What type of …? What colours …? Why do artists use …?)", ["three questions"], min=15, checks=[("question marks", r"\?", 3)],
           model="What type of materials do landscape artists use? What colours are the coloured pencils? Why do artists use watercolour paints?"),
    QWRITE("Draw an outdoor scene. Then describe it: is it a landscape, a seascape or a cityscape? What's in the foreground and the background? What's the weather like? What colours did you use?", ["type of painting", "foreground / background", "weather", "colours"], min=35,
           checks=[("foreground", r"foreground"), ("background", r"background")],
           model="My painting is a seascape of Aqaba. In the foreground you can see a small boat and some fish. In the background there are mountains. It's sunny, so I used yellow and orange to make it look warm."),
])
L.quiz([QC("A painting of a city is called a …", ["cityscape", "seascape", "landscape"], 0), QC("Objects in the background look …", ["smaller", "bigger", "brighter"], 0), QC("Blue and grey make a painting look …", ["cold", "warm", "sunny"], 0)])
L.save()
