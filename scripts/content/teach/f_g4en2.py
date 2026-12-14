"""Grade 4 English, term 2: lesson films. Each lesson has its own story with the twins' family (never the book's
characters or stories); the explanation is spoken in Arabic (Jordanian), and only the English being taught is said
in English. The helpers and inserts are the term-1 ones (f_g4en1). After the film: the labs, exercises, games and the
quiz; no text pages. Questions about the book's own stories and readings are taken out (the film does not tell them)
and our own are put in."""
from lib import I, F, Q, S
from f_g4sc1 import bins, fill, match, order, tf
from f_g4ss1 import pin
from f_g4en1 import CARDS, CH, FORK, PATH, QT, QZ, SN, SORT, VF, W, ep

T = "grade4-english-t2/"


def THEN(who, say, a, b, then, now, title=None, stop=None, dur=None, set="class"):
    """then and now side by side: then / now = [(emoji, sentence)]"""
    items = [x for i in range(max(len(then), len(now))) for x in
             ([dict(e=e, t=t, k=0) for e, t in then[i:i + 1]] + [dict(e=e, t=t, k=1) for e, t in now[i:i + 1]])]
    return I(who, say, "then", stop=stop, dur=dur, set=set, a=a, b=b, items=items, **({"title": title} if title else {}))


# ================================================================== unit 0
# ------------------------------------------------------------------ u0-01 revision: «صندوقُ الأسئلة»
# First day of term 2: the teacher's question box, Layan's team against Sami's team. Each card revises a set: school
# subjects, people in a school and jobs (Who am I?), food we like and don't like, landscapes from the twins' trip to
# Ajloun, and a guessing game with «Has it got …?».
F(T + "u0-01-hamed.json", "صندوقُ الأسئلة", [
    S("class", "teacher", "أهلاً فيكم بالفصل الثاني! اليوم منلعب لعبة صندوق الأسئلة: فريق ليان ضدّ فريق سامي.", p="teacher:point", cam="wide", card=("📦", "the question box")),
    S("class", "boy", "أنا بسحب أوّل بطاقة! مكتوب عليها: School subjects.", p="boy:hold"),
    W("teacher", "المواد: Maths رياضيّات، English إنجليزي، Science علوم، Art فن، PE رياضة، Islamic Studies تربية إسلاميّة، Social Studies اجتماعيّات، Digital Skills مهارات رقميّة، و Career Skills مهارات المهن.",
      [("➗", "Maths", "الرياضيّات"), ("🔤", "English", "الإنجليزيّة"), ("🔬", "Science", "العلوم"), ("🎨", "Art", "الفنّ"), ("⚽", "PE", "الرياضة"),
       ("🕌", "Islamic Studies", "التربيةُ الإسلاميّة"), ("🌍", "Social Studies", "الاجتماعيّات"), ("💻", "Digital Skills", "المهاراتُ الرقميّة"), ("💼", "Career Skills", "مهاراتُ المهن")],
      title="school subjects", dur=26,
      stop=Q("💻 Which subject is it?", ["Digital Skills", "PE"], 0, id="g4en2-hamed-s1")),
    S("class", "girl", "نقطة لفريق سامي. هلّق دورنا: People and jobs!", p="girl:hold"),
    W("teacher", "بالمدرسة في headteacher مديرة المدرسة، و school nurse ممرّضة المدرسة. وبالحياة مهن كثيرة: bus driver، police officer، mechanic بيصلّح السيّارات، و scientist عالِم.",
      [("👩‍💼", "headteacher", "المديرة"), ("👩‍⚕️", "school nurse", "ممرّضةُ المدرسة"), ("🚌", "bus driver", "سائقُ الحافلة"), ("👮", "police officer", "شرطيّ"),
       ("🔧", "mechanic", "ميكانيكيّ"), ("🔬", "scientist", "عالِم")], title="people and jobs", dur=20),
    SN("teacher", "لعبة مين أنا؟ Who am I? المعلّمة بتوصف، والفريق بيخمّن المهنة.",
       [("I make tables and chairs from wood. I'm a carpenter.", ["carpenter."], "أصنعُ الطاولاتِ والكراسيَ من الخشب.", "🪚"),
        ("I look after sick animals. I'm a vet.", ["vet."], "أعتني بالحيواناتِ المريضة.", "🐶"),
        ("I grow vegetables on my farm. I'm a farmer.", ["farmer."], "أزرعُ الخضارَ في مزرعتي.", "🧑‍🌾"),
        ("I bring food to people in a restaurant. I'm a waiter.", ["waiter."], "أُحضرُ الطعامَ للناسِ في المطعم.", "🍽️")], dur=24,
       stop=Q("🚒 She puts out fires. She's a …", ["firefighter", "waiter"], 0, id="g4en2-hamed-s2")),
    S("class", "boy", "يلّا بطاقة جديدة: Food! أنا بحبّ الفلافل كثير.", p="boy:cheer"),
    SN("teacher", "عن الأكل منقول: I like للي بنحبّه، و I don't like للي ما بنحبّه، ومع he و she منزيد s: He likes.",
       [("What do you like eating?", ["What", "like"], "ماذا تحبُّ أن تأكل؟", "❓"), ("I like falafel and salad.", ["like"], "أحبُّ الفلافلَ والسلطة.", "🧆"),
        ("I don't like olives.", ["don't", "like"], "لا أحبُّ الزيتون.", "🫒"), ("My dad likes fish.", ["likes"], "أبي يحبُّ السمك.", "🐟")], dur=20,
       stop=Q("Sami ___ pizza.", ["likes", "like"], 0, id="g4en2-hamed-s3")),
    S("class", "girl", "آخر بطاقة: صور من رحلتنا لعجلون بالعطلة!", p="girl:hold", card=("📷", "our trip to Ajloun")),
    W("teacher", "أشكال الأرض: city مدينة كبيرة، town بلدة، waterfall شلّال، forest غابة، hills تلال، lake بحيرة، mountains جبال، و river نهر.",
      [("🏙️", "city", "مدينة"), ("🏘️", "town", "بلدة"), ("💦", "waterfall", "شلّال"), ("🌲", "forest", "غابة"), ("⛰️", "hills", "تلال"),
       ("🏞️", "lake", "بحيرة"), ("🏔️", "mountains", "جبال"), ("🌊", "river", "نهر")], title="landscapes", dur=22),
    SN("teacher", "وعن عجلون: فيها تلال وجبال عالية، وشلّال حلو بوادي الريّان، ومحميّة غابات عجلون فيها شجر وورد كثير.",
       [("There are hills and high mountains in Ajloun.", ["hills", "high", "mountains"], "في عجلون تلالٌ وجبالٌ عالية.", "⛰️"),
        ("There's a waterfall at Wadi al-Rayan.", ["waterfall"], "يوجدُ شلّالٌ في وادي الريّان.", "💦"),
        ("The Ajloun Forest Reserve has a lot of trees.", ["Forest"], "في محميّةِ غاباتِ عجلون أشجارٌ كثيرة.", "🌲")], dur=18),
    CH("teacher", "وبالآخر لعبة التخمين: ليان بتفكّر بمكان، وسامي بيسأل.",
       [("👦", "Has it got water?"), ("👧", "No, it hasn't.", True), ("👦", "Has it got trees?"),
        ("👧", "Yes, it has! It's bigger than a park.", True), ("👦", "Is it a forest?"), ("👧", "Yes, it is!", True)],
       title="Guess the place!", dur=20,
       stop=Q("It's got water. The water falls from high rocks. What is it?", ["a waterfall", "hills"], 0, id="g4en2-hamed-s4")),
    S("class", "teacher", "تعادل! الفريقين ربحوا. Welcome back, everyone!", p="teacher:cheer", cam="wide", card=("🏆", "a draw!")),
], practice=ep(fix=[('أهلاً من جديد! رجعنا للإنجليزي. شوف، في رسالة فيديو من حامد!', 'أهلاً من جديد! رجعنا للإنجليزي. اليوم منلعب لعبة صندوق الأسئلة!'), ('Hello from Hamed!', 'Welcome back!'), ('Hamed is in Ajloun.', 'Layan and Sami are in Ajloun.'), ("Hamed's aunt is painting the forests of Ajloun.", 'There are a lot of trees in the Ajloun forests.')],
    add=[
    bins("g4en2-hamed-p1", "Has it got water?", [("💧", "Yes, it has."), ("🪨", "No, it hasn't.")],
         [("🏞️", "a lake", 0), ("💦", "a waterfall", 0), ("🌊", "a river", 0), ("⛰️", "hills", 1), ("🏙️", "a city street", 1)]),
    fill("g4en2-hamed-p2", "I ___ like olives.", ["don't", "doesn't"], prompt="Choose the word."),
], drop=["g4en2-hamed-tf-1", "g4en2-hamed-tf-2", "g4en2-hamed-tf-3", "g4en2-hamed-tf-4"],
   qdrop=["g4en2-hamed-quiz-1", "g4en2-hamed-quiz-2", "g4en2-hamed-quiz-5"],
   qadd=[QZ("g4en2-hamed-qz6", "👩‍⚕️ She helps sick children at school. She's the …", ["school nurse", "headteacher"]), QT("g4en2-hamed-qz7", "A lake has got water.", True)]))


# ================================================================== unit 5
# ------------------------------------------------------------------ u5-01 hobbies: «معرضُ الهوايات»
# The school hobby fair: a table for each hobby. The twelve hobbies; play / go / build; what the children are doing
# at the tables; the interviews «What are your hobbies? When do you …?»; Dad's fishing at the weekend.
F(T + "u5-01-hobbies.json", "معرضُ الهوايات", [
    S("class", "teacher", "اليوم معرض الهوايات! كل طاولة فيها هواية، وبآخر اليوم كل واحد بيختار نادي.", p="teacher:point", cam="wide", card=("🎪", "the hobby fair")),
    W("teacher", "طاولات أوّل صف: go fishing صيد السمك، go sailing الإبحار، go windsurfing ركوب الأمواج بالشراع، play chess الشطرنج، play board games ألعاب اللوح، و play computer games ألعاب الكمبيوتر.",
      [("🎣", "go fishing", "صيدُ السمك"), ("⛵", "go sailing", "الإبحار"), ("🏄", "go windsurfing", "التزلّجُ الشراعيّ"), ("♟️", "play chess", "الشطرنج"),
       ("🎲", "play board games", "ألعابُ الطاولة"), ("🎮", "play computer games", "ألعابُ الحاسوب")], title="hobbies (1)", dur=22,
      stop=Q("🏄 What's the hobby?", ["go windsurfing", "play board games"], 0, id="g4en2-hb1-s1")),
    S("class", "boy", "أنا رايح عطاولة الروبوت! I want to build a robot!", p="boy:cheer"),
    W("teacher", "وثاني صف: build a robot نبني روبوت، dress up نلبس أزياء، knit نحيك بالصوف، sew نخيط، skip ننطّ الحبلة، و kick a ball نشوط الطابة.",
      [("🤖", "build a robot", "بناءُ روبوت"), ("👑", "dress up", "ارتداءُ الأزياء"), ("🧶", "knit", "الحياكة"), ("🪡", "sew", "الخياطة"),
       ("🪢", "skip", "نطُّ الحبل"), ("⚽", "kick a ball", "ركلُ الكرة")], title="hobbies (2)", dur=20),
    SORT("teacher", "انتبهوا للكلمة اللي قبل الهواية: مع الألعاب منقول play: play chess. ومع الهوايات اللي بنروح نعملها برّا منقول go: go fishing. ومع الروبوت منقول build.",
         [("🎲", "play"), ("🚶", "go"), ("🛠️", "build")],
         [("♟️", "chess", 0), ("🎣", "fishing", 1), ("🤖", "a robot", 2), ("🎮", "computer games", 0), ("⛵", "sailing", 1), ("🏰", "a sandcastle", 2)], dur=20,
         stop=Q("___ fishing", ["go", "play"], 0, id="g4en2-hb1-s2")),
    SN("teacher", "شوفوا شو عم يعملوا الولاد عالطاولات: He's kicking a ball. She's knitting a scarf. They're playing chess.",
       [("He's kicking a ball.", ["kicking"], "هو يركلُ الكرة.", "⚽"), ("She's knitting a scarf.", ["knitting"], "هي تحيكُ وشاحاً.", "🧶"),
        ("They're playing chess.", ["playing"], "هم يلعبون الشطرنج.", "♟️")], dur=18,
       stop=Q("🪢 What's he doing?", ["He's skipping.", "He's sewing."], 0, id="g4en2-hb1-s3")),
    S("class", "girl", "وأنا تعلّمت أحيك! I'm knitting a hat for Grandma!", p="girl:hold", card=("🧶", "knit")),
    CH("teacher", "المعلّمة عملت مقابلة مع الولاد: شو هواياتك؟ وإمتى بتعملها؟",
       [("👩‍🏫", "What are your hobbies, Sami?"), ("👦", "I like building robots and playing computer games.", True),
        ("👩‍🏫", "When do you build robots?"), ("👦", "I build robots on Saturdays.", True),
        ("👩‍🏫", "What are your hobbies, Layan?"), ("👧", "I like knitting and skipping.", True)], title="What are your hobbies?", dur=24,
       stop=Q("What are your hobbies?", ["I like playing chess.", "I'm a teacher."], 0, id="g4en2-hb1-s4")),
    S("home", "dad", "وأنا هوايتي؟ I go fishing at the weekend! مين جاي معي؟", p="dad:hold", cam="wide", card=("🎣", "at the weekend")),
    S("home", "boy", "أنا! وبعدين بكمّل الروبوت. My hobbies are fishing and building robots!", p="boy:cheer"),
], practice=ep(add=[
    order("g4en2-hb1-p1", "Make a sentence.", ["I", "like", "building", "robots."]),
    match("g4en2-hb1-p2", "Match.", [("🧶", "knit"), ("🪡", "sew"), ("🪢", "skip"), ("👑", "dress up")]),
], drop=["g4en2-hb1-tf-1", "g4en2-hb1-tf-2"]))


