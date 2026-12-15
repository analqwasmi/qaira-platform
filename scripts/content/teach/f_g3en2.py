"""Grade 3 English, term 2: lesson films. Each lesson has its own story with the twins Layan and Sami and their family
(never the book's own team: Polly, Tom, Amal, Laila, Bo and Atomic); the explanation is spoken in Arabic (Jordanian),
and only the English being taught is said in English. The helpers and inserts are the grade-4 ones (f_g4en1: words,
sentences, chats, word forms; sort, cards, path, fork). The short readings whose exercises and labs stay in the lesson
(Noura's farm visit, Jamal's camping weekend, Omar's attic, the children in town) come into the films as messages from
the twins' friends and classmates. After the film: the labs, exercises, games and the quiz; no text pages. Questions
about the book's own picture stories are taken out (the films tell the twins' stories) and our own are put in."""
from lib import F, I, Q, S
from f_g4sc1 import choice, fill, match, order, tf
from f_g4en1 import CARDS, CH, FORK, PATH, QT, QZ, SN, SORT, VF, W, ep, say_en

T = "grade3-english-t2/"


# ================================================================== unit 0
# ------------------------------------------------------------------ u0-01 welcome back: «بوستر يوم الجمعة»
# The first English lesson of term 2: the teacher asks about favourite days. Layan shows her poster of her Friday: her
# day from getting up to bed, the park with her friends (tennis, roller skating, skateboarding), he plays / she plays,
# «Does he …? Yes, he does.», «What do you like doing?», her weekend clothes and what the twins want to be.
F(T + "u0-01-day.json", "بوستر يوم الجمعة", [
    S("class", "teacher", "أهلاً فيكم من جديد! اليوم كل واحد بيحكيلنا عن يومه المفضّل. What's your favourite day?", p="teacher:wave", cam="wide", card=("🗓️", "What's your favourite day?")),
    S("class", "girl", "My favourite day is Friday! عملت بوستر عن يوم الجمعة تبعي.", p="girl:hold", card=("🖼️", "My favourite day is Friday!")),
    W("teacher", "خلّونا نتذكّر كلمات اليوم: get up بنصحى، have breakfast بنفطر، go to school بنروح عالمدرسة، have lunch بنتغدّى، go home بنروّح، do my homework بعمل واجبي، have dinner بنتعشّى، watch TV بنحضر تلفزيون، و go to bed بننام.",
      [("⏰", "get up", "أستيقظ"), ("🥣", "have breakfast", "أتناولُ الفطور"), ("🏫", "go to school", "أذهبُ إلى المدرسة"), ("🍽️", "have lunch", "أتناولُ الغداء"),
       ("🏠", "go home", "أعودُ إلى البيت"), ("📚", "do my homework", "أكتبُ واجبي"), ("🍲", "have dinner", "أتناولُ العشاء"), ("📺", "watch TV", "أشاهدُ التلفاز"),
       ("🛏️", "go to bed", "أنام")], title="my day", dur=26,
      stop=Q("🥣 What's this?", ["have breakfast", "go to bed"], 0, id="g3en2-day-s1")),
    SN("girl", "هاد يوم الجمعة تبعي: بالصبح بصحى الساعة سبعة وبفطر فطور كبير. بعد الظهر بتغدّى وبلعب بالجنينة، وبالمسا بنحضر تلفزيون.",
       [("I get up at 7 o'clock in the morning.", ["get", "up", "morning."], "أستيقظُ في السابعةِ صباحاً.", "⏰"), ("Then I have a big breakfast.", ["have", "breakfast."], "ثمّ أتناولُ فطوراً كبيراً.", "🥣"),
        ("In the afternoon, we have lunch and we play in the garden.", ["afternoon,", "lunch"], "بعدَ الظهر نتغدّى ونلعبُ في الحديقة.", "🌳"),
        ("We watch TV in the evening.", ["watch", "TV", "evening."], "نشاهدُ التلفازَ في المساء.", "📺")], title="my Friday", dur=21,
       stop=Q("📺 What do they do in the evening?", ["They watch TV.", "They go to school."], 0, id="g3en2-day-s2")),
    W("girl", "وبالحديقة بشوف صحابي، وبنلعب: play tennis تنس، roller skate تزلّج بالعجلات، skateboard لوح التزلّج، play football كرة قدم، play basketball كرة سلّة، و play badminton الريشة.",
      [("🎾", "play tennis", "ألعبُ التنس"), ("🛼", "roller skate", "أتزلّجُ بالعجلات"), ("🛹", "skateboard", "أتزلّجُ على اللوح"),
       ("⚽", "play football", "ألعبُ كرةَ القدم"), ("🏀", "play basketball", "ألعبُ كرةَ السلّة"), ("🏸", "play badminton", "ألعبُ الريشة")], title="fun at the park", dur=18),
    SN("teacher", "انتبهوا: مع I و we و they الفعل زي ما هو: I play. بس مع he و she، أو اسم ولد أو بنت، منزيد s: She plays. Sami roller skates.",
       [("I play tennis.", ["play"], "أنا ألعبُ التنس.", "🎾"), ("Layan plays tennis.", ["plays"], "ليان تلعبُ التنس.", "👧"),
        ("Sami roller skates.", ["skates."], "سامي يتزلّجُ بالعجلات.", "🛼"), ("We play football.", ["play"], "نحن نلعبُ كرةَ القدم.", "⚽")], title="play / plays", dur=18,
       stop=Q("🛼 Sami ___ on Fridays.", ["roller skates", "roller skate"], 0, id="g3en2-day-s3")),
    CH("teacher", "سامي بيلعب فوتبول يوم السبت. والمعلّمة سألت الصف عن سامي وليان: Does he …? والجواب: Yes, he does. أو No, he doesn't.",
       [("👩‍🏫", "Does Sami play football on Saturday?"), ("🧒", "Yes, he does.", True), ("👩‍🏫", "Does Layan play football on Saturday?"),
        ("🧒", "No, she doesn't. She plays tennis.", True)], title="Does he …? Does she …?", dur=18,
       stop=Q("Does Layan play tennis? ✅", ["Yes, she does.", "No, she doesn't."], 0, id="g3en2-day-s4")),
    CH("girl", "وبالفرصة سألت سامي شو بيحبّ يلعب، وطلع إنّه بيحبّ الريشة متلي!",
       [("👧", "What do you like doing?"), ("👦", "I like playing football.", True), ("👦", "I don't like playing tennis, but I love playing badminton.", True),
        ("👧", "Me, too! Let's play now."), ("👦", "I can't. How about Saturday?", True), ("👧", "OK!")], title="What do you like doing?", dur=20,
       stop=Q("What do you like doing?", ["I like playing badminton.", "It's on Saturday."], 0, id="g3en2-day-s5")),
    W("girl", "وبالبوستر رسمت أواعي الويكند: T-shirt، و jeans، و jumper كنزة، و skirt تنّورة، و socks كلسات، و shoes حذاء، و hat قبّعة، و jacket جاكيت.",
      [("👕", "T-shirt", "قميصٌ قصير"), ("👖", "jeans", "بنطالُ جينز"), ("🧶", "jumper", "كنزة"), ("👗", "skirt", "تنّورة"),
       ("🧦", "socks", "جوارب"), ("👟", "shoes", "حذاء"), ("👒", "hat", "قبّعة"), ("🧥", "jacket", "سترة")], title="clothes", dur=22),
    SN("girl", "ومنقول شو لابسين: I'm wearing يعني أنا لابسة.",
       [("I'm wearing a T-shirt and jeans.", ["I'm", "wearing"], "أرتدي قميصاً وبنطالَ جينز.", "👕"), ("I'm wearing a hat and a jacket.", ["I'm", "wearing"], "أرتدي قبّعةً وسترة.", "👒")], dur=14,
       stop=Q("👟 I'm wearing …", ["shoes", "a hat"], 0, id="g3en2-day-s6")),
    W("teacher", "وآخر سؤال: شو بدّك تصير لمّا تكبر؟ I want to be … معلّم teacher، دكتور doctor، عامل بناء builder، طبّاخ chef، أو رائد فضاء astronaut.",
      [("👩‍🏫", "a teacher", "معلّم"), ("🧑‍⚕️", "a doctor", "طبيب"), ("👷", "a builder", "عاملُ بناء"), ("🧑‍🍳", "a chef", "طاهٍ"), ("🧑‍🚀", "an astronaut", "رائدُ فضاء")],
      title="I want to be …", dur=18,
      stop=Q("🧑‍⚕️ I want to be a …", ["doctor", "builder"], 0, id="g3en2-day-s7")),
    S("class", "girl", "I want to be a chef! بطبخ لكل العيلة يوم الجمعة.", p="girl:cheer", card=("🧑‍🍳", "I want to be a chef.")),
    S("class", "boy", "And I want to be an astronaut! بلعب فوتبول عالقمر!", p="boy:cheer", card=("🧑‍🚀", "I want to be an astronaut.")),
    S("class", "teacher", "بوستر رائع يا ليان! Have a great day, everyone!", p="teacher:cheer", cam="wide", card=("🎉", "Have a great day!")),
], practice=ep(add=[
    fill("g3en2-day-p1", "Sami ___ football on Saturday.", ["plays", "play"], prompt="Choose the word."),
    tf("g3en2-day-p2", "Layan's favourite day is Friday.", True),
    say_en("g3en2-day-p3", "قلْ عن يومِك المفضّل", [("🗓️", "My favourite day is Friday."), ("⏰", "I get up at 7 o'clock.")]),
], drop=["g3en2-day-tom", "g3en2-day-atomic"]))


# ================================================================== unit 5
# ------------------------------------------------------------------ u5-01 farm animals: «مزرعةُ خالي»
# The family spends a day at the uncle's farm: the ten animals, horse → horses but sheep → sheep; the bee that is not
# jumping but flying, Sami running after a hen, Layan flying a kite; which animals fly, walk or swim.
F(T + "u5-01-farm.json", "مزرعةُ خالي", [
    S("road", "dad", "رايحين على مزرعة خالكم! مين بيعرف أسماء حيوانات المزرعة بالإنجليزي؟", p="dad:point", cam="wide", card=("🚜", "Let's go to the farm!")),
    S("park", "boy", "وصلنا! شوفوا: جاجة وبقرة وحمار!", p="boy:point", cam="wide"),
    W("dad", "حيوانات المزرعة: chicken جاجة، cow بقرة، donkey حمار، duck بطّة، و goat عنزة.",
      [("🐔", "chicken", "دجاجة"), ("🐄", "cow", "بقرة"), ("🫏", "donkey", "حمار"), ("🦆", "duck", "بطّة"), ("🐐", "goat", "عنزة")], title="farm animals (1)", dur=18, set="park",
      stop=Q("🦆 What's this?", ["duck", "chicken"], 0, id="g3en2-fm1-s1")),
    W("dad", "وكمان: horse حصان، sheep خاروف، bird عصفور، bee نحلة، و turkey حبش.",
      [("🐴", "horse", "حصان"), ("🐑", "sheep", "خروف"), ("🐦", "bird", "عصفور"), ("🐝", "bee", "نحلة"), ("🦃", "turkey", "ديكٌ روميّ")], title="farm animals (2)", dur=18, set="park",
      stop=Q("🐴 What's this?", ["horse", "donkey"], 0, id="g3en2-fm1-s2")),
    S("park", "girl", "خالي عنده حصانين وخواريف كثير! Two horses!", p="girl:point", card=("🐴🐴", "two horses")),
    VF("dad", "لمّا يكونوا أكثر من واحد منزيد s: horse بتصير horses، و cow بتصير cows. بس انتبهوا: sheep بتضلّ sheep، ما منزيد إشي!",
       [("horse", "horses", "🐴"), ("cow", "cows", "🐄"), ("goat", "goats", "🐐"), ("duck", "ducks", "🦆"), ("sheep", "sheep", "🐑")], title="one → two", dur=18, set="park",
       stop=Q("🐑🐑🐑 three …", ["sheep", "sheeps"], 0, id="g3en2-fm1-s3")),
    S("park", "boy", "شوفي النحلة! عم بتنطّ؟", p="boy:point", card=("🐝", "")),
    CH("dad", "منسأل: Is it jumping? يعني عم بتنطّ؟ والجواب: No, it isn't. و Is it flying؟ Yes, it is!",
       [("👦", "Look at the bee. Is it jumping?"), ("👨", "No, it isn't.", True), ("👦", "Is it flying?"), ("👨", "Yes, it is!", True)], title="Is it flying?", dur=16, set="park",
       stop=Q("🐝 Is it jumping?", ["No, it isn't.", "Yes, it is."], 0, id="g3en2-fm1-s4")),
    S("park", "girl", "وهلّق سامي ماشي ورا الجاجة… لا، صار يركض!", p="girl:cheer"),
    SN("dad", "ومع الولد منقول he، ومع البنت she: Is he walking? No, he isn't. Is he running? Yes, he is! وليان؟ Is she flying a kite? Yes, she is!",
       [("Is he walking? No, he isn't.", ["Is", "he", "isn't."], "هل يمشي؟ لا.", "🚶"), ("Is he running? Yes, he is!", ["Is", "he", "is!"], "هل يركض؟ نعم.", "🏃"),
        ("Is she flying a kite? Yes, she is.", ["Is", "she", "is."], "هل تُطيّرُ طائرةً ورقيّة؟ نعم.", "🪁")], dur=18, set="park",
       stop=Q("🏃 Is Sami walking?", ["No, he isn't. He's running.", "Yes, he is."], 0, id="g3en2-fm1-s5")),
    SORT("dad", "يلّا نشوف الحيوانات: النحلة والعصفور بيطيروا، والبقرة والحمار والحبش بيمشوا، والبطّة بتسبح بالبركة.",
         [("🪽", "It's flying."), ("🚶", "It's walking."), ("💧", "It's swimming.")],
         [("🐝", "the bee", 0), ("🐄", "the cow", 1), ("🦆", "the duck", 2), ("🐦", "the bird", 0), ("🫏", "the donkey", 1), ("🦃", "the turkey", 1)], title="Is it flying?", dur=18, set="park",
         stop=Q("🦆 Is the duck flying?", ["No, it isn't. It's swimming.", "Yes, it is."], 0, id="g3en2-fm1-s6")),
    S("park", "dad", "حيوانات المزرعة بتونّس! Farm animals are fun!", p="dad:cheer boy:cheer girl:cheer", cam="wide", card=("🚜", "Farm animals are fun!")),
], practice=ep(add=[
    fill("g3en2-fm1-p1", "🐦 Is it flying? Yes, it ___.", ["is", "isn't"], prompt="Choose the word."),
    tf("g3en2-fm1-p2", "🐄 The cow is flying.", False),
]))


