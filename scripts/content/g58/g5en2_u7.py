"""Grade 5 English (Jordan Team Together), semester 2 · Unit 7 «Curtain up!» (Pupil's Book pp 32–41).
1 Vocabulary: the theatre (stage, curtain, audience, cast, director, costumes, backstage, lighting, props, scenery, cheer, act); definitions; chain game.
2 Story (retold with QAIRA's crew): the school play, the lost costume and the falling scenery; values: I work well together with my friends.
3 Grammar: the present perfect (have / has + past participle) for experiences; regular and irregular past participles.
4 Vocabulary and grammar: entertainment (musical, puppet show, concert, festival, classical music, country music, comic, poem); Have you ever …? Has she ever …?
5 Culture: famous theatres (Broadway's Majestic Theatre; the Roman Theatre in Amman; the Haya Cultural Centre) + poster project · English in action: describing clothes (too long / too small; Try on …) · pronunciation: -ful.
6 Skills: a play script with stage directions (reading); a playwright's day (listening); what happens next? (speaking); write the ending of the play."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from en import *

PH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../../public/lessons/photos")
has = lambda n: os.path.exists(os.path.join(PH, n + ".jpg"))
pic = lambda n, alt: n if has(n) else alt

B = Book(5, "english", 2, lang="en")
B.unit(7, "Curtain up!")

TH = [("🎭", "stage", "خشبةُ المسرح"), ("🟥", "curtain", "الستارة"), ("👥", "audience", "الجمهور"), ("🧑‍🤝‍🧑", "cast", "طاقمُ الممثّلين"), ("🎬", "director", "المخرج"), ("👗", "costumes", "الأزياء"),
      ("🚪", "backstage", "خلفَ الكواليس"), ("💡", "lighting", "الإضاءة"), ("🎩", "props", "أدواتُ العرض"), ("🏰", "scenery", "الديكور"), ("👏", "cheer", "يهتف"), ("🎭", "act", "يمثّل")]

# ------------------------------------------------------------------------------------------------ 1
L = B.lesson(1, "u7-01-theatre", "Vocabulary: the theatre", "32–33",
             "Unit opener: How many theatre words do you know? What doesn't belong in the picture?; listen, point and repeat: stage, curtain, audience, cast, director, costumes, backstage, lighting, props, scenery, cheer, act; look for the words in the big picture (which word is missing?); write the words: the people who are watching the show (the audience), the place which is at the back of the stage (backstage), the people who are acting in the show (the cast), the person who tells the actors what to do (the director), the pictures at the back of the stage (the scenery); game: each person adds a new word (I went to the theatre, and I saw the audience, the director and the cast).",
             ["Names twelve theatre words", "Matches definitions with who / which", "Plays a chain game with theatre words"])
L.big("خلفَ كلِّ عرضٍ مسرحيٍّ مدّتُه ساعة، أسابيعُ من العمل: ممثّلون، ومخرج، وأزياء، وإضاءة، وديكور. من يفعلُ ماذا؟", "roman-theatre")
L.trial("Try first:", [QC("The people who watch the show are the …", ["audience", "cast", "director"], 0)])
L.film("At the theatre", [
    H("الوحدةُ السابعة: ارفعوا الستارة! نبدأُ بكلماتِ المسرح.", "Curtain up!", kick="Unit 7", sub="The theatre"),
    TALE("الليلةَ عرضُ المدرسة. ترتفعُ الستارة، ويصفّقُ الجمهور: The audience cheer!",
         "stage", [("🎭", 700, 380, "pop", 1.3), ("💡", 450, 200, "glow", 0.8), ("💡", 1150, 200, "glow", 0.8), ("👏", 800, 600, "bounce", 1.0)], cap="Curtain up!"),
    WORDS("نستمعُ ونكرّرُ اثنتي عشرةَ كلمة.", TH, title="The theatre"),
    SENT("نعرّفُ الكلمات: who للأشخاص، أمّا which فللأماكنِ والأشياء.",
         [("The audience: the people who are watching the show.", ["who"], "الجمهور", "👥"), ("Backstage: the place which is at the back of the stage.", ["which"], "الكواليس", "🚪"), ("The director: the person who tells the actors what to do.", ["who"], "المخرج", "🎬")], title="Definitions",
         stop=QC("The people who are acting in the show are the …", ["cast", "audience", "scenery"], 0)),
    SL("والديكور: الصورُ الكبيرةُ في خلفيّةِ الخشبة.", ["The scenery: the pictures at the back of the stage.", "Props: things the actors use, like a crown or a sword."], "More words"),
    CHAT("لعبة: كلُّ لاعبٍ يضيفُ كلمة.",
         [("👧", "I went to the theatre, and I saw the audience."), ("👦", "… the audience and the director.", True), ("👧", "… the audience, the director and the cast!")], title="Add a word"),
])
L.life("أوّل بروفة", [
    S("class", "teacher", "I'm the director today. Cast, please go on the stage!", card=("🎬", "the director")),
    S("class", "girl", "Where are the costumes?", card=("👗", "costumes")),
    S("class", "boy", "They're backstage, next to the props.", card=("🚪", "backstage")),
    S("class", "teacher", "Lighting, please! … Perfect. Let's act!", stop=QC("Where are the costumes?", ["backstage", "in the audience", "on the stage"], 0)),
    CAREER("teacher", "مين بيصمّم الإضاءة بالمسرح؟ مهندس الإضاءة: Lights on the stage, please!", "roman-theatre", "مهندسُ الإضاءة"),
])
L.level(1, [
    QM("Match.", [(e, w) for e, w, m in TH[:6]]),
    QM("Match.", [(e, w) for e, w, m in TH[6:]]),
])
L.level(2, [
    "Write the words.",
    QC("The people who are watching the show.", ["the audience", "the cast", "the props"], 0),
    QC("The place which is at the back of the stage.", ["backstage", "the curtain", "the lighting"], 0),
    QC("The people who are acting in the show.", ["the cast", "the audience", "the director"], 0),
    QC("The person who tells the actors what to do.", ["the director", "the audience", "the cast"], 0),
    QC("The pictures at the back of the stage.", ["the scenery", "the costumes", "the props"], 0),
    QSAY("Play the chain game. Say it:", [("🎭", "I went to the theatre, and I saw the audience."), ("🎬", "I saw the audience and the director.")]),
])
L.level(3, [
    QWRITE("Write definitions for three theatre words. Use who or which.", ["The … is the person who …", "… the thing which …"], min=20, checks=[("who / which", r"\b(who|which)\b", 2)],
           model="Costumes are the clothes which actors wear in a show. The director is the person who tells the actors what to do. The curtain is the thing which opens at the start of the show."),
])
L.quiz([QC("The audience ___ at the end of the show.", ["cheer", "act", "direct"], 0), QC("The lights on the stage = …", ["lighting", "scenery", "props"], 0), QC("A crown in a play is a …", ["prop", "director", "stage"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 2
L = B.lesson(2, "u7-02-story-school-play", "Story: the school play", "34–35",
             "Before you read: can you find any props?; listen and read (retold with QAIRA's crew): the school play is Alice's Adventures in Wonderland, a famous book by Lewis Carroll (It's about a girl called Alice who follows a white rabbit into an amazing land); I've read the book. I haven't read the book.; Have you seen Alice's costume? It's a blue and white dress. I've seen a blue and white dress somewhere… but where?; an accident with the scenery; We can't hold it! It's too heavy! We need something big to push against the scenery! What about those steps over there? They're too heavy!; the teacher helps (Stay there. I can help.); Don't worry, I'll repair the scenery now; there are three pieces of scenery: which one belongs with the play?; after you read: circle the correct answer; act out; values: I work well together with my friends.",
             ["Understands a story with the present perfect (I've read / I haven't read / Have you seen …?)", "Answers questions about the story", "Values: works well together with friends"])
L.big("قبلَ العرضِ بساعة: فستانُ البطلةِ مفقود، وقطعةٌ ضخمةٌ من الديكورِ تكادُ تسقطُ على الخشبة! هل ينقذُ الفريقُ المسرحيّة؟", None, emoji="🎭")
L.trial("Try first:", [QC("Have you seen my costume? — Yes, I ___.", ["have", "do", "am"], 0)])
L.film("The school play", [
    H("قصّةُ الوحدة: مسرحيّةُ المدرسة.", "The school play", kick="Story", sub="Unit 7"),
    CHAT("سلمى وعمر يتحدّثانِ عن المسرحيّة: «مغامراتُ أليس في بلادِ العجائب».",
         [("👦", "What's the play called?"), ("👧", "Alice's Adventures in Wonderland. I've read the book!", True), ("👦", "I haven't read the book. What's it about?"), ("👧", "A girl who follows a white rabbit into an amazing land.", True)], title="What's the play called?"),
    CHAT("لكنّ فستانَ أليس مفقود!",
         [("👧", "Laith, have you seen Alice's costume? It's a blue and white dress."), ("🧒", "Yes, I have! I've seen a blue and white dress somewhere… but where?", True)], title="The lost costume",
         stop=QC("What colour is Alice's dress?", ["blue and white", "black and white", "green and white"], 0)),
    TALE("يحملُ ليثُ سلّماً ليبحثَ في الأعلى، فيصطدمُ بالديكورِ ويثقبُه، فتميلُ القطعةُ الكبيرة!",
         "stage", [("🪜", 600, 460, "shake", 1.2), ("🏰", 900, 380, "shake", 1.6), ("💥", 800, 300, "pop", 0.8)], cap="Help!"),
    CHAT("الأصدقاءُ يحاولون إمساكَها.",
         [("👦", "We can't hold it! It's too heavy!"), ("👧", "We need something big to push against the scenery!", True), ("👦", "What about those steps over there?"), ("🧒", "They're too heavy! I can't move them!", True)], title="Too heavy!"),
    TALE("تأتي الأستاذةُ رنا بصندوقٍ كبيرٍ وتسندُ به الديكور: Stay there. I can help.",
         "stage", [("👩‍🏫", 600, 480, "walk", 1.2), ("📦", 850, 540, "pop", 1.1), ("🏰", 1050, 380, "pop", 1.4)], cap="Phew! Thanks, Ms Rana!",
         stop=QC("What does Ms Rana use to stop the scenery from falling?", ["a big box", "some steps", "some costumes"], 0)),
    SL("ثمّ توزّعُ المهامّ، فكلٌّ يعملُ مع الفريق.", ["Don't worry, I'll repair the scenery now.", "Omar, you can help me.", "Salma and Laith, bring the other scenery from backstage."], "Well done, kids!"),
    H("قيمةُ القصّة: أعملُ جيّداً مع أصدقائي في فريقٍ واحد.", "I work well together with my friends.", kick="Values", sub="Teamwork"),
])
L.life("توزيع الأدوار", [
    S("class", "girl", "I've written the play. Who wants to be the white rabbit?", card=("🐇", "the white rabbit")),
    S("class", "boy", "Me! I've acted in a play before.", card=("🎭", "I've acted before")),
    S("class", "girl", "Great! And I can make the props.", card=("🎩", "the props")),
    S("class", "teacher", "Excellent teamwork! Everyone has a job.", stop=QC("What will the girl make?", ["the props", "the costumes", "the lighting"], 0)),
    CAREER("teacher", "مين بيخيّط أزياء المسرح؟ مصمّمة الأزياء: I've made all the costumes for this play.", "roman-theatre", "مصمّمةُ الأزياء"),
])
L.level(1, [
    "After you read. Circle the correct answer.",
    QC("The play is called …", ["Alice's Adventures in Wonderland", "Alice Loves Wonderland", "Alice's Stories in Wonderland"], 0),
    QC("Salma and Laith are looking for …", ["Alice's blue and white dress", "Alice's black and white dress", "Alice's green and white dress"], 0),
    QC("Laith was carrying a ladder when he …", ["made a hole in the scenery", "painted something", "broke a costume"], 0),
    QC("Ms Rana stops the scenery from falling over. She uses …", ["a big box", "some steps", "some costumes"], 0),
    QC("Alice follows …", ["a white rabbit", "a black cat", "a red bird"], 0),
])
L.level(2, [
    QTF("Salma has read the book.", True),
    QTF("Omar has read the book.", False),
    QTF("The steps were too heavy.", True),
    QSAY("Act out the story. Say:", [("👗", "Have you seen Alice's costume?"), ("🏰", "We can't hold it! It's too heavy!")]),
])
L.level(3, [
    QWRITE("Values: write about a time you worked well with your friends.", ["what you did", "who helped", "how you felt"], min=18,
           model="Last month, my friends and I cleaned the school garden. Ali carried the bags and I watered the plants. We finished quickly because we worked together."),
])
L.quiz([QC("I ___ read the book. (not)", ["haven't", "didn't", "don't"], 0), QC("It's too heavy! = We can't …", ["hold it", "see it", "read it"], 0), QC("Who wrote Alice's Adventures in Wonderland?", ["Lewis Carroll", "Ms Rana", "Laith"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 3
L = B.lesson(3, "u7-03-present-perfect", "Grammar: the present perfect", "36",
             "Look back: tick the sentence in the picture (I haven't read the book. / I've seen a blue and white dress somewhere … / Bo, have you seen Alice's costume?); listen and repeat: I've read Alice's Adventures in Wonderland. I haven't seen the film. He's seen Alice's costume somewhere, but he hasn't found it. Let's go to the theatre. We haven't been for ages!; irregular verbs: be been, go been / gone, see seen, make made, buy bought, read read, write written, wear worn, sing sung; regular verbs: act acted, visit visited, play played, listen listened; listen and point; describe a picture, your partner guesses (He's been to the theatre. He hasn't acted in a play. Is it picture …?); true and false sentences about what you've done (been to the theatre, acted in a play, acted in a film, worn a costume, made a costume, read a play, read a really long book, made a present for a friend, seen a documentary).",
             ["Forms the present perfect: have / has + past participle", "Uses regular and irregular past participles", "Talks about experiences: I've … / I haven't …"])
L.big("لا يهمُّ متى قرأتَ الكتاب، المهمُّ أنّك قرأتَه! زمنٌ إنجليزيٌّ كاملٌ يتحدّثُ عن تجاربِك في الحياةِ من غيرِ أن يحدّدَ وقتاً.", None, emoji="📚")
L.trial("Try first:", [QC("I've ___ the film three times!", ["seen", "saw", "see"], 0)])
L.film("I've read the book!", [
    H("المضارعُ التامّ: نتحدّثُ عن تجاربِنا من غيرِ وقتٍ محدّد.", "The present perfect", kick="Grammar", sub="have / has + past participle"),
    SENT("نستمعُ ونكرّر.",
         [("I've read Alice's Adventures in Wonderland.", ["I've", "read"], "قرأتُ الكتاب", "📖"), ("I haven't seen the film.", ["haven't", "seen"], "لم أشاهدْ الفيلم", "🎬"), ("He's seen the costume, but he hasn't found it.", ["He's", "seen", "hasn't", "found"], "رآه ولم يجدْه", "👗"), ("We haven't been to the theatre for ages!", ["haven't", "been"], "لم نذهبْ منذ زمن", "🎭")], title="Listen and repeat"),
    VFORM("القاعدة: have مع الجمعِ ومع I، أمّا has فمع المفردِ الغائب، ثمّ التصريفُ الثالثُ للفعل.",
          [("I / you / we / they", "have ('ve) seen", "👀", "+"), ("he / she / it", "has ('s) seen", "👀", "+"), ("I / you / we / they", "haven't seen", "🚫", "−"), ("he / she / it", "hasn't seen", "🚫", "−")], title="have / has + past participle",
          stop=QC("She ___ read the book.", ["has", "have", "is"], 0)),
    VFORM("الأفعالُ المنتظمةُ تأخذُ ed كالماضي تماماً.", [("act", "acted", "🎭", "/-ed/"), ("visit", "visited", "🏛️", "/-ed/"), ("play", "played", "⚽", "/-ed/"), ("listen", "listened", "🎧", "/-ed/")], title="Regular verbs"),
    VFORM("أمّا الشاذّةُ فنحفظُها.", [("be", "been", "📍"), ("see", "seen", "👀"), ("make", "made", "🛠️"), ("buy", "bought", "🛍️"), ("write", "written", "✍️"), ("wear", "worn", "👗")], title="Irregular verbs",
          stop=QC("write → past participle?", ["written", "wrote", "writed"], 0)),
    VFORM("وثلاثةٌ أخرى.", [("read", "read", "📖"), ("sing", "sung", "🎤"), ("go", "been / gone", "🚶")], title="Irregular verbs"),
    CHAT("لعبةُ التخمين: صفْ صورةً وزميلُك يخمّن.",
         [("👧", "He's been to the theatre. He hasn't acted in a play."), ("👦", "Is it picture B?", True), ("👧", "Yes! Now you."), ("👦", "She's made a costume. She hasn't worn it.", True)], title="Which picture?"),
])
L.life("صح ولا كذبة؟", [
    S("park", "boy", "I've acted in a film!", card=("🎬", "I've acted in a film!")),
    S("park", "girl", "False!", card=("❌", "False!")),
    S("park", "boy", "Ha! You're right. But I've seen a documentary about sharks.", card=("🦈", "a documentary")),
    S("park", "girl", "True! And I've read a really long book.", stop=QC("Which sentence is false?", ["I've acted in a film.", "I've seen a documentary about sharks."], 0)),
    CAREER("teacher", "مين بيكتب المسرحيّات؟ الكاتب المسرحيّ: I've written ten plays.", "roman-theatre", "الكاتبُ المسرحيّ"),
])
L.level(1, [
    "Look back! Which sentence is a question?",
    QC("Choose:", ["Have you seen Alice's costume?", "I haven't read the book.", "I've seen a dress somewhere."], 0),
    QF("Choose:", "I ___ read the book. It's great!", ["'ve", "'s", "am"], 0),
    QF("Choose:", "He ___ found the costume.", ["hasn't", "haven't", "isn't"], 0),
    QF("Choose:", "We ___ been to the theatre for ages!", ["haven't", "hasn't", "didn't"], 0),
    QM("Match the past participles.", [("see", "seen"), ("buy", "bought"), ("write", "written"), ("wear", "worn"), ("sing", "sung"), ("make", "made")]),
])
L.level(2, [
    QF("Choose:", "She's ___ a costume for the play. (make)", ["made", "maked", "make"], 0),
    QF("Choose:", "I've ___ the Roman Theatre in Amman. (visit)", ["visited", "visit", "visitted"], 0),
    QF("Choose:", "They've ___ in a play. (act)", ["acted", "act", "acting"], 0),
    QF("Choose:", "He's ___ a really long book. (read)", ["read", "readed", "red"], 0),
    QO("Order the words.", ["She", "hasn't", "worn", "a", "costume", "."]),
    QSAY("Say true or false sentences:", [("🎭", "I've been to the theatre."), ("🎬", "I haven't acted in a film.")]),
])
L.level(3, [
    QWRITE("Write two true sentences and one false sentence about what you've done. Your partner guesses which is false.", ["I've …", "I haven't …"], min=15,
           checks=[("I've", r"I've|I have"), ("past participle", r"\b(been|seen|made|bought|written|worn|sung|read|acted|visited|played)\b", 2)],
           model="I've been to Petra. I've written a poem. I've sung on a big stage in Jerash."),
])
L.quiz([QC("be → past participle?", ["been", "was", "being"], 0), QC("She ___ seen the film.", ["has", "have", "is"], 0), QC("I've ___ a present for my friend.", ["bought", "buyed", "buy"], 0)])
L.save()

ENT = [("🎶", "musical", "مسرحيّةٌ غنائيّة"), ("🧸", "puppet show", "عرضُ الدمى"), ("🎤", "concert", "حفلةٌ موسيقيّة"), ("🎪", "festival", "مهرجان"), ("🎻", "classical music", "موسيقى كلاسيكيّة"), ("🤠", "country music", "موسيقى الريفِ الأمريكيّ"), ("📒", "comic", "مجلّةٌ مصوّرة"), ("📜", "poem", "قصيدة")]

# ------------------------------------------------------------------------------------------------ 4
L = B.lesson(4, "u7-04-entertainment-ever", "Vocabulary and grammar: entertainment and Have you ever …?", "37",
             "Listen, point and repeat: musical, puppet show, concert, festival, classical music, country music, comic, poem; a song about music and entertainment with Have you ever …? (retold as a QAIRA verse); listen and repeat: Have you ever been to a festival? Yes, I have. / No, I haven't. Has she ever sung in a musical? Yes, she has. / No, she hasn't.; ask and answer: go to a concert or festival, see a musical, read a comic, write a poem, listen to classical music; information gap (Activity Book).",
             ["Names eight kinds of entertainment", "Asks Have you ever …? / Has she ever …?", "Answers with short answers: Yes, I have. / No, she hasn't."])
L.big("هل حضرتَ يوماً مهرجانَ جرش؟ هل كتبتَ قصيدة؟ سؤالٌ واحدٌ يكشفُ تجاربَ زملائك، ويبدأُ بكلمةِ ever.", "jerash")
L.trial("Try first:", [QC("Have you ever been to a concert? — Yes, I …", ["have", "did", "am"], 0)])
L.film("Have you ever …?", [
    H("كلماتُ الترفيه، والسؤالُ عن التجارب: Have you ever …?", "Entertainment", kick="Vocabulary", sub="Have you ever …?"),
    WORDS("ثماني كلمات.", ENT, title="Entertainment"),
    P("في الأردنّ مهرجانٌ عريق: مهرجانُ جرش للثقافةِ والفنون، فيه حفلاتٌ موسيقيّةٌ وعروضٌ وقصائد.", "jerash", cap="Jerash: home of a famous festival"),
    EPAGE("أنشودةٌ من QAIRA.",
          ["Have you ever been to a concert?", "Yes, I have! I've sung there, too!", "Have you ever read a comic?", "Yes, I've read one about a kangaroo!", "Have you ever written a poem?", "No, I haven't. Not yet, not one!", "But I love music and stories,", "and a puppet show is fun!"],
          title="Have you ever …?", hl=["Have", "ever", "been", "read", "written", "haven't"]),
    SENT("السؤالُ والأجوبةُ القصيرة.",
         [("Have you ever been to a festival?", ["Have", "ever", "been"], "هل ذهبتَ يوماً إلى مهرجان؟", "🎪"), ("Yes, I have. / No, I haven't.", ["have", "haven't"], "نعم / لا", "✅"), ("Has she ever sung in a musical?", ["Has", "ever", "sung"], "هل غنّت يوماً في مسرحيّةٍ غنائيّة؟", "🎶"), ("Yes, she has. / No, she hasn't.", ["has", "hasn't"], "نعم / لا", "✅")], title="Have you ever …?",
         stop=QC("Has he ever read a comic? — No, he …", ["hasn't", "haven't", "didn't"], 0)),
    CHAT("نسألُ ونجيب.",
         [("👦", "Have you ever listened to classical music?"), ("👧", "Yes, I have. I love it!", True), ("👦", "Have you ever seen a puppet show?"), ("👧", "No, I haven't. Have you?", True)], title="Ask and answer"),
])
L.life("مهرجان جرش", [
    S("street", "girl", "Have you ever been to the Jerash Festival?", card=("🎪", "Have you ever …?")),
    S("street", "boy", "Yes, I have! I've seen a concert there.", card=("🎤", "a concert")),
    S("street", "girl", "I haven't. Is it fun?", card=("🙂", "Is it fun?")),
    S("street", "boy", "It's amazing! Let's go together this summer.", stop=QC("Has the girl been to the festival?", ["No, she hasn't.", "Yes, she has."], 0)),
    CAREER("teacher", "مين بنظّم المهرجانات؟ منظّم الفعاليّات: Have you ever organised a festival?", "jerash", "منظّمُ الفعاليّات"),
])
L.level(1, [
    QM("Match.", [(e, w) for e, w, m in ENT]),
    QC("You read it. It has pictures and speech bubbles.", ["a comic", "a concert", "a festival"], 0),
    QC("A play with a lot of songs is a …", ["musical", "poem", "comic"], 0),
])
L.level(2, [
    QF("Choose:", "___ you ever been to a festival?", ["Have", "Has", "Did"], 0),
    QF("Choose:", "Has she ever ___ in a musical?", ["sung", "sang", "sing"], 0),
    QF("Choose:", "Have you ever ___ a poem?", ["written", "wrote", "write"], 0),
    QC("Has he ever seen a musical? — Yes, he …", ["has", "have", "is"], 0),
    QC("Have they ever read a comic? — No, they …", ["haven't", "hasn't", "don't"], 0),
    QSAY("Ask and answer. Say it:", [("🎪", "Have you ever been to a festival?"), ("✅", "Yes, I have.")]),
])
L.level(3, [
    QWRITE("Write four Have you ever …? questions for a class survey. Then answer them for you.", ["Have you ever …?", "Yes, I have. / No, I haven't."], min=25, checks=[("Have you ever", r"Have you ever", 3)],
           model="Have you ever been to a concert? Yes, I have. Have you ever written a poem? No, I haven't. Have you ever seen a puppet show? Yes, I have. Have you ever listened to country music? No, I haven't."),
])
L.quiz([QC("Have you ever ___ to a concert?", ["been", "go", "went"], 0), QC("A show with puppets = a …", ["puppet show", "concert", "comic"], 0), QC("Has she ever …?", ["Yes, she has.", "Yes, she have.", "Yes, she does."], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 5
L = B.lesson(5, "u7-05-theatres-costumes", "Culture and English in action: famous theatres and costumes", "38–39",
             "Culture: Have you ever been to the theatre?; famous modern theatres: the Majestic Theatre in New York, in an area called Broadway (more than 40 theatres; one of the largest; a famous musical opened there in 1988 and is now the longest-running show on Broadway); ancient theatres: the Roman Theatre in Amman (built over 2,000 years ago, on a hill opposite the Amman Citadel, rebuilt in 1957, one of the most visited attractions in Amman); the modern Haya Cultural Centre in Amman (acting classes and workshops for children); fun activity: find the numbers and write them as words; what do you know about other famous theatres?; project: a poster for a new show (name, kind of show, what it's about, ticket prices). "
             "English in action: describing clothes: which clothes do you need for an astronaut, a princess or a tiger costume?; Imad's part in the school play (a lion): Do you like my costume? I like the colour, but the trousers are too long. Try on these trousers. These trousers are better. Your T-shirt is too small. Try on this T-shirt. You look great now!; choose a costume (chef, polar bear, doctor, firefighter, shark, queen): what's wrong with it?. Pronunciation: the suffix -ful (cheerful, thankful, playful, fearful, peaceful, forgetful, careful, hopeful).",
             ["Reads about modern and ancient theatres, including the Roman Theatre in Amman", "Makes a poster for a new show", "Describes problems with clothes: too long / too small; Try on …", "Uses and pronounces the suffix -ful"])
L.big("مسرحٌ في عمّانَ عمرُه أكثرُ من ألفَي عام، ما زالت تُقامُ فيه العروضُ حتّى اليوم! كم مسرحاً عريقاً في العالمِ تعرف؟", "roman-theatre")
L.trial("Try first:", [QC("The trousers are ___ long. Try on these.", ["too", "to", "two"], 0)])
L.film("Famous theatres", [
    H("ثقافة: مسارحُ حديثةٌ وقديمة، ثمّ نصفُ الأزياء.", "Have you ever been to the theatre?", kick="Culture", sub="English in action"),
    TALE("في نيويورك منطقةٌ اسمُها برودواي، فيها أكثرُ من أربعينَ مسرحاً، منها مسرحُ «ماجستيك» الكبير.",
         "stage", [("🗽", 450, 380, "pop", 1.2), ("🎭", 800, 360, "pop", 1.3), ("🎟️", 1100, 460, "float", 0.9)], cap="More than 40 theatres on Broadway!"),
    SL("وفيه مسرحيّةٌ غنائيّةٌ بدأت عام 1988 وما زالت تُعرض.", ["One famous musical opened at the Majestic in 1988.", "It's now the longest-running show on Broadway."], "The Majestic Theatre"),
    P("أمّا المدرّجُ الرومانيُّ في عمّان فبُنيَ قبلَ أكثرَ من ألفَي عام، على تلّةٍ مقابلَ جبلِ القلعة، وأُعيدَ ترميمُه عام 1957.", "roman-theatre", cap="The Roman Theatre, Amman",
      stop=QC("When was the Roman Theatre rebuilt?", ["in 1957", "in 1988", "2,000 years ago"], 0)),
    SL("وفي عمّانَ أيضاً مركزُ هيا الثقافيّ، وفيه دروسُ تمثيلٍ للأطفال.", ["The Haya Cultural Centre is in Amman.", "Children take acting classes and workshops there."], "The Haya Cultural Centre"),
    CHAT("الآن: عماد يجرّبُ زيَّ الأسدِ لمسرحيّةِ المدرسة.",
         [("👦", "I'm a lion in the school play. Do you like my costume? Grrr!"), ("👩", "I like the colour, but the trousers are too long.", True), ("👩", "Try on these trousers."), ("👦", "You're right. These trousers are better.")], title="Imad's costume"),
    CHAT("وماذا عن القميص؟",
         [("👩", "And your T-shirt is too small. Try on this T-shirt."), ("👦", "OK, that's better.", True), ("👩", "You look great now!")], title="Too small",
         stop=QC("What was wrong with the T-shirt?", ["It was too small.", "It was too long.", "It was the wrong colour."], 0)),
    THEN("النطق: ful تصنعُ صفةً من اسم.", "noun", "noun + ful",
         [("😊", "cheer", 0), ("😄", "cheerful", 1), ("🙏", "thank", 0), ("🙏", "thankful", 1), ("🕊️", "peace", 0), ("🕊️", "peaceful", 1)], title="-ful"),
    EPAGE("نقرأُ ونلاحظُ الكلماتِ الملوّنة.", ["In the school play, my character forgets things.", "She's forgetful.", "In the school play, my character likes to play.", "She's playful."], title="Listen and read", hl=["forgets", "forgetful", "play", "playful"]),
])
L.life("زيّ رائد الفضاء", [
    S("home", "boy", "I'm an astronaut in the play! Do you like my costume?", card=("👨‍🚀", "an astronaut")),
    S("home", "dad", "The helmet is too big! I can't see your face.", card=("⛑️", "too big")),
    S("home", "boy", "And the boots are too small. Ouch!", card=("🥾", "too small")),
    S("home", "dad", "Try on my boots… Hmm, now they're too big!", stop=QC("What's wrong with the helmet?", ["It's too big.", "It's too small.", "It's too long."], 0)),
    CAREER("teacher", "مين بيعدّل مقاسات الأزياء؟ الخيّاط: These trousers are too long. I'll fix them.", "roman-theatre", "الخيّاط"),
])
L.level(1, [
    QREAD("Have you ever been to the theatre?", ["There are lots of famous modern theatres around the world. One of them is the Majestic Theatre in New York. It's in an area of the city centre called Broadway. There are more than 40 theatres on Broadway. One famous musical opened at the Majestic in 1988 and is now the longest-running show on Broadway.",
          "There are also many ancient theatres around the world. The Roman Theatre in Amman, Jordan, is one example. It was built over 2,000 years ago and is on a hill opposite the Amman Citadel. It was rebuilt in 1957, and it's one of the most visited attractions in Amman.",
          "Amman is also home to the more modern Haya Cultural Centre. Here, children of all ages can learn about the theatre by taking acting classes and workshops."],
          gloss=[("modern", "حديث"), ("ancient", "قديم"), ("opposite", "مقابل"), ("attractions", "معالمُ جاذبة"), ("workshops", "ورشُ عمل")], src="Pupil's Book, Unit 7 (adapted)", prompt="Read the text. Tap the coloured words for their meaning."),
    QC("Where is the Majestic Theatre?", ["in New York, on Broadway", "in Amman", "in London"], 0),
    QC("The Roman Theatre is on a hill opposite …", ["the Amman Citadel", "the Dead Sea", "Petra"], 0),
    QC("Where can children take acting classes in Amman?", ["the Haya Cultural Centre", "the Roman Theatre", "the Majestic Theatre"], 0),
    "Fun activity: write the numbers as words.",
    QC("1988 = …", ["nineteen eighty-eight", "nineteen eighty", "one thousand eight"], 0),
    QC("40 = …", ["forty", "fourteen", "four"], 0),
])
L.level(2, [
    QF("Choose:", "The trousers are too ___. They touch the floor!", ["long", "small", "short"], 0),
    QF("Choose:", "The T-shirt is too ___. I can't put it on!", ["small", "long", "big"], 0),
    QF("Choose:", "___ on this T-shirt.", ["Try", "Look", "Wear"], 0),
    QM("Which clothes for which costume?", [("an astronaut costume", "a helmet"), ("a princess costume", "a crown"), ("a tiger costume", "a tail"), ("a chef costume", "a white hat")]),
    QM("Match: noun + ful.", [("care", "careful"), ("hope", "hopeful"), ("fear", "fearful"), ("forget", "forgetful")]),
    QSAY("What's wrong with the costume? Say it:", [("👖", "The trousers are too long."), ("👕", "Try on this T-shirt.")]),
])
L.level(3, [
    QWRITE("Project: make a poster for a new show. Write: the name, what kind of show it is, what it's about, and how much the tickets are.", ["name", "kind of show", "what it's about", "ticket prices"], min=30,
           checks=[("JD / price", r"JD|dinar|fils|\d")], model="The Brave Little Falcon\nA musical for all the family!\nIt's about a young falcon who learns to fly over Wadi Rum.\nTickets: 3 JD for children, 5 JD for adults.\nHave you ever seen a falcon fly? Come and see!"),
])
L.quiz([QC("help + ful = …", ["helpful", "helpfull", "helpul"], 0), QC("The Roman Theatre was built over ___ years ago.", ["2,000", "200", "20"], 0), QC("These shoes are too ___. My feet hurt!", ["small", "long", "big"], 0)])
L.save()

PLAY = [
    "Scene 1: On the road. (A girl, Hala, is walking through the hills with a small bag. An old man is sitting next to the road. He's looking for something in the grass.)",
    "Hala: Hello! I'm going to visit my aunt. Are you OK? Old man: I've lost my glasses! I can't see anything! (Hala looks in the grass and finds the glasses.) Hala: Here they are! Old man: Thank you! You have helped me and, when you need help, I will help you.",
    "(Hala walks on. Soon she comes to a boy. He's pulling a kite out of a tree, but it's stuck.) Hala: Let me help! (They pull together and the kite comes out.) Boy: Thank you! You have helped me and, when you need help, I will help you.",
    "Scene 2: At a house. (Hala knocks on a door. It opens slowly. A big grey wolf is standing there!) Hala: You aren't Aunt Mona! Wolf: No, I'm not. Hala: Help! (Hala runs away down the road.)",
    "Scene 3: On the road. (Hala stops, out of breath. The boy is sitting under the tree with his kite.) Boy: What's the matter? Hala: A wolf is chasing me! Boy: Here, take my bike. Go!",
]

# ------------------------------------------------------------------------------------------------ 6
L = B.lesson(6, "u7-06-skills-play", "Skills: reading and writing a play", "40–41",
             "Reading: before you read, who is the main character? How do you know?; a play script in three scenes (retold as a QAIRA play with the same pattern: the hero helps an old person who has lost something and a young person in trouble; each says «You have helped me and, when you need help, I will help you»; an animal opens the door instead of the uncle; a chase; a helper gives a scooter); after you read: which parts of the text tell us what the characters are doing? (stage directions); complete the sentences (1–3 words). "
             "Listening: true or false about a writer (Dalia: a poet? a new poem? the play at the Children's Theatre? writes every day for six hours? went for a walk and has been for a run?). Speaking: what do you think happens next? (I think … climbs up a tree! I think the old lady helps him.) Writing: read an ending (Scene 4: the wheel comes off, he climbs a tree, the animal can't see him and runs away, I'm safe!); write your ending to the play: plan (what happens next, which characters, the end), write, check: use stage directions in brackets.",
             ["Reads a play script and finds the stage directions", "Listens for true and false facts", "Writes an ending to a play with stage directions in brackets"])
L.big("المسرحيّةُ لا تُكتبُ مثلَ القصّة: أسماءُ الشخصيّات، ثمّ كلامُهم، وبينَ القوسينِ ما يفعلونَه. هل تستطيعُ أن تكتبَ نهايةً لمسرحيّة؟", None, emoji="📜")
L.trial("Try first:", [QC("In a play, (Hala runs away.) is a …", ["stage direction", "title", "question"], 0)])
L.film("Hala in the hills", [
    H("مهارات: نقرأُ نصّاً مسرحيّاً ونكتبُ نهايتَه.", "Hala in the hills", kick="Skills", sub="A play script"),
    TALE("المشهدُ الأوّل: هالة تمشي بينَ التلال، وتساعدُ رجلاً عجوزاً أضاعَ نظّارتَه.",
         "valley", [("👧", 550, 500, "walk", 1.2), ("👴", 900, 520, "pop", 1.1), ("👓", 1000, 600, "glow", 0.6)], cap="I've lost my glasses!"),
    TALE("ثمّ تساعدُ ولداً علقت طائرتُه الورقيّةُ في شجرة.",
         "valley", [("🌳", 850, 380, "sway", 1.8), ("🪁", 900, 260, "shake", 0.8), ("👦", 650, 540, "pop", 1.0), ("👧", 1100, 540, "pop", 1.0)], cap="You have helped me!",
         stop=QC("What does each person say to Hala?", ["When you need help, I will help you.", "Go away!", "I've lost my bag."], 0)),
    TALE("المشهدُ الثاني: تطرقُ البابَ فيفتحُه ذئبٌ بدلَ خالتِها! فتهربُ مسرعة.",
         "night", [("🚪", 600, 420, "pop", 1.4), ("🐺", 850, 480, "shake", 1.3), ("👧", 1150, 520, "walk", 1.0)], cap="You aren't Aunt Mona!"),
    TALE("المشهدُ الثالث: الولدُ يعطيها درّاجتَه لتهرب: Here, take my bike!",
         "valley", [("🚲", 750, 520, "walk", 1.2), ("👦", 1050, 520, "pop", 1.0), ("🐺", 400, 540, "walk", 0.9)], cap="Go!"),
    SENT("ما بينَ القوسينِ يسمّى «إرشاداتُ المسرح»: تخبرُنا بما تفعلُه الشخصيّات.",
         [("(Hala runs away down the road.)", ["(Hala", "runs", "away"], "إرشادٌ مسرحيّ", "🏃"), ("Hala: You aren't Aunt Mona!", ["Hala:"], "اسمُ الشخصيّةِ ثمّ كلامُها", "🗣️")], title="Stage directions",
         stop=QC("Stage directions tell us …", ["what the characters are doing", "the name of the play", "the ticket price"], 0)),
    SL("الاستماع: لقاءٌ مع كاتبةٍ مسرحيّة.", ["Dalia is a playwright: she writes plays.", "She has written a new play for children.", "Today she has been for a walk."], "Meet Dalia"),
    CHAT("التحدّث: ماذا سيحدثُ بعدَ ذلك؟",
         [("👦", "What do you think happens next?"), ("👧", "I think Hala climbs up a tree!", True), ("👦", "I think the old man helps her.")], title="What happens next?"),
])
L.life("نكتب النهاية", [
    S("class", "girl", "In my ending, the bike breaks!", card=("🚲", "the bike breaks")),
    S("class", "boy", "Then what? Does the wolf catch her?", card=("🐺", "the wolf")),
    S("class", "girl", "No! The old man comes with his stick and shouts. The wolf runs away!", card=("👴", "(He shouts.)")),
    S("class", "teacher", "Great! You used stage directions in brackets.", stop=QC("Where do we write stage directions?", ["in brackets", "in the title", "at the end"], 0)),
    CAREER("teacher", "مين بيكتب نصوص المسرحيّات؟ الكاتبة المسرحيّة: I write the stage directions in brackets.", "roman-theatre", "الكاتبةُ المسرحيّة"),
])
L.level(1, [
    QREAD("Hala in the hills (a play)", PLAY, gloss=[("glasses", "نظّارة"), ("stuck", "عالقة"), ("wolf", "ذئب"), ("chasing", "يطارد"), ("breath", "النَّفَس")], src="a QAIRA play (same pattern as the Pupil's Book play)", prompt="Read the play. Tap the coloured words for their meaning."),
    "Complete the sentences. Use 1, 2 or 3 words.",
    QF("Choose:", "Hala is going to visit her ___.", ["aunt", "uncle", "grandma"], 0),
    QF("Choose:", "The old man has lost his ___.", ["glasses", "stick", "bag"], 0),
    QF("Choose:", "The boy's ___ is stuck in a tree.", ["kite", "ball", "cat"], 0),
    QF("Choose:", "A ___ opens the door.", ["wolf", "bear", "lion"], 0),
    QF("Choose:", "The boy gives Hala his ___.", ["bike", "kite", "scooter"], 0),
])
L.level(2, [
    QBINS("Speech or stage direction?", [("speech", "🗣️"), ("stage direction", "🎬")], [("I've lost my glasses!", 0), ("(Hala looks in the grass.)", 1), ("Here, take my bike.", 0), ("(Hala runs away.)", 1)]),
    QREAD("Meet Dalia", ["Dalia is a playwright: she writes plays, not poems. She has written a new play for children, and you can see it at the Children's Theatre next month.", "Dalia writes every day for four hours. Today she went for a walk in the morning, but she hasn't been for a run."], src="a QAIRA listening text", prompt="Read (or listen) and remember the details."),
    QTF("Dalia is a poet.", False),
    QTF("You can see her play at the Children's Theatre.", True),
    QTF("Dalia writes every day for six hours.", False),
    QTF("Today she went for a walk, and she's also been for a run.", False),
])
L.level(3, [
    QWRITE("Write your ending to the play (Scene 4). Use stage directions in brackets.", ["What happens after Hala gets the bike?", "Which characters are in the scene?", "What happens at the end?", "stage directions ( )"], min=45,
           checks=[("stage directions", r"\(.+\)", 2), ("Hala:", r"Hala:")],
           model="Scene 4: On the road\n(Hala is on the bike. Suddenly the chain comes off.)\nHala: Oh no! The wolf is coming! What am I going to do?\n(The old man walks out from behind a rock with his stick.)\nOld man: You helped me, so now I will help you!\n(He shouts and waves his stick. The wolf is frightened and runs away.)\nHala: Thank you! I'm safe!"),
])
L.quiz([QC("A person who writes plays is a …", ["playwright", "poet", "director"], 0), QC("Stage directions are written …", ["in brackets", "in capitals", "in red"], 0), QC("Hala: Help! — «Hala» shows …", ["who is speaking", "where she is", "what she does"], 0)])
L.save()