# ------------------------------------------------------------------ u5-02 story: «سلحفاةُ دبّين»
# An activity day in the Dibeen forest. The family plans (What shall we do first? I want to … I'd rather …); Sami
# climbs and breathes loudly and quickly (the heart and the air); Layan finds a tortoise on the path and a nest in a
# tree; Sami wants to take the tortoise home and Dad says: protect animals. The story in order.
F(T + "u5-02-story.json", "سلحفاةُ دبّين", [
    S("park", "dad", "وصلنا غابة دبّين! اليوم يوم أنشطة.", p="dad:point", cam="wide", card=("🌲", "activity day")),
    CH("dad", "بابا سأل: شو بدنا نعمل أوّل؟ وكل واحد قال شو بدّه، وشو بفضّل.",
       [("👨", "What shall we do first?"), ("👦", "I want to go climbing!", True), ("👧", "I'd rather skip. But I can go climbing, too.", True),
        ("👨", "OK, let's go climbing first!")], title="What shall we do first?", dur=18,
       stop=Q("«I'd rather skip» means:", ["I like skipping more.", "I can't skip."], 0, id="g4en2-hb2-s1")),
    S("park", "boy", "يلّا! أنا أسرع واحد بيطلع التلّة!", p="boy:cheer"),
    S("park", "boy", "هه… هه… ليش نفسي صار سريع وعالي هيك؟", p="boy:think", card=("💨", "breathing")),
    SN("teacher", "لمّا نتمرّن، قلبنا بيدقّ أسرع، وجسمنا بيحتاج هوا أكثر، فمنتنفّس أسرع وبصوت أعلى.",
       [("When I exercise, my heart goes faster.", ["faster."], "عندما أتمرّن، يدقُّ قلبي أسرع.", "❤️"),
        ("I need more air.", ["more", "air."], "أحتاجُ هواءً أكثر.", "🌬️"),
        ("So I breathe more quickly and more loudly.", ["quickly", "loudly."], "لذلك أتنفّسُ أسرعَ وبصوتٍ أعلى.", "💨")], dur=18, set="park",
       stop=Q("Why do we breathe quickly when we exercise?", ["We need more air.", "We are sleeping."], 0, id="g4en2-hb2-s2")),
    S("park", "girl", "سامي! وقّف! في سلحفاة عالطريق!", p="girl:point", card=("🐢", "a tortoise")),
    S("park", "boy", "بدّي آخدها عالبيت! بتصير إلي!", p="boy:hold"),
    S("park", "dad", "لا يا سامي. الغابة بيتها. Protect animals! منساعدها تقطع الطريق بس.", p="dad:point"),
    S("park", "girl", "وشوف فوق الشجرة: عصفورة رجعت لعشّها. A nest is a house for birds.", p="girl:point", card=("🪺", "a nest")),
    FORK("teacher", "كيف نحمي الحيوانات؟ منساعدها، ومنتفرّج على الأعشاش من بعيد، ومنرجّع زبالتنا معنا. وما منوخذ الحيوانات عالبيت، وما منلمس البيض، وما منولّع نار بالغابة.",
         "✅ Do", "❌ Don't",
         [("🐢", "help it cross the path"), ("🪺", "look at nests from far away"), ("🗑️", "take your rubbish home")],
         [("🏠", "take animals home"), ("🥚", "touch birds' eggs"), ("🔥", "make fires in the forest")], title="Protect animals", dur=22, set="park",
         stop=Q("You see a bird's nest. You …", ["look at it from far away", "take the eggs"], 0, id="g4en2-hb2-s3")),
    PATH("teacher", "وهيك صارت قصّتنا بالترتيب.",
         [("🗺️", "We plan our activities."), ("🧗", "Sami goes climbing."), ("🐢", "Layan finds a tortoise."), ("🤝", "We help it cross the path.")],
         title="the story in order", dur=14, set="park"),
    S("park", "dad", "شاطرين! اليوم حمينا الحيوانات. We protect animals.", p="dad:cheer", cam="wide", card=("💚", "Protect animals")),
], practice=ep(fix=[('فريق الاستكشاف بيخطّطوا ليوم أنشطة. يلّا نسمع القصّة.', 'العيلة رايحة على غابة دبّين بيوم أنشطة. يلّا نشوف القصّة.')],
    add=[
    order("g4en2-hb2-p1", "Put the story in order.", ["We plan our activities.", "Sami goes climbing.", "Layan finds a tortoise.", "We help it cross the path."]),
    tf("g4en2-hb2-p2", "We can take animals home from the forest.", False),
], drop=["g4en2-hb2-climb", "g4en2-hb2-breathe", "g4en2-hb2-bring", "g4en2-hb2-monster", "g4en2-hb2-order", "g4en2-hb2-word"],
   qdrop=["g4en2-hb2-quiz-1", "g4en2-hb2-quiz-2", "g4en2-hb2-quiz-4"],
   qadd=[QZ("g4en2-hb2-qz6", "What does Layan find on the path?", ["a tortoise", "a robot"]), QT("g4en2-hb2-qz7", "Dad says: take the tortoise home.", False)]))


# ------------------------------------------------------------------ u5-03 can / adverbs: «مسابقةُ المواهب»
# Rehearsal for the school talent show. can / can't and the questions; the adverbs of manner and how they are made
# (quick → quickly, easy → easily, good → well); Layan sings too quietly; where the adverb goes and «very».
F(T + "u5-03-can.json", "مسابقةُ المواهب", [
    S("class", "teacher", "بعد أسبوع مسابقة المواهب! كل واحد بيقول شو بيقدر يعمل.", p="teacher:point", cam="wide", card=("🎤", "the talent show")),
    SN("teacher", "can يعني بقدر، و can't يعني ما بقدر، وبعدها الفعل زي ما هو بدون s: I can sing. She can play chess.",
       [("I can sing.", ["can"], "أستطيعُ أن أغنّي.", "🎤"), ("I can't sew.", ["can't"], "لا أستطيعُ أن أخيط.", "🪡"),
        ("She can play chess.", ["can", "play"], "هي تستطيعُ لعبَ الشطرنج.", "♟️"),
        ("Can you skip? Yes, I can. / No, I can't.", ["Can", "can.", "can't."], "هل تستطيعُ نطَّ الحبل؟ نعم / لا.", "🪢")], dur=22,
       stop=Q("🐟 Can fish walk?", ["No, they can't.", "Yes, they can."], 0, id="g4en2-hb3-s1")),
    S("class", "boy", "I can kick a ball very high! شوفي يا مس!", p="boy:cheer", card=("⚽", "I can!")),
    W("teacher", "وكيف منعمل الشي؟ well منيح، badly مش منيح، loudly بصوت عالي، quietly بهدوء، quickly بسرعة، slowly ببطء، carefully بانتباه، و easily بسهولة.",
      [("👍", "well", "جيّداً"), ("👎", "badly", "بشكلٍ سيّئ"), ("📢", "loudly", "بصوتٍ عالٍ"), ("🤫", "quietly", "بهدوء"),
       ("⚡", "quickly", "بسرعة"), ("🐢", "slowly", "ببطء"), ("🧐", "carefully", "بحذر"), ("😊", "easily", "بسهولة")], title="how do we do it?", dur=24,
      stop=Q("🤫 The baby is sleeping. Speak …", ["quietly", "loudly"], 0, id="g4en2-hb3-s2")),
    VF("teacher", "كيف بنعملها؟ منزيد ly عالصفة: quick بتصير quickly. واللي بتخلص بـ y بتصير ily: easy بتصير easily. وانتبهوا: good بتصير well.",
       [("quick", "quickly", "⚡"), ("slow", "slowly", "🐢"), ("loud", "loudly", "📢"), ("quiet", "quietly", "🤫"), ("careful", "carefully", "🧐"),
        ("easy", "easily", "😊"), ("bad", "badly", "👎"), ("good", "well", "👍")], title="-ly", dur=22,
       stop=Q("careful → ?", ["carefully", "carefuly"], 0, id="g4en2-hb3-s3")),
    S("class", "girl", "أنا بدّي أغنّي، بس صوتي واطي. I sing quietly.", p="girl:think"),
    S("class", "teacher", "غنّي بصوت أعلى يا ليان! Sing loudly! You can sing very well!", p="teacher:cheer"),
    CH("teacher", "المعلّمة سألت الولاد عن مواهبهم.",
       [("👩‍🏫", "Can you draw well, Sami?"), ("👦", "No, I can't. I draw badly! But I can run very quickly.", True),
        ("👩‍🏫", "Can you sing well, Layan?"), ("👧", "Yes, I can! I can sing loudly now.", True)], title="Can you …?", dur=18,
       stop=Q("Can Sami draw well?", ["No, he can't.", "Yes, he can."], 0, id="g4en2-hb3-s4")),
    SN("teacher", "وين منحطّها؟ بعد الفعل: He runs quickly. وكلمة very قبلها لتقوّيها: very quickly.",
       [("He runs very quickly.", ["very", "quickly."], "هو يركضُ بسرعةٍ كبيرة.", "🏃"), ("She sings loudly.", ["loudly."], "هي تغنّي بصوتٍ عالٍ.", "🎤"),
        ("We all do things differently!", ["differently!"], "كلٌّ منّا يفعلُ الأشياءَ بطريقته!", "🌈")], dur=18,
       stop=Q("He paints very ___.", ["carefully", "careful"], 0, id="g4en2-hb3-s5")),
    S("class", "teacher", "بمسابقة المواهب: كل واحد فينا بيعرف يعمل شي منيح. Everyone can do something well!", p="teacher:point", cam="wide", card=("⭐", "We all do things differently!")),
], practice=ep(add=[
    match("g4en2-hb3-p1", "Match.", [("🐢", "slowly"), ("⚡", "quickly"), ("📢", "loudly"), ("🤫", "quietly")]),
    fill("g4en2-hb3-p2", "I can ___ very quickly.", ["run", "runs"], prompt="Choose the word."),
], drop=["g4en2-hb3-hamed", "g4en2-hb3-muna"]))