# ------------------------------------------------------------------ u5-02 story: «بوّابةُ الحظيرة»
# A morning helping at Grandpa's farm. Dad gives the jobs; Sami loves the cows and runs to them, leaving the gate open;
# the goats run out and after him; Layan keeps the eggs safe; «I'm very sorry. — Don't worry about it!»; breakfast with
# good eggs and milk. Pay attention and look after animals.
F(T + "u5-02-story.json", "بوّابةُ الحظيرة", [
    S("road", "dad", "اليوم منساعد سيدكم بالمزرعة. لازم نكون منتبهين!", p="dad:point", cam="wide", card=("🏡", "Grandpa's farm")),
    CH("dad", "الولاد سألوا بابا كيف بيساعدوا، وبابا وزّع الشغل.",
       [("👦", "Can we help you, Dad?"), ("👨", "Yes, thanks! Sami, feed the turkeys, please.", True), ("👨", "Layan, feed the chickens and collect the eggs, please.", True),
        ("👧", "OK!"), ("👦", "Sure! But I love cows!")], title="Can we help you?", dur=20, set="park",
       stop=Q("Who feeds the turkeys?", ["Sami", "Layan"], 0, id="g3en2-fm2-s1")),
    S("park", "boy", "البقرات! I love cows! بس بدّي أسلّم عليهم شوي…", p="boy:cheer"),
    S("park", "girl", "بابا! Where's Sami? He's running to the cows!", p="girl:point", card=("🐄", "He's running to the cows.")),
    SN("dad", "منسأل عن شي عم يصير هلّق: Is he feeding the turkeys? No, he isn't. وليان؟ Is she collecting the eggs? Yes, she is.",
       [("Where's Sami? He's running to the cows.", ["running"], "أين سامي؟ إنّه يركضُ إلى الأبقار.", "🐄"), ("Is he feeding the turkeys? No, he isn't.", ["Is", "he", "isn't."], "هل يُطعمُ الدجاجَ الروميّ؟ لا.", "🦃"),
        ("Is Layan collecting the eggs? Yes, she is.", ["Is", "is."], "هل تجمعُ ليان البيض؟ نعم.", "🥚")], dur=18, set="park",
       stop=Q("Is Sami feeding the turkeys?", ["No, he isn't.", "Yes, he is."], 0, id="g3en2-fm2-s2")),
    S("park", "dad", "سامي! تركت البوّابة مفتوحة! العنزات طلعوا! Watch out, Sami!", p="dad:point", card=("🐐", "Watch out!")),
    CH("girl", "العنزات صاروا يركضوا ورا سامي!",
       [("👧", "Look at the goats! Are they running?"), ("👨", "Yes, they are!", True), ("👦", "They're running after me! Help!")], title="Watch out, Sami!", dur=14, set="park",
       stop=Q("Are the goats sleeping?", ["No, they aren't. They're running.", "Yes, they are."], 0, id="g3en2-fm2-s3")),
    S("park", "girl", "مسكت سلّة البيض قبل ما توقع! The eggs are safe!", p="girl:hold", card=("🥚", "The eggs are safe!")),
    S("park", "boy", "I'm very sorry, Dad. ما انتبهت للبوّابة.", p="boy:think"),
    S("park", "dad", "Don't worry about it! بس بالمزرعة لازم ننتبه دايماً: Pay attention!", p="dad:point", card=("👀", "Pay attention!")),
    S("home", "mom", "Come on, everyone! Breakfast is ready!", p="mom:wave", cam="wide", card=("🍳", "Breakfast is ready!")),
    SN("mom", "البيض طيّب، والحليب طيّب كمان، وكل إشي بالمزرعة زاكي.",
       [("These eggs are good.", ["good."], "هذا البيضُ طيّب.", "🥚"), ("The milk is good, too.", ["good,", "too."], "والحليبُ طيّبٌ أيضاً.", "🥛"),
        ("Everything is delicious on the farm.", ["delicious"], "كلُّ شيءٍ لذيذٌ في المزرعة.", "😋")], dur=14, set="home"),
    FORK("mom", "ومنعتني بالحيوانات: منعطيهم مي، ومنطعميهم كل يوم، ومننظّف الحظيرة، ومنسكّر البوّابة. وما منلحقهم، وما منترك البوّابة مفتوحة.",
         "✅ Yes", "❌ No",
         [("💧", "Give the animals water."), ("🌾", "Feed them every day."), ("🧹", "Clean the barn."), ("🚪", "Close the gate.")],
         [("🏃", "Chase the animals."), ("🔓", "Leave the gate open.")], title="Look after animals", dur=20, set="home",
         stop=Q("You go out of the barn. You …", ["close the gate", "leave the gate open"], 0, id="g3en2-fm2-s4")),
    S("home", "boy", "تعلّمت اليوم: Pay attention! و Look after animals!", p="boy:cheer girl:cheer"),
], practice=ep(fix=[('أهلاً! فريق المساعدين بمزرعة العمّ Bob. يلّا نسمع القصّة.', 'أهلاً! ليان وسامي بيساعدوا بمزرعة سيدهم. يلّا نشوف القصّة.')],
    add=[
    order("g3en2-fm2-p1", "Put the story in order.", ["🦃 Sami, feed the turkeys.", "🐄 Sami runs to the cows.", "🐐 The goats run after Sami.", "🍳 Breakfast is ready!"]),
    tf("g3en2-fm2-p2", "Sami closes the gate.", False),
], drop=["g3en2-fm2-turkeys", "g3en2-fm2-loves", "g3en2-fm2-goats", "g3en2-fm2-bo", "g3en2-fm2-order"],
   qdrop=["g3en2-fm2-quiz-1"],
   qadd=[QZ("g3en2-fm2-qz6", "Who leaves the gate open?", ["Sami", "Layan"]), QT("g3en2-fm2-qz7", "Dad says: Don't worry about it!", True)]))


# ------------------------------------------------------------------ u5-03 farm jobs: «ما في وقت للعب»
# Saturday at the farm: the six jobs and which animal needs each; «What are they doing? Are they …? Yes, they are.»;
# the song; Layan's friend Noura sends a video from her uncle's farm (the reading «A farm visit»).
F(T + "u5-03-jobs.json", "ما في وقت للعب", [
    S("park", "dad", "اليوم ما في وقت للعب! There's no time to play! كل واحد إله شغلة بالمزرعة.", p="dad:point", cam="wide", card=("🧑‍🌾", "There's no time to play!")),
    W("dad", "شغل المزرعة: collect the eggs نلمّ البيض، milk the cows نحلب البقر، brush the horses نمشّط الخيل، fix the gate نصلّح البوّابة، sweep the barn نكنس الحظيرة، و clean the cage ننظّف القفص.",
      [("🥚", "collect the eggs", "نجمعُ البيض"), ("🥛", "milk the cows", "نحلبُ الأبقار"), ("🪮", "brush the horses", "نمشّطُ الخيول"),
       ("🔧", "fix the gate", "نُصلحُ البوّابة"), ("🧹", "sweep the barn", "نكنسُ الحظيرة"), ("🧽", "clean the cage", "ننظّفُ القفص")], title="farm jobs", dur=24, set="park",
      stop=Q("🧹 What's this job?", ["sweep the barn", "fix the gate"], 0, id="g3en2-fm3-s1")),
    SORT("dad", "كل حيوان إله شغله: البقر منحلبهم ومنكنس حظيرتهم، والخيل منمشّطهم ومنصلّح بوّابتهم، والجاج منلمّ بيضهم ومننظّف قفصهم.",
         [("🐄", "cows"), ("🐴", "horses"), ("🐔", "chickens")],
         [("🥛", "milk the cows", 0), ("🪮", "brush the horses", 1), ("🥚", "collect the eggs", 2), ("🧹", "sweep the barn", 0), ("🔧", "fix the gate", 1), ("🧽", "clean the cage", 2)],
         title="Which animal?", dur=20, set="park"),
    S("park", "girl", "أنا بحبّ الخيل! I'm brushing the horses!", p="girl:hold", card=("🪮", "I'm brushing the horses.")),
    S("park", "girl", "بابا، شو عم يعملوا سامي وخالي هناك؟", p="girl:point"),
    SN("dad", "منسأل: What are they doing? والجواب: They're fixing the gate. ومنسأل كمان: Are they milking the cows? Yes, they are. أو No, they aren't.",
       [("What are they doing?", ["What", "doing?"], "ماذا يفعلون؟", "❓"), ("They're fixing the gate.", ["They're", "fixing"], "إنّهم يُصلحونَ البوّابة.", "🔧"),
        ("Are they milking the cows? Yes, they are.", ["Are", "they", "are."], "هل يحلبونَ الأبقار؟ نعم.", "🥛"), ("Are they cleaning the cage? No, they aren't.", ["Are", "they", "aren't."], "هل ينظّفونَ القفص؟ لا.", "🧽")],
       dur=22, set="park",
       stop=Q("🔧 What are they doing?", ["They're fixing the gate.", "They're sweeping the barn."], 0, id="g3en2-fm3-s2")),
    SN("boy", "وغنّينا ونحنا بنشتغل: On the farm today!",
       [("On the farm today, there's no time to play.", ["today,"], "في المزرعةِ اليوم، لا وقتَ للّعب.", "🎵"), ("Are they sweeping the barn? Yes, they are.", ["Are", "sweeping"], "", "🧹"),
        ("Are they brushing the horses? No, they aren't.", ["Are", "brushing", "aren't."], "", "🪮"), ("They're fixing the gate.", ["fixing"], "", "🔧")], title="♪ On the farm today", dur=18, set="park",
       stop=Q("___ they sweeping the barn?", ["Are", "Is"], 0, id="g3en2-fm3-s3")),
    S("park", "boy", "ليان! تلفونك عم يرنّ. صاحبتك نورا عم تبعتلك فيديو!", p="boy:hold", card=("📱", "a video from Noura")),
    CH("girl", "نورا كمان عم تساعد بمزرعة عمّها، وحكتلنا شو بيعمل كل واحد.",
       [("👧🏽", "My name is Noura. My family and I are helping on my uncle's farm."), ("👧🏽", "My mum and dad are feeding the turkeys."), ("👧🏽", "My brothers are collecting eggs."),
        ("👧🏽", "My aunt and cousin are brushing the horses."), ("👧🏽", "And look! My uncle is sleeping!")], title="A farm visit", dur=24, set="park",
       stop=Q("Are Noura's brothers milking the cows?", ["No, they aren't. They're collecting eggs.", "Yes, they are."], 0, id="g3en2-fm3-s4")),
    S("park", "boy", "Is her uncle brushing the horses? No, he isn't. He's sleeping!", p="boy:point"),
    S("park", "girl", "هههه! عمّها نايم والكل عم يشتغل! Her uncle is sleeping!", p="girl:cheer boy:cheer", card=("😴", "Her uncle is sleeping!")),
    S("park", "dad", "يعطيكم العافية يا مساعدين المزرعة! Well done, farm helpers!", p="dad:cheer", cam="wide", card=("🎉", "Well done, farm helpers!")),
], practice=ep(add=[
    choice("g3en2-fm3-p1", "🥚 What are they doing?", ["They're collecting the eggs.", "They're fixing the gate."]),
    tf("g3en2-fm3-p2", "Noura's mum and dad are feeding the turkeys.", True),
]))