# ------------------------------------------------------------------ u5-04 ball games and a form: «يومُ التجربة»
# The sports club's open day. Football, handball and baseball and their rules; a volleyball rules poster with
# can / must / mustn't; «Do you want to …? Not really. I'd rather …»; the open-day activities; the form in capital
# letters; the /əʊ/ sound.
F(T + "u5-04-games.json", "يومُ التجربة", [
    S("street", "dad", "وصلنا النادي! اليوم يوم تجربة: بتجرّبوا رياضات وهوايات جديدة.", p="dad:point", cam="wide", card=("🏟️", "Open Day")),
    CARDS("teacher", "ألعاب الطابة: بكرة القدم بكل فريق 11 لاعب، بيشوطوا الطابة وبيسجّلوا أهداف، وبس حارس المرمى the goalkeeper بيقدر يمسكها بإيده. بكرة اليد منمسك الطابة ومنمرّرها بإيدينا ومنرميها بالهدف. وبالبيسبول منضرب الطابة بمضرب اسمه bat وبعدين منركض.",
          [("⚽", "football", "Kick the ball. Score goals!"), ("🤾", "handball", "Catch and pass with your hands."), ("⚾", "baseball", "Hit the ball with a bat. Then run!")],
          cols=3, title="ball games", dur=26, set="street",
          stop=Q("You hit the ball with a bat in …", ["baseball", "handball"], 0, id="g4en2-hb4-s1")),
    SN("teacher", "لوحة قوانين الكرة الطائرة: can يعني مسموح، must يعني لازم، و mustn't يعني ممنوع.",
       [("You can play it on the beach or in a sports hall.", ["can"], "يمكنُك أن تلعبَها على الشاطئِ أو في صالة.", "🏐"),
        ("You must hit the ball over the net.", ["must"], "يجبُ أن تضربَ الكرةَ فوقَ الشبكة.", "✋"),
        ("You mustn't catch the ball.", ["mustn't"], "يُمنعُ أن تُمسكَ الكرة.", "🚫")], title="volleyball rules", dur=20, set="street",
       stop=Q("In football, players must …", ["kick the ball", "catch the ball"], 0, id="g4en2-hb4-s2")),
    S("street", "boy", "ليان، يلّا نلعب فوتبول!", p="boy:cheer"),
    CH("teacher", "سامي سأل ليان إذا بدها تلعب، وكل واحد قال شو بيفضّل.",
       [("👦", "Do you want to play football, Layan?"), ("👧", "Not really. I'd rather go on the trampoline.", True),
        ("👦", "I can't jump very well. I'd rather go climbing!"), ("👧", "Good idea! Let's go climbing first!", True)], title="Do you want to …?", dur=20, set="street",
       stop=Q("Do you want to play chess?", ["Not really. I'd rather play football.", "Yes, I'm chess."], 0, id="g4en2-hb4-s3")),
    CARDS("teacher", "أنشطة يوم التجربة: الترامبولين بتنطّ عالي كثير، وحيط التسلّق لازم تلبس خوذة، والفنون اليدويّة بترسم أو بتحيك أو بتخيط، والسباقات بتركض بسرعة.",
          [("🤸", "trampolining", "Jump very high!"), ("🧗", "climbing wall", "You must wear a helmet."), ("🎨", "arts and crafts", "paint, knit or sew"), ("🏃", "races", "Run quickly!")],
          cols=4, title="Open Day activities", dur=20, set="street",
          stop=Q("Where can you jump very high?", ["on the trampoline", "in arts and crafts"], 0, id="g4en2-hb4-s4")),
    S("street", "girl", "لازم نعبّي استمارة، والمدرّب قال: اكتبوها بالأحرف الكبيرة.", p="girl:hold", card=("📝", "FORM")),
    SN("teacher", "بالاستمارة منكتب بالأحرف الكبيرة capital letters: الاسم الأوّل first name، واسم العيلة surname، ومين نتّصل فيه إذا صار شي emergency contact، والأنشطة.",
       [("FIRST NAME: LAYAN", ["LAYAN"], "الاسمُ الأوّل", "📝"), ("SURNAME: HADDAD", ["HADDAD"], "اسمُ العائلة", "👪"),
        ("EMERGENCY CONTACT: MY DAD", ["CONTACT:"], "مَن نتّصلُ به عند الطوارئ", "📞"), ("TAKING PART IN: CLIMBING, ARTS AND CRAFTS", ["CLIMBING,"], "الأنشطة", "🧗")],
       title="a form", dur=20, set="street",
       stop=Q("We fill in a form with …", ["capital letters", "small letters"], 0, id="g4en2-hb4-s5")),
    SORT("teacher", "وصوت أو الطويل: متل go، و boat، و coat، و rope، و phone. بس مش متل clock ولا dog.",
         [("🔊", "/əʊ/ (go)"), ("🔇", "not /əʊ/")],
         [("⛵", "boat", 0), ("⏰", "clock", 1), ("🧥", "coat", 0), ("🐶", "dog", 1), ("🪢", "rope", 0), ("📱", "phone", 0)], dur=18, set="street",
         stop=Q("Which word has the /əʊ/ sound?", ["phone", "dog"], 0, id="g4en2-hb4-s6")),
    S("street", "boy", "طلعت لآخر الحيط! I can climb very well now!", p="boy:cheer", cam="wide", card=("🧗", "climbing")),
], practice=ep(add=[
    match("g4en2-hb4-p1", "Match the game.", [("⚽ football", "kick the ball and score goals"), ("🤾 handball", "catch and pass with your hands"), ("⚾ baseball", "hit the ball with a bat")]),
    tf("g4en2-hb4-p2", "In football, every player can catch the ball.", False),
], drop=["g4en2-hb4-talal", "g4en2-hb4-contact"]))


# ================================================================== unit 6
# ------------------------------------------------------------------ u6-01 places in a town: «دليلٌ لإيميلي»
# Layan's pen-friend Emily (from term 1) is coming to Amman. The twins film a town tour for her: the twelve places;
# what you can do in each; Emily's questions «Where can I …? You can go to the …».
F(T + "u6-01-places.json", "دليلٌ لإيميلي", [
    S("street", "girl", "إيميلي صاحبتي من لندن جاية تزورنا! رح نصوّرلها فيديو عن مدينتنا.", p="girl:hold", cam="wide", card=("📱", "a video for Emily")),
    W("teacher", "أماكن بالمدينة: square ساحة، market سوق، museum متحف، hotel فندق، clothes shop محلّ أواعي، و zoo حديقة حيوانات.",
      [("🟦", "square", "ساحة"), ("🧺", "market", "سوق"), ("🏛️", "museum", "متحف"), ("🏨", "hotel", "فندق"), ("👕", "clothes shop", "محلُّ ملابس"), ("🦁", "zoo", "حديقةُ حيوان")],
      title="places (1)", dur=20, set="street",
      stop=Q("🦁 What's this place?", ["zoo", "hotel"], 0, id="g4en2-tw1-s1")),
    S("street", "boy", "وهاد الجسر! بصوّره من فوق! This is a bridge!", p="boy:point"),
    W("teacher", "وكمان: bridge جسر، restaurant مطعم، car park موقف سيّارات، shopping centre مول، bus stop موقف باص، و train station محطّة قطار.",
      [("🌉", "bridge", "جسر"), ("🍽️", "restaurant", "مطعم"), ("🅿️", "car park", "موقفُ سيّارات"), ("🛍️", "shopping centre", "مركزُ تسوّق"),
       ("🚏", "bus stop", "موقفُ حافلات"), ("🚉", "train station", "محطّةُ قطار")], title="places (2)", dur=20, set="street",
      stop=Q("🛍️ What's this place?", ["shopping centre", "bus stop"], 0, id="g4en2-tw1-s2")),
    SORT("teacher", "شو منعمل بكل مكان؟ بالسوق والمول منشتري، ومن موقف الباص ومحطّة القطار منسافر، وبالمتحف وحديقة الحيوانات منتفرّج.",
         [("🛒", "buy things"), ("🚌", "travel"), ("👀", "see things")],
         [("🧺", "market", 0), ("🚏", "bus stop", 1), ("🏛️", "museum", 2), ("🛍️", "shopping centre", 0), ("🚉", "train station", 1), ("🦁", "zoo", 2)], dur=18, set="street"),
    S("street", "dad", "وهاي ساحة البلد: the square. هون منقعد برّا ومنشرب شاي.", p="dad:point", card=("🟦", "the square")),
    CH("teacher", "إيميلي بعتت أسئلة، وليان جاوبتها: Where can I …? You can go to the …",
       [("👩", "Where can I buy a dress?"), ("👧", "You can go to the clothes shop.", True), ("👩", "Where can I see old things?"),
        ("👧", "You can go to the museum.", True), ("👩", "Where can I take the train?"), ("👧", "You can go to the train station.", True)],
       title="Where can I …?", dur=22, set="street",
       stop=Q("Where can I park my car?", ["You can go to the car park.", "You can go to the zoo."], 0, id="g4en2-tw1-s3")),
    SN("teacher", "السؤال: Where can I eat? والجواب: You can go to the restaurant. ولمّا بدّي شي: I want to sit outside. I can go to the square.",
       [("Where can I eat?", ["Where", "can", "I"], "أين يمكنني أن آكل؟", "❓"), ("You can go to the restaurant.", ["You", "can", "go", "to"], "يمكنُك الذهابُ إلى المطعم.", "🍽️"),
        ("I want to sit outside. I can go to the square.", ["can", "go"], "أريدُ الجلوسَ في الخارج. أستطيعُ الذهابَ إلى الساحة.", "🟦")], dur=18, set="street",
       stop=Q("I want to eat mansaf. I can go to the …", ["restaurant", "car park"], 0, id="g4en2-tw1-s4")),
    S("street", "girl", "خلص الفيديو! Emily, see you soon in Amman!", p="girl:cheer", cam="wide", card=("👋", "See you soon!")),
], practice=ep(add=[
    match("g4en2-tw1-p1", "Where can I …?", [("🛏️ sleep", "the hotel"), ("🚂 take the train", "the train station"), ("👕 buy clothes", "the clothes shop"), ("🦁 see animals", "the zoo")]),
    order("g4en2-tw1-p2", "Make a sentence.", ["You", "can", "go", "to", "the", "museum."]),
]))


# ------------------------------------------------------------------ u6-02 story: «مجسّمُ الحيّ»
# The class project: a model of the twins' neighbourhood 100 years ago. Sami wants to do it alone; at home the model
# falls down; Mum: big jobs need a team; the twins share the work; then and now on the model (ancient / modern);
# the story in order and how a good team works.
F(T + "u6-02-story.json", "مجسّمُ الحيّ", [
    S("class", "teacher", "مشروعنا: مجسّم لحيّنا قبل مية سنة. كل فريق بيشتغل مع بعض.", p="teacher:point", cam="wide", card=("🏘️", "our town 100 years ago")),
    S("class", "boy", "أنا بعمله لحالي! I can do it alone!", p="boy:cheer"),
    S("class", "girl", "سامي، الشغل كثير! خلّينا نشتغل سوا.", p="girl:point"),
    S("home", "boy", "يا ويلي! البيوت وقعت، والكرتون خلص، والوقت ما بكفّي!", p="boy:think", cam="wide", card=("😩", "Help!")),
    S("home", "mom", "شفت؟ الشغل الكبير بدّه فريق. Work together!", p="mom:point"),
    S("home", "girl", "خلّينا نقسم الشغل: أنا بعمل النهر والجسر، وإنت بتعمل البيوت والسوق.", p="girl:hold"),
    THEN("teacher", "شوفوا المجسّم: قبل مية سنة كان في نهر صغير، وبيوت حجر صغيرة، وجمال بالسوق. واليوم في جسر وشارع، وعمارات عالية، ومول. الشي القديم كثير اسمه ancient، والجديد اسمه modern.",
         "100 years ago", "now",
         [("🌊", "a small river"), ("🏠", "small stone houses"), ("🐪", "camels in the market")],
         [("🌉", "a bridge and a road"), ("🏢", "tall, modern buildings"), ("🛍️", "a shopping centre")], dur=22, set="home",
         stop=Q("Which is modern?", ["a shopping centre", "a small stone house"], 0, id="g4en2-tw2-s1")),
    S("class", "teacher", "المجسّم جاهز وحلو كثير! Well done! You worked together.", p="teacher:cheer", cam="wide", card=("🏆", "Work together!")),
    PATH("teacher", "قصّتنا بالترتيب.",
         [("🙋", "Sami wants to work alone."), ("😩", "The model falls down."), ("🤝", "Sami and Layan work together."), ("🏆", "The model is ready!")],
         title="the story in order", dur=14,
         stop=Q("What do we learn?", ["Work together.", "Work alone."], 0, id="g4en2-tw2-s2")),
    FORK("teacher", "كيف بنشتغل كفريق؟ منسمع لبعض، ومنقسم الشغل، ومنساعد بعض. وما منعمل كل شي لحالنا، وما منصرّخ عالفريق، وما منترك الشغل بالنص.",
         "✅ a good team", "❌ not a team",
         [("👂", "listen to your friends"), ("✂️", "share the jobs"), ("🙌", "help each other")],
         [("🙅", "do everything alone"), ("😠", "shout at your team"), ("🏃", "leave the work")], title="Work together", dur=20),
    S("class", "boy", "صح! سوا أحلى. Teamwork!", p="boy:cheer"),
], practice=ep(fix=[('Millie و Katy عم يعملوا مشروع اجتماعيّات عن مدينتهم. يلّا نسمع.', 'سامي وليان عم يعملوا مجسّم لحيّهم قبل مية سنة. يلّا نشوف.')],
    add=[
    order("g4en2-tw2-p1", "Put the story in order.", ["Sami wants to work alone.", "The model falls down.", "Sami and Layan work together.", "The model is ready!"]),
    tf("g4en2-tw2-p2", "Sami and Layan work together.", True),
], drop=["g4en2-tw2-project", "g4en2-tw2-library", "g4en2-tw2-modern", "g4en2-tw2-rivers", "g4en2-tw2-wall", "g4en2-tw2-order", "g4en2-tw2-tf-1", "g4en2-tw2-tf-2"],
   qdrop=["g4en2-tw2-quiz-1", "g4en2-tw2-quiz-2", "g4en2-tw2-quiz-3", "g4en2-tw2-quiz-4", "g4en2-tw2-quiz-5"],
   qadd=[QZ("g4en2-tw2-qz6", "What do Sami and Layan make?", ["a model of their town", "a robot"]), QZ("g4en2-tw2-qz7", "A shopping centre is …", ["modern", "ancient"]),
         QZ("g4en2-tw2-qz8", "100 years ago, there were small ___ houses.", ["stone", "plastic"]), QT("g4en2-tw2-qz9", "Big jobs are easier when we work together.", True)]))