# ------------------------------------------------------------------ u5-04 farms in Jordan, ng / ing: «عطلةُ الزيتون»
# A weekend on a farm in Jordan: helping, looking after animals, brushing a horse, collecting eggs, a family picnic
# collecting olives; «Sorry, can you repeat that?»; the sounds ng and ing and the tongue twister; the farm collage.
F(T + "u5-04-phonics.json", "عطلةُ الزيتون", [
    S("road", "dad", "عطلة نهاية الأسبوع بمزرعة! بالأردن بتقدروا تقضوا الويكند بمزرعة، وهاد حلو لكل العيلة.", p="dad:point", cam="wide", card=("🫒", "a weekend on a farm")),
    CARDS("dad", "شو منعمل بالمزرعة؟ منساعد بالشغل، ومنعتني بالحيوانات، ومنتعلّم عن الأكل وعن الجاج، ومنعمل رحلة برّا.",
          [("🧑‍🌾", "You help on the farm."), ("🐴", "You take care of the animals."), ("🥚", "You learn about food and chickens."), ("🧺", "Families have picnics outside.")],
          cols=4, title="A farm in Jordan", dur=18, set="park",
          stop=Q("People ___ the animals on the farm.", ["take care of", "fix"], 0, id="g3en2-fm4-s1")),
    S("park", "girl", "شوفوا! I'm brushing a horse!", p="girl:hold", card=("🐴", "She's brushing a horse.")),
    S("park", "boy", "وأنا عم ألمّ البيض مع صاحب المزرعة! We're collecting eggs!", p="boy:hold", card=("🥚", "They're collecting eggs.")),
    SN("dad", "وهاي عيلة عاملة رحلة تحت شجر الزيتون. عم بيلمّوا بيض؟ لا، عم بيلمّوا زيتون!",
       [("Look at this family. They're having a picnic.", ["picnic."], "انظرْ إلى هذه العائلة. إنّهم في نزهة.", "🧺"), ("Are they collecting eggs? No, they aren't.", ["Are", "aren't."], "هل يجمعونَ البيض؟ لا.", "🥚"),
        ("They're collecting olives.", ["olives."], "إنّهم يجمعونَ الزيتون.", "🫒"), ("They're having fun outside on the farm!", ["outside"], "يستمتعونَ في الخارج.", "☀️")], dur=20, set="park",
       stop=Q("🫒 What are they collecting?", ["olives", "eggs"], 0, id="g3en2-fm4-s2")),
    S("park", "dad", "سامي، Fix the gate, please.", p="dad:point"),
    S("park", "boy", "شو؟ ما سمعت منيح… الهوا قوي!", p="boy:think"),
    CH("dad", "لمّا ما نسمع أو ما نفهم، منقول بأدب: Sorry, can you repeat that? يعني بتعيد لو سمحت؟",
       [("👨", "Fix the gate, please."), ("👦", "Sorry, can you repeat that?", True), ("👨", "Yes. Fix the gate, please."),
        ("👦", "OK! I can feed the ducks, too.", True), ("👨", "Thank you.")], title="Sorry, can you repeat that?", dur=18, set="park",
       stop=Q("You don't hear well. You say:", ["Sorry, can you repeat that?", "Thank you."], 0, id="g3en2-fm4-s3")),
    S("park", "girl", "سمعتوا؟ بآخر wing و ring في صوت ng، وبآخر singing و milking في ing!", p="girl:point"),
    SORT("dad", "صوت ng متل wing جناح، و ring خاتم، و king ملك. وصوت ing متل singing، و milking، و jumping.",
         [("🔤", "ng"), ("🔤", "ing")],
         [("🪽", "wing", 0), ("🎤", "singing", 1), ("💍", "ring", 0), ("🥛", "milking", 1), ("🤴", "king", 0), ("🦘", "jumping", 1)], title="ng or ing?", dur=18, set="park",
         stop=Q("🦘 jumping ends with …", ["ing", "ng"], 0, id="g3en2-fm4-s4")),
    SN("dad", "وهاي جملة بتلفّ اللسان، قولوها بسرعة!",
       [("The man with his big ring is singing and milking the cow.", ["ring", "singing", "milking"], "الرجلُ ذو الخاتمِ الكبير يغنّي ويحلبُ البقرة.", "💍")], title="tongue twister", dur=12, set="park"),
    S("home", "girl", "بالبيت عملنا لوحة كولاج للمزرعة: رسومات وصور الحيوانات.", p="girl:hold", cam="wide", card=("🖼️", "It's a day on the farm. Look at the sheep. They're running.")),
    S("home", "mom", "لوحة حلوة! بكرة فرجوها لصفّكم.", p="mom:cheer girl:cheer boy:cheer"),
], practice=ep(add=[
    fill("g3en2-fm4-p1", "🤴 ki___", ["ng", "ing"], prompt="Complete the word."),
    tf("g3en2-fm4-p2", "In Jordan, families can collect olives on a farm.", True),
]))


# ================================================================== unit 6
# ------------------------------------------------------------------ u6-01 adjectives: «مشوارٌ تحت الشتوة»
# A walk in the forest: the ten adjectives in five pairs of opposites; Sami's old ball and fancy bike, Layan's hard
# robot and soft teddy (I've got / I haven't got / She's got / She hasn't got); the rain makes everything wet; at home
# the shoes are clean and the clothes dry again.
F(T + "u6-01-adjectives.json", "مشوارٌ تحت الشتوة", [
    S("park", "dad", "يلّا نمشي بالغابة! Let's go walking in the forest!", p="dad:point", cam="wide", card=("🌲", "Let's go walking in the forest!")),
    S("park", "boy", "يا ويلي! دعست بالطين، وصار حذائي وسخ!", p="boy:think", card=("👟", "dirty shoes")),
    W("dad", "كلمات بتوصف الأشياء: dirty وسخ، clean نظيف، old قديم، new جديد، و plain عادي ما عليه رسومات.",
      [("🟤", "dirty", "متّسخ"), ("🧼", "clean", "نظيف"), ("👴", "old", "قديم"), ("✨", "new", "جديد"), ("⬜", "plain", "بسيط")], title="adjectives (1)", dur=18, set="park",
      stop=Q("👟🟤 My shoes are …", ["dirty", "new"], 0, id="g3en2-fr1-s1")),
    W("dad", "وكمان: fancy مزخرف، hard قاسي، soft ناعم، wet مبلول، و dry ناشف.",
      [("🎀", "fancy", "مزخرف"), ("🪨", "hard", "قاسٍ"), ("🧸", "soft", "ناعم"), ("💧", "wet", "مبلّل"), ("☀️", "dry", "جافّ")], title="adjectives (2)", dur=18, set="park"),
    VF("dad", "وكل كلمة إلها عكس: dirty عكسها clean، و old عكسها new، و plain عكسها fancy، و hard عكسها soft، و wet عكسها dry.",
       [("dirty", "clean", "🧼"), ("old", "new", "✨"), ("plain", "fancy", "🎀"), ("hard", "soft", "🧸"), ("wet", "dry", "☀️")], title="opposites", dur=18, set="park",
       stop=Q("The opposite of hard is …", ["soft", "wet"], 0, id="g3en2-fr1-s2")),
    S("park", "boy", "أنا جبت طابتي القديمة، بس نسيت السكوتر بالبيت.", p="boy:hold", card=("⚽", "")),
    SN("dad", "عن أشيائنا منقول: I've got يعني عندي، و I haven't got يعني ما عندي. وبعدها منوصفها: It's old and blue.",
       [("I've got a ball. It's old and blue.", ["I've", "got", "old"], "عندي كرة. إنّها قديمةٌ وزرقاء.", "⚽"), ("I haven't got a scooter.", ["haven't", "got"], "ليس عندي دراجةُ سكوتر.", "🛴"),
        ("I've got a bike. It's fancy and new.", ["I've", "got", "fancy"], "عندي درّاجة. إنّها مزخرفةٌ وجديدة.", "🚲")], dur=18, set="park",
       stop=Q("I ___ a scooter. ❌", ["haven't got", "hasn't got"], 0, id="g3en2-fr1-s3")),
    S("park", "girl", "وأنا جبت الروبوت تبعي والدبدوب!", p="girl:hold", card=("🤖", "")),
    SN("dad", "ومع البنت أو الولد منقول: She's got يعني عندها، و She hasn't got يعني ما عندها. He's got و He hasn't got للولد.",
       [("She hasn't got a kite.", ["hasn't", "got"], "ليس عندها طائرةٌ ورقيّة.", "🪁"), ("She's got a robot. It's hard and blue.", ["She's", "got", "hard"], "عندها روبوت. إنّه قاسٍ وأزرق.", "🤖"),
        ("She's got a teddy. It's soft and green.", ["She's", "got", "soft"], "عندها دبدوب. إنّه ناعمٌ وأخضر.", "🧸"), ("He hasn't got a soft ball.", ["hasn't", "got"], "ليس عنده كرةٌ ناعمة.", "👦")],
       dur=22, set="park",
       stop=Q("Sami ___ a kite.", ["hasn't got", "haven't got"], 0, id="g3en2-fr1-s4")),
    S("park", "dad", "إجت الشتوة! بسرعة عالسيّارة! أواعينا صارت wet!", p="dad:point", cam="wide", card=("☔", "wet")),
    SN("mom", "بالبيت ماما قالت: I've got بالكتابة أصلها I have got. شوفوا الدفتر الجديد والمقلمة الجديدة.",
       [("I haven't got a new book.", ["haven't"], "ليس عندي كتابٌ جديد.", "📕"), ("I've got a new pencil case.", ["I've", "new"], "عندي مقلمةٌ جديدة.", "✏️"),
        ("I haven't got fancy shoes.", ["haven't", "fancy"], "ليس عندي حذاءٌ مزخرف.", "👞")], dur=16, set="home"),
    S("home", "mom", "غسلنا الحذاء الوسخ ونشّفنا الأواعي المبلولة. Now they're clean and dry!", p="mom:hold", cam="wide", card=("🧼☀️", "clean and dry")),
    S("home", "boy", "I've got clean shoes now! بس الطابة لسّا قديمة.", p="boy:cheer girl:cheer"),
], practice=ep(add=[
    fill("g3en2-fr1-p1", "He ___ a new bike. ❌", ["hasn't got", "haven't got"], prompt="Choose the words."),
    tf("g3en2-fr1-p2", "Old and new are opposites.", True),
]))


# ------------------------------------------------------------------ u6-02 story: «بوصلةُ بابا»
# A family walk to a cabin in the forest. Sami carries the map; his old backpack breaks and his things fall; the map
# and his sweater fall in the stream; Layan gives him her dry jacket; «Have you got a compass, Dad?»; they walk north
# and find the cabin. Be resourceful and don't leave your things in nature.
F(T + "u6-02-story.json", "بوصلةُ بابا", [
    S("park", "dad", "اليوم منمشي بالغابة لحدّ الكوخ. Look at the map! We walk north.", p="dad:hold", cam="wide", card=("🗺️", "Let's find the cabin!")),
    S("park", "boy", "Oh, I love walking! Can I carry the map?", p="boy:cheer"),
    S("park", "girl", "سامي، انتبه! شنطتك قديمة ومخزوقة. Your backpack is old!", p="girl:point", card=("🎒", "an old backpack")),
    S("park", "boy", "Oh no! أغراضي وقعت عالأرض!", p="boy:think", card=("🎒", "Oh no! My things!")),
    S("park", "dad", "ولا يهمّك. حطّ أغراضك بشنطتي. ما منترك أغراضنا بالطبيعة!", p="dad:hold"),
    S("park", "girl", "سامي! كنزتك وقعت بالمي! والخريطة كمان!", p="girl:point", card=("🗺️💧", "The map!")),
    SN("girl", "سامي بردان، وأنا معي جاكيت ناشف.",
       [("Oh, no! Now I've got a wet sweater.", ["wet"], "الآن عندي كنزةٌ مبلّلة.", "💧"), ("Here. Put on my dry jacket.", ["dry"], "تفضّل. البسْ سترتي الجافّة.", "🧥"),
        ("Thanks, Layan.", ["Thanks,"], "شكراً يا ليان.", "😊")], dur=14, set="park",
       stop=Q("Sami's sweater is …", ["wet", "dry"], 0, id="g3en2-fr2-s1")),
    S("park", "boy", "How can we find the cabin? What can we do? خلّينا نرجع!", p="boy:think"),
    CH("girl", "ليان فكّرت بسرعة ودبّرت حالها.",
       [("👧", "Don't worry! Have you got a compass, Dad?"), ("👨", "Yes, I have. Here you are.", True), ("👧", "The cabin is in the north. Let's walk north!")],
       title="Have you got a compass?", dur=16, set="park",
       stop=Q("Has Dad got a compass?", ["Yes, he has.", "No, he hasn't."], 0, id="g3en2-fr2-s2")),
    S("park", "boy", "Look over there, everyone. It's the cabin! You're amazing, Layan!", p="boy:cheer girl:cheer", cam="wide", card=("🏠", "It's the cabin!")),
    FORK("dad", "ليان دبّرت حالها: Be resourceful. ومنتذكّر: ما منترك أغراضنا ولا زبالتنا بالطبيعة.",
         "✅ Yes", "❌ No",
         [("🧭", "Use a map and a compass."), ("🤝", "Help your friend."), ("🗑️", "Put your rubbish in your bag.")],
         [("🥤", "Leave a bottle under a tree."), ("🧦", "Leave your things in nature.")], title="Be resourceful", dur=18, set="park",
         stop=Q("You've got an empty bottle. You …", ["put it in your bag", "leave it under a tree"], 0, id="g3en2-fr2-s3")),
    PATH("dad", "وهيك صارت قصّتنا بالترتيب.",
         [("🗺️", "Look at the map."), ("🎒", "Sami's things fall."), ("💧", "Sami's sweater is wet."), ("🧭", "Dad has got a compass."), ("🏠", "It's the cabin!")],
         title="the story in order", dur=14, set="park"),
    S("park", "dad", "Well done, everyone! وهلّق… I'm hungry! Let's eat!", p="dad:cheer", cam="wide", card=("🌿", "Be resourceful!")),
], practice=ep(fix=[('أهلاً! فريق المساعدين ماشيين بالغابة. رح يلاقوا الكوخ؟', 'أهلاً! العيلة ماشية بالغابة. رح يلاقوا الكوخ؟')],
    add=[
    order("g3en2-fr2-p1", "Put the story in order.", ["🗺️ Look at the map.", "💧 Sami's sweater is wet.", "🧭 Dad has got a compass.", "🏠 It's the cabin!"]),
    tf("g3en2-fr2-p2", "Sami leaves his things in the forest.", False),
], drop=["g3en2-fr2-backpack", "g3en2-fr2-yoyo", "g3en2-fr2-sweater", "g3en2-fr2-compass", "g3en2-fr2-tf-1", "g3en2-fr2-order"],
   qdrop=["g3en2-fr2-quiz-1", "g3en2-fr2-quiz-2", "g3en2-fr2-quiz-3", "g3en2-fr2-quiz-4"],
   qadd=[QZ("g3en2-fr2-qz6", "Who's got a compass?", ["Dad", "Sami"]), QZ("g3en2-fr2-qz7", "Sami's got an ___ backpack.", ["old", "new"]),
         QT("g3en2-fr2-qz8", "Layan gives Sami her dry jacket.", True), QZ("g3en2-fr2-qz9", "Has Sami got a wet sweater?", ["Yes, he has.", "No, he hasn't."])]))