# ------------------------------------------------------------------ u6-03 was / were: «لغزُ المفتاح»
# Mum's car key is lost: «Where were you yesterday?». was / were and their questions and short answers; wasn't /
# weren't; the key is found. Dad tells how the street was 40 years ago: the eight adjectives, there was / there were
# and «Was there …? Were there any …?».
F(T + "u6-03-was.json", "لغزُ المفتاح", [
    S("home", "mom", "مفتاح السيّارة ضايع! مين شافه؟ Where were you yesterday?", p="mom:think", cam="wide", card=("🔑", "the key")),
    SN("teacher", "عن الماضي: مع I و he و she و it منقول was. ومع you و we و they منقول were.",
       [("I was at the market yesterday.", ["was"], "كنتُ في السوقِ أمس.", "🧺"), ("Sami was at the park.", ["was"], "كان سامي في الحديقة.", "👦"),
        ("We were at the museum.", ["were"], "كنّا في المتحف.", "🏛️"), ("They were at home.", ["were"], "كانوا في البيت.", "🏠")], dur=20, set="home",
       stop=Q("They ___ at the park yesterday.", ["were", "was"], 0, id="g4en2-tw3-s1")),
    CH("teacher", "ماما سألت كل واحد: Were you …? والجواب القصير: Yes, I was. أو No, I wasn't.",
       [("👩", "Were you in the car yesterday, Sami?"), ("👦", "No, I wasn't. I was at football.", True),
        ("👩", "Were you in the car, Layan?"), ("👧", "Yes, I was! We were at the shopping centre.", True)], title="Were you …?", dur=20, set="home",
       stop=Q("Were you at school yesterday? ✅", ["Yes, I was.", "Yes, I were."], 0, id="g4en2-tw3-s2")),
    S("home", "girl", "تذكّرت! كنّا بالمول، والمفتاح كان بكيس الأواعي! It was in the bag!", p="girl:point", card=("🛍️", "in the bag!")),
    SN("teacher", "والنفي: wasn't و weren't. وسؤال وين: Where were you?",
       [("The key wasn't in the car.", ["wasn't"], "لم يكنِ المفتاحُ في السيّارة.", "🚗"), ("We weren't at home.", ["weren't"], "لم نكنْ في البيت.", "🏠"),
        ("Where were you yesterday morning?", ["Where", "were"], "أين كنتَ صباحَ أمس؟", "❓")], dur=16, set="home",
       stop=Q("She ___ at school. She was sick.", ["wasn't", "weren't"], 0, id="g4en2-tw3-s3")),
    S("home", "dad", "وأنا صغير، شارعنا كان غير كثير. Many years ago, it was very different!", p="dad:point", cam="wide"),
    W("teacher", "كلمات بتوصف الأماكن: noisy فيه إزعاج، quiet هادي، busy زحمة، safe آمن، cheap رخيص، expensive غالي، ancient قديم كثير، و modern حديث.",
      [("📢", "noisy", "صاخب"), ("🤫", "quiet", "هادئ"), ("🚦", "busy", "مزدحم"), ("🦺", "safe", "آمن"), ("💰", "cheap", "رخيص"), ("💎", "expensive", "غالٍ"),
       ("🏛️", "ancient", "قديمٌ جدّاً"), ("🏙️", "modern", "حديث")], title="describing places", dur=22, set="home",
      stop=Q("🚦 A lot of cars and people: the road is …", ["busy", "quiet"], 0, id="g4en2-tw3-s4")),
    THEN("dad", "قبل أربعين سنة: there was يعني كان في شي واحد، و there were يعني كان في أشياء كثيرة. كان في دكّانة صغيرة رخيصة، وشجر كثير، والشارع هادي وآمن. واليوم في مول كبير غالي، وسيّارات كثير، والشارع فيه إزعاج وزحمة.",
         "40 years ago", "now",
         [("🏪", "There was a small, cheap shop."), ("🌳", "There were a lot of trees."), ("🤫", "The street was quiet and safe.")],
         [("🏬", "There's a big, expensive shop."), ("🚗", "There are a lot of cars."), ("📢", "The street is noisy and busy.")], dur=24, set="home",
         stop=Q("There ___ a lot of trees.", ["were", "was"], 0, id="g4en2-tw3-s5")),
    SN("teacher", "والسؤال: Was there …? لشي واحد، و Were there any …? لأشياء كثيرة.",
       [("Was there a park? Yes, there was.", ["Was", "there", "was."], "هل كانت هناك حديقة؟ نعم.", "🌳"),
        ("Were there any cars? No, there weren't.", ["Were", "there", "weren't."], "هل كانت هناك سيّارات؟ لا.", "🚗")], dur=16, set="home",
       stop=Q("Was there a bus stop? ❌", ["No, there wasn't.", "No, there weren't."], 0, id="g4en2-tw3-s6")),
    S("home", "boy", "يعني شارعنا كان quiet؟ هلّق صار noisy كثير!", p="boy:cheer", card=("📢", "noisy!")),
], practice=ep(add=[
    bins("g4en2-tw3-p1", "was or were?", [("1️⃣", "was"), ("👥", "were")],
         [("👦", "Sami ___ at school.", 0), ("👨‍👩‍👧", "They ___ at the zoo.", 1), ("🐱", "The cat ___ in the garden.", 0), ("🧒", "We ___ at the park.", 1)]),
    fill("g4en2-tw3-p2", "There ___ any cars 200 years ago.", ["weren't", "wasn't"], prompt="Choose the word."),
]))


# ------------------------------------------------------------------ u6-04 historic buildings: «عرضُ البنايات»
# Presentations in class: the Colosseum, the Duke's Diwan and Queen Alia Airport; «What was it like? You should go
# and see it!»; writing about a town then and now with a comma between two adjectives; the /ɔɪ/ sound.
F(T + "u6-04-buildings.json", "عرضُ البنايات", [
    S("class", "teacher", "اليوم كل واحد بيعرض بناية تاريخيّة. والبناية التاريخيّة مش دايماً قديمة!", p="teacher:point", cam="wide", card=("🏛️", "historic buildings")),
    CARDS("girl", "الكولوسيوم بروما: مسرح قديم، مدوّر وكبير، عمره أكثر من ألفين سنة، وكان زمان فيه إزعاج كثير. ديوان الدوق بعمّان سنة 1924: مبني من حجر، كان أوّل مكتب بريد، بعدين صار فندق، وهلّق متحف. ومطار الملكة علياء: بناية حديثة كثير ومشغولة.",
          [("🏟️", "the Colosseum", "Rome: more than 2,000 years old"), ("🏛️", "the Duke's Diwan", "1924: post office, hotel, museum"),
           ("✈️", "Queen Alia Airport", "Amman: very modern and busy")], cols=3, title="historic buildings", dur=28,
          stop=Q("Which building is modern?", ["Queen Alia Airport", "the Colosseum"], 0, id="g4en2-tw4-s1")),
    S("class", "boy", "عن جد ديوان الدوق كان فندق؟ أنا زرته يوم الجمعة!", p="boy:think"),
    CH("teacher", "ليان سألت سامي عن زيارته: What was it like? وسامي نصحها تروح.",
       [("👦", "I was at the Duke's Diwan on Friday."), ("👧", "Really? What was it like?", True),
        ("👦", "It was quiet and very interesting. The tickets were cheap. You should go and see it!"), ("👧", "Good idea!", True)],
       title="What was it like?", dur=20,
       stop=Q("The park was beautiful. You say:", ["You should go and see it!", "You shouldn't go."], 0, id="g4en2-tw4-s2")),
    S("class", "girl", "وأنا كنت بالمول الجديد، بس كان busy كثير!", p="girl:point"),
    THEN("teacher", "ليان كتبت عن مدينتها: قبل مية سنة كان في خيل وعرباي، وبيوت حجر صغيرة، وما كان في ضو بالشوارع. واليوم في باصات وسيّارات، وعمارات حديثة عالية، وضو بكل شارع.",
         "100 years ago", "today",
         [("🐎", "There were horses and carts."), ("🏠", "There were small, stone houses."), ("🕯️", "There weren't any street lights.")],
         [("🚌", "There are buses and cars."), ("🏢", "There are tall, modern buildings."), ("💡", "There are lights in every street.")],
         title="my town then and now", dur=22),
    SN("teacher", "نصيحة بالكتابة: لمّا نحطّ صفتين ورا بعض، منحطّ بيناتهم فاصلة: a big, busy city.",
       [("Amman is a big, busy city.", ["big,", "busy"], "عمّانُ مدينةٌ كبيرةٌ مزدحمة.", "🏙️"), ("Our school is a new, modern building.", ["new,", "modern"], "مدرستُنا بنايةٌ جديدةٌ حديثة.", "🏫")],
       title="a comma between two adjectives", dur=16,
       stop=Q("Choose the correct one.", ["a big, busy city", "a big busy, city"], 0, id="g4en2-tw4-s3")),
    SORT("teacher", "وصوت أوي: boy، و toy، و coin، و oil. بس مش متل cow ولا boat.",
         [("🔊", "/ɔɪ/ (boy)"), ("🔇", "not /ɔɪ/")],
         [("👦", "boy", 0), ("🐄", "cow", 1), ("🪙", "coin", 0), ("🛢️", "oil", 0), ("⛵", "boat", 1), ("🧸", "toy", 0)], dur=16,
         stop=Q("Which word has the /ɔɪ/ sound?", ["toy", "cow"], 0, id="g4en2-tw4-s4")),
    S("class", "teacher", "عروض رائعة! البنايات بتحكيلنا تاريخنا.", p="teacher:cheer", cam="wide", card=("🏛️", "Our buildings tell our history.")),
], practice=ep(add=[
    match("g4en2-tw4-p1", "Match.", [("🏟️ the Colosseum", "an ancient theatre in Rome"), ("🏛️ the Duke's Diwan", "a museum in Amman"), ("✈️ Queen Alia Airport", "a modern, busy airport")]),
    fill("g4en2-tw4-p2", "It's a ___ city.", ["small, quiet", "small quiet,"], prompt="Choose the words."),
], drop=["g4en2-tw4-randa", "g4en2-tw4-camels", "g4en2-tw4-souk"]))