# ------------------------------------------------------------------ u6-03 camping: «الخيمةُ الزيادة»
# Packing for a camping night: the six things; «Have you got …? Has she got …?» and have / has; at the campsite Sami's
# friend Jamal tells what his family has got (the reading «A camping weekend»): they haven't got a tent, and Dad has
# got a spare one.
F(T + "u6-03-camping.json", "الخيمةُ الزيادة", [
    S("home", "mom", "بكرة رحلة تخييم! كل واحد يجهّز شنطته.", p="mom:point", cam="wide", card=("⛺", "Let's go camping!")),
    W("mom", "أغراض التخييم: tent خيمة، sleeping bag كيس نوم، shampoo شامبو، toothpaste معجون أسنان، sunscreen واقي شمس، و torch بيل.",
      [("⛺", "tent", "خيمة"), ("🛌", "sleeping bag", "كيسُ نوم"), ("🧴", "shampoo", "شامبو"), ("🪥", "toothpaste", "معجونُ أسنان"),
       ("☀️", "sunscreen", "واقي الشمس"), ("🔦", "torch", "مصباحٌ يدويّ")], title="camping", dur=22, set="home",
      stop=Q("☀️ What's this?", ["sunscreen", "shampoo"], 0, id="g3en2-fr3-s1")),
    CH("mom", "ماما بتفحص الشنط: Have you got …? والجواب Yes, I have. أو No, I haven't.",
       [("👩", "Have you got a torch, Sami?"), ("👦", "Yes, I have.", True), ("👩", "Have you got a tent, Layan?"),
        ("👧", "No, I haven't. I've got a sleeping bag.", True)], title="Have you got …?", dur=18, set="home",
       stop=Q("Have you got a tent? ❌", ["No, I haven't.", "No, she hasn't."], 0, id="g3en2-fr3-s2")),
    SN("mom", "ولمّا نسأل عن بنت أو ولد منقول Has: Has she got toothpaste? Yes, she has. Has she got shampoo? No, she hasn't.",
       [("Has she got toothpaste? Yes, she has.", ["Has", "she", "has."], "هل معها معجونُ أسنان؟ نعم.", "🪥"),
        ("Has she got shampoo? No, she hasn't. She's got sunscreen.", ["Has", "hasn't.", "She's"], "هل معها شامبو؟ لا. معها واقي شمس.", "🧴"),
        ("Has he got a torch? Yes, he has.", ["Has", "he", "has."], "هل معه مصباح؟ نعم.", "🔦")], dur=20, set="home"),
    SORT("mom", "يعني: مع I و you و we و they منقول have، ومع he و she منقول has.",
         [("🙋", "have"), ("👦👧", "has")],
         [("🙋", "I", 0), ("👦", "he", 1), ("👉", "you", 0), ("👧", "she", 1), ("👫", "we", 0), ("👨‍👩‍👧", "they", 0)], title="have or has?", dur=16, set="home",
         stop=Q("___ he got a torch?", ["Has", "Have"], 0, id="g3en2-fr3-s3")),
    S("park", "dad", "وصلنا مكان التخييم! وهاي عيلة جمال، صاحب سامي، جاية تخيّم معنا.", p="dad:point", cam="wide", card=("🏕️", "the campsite")),
    S("park", "boy", "جمال! شو جايبين معكم؟", p="boy:wave"),
    CH("dad", "جمال حكالنا شو مع كل واحد بعيلته.",
       [("🧒", "I'm Jamal. My family and I are camping."), ("🧒", "My brother's got toothpaste and shampoo."), ("🧒", "My sister's got a new sleeping bag and sunscreen."),
        ("🧒", "My mum has got the torch. My dad has got the food."), ("🧒", "Oh, no! We haven't got a tent!")], title="A camping weekend", dur=22, set="park",
       stop=Q("Has Jamal's sister got a new sleeping bag?", ["Yes, she has.", "No, she hasn't."], 0, id="g3en2-fr3-s4")),
    S("park", "girl", "يا ويلي! ما معهم خيمة! They haven't got a tent!", p="girl:think"),
    S("park", "dad", "ولا يهمّكم، معي خيمة زيادة! I've got a tent. Here you are!", p="dad:hold", card=("⛺", "Here you are!")),
    S("park", "boy", "Have you got a torch, Layan? الدنيا عتمت!", p="boy:think"),
    S("park", "girl", "Yes, I have! ليلة تخييم حلوة مع صحابنا!", p="girl:cheer boy:cheer", cam="wide", card=("🔦", "Yes, I have!")),
], practice=ep(add=[
    choice("g3en2-fr3-p1", "🧴 Has she got shampoo? ✅", ["Yes, she has.", "Yes, I have."]),
    tf("g3en2-fr3-p2", "Jamal's mum has got the torch.", True),
]))


# ------------------------------------------------------------------ u6-04 Zarb, cl / fl / sl: «زربُ البرّ»
# A day out in the countryside: Dad cooks Zarb step by step; whose torch is it (mine, yours, his); the sounds cl, fl
# and sl and the tongue twister; at home the twins start a camping recipe book with Mum's sajiyeh.
F(T + "u6-04-phonics.json", "زربُ البرّ", [
    S("park", "dad", "العيلات بالأردن بتحبّ تطبخ زرب لمّا تطلع تخيّم بالبرّ. Zarb is a traditional type of barbecue.", p="dad:point", cam="wide", card=("🔥", "Let's cook Zarb!")),
    PATH("dad", "كيف منعمل فرن الزرب؟ منحفر حفرة ومنحطّ فيها برميل حديد، منولّع نار بالبرميل، منحطّ شبكتين فوق النار، منسكّر بغطا ومنطبخ، وبعدين مناكل مع رزّ وسلطة.",
         [("🕳️", "Make a hole and put the barrel in it."), ("🔥", "Make a fire in the barrel."), ("🥩", "Put two grills on top of the fire."),
          ("🫕", "Put a lid on the oven and cook!"), ("🍚", "Enjoy the food with rice and salad.")], title="How do you make a Zarb oven?", dur=22, set="park",
         stop=Q("What do you make first?", ["a hole", "a lid"], 0, id="g3en2-fr4-s1")),
    SN("dad", "الخضرا منحطّها عالشبكة اللي فوق، واللحمة عالشبكة اللي تحت.",
       [("Put vegetables on the top grill.", ["top"], "ضعِ الخضارَ على الشبكةِ العلويّة.", "🥕"), ("Put meat on the bottom grill.", ["bottom"], "ضعِ اللحمَ على الشبكةِ السفليّة.", "🥩")], dur=12, set="park",
       stop=Q("The meat goes on the …", ["bottom grill", "top grill"], 0, id="g3en2-fr4-s2")),
    S("park", "girl", "ريحته بتجنّن! Tasty!", p="girl:cheer", card=("🍚", "Tasty!")),
    S("park", "boy", "لقيت بيل جنب الخيمة. Whose torch is this?", p="boy:hold", card=("🔦", "Whose torch is this?")),
    CH("boy", "سامي سأل مين صاحب البيل.",
       [("👦", "Whose torch is this? Is it yours, Layan?"), ("👧", "No, it isn't. It's his.", True), ("👦", "Dad, is it yours?"), ("👨", "Yes, it's mine.", True),
        ("👧", "No, Dad! This one is fancy. Yours is plain.", True), ("👨", "You're right. Mine is plain. I'm sorry.", True)], title="Whose torch is this?", dur=24, set="park"),
    SN("dad", "mine يعني تبعي، و yours يعني تبعك، و his يعني تبعه.",
       [("It's mine.", ["mine."], "إنّه لي.", "🙋"), ("Is it yours?", ["yours?"], "هل هو لك؟", "👉"), ("No, it isn't. It's his.", ["his."], "لا. إنّه له.", "👦")], title="mine, yours, his", dur=14, set="park",
       stop=Q("This is my torch. It's ___.", ["mine", "me"], 0, id="g3en2-fr4-s3")),
    S("park", "girl", "شوفوا: علم عالجرف! وبزّاقة نايمة عالشحّاطة!", p="girl:point", card=[("🚩", "flag"), ("🏔️", "cliff"), ("🐌", "slug")]),
    SORT("dad", "صوت cl متل clean و cliff، وصوت fl متل flag و flip flop، وصوت sl متل sleep و slug.",
         [("🔤", "cl"), ("🔤", "fl"), ("🔤", "sl")],
         [("🧼", "clean", 0), ("🚩", "flag", 1), ("😴", "sleep", 2), ("🏔️", "cliff", 0), ("🩴", "flip flop", 1), ("🐌", "slug", 2)], title="cl, fl or sl?", dur=18, set="park",
         stop=Q("🩴 flip flop starts with …", ["fl", "sl"], 0, id="g3en2-fr4-s4")),
    SN("dad", "وهاي جملة بتلفّ اللسان!",
       [("The slug sleeps on a clean flip flop on a cliff.", ["slug", "sleeps", "clean", "flip", "flop", "cliff."], "البزّاقةُ تنامُ على شبشبٍ نظيفٍ فوقَ جرف.", "🐌")], title="tongue twister", dur=12, set="park"),
    PATH("mom", "بالبيت بلّشنا كتاب وصفات أكل التخييم. أوّل وصفة: الصاجيّة.",
         [("🍳", "Fry meat and onions."), ("🫑", "Add peppers."), ("🍅", "Chop tomatoes. Add the tomatoes."), ("🥣", "Eat with yoghurt and bread.")],
         title="Sajiyeh", dur=16, set="home"),
    S("home", "girl", "كتاب الوصفات تبعنا جاهز! بنشاركه مع الصفّ.", p="girl:hold boy:cheer", cam="wide", card=("📖", "our camping recipe book")),
], practice=ep(add=[
    fill("g3en2-fr4-p1", "😴 ___eep", ["sl", "cl"], prompt="Complete the word."),
    tf("g3en2-fr4-p2", "In a Zarb oven, the vegetables go on the top grill.", True),
]))


# ================================================================== unit 7
# ------------------------------------------------------------------ u7-01 furniture: «بيتُنا الجديد»
# Moving into a new flat: the ten furniture words and what each is for; There's a … / There are …; one → more with s;
# Layan invites her friend with the chant; the bedroom and the living room.
F(T + "u7-01-furniture.json", "بيتُنا الجديد", [
    S("home", "mom", "وصلنا بيتنا الجديد! يلّا نرتّب العفش.", p="mom:point", cam="wide", card=("🏠", "our new flat")),
    W("mom", "العفش: door باب، window شبّاك، sofa كنباية، armchair كرسي بإيدين، و television تلفزيون.",
      [("🚪", "door", "باب"), ("🪟", "window", "نافذة"), ("🛋️", "sofa", "أريكة"), ("💺", "armchair", "كرسيٌّ بذراعين"), ("📺", "television", "تلفاز")], title="furniture (1)", dur=18, set="home",
      stop=Q("💺 What's this?", ["armchair", "sofa"], 0, id="g3en2-st1-s1")),
    W("mom", "وكمان: bed تخت، wardrobe خزانة، mirror مراية، clock ساعة حيط، و bookcase مكتبة.",
      [("🛏️", "bed", "سرير"), ("🗄️", "wardrobe", "خزانة"), ("🪞", "mirror", "مرآة"), ("🕰️", "clock", "ساعة"), ("📚", "bookcase", "مكتبة")], title="furniture (2)", dur=18, set="home"),
    CARDS("mom", "كل قطعة إلها شغلة: بالخزانة منحطّ الأواعي، وبالمكتبة الكتب، وبالمراية منشوف وجّنا، وعالتخت مننام.",
          [("🗄️", "wardrobe", "👕 clothes"), ("📚", "bookcase", "📚 books"), ("🪞", "mirror", "🙂 my face"), ("🛏️", "bed", "😴 sleep")], cols=4, title="What is it for?", dur=16, set="home",
          stop=Q("👕 We put clothes in the …", ["wardrobe", "bookcase"], 0, id="g3en2-st1-s2")),
    S("home", "boy", "بالصالون في ساعة وحدة، بس في كنبايتين وشبابيك كثير!", p="boy:point"),
    SN("mom", "لشي واحد منقول There's a، ولأكثر من واحد منقول There are، والاسم بيصير فيه s.",
       [("There's a bookcase. 📚", ["There's", "a"], "توجدُ مكتبة.", "1️⃣"), ("There are bookcases. 📚📚", ["There", "are", "bookcases."], "توجدُ مكتبات.", "🔢"),
        ("There's a clock. There are two sofas.", ["There's", "There", "are"], "توجدُ ساعة. توجدُ أريكتان.", "🕰️")], title="There's / There are", dur=18, set="home",
       stop=Q("🛋️🛋️ ___ two sofas.", ["There are", "There's"], 0, id="g3en2-st1-s3")),
    VF("mom", "وكيف بيصير الاسم لأكثر من واحد؟ منزيد s: armchair بتصير armchairs.",
       [("armchair", "armchairs", "💺"), ("window", "windows", "🪟"), ("clock", "clocks", "🕰️"), ("bookcase", "bookcases", "📚"), ("sofa", "sofas", "🛋️")], title="one → more", dur=16, set="home"),
    SORT("mom", "يلّا نعدّ: تخت واحد There's a bed، بس كراسي كثير There are armchairs.",
         [("1️⃣", "There's a …"), ("🔢", "There are …")],
         [("🛏️", "bed", 0), ("💺💺", "armchairs", 1), ("🗄️", "wardrobe", 0), ("🪟🪟", "windows", 1), ("🕰️", "clock", 0), ("📚📚", "bookcases", 1)], title="one or more?", dur=18, set="home",
         stop=Q("🕰️ ___ a clock.", ["There's", "There are"], 0, id="g3en2-st1-s4")),
    S("home", "girl", "بدّي أعزم صاحبتي سلمى تشوف بيتنا! بغنّيلها أغنية.", p="girl:hold", card=("📱", "Please come to my home!")),
    SN("girl", "غنّت ليان: في ساعة ببيتي، وفي كراسي كمان. تعالي على بيتي وبفرجيكِ!",
       [("There's a clock in my flat. There are armchairs, too.", ["There's", "There", "are"], "", "🕰️"), ("There's a bed in my room. There are bookcases, too.", ["There's", "There", "are"], "", "🛏️"),
        ("Please come to my home. I can show them to you!", ["come"], "تعالي إلى بيتي. أستطيعُ أن أُريَكِ إيّاها!", "🏠")], title="♪ Please come to my home", dur=18, set="home"),
    SN("mom", "ومنحكي عن الغرف: شو في بغرفة النوم، وشو في بالصالون.",
       [("There's a clock and a wardrobe in my bedroom.", ["There's"], "توجدُ ساعةٌ وخزانةٌ في غرفةِ نومي.", "🛏️"),
        ("There are armchairs and a television in the living room.", ["There", "are"], "توجدُ كراسٍ وتلفازٌ في غرفةِ الجلوس.", "🛋️")], dur=14, set="home"),
    S("home", "dad", "البيت صار جاهز! Welcome to our home!", p="dad:cheer mom:cheer girl:cheer boy:cheer", cam="wide", card=("🏠", "Welcome to our home!")),
], practice=ep(add=[
    choice("g3en2-st1-p1", "🪞 ___ a mirror in my bedroom.", ["There's", "There are"]),
    tf("g3en2-st1-p2", "🛏️🛏️ There are two beds.", True),
]))