# ================================================================== unit 7
# ------------------------------------------------------------------ u7-01 historical finds: «صندوقُ جدّي»
# Dad finds Grandpa's old box for Layan's class museum: coins, a ring, a necklace, a clay jug, an iron key. The
# twelve words; materials and things you wear; «It's made of …»; the guessing game in the class museum.
F(T + "u7-01-finds.json", "صندوقُ جدّي", [
    S("home", "dad", "لقيت صندوق جدّكم القديم بالسدّة! شو في جوّاته؟", p="dad:hold", cam="wide", card=("📦", "Grandpa's box")),
    S("home", "girl", "شوفوا هالمصاري القديمة! وخاتم، وعقد! بدّي آخدهم لمتحف الصف.", p="girl:hold", card=("🪙", "coins")),
    W("teacher", "أشياء من الماضي: shield درع، helmet خوذة، ring خاتم، jewellery مجوهرات، necklace عقد، و coins عملات.",
      [("🛡️", "shield", "درع"), ("⛑️", "helmet", "خوذة"), ("💍", "ring", "خاتم"), ("💎", "jewellery", "مجوهرات"), ("📿", "necklace", "قلادة"), ("🪙", "coins", "عملات")],
      title="historical finds (1)", dur=20, set="home",
      stop=Q("💍 What's this?", ["a ring", "a shield"], 0, id="g4en2-hs1-s1")),
    W("teacher", "وكمان: jug إبريق، mosaic فسيفساء من حجار صغيرة ملوّنة، wall حيط أو سور، والمواد: stone حجر، iron حديد، و clay طين.",
      [("🏺", "jug", "إبريق"), ("🟫", "mosaic", "فسيفساء"), ("🧱", "wall", "سور"), ("🪨", "stone", "حجر"), ("⚙️", "iron", "حديد"), ("🟤", "clay", "طين")],
      title="historical finds (2)", dur=20, set="home"),
    SORT("teacher", "منقسمهم: المواد اللي منها بنعمل الأشياء: stone و iron و clay. والأشياء اللي منلبسها: helmet و ring و necklace.",
         [("🧱", "materials"), ("👕", "things you wear")],
         [("🪨", "stone", 0), ("⛑️", "helmet", 1), ("⚙️", "iron", 0), ("💍", "ring", 1), ("🟤", "clay", 0), ("📿", "necklace", 1)], dur=18, set="home",
         stop=Q("Which one do you wear?", ["a necklace", "clay"], 0, id="g4en2-hs1-s2")),
    SN("teacher", "ومن شو مصنوع؟ منقول: It's made of … الإبريق من طين، والمفتاح من حديد، والسور من حجر.",
       [("What's it made of?", ["made", "of?"], "مِمَّ هو مصنوع؟", "❓"), ("The jug is made of clay.", ["made", "of", "clay."], "الإبريقُ مصنوعٌ من الطين.", "🏺"),
        ("The key is made of iron.", ["made", "of", "iron."], "المفتاحُ مصنوعٌ من الحديد.", "🗝️"), ("The wall is made of stone.", ["made", "of", "stone."], "السورُ مصنوعٌ من الحجر.", "🧱")],
       dur=18, set="home",
       stop=Q("🏺 What's the jug made of?", ["It's made of clay.", "It's made of a ring."], 0, id="g4en2-hs1-s3")),
    S("class", "girl", "هاد متحف صفّنا! جبت صندوق جدّي. Look! It's made of iron!", p="girl:point", cam="wide", card=("🗝️", "an old iron key")),
    CH("teacher", "لعبة التخمين بمتحف الصف: واحد بيوصف، والثاني بيخمّن.",
       [("👧", "It's made of iron. You wear it on your head. What is it?"), ("👦", "Is it a helmet?", True), ("👧", "Yes, it is! Your turn."),
        ("👦", "It's made of small coloured stones. It's on the floor.", True), ("👧", "It's a mosaic!")], title="Guess what it is!", dur=22,
       stop=Q("Soldiers held it to stop arrows. What is it?", ["a shield", "a necklace"], 0, id="g4en2-hs1-s4")),
    S("class", "teacher", "متحف رائع! الأشياء القديمة بتحكيلنا عن الماضي.", p="teacher:cheer", card=("🏺", "Old things tell us about the past.")),
], practice=ep(add=[
    bins("g4en2-hs1-p1", "What's it made of?", [("🟤", "clay"), ("⚙️", "iron"), ("🪨", "stone")],
         [("🏺", "a jug", 0), ("🗝️", "a key", 1), ("🧱", "a wall", 2), ("⛑️", "a helmet", 1), ("🍶", "a pot", 0)]),
]))


# ------------------------------------------------------------------ u7-02 story: «سراجُ القلعة»
# A family visit to the Amman Citadel: Amman's old name, stone for houses and roads, clay for jugs and lamps. Sami
# climbs an old wall; Layan sees a piece of clay in the ground and stops Sami pulling it out; the guard says it is
# an ancient clay lamp. Be careful; the story in order.
F(T + "u7-02-story.json", "سراجُ القلعة", [
    S("road", "dad", "رايحين على جبل القلعة بعمّان. هون عاشوا ناس من آلاف السنين!", p="dad:point", cam="wide", card=("🏰", "the Amman Citadel")),
    CARDS("teacher", "زمان كان اسم عمّان فيلادلفيا Philadelphia. والناس استعملوا الحجر ليبنوا البيوت والطرق، واستعملوا الطين ليعملوا أباريق وسُرُج.",
          [("🏙️", "Philadelphia", "Amman's name in the past"), ("🪨", "stone", "to build houses and roads"), ("🟤", "clay", "to make jugs and lamps")],
          cols=3, title="people in the past", dur=20, set="road",
          stop=Q("People in the past used ___ to build houses.", ["stone", "plastic"], 0, id="g4en2-hs2-s1")),
    S("street", "boy", "بدّي أطلع عالسور العالي!", p="boy:cheer", cam="wide"),
    S("street", "dad", "سامي! انزل! Be careful! السور قديم كثير وممكن يوقع.", p="dad:point"),
    S("street", "girl", "بابا شوف! في شي طالع من التراب… قطعة طين!", p="girl:point", card=("🟤", "a piece of clay")),
    S("street", "boy", "خلّيني أشدّها!", p="boy:hold"),
    S("street", "girl", "لأ! Stop! We must be careful! منحكي للحارس.", p="girl:point"),
    FORK("teacher", "بالأماكن الأثريّة منتفرّج بانتباه، ومنحكي للحارس إذا لقينا إشي، ومنمشي على مهل. وما منتسلّق الأسوار القديمة، وما منشدّ الأشياء من الأرض، وما منركض جنب الحافّة.",
         "✅ careful", "❌ not careful",
         [("👀", "look carefully"), ("🗣️", "tell a guard"), ("🚶", "walk slowly")],
         [("🧗", "climb old walls"), ("✋", "pull things out of the ground"), ("🏃", "run near the edge")], title="Be careful", dur=22, set="street",
         stop=Q("You find an old thing in the ground. You …", ["tell a guard", "pull it out"], 0, id="g4en2-hs2-s2")),
    S("street", "dad", "الحارس قال: هاد سراج من الطين، عمره أكثر من ألفين سنة! It's a very exciting discovery!", p="dad:cheer", card=("🪔", "an ancient clay lamp")),
    PATH("teacher", "قصّتنا بالترتيب.",
         [("🏰", "We visit the Citadel."), ("🧗", "Sami climbs the wall."), ("🟤", "Layan finds a piece of clay."), ("🗣️", "They tell the guard."), ("🪔", "It's an ancient lamp!")],
         title="the story in order", dur=16, set="street"),
    S("road", "girl", "تعلّمنا اليوم: Be careful!", p="girl:cheer", card=("⚠️", "Be careful")),
], practice=ep(fix=[('فريق الاستكشاف كانوا بمتحف بعمّان. يلّا نسمع القصّة.', 'العيلة رايحة على جبل القلعة بعمّان. يلّا نشوف القصّة.')],
    add=[
    order("g4en2-hs2-p1", "Put the story in order.", ["We visit the Citadel.", "Sami climbs the wall.", "Layan finds a piece of clay.", "They tell the guard.", "It's an ancient lamp!"]),
    tf("g4en2-hs2-p2", "Sami pulls the lamp out of the ground.", False),
], drop=["g4en2-hs2-who", "g4en2-hs2-old", "g4en2-hs2-on", "g4en2-hs2-tf-1", "g4en2-hs2-tf-2", "g4en2-hs2-tf-3"],
   qdrop=["g4en2-hs2-quiz-2", "g4en2-hs2-quiz-3", "g4en2-hs2-quiz-4"],
   qadd=[QZ("g4en2-hs2-qz6", "What does Layan find?", ["a piece of clay", "a coin"]), QZ("g4en2-hs2-qz7", "Stop, Sami! You must be …", ["careful", "noisy"]),
         QT("g4en2-hs2-qz8", "The lamp is more than 2,000 years old.", True)]))


# ------------------------------------------------------------------ u7-03 past simple: «ورشةُ الفخّار»
# At dinner Mum asks about yesterday's pottery workshop. The past simple with -ed; the spelling (lived, stopped) and
# the three endings /d/ /t/ /ɪd/; people in the past and today; didn't and «Did …? When did …?».
F(T + "u7-03-past.json", "ورشةُ الفخّار", [
    S("home", "mom", "شو عملتوا مبارح بالرحلة؟", p="mom:point", cam="wide", card=("🏺", "yesterday")),
    S("home", "girl", "We visited a pottery workshop! زرنا مشغل فخّار، وعملنا أباريق من طين!", p="girl:cheer"),
    SN("teacher", "الماضي البسيط: للي صار وخلص، منزيد ed عالفعل: visit بتصير visited، و play بتصير played.",
       [("We visited a pottery workshop.", ["visited"], "زُرنا مشغلَ فخّار.", "🏺"), ("We walked to the river.", ["walked"], "مشينا إلى النهر.", "🚶"),
        ("I played with clay.", ["played"], "لعبتُ بالطين.", "🟤"), ("The workshop started at 9 o'clock.", ["started"], "بدأَ المشغلُ الساعةَ التاسعة.", "🕘")], dur=20, set="home",
       stop=Q("We ___ the museum last week.", ["visited", "visit"], 0, id="g4en2-hs3-s1")),
    VF("teacher", "انتبهوا للكتابة: live بتخلص بـ e، منزيد d بس: lived. و stop منكرّر الـ p: stopped. ولآخر الفعل ثلاث أصوات: d متل lived، و t متل worked، و id متل visited.",
       [("live", "lived", "🏠", "/d/"), ("arrive", "arrived", "🚌", "/d/"), ("use", "used", "✋", "/d/"), ("work", "worked", "💼", "/t/"),
        ("stop", "stopped", "🛑", "/t/"), ("visit", "visited", "🏛️", "/ɪd/"), ("start", "started", "🏁", "/ɪd/"), ("need", "needed", "🧰", "/ɪd/")],
       title="-ed", dur=26, set="home",
       stop=Q("Which verb ends with /t/?", ["worked", "needed"], 0, id="g4en2-hs3-s2")),
    S("home", "boy", "والمعلّم بالمشغل قال: People in the past used clay to make jugs.", p="boy:point"),
    THEN("teacher", "الناس زمان استعملوا أباريق طين، وعاشوا ببيوت حجر، ومشيوا كثير. وما استعملوا بلاستيك، وما كان عندهم سيّارات.",
         "in the past", "today",
         [("🏺", "They used clay jugs."), ("🏠", "They lived in stone houses."), ("🚶", "They walked a lot.")],
         [("🧴", "We use plastic bottles."), ("🏢", "We live in tall buildings."), ("🚗", "We use cars.")], dur=20, set="home",
         stop=Q("People in the past didn't ___ plastic.", ["use", "used"], 0, id="g4en2-hs3-s3")),
    SN("teacher", "بالنفي منقول didn't والفعل برجع لأصله بدون ed. وبالسؤال Did، والجواب Yes, we did أو No, we didn't.",
       [("They didn't use plastic.", ["didn't", "use"], "لم يستعملوا البلاستيك.", "🚫"), ("Sami didn't paint his jug.", ["didn't", "paint"], "لم يلوّنْ سامي إبريقَه.", "🏺"),
        ("Did you visit the museum? Yes, we did. / No, we didn't.", ["Did", "did.", "didn't."], "هل زرتمُ المتحف؟", "🏛️")], dur=20, set="home",
       stop=Q("Did you watch TV yesterday? ❌", ["No, I didn't.", "No, I don't."], 0, id="g4en2-hs3-s4")),
    CH("teacher", "ماما سألت أسئلة عن الرحلة.",
       [("👩", "Did you make a jug, Sami?"), ("👦", "Yes, I did! But I didn't paint it.", True),
        ("👩", "When did you arrive home?"), ("👧", "We arrived at 5 o'clock.", True)], title="Did you …?", dur=16, set="home",
       stop=Q("When did you arrive?", ["We arrived at 5 o'clock.", "We arrive at 5 o'clock."], 0, id="g4en2-hs3-s5")),
    S("home", "mom", "إبريق حلو كثير! بنحطّه عالرفّ.", p="mom:cheer", card=("🏺", "Sami's jug")),
], practice=ep(add=[
    fill("g4en2-hs3-p1", "We ___ to the park yesterday.", ["walked", "walk"], prompt="Choose the word."),
    order("g4en2-hs3-p2", "Make a sentence.", ["They", "didn't", "use", "plastic."]),
]))


# ------------------------------------------------------------------ u7-04 history of Jordan: «يوميّاتُ البتراء»
# A family trip to historic Jordan: the map; Petra, Qusayr Amra and the Amman Citadel; a children's dig workshop in
# Petra with advice (should / shouldn't); Layan's diary with adjectives.
F(T + "u7-04-jordan.json", "يوميّاتُ البتراء", [
    S("road", "dad", "رحلتنا بهالعطلة: أماكن تاريخيّة بالأردن!", p="dad:point", cam="wide", card=("🇯🇴", "historic Jordan")),
    I("teacher", "شوفوا الخريطة: البتراء بالجنوب، قصير عمرة بالصحرا شرق عمّان، وجبل القلعة بنص عمّان.", "jmap", set="road",
      pins=[pin(35.44, 30.33, "🌹", "Petra", c="#db2777", dx=40), pin(36.58, 31.80, "🏜️", "Qusayr Amra", c="#b45309", dx=40), pin(35.93, 31.95, "🏰", "the Amman Citadel", c="#2563eb", dx=-40, dy=-20)],
      dur=16),
    CARDS("teacher", "البتراء من أقدم مدن العالم، الناس نحتوا بناياتها بالصخر، ولونها أحمر وزهري، فاسمها المدينة الورديّة، وهي من عجائب الدنيا السبع الجديدة. قصير عمرة قصر من حجر بالصحرا، مشهور برسومات ملوّنة عالحيطان. وبجبل القلعة بتشوف إيد حجر كبيرة من تمثال قديم.",
          [("🌹", "Petra", "the Red Rose City"), ("🏜️", "Qusayr Amra", "colourful wall paintings"), ("✋", "the Amman Citadel", "a big stone hand")],
          cols=3, title="historic places in Jordan", dur=26, set="road",
          stop=Q("Where can you see colourful paintings on old walls?", ["Qusayr Amra", "Queen Alia Airport"], 0, id="g4en2-hs4-s1")),
    S("street", "girl", "وصلنا البتراء! الصخر أحمر وزهري. بدّي أكتب كل شي بدفتر يوميّاتي.", p="girl:cheer", cam="wide", card=("📔", "my diary")),
    S("street", "dad", "في ورشة تنقيب للأولاد! بدّكم تجرّبوا؟", p="dad:point"),
    CH("teacher", "سامي سأل عالمة الآثار: شو لازم أعمل؟ What should I do?",
       [("👦", "What should I do?"), ("🧑‍🔬", "You should wear old clothes. You should use a small brush.", True),
        ("👦", "Should I dig quickly?"), ("🧑‍🔬", "No, you shouldn't! You should dig slowly and carefully.", True)], title="What should I do?", dur=20, set="street",
       stop=Q("Should I run in the museum?", ["No, you shouldn't.", "Yes, you should run."], 0, id="g4en2-hs4-s2")),
    SN("teacher", "should يعني الأحسن تعمل، و shouldn't يعني الأحسن ما تعمل.",
       [("You should wear a hat in the sun.", ["should"], "عليكَ أن تلبسَ قبّعةً في الشمس.", "🧢"),
        ("You shouldn't touch old paintings.", ["shouldn't"], "لا ينبغي أن تلمسَ الرسوماتِ القديمة.", "🖼️"),
        ("Should I bring water? Yes, you should.", ["Should", "should."], "هل أُحضرُ ماءً؟ نعم.", "💧")], dur=18, set="street"),
    S("street", "boy", "لقيت قطعة فخّار صغيرة! Slowly and carefully!", p="boy:hold", card=("🏺", "a small piece")),
    SN("teacher", "دفتر يوميّات ليان: بتكتب اليوم، وشو عملت بالماضي، وبتستعمل صفات بتوصف شعورها، عشان كتابتها تصير أحلى.",
       [("Friday: Today we visited Petra. It was amazing!", ["visited", "amazing!"], "الجمعة: زُرنا البتراءَ اليوم. كانت مدهشة!", "📔"),
        ("The buildings were huge and beautiful.", ["huge", "beautiful."], "كانتِ البناياتُ ضخمةً وجميلة.", "🌹"),
        ("I was tired but very happy.", ["tired", "happy."], "كنتُ متعبةً لكن سعيدةً جدّاً.", "😊")], title="my diary", dur=20, set="street",
       stop=Q("In a diary, we use adjectives to …", ["show how we feel", "count numbers"], 0, id="g4en2-hs4-s3")),
    S("road", "girl", "My diary: Friday was the best day!", p="girl:cheer", card=("📔", "the best day!")),
], practice=ep(add=[
    match("g4en2-hs4-p1", "Match the place.", [("🌹 Petra", "the Red Rose City"), ("🏜️ Qusayr Amra", "paintings on the walls"), ("✋ the Amman Citadel", "a big stone hand")]),
    fill("g4en2-hs4-p2", "You ___ work slowly and carefully.", ["should", "shouldn't"], prompt="Choose the word."),
], drop=["g4en2-hs4-abbas", "g4en2-hs4-start", "g4en2-hs4-people", "g4en2-hs4-mazen"],
   qdrop=["g4en2-hs4-quiz-4"], qadd=[QZ("g4en2-hs4-qz6", "What does Layan write in?", ["her diary", "a map"])]))


# ================================================================== unit 8
# ------------------------------------------------------------------ u8-01 celebrations: «أسبوعُ الأفراح»
# A week of celebrations: the uncle's wedding invitation, the funfair on Saturday and the family gathering at
# Grandma's. The twelve words; «What's your favourite funfair ride? … at a family gathering?»; «Were you at …?».
F(T + "u8-01-celebrate.json", "أسبوعُ الأفراح", [
    S("home", "mom", "وصلتنا دعوة! عرس خالكم يوم الجمعة!", p="mom:hold", cam="wide", card=("💌", "an invitation")),
    W("teacher", "كلمات العرس والعزومة: invitation دعوة، wedding عرس، bride عروس، groom عريس، present هديّة، و family gathering لمّة العيلة.",
      [("💌", "invitation", "دعوة"), ("💒", "wedding", "عرس"), ("👰", "bride", "العروس"), ("🤵", "groom", "العريس"), ("🎁", "present", "هديّة"),
       ("👨‍👩‍👧‍👦", "family gathering", "اجتماعُ العائلة")], title="celebrations (1)", dur=20, set="home",
      stop=Q("🎁 What do we give at a wedding?", ["a present", "a rollercoaster"], 0, id="g4en2-cb1-s1")),
    S("home", "girl", "شو بدّي ألبس؟ وشو الهديّة اللي بدنا نجيبها؟", p="girl:think"),
    S("home", "dad", "وبعد العرس، يوم السبت: مدينة الملاهي! والأحد عزومة العيلة عند ستّكم.", p="dad:cheer"),
    W("teacher", "كلمات مدينة الملاهي والحفلات: funfair مدينة ملاهي، rollercoaster قطار الأفعى، big wheel الدولاب الكبير، costume زيّ تنكّري، candle شمعة، و games ألعاب.",
      [("🎠", "funfair", "مدينةُ ملاهٍ"), ("🎢", "rollercoaster", "قطارُ الأفعوانة"), ("🎡", "big wheel", "العجلةُ الدوّارة"), ("🦸", "costume", "زيٌّ تنكّريّ"),
       ("🕯️", "candle", "شمعة"), ("🎲", "games", "ألعاب")], title="celebrations (2)", dur=20, set="home",
      stop=Q("🕯️ We light it on a birthday cake.", ["a candle", "a costume"], 0, id="g4en2-cb1-s2")),
    S("street", "boy", "Rollercoaster! ووووووو!", p="boy:cheer", cam="wide", card=("🎢", "rollercoaster")),
    CH("teacher", "بالملاهي سامي وليان حكوا عن الألعاب اللي بيحبّوها.",
       [("👦", "What's your favourite funfair ride?"), ("👧", "My favourite ride is the big wheel. And you?", True), ("👦", "The rollercoaster! It's exciting!"),
        ("👧", "What's your favourite thing at a family gathering?", True), ("👦", "I like playing games with my cousins.")], title="What's your favourite …?", dur=20, set="street",
       stop=Q("What's your favourite funfair ride?", ["My favourite ride is the rollercoaster.", "My favourite ride is a candle."], 0, id="g4en2-cb1-s3")),
    S("home", "girl", "عزومة العيلة عند ستّي: ألعاب وأكل وكثير ولاد عم! I love family gatherings!", p="girl:cheer", cam="wide", card=("👨‍👩‍👧‍👦", "a family gathering")),
    SN("teacher", "وعن الماضي منسأل: Were you at a wedding last year? والجواب Yes, I was.",
       [("Were you at a wedding last year?", ["Were", "wedding"], "هل كنتَ في عرسٍ السنةَ الماضية؟", "💒"), ("Yes, I was. It was beautiful!", ["was."], "نعم، كنت. كان جميلاً!", "😊")], dur=14, set="home"),
], practice=ep(add=[
    order("g4en2-cb1-p1", "Make a sentence.", ["My", "favourite", "ride", "is", "the", "rollercoaster."]),
]))