# ------------------------------------------------------------------ u7-02 story: «لعبةُ الأدلّة»
# Mum and Dad's clue game at the twins' house: behind the clock in the hall, under the teddy on the bed, under the car
# in the garage, then «There aren't any rooms behind the garage!»: the telescope in the garden. Sami wants to play
# alone, but the twins find the surprise because they work together.
F(T + "u7-02-story.json", "مفاجأةُ الحديقة", [
    S("home", "dad", "We've got a game for you. Read the clues. Then find a surprise!", p="dad:hold", cam="wide", card=("🔍", "Read the clues!")),
    S("home", "boy", "Yay! أنا بلاقي المفاجأة لحالي!", p="boy:cheer"),
    S("home", "girl", "سامي، خلّينا نشتغل سوا. Here's a clue. Read it, Sami!", p="girl:hold", card=("📜", "a clue")),
    SN("dad", "أوّل دليل.",
       [("What time is it? It's time to play!", ["time"], "كم الساعة؟ حانَ وقتُ اللعب!", "🕰️"), ("Look behind this for a clue.", ["behind"], "ابحثْ خلفَ هذا عن دليل.", "🔍")], title="clue 1", dur=12, set="home",
       stop=Q("What time is it? It's time to play! The clue is …", ["behind the clock", "next to the door"], 0, id="g3en2-st2-s1")),
    S("home", "girl", "A-ha! I know! The clue is behind the clock in the hall!", p="girl:point", card=("🕰️", "behind the clock")),
    SN("mom", "الدليل الثاني.",
       [("Pyjamas and a teddy are on this.", ["on"], "بيجامةٌ ودبدوبٌ فوقَ هذا.", "🧸"), ("There's a clue under it!", ["under"], "يوجدُ دليلٌ تحتَه!", "🔍")], title="clue 2", dur=12, set="home"),
    S("home", "boy", "I know! There are pyjamas and a teddy on my bed! The clue is in my bedroom. Come on! Let's go!", p="boy:cheer", card=("🛏️", "on the bed"),
      stop=Q("Where's the second clue?", ["under the teddy on the bed", "behind the TV"], 0, id="g3en2-st2-s2")),
    SN("mom", "الدليل الثالث، اقرئيه يا ليان.",
       [("There are cars and bikes in here.", ["There", "are"], "توجدُ سيّاراتٌ ودرّاجاتٌ هنا.", "🚗"), ("There's a clue next to the door!", ["next", "to"], "يوجدُ دليلٌ بجانبِ الباب!", "🚪")], title="clue 3", dur=12, set="home"),
    S("home", "girl", "The garage! Look! The clue is under the car!", p="girl:point", card=("🚗", "under the car")),
    SN("dad", "وآخر دليل.",
       [("There's a cool surprise behind the garage.", ["behind"], "توجدُ مفاجأةٌ رائعةٌ خلفَ المرآب.", "🎁"), ("Hurry and look!", ["Hurry"], "أسرعْ وانظر!", "🏃")], title="clue 4", dur=12, set="home"),
    S("home", "boy", "بس… There aren't any rooms behind the garage! ما بعرف!", p="boy:think"),
    S("home", "girl", "It's not in a room! It's in the garden! Let's go, Sami!", p="girl:point"),
    PATH("dad", "شوفوا طريق الأدلّة: الساعة بالممرّ، بعدين التخت بغرفة النوم، بعدين السيّارة بالكراج، وآخر شي الحديقة.",
         [("🕰️", "hall", "behind the clock"), ("🛏️", "bedroom", "under the teddy on the bed"), ("🚗", "garage", "under the car"), ("🔭", "garden", "the surprise!")],
         title="the clues", dur=16, set="home",
         stop=Q("Where's the surprise?", ["in the garden", "in the garage"], 0, id="g3en2-st2-s3")),
    S("home", "dad", "Wow! It's a telescope! We can look at the stars.", p="dad:cheer", card=("🔭", "a telescope")),
    S("home", "boy", "I can see the Moon! Thanks for the telescope, Mum and Dad. Thank you for the fun game.", p="boy:cheer", card=("🌙", "I can see the Moon!")),
    S("home", "mom", "You're welcome, children! لقيتوها لأنّكم اشتغلتوا سوا: Work together!", p="mom:cheer girl:cheer boy:cheer", cam="wide", card=("🤝", "Work together")),
], practice=ep(fix=[("My activity: Fun at Tom's house", "My activity: Fun at our house")],
    add=[
    tf("g3en2-st2-p1", "Sami and Layan work together.", True),
    choice("g3en2-st2-p2", "Thanks for the telescope! — …", ["You're welcome.", "I'm sorry."]),
]))


# ------------------------------------------------------------------ u7-03 prepositions: «قطّةُ ليان المختبئة»
# Layan's cat is hiding in the living room: in front of, behind, next to, between, opposite; the cat and Sami's action
# figure behind the sofa; the song of Layan's bedroom; There isn't / There aren't any; Omar's video of his attic (the
# reading «In the attic»).
F(T + "u7-03-places.json", "قطّةُ ليان المختبئة", [
    S("home", "girl", "وين القطّة؟ Where's the cat? دوّرت بكل مكان!", p="girl:think", cam="wide", card=("🐈", "Where's the cat?")),
    W("mom", "كلمات المكان: in front of قدّام، behind ورا، next to جنب، between بين، و opposite مقابل.",
      [("⬇️", "in front of", "أمام"), ("⬆️", "behind", "خلف"), ("↔️", "next to", "بجانب"), ("📚🕰️📚", "between", "بين"), ("🚪 ↔ 📚", "opposite", "مقابل")], title="Where is it?", dur=18, set="home",
      stop=Q("↔️ The lamp is ___ the sofa.", ["next to", "between"], 0, id="g3en2-st3-s1")),
    S("home", "boy", "Is it in front of the sofa? لا، هاي بس الطابة قدّام الكنباية.", p="boy:point"),
    S("home", "girl", "Is it between the bookcases? لا، هاي الساعة!", p="girl:point", card=("🕰️", "between the bookcases")),
    SN("mom", "شوفوا الصالون: الطابة قدّام الكنباية، والضو جنبها، والساعة بين المكتبتين، والمكتبة مقابل الباب.",
       [("The ball is in front of the sofa.", ["in", "front", "of"], "الكرةُ أمامَ الأريكة.", "⚽"), ("The lamp is next to the sofa.", ["next", "to"], "المصباحُ بجانبِ الأريكة.", "🪔"),
        ("The clock is between the bookcases.", ["between"], "الساعةُ بينَ المكتبتين.", "🕰️"), ("The bookcase is opposite the door.", ["opposite"], "المكتبةُ مقابلَ الباب.", "📚")], title="our living room", dur=22, set="home",
       stop=Q("🚪 ↔ 📚 Across the room: the bookcase is ___ the door.", ["opposite", "behind"], 0, id="g3en2-st3-s2")),
    S("home", "girl", "لقيتها! The cat is behind the sofa!", p="girl:cheer", card=("🐈", "behind the sofa")),
    S("home", "boy", "ومعها لعبتي! My action figure is behind the sofa, too!", p="boy:cheer", card=("🦸", "behind the sofa")),
    SN("girl", "وغنّت ليان أغنية عن غرفة نومها.",
       [("There isn't a bookcase next to my bed. It's opposite the door, and it's red.", ["isn't", "opposite"], "", "📕"),
        ("There aren't any chairs behind the door. They're in front of the window, on the floor.", ["aren't", "any", "in", "front", "of"], "", "🪑"),
        ("There isn't a clock between the desk and me. It's next to the picture of the tree.", ["isn't", "next", "to"], "", "🕰️")], title="♪ This is my bedroom", dur=24, set="home",
       stop=Q("Where are Layan's chairs?", ["in front of the window", "behind the door"], 0, id="g3en2-st3-s3")),
    SN("mom", "والنفي: لشي واحد There isn't a، ولأكثر من واحد There aren't any.",
       [("There isn't a chair.", ["isn't"], "لا يوجدُ كرسيّ.", "❌"), ("There aren't any beds.", ["aren't", "any"], "لا توجدُ أيُّ أسرّة.", "❌"),
        ("There aren't any beds in the kitchen.", ["aren't", "any"], "لا توجدُ أسرّةٌ في المطبخ.", "🍳")], title="There isn't / There aren't", dur=16, set="home",
       stop=Q("❌ ___ a TV in my bedroom.", ["There isn't", "There aren't any"], 0, id="g3en2-st3-s4")),
    S("home", "dad", "سامي، صاحبك عمر بعتلك فيديو عن العلّيّة تبعتهم.", p="dad:hold", card=("🎥", "Omar's attic")),
    CH("dad", "عمر فرجانا العلّيّة ببيته.",
       [("🧒", "I'm Omar. This is the attic in my home."), ("🧒", "Look! There's an armchair behind the bookcase."), ("🧒", "There aren't any books on the bookcase. There are toys on it."),
        ("🧒", "I play with my toys in the attic. I like the attic.")], title="In the attic", dur=20, set="home",
       stop=Q("Are there any books on Omar's bookcase?", ["No, there aren't. There are toys.", "Yes, there are."], 0, id="g3en2-st3-s5")),
    S("home", "boy", "بدّي علّيّة متل عمر، فيها ألعابي!", p="boy:cheer girl:cheer", cam="wide"),
], practice=ep(add=[
    fill("g3en2-st3-p1", "The cat is ___ the sofa. We can't see it.", ["behind", "in front of"], prompt="Choose the words."),
    tf("g3en2-st3-p2", "There's an armchair behind Omar's bookcase.", True),
]))


# ------------------------------------------------------------------ u7-04 log cabins, ck: «ليلةٌ بكوخ عجلون»
# A night in a log cabin in Ajloun: logs come from trees; log cabins in the USA and in Jordan; the rooms, the big window,
# the fireplace and the log bed; Sami's lost action figure («Look behind the armchair»); the sound ck and the tongue
# twister; Layan's dream-house poster.
F(T + "u7-04-phonics.json", "ليلةٌ بكوخ عجلون", [
    S("road", "dad", "الليلة منبات بكوخ خشب بعجلون!", p="dad:point", cam="wide", card=("🪵", "a log cabin")),
    CARDS("dad", "جذوع الشجر اسمها logs، والناس بيستعملوها لأشياء كثيرة، وبيعملوا منها بيوت اسمها log cabins. في منها بالجبال والغابات بأمريكا، وفي بأماكن بالأردن كمان، متل هاد الكوخ بعجلون.",
          [("🌳", "Logs come from trees."), ("🏡", "People make log cabins."), ("🇺🇸", "the USA", "mountains and forests"), ("🇯🇴", "Jordan", "Ajloun")],
          cols=4, title="Log cabins", dur=22, set="road",
          stop=Q("Where's the log cabin in Jordan?", ["in Ajloun", "in the sea"], 0, id="g3en2-st4-s1")),
    S("park", "girl", "Wow! الحيطان من خشب، والسقف كمان!", p="girl:point", cam="wide"),
    CARDS("dad", "بالكوخ في مطبخ وصالون وغرف نوم. بالصالون شبّاك كبير وموقدة نار fireplace، والسقف والحيطان من جذوع الخشب، وحتّى التخت من خشب!",
          [("🍳", "kitchen"), ("🛋️", "living room", "a big window and a fireplace"), ("🛏️", "bedroom", "a log bed"), ("🪵", "log ceilings and walls")],
          cols=4, title="In a log cabin", dur=20, set="park",
          stop=Q("There's a big window and a ___ in the living room.", ["fireplace", "car"], 0, id="g3en2-st4-s2")),
    S("park", "dad", "Log cabins are unusual and beautiful. Do you like log cabins?", p="dad:point"),
    S("park", "boy", "Oh, no! I can't find my action figure.", p="boy:think", card=("🦸", "")),
    CH("girl", "ليان ساعدت سامي يدوّر.",
       [("👧", "Is it behind the sofa?"), ("👦", "No, it isn't.", True), ("👧", "Look behind the armchair."), ("👦", "Good idea. Oh, here it is.", True)], title="Where is it?", dur=16, set="park",
       stop=Q("Where's Sami's action figure?", ["behind the armchair", "behind the sofa"], 0, id="g3en2-st4-s3")),
    S("park", "girl", "وشنطتك السودا جنب الساعة! Your black backpack is next to the clock!", p="girl:point", card=[("⬛🎒", "black backpack"), ("🕰️", "clock")]),
    SORT("dad", "سمعتوا صوت ck بآخر clock و black و backpack و truck؟ غير صوت ch متل chicken و cheese، وصوت sh متل sheep و fish.",
         [("🔤", "ck"), ("🔤", "ch"), ("🔤", "sh")],
         [("🕰️", "clock", 0), ("🐔", "chicken", 1), ("🐑", "sheep", 2), ("🎒", "backpack", 0), ("🧀", "cheese", 1), ("🐟", "fish", 2), ("🚚", "truck", 0)], title="ck, ch or sh?", dur=20, set="park",
         stop=Q("⬛ black ends with …", ["ck", "sh"], 0, id="g3en2-st4-s4")),
    SN("dad", "وجملة بتلفّ اللسان!",
       [("Malek has got a clock and a black backpack in his truck.", ["clock", "black", "backpack", "truck."], "مالكٌ عندَه ساعةٌ وحقيبةٌ سوداءُ في شاحنتِه.", "🚚")], title="tongue twister", dur=12, set="park"),
    SN("girl", "وأنا رسمت بوستر لبيت أحلامي: بيت كبير فوق شجرة!",
       [("I want to live in a big tree house.", ["tree", "house."], "أريدُ أن أعيشَ في بيتٍ كبيرٍ فوقَ شجرة.", "🌳"), ("There's a big television.", ["There's"], "يوجدُ تلفازٌ كبير.", "📺"),
        ("There are sofas and armchairs in the living room.", ["There", "are"], "توجدُ أرائكُ وكراسٍ في غرفةِ الجلوس.", "🛋️")], title="my dream house", dur=16, set="park",
       stop=Q("There ___ sofas and armchairs.", ["are", "is"], 0, id="g3en2-st4-s5")),
    S("park", "boy", "وأنا بيت أحلامي كوخ خشب متل هاد! I like log cabins!", p="boy:cheer girl:cheer", cam="wide", card=("🏡", "my dream house")),
], practice=ep(add=[
    fill("g3en2-st4-p1", "🎒 backpa___", ["ck", "sh"], prompt="Complete the word."),
    tf("g3en2-st4-p2", "There are log ceilings and walls in a log cabin.", True),
]))