# ------------------------------------------------------------------ u8-02 story: «ألبومُ ستّي»
# Mum's old photo album: Granny and Grandad's wedding long ago (Where / When did they get married?), a wedding then
# and now; Mum listened to Granny and still has her ring. Before a trip to the Dead Sea Granny says: take hats and
# water; Sami doesn't listen and feels sick in the sun. Listen to older people; the story in order.
F(T + "u8-02-story.json", "ألبومُ ستّي", [
    S("home", "mom", "لقيت ألبوم صور عرس ستّكم وسيدكم!", p="mom:hold", cam="wide", card=("📷", "an old photo album")),
    S("home", "girl", "Where did they get married? وين تجوّزوا؟", p="girl:point"),
    CH("mom", "ماما جاوبت أسئلة الولاد عن العرس القديم.",
       [("👧", "Where did Granny and Grandad get married?"), ("👩", "They got married in Salt, in a big stone house.", True),
        ("👧", "When did they get married?"), ("👩", "On the 12th of August, a long time ago.", True),
        ("👦", "Was there a funfair?"), ("👩", "No, there wasn't! But there was a lot of music.", True)], title="a wedding long ago", dur=24, set="home",
       stop=Q("Where did Granny and Grandad get married?", ["in Salt", "in Aqaba"], 0, id="g4en2-cb2-s1")),
    THEN("teacher", "العرس زمان: العروس لبست ثوب مطرّز طويل، والناس غنّوا ودبكوا بالحارة، وأكلوا منسف بالبيت. واليوم: العروس بتلبس فستان أبيض، وفي فرقة بصالة، وكيكة عرس كبيرة.",
         "a wedding long ago", "a wedding today",
         [("👗", "The bride wore a long, embroidered thobe."), ("🎶", "People sang and danced in the street."), ("🍲", "They ate mansaf at home.")],
         [("👰", "The bride wears a white dress."), ("🎤", "There's a band in a hall."), ("🍰", "There's a big wedding cake.")], dur=24, set="home",
         stop=Q("Long ago, the bride wore a …", ["thobe", "costume"], 0, id="g4en2-cb2-s2")),
    S("home", "mom", "ستّكم نصحتني: حطّي خاتمك بعلبته دايماً. سمعت كلامها، وهاد هو الخاتم لهلّق!", p="mom:hold", card=("💍", "Mum's ring")),
    S("home", "dad", "بكرة رحلة البحر الميت. ستّكم قالت: خذوا قبّعات ومي كثير.", p="dad:point"),
    S("home", "boy", "ما في داعي! أنا مش عطشان، والشمس مش قويّة.", p="boy:cheer"),
    S("road", "boy", "آه… راسي بوجعني من الشمس، وعطشان كثير!", p="boy:think", cam="wide", card=("☀️", "so hot!")),
    S("road", "girl", "أنا أخذت قبّعة ومي زيادة. Here you are, Sami.", p="girl:hold"),
    S("road", "boy", "ستّي كان معها حق. من اليوم: I listen to older people.", p="boy:think"),
    PATH("teacher", "قصّتنا بالترتيب.",
         [("📷", "Mum shows the old photos."), ("💍", "Mum tells us about her ring."), ("🧢", "Granny says: take hats and water."),
          ("☀️", "Sami doesn't listen and feels sick."), ("💧", "Layan gives him water.")], title="the story in order", dur=16, set="road",
         stop=Q("What do we learn?", ["Listen to older people.", "Don't take water."], 0, id="g4en2-cb2-s3")),
], practice=ep(fix=[('فريق الاستكشاف بيزوروا ستّهم وسيدهم. يلّا نسمع القصّة.', 'ماما لقيت ألبوم صور عرس ستّ وسيد الولاد. يلّا نشوف القصّة.')],
    add=[
    order("g4en2-cb2-p1", "Put the story in order.", ["Mum shows the old photos.", "Granny says: take hats and water.", "Sami doesn't listen and feels sick.", "Layan gives him water."]),
    tf("g4en2-cb2-p2", "Granny and Grandad got married in Salt.", True),
], drop=["g4en2-cb2-where", "g4en2-cb2-when", "g4en2-cb2-bo", "g4en2-cb2-gave", "g4en2-cb2-lost", "g4en2-cb2-jewels", "g4en2-cb2-order"],
   qdrop=["g4en2-cb2-quiz-1", "g4en2-cb2-quiz-2", "g4en2-cb2-quiz-3", "g4en2-cb2-quiz-4"],
   qadd=[QZ("g4en2-cb2-qz6", "Who gives Sami water?", ["Layan", "Mum"]), QZ("g4en2-cb2-qz7", "Mum listened to Granny. Where does she keep her ring?", ["in its box", "in the car"]),
         QT("g4en2-cb2-qz8", "Sami takes a hat and water.", False)]))


# ------------------------------------------------------------------ u8-03 irregular verbs, dates: «رسالةٌ لستّي»
# Layan records a voice message to Grandma about the weekend at the funfair: the irregular past verbs; «What did you
# …? Did …? Yes, I did.» and didn't; Sami's birthday: ordinal numbers and how we say and write dates.
F(T + "u8-03-irregular.json", "رسالةٌ لستّي", [
    S("home", "girl", "بدّي أبعث رسالة صوتيّة لستّي عن نهاية الأسبوع.", p="girl:hold", cam="wide", card=("🎙️", "a voice message")),
    VF("teacher", "في أفعال ماضيها مش ed، إلها شكل خاص لازم نحفظه: go بتصير went، eat بتصير ate، drink بتصير drank، see بتصير saw، have بتصير had، و give بتصير gave.",
       [("go", "went", "🚶"), ("eat", "ate", "🍿"), ("drink", "drank", "🥤"), ("see", "saw", "👀"), ("have", "had", "🎉"), ("give", "gave", "🎁")],
       title="irregular verbs (1)", dur=22, set="home",
       stop=Q("drink → ?", ["drank", "drinked"], 0, id="g4en2-cb3-s1")),
    VF("teacher", "وكمان: get بتصير got، lose بتصير lost، find بتصير found، run بتصير ran، do بتصير did، و wear بتصير wore.",
       [("get", "got", "📦"), ("lose", "lost", "🧢"), ("find", "found", "🔍"), ("run", "ran", "🏃"), ("do", "did", "✅"), ("wear", "wore", "👗")],
       title="irregular verbs (2)", dur=20, set="home",
       stop=Q("find → ?", ["found", "finded"], 0, id="g4en2-cb3-s2")),
    CH("teacher", "رسالة ليان لستّها.",
       [("👧", "Hi Granny! On Friday we went to the funfair."), ("👧", "We ate popcorn and drank lemonade."), ("👧", "Sami lost his cap on the big wheel! But Dad found it."),
        ("👵", "Wonderful! What did you see?", True), ("👧", "We saw a big parade with costumes!")], title="a message to Granny", dur=22, set="home",
       stop=Q("We ___ to the funfair on Friday.", ["went", "goed"], 0, id="g4en2-cb3-s3")),
    SN("teacher", "بالسؤال والنفي منستعمل did، والفعل برجع لأصله: What did you eat? I ate … و Did he wear a costume? No, he didn't.",
       [("What did you eat?", ["What", "did", "eat?"], "ماذا أكلت؟", "❓"), ("I ate popcorn.", ["ate"], "أكلتُ فشاراً.", "🍿"),
        ("Did Sami wear a costume? No, he didn't.", ["Did", "wear", "didn't."], "هل لبسَ سامي زيّاً؟ لا.", "🦸"), ("We didn't go home early.", ["didn't", "go"], "لم نعدْ إلى البيتِ مبكّراً.", "🏠")],
       dur=22, set="home",
       stop=Q("Did you see the parade? ✅", ["Yes, I did.", "Yes, I saw."], 0, id="g4en2-cb3-s4")),
    S("home", "boy", "وقولي لستّي: عيد ميلادي قرّب! My birthday is on the 12th of March!", p="boy:cheer", card=("🎂", "the 12th of March")),
    W("teacher", "الأعداد الترتيبيّة: first الأوّل، second الثاني، third الثالث، وبعدين بنزيد th: fourth، fifth، twelfth، twentieth، و twenty-first.",
      [("1st", "first", "الأوّل"), ("2nd", "second", "الثاني"), ("3rd", "third", "الثالث"), ("4th", "fourth", "الرابع"), ("5th", "fifth", "الخامس"),
       ("12th", "twelfth", "الثاني عشر"), ("20th", "twentieth", "العشرون"), ("21st", "twenty-first", "الحادي والعشرون")], title="ordinal numbers", dur=24, set="home",
      stop=Q("2nd = ?", ["second", "two"], 0, id="g4en2-cb3-s5")),
    SN("teacher", "التاريخ: بنسأل When's your birthday? ومنكتب 12th March، بس منقول the 12th of March.",
       [("When's your birthday?", ["When's"], "متى عيدُ ميلادك؟", "🎂"), ("My birthday is on the 12th of March.", ["the", "12th", "of"], "عيدُ ميلادي في الثاني عشرَ من آذار.", "🗓️"),
        ("We write 12th March. We say the 12th of March.", ["write", "say"], "نكتبُ ... ونقولُ ...", "✍️")], dur=18, set="home",
       stop=Q("21st = ?", ["twenty-first", "twenty-one"], 0, id="g4en2-cb3-s6")),
    S("home", "mom", "ستّكم ردّت: I'll come on the 12th of March with a big cake!", p="mom:cheer", cam="wide", card=("🎂", "Granny's reply")),
], practice=ep(add=[
    match("g4en2-cb3-p1", "Match the past.", [("find", "found"), ("run", "ran"), ("lose", "lost"), ("wear", "wore")]),
    order("g4en2-cb3-p2", "Make a sentence.", ["We", "went", "to", "the", "funfair."]),
]))


# ------------------------------------------------------------------ u8-04 festivals: «شنطةُ المهرجان»
# The Independence Day festival: festivals in Jordan and the world; Sami loses his bag («What's the matter? I can't
# find my … What's it like? When did you last see it?»); Layan's party invitation with am / pm and RSVP; the /aʊ/
# sound.
F(T + "u8-04-festivals.json", "شنطةُ المهرجان", [
    S("street", "dad", "اليوم 25 أيّار: عيد الاستقلال! البلد كلّها أعلام.", p="dad:point", cam="wide", card=("🇯🇴", "Independence Day")),
    CARDS("teacher", "عيد الاستقلال بالأردن 25 أيّار: منزيّن البيوت بالأعلام، وبتجتمع العيلة، ومناكل منسف، الأكلة الوطنيّة للأردن. عيد الفطر بعد رمضان: أواعي جديدة وكعك ومعمول. ومهرجان الفوانيس بالصين بشهر شباط: الناس بيكتبوا رسائل على فوانيس ورق، وبالليل بيضووها وبيطيّروها للسما.",
          [("🇯🇴", "Independence Day", "the 25th of May: flags, mansaf"), ("🍪", "Eid al-Fitr", "kaak and maamoul"),
           ("🏮", "the Lantern Festival", "China: lanterns in the sky")], cols=3, title="festivals", dur=28, set="street",
          stop=Q("When is the Lantern Festival?", ["in February", "on the 25th of May"], 0, id="g4en2-cb4-s1")),
    S("street", "boy", "شنطتي! وين شنطتي؟", p="boy:think", card=("🎒", "my bag?")),
    CH("teacher", "بابا ساعد سامي يدوّر عالشنطة.",
       [("👨", "What's the matter, Sami?"), ("👦", "I can't find my bag!", True), ("👨", "What's it like?"), ("👦", "It's green with a picture of a lion on it.", True),
        ("👨", "When did you last see it?"), ("👦", "I had it at the ice cream shop!", True)], title="I can't find my …", dur=22, set="street",
       stop=Q("What's it like?", ["It's green with a lion on it.", "I'm fine, thank you."], 0, id="g4en2-cb4-s2")),
    S("shop", "seller", "هاي الشنطة الخضرا إلك؟ There it is!", p="seller:point", cam="wide", card=("🎒", "There it is!")),
    S("shop", "boy", "Thanks for your help!", p="boy:cheer"),
    S("shop", "seller", "You're welcome!", p="seller:cheer"),
    SN("teacher", "ليان كتبت دعوة لحفلة: لمين، وشو المناسبة، وإمتى، ووين. والساعة منكتبها مع am للصبح و pm للمسا. و RSVP يعني please reply، رجاءً ردّ.",
       [("To: Emily", ["Emily"], "إلى: إيميلي", "💌"), ("Come to our Independence Day party!", ["Come"], "تعالي إلى حفلتِنا!", "🎉"),
        ("When: Thursday 25th May, 6 pm – 9 pm", ["pm"], "متى: الخميس ٢٥ أيّار، ٦ – ٩ مساءً", "🕕"), ("RSVP by 20th May", ["RSVP"], "رجاءً الردّ قبل ٢٠ أيّار", "📩")],
       title="an invitation", dur=22,
       stop=Q("6 pm is in the …", ["evening", "morning"], 0, id="g4en2-cb4-s3")),
    SORT("teacher", "وصوت آو: cow، و owl، و clown، و town. بس مش متل boat ولا snake.",
         [("🔊", "/aʊ/ (cow)"), ("🔇", "not /aʊ/")],
         [("🐄", "cow", 0), ("⛵", "boat", 1), ("🦉", "owl", 0), ("🤡", "clown", 0), ("🐍", "snake", 1), ("🏘️", "town", 0)], dur=16,
         stop=Q("Which word has the /aʊ/ sound?", ["owl", "snake"], 0, id="g4en2-cb4-s4")),
    S("street", "girl", "Happy Independence Day, Jordan!", p="girl:cheer", cam="wide", card=("🇯🇴", "Happy Independence Day!")),
], practice=ep(add=[
    match("g4en2-cb4-p1", "Match.", [("🇯🇴 Independence Day", "the 25th of May"), ("🏮 the Lantern Festival", "February, in China"), ("🍪 Eid al-Fitr", "kaak and maamoul")]),
    fill("g4en2-cb4-p2", "10 ___ = in the morning", ["am", "pm"], prompt="Choose the word."),
], drop=["g4en2-cb4-fawzi", "g4en2-cb4-forgot", "g4en2-cb4-grandma", "g4en2-cb4-imad"]))