# ================================================================== unit 8
# ------------------------------------------------------------------ u8-01 wild animals: «يومُ حديقة الحيوانات»
# A family day at the zoo: the ten wild animals; «Can penguins swim? Yes, they can. Can penguins fly? No, they can't.»;
# what each animal can and can't do; the zoo chant.
F(T + "u8-01-wild.json", "يومُ حديقة الحيوانات", [
    S("street", "dad", "وصلنا حديقة الحيوانات! What do you see?", p="dad:point", cam="wide", card=("🦓", "What do you see?")),
    W("dad", "الحيوانات البرّيّة: monkey قرد، tiger نمر، hippo فرس النهر، giraffe زرافة، و zebra حمار وحشي.",
      [("🐒", "monkey", "قرد"), ("🐅", "tiger", "نمر"), ("🦛", "hippo", "فرسُ النهر"), ("🦒", "giraffe", "زرافة"), ("🦓", "zebra", "حمارٌ وحشيّ")], title="wild animals (1)", dur=18, set="street",
      stop=Q("🦓 What's this?", ["zebra", "giraffe"], 0, id="g3en2-an1-s1")),
    W("dad", "وكمان: elephant فيل، crocodile تمساح، penguin بطريق، eagle نسر، و kangaroo كنغر.",
      [("🐘", "elephant", "فيل"), ("🐊", "crocodile", "تمساح"), ("🐧", "penguin", "بطريق"), ("🦅", "eagle", "نسر"), ("🦘", "kangaroo", "كنغر")], title="wild animals (2)", dur=18, set="street"),
    S("street", "girl", "شوفوا البطاريق بالمي! بس ليش ما بيطيروا؟", p="girl:point", card=("🐧", "")),
    CH("dad", "منسأل: Can penguins …? يعني بيقدروا؟ والجواب: Yes, they can. أو No, they can't.",
       [("👧", "Can penguins swim?"), ("👨", "Yes, they can.", True), ("👧", "Can penguins fly?"), ("👨", "No, they can't.", True)], title="Can penguins swim?", dur=14, set="street",
       stop=Q("🐧 Can penguins swim?", ["Yes, they can.", "No, they can't."], 0, id="g3en2-an1-s2")),
    SN("dad", "can يعني بيقدر، و can't يعني ما بيقدر، وبعدها الفعل: Penguins can swim. Hippos can't jump.",
       [("Penguins can swim.", ["can"], "البطاريقُ تستطيعُ السباحة.", "🐧"), ("Penguins can't fly.", ["can't"], "البطاريقُ لا تستطيعُ الطيران.", "🚫"),
        ("Can tigers run? Yes, they can.", ["Can", "can."], "هل تستطيعُ النمورُ الركض؟ نعم.", "🐅"), ("Can hippos jump? No, they can't.", ["Can", "can't."], "هل تستطيعُ أفراسُ النهرِ القفز؟ لا.", "🦛")],
       dur=20, set="street"),
    S("street", "boy", "أنا بقدر أنطّ متل الكنغر! I can jump!", p="boy:cheer", card=("🦘", "")),
    SORT("dad", "القرود بتتسلّق الشجر، والكنغر بينطّ، والنسر بيطير. بس فرس النهر والفيل ما بينطّوا، والكنغر ما بيطير.",
         [("✅", "Yes, they can."), ("❌", "No, they can't.")],
         [("🐒", "Can monkeys climb trees?", 0), ("🦛", "Can hippos jump?", 1), ("🦘", "Can kangaroos jump?", 0), ("🐘", "Can elephants jump?", 1),
          ("🦅", "Can eagles fly?", 0), ("🦘", "Can kangaroos fly?", 1)], title="Can they?", dur=22, set="street",
         stop=Q("🐒 Can monkeys climb trees?", ["Yes, they can.", "No, they can't."], 0, id="g3en2-an1-s3")),
    SN("girl", "وغنّينا بالحديقة!",
       [("We're at the zoo, you and me. Have a look. What do you see?", ["see?"], "", "🦓"),
        ("There's a tiger! Can tigers run? Yes, they can. Oh, what fun!", ["Can", "can."], "", "🐅"),
        ("There's a hippo! Can hippos jump? No, they can't. I don't know why.", ["Can", "can't."], "", "🦛")], title="♪ We're at the zoo", dur=20, set="street"),
    S("street", "girl", "بابا، والتمساح؟ Can crocodiles climb trees?", p="girl:think"),
    S("street", "dad", "No, they can't! بس بيسبحوا منيح. والزرافة بتركض بس ما بتطير.", p="dad:point",
      stop=Q("🦒 Can giraffes fly?", ["No, they can't.", "Yes, they can."], 0, id="g3en2-an1-s4")),
    S("street", "dad", "الحيوانات بتونّس! Animals are fun!", p="dad:cheer girl:cheer boy:cheer", cam="wide", card=("🐘", "Animals are fun!")),
], practice=ep(add=[
    fill("g3en2-an1-p1", "Can eagles fly? Yes, they ___.", ["can", "can't"], prompt="Choose the word."),
    tf("g3en2-an1-p2", "Hippos can jump.", False),
]))


# ------------------------------------------------------------------ u8-02 story: «مسرحيّةُ الأقنعة»
# The twins' class puts on a play at the zoo with animal masks: the penguin, the elephant, the monkey, the tiger and the
# crocodile, what each can do and eats; lunch at the zoo café, where Sami wants sweets. Eat healthy food; respect animals.
F(T + "u8-02-story.json", "مسرحيّةُ الأقنعة", [
    S("class", "teacher", "اليوم صفّنا بيعمل مسرحيّة بحديقة الحيوانات. Let's do a play. Here are your masks.", p="teacher:hold", cam="wide", card=("🎭", "Here are your masks.")),
    S("class", "girl", "Hi! I'm a penguin. Are there any fish? I'm hungry.", p="girl:wave", card=("🐧", "I'm a penguin.")),
    SN("teacher", "البطريق بيسبح بس ما بيطير، وبياكل سمك.",
       [("Penguins can swim.", ["can"], "البطاريقُ تستطيعُ السباحة.", "🐧"), ("They can't fly!", ["can't"], "لا تستطيعُ الطيران!", "🚫"), ("They eat fish.", ["fish."], "تأكلُ السمك.", "🐟")], dur=14,
       stop=Q("What do penguins eat?", ["fish", "grass"], 0, id="g3en2-an2-s1")),
    S("class", "teacher", "وصاحبهم عمر لبس قناع الفيل: I'm an elephant. I love eating grass.", p="teacher:point", card=("🐘", "I'm an elephant.")),
    S("class", "boy", "And I'm a monkey. I'm hungry. Is there any fruit?", p="boy:cheer", card=("🐒", "I'm a monkey.")),
    S("class", "teacher", "Yes, there is! تفضّل يا قرد.", p="teacher:hold", card=("🍌", "Yes, there is.")),
    CARDS("teacher", "شو بيقدر كل حيوان يعمل، وشو بياكل: الفيل بيمشي وبيركض بس ما بينطّ، وبياكل عشب. القرد بيتسلّق الشجر بس ما بيطير، وبياكل فواكه. والنمر والتمساح بيسبحوا، وبياكلوا لحمة.",
          [("🐧", "penguins", "swim ✅  fly ❌  🐟 fish"), ("🐘", "elephants", "walk, run ✅  jump ❌  🌿 grass"), ("🐒", "monkeys", "climb trees ✅  fly ❌  🍌 fruit"),
           ("🐅🐊", "tigers and crocodiles", "swim ✅  🍖 meat")], cols=4, title="A play at the zoo", dur=26,
          stop=Q("🐘 Elephants eat …", ["grass", "meat"], 0, id="g3en2-an2-s2")),
    S("class", "teacher", "وآخر شي النمر والتمساح: Crocodiles can swim. Tigers can swim, too! They eat meat.", p="teacher:point", card=[("🐅", "tiger"), ("🐊", "crocodile")]),
    S("class", "teacher", "Thanks for helping, children!", p="teacher:cheer"),
    S("class", "girl", "You're welcome! Let's have lunch at the café.", p="girl:cheer"),
    S("shop", "boy", "I want sweets! بدّي حلو كثير!", p="boy:point", cam="wide", card=("🍬", "I want sweets!")),
    S("shop", "girl", "Eat healthy food, Sami! خذ فواكه وسلطة.", p="girl:point", card=("🥗", "Eat healthy food!")),
    S("shop", "seller", "عنّا فواكه طازة! ولا تعطوا القرود حلو، الحلو بيضرّهم.", p="seller:hold", card=("🍎", "")),
    FORK("teacher", "ومنحترم الحيوانات: منتفرّج عليهم بهدوء، ومنتعلّم عنهم، ومنرمي الزبالة بالسلّة. وما منعطي القرود حلو، وما مندقّ عالزجاج.",
         "✅ Yes", "❌ No",
         [("👀", "Look at the animals quietly."), ("📖", "Learn about animals."), ("🗑️", "Put rubbish in the bin.")],
         [("🍬", "Give sweets to the monkeys."), ("🥁", "Bang on the glass.")], title="Respect animals", dur=20,
         stop=Q("At the zoo, we …", ["look at the animals quietly", "bang on the glass"], 0, id="g3en2-an2-s3")),
    S("class", "teacher", "تعلّمنا اليوم: Eat healthy food. Respect animals.", p="teacher:cheer", cam="wide", card=("🥗", "Eat healthy food. Respect animals.")),
], practice=ep(fix=[('أهلاً! فريق المساعدين بيعملوا مسرحيّة بحديقة الحيوانات. هاي أقنعتكم!', 'أهلاً! صفّ ليان وسامي بيعمل مسرحيّة بحديقة الحيوانات. هاي أقنعتكم!')],
    add=[
    tf("g3en2-an2-p1", "Penguins can fly.", False),
    choice("g3en2-an2-p2", "Sami wants sweets. Layan says:", ["Eat healthy food!", "Bang on the glass!"]),
], drop=["g3en2-an2-atomic"],
   qdrop=["g3en2-an2-quiz-3", "g3en2-an2-quiz-4"],
   qadd=[QZ("g3en2-an2-qz6", "Who wants sweets?", ["Sami", "Layan"]), QT("g3en2-an2-qz7", "We give sweets to the monkeys at the zoo.", False),
         QZ("g3en2-an2-qz8", "Tigers and crocodiles eat …", ["meat", "fruit"])]))


# ------------------------------------------------------------------ u8-03 food: «مقهى الحديقة»
# Hungry after the zoo, the twins order at the café: the six foods; «Is there a …? Are there any …?» and the short
# answers; the song «I'm hungry!»; which food to eat often and which sometimes.
F(T + "u8-03-food.json", "مقهى الحديقة", [
    S("street", "boy", "أنا جوعان كثير! I'm hungry! Let's go to the café.", p="boy:think", cam="wide", card=("🍽️", "I'm hungry!")),
    S("street", "girl", "وأنا كمان جوعانة! I'm hungry, too!", p="girl:think"),
    S("shop", "seller", "أهلاً! Welcome to the zoo café! شو بتحبّوا؟", p="seller:wave", cam="wide", card=("☕", "the zoo café")),
    W("seller", "عنّا: coconut جوز هند، burger برغر، kiwi كيوي، grapes عنب، mango مانجا، و ice lolly بوظة عالعود.",
      [("🥥", "coconut", "جوزُ الهند"), ("🍔", "burger", "برغر"), ("🥝", "kiwi", "كيوي"), ("🍇", "grapes", "عنب"), ("🥭", "mango", "مانجا"), ("🍭", "ice lolly", "مثلّجاتٌ بعصا")],
      title="food", dur=20, set="shop",
      stop=Q("🥭 What's this?", ["mango", "coconut"], 0, id="g3en2-an3-s1")),
    CH("seller", "ليان سألت عن شي واحد: Is there a …? والجواب: Yes, there is. أو No, there isn't.",
       [("👧", "Is there a mango?"), ("🧑‍🍳", "No, there isn't.", True), ("👧", "Is there a kiwi?"), ("🧑‍🍳", "Yes, there is.", True)], title="Is there a …?", dur=14, set="shop",
       stop=Q("🥭❌ Is there a mango?", ["No, there isn't.", "No, there aren't."], 0, id="g3en2-an3-s2")),
    CH("seller", "وسامي سأل عن أشياء كثيرة: Are there any …? والجواب: Yes, there are. أو No, there aren't.",
       [("👦", "Are there any burgers?"), ("🧑‍🍳", "No, there aren't.", True), ("👦", "Are there any coconuts?"), ("🧑‍🍳", "Yes, there are.", True), ("👦", "Yippee!")],
       title="Are there any …?", dur=16, set="shop"),
    SN("seller", "يعني: لشي واحد Is there a، ولأكثر من واحد Are there any.",
       [("Is there a coconut? Yes, there is. / No, there isn't.", ["Is", "there", "a", "is.", "isn't."], "هل يوجدُ جوزُ هند؟", "1️⃣"),
        ("Are there any burgers? Yes, there are. / No, there aren't.", ["Are", "there", "any", "are.", "aren't."], "هل توجدُ أيُّ برغرات؟", "🔢")], dur=16, set="shop",
       stop=Q("🍔🍔 ___ burgers?", ["Are there any", "Is there"], 0, id="g3en2-an3-s3")),
    SN("girl", "وغنّينا أغنية الجوعان!",
       [("Are there any coconuts? Yes, there are. Yippee! I'm hungry!", ["Are", "are."], "", "🥥"), ("Is there a mango? No, there isn't. Oh, no! I'm hungry!", ["Is", "isn't."], "", "🥭"),
        ("Are there any burgers? No, there aren't. Oh, no! I'm hungry!", ["Are", "aren't."], "", "🍔"), ("Is there a kiwi? Yes, there is. Yippee! I'm hungry!", ["Is", "is."], "", "🥝")],
       title="♪ I'm hungry!", dur=22, set="shop"),
    S("shop", "seller", "Here you are! تفضّلوا: جوز هند وكيوي.", p="seller:hold", card=[("🥥", "coconut"), ("🥝", "kiwi")]),
    S("shop", "boy", "طيّب، بدّي ice lolly! كل يوم!", p="boy:cheer", card=("🍭", "")),
    SORT("seller", "الأكل الصحّي منوكله كثير: الكيوي والعنب والمانجا وجوز الهند. والبرغر والبوظة منوكلهم أحياناً بس.",
         [("💪", "Eat it often"), ("🙂", "Eat it sometimes")],
         [("🥝", "kiwi", 0), ("🍔", "burger", 1), ("🍇", "grapes", 0), ("🍭", "ice lolly", 1), ("🥭", "mango", 0), ("🥥", "coconut", 0)], title="Healthy café", dur=18, set="shop",
         stop=Q("🍭 An ice lolly: eat it …", ["sometimes", "often"], 0, id="g3en2-an3-s4")),
    S("shop", "girl", "وأنا بدّي كيوي وعنب! Eat healthy food!", p="girl:cheer boy:cheer", cam="wide", card=("🥝🍇", "Eat healthy food!")),
], practice=ep(add=[
    fill("g3en2-an3-p1", "Are there any grapes? Yes, there ___.", ["are", "is"], prompt="Choose the word."),
    tf("g3en2-an3-p2", "🥝 Kiwi is healthy food.", True),
]))


# ------------------------------------------------------------------ u8-04 rescue centres, fr / gr / cr: «زيارةُ مركز الإنقاذ»
# The family visits a wildlife rescue centre in Jordan: wildlife in the desert and mountains, the Sinai rosefinch,
# lions and tigers that can't survive in the desert, sick and baby animals, visitors can't feed them; «I'm thirsty. You
# should have …»; the sounds fr, gr, cr and the tongue twister; Layan's brochure.
F(T + "u8-04-phonics.json", "زيارةُ مركز الإنقاذ", [
    S("road", "dad", "رايحين نزور مركز إنقاذ للحيوانات البرّيّة بالأردن!", p="dad:point", cam="wide", card=("🦁", "a rescue centre")),
    S("road", "girl", "بابا شوف! عصفور زهري عالصخرة!", p="girl:point", card=("🐦", "")),
    CARDS("dad", "بالأردن في حياة برّيّة كثيرة، خصوصاً بالصحرا والجبال. وهاد العصفور اسمه عصفور الورد السينائي، وهو الطائر الوطني للأردن.",
          [("🏜️", "the desert"), ("⛰️", "the mountains"), ("🐦", "the Sinai rosefinch", "the national bird of Jordan")], cols=3, title="Wildlife in Jordan", dur=16, set="road",
          stop=Q("🐦 The Sinai rosefinch is …", ["the national bird of Jordan", "a farm animal"], 0, id="g3en2-an4-s1")),
    CARDS("dad", "في حيوانات برّيّة مش من الأردن وما بتقدر تعيش بالصحرا، متل الأسود والنمور، فبتعيش بمراكز الإنقاذ. وفي حيوانات مريضة أو مجروحة، والناس بالمراكز بيحموها وبيخلّوها بصحّة منيحة.",
          [("🦁", "lions and tigers", "They can't survive in the desert."), ("🤕", "sick or hurt animals"), ("🛡️", "People keep them safe and healthy.")], cols=3, title="Rescue centres", dur=20, set="street",
          stop=Q("Why do lions live in rescue centres in Jordan?", ["They can't survive in the desert.", "They like cars."], 0, id="g3en2-an4-s2")),
    S("street", "boy", "Look, there's a baby monkey! بدّي أطعميه موزة!", p="boy:cheer", card=("🐒", "a baby monkey")),
    S("street", "dad", "لا يا سامي. People can visit, but they can't feed the wild animals. منتعلّم عنهم ومننبسط بس.", p="dad:point",
      stop=Q("At the rescue centre, we …", ["learn about wild animals", "feed the lions"], 0, id="g3en2-an4-s3")),
    S("street", "boy", "أوف… حرّ. I'm thirsty.", p="boy:think"),
    CH("dad", "بابا نصح سامي: You should have … يعني الأحسن تشرب.",
       [("👦", "I'm thirsty."), ("👨", "You should have some orange juice.", True), ("👦", "OK, thank you."), ("👨", "Would you like an apple, too?", True), ("👦", "No, thanks. I'm not hungry.")],
       title="I'm thirsty.", dur=18, set="street",
       stop=Q("😫 I'm thirsty.", ["You should have some orange juice.", "You should have a sleep."], 0, id="g3en2-an4-s4")),
    S("street", "girl", "شوفوا: ضفدع أخضر، وسلطعون، وتمساح!", p="girl:point", card=[("🐸", "frog"), ("🦀", "crab"), ("🐊", "crocodile")]),
    SORT("dad", "صوت fr متل frog و fruit، وصوت gr متل green و grapes، وصوت cr متل crab و crocodile.",
         [("🔤", "fr"), ("🔤", "gr"), ("🔤", "cr")],
         [("🐸", "frog", 0), ("🟢", "green", 1), ("🦀", "crab", 2), ("🍎", "fruit", 0), ("🍇", "grapes", 1), ("🐊", "crocodile", 2)], title="fr, gr or cr?", dur=18, set="street",
         stop=Q("🐸 frog starts with …", ["fr", "cr"], 0, id="g3en2-an4-s5")),
    SN("dad", "وجملة بتلفّ اللسان!",
       [("The cross crab looks at a green frog.", ["cross", "crab", "green", "frog."], "السلطعونُ الغاضبُ ينظرُ إلى ضفدعٍ أخضر.", "🦀")], title="tongue twister", dur=10, set="street"),
    SN("mom", "بالبيت ليان عملت نشرة عن مركز إنقاذ.",
       [("Brown bears live in this rescue centre.", ["live"], "تعيشُ الدببةُ البنّيّةُ في مركزِ الإنقاذِ هذا.", "🐻"),
        ("People can visit but they can't feed the animals.", ["can", "can't"], "يمكنُ للناسِ الزيارة، لكن لا يمكنُهم إطعامُ الحيوانات.", "🚫")], title="our brochure", dur=14, set="home"),
    S("home", "girl", "منحمي الحيوانات البرّيّة! We help wild animals!", p="girl:cheer boy:cheer", cam="wide", card=("💚", "We help wild animals!")),
], practice=ep(add=[
    fill("g3en2-an4-p1", "🍇 ___apes", ["gr", "fr"], prompt="Complete the word."),
    tf("g3en2-an4-p2", "People at the rescue centres keep the animals safe and healthy.", True),
]))


# ================================================================== unit 9
# ------------------------------------------------------------------ u9-01 places in town, was / wasn't: «مشاويرُ السبت»
# Saturday errands in town: the eight places; Sami asks the way to the bakery; on Sunday the teacher asks where everyone
# was yesterday: was / wasn't, and the classmates Fadi, Reem, Ramzi, Nadia, Lama and Issa answer.
F(T + "u9-01-town.json", "مشاويرُ السبت", [
    S("street", "dad", "اليوم السبت، وعنّا مشاوير كثير بالمدينة!", p="dad:point", cam="wide", card=("🏙️", "Let's go to town!")),
    W("dad", "أماكن بالمدينة: park حديقة، department store مول كبير، supermarket سوبرماركت، و chemist's صيدليّة.",
      [("🌳", "park", "حديقة"), ("🏬", "department store", "متجرٌ كبير"), ("🛒", "supermarket", "سوبرماركت"), ("💊", "chemist's", "صيدليّة")], title="places in town (1)", dur=16, set="street",
      stop=Q("🏬 What's this place?", ["department store", "bank"], 0, id="g3en2-town-s1")),
    W("dad", "وكمان: bakery مخبز، post office بريد، bank بنك، و bookshop مكتبة بتبيع كتب.",
      [("🥖", "bakery", "مخبز"), ("📮", "post office", "مكتبُ البريد"), ("🏦", "bank", "بنك"), ("📚", "bookshop", "مكتبةٌ لبيعِ الكتب")], title="places in town (2)", dur=16, set="street",
      stop=Q("📮 What's this place?", ["post office", "bookshop"], 0, id="g3en2-town-s2")),
    S("street", "dad", "سامي، بدنا خبز. بتقدر تجيبه من المخبز؟", p="dad:point"),
    S("street", "boy", "أكيد! بس… وين المخبز؟ بسأل هالعمّو.", p="boy:think"),
    CH("boy", "سامي سأل بأدب: Excuse me. يعني لو سمحت.",
       [("👦", "Excuse me. Where's the bakery?"), ("👨‍🦳", "It's on Green Street.", True), ("👦", "Is it next to the bank?"), ("👨‍🦳", "No, it's next to the bookshop.", True), ("👦", "Thank you.")],
       title="Where's the bakery?", dur=18, set="street",
       stop=Q("Is the bakery next to the bank?", ["No, it's next to the bookshop.", "Yes, I was."], 0, id="g3en2-town-s3")),
    S("shop", "seller", "تفضّل الخبز طازة!", p="seller:hold", cam="wide", card=("🥖", "Here's your bread!")),
    S("shop", "boy", "Thank you!", p="boy:cheer"),
    S("class", "teacher", "يوم الأحد بالصفّ: Where were you yesterday? وين كنتوا مبارح؟", p="teacher:point", cam="wide", card=("⏪", "yesterday")),
    S("class", "girl", "I was at the department store yesterday. I wasn't at the park.", p="girl:hold", card=("🏬", "I was at the department store.")),
    SN("teacher", "عن مبارح منقول was يعني كان، و wasn't يعني ما كان، مع I و he و she.",
       [("I was at the bakery.", ["was"], "كنتُ في المخبز.", "🥖"), ("He was at the bank.", ["was"], "كانَ في البنك.", "🏦"), ("She wasn't at the park.", ["wasn't"], "لم تكنْ في الحديقة.", "🌳"),
        ("I / He / She was … — wasn't …", ["was", "wasn't"], "", "⏪")], title="was / wasn't", dur=18,
       stop=Q("Sami ___ at the bakery yesterday.", ["was", "is"], 0, id="g3en2-town-s4")),
    CH("teacher", "وجاوب الصف كمان.",
       [("🧒", "Fadi: I was at the department store."), ("👧", "Reem: I was at the bakery.", True), ("👦", "Ramzi: I was at the supermarket."),
        ("👧🏽", "Nadia: I wasn't at the chemist's.", True), ("🧒🏽", "Lama: I wasn't at the park."), ("👦🏽", "Issa: I wasn't at the post office.", True)], title="Where were you yesterday?", dur=24,
       stop=Q("Where was Reem yesterday?", ["at the bakery", "at the bank"], 0, id="g3en2-town-s5")),
    SN("teacher", "ومنحكي عنهم: Fadi was at the department store.",
       [("Fadi was at the department store.", ["was"], "", "🏬"), ("Reem was at the bakery. Ramzi was at the supermarket.", ["was"], "", "🥖"),
        ("Nadia wasn't at the chemist's. Lama wasn't at the park.", ["wasn't"], "", "💊"), ("Issa wasn't at the post office.", ["wasn't"], "", "📮")], dur=18,
       stop=Q("❌📮 Issa ___ at the post office.", ["wasn't", "was"], 0, id="g3en2-town-s6")),
    S("class", "boy", "And I was at the bakery! جبتلك كعكة يا مِس!", p="boy:cheer teacher:cheer", cam="wide", card=("🥯", "I was at the bakery!")),
], practice=ep(fix=[('أهلاً بنادي Atomic! كم مكان بالمدينة بتعرف تقول بالإنجليزي؟', 'أهلاً! كم مكان بالمدينة بتعرف تقول بالإنجليزي؟')],
    add=[
    fill("g3en2-town-p1", "I ___ at the park yesterday. ❌", ["wasn't", "was"], prompt="Choose the word."),
    match("g3en2-town-p2", "Match.", [("💊", "chemist's"), ("📮", "post office"), ("🏦", "bank"), ("📚", "bookshop")]),
]))