# ================================================================== unit 9
# ------------------------------------------------------------------ u9-01 everyday verbs: «يومُ الثلج»
# A snow day: get dressed, put on, take off, invite, lose; Layan loses a glove and Sami finds it; the past forms;
# «When I got home, I …».
F(T + "u9-01-booster.json", "يومُ الثلج", [
    S("home", "mom", "ثلج! المدارس عطلة اليوم!", p="mom:cheer", cam="wide", card=("❄️", "a snow day")),
    W("teacher", "أفعال كل يوم: get dressed نلبس أواعينا، put on نلبس شي، take off نشلح، invite نعزم، و lose نضيّع.",
      [("👕", "get dressed", "يرتدي ملابسَه"), ("🧥", "put on", "يلبس"), ("👟", "take off", "يخلع"), ("💌", "invite", "يدعو"), ("❓", "lose", "يُضيّع")],
      title="everyday verbs", dur=18, set="home",
      stop=Q("🧥 It's cold! ___ your coat.", ["Put on", "Take off"], 0, id="g4en2-lb-s1")),
    S("home", "boy", "Get dressed quickly, Layan! بدّي أعمل رجل ثلج!", p="boy:cheer"),
    S("park", "girl", "إيدي بردانة! وين كفّي؟ I lost my glove!", p="girl:think", cam="wide", card=("🧤", "my glove?")),
    S("park", "boy", "هي هون بالثلج! I found it!", p="boy:hold"),
    VF("teacher", "الماضي: lose بتصير lost، take بتصير took، put بتضلّ put، get بتصير got، do بتصير did، و invite بتصير invited.",
       [("lose", "lost", "🧤"), ("take", "took", "👟"), ("put", "put", "🧥"), ("get", "got", "🏠"), ("do", "did", "✅"), ("invite", "invited", "💌")],
       title="the past", dur=20, set="park",
       stop=Q("take → ?", ["took", "taked"], 0, id="g4en2-lb-s2")),
    S("home", "dad", "شو رأيكم نعزم ولاد الجيران على شوربة سخنة؟ Let's invite them!", p="dad:point", cam="wide"),
    SN("teacher", "When I got home يعني لمّا وصلت البيت، وبعدها شو عملت بالماضي.",
       [("When I got home, I took off my boots.", ["When", "got", "home,", "took"], "عندما وصلتُ البيت، خلعتُ حذائي.", "🥾"),
        ("When I finished my soup, I watched TV.", ["When", "finished", "watched"], "عندما أنهيتُ حسائي، شاهدتُ التلفاز.", "🍲"),
        ("When we got cold, we went inside.", ["When", "got", "went"], "عندما بردنا، دخلنا.", "🥶")], dur=20, set="home",
       stop=Q("When I ___ home, I took off my coat.", ["got", "get"], 0, id="g4en2-lb-s3")),
    CH("teacher", "ماما سألت ليان عن يومها.",
       [("👩", "What did you do when you got home?"), ("👧", "When I got home, I took off my wet gloves and put on warm socks.", True)], dur=14, set="home"),
    S("home", "girl", "أحلى يوم ثلج!", p="girl:cheer", card=("☃️", "the best snow day!")),
], practice=ep(fix=[('أهلاً بنادي Bo! كم فعل يومي بتعرف تقوله بالإنجليزي؟', 'أهلاً! كم فعل يومي بتعرف تقوله بالإنجليزي؟ اليوم يوم ثلج!'), ("Bo's Learning Club", 'Language booster')],
    add=[
    order("g4en2-lb-p1", "Make a sentence.", ["When", "I", "got", "home,", "I", "did", "my", "homework."]),
    match("g4en2-lb-p2", "Match.", [("🧥", "put on"), ("👟", "take off"), ("💌", "invite"), ("👕", "get dressed")]),
]))


# ------------------------------------------------------------------ u9-02 transport long ago: «متحفُ السيّارات»
# A visit to the Royal Automobile Museum in Amman: the six transport words; transport 100 years ago and today; the
# old motorbike and the steam trains of the Hejaz Railway; why roads weren't safe; which old vehicle we'd like to
# drive and why.
F(T + "u9-02-transport.json", "متحفُ السيّارات", [
    S("road", "dad", "رايحين على متحف السيّارات الملكي بعمّان!", p="dad:point", cam="wide", card=("🚗", "the Royal Automobile Museum")),
    W("teacher", "كلمات المواصلات: ox and cart ثور وعربة، steam train قطار بخاري، road crossing ممرّ مشاة، traffic lights إشارة ضوئيّة، camel caravan قافلة جمال، و motorbike موتور.",
      [("🐂", "ox and cart", "ثورٌ وعربة"), ("🚂", "steam train", "قطارٌ بخاريّ"), ("🚸", "road crossing", "ممرُّ مشاة"), ("🚦", "traffic lights", "إشارةٌ ضوئيّة"),
       ("🐪", "camel caravan", "قافلةُ جمال"), ("🏍️", "motorbike", "درّاجةٌ ناريّة")], title="transport", dur=22, set="road",
      stop=Q("🚦 What are these?", ["traffic lights", "a steam train"], 0, id="g4en2-tr-s1")),
    THEN("teacher", "قبل مية سنة: ناس كثير سافروا بقوافل الجمال، والجمال كانت بطيئة. وبعضهم استعمل ثور وعربة. والقطار البخاري كان صوته عالي ووسخ. والسيّارات كانت كبيرة وغالية كثير. واليوم في باصات وسيّارات سريعة، وإشارات وممرّات مشاة، وقطارات سريعة ونضيفة.",
         "100 years ago", "today",
         [("🐪", "Many people used camel caravans. Camels were slow."), ("🐂", "Some people used an ox and cart."), ("🚂", "Steam trains were loud and dirty."),
          ("🚗", "Cars were big and very expensive.")],
         [("🚌", "We use buses and fast cars."), ("🚦", "There are traffic lights and road crossings."), ("🚄", "Trains are fast and clean.")], dur=28, set="road",
         stop=Q("100 years ago, cars were …", ["expensive", "cheap"], 0, id="g4en2-tr-s2")),
    S("street", "boy", "شوفوا هالموتور القديم! A very old motorbike!", p="boy:point", cam="wide", card=("🏍️", "an old motorbike")),
    S("street", "dad", "والقطار البخاري كان يمشي على سكّة حديد الحجاز. The Hejaz Railway!", p="dad:point", card=("🚂", "the Hejaz Railway")),
    SN("teacher", "ليش الطرق ما كانت آمنة قبل مية سنة؟ لأنّه ما كان في إشارات ولا ممرّات مشاة. واليوم الطرق أأمن.",
       [("Roads weren't safe 100 years ago.", ["weren't", "safe"], "لم تكنِ الطرقُ آمنةً قبلَ مئةِ سنة.", "⚠️"),
        ("There were no traffic lights and no road crossings.", ["no"], "لم تكن هناك إشاراتٌ ولا ممرّاتُ مشاة.", "🚦"),
        ("Now roads are safer.", ["safer."], "الطرقُ الآن أكثرُ أماناً.", "✅")], dur=18, set="street",
       stop=Q("Why weren't roads safe?", ["There were no traffic lights.", "There were a lot of road crossings."], 0, id="g4en2-tr-s3")),
    CH("teacher", "ليان سألت سامي: أيّ مركبة قديمة بتحبّ تسوق؟ ولازم نقول ليش because.",
       [("👧", "Which old vehicle would you like to drive?"), ("👦", "I'd like to drive a steam train because it's exciting!", True),
        ("👧", "I'd like to ride a camel. It's slow, but it's fun!")], title="Which old vehicle?", dur=18, set="street",
       stop=Q("Which old vehicle would you like to drive?", ["I'd like to drive an old car because it's beautiful.", "I'd like a car beautiful."], 0, id="g4en2-tr-s4")),
    S("road", "girl", "بالمرّة الجاية بدّي أركب القطار البخاري!", p="girl:cheer", card=("🚂", "next time!")),
], practice=ep(add=[
    tf("g4en2-tr-p1", "100 years ago, there were traffic lights on every road.", False),
]))


# ------------------------------------------------------------------ u9-03 special days: «إذاعةُ الصباح»
# The school morning radio: three children present three days. World Wildlife Day (Wadi Rum's lizards and birds,
# endangered animals); Eid al-Adha (prayers, «Eid Mubarak», being kind and helpful); International Literacy Day.
F(T + "u9-03-festivals.json", "إذاعةُ الصباح", [
    S("class", "teacher", "إذاعة الصباح اليوم عن ثلاث أيّام مميّزة. مين بيبلّش؟", p="teacher:point", cam="wide", card=("📻", "school radio")),
    CARDS("teacher", "الأيّام الثلاثة: World Wildlife Day يوم الحياة البرّيّة 3 آذار، وعيد الأضحى 10 ذو الحجّة، و International Literacy Day اليوم العالمي لمحو الأمّيّة 8 أيلول.",
          [("🐆", "World Wildlife Day", "the 3rd of March"), ("🕌", "Eid al-Adha", "the 10th of Dhū al-Hijjah"), ("📚", "International Literacy Day", "the 8th of September")],
          cols=3, title="three special days", dur=18),
    S("class", "girl", "أنا عن World Wildlife Day: منحتفل بالحيوانات البرّيّة بكل العالم.", p="girl:hold"),
    SN("teacher", "بوادي رم في أنواع كثيرة من السحالي والطيور. وفي حيوانات مهدّدة بالانقراض endangered: يعني ما ضل منها كثير بالبرّيّة، متل المها العربي.",
       [("We celebrate wild animals on the 3rd of March.", ["3rd", "March."], "نحتفلُ بالحيواناتِ البرّيّة في الثالثِ من آذار.", "🐆"),
        ("In Wadi Rum, you can see a lot of lizards and birds.", ["lizards", "birds."], "في وادي رم ترى سحالي وطيوراً كثيرة.", "🦎"),
        ("Some animals are endangered: there aren't many of them left.", ["endangered:"], "بعضُ الحيواناتِ مهدّدةٌ بالانقراض.", "🦌")], dur=22,
       stop=Q("You can see a lot of lizards and birds in …", ["Wadi Rum", "the library"], 0, id="g4en2-fs-s1")),
    S("class", "boy", "وأنا عن عيد الأضحى: منلبس أواعي حلوة، ومنروح نصلّي صلاة العيد بالمسجد، ومنقول لأصحابنا Eid Mubarak!", p="boy:cheer", card=("🌙", "Eid Mubarak!")),
    CARDS("teacher", "بالعيد منفكّر كيف نكون لطيفين ومساعدين: منشارك الأكل مع المحتاجين، ومنعطي هدايا، ومنزور الكبار، ومنزيّن البيت.",
          [("🍲", "share food with people in need"), ("🎁", "give presents"), ("👵", "visit older people"), ("🎉", "put up decorations")],
          cols=4, title="Eid al-Adha: be kind and helpful", dur=18,
          stop=Q("How can you be kind at Eid?", ["share food with people in need", "shout at your friends"], 0, id="g4en2-fs-s2")),
    S("class", "girl", "وآخر يوم: International Literacy Day، 8 أيلول.", p="girl:point"),
    SN("teacher", "يوم محو الأمّيّة: منتذكّر قدّيش مهمّ نقرأ ونكتب، ومنجيب قصصنا المفضّلة عالمدرسة، ومنكتب قصص وأشعار.",
       [("International Literacy Day is on the 8th of September.", ["8th", "September."], "اليومُ العالميُّ لمحوِ الأمّيّة في الثامنِ من أيلول.", "📚"),
        ("It's important to read and write.", ["read", "write."], "من المهمِّ أن نقرأَ ونكتب.", "✍️"),
        ("We bring our favourite books to school.", ["favourite", "books"], "نُحضرُ كتبَنا المفضّلةَ إلى المدرسة.", "📖")], dur=20,
       stop=Q("What's your favourite story?", ["My favourite story is about a brave cat.", "My favourite story is a library."], 0, id="g4en2-fs-s3")),
    S("class", "teacher", "إذاعة رائعة! Happy special days, everyone!", p="teacher:cheer", cam="wide", card=("📻", "Well done!")),
], practice=ep(add=[
    match("g4en2-fs-p1", "Match the day and the date.", [("🐆 World Wildlife Day", "the 3rd of March"), ("🕌 Eid al-Adha", "the 10th of Dhū al-Hijjah"), ("📚 International Literacy Day", "the 8th of September")]),
], drop=["g4en2-fs-eidfood", "g4en2-fs-author"]))