# ------------------------------------------------------------------ u9-02 maps: «خريطةُ المدينة»
# A treasure hunt in class with a town map: maps are drawings of places with names, rivers and mountains; the compass
# and north, south, east, west; what is in each direction; at home Dad shows a satellite image of their area.
F(T + "u9-02-maps.json", "خريطةُ المدينة", [
    S("class", "teacher", "اليوم عنّا لعبة كنز بخريطة! بس أوّل: ليش منحتاج الخرائط؟ Why do we need maps?", p="teacher:hold", cam="wide", card=("🗺️", "Why do we need maps?")),
    SN("teacher", "الخريطة رسمة للأماكن. عليها بلدنا ومدينتنا، والأنهار والجبال، وأسماء الأماكن.",
       [("Maps are drawings of places.", ["drawings"], "الخرائطُ رسوماتٌ للأماكن.", "🗺️"), ("We can see our country and our town on maps.", ["country", "town"], "نرى بلدَنا ومدينتَنا على الخرائط.", "🇯🇴"),
        ("There are rivers and mountains on maps, too.", ["rivers", "mountains"], "على الخرائطِ أنهارٌ وجبالٌ أيضاً.", "⛰️"), ("Maps have got the names of places on them.", ["names"], "على الخرائطِ أسماءُ الأماكن.", "🏷️")],
       title="What are maps?", dur=22,
       stop=Q("Maps are ___ of places.", ["drawings", "photographs"], 0, id="g3en2-maps-s1")),
    S("class", "girl", "مِس، شو هالدائرة اللي عليها أسهم بزاوية الخريطة؟", p="girl:point", card=("🧭", "")),
    W("teacher", "هاي البوصلة compass. بتورجينا الاتّجاهات: north شمال، south جنوب، east شرق، و west غرب.",
      [("🧭", "compass", "البوصلة"), ("⬆️", "north", "الشمال"), ("⬇️", "south", "الجنوب"), ("➡️", "east", "الشرق"), ("⬅️", "west", "الغرب")], title="The compass", dur=18,
      stop=Q("⬅️ This is …", ["west", "east"], 0, id="g3en2-maps-s2")),
    SORT("teacher", "شوفوا خريطة المدينة: محطّة الباصات بالشمال، والنافورة بالجنوب، والمتحف بالشرق، والمستشفى بالغرب.",
         [("⬆️", "north"), ("⬇️", "south"), ("➡️", "east"), ("⬅️", "west")],
         [("🚌", "the bus station", 0), ("⛲", "the fountain", 1), ("🏛️", "the museum", 2), ("🏥", "the hospital", 3)], title="What's in the north?", dur=18,
         stop=Q("Where's the museum?", ["It's in the east.", "It's in the west."], 0, id="g3en2-maps-s3")),
    S("class", "girl", "Where's the hospital? It's in the west!", p="girl:point", card=("🏥", "It's in the west.")),
    S("class", "boy", "لقيت الكنز! It's in the north, next to the bus station!", p="boy:cheer", card=("🎁", "in the north")),
    S("home", "dad", "شوفوا عالتلفون: هاي صورة من الفضاء لحيّنا!", p="dad:hold", cam="wide", card=("🛰️", "a satellite image")),
    CARDS("dad", "صور الأقمار الصناعيّة غير الخرائط: الخريطة رسمة، بس صورة القمر الصناعي صورة حقيقيّة للمكان، وبتيجي من أقمار صناعيّة بالفضاء.",
          [("🗺️", "maps", "drawings of places, names and a compass"), ("🛰️", "satellite images", "photographs of places from satellites in space")], cols=2, title="maps and satellite images", dur=18,
          set="home", stop=Q("Satellite images show …", ["photographs", "drawings"], 0, id="g3en2-maps-s4")),
    SN("dad", "وبصور الأقمار الصناعيّة منشوف مزارع وغابات، وحدائق وطرق صغيرة.",
       [("They show farms and woods.", ["farms", "woods."], "تُظهرُ المزارعَ والغابات.", "🌳"), ("They've also got parks and paths on them.", ["parks", "paths"], "وعليها أيضاً حدائقُ وممرّات.", "🛤️"),
        ("Satellite images are exciting!", ["exciting!"], "صورُ الأقمارِ الصناعيّةِ مثيرة!", "🤩")], dur=14, set="home"),
    S("home", "girl", "رسمت خريطة لحيّنا مع بوصلة. The park is in the east!", p="girl:hold", card=("🗺️", "The park is in the east.")),
    S("home", "boy", "وأنا بحطّ عليها الأسماء! Maps are fun!", p="boy:cheer girl:cheer", cam="wide"),
], practice=ep(add=[
    tf("g3en2-maps-p1", "A compass shows north, south, east and west.", True),
    fill("g3en2-maps-p2", "⬇️ The fountain is in the ___.", ["south", "north"], prompt="Choose the word."),
]))


# ------------------------------------------------------------------ u9-03 festivals: «سنةُ المهرجانات»
# Three celebrations in the family's year: the National Olive Festival (its words, the farmers, tasting the oil, olive
# soap, picking in September), Eid al-Fitr (the crescent moon, the feast, charity, lanterns, coffee with friends) and the
# Aqaba Arts Festival (workshops, stalls, rugs, baskets, henna).
F(T + "u9-03-festivals.json", "سنةُ المهرجانات", [
    S("home", "dad", "هالسنة رح نحضر ثلاث مهرجانات حلوة!", p="dad:point", cam="wide", card=[("🫒", "Olive Festival"), ("🌙", "Eid al-Fitr"), ("🎨", "Aqaba Arts")]),
    S("street", "dad", "أوّل إشي: مهرجان الزيتون الوطني!", p="dad:point", cam="wide", card=("🫒", "National Olive Festival")),
    W("dad", "كلمات المهرجان: olives زيتون، oil زيت، bottle قنّينة، soap صابون، taste نذوق، pour نصبّ، dip نغمّس، و demonstrations عروض بيورجونا فيها كيف بيشتغلوا.",
      [("🫒", "olives", "زيتون"), ("🫗", "oil", "زيت"), ("🍾", "bottle", "زجاجة"), ("🧼", "soap", "صابون"), ("👅", "taste", "يتذوّق"),
       ("🫗", "pour", "يسكب"), ("🍞", "dip", "يغمّس"), ("👩‍🌾", "demonstrations", "عروضٌ توضيحيّة")], title="National Olive Festival", dur=24, set="street",
      stop=Q("🧼 What can you buy at the Olive Festival?", ["olive soap", "a rug"], 0, id="g3en2-fest-s1")),
    SN("dad", "بالمهرجان منسمع المزارعين يحكوا عن الزيتون وزيته، ومنتعلّم قدّيش مفيد، ومنذوق الزيت، ومنتفرّج كيف بيطبخوا فيه.",
       [("Listen to the farmers. Learn how olive oil is good for you.", ["good"], "استمعْ إلى المزارعين وتعلّمْ كيف يفيدُك الزيت.", "👩‍🌾"),
        ("There's olive oil to taste. Watch people use it to cook.", ["taste.", "cook."], "هناك زيتٌ لتتذوّقَه. شاهدِ الناسَ يطبخونَ به.", "🍳"),
        ("You can use olive oil to cook meat.", ["cook", "meat."], "يمكنُك أن تطبخَ اللحمَ بزيتِ الزيتون.", "🍖"),
        ("We start to pick the olives in September.", ["September."], "نبدأُ بقطفِ الزيتونِ في أيلول.", "🗓️")], dur=24, set="street",
       stop=Q("We start to pick the olives in …", ["September", "June"], 0, id="g3en2-fest-s2")),
    S("street", "girl", "دوقي يا ماما… لا، دوق يا سامي! Taste it! وبدّي أشتري صابون زيت زيتون.", p="girl:hold", card=("🧼", "olive soap")),
    S("home", "mom", "Look! It's a crescent moon. Eid al-Fitr begins! كل عام وإنتو بخير!", p="mom:point", cam="wide", card=("🌙", "Eid al-Fitr begins.")),
    W("mom", "كلمات العيد: meat لحمة، sweets حلويات، feast عزومة كبيرة، crescent moon هلال، Arabic coffee قهوة عربيّة، money مصاري، charity صدقة، و lantern فانوس.",
      [("🍖", "meat", "لحم"), ("🍬", "sweets", "حلويات"), ("🍽️", "feast", "وليمة"), ("🌙", "crescent moon", "الهلال"), ("☕", "Arabic coffee", "القهوةُ العربيّة"),
       ("💰", "money", "مال"), ("💝", "charity", "الصدقة"), ("🏮", "lantern", "فانوس")], title="Eid al-Fitr", dur=24, set="home",
      stop=Q("🏮 We decorate our homes with …", ["lanterns", "baskets"], 0, id="g3en2-fest-s3")),
    SN("mom", "بالعيد بتجتمع العيلة والأصحاب على عزومة كبيرة، ومنعطي صدقة، ومنزيّن البيت بالفوانيس، ومنشرب قهوة مع صحابنا.",
       [("Let's all meet and have a big feast.", ["feast."], "لنجتمعْ ونتناولْ وليمةً كبيرة.", "🍽️"), ("vegetables, rice and meat, desserts and sweets", ["sweets"], "خضارٌ وأرزٌّ ولحمٌ وحلويات", "🍚"),
        ("We give money to charity.", ["charity."], "نعطي المالَ صدقة.", "💝"), ("We decorate our homes with lanterns.", ["lanterns."], "نزيّنُ بيوتَنا بالفوانيس.", "🏮"),
        ("We drink coffee with friends.", ["coffee"], "نشربُ القهوةَ معَ الأصدقاء.", "☕")], dur=24, set="home",
       stop=Q("At Eid, we give money to …", ["charity", "the bakery"], 0, id="g3en2-fest-s4")),
    S("street", "dad", "وبالآخر: مهرجان العقبة للفنون، جنب البحر!", p="dad:point", cam="wide", card=("🎨", "Aqaba Arts Festival")),
    W("dad", "كلمات مهرجان الفنون: stall بسطة، bracelet إسوارة، necklace عقد، rug سجّادة، bowl زبديّة، basket سلّة، henna painting رسم حنّا، و workshop ورشة.",
      [("🛖", "stall", "كشك"), ("📿", "bracelet", "سوار"), ("💎", "necklace", "قلادة"), ("🧶", "rug", "سجّادة"), ("🥣", "bowl", "وعاء"),
       ("🧺", "basket", "سلّة"), ("✋", "henna painting", "رسمُ الحنّاء"), ("🧑‍🎨", "workshop", "ورشة")], title="Aqaba Arts Festival", dur=24, set="street",
      stop=Q("🧶 What's this?", ["rug", "bowl"], 0, id="g3en2-fest-s5")),
    SN("dad", "بالورشة منعمل إسوارة، ومن البسطة منشتري سلّة.",
       [("We can go to a workshop and make a bracelet.", ["workshop", "bracelet."], "نذهبُ إلى ورشةٍ ونصنعُ سواراً.", "📿"),
        ("We can go to a stall and buy a basket.", ["stall", "basket."], "نذهبُ إلى كشكٍ ونشتري سلّة.", "🧺"),
        ("Look at this beautiful necklace!", ["necklace!"], "انظرْ إلى هذه القلادةِ الجميلة!", "💎"), ("We're buying a rug.", ["rug."], "نحنُ نشتري سجّادة.", "🧶")], dur=20, set="street"),
    S("street", "girl", "I've got henna painting on my hand!", p="girl:cheer", card=("✋", "henna painting")),
    S("street", "boy", "And I'm making a basket!", p="boy:hold", card=("🧺", "I'm making a basket!")),
    SORT("dad", "يلّا نرتّب: زيت وصابون الزيتون لمهرجان الزيتون، والهلال والفانوس والصدقة للعيد، والسجّادة والحنّا لمهرجان العقبة.",
         [("🫒", "National Olive Festival"), ("🌙", "Eid al-Fitr"), ("🎨", "Aqaba Arts Festival")],
         [("🫗", "olive oil", 0), ("🌙", "crescent moon", 1), ("🧶", "rug", 2), ("🧼", "olive soap", 0), ("🏮", "lantern", 1), ("✋", "henna painting", 2), ("💝", "charity", 1)],
         title="Which festival?", dur=20, set="street",
         stop=Q("✋ henna painting: which festival?", ["Aqaba Arts Festival", "Eid al-Fitr"], 0, id="g3en2-fest-s6")),
    S("home", "girl", "سنة كلّها أفراح! What a great year for the family!", p="girl:cheer boy:cheer", cam="wide", card=("🎉", "Let's celebrate!")),
], practice=ep(add=[
    match("g3en2-fest-p1", "Match.", [("🫒 olive soap", "National Olive Festival"), ("🌙 crescent moon", "Eid al-Fitr"), ("🧶 rug", "Aqaba Arts Festival")]),
    tf("g3en2-fest-p2", "At Eid, we drink coffee with friends.", True),
]))
