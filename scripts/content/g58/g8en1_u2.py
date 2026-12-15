"""Grade 8 English (Jordan High Note), semester 1 · Unit 2 «No place like home» (Student's Book pp 14–25).
1A Vocabulary and grammar: hobby houses (a skateboarder's dream, a climber's paradise, a home art studio), parts of a house and rooms, There is / There are with some and any.
2A Vocabulary: rooms and furniture, prepositions of place.
3A Grammar and vocabulary: «Is your home suitable for me?» (Dalia, a wheelchair user), household chores, can / can't.
4A Reading and vocabulary: predicting, «What makes your house a home?», adjectives and their opposites, good neighbours.
5A Listening and vocabulary: roommates, a university questionnaire, collocations with do and make.
6A Speaking: asking for information about a holiday flat in Aqaba.
7A Writing: a description of a place (my bedroom).
8 Life Skills: how to avoid time wasters (pp 24–25)."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from en import *
from sci import LEVELS, DEF

B = Book(8, "english", 1, lang="en")
B.unit(2, "No place like home")

# ------------------------------------------------------------------------------------------------ 1A
L = B.lesson(1, "u2-01-hobby-houses-there-is", "Vocabulary and Grammar: hobby houses", "14–15",
             "«How we live: hobby houses»: in special houses around the world people practise their hobbies at home 24/7: A a skateboarder's dream in California (no straight walls, you skate along the floor and up the walls, from the living room, dining room and kitchen area to the bedroom and bathroom area, then outside to the skateboarding area); B a climber's paradise in Osaka (no stairs, you climb the high walls to the bedrooms upstairs, two floors, no attic, you can climb to the roof); C a home art studio in London (a studio in the room under the hall with brushes, painting tools, a desk, a canvas and a palette); "
             "vocabulary map: rooms (bathroom, bedroom, dining room, kitchen, living room, study, hall), parts of a room (ceiling, door, floor, wall, window), parts of a house (attic, balcony, garage, roof, stairs); which house has a special place under the hall (C), hasn't got any stairs (B), hasn't got any straight walls (A); There is / There are: There's an attic. There are some stairs. There isn't a garden. There aren't any pictures. Is there a special room? Are there any flats here? Yes, there is. / No, there aren't; some in affirmative sentences, any in negatives and questions; complete the text about Halima's drawings of horses; speaking: describe your dream house.",
             ["Names rooms, parts of a room and parts of a house", "Uses There is / There are in affirmative, negative and question forms with a, some and any", "Describes a dream house"])
L.big("بيتٌ بلا درج تتسلّقُ جدرانَه لتصلَ إلى غرفةِ نومك، وبيتٌ تتزلّجُ على جدرانِه! هل يمكنُ أن تبنيَ بيتاً على مقاسِ هوايتك؟", None, emoji="🏠")
L.trial("Try first:", [
    QC("There ___ some brushes in the studio.", ["are", "is", "isn't"], 0),
    QC("Are there ___ stairs in the house?", ["any", "some", "a"], 0),
])
L.film("Hobby houses", [
    H("الوحدةُ الثانية: No place like home، أي لا مكانَ مثلُ البيت. نقرأُ عن بيوتٍ صُمّمت من أجلِ هواية، ونتعلّمُ أجزاءَ البيت، وتركيبَ There is وThere are.", "No place like home", kick="Unit 2", sub="Hobby houses"),
    EPAGE("البيتُ الأوّل في كاليفورنيا: حلمُ المتزلّج. ليس فيه جدرانٌ مستقيمة، فتتزلّجُ على الأرضِ وعلى الجدران، من غرفةِ الجلوسِ وغرفةِ الطعامِ والمطبخ، إلى غرفةِ النومِ والحمّام، ثمّ إلى ساحةِ التزلّجِ في الخارج.",
          ["A · A skateboarder's dream (California)", "There aren't any straight walls in it,", "so it's possible to skate along the floor and up the walls.", "You get around the house on four wheels!"], title="House A", hl=["There aren't any"]),
    EPAGE("البيتُ الثاني في أوساكا: جنّةُ المتسلّق. لا درجَ فيه! تتسلّقُ الجدرانَ العاليةَ بيديكَ وقدميكَ لتصلَ إلى غرفِ النوم. فيه طابقانِ فقط، ولا عِلّيّة، لكنْ يمكنُك أن تتسلّقَ إلى السطح.",
          ["B · A climber's paradise (Osaka)", "There aren't any stairs! You use your hands and feet to climb up the high walls.", "There are only two floors, and there isn't an attic,", "but it is possible to climb up to the roof."], title="House B", hl=["There aren't any stairs", "There are", "there isn't"]),
    EPAGE("البيتُ الثالث في لندن: مرسمٌ في البيت. تحتَ الممرِّ غرفةٌ فيها فُرَشٌ وأدواتُ رسم، ومكتب، ولوحةُ قماش، ولوحةُ ألوان.",
          ["C · A home art studio (London)", "Are there any hobby houses for art lovers? Yes, of course there are.", "There's an art studio in the room under the hall.", "In the studio, there are some brushes and some painting tools."], title="House C", hl=["Are there any", "There's", "there are some"],
          stop=QC("Which house hasn't got any stairs?", ["B · Osaka", "A · California", "C · London"], 0)),
    WORDS("أجزاءُ البيتِ من الخارجِ والداخل.",
          [("🏚️", "attic", "العِلّيّة تحتَ السقف"), ("🌇", "balcony", "الشرفة"), ("🚗", "garage", "المرآب"), ("🏠", "roof", "السطح"), ("🪜", "stairs", "الدرج"), ("🚪", "hall", "الممرّ أو المدخل")], title="Parts of a house"),
    WORDS("الغرف، وأجزاءُ الغرفةِ الواحدة.",
          [("🛁", "bathroom", "الحمّام"), ("🛏️", "bedroom", "غرفةُ النوم"), ("🍽️", "dining room", "غرفةُ الطعام"), ("🍳", "kitchen", "المطبخ"), ("🛋️", "living room", "غرفةُ الجلوس"), ("📚", "study", "غرفةُ الدراسة"), ("⬆️", "ceiling", "السقفُ من الداخل"), ("⬇️", "floor", "الأرضيّة"), ("🧱", "wall", "الجدار"), ("🪟", "window", "النافذة")], title="Rooms · parts of a room",
          stop=QC("The ___ is above your head in a room.", ["ceiling", "floor", "roof"], 0)),
    SP("القاعدة: There is للمفرد، وThere are للجمع. وفي الإثبات نقول some مع الجمع، أمّا في النفي والسؤال فنقول any.",
       ("Singular", ["+ There's an attic.", "− There isn't a garden.", "? Is there a special room?", "Yes, there is. / No, there isn't."]),
       ("Plural", ["+ There are some stairs.", "− There aren't any pictures.", "? Are there any flats here?", "Yes, there are. / No, there aren't."]), title="There is / There are",
       stop=QC("There aren't ___ straight walls.", ["any", "some", "a"], 0)),
    SENT("تطبيق: أختي حليمة فنّانةٌ رائعة، وفي غرفتِها رسوماتٌ كثيرة، لكنْ ليس فيها أيُّ أشخاص، لأنّها لا تحبُّ إلّا رسمَ الخيول!",
         [("On the walls in her bedroom, there are some fantastic drawings.", ["there are some"], None, "🖼️"), ("There's a wonderful white horse running across a river.", ["There's"], None, "🐎"), ("But there isn't a person on the horse's back.", ["there isn't"], None, "🚫"), ("There aren't any people in Halima's drawings.", ["There aren't any"], None, "🎨")], title="Halima's drawings"),
])
L.life("بيت أحلامي", [
    S("home", "dad", "لو بدك تصمم بيت أحلامك، شو فيه؟", card=("💭", "my dream house")),
    S("home", "boy", "There are three bedrooms, a big kitchen and a living room.", p="boy:happy", card=("🛏️", "there are")),
    S("home", "boy", "And there's a football pitch on the roof!", card=("⚽", "there's")),
    S("home", "dad", "Is there a garage?", card=("🚗", "Is there …?")),
    S("home", "boy", "No, there isn't. بس في balcony كبيرة.", stop=QC("Is there a garage? No, there ___.", ["isn't", "aren't", "is"], 0)),
    CAREER("dad", "مين بيرسم البيوت قبل ما تنبني؟ المهندس المعماري: There are two floors and there's a big balcony.", "abdali", "المهندسُ المعماريّ", set="home"),
])
L.level(1, [
    QM("Match the house and the description.", [("has a special place under the hall", "C · London"), ("hasn't got any stairs", "B · Osaka"), ("hasn't got any straight walls", "A · California")]),
    QBINS("Room, part of a room or part of a house?", [("Rooms", "🚪"), ("Parts of a room", "🧱"), ("Parts of a house", "🏠")],
          [("kitchen", 0), ("study", 0), ("dining room", 0), ("ceiling", 1), ("floor", 1), ("window", 1), ("attic", 2), ("garage", 2), ("balcony", 2)]),
    QTF("We use «some» in negative sentences and questions.", False),
    QTF("We use «any» in negative sentences and questions.", True),
])
L.level(2, [
    "Complete the text with there is, there isn't, there are or there aren't.",
    QF("Complete:", "On the walls in her bedroom ___ some fantastic drawings.", ["there are", "there is", "there aren't"], 0),
    QF("Complete:", "In my favourite drawing ___ a wonderful white horse.", ["there is", "there are", "there aren't"], 0),
    QF("Complete:", "___ a house behind the horse.", ["There is", "There are", "There aren't"], 0),
    QF("Complete:", "and ___ some trees next to the house.", ["there are", "there is", "there isn't"], 0),
    QF("Complete:", "But ___ a person on the horse's back.", ["there isn't", "there aren't", "there are"], 0),
    QF("Complete:", "In fact, ___ any people in Halima's drawings.", ["there aren't", "there isn't", "there are"], 0),
    QF("Choose:", "Are there ___ flats here?", ["any", "some", "a"], 0),
])
L.level(3, [
    QWRITE("Describe your dream house. Use there is / there are / there isn't / there aren't, some and any.", ["rooms", "parts of the house", "a negative", "something special for your hobby"], min=35,
           checks=[("there is / there's", r"there('s| is)"), ("there are", r"there are"), ("a negative", r"(isn'?t|aren'?t)")],
           model="In my dream house, there are three bedrooms, a bathroom, a kitchen and a big living room. There's a balcony with a view of the city. There isn't a garage because I don't need a car. There aren't any stairs, so my grandmother can go everywhere. And there's a small library for my books!"),
])
L.quiz([QC("There ___ an attic.", ["is", "are", "isn't any"], 0), QC("Is there a garden? No, there ___.", ["isn't", "aren't", "not"], 0), QC("We use «some» in …", ["affirmative sentences", "questions", "negatives"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 2A
L = B.lesson(2, "u2-02-furniture-prepositions", "Vocabulary: rooms and furniture", "16",
             "Furniture and things in the house on a vocabulary map: kitchen (cooker, cupboard, dishwasher, fridge, microwave, sink, washing machine), bedroom (bed, wardrobe, mirror, rug), bathroom (bath, shower, toilet, washbasin, mirror), living room (armchair, sofa, carpet, fireplace, (LED) TV, shelf, rug); which items can go in other rooms too; prepositions of place: between, under, on, behind, next to, opposite, in front of, in; where is the animal?; complete a description of a living room with prepositions (a rug on the floor, windows behind the sofa, an armchair opposite the sofa, a table in front of the sofa, a TV on the wall, a cupboard under the TV, a fireplace next to the TV); role play: describe a room so your partner can draw it.",
             ["Names twenty pieces of furniture and household items and the room they belong to", "Uses eight prepositions of place to say where things are", "Describes a room so that a partner can picture it"])
L.big("لو طلبَ منك صديقُك أن يرسمَ غرفةَ جلوسِكم دونَ أن يراها… هل تستطيعُ أن تصفَها له بدقّة؟ كلُّ شيءٍ يحتاجُ كلمةً ومكاناً.", None, emoji="🛋️")
L.trial("Try first:", [QC("The cat is ___ the sofa. (🐈 ⬇️ 🛋️)", ["under", "on", "behind"], 0)])
L.film("Rooms and furniture", [
    H("نؤثّثُ البيت: أثاثُ كلِّ غرفة، ثمّ حروفُ المكان التي تقولُ أين يقعُ كلُّ شيء.", "Rooms and furniture", kick="Lesson 2A", sub="Prepositions of place"),
    WORDS("في المطبخ: الفرن، والخزانة، وغسّالةُ الصحون، والثلّاجة، والميكروويف، والمَجلى، وغسّالةُ الملابس.",
          [("🔥", "cooker", "الفرنُ والموقد"), ("🗄️", "cupboard", "خزانةُ المطبخ"), ("🍽️", "dishwasher", "غسّالةُ الصحون"), ("🧊", "fridge", "الثلّاجة"), ("📟", "microwave", "الميكروويف"), ("🚰", "sink", "مَجلى المطبخ"), ("🫧", "washing machine", "غسّالةُ الملابس")], title="Kitchen"),
    WORDS("وفي الحمّامِ وغرفةِ النوم.",
          [("🛁", "bath", "حوضُ الاستحمام"), ("🚿", "shower", "الدُّش"), ("🚽", "toilet", "المرحاض"), ("🧼", "washbasin", "مغسلةُ اليدين"), ("🪞", "mirror", "المرآة"), ("🛏️", "bed", "السرير"), ("🚪", "wardrobe", "خزانةُ الملابس")], title="Bathroom · bedroom",
          stop=QC("You keep your clothes in a ___.", ["wardrobe", "fridge", "sink"], 0)),
    WORDS("وفي غرفةِ الجلوس. لاحظِ الفرق: carpet سجّادةٌ تغطّي الأرضَ كلَّها، وrug سجّادةٌ صغيرة.",
          [("💺", "armchair", "الكرسيُّ ذو الذراعين"), ("🛋️", "sofa", "الكَنَبة"), ("🟫", "carpet", "سجّادةٌ كبيرة"), ("🟧", "rug", "سجّادةٌ صغيرة"), ("🔥", "fireplace", "المدفأةُ في الجدار"), ("📺", "(LED) TV", "التلفاز"), ("📚", "shelf", "الرفّ")], title="Living room"),
    VFORM("حروفُ المكان: بينَ، وتحتَ، وعلى، وخلفَ، وبجانبِ، ومقابلَ، وأمامَ، وفي.",
          [("between", "بين", "↔️"), ("under", "تحت", "⬇️"), ("on", "على", "⬆️"), ("behind", "خلف", "🔙"), ("next to", "بجانب", "➡️"), ("opposite", "مقابل · وجهاً لوجه", "🔄"), ("in front of", "أمام", "🔜"), ("in", "في · داخل", "📦")], title="Prepositions of place",
          stop=QC("«opposite» means:", ["facing it, on the other side", "next to it", "on top of it"], 0)),
    TALE("غرفةُ الجلوس: سجّادةٌ على الأرض، ونوافذُ كبيرةٌ خلفَ الكنبة، وكرسيٌّ مقابلَ الكنبة، وطاولةٌ صغيرةٌ أمامَها.",
         "room", [("🛋️", 800, 560, "pop", 1.5), ("🪟", 800, 300, "glow", 1.3), ("💺", 1250, 560, "pop", 1.2), ("🟫", 820, 660, "pop", 1.0), ("🐈", 520, 620, "walk", 0.9, (640, 640))], cap="Our living room",
         stop=QC("The windows are ___ the sofa.", ["behind", "under", "in"], 0)),
    SENT("نصفُ الغرفةَ جملةً جملة: حرفُ المكانِ يأتي قبلَ the.",
         [("The living room has got a black and white rug on the floor.", ["on"], None, "🟫"), ("There are big windows behind the sofa.", ["behind"], None, "🪟"), ("Opposite the sofa, there's an armchair.", ["Opposite"], None, "💺"), ("A cupboard under the TV is a good place for photo albums.", ["under"], None, "🗄️"), ("There's a fireplace next to the TV.", ["next to"], None, "🔥")], title="Describe the room"),
])
L.life("وين المفتاح؟", [
    S("home", "mom", "شفت مفتاح السيارة؟", card=("🔑", "Where is it?")),
    S("home", "girl", "Is it on the table in the hall?", card=("⬆️", "on the table")),
    S("home", "mom", "لا… مش هناك.", card=("❌", "No")),
    S("home", "boy", "Look! It's under the sofa, between the cushions!", p="boy:point", card=("⬇️", "under · between")),
    S("home", "mom", "يا سلام! شكراً.", stop=QC("Where is the key?", ["under the sofa", "on the table", "in the fridge"], 0)),
    CAREER("mom", "مين بيختار مكان كل قطعة أثاث بشغله؟ مصمّمة الديكور: The sofa goes opposite the TV.", "city-mall", "مصمّمةُ الديكور", set="home"),
])
L.level(1, [
    QBINS("Which room?", [("Kitchen", "🍳"), ("Bathroom", "🛁"), ("Bedroom", "🛏️"), ("Living room", "🛋️")],
          [("cooker", 0), ("dishwasher", 0), ("fridge", 0), ("toilet", 1), ("washbasin", 1), ("shower", 1), ("wardrobe", 2), ("bed", 2), ("sofa", 3), ("fireplace", 3)]),
    QM("Match the preposition and the picture.", [("⬇️", "under"), ("⬆️", "on"), ("↔️", "between"), ("🔙", "behind"), ("➡️", "next to"), ("🔜", "in front of")]),
    QC("A mirror can go in the bathroom and in the …", ["bedroom", "garage", "fridge"], 0),
])
L.level(2, [
    "Complete the description of the living room.",
    QF("Complete:", "The living room has got a rug ___ the floor.", ["on", "under", "in front of"], 0),
    QF("Complete:", "There are big windows ___ the sofa.", ["behind", "on", "in"], 0),
    QF("Complete:", "___ the sofa there's an armchair, so you can see the person on the sofa.", ["Opposite", "Under", "In"], 0),
    QF("Complete:", "There's a little table ___ the sofa.", ["in front of", "on", "under"], 0),
    QF("Complete:", "A cupboard ___ the TV is a good place for your photo albums.", ["under", "between", "on"], 0),
    QF("Complete:", "There's a fireplace ___ the TV and some shelves.", ["between", "under", "on"], 0),
    QSAY("Describe a room:", [("🛋️", "There's a sofa opposite the TV."), ("🐈", "The cat is between the plants.")]),
])
L.level(3, [
    QWRITE("Describe your living room or bedroom so a partner can draw it. Use at least five prepositions of place.", ["furniture words", "five prepositions", "there is / there are"], min=40,
           checks=[("preposition 1", r"\b(between|under|behind|opposite)\b"), ("preposition 2", r"\b(next to|in front of)\b"), ("there is/are", r"there (is|are|'s)")],
           model="In our living room, there's a big grey sofa opposite the TV. There's a small table in front of the sofa. The TV is on the wall, and there's a cupboard under it. There are some shelves next to the window, and there's a plant between the shelves and the door."),
])
L.quiz([QC("You wash dishes in the ___.", ["sink", "bath", "wardrobe"], 0), QC("A small carpet = a ___", ["rug", "shelf", "mirror"], 0), QC("The table is ___ the sofa and the TV.", ["between", "next", "opposite of"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 3A
L = B.lesson(3, "u2-03-dalia-can-chores", "Grammar and Vocabulary: can / can't and household chores", "17",
             "Article «Is your home suitable for me?» by Dalia, who has always used a wheelchair: think about your school, local shops and other buildings and answer the questions: Can a wheelchair user enter the building without going up steps? Is the building on more than one floor? If yes, can wheelchair users access the upper floors? Are there wide spaces in each room? Are there shelves or devices which are high up? Can a wheelchair easily go into toilets, and are the sinks low enough? If three to six answers are «No», the building is very difficult for people like Dalia; "
             "household chores: cook, do the washing-up, iron, keep my room tidy, clean, vacuum, wash and dry; listening: Dalia talks to her friend about which chores she can and can't do (QAIRA retells it); can / can't for ability: same form for all persons (I can run five kilometres. He can't play tennis. Can you tidy the house? Yes, I can. / No, I can't); complete Hala and Sana's conversation about the microwave (can't, can't, can, can); speaking: ask and answer about chores.",
             ["Reads an article about accessible buildings and finds who it is for", "Names household chores (cook, do the washing-up, iron, vacuum …)", "Uses can and can't for ability, with the same form for all persons"])
L.big("هل تستطيعُ مدرستُك أن تستقبلَ طالباً على كرسيٍّ متحرّك؟ هل في مدخلِها درجٌ فقط؟ تغييراتٌ صغيرةٌ تصنعُ فرقاً كبيراً في حياةِ الناس.", None, emoji="♿")
L.trial("Try first:", [QC("She ___ cook, but she can do the washing-up.", ["can't", "doesn't can", "not can"], 0)])
L.film("Is your home suitable for me?", [
    H("داليا تستعملُ كرسيّاً متحرّكاً منذُ صغرها. تكتبُ مقالاً تسألُنا فيه: هل بيتُك ومدرستُك مناسبانِ لي؟ ونتعلّمُ معها أعمالَ البيت، والفعلَ can.", "Is your home suitable for me?", kick="Lesson 3A", sub="can / can't"),
    EPAGE("داليا تقول: أسكنُ في شقّةٍ تسهّلُ عليّ معظمَ الأشياء، لكنّ مبانيَ كثيرةً ليست كذلك. ثمّ تعطينا أسئلةً نفحصُ بها أيَّ مبنى.",
          ["Can a wheelchair user enter the building without going up steps?", "Is the building on more than one floor? If yes, can wheelchair users access the upper floors?", "Are there wide spaces in each room for wheelchair users to move around easily?", "Are there shelves or devices which are high up, so wheelchair users can't reach them?", "Can a wheelchair easily go into toilets, and are the sinks low enough to reach?"], title="Dalia's questions", hl=["Can", "can't"]),
    SL("والنتيجة: إذا كانت ثلاثةُ أجوبةٍ إلى ستّةٍ «لا»، فالمبنى صعبٌ جدّاً على أشخاصٍ مثلِ داليا. فلمن كُتبَ المقال؟ لنا جميعاً: لكلِّ من يستعملُ مبنى أو يبنيه.",
       ["3–6 × «No» → very difficult for wheelchair users", "Who is it for? Everyone who uses or plans buildings."], title="The result",
       stop=QC("What makes a building easy for Dalia?", ["no steps, wide spaces and low sinks", "high shelves", "many stairs"], 0)),
    WORDS("أعمالُ البيت، household chores.",
          [("🍳", "cook", "يطبخ"), ("🍽️", "do the washing-up", "يجلي الصحون"), ("👕", "iron", "يكوي الملابس"), ("🧺", "keep my room tidy", "يحافظُ على ترتيبِ غرفته"), ("🧽", "clean", "ينظّف"), ("🌀", "vacuum", "ينظّفُ بالمكنسةِ الكهربائيّة"), ("🫧", "wash and dry", "يغسلُ وينشّف")], title="Household chores",
          stop=QC("You use an iron to ___ clothes.", ["iron", "vacuum", "cook"], 0)),
    CHAT("نروي بكلماتِنا ما تقولُه داليا لصديقتِها، والتسجيلُ الكاملُ مع معلّمِك: المغاسلُ المنخفضةُ تساعدُها، والموقدُ العالي يصعّبُ الطبخ.",
         [("👧", "Low sinks also mean that I can do the washing-up."), ("👧", "I can't cook on the cooker. It's too high."), ("👧", "I can wash and dry clothes if I need to."), ("👧", "I can vacuum the carpets, and I can clean the floor with a mop."), ("🙂", "You can do nearly all the things I can do in a house, Dalia!", True)], title="Dalia and her friend · retold"),
    SENT("القاعدة: can للقدرة، وشكلُها واحدٌ مع كلِّ الضمائر: لا نضيفُ s، ولا نستعملُ do. والفعلُ بعدَها بلا to.",
         [("I can run five kilometres.", ["can run"], "أستطيعُ أن أركض", "🏃"), ("He can't play tennis.", ["can't play"], "لا يستطيع", "🎾"), ("Can you tidy the house?", ["Can", "tidy"], "هل تستطيع؟", "❓"), ("Yes, I can. / No, I can't.", ["can", "can't"], None, "🙂")], title="can / can't",
         stop=QC("Which is correct?", ["She can cook.", "She cans cook.", "She can to cook."], 0)),
    CHAT("وحوارٌ قصير: هالة لا تعرفُ كيف تشغّلُ الميكروويف!",
         [("👧", "I can't use this microwave!"), ("👩", "Really? It's easy!", True), ("👧", "But I can't work it out."), ("👩", "No problem! My mum can make a meal in it.", True), ("👧", "I'm sure she can do that, but I only want to heat some milk!")], title="Hala and Sana"),
])
L.life("مين بيساعد بالبيت؟", [
    S("home", "mom", "Can you do the washing-up today?", card=("🍽️", "do the washing-up")),
    S("home", "boy", "Yes, I can. بس I can't iron! بخاف أحرق القميص.", p="boy:think", card=("👕", "can't iron")),
    S("home", "girl", "أنا I can iron. وأنت vacuum the living room.", card=("🌀", "vacuum")),
    S("home", "boy", "تمام. Can Dad cook today?", card=("🍳", "cook")),
    S("home", "mom", "Yes, he can. اليوم مقلوبة!", stop=QC("Can the boy iron?", ["No, he can't.", "Yes, he can.", "No, he doesn't."], 0)),
    CAREER("mom", "مين بيصمم مباني مناسبة للجميع بشغله؟ مهندسة إمكانية الوصول: Wheelchair users can enter without steps.", "abdali", "مهندسةُ البناء", set="home"),
])
L.level(1, [
    QM("Match the chore and the picture.", [("🍳", "cook"), ("🍽️", "do the washing-up"), ("👕", "iron"), ("🌀", "vacuum"), ("🫧", "wash and dry"), ("🧺", "keep my room tidy")]),
    QC("Who is Dalia's article for?", ["everyone who uses buildings, so they think about wheelchair users", "only doctors", "only children"], 0),
    QTF("If three to six answers are «No», the building is easy for wheelchair users.", False),
    QC("Tick the correct rule.", ["Can has the same form for all persons.", "Can has different forms for different persons."], 0),
])
L.level(2, [
    "Complete the conversation with can or can't.",
    QF("Complete:", "Hala: I ___ use this microwave!", ["can't", "can", "cans"], 0),
    QF("Complete:", "Hala: But I ___ work it out.", ["can't", "can", "don't can"], 0),
    QF("Complete:", "Sana: No problem! My mum ___ make a meal in it.", ["can", "cans", "can't"], 0),
    QF("Complete:", "Hala: I'm sure she ___ do that, but I only want to heat some milk.", ["can", "can't", "cans"], 0),
    QERR("One sentence has a mistake. Find it.", ["I can run five kilometres.", "He cans play tennis.", "Can you tidy the house?"], 1,
         ["He can play tennis.", "He can plays tennis.", "He can to play tennis."], 0, why="can has the same form for all persons, and the verb after it has no -s and no to."),
    QSAY("Ask and answer:", [("🧺", "Can you keep your room tidy?"), ("🙂", "Yes, I can.")]),
])
L.level(3, [
    QWRITE("Which household chores can you do? Which can't you do? Write four sentences.", ["two with can", "two with can't"], min=20,
           checks=[("can", r"\bcan\b"), ("can't", r"can'?t|cannot")],
           model="I can do the washing-up and I can keep my room tidy. I can't iron very well. I can't cook a full meal yet, but I can make eggs."),
    QWRITE("Use Dalia's questions for your school. Is it suitable for wheelchair users? Why?", ["steps", "floors", "toilets and sinks"], min=25,
           model="Our school isn't very suitable. There are steps at the door and there isn't a lift, so a wheelchair user can't access the upper floor. But the classrooms are big, so there are wide spaces."),
])
L.quiz([QC("Can you cook? No, I ___.", ["can't", "don't", "am not"], 0), QC("You ___ the carpets with a vacuum cleaner.", ["vacuum", "iron", "cook"], 0), QC("She can ___ the guitar.", ["play", "plays", "to play"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 4A
L = B.lesson(4, "u2-04-reading-house-home", "Reading and Vocabulary: what makes your house a home?", "18–19",
             "Speaking: what do you miss when you are away from home (the food, your bedroom, your friends, your things, your routines)?; Active reading, predicting: before you read, look at the title and the photos to guess what the text is about; «What makes your house a home?» by Huda Albanna, student and future journalist: a home is a place where someone lives and feels comfortable (a house, a flat or even a boat), a house is always a building; in most houses there are rooms for different activities (eat in the kitchen, sleep in the bedrooms, wash in the bathroom, relax in the living room); "
             "Huda's favourite room is her bedroom; her dad loves reading in the comfortable armchair in the living room; her younger brother plays in the big garden; her older sister is away at university, so her bedroom is the room for ironing; her mum cooks really well, so she's usually in the kitchen; when Huda is away she feels homesick and misses her games, books, photographs and family routines; the house is noisy in the morning before work and school; good neighbours are friendly, respect privacy, offer help and take part in neighbourhood events; adjectives and their opposites (traditional–modern, empty–full, uncomfortable–comfortable, small–big, quiet–noisy, same–different, terrible–fantastic, normal–special, light–dark); complete the text about a flat in Amman; reflect: what makes a good neighbour?",
             ["Predicts what a text is about from its title and photos", "Answers detail questions about a text", "Uses nine pairs of opposite adjectives to describe homes"])
L.big("البيتُ جدرانٌ وسقف… لكنْ متى يصبحُ البيتُ «بيتي»؟ رائحةُ طبخِ أمّي؟ ضجيجُ الصباح؟ الجيران؟", None, emoji="🏡")
L.trial("Try first:", [QC("The opposite of «noisy» is:", ["quiet", "full", "dark"], 0)])
L.film("What makes your house a home?", [
    H("درسُ قراءة. المهارة: التوقّع، predicting. قبلَ أن نقرأ، ننظرُ إلى العنوانِ والصور، ونخمّنُ موضوعَ النصّ.", "House or home?", kick="Lesson 4A", sub="Predicting"),
    SP("أوّلُ فكرةٍ في النصّ: كلمتا house وhome ليستا بالمعنى نفسِه.",
       ("a house 🏠", ["always a building", "four walls and a roof", "usually in a street with other houses"]),
       ("a home 💛", ["a place where you live and feel comfortable", "a house, a flat or even a boat!"]), title="house ≠ home",
       stop=QC("Can a boat be a home?", ["Yes", "No"], 0)),
    EPAGE("هدى تحكي عن عائلتِها: كلُّ واحدٍ له مكانُه المفضّل في البيت.",
          ["My favourite room is my bedroom. It has all my stuff in it and I love it.", "My dad loves reading in the comfortable armchair in the living room.", "My younger brother spends a lot of time in the big garden.", "My older sister is away at university, so her bedroom is the room for ironing.", "And my mum can cook really well, so she's usually in the kitchen."], title="Huda's family", hl=["bedroom", "armchair", "garden", "ironing", "kitchen"],
          stop=QC("Why is the ironing in Huda's sister's room?", ["Her sister is away at university.", "It's the biggest room.", "Her sister loves ironing."], 0)),
    EPAGE("وحينَ تبتعدُ هدى عن البيت تشعرُ بالحنين، homesick: تشتاقُ إلى ألعابِها وكتبِها وصورِها، وإلى روتينِ العائلة: البيتُ صاخبٌ صباحاً، ورائحةُ طبخِ أمّها مساءً.",
          ["When I'm away from home, I sometimes feel homesick.", "I miss all my games, my books and my photographs, but I also miss family routines.", "Our house is noisy in the morning before work and school, when it is full of people.", "When I get back in the evening, there is the fantastic smell of my mum's cooking."], title="Homesick", hl=["homesick", "noisy", "full", "fantastic"]),
    EPAGE("والجيران: ودودون، ويحترمونَ خصوصيّةَ الآخرين، ويساعدونَ عندَ الحاجة، ويشاركونَ في مناسباتِ الحيّ.",
          ["Every summer, all the neighbours talk together in the street.", "They are always friendly but respect other people's privacy.", "They offer help when it is needed and always participate in neighbourhood events."], title="Good neighbours", hl=["friendly", "respect", "offer help"]),
    VFORM("صفاتٌ وأضدادُها من النصّ.",
          [("modern", "traditional", "🏛️"), ("full", "empty", "📭"), ("comfortable", "uncomfortable", "💺"), ("big", "small", "🔍"), ("noisy", "quiet", "🤫"), ("different", "same", "🟰"), ("fantastic", "terrible", "😖"), ("special", "normal", "⭐"), ("dark", "light", "☀️")], title="Opposites",
          stop=QC("The opposite of «full» is:", ["empty", "light", "quiet"], 0)),
    SENT("ونستعملُها في وصفِ شقّةٍ في عمّان: من الطبيعيّ في عمّان أن تسكنَ في شقّة، وشقّتُنا مضيئةٌ لأنّها في الطابقِ الأخير، لكنّها صاخبةٌ لأنّها في وسطِ المدينة.",
         [("In Amman, it's normal to live in an apartment.", ["normal"], None, "🏢"), ("It's really light because it's on the top floor.", ["light"], None, "☀️"), ("It's very noisy because we're in the city centre.", ["noisy"], None, "🚗"), ("The streets are always full of people.", ["full"], None, "👥"), ("It's quite a modern home, not like my grandparents' traditional house.", ["modern", "traditional"], None, "🏡")], title="A flat in Amman"),
])
L.life("الجار الطيّب", [
    S("street", "boy", "جارنا أبو سامي ساعدنا لما تعطّلت السيارة.", card=("🤝", "offer help")),
    S("street", "girl", "He's a good neighbour. He's friendly and he offers help.", card=("😊", "a good neighbour")),
    S("street", "boy", "بس ما بيتدخل بخصوصياتنا: He respects our privacy.", card=("🚪", "respect privacy")),
    S("street", "girl", "وإحنا؟ Are we good neighbours?", p="girl:think", card=("❓", "Are we?")),
    S("street", "boy", "إن شاء الله! منشارك بكل مناسبات الحارة.", stop=QC("A good neighbour …", ["offers help and respects privacy", "is always noisy", "never talks to anyone"], 0)),
    CAREER("girl", "هدى بدها تصير صحفية. مين بيكتب مقالات زي مقالها؟ الصحفي: a future journalist.", "radio-studio", "الصحفيّة", set="street"),
])
L.level(1, [
    QBINS("Active reading: predicting. What helps you guess?", [("Helps ✅", ""), ("Doesn't help ✗", "")], [("the title", 0), ("the photos", 0), ("the last word of the text", 1), ("the page number", 1)]),
    QM("Match the adjectives and their opposites.", [("traditional", "modern"), ("empty", "full"), ("uncomfortable", "comfortable"), ("small", "big"), ("quiet", "noisy"), ("same", "different"), ("terrible", "fantastic"), ("normal", "special"), ("light", "dark")]),
])
L.level(2, [
    "Answer the questions about the text.",
    QC("What do people usually do in the living room?", ["relax", "sleep", "wash"], 0),
    QC("Where does Huda like to be in her house?", ["in her bedroom", "in the garden", "in the kitchen"], 0),
    QC("Which is Huda's father's favourite place?", ["the comfortable armchair in the living room", "the garden", "the kitchen"], 0),
    QC("Who usually makes the meals in Huda's house?", ["her mum", "her dad", "her sister"], 0),
    QC("What objects does Huda miss?", ["her games, books and photographs", "her bed and TV", "her phone"], 0),
    QC("When is Huda's house noisy?", ["in the morning before work and school", "at night", "in the summer"], 0),
    "Complete the text with adjectives.",
    QF("Complete:", "In Amman, it's ___ to live in an apartment.", ["normal", "special", "empty"], 0),
    QF("Complete:", "It's really ___ because it's on the top floor where it's often sunny.", ["light", "dark", "quiet"], 0),
    QF("Complete:", "You can hear traffic all the time and the streets are always ___ of people.", ["full", "empty", "light"], 0),
])
L.level(3, [
    QWRITE("What do you miss when you are away from home? What makes your house a home?", ["things you miss", "family routines", "two opposite adjectives"], min=30,
           model="When I'm away from home, I miss my grandma's cooking and my comfortable bed. Our house is noisy in the evening because all my cousins visit, but I love it. It's a home because my family is there."),
    QWRITE("Reflect: What makes a good neighbour? Are you one?", ["two qualities", "an example"], min=20,
           model="A good neighbour is friendly and offers help, but respects your privacy. I think I'm a good neighbour because I help our old neighbour carry her shopping."),
])
L.quiz([QC("«homesick» means:", ["sad because you miss home", "ill at home", "happy at home"], 0), QC("A house is always ___.", ["a building", "a boat", "a feeling"], 0), QC("The opposite of «traditional»:", ["modern", "normal", "special"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 5A
L = B.lesson(5, "u2-05-roommates-do-make", "Listening and Vocabulary: roommates", "20",
             "What makes a good (and bad) roommate when you share a room on holiday or at university?; number five qualities in order of importance (a clean and tidy person, a quiet person, a person with the same interests, a person with healthy habits, a generous person who shares books and games) and compare with a partner; listening to an interview (QAIRA retells it): Husam and his family visit Amman because his cousin studies there; the university matches students with the same interests using a questionnaire; Osama wanted to live with someone new he could be friends with and before university he suggested they meet; "
             "collocations with do and make: do a questionnaire, do its best, make a new friend, make suggestions (also do homework, do the washing-up, make a meal, make a mistake); in groups, write five questions for a roommate questionnaire, choose the best ten, ask them and find the best roommate.",
             ["Ranks the qualities of a good roommate and explains why", "Listens for specific information in an interview", "Uses collocations with do and make"])
L.big("ستعيشُ في غرفةٍ واحدةٍ مع شخصٍ لا تعرفُه مدّةَ سنة! ما الصفةُ الأهمُّ عندك: النظافة؟ الهدوء؟ الاهتماماتُ نفسُها؟", None, emoji="🛏️")
L.trial("Try first:", [QC("I want to ___ a new friend.", ["make", "do", "have"], 0)])
L.film("A good roommate", [
    H("درسُ استماع: شريكُ الغرفة، roommate. في الرحلة أو في سكنِ الجامعة، قد تشاركُ غرفتَك مع شخصٍ آخر. فما الذي يجعلُه شريكاً جيّداً؟", "Roommates", kick="Lesson 5A", sub="Listening"),
    WORDS("خمسُ صفاتٍ نرتّبُها حسبَ أهميّتِها عندنا.",
          [("🧺", "a clean and tidy person", "نظيفٌ ومرتّب"), ("🤫", "a quiet person", "هادئ"), ("🎮", "a person with the same interests", "اهتماماتُه مثلُ اهتماماتي"), ("🥗", "a person with healthy habits", "عاداتُه صحّيّة"), ("🎁", "a generous person", "كريمٌ يشاركُ أشياءَه")], title="Roommate qualities"),
    CHAT("ونقارنُ بزميل: رقمُ واحدٍ عندي النظافة، وعندَه الاهتماماتُ المشتركة.",
         [("👦", "Number 1 for me is a clean and tidy person."), ("👧", "The most important one for me is a person with the same interests.", True), ("👧", "It's easy to talk about things if you share the same interests.", True)], title="Compare"),
    TALE("نروي المقابلةَ بكلماتِنا، والتسجيلُ الكاملُ مع معلّمِك: حسام وعائلتُه يزورونَ عمّان، لأنّ ابنَ عمِّه يدرسُ في جامعتِها.",
         "city", [("🎓", 820, 380, "glow", 1.4), ("👨‍👩‍👦", 560, 560, "walk", 1.1, (760, 560)), ("🏢", 1150, 420, "pop", 1.2)], cap="An interview · retold",
         stop=QC("Why did Husam's family visit Amman?", ["Husam's cousin is studying there.", "Husam is going to university there next year.", "Husam wants to do a questionnaire."], 0)),
    CHAT("الجامعةُ ترى أنّ الأهمَّ أن يكونَ الطالبانِ باهتماماتٍ متشابهة، فتطلبُ من الطلّابِ تعبئةَ استبيان. وأسامة، طالبٌ هناك، أرادَ شخصاً جديداً يصادقُه، واقترحَ أن يلتقيا قبلَ بدءِ الدراسة.",
         [("🎙️", "Before students start at the university, they do a questionnaire."), ("🎙️", "The university will do its best to match people with similar interests."), ("👦", "I wanted to make a new friend when I got there.", True), ("👦", "I suggested to my roommate that we should meet before we started.", True)], title="Osama · retold",
         stop=QC("Osama wanted to live with …", ["someone new he could be friends with", "a friend from school", "someone from his town"], 0)),
    THEN("do أم make؟ نقولُ do غالباً للأعمالِ والمهامّ، وmake غالباً لما نصنعُه أو ننتجُه. لكنْ أحفظُ كلَّ تعبيرٍ كما هو.", "do", "make",
         [("📋", "a questionnaire", 0), ("💪", "your best", 0), ("📝", "homework", 0), ("🍽️", "the washing-up", 0), ("🤝", "a new friend", 1), ("💡", "suggestions", 1), ("🍲", "a meal", 1), ("❌", "a mistake", 1)], title="do or make?",
         stop=QC("He could ___ suggestions about things to take.", ["make", "do", "have"], 0)),
])
L.life("استبيان شريك الغرفة", [
    S("class", "teacher", "رحلة المدرسة لعجلون! كل اثنين بغرفة. اكتبوا أسئلة الاستبيان.", card=("📋", "a questionnaire")),
    S("class", "boy", "What time do you usually go to bed?", card=("🛏️", "go to bed")),
    S("class", "girl", "Are you a tidy person?", card=("🧺", "tidy")),
    S("class", "boy", "Do you share your games and books?", p="boy:happy", card=("🎁", "generous")),
    S("class", "teacher", "حلو! هيك بتلاقوا the best roommate.", stop=QC("Which is a good roommate question?", ["Are you a quiet person?", "What is your phone number?", "How much money have you got?"], 0)),
    CAREER("teacher", "مين بيوزّع الطلاب عالغرف بالجامعة؟ مشرف السكن: We do our best to match students.", "amman-library", "مشرفُ السكنِ الجامعيّ"),
])
L.level(1, [
    QO("Order the qualities for YOU (1 = very important). There is no wrong answer; then explain to a partner.", ["a clean and tidy person", "a quiet person", "a person with the same interests", "a person with healthy habits", "a generous person"]),
    "Listen (retold) and choose.",
    QC("The university thinks it's very important to match students …", ["with the same interests", "from the same town", "who study the same subjects"], 0),
    QC("Before university started, Osama suggested to his roommate …", ["that they should meet before they started", "a list of things to bring", "that they learnt to cook and clean"], 0),
])
L.level(2, [
    "Complete with do or make.",
    QF("Complete:", "Before students start at the university, they ___ a questionnaire.", ["do", "make", "have"], 0),
    QF("Complete:", "The university will ___ its best to match people with similar interests.", ["do", "make", "get"], 0),
    QF("Complete:", "Osama wanted to ___ a new friend when he got there.", ["make", "do", "get"], 0),
    QF("Complete:", "He could ___ suggestions about which things to take, for example a microwave.", ["make", "do", "go"], 0),
    QBINS("do or make?", [("do", ""), ("make", "")], [("homework", 0), ("the washing-up", 0), ("exercise", 0), ("a meal", 1), ("a mistake", 1), ("a cake", 1)]),
])
L.level(3, [
    QWRITE("You are going on holiday with a friend and you will share a room. Write five questions for a roommate questionnaire.", ["habits", "interests", "tidiness", "sleep"], min=25, checks=[("a question mark", r"\?")],
           model="1 What time do you go to bed? 2 Are you a tidy person? 3 Do you like listening to music at night? 4 What do you like doing in your free time? 5 Do you share your things?"),
])
L.quiz([QC("A roommate is …", ["a person who shares a room with you", "a big room", "a room at school"], 0), QC("___ your best!", ["Do", "Make", "Have"], 0), QC("Don't worry. Everyone ___ mistakes.", ["makes", "does", "has"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 6A
L = B.lesson(6, "u2-06-speaking-flat-aqaba", "Speaking: asking for information", "21",
             "An online advert: «Modern, tidy flat, Aqaba, Jordan», new on the website today, 4 guests, 2 bedrooms, 4 beds, a quiet flat only 10 minutes' walk from the beach, available now, minimum two nights; where is the flat, is it suitable for a holiday, is it ready for rent?; dialogue: Amal phones Suha to rent the flat for a week's holiday (How many bathrooms are there? Just one. Is there a shower? Yes, a bath and a new shower. Has the flat got a garden? Can we cook outside? A small garden and a BBQ. What do you mean by «small»? Space for four people. What's that noise? The washing machine. Have you got a dishwasher? Sorry, no. From Saturday to Saturday, the 9th until the 16th, but that's tomorrow!); "
             "Speaking box: Can you give me some information about …? How many … are there? Is there a …? Has the flat got a …? Can we …? What do you mean by …? Have you got a …?; role play: ask for and give information about a place to rent.",
             ["Reads an advert and finds the key information", "Asks for information politely with Can you give me some information about …? and other questions", "Role plays a phone call to rent a holiday flat"])
L.big("ستستأجرُ عائلتُك شقّةً في العقبةِ لأسبوع. قبلَ أن تدفعَ، ما الأسئلةُ التي يجبُ أن تسألَها؟", "aqaba", emoji="🏖️")
L.trial("Try first:", [QC("___ bathrooms are there?", ["How many", "How much", "What"], 0)])
L.film("A holiday flat in Aqaba", [
    H("درسُ محادثة: نطلبُ معلوماتٍ عن شقّةٍ للإيجار. نقرأُ الإعلان، ثمّ نسمعُ مكالمةَ أمل، ونتعلّمُ عباراتِ السؤالِ المهذّبة.", "Asking for information", kick="Lesson 6A", sub="Speaking"),
    EPAGE("الإعلان: شقّةٌ حديثةٌ مرتّبةٌ في العقبة. جديدٌ على الموقعِ اليوم. لأربعةِ ضيوف، غرفتا نوم، أربعةُ أسرّة. هادئة، وعلى بُعدِ عشرِ دقائقَ مشياً من الشاطئ. متاحةٌ الآن، وأقلُّ مدّةٍ ليلتان.",
          ["Modern, tidy flat · Aqaba, Jordan", "*NEW ON THE WEBSITE TODAY*", "4 Guests · 2 Bedrooms · 4 Beds", "Description: quiet flat, only 10 minutes' walk from the beach.", "Available now! Minimum two nights."], title="The advert", hl=["Aqaba", "10 minutes' walk from the beach", "Available now!"],
          stop=QC("Is the flat ready for rent? How do you know?", ["Yes, it says «Available now!»", "No, it's new.", "We don't know."], 0)),
    CHAT("أمل تتّصلُ بسهى صاحبةِ الشقّة.",
         [("👩", "Hi. My name's Amal. My family are coming to Aqaba for a week's holiday."), ("👩", "Can you give me some information about the holiday flat for rent?"), ("👱‍♀️", "Yes, of course. How can I help?", True), ("👩", "How many bathrooms are there?"), ("👱‍♀️", "Just one.", True), ("👩", "Is there a shower?"), ("👱‍♀️", "Yes. There's a bath and a new shower.", True)], title="Amal and Suha 1"),
    CHAT("ثمّ تسألُ عن الحديقة، وتطلبُ توضيحاً لكلمةِ «صغيرة».",
         [("👩", "Has the flat got a garden? Can we cook outside?"), ("👱‍♀️", "There's a small garden and a BBQ.", True), ("👩", "What do you mean by «small»?"), ("👱‍♀️", "Well, there's space for four people.", True), ("👩", "What's that noise?"), ("👱‍♀️", "That's just the washing machine.", True), ("👩", "Have you got a dishwasher? I hate washing up!"), ("👱‍♀️", "Um, sorry, no.", True)], title="Amal and Suha 2",
         stop=QC("Has the flat got a dishwasher?", ["No, it hasn't.", "Yes, it has.", "We don't know."], 0)),
    CHAT("وأخيراً: التاريخ. أمل تريدُ من السبتِ إلى السبت: من التاسعِ إلى السادسَ عشر… لكنّ التاسعَ هو غداً!",
         [("👱‍♀️", "So when do you want to rent the flat?", True), ("👩", "From Saturday to Saturday."), ("👱‍♀️", "That's the 16th until …", True), ("👩", "No, the 9th until the 16th."), ("👱‍♀️", "The 9th? But that's tomorrow.", True), ("👩", "Yes. Is that OK? See you tomorrow, about 12 p.m.!")], title="When?",
         stop=QC("When does Amal want to arrive?", ["tomorrow, the 9th", "on the 16th", "next month"], 0)),
    SL("صندوقُ المحادثة: عباراتٌ نطلبُ بها المعلومات.",
       ["Can you give me some information about the flat for rent?", "How many bathrooms are there?", "Is there a shower?", "Has the flat got a garden?", "Can we cook outside?", "What do you mean by «small»?", "Have you got a dishwasher?"], title="Asking for information"),
])
L.life("نحجز شاليه", [
    S("home", "dad", "لقيت شاليه بالبحر الميت. اتّصل واسأل.", card=("📞", "Call and ask")),
    S("home", "boy", "Hello! Can you give me some information about the chalet?", card=("ℹ️", "some information")),
    S("home", "boy", "How many bedrooms are there? Is there a swimming pool?", card=("🏊", "Is there …?")),
    S("home", "boy", "الرجل قال الغرفة «big»… What do you mean by «big»?", p="boy:think", card=("❓", "What do you mean by …?")),
    S("home", "dad", "شاطر! هيك بتعرف كل التفاصيل قبل ما تدفع.", stop=QC("To check a word, ask: …", ["What do you mean by …?", "How many …?", "Is there …?"], 0)),
    CAREER("dad", "مين بيرد على أسئلة الناس عن الفنادق بشغله؟ موظّف الاستقبال: How can I help?", "aqaba2", "موظّفُ الاستقبال", set="home"),
])
L.level(1, [
    QC("Where is the flat?", ["in Aqaba, Jordan", "in Amman", "in Petra"], 0),
    QC("Is it suitable for a holiday? Why?", ["Yes, it's quiet and only 10 minutes' walk from the beach.", "No, it's very noisy.", "No, it's far from the beach."], 0),
    QTF("There are two bathrooms in the flat.", False),
    QTF("There's a small garden and a BBQ.", True),
    QTF("The noise is the dishwasher.", False),
])
L.level(2, [
    QM("Match the questions and the answers.", [("How many bathrooms are there?", "Just one."), ("Is there a shower?", "Yes, a bath and a new shower."), ("What do you mean by «small»?", "There's space for four people."), ("Have you got a dishwasher?", "Sorry, no."), ("What's that noise?", "That's just the washing machine.")]),
    QF("Complete:", "Can you give me some ___ about the flat?", ["information", "informations", "an information"], 0),
    QF("Complete:", "___ the flat got a garden?", ["Has", "Have", "Is"], 0),
    QSAY("Role play. Ask:", [("ℹ️", "Can you give me some information about the flat for rent?"), ("🛏️", "How many bedrooms are there?")]),
])
L.level(3, [
    QWRITE("Role play: you want to rent a flat in Petra for your family. Write five questions to ask the owner.", ["How many …?", "Is there …?", "Has the flat got …?", "What do you mean by …?"], min=25, checks=[("a question mark", r"\?"), ("How many", r"[Hh]ow many")],
           model="Can you give me some information about the flat? How many bedrooms are there? Is there a kitchen? Has the flat got a balcony? What do you mean by «near the centre»?"),
])
L.quiz([QC("«Available now» means:", ["You can rent it now.", "It's closed.", "It's new."], 0), QC("___ there a shower?", ["Is", "Are", "Has"], 0), QC("A polite way to start:", ["Can you give me some information about …?", "Give me information!", "Tell me now."], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 7A
L = B.lesson(7, "u2-07-writing-my-room", "Writing: a description of a place", "22–23",
             "Ghada's online post about her bedroom: always clean and tidy because she likes to know where her stuff is; she loves art, so there are pictures by her favourite artists on the walls; she sometimes draws at her round table; a big purple armchair in front of the window (she often goes to sleep in it because it's so comfortable); a big bed with green covers next to the window; a big wardrobe with a mirror opposite the bed; at weekends her friends come over and they do crafts and talk; she likes her room because it's comfortable and shows her personality and interests; true or false (clean and tidy ✓, the armchair is uncomfortable ✗, a bed next to the window ✓, she likes spending time with friends ✓, there isn't a mirror ✗); "
             "complete Saeed's post (never messy, books on the desk, a comfortable chair in front of it, light blue like his football team, signed posters on the wall, a big bed under the window so it's light in the morning, a big wardrobe but not many clothes); Writing box: opening (a general description), description (furniture, parts of a room, prepositions of place, hobby or interest, adjectives, linkers and/because/but/so), conclusion (why you like your room); writing task: describe your bedroom.",
             ["Reads a description of a room and checks details", "Plans a description with an opening, a description and a conclusion", "Writes a description of a bedroom with furniture, prepositions, adjectives and linkers"])
L.big("غرفتُك تحكي عنك: ألوانُها، وما على جدرانِها، وما على مكتبِك. لو رآها غريب، ماذا سيعرفُ عنك؟", None, emoji="🖼️")
L.trial("Try first:", [QC("There's a big bed ___ the window, so it's light in the morning.", ["under", "in", "between"], 0)])
L.film("A description of a place", [
    H("درسُ كتابة: وصفُ مكان. نقرأُ منشورَ غادة عن غرفتِها، ثمّ منشورَ سعيد، ثمّ نتعلّمُ خطّةَ الوصف، ونكتبُ عن غرفتِنا.", "My room", kick="Lesson 7A", sub="Writing"),
    EPAGE("غادة تبدأُ بوصفٍ عامّ: غرفتي دائماً نظيفةٌ مرتّبة، لأنّني أحبُّ أن أعرفَ مكانَ أشيائي. وأحبُّ الفنّ، لذلك على الجدرانِ لوحاتٌ لفنّانيَّ المفضّلين.",
          ["My room is always clean and tidy because I like to know where all my stuff is.", "I love art, so there are pictures by my favourite artists on the walls.", "I sometimes sit at my round table and draw."], title="Ghada · opening", hl=["clean and tidy", "because", "so"]),
    EPAGE("ثمّ التفاصيل: كرسيٌّ بنفسجيٌّ كبيرٌ أمامَ النافذة تنامُ فيه أحياناً لأنّه مريحٌ جدّاً، وسريرٌ كبيرٌ بأغطيةٍ خضراءَ بجانبِ النافذة، ومقابلَ السريرِ خزانةٌ عليها مرآةٌ كبيرة.",
          ["There's a big purple armchair in front of the window. I often go to sleep in it because it's so comfortable!", "And there's a big bed with beautiful green covers on it next to the window.", "Opposite the bed there is a big wardrobe for my clothes. There is a big mirror on it."], title="Ghada · description", hl=["in front of", "next to", "Opposite", "on"],
          stop=QC("Is Ghada's armchair uncomfortable?", ["No, it's so comfortable.", "Yes, it is."], 0)),
    EPAGE("والخاتمة: في العطلةِ يأتي أصدقاؤها ويصنعونَ الأشغالَ اليدويّة. وتحبُّ غرفتَها لأنّها مريحةٌ وتُظهرُ شخصيّتَها واهتماماتِها.",
          ["At weekends my friends come over and we do crafts and talk together.", "I really like my room because it's comfortable and shows my personality and interests!"], title="Ghada · conclusion", hl=["I really like my room because"]),
    EPAGE("ومنشورُ سعيد: غرفتُه لا تكونُ فوضويّةً أبداً، والكرسيُّ أزرقُ فاتحٌ بلونِ فريقِه، وعلى الجدارِ صورُ لاعبين موقّعة، والسريرُ تحتَ النافذة فتكونُ الغرفةُ مضيئةً صباحاً.",
          ["I love my bedroom. It's never messy because I'm good at keeping it tidy.", "I've always got lots of books and papers on the desk. There's a comfortable chair in front of it.", "It's light blue because that is the colour of my favourite football team.", "There are some signed posters of my favourite players on the wall.", "There's a big bed under the window, so it's light in the morning when I wake up.", "There is also a big wardrobe in my room, but there aren't many clothes in it."], title="Saeed's post", hl=["messy", "on", "in front of", "wall", "so", "but"]),
    SP("خطّةُ الوصفِ في ثلاثةِ أجزاء.",
       ("Opening → Description", ["General: I love my bedroom, but it's very small.", "Furniture: armchair, bed, desk, wardrobe", "Parts: door, floor, window · Prepositions: on, next to, under", "Your hobby · adjectives · and, because, but, so"]),
       ("Conclusion", ["Say why you like your room:", "I really like my room because it's comfortable.", "I like my room because it's my space."]), title="Writing box"),
])
L.life("غرفتي بتحكي عني", [
    S("home", "girl", "بدي أكتب عن غرفتي. Opening: My room is small but cosy.", card=("1️⃣", "Opening")),
    S("home", "mom", "وشو فيها؟ استعملي prepositions.", card=("2️⃣", "Description")),
    S("home", "girl", "There's a desk next to the window, and my guitar is behind the door. I love music!", p="girl:happy", card=("🎸", "my hobby")),
    S("home", "mom", "والخاتمة؟", card=("3️⃣", "Conclusion")),
    S("home", "girl", "I like my room because it's my space.", stop=QC("The conclusion says …", ["why you like your room", "your age", "your address"], 0)),
    CAREER("mom", "مين بيكتب وصف أماكن بشغله؟ كاتب إعلانات العقارات: a light, modern flat next to the park.", "amman-skyline", "كاتبُ الإعلانات", set="home"),
])
L.level(1, [
    "Read Ghada's post. True or false?",
    QTF("Ghada's room is clean and tidy.", True),
    QTF("Her armchair is uncomfortable.", False),
    QTF("There is a bed next to the window.", True),
    QTF("She likes spending time with her friends.", True),
    QTF("There isn't a mirror in her room.", False),
    QC("Does the post show Ghada's personality and interests?", ["Yes, it shows she loves art and is tidy.", "No."], 0),
])
L.level(2, [
    "Complete Saeed's post with but, in front of, messy, on, so, wall.",
    QF("Complete:", "It's never ___ because I'm good at keeping it tidy.", ["messy", "tidy", "light"], 0),
    QF("Complete:", "I've always got lots of books and papers ___ the desk.", ["on", "in front of", "so"], 0),
    QF("Complete:", "There's a comfortable chair ___ it.", ["in front of", "on", "but"], 0),
    QF("Complete:", "There are some signed posters of my favourite players on the ___.", ["wall", "floor", "ceiling"], 0),
    QF("Complete:", "There's a big bed under the window, ___ it's light in the morning.", ["so", "but", "because"], 0),
    QF("Complete:", "There's a big wardrobe, ___ there aren't many clothes in it.", ["but", "so", "and"], 0),
    QO("Put the parts of the description in order.", ["Opening: a general description of your room", "Description: furniture, where things are, your hobby", "Conclusion: why you like your room"]),
])
L.level(3, [
    QWRITE("Writing task: write a description of your bedroom. Use the Writing box.", ["opening", "furniture + prepositions of place", "your hobby or interest", "adjectives", "and, because, but, so", "conclusion"], min=80,
           checks=[("a preposition of place", r"\b(next to|in front of|opposite|under|between|behind|on)\b"), ("because", r"\bbecause\b"), ("so or but", r"\b(so|but)\b"), ("a conclusion", r"(like|love) my (bed)?room")],
           model="I love my bedroom, but it's quite small. It's always tidy because I share it with my brother.\n\nThere are two beds next to the wall, and there's a big window between them. There's a desk in front of the window, so it's light when I study. I'm a football fan, so there's a poster of the Jordanian national team on the wall opposite the door. There's a green rug on the floor and a wardrobe behind the door.\n\nI really like my room because it's comfortable and it's my space!"),
])
L.quiz([QC("Which part says why you like your room?", ["the conclusion", "the opening", "the description"], 0), QC("I'm a football fan, ___ there's a poster on my wall.", ["so", "but", "because"], 0), QC("«messy» means:", ["untidy", "light", "comfortable"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ Life skills 1
L = B.lesson(8, "ls1-01-time-wasters", "Life Skills: how to avoid time wasters", "24–25",
             "Your study habits: where do you usually study? do you check your phone or go on social media when you study? is your desk always tidy? what's your favourite time for studying?; «Watch out for time wasters!»: Fadi is untidy, his school bag is a mess and he wastes time looking for his homework, books, a ruler or a rubber (advice: tidy your desk, bag and pencil case now and every day, put everything you need on your desk before you start); Laila's biggest problem is social media, she gets a message every few minutes (advice: reduce your contacts, keep close friends and family, put your phone on silent); Ziad can't concentrate and thinks about TV programmes and football (advice: give yourself a reward, after forty-five minutes have a short break, then start again); "
             "listening: an expert's advice (QAIRA retells it): find somewhere quiet to study, close your email and social media and turn off notifications, switch off your phone or put it in another room, remove magazines, books, photos and games from your desk, say «no» to people when you're busy; order the tips; quiz: how many hours a week do you have free for studying? (there are 168 hours in a week: sleep, meals, school, travel, jobs at home, activities, friends, TV, social media); project: find your time wasters, make a plan, follow it for a week and report to the class.",
             ["Identifies common time wasters when studying", "Gives and follows practical advice to avoid them", "Calculates free study hours from the 168 hours in a week and makes a one-week plan"])
L.big("تجلسُ لتدرسَ ساعة، فتمضي الساعةُ بين إشعارٍ ورسالةٍ وبحثٍ عن الممحاة… أين يذهبُ وقتُك؟", None, emoji="⏳")
L.trial("Try first:", [QN("How many hours are there in a week? (24 × 7)", 168)])
L.film("Watch out for time wasters!", [
    H("مهاراتُ الحياة: كيف نتجنّبُ مضيّعاتِ الوقت، time wasters. ثلاثةُ طلّابٍ يرسلونَ مشكلاتِهم، وموقعٌ يعطيهم النصيحة.", "Time wasters", kick="Life Skills", sub="How to avoid them"),
    EPAGE("فادي: فوضويٌّ جدّاً، حقيبتُه في فوضى، ويضيّعُ وقتاً طويلاً يبحثُ عن واجبِه وكتبِه ومسطرتِه وممحاتِه. النصيحة: رتّبْ مكتبَك وحقيبتَك ومقلمتَك الآن وكلَّ يوم، وضعْ كلَّ ما تحتاجُه على المكتبِ قبلَ أن تبدأ.",
          ["Fadi: I'm really untidy. My school bag is a mess and I can never find anything on my desk.", "Our advice: First, tidy your desk, your bag and your pencil case. Do it now and do it every day!", "Before you start your homework, put everything you need on your desk."], title="Fadi", hl=["untidy", "tidy your desk"]),
    EPAGE("ليلى: مشكلتُها وسائلُ التواصل، تصلُها رسالةٌ كلَّ بضعِ دقائق. النصيحة: قلّلي عددَ جهاتِ الاتّصال، واحتفظي بالأصدقاءِ المقرّبينَ والعائلة، وضعي الهاتفَ على الصامتِ وقتَ الدراسة.",
          ["Laila: For me the biggest problem is social media. I get a message every few minutes.", "Our advice: Why don't you reduce the number of your contacts? Keep your close friends and family.", "It's also a good idea to put your phone on silent when you do your homework."], title="Laila", hl=["social media", "on silent"]),
    EPAGE("زياد: لا يستطيعُ التركيز، يفكّرُ في برامجِه ومباراةِ فريقِه. النصيحة: كافئْ نفسَك: بعدَ خمسٍ وأربعينَ دقيقة، خذْ استراحةً قصيرة: اتّصلْ بصديق أو كُلْ وجبةً خفيفة، ثمّ عُدْ إلى الدراسة.",
          ["Ziad: Sometimes when I do my homework, I can't concentrate.", "Our advice: You can concentrate better if you give yourself a reward.", "After forty-five minutes, stop studying and have a short break. Then start studying again."], title="Ziad", hl=["concentrate", "forty-five minutes", "short break"],
          stop=QC("Who needs to have a short break after studying for some time?", ["Ziad", "Fadi", "Laila"], 0)),
    SL("ونصائحُ خبيرٍ نرويها بكلماتِنا، والتسجيلُ الكاملُ مع معلّمِك:",
       ["• Find somewhere quiet to study, for example your bedroom or the library.", "• Close your email and social media and turn off your notifications.", "• Switch off your phone or put it in another room.", "• Remove magazines, books, photos and computer games from your desk.", "• Say «no» to people when you're busy."], title="Life Skills box",
       stop=QC("Where should you put your phone?", ["in another room", "on your desk", "in your hand"], 0)),
    ST("كم ساعةً في الأسبوع؟ أربعٌ وعشرونَ ضربَ سبعة: مئةٌ وثمانٍ وستّون. نطرحُ منها النومَ والوجباتِ والمدرسةَ وكلَّ الأنشطة، فيبقى وقتُ الدراسة.", 168, "hours in a week"),
    SL("مثال: نومٌ تسعُ ساعاتٍ كلَّ يوم يساوي ثلاثاً وستّين. مدرسةٌ سبعُ ساعاتٍ خمسةَ أيّام تساوي خمساً وثلاثين. هكذا نحسبُ كلَّ نشاط.",
       ["sleep: 9 × 7 = 63", "school: 7 × 5 = 35", "meals: 2 × 7 = 14", "…", "168 − (all activities) = hours free for studying"], title="Quiz: how many free hours?"),
])
L.life("خطتي لأسبوع", [
    S("home", "boy", "حسبتها: بعد كل شي ضايلي 20 ساعة بالأسبوع للدراسة.", card=("🧮", "20 hours free")),
    S("home", "girl", "وشو أكبر time waster عندك؟", card=("⏳", "time waster")),
    S("home", "boy", "Social media! I check my phone every five minutes.", p="boy:think", card=("📱", "social media")),
    S("home", "girl", "خطتك: Switch off your phone and put it in another room.", card=("📴", "switch off")),
    S("home", "boy", "وبعد أسبوع بخبّر الصف شو زبط وشو ما زبط.", stop=QC("What is the project?", ["Make a plan, follow it for a week and tell the class.", "Buy a new phone.", "Study 168 hours."], 0)),
    CAREER("girl", "مين بيساعد الناس ينظّموا وقتهم بشغله؟ المرشد التربوي: Make a plan and follow it.", "amman-library", "المرشدُ التربويّ", set="home"),
])
L.level(1, [
    "Write Fadi, Laila or Ziad.",
    QC("Who has problems with his/her studies because of social media?", ["Laila", "Fadi", "Ziad"], 0),
    QC("Who finds it difficult to find things?", ["Fadi", "Laila", "Ziad"], 0),
    QC("Who doesn't always focus very well on his/her homework?", ["Ziad", "Fadi", "Laila"], 0),
    QC("Who needs to limit the number of his/her friends on social media?", ["Laila", "Ziad", "Fadi"], 0),
    QC("Who needs to organise his/her things better?", ["Fadi", "Laila", "Ziad"], 0),
])
L.level(2, [
    "Complete the advice with busy, close, desk, off, quiet, remove, room, switch.",
    QF("Complete:", "Find somewhere ___ to study, for example in the library.", ["quiet", "busy", "close"], 0),
    QF("Complete:", "___ your email and social media.", ["Close", "Remove", "Switch"], 0),
    QF("Complete:", "Turn ___ your notifications.", ["off", "on", "up"], 0),
    QF("Complete:", "___ off your phone or put it in another ___.", ["Switch … room", "Close … desk", "Remove … room"], 0),
    QF("Complete:", "___ magazines, books, photos and games from your ___.", ["Remove … desk", "Switch … room", "Close … desk"], 0),
    QF("Complete:", "Say «no» to people when you're ___.", ["busy", "quiet", "free"], 0),
    QN("Sleep 8 hours a day for 7 days. How many hours a week?", 56),
    QN("There are 168 hours in a week. Your activities take 140 hours. How many hours are free for studying?", 28),
])
L.level(3, [
    QWRITE("Project: what are your time wasters? Write a plan to avoid them for one week.", ["your time wasters", "three things you will do", "when you will study"], min=40,
           checks=[("a time waster", r"(phone|social media|TV|games|untidy|messages|concentrate)")],
           model="My biggest time wasters are my phone and TV. This week, I'm going to switch off my phone and put it in the kitchen when I study. I will study in my bedroom from 5 to 6.30 p.m. After forty-five minutes, I will have a short break. I will tidy my desk every evening."),
])
L.quiz([QC("A «time waster» is something that …", ["makes you lose time", "saves time", "is a clock"], 0), QC("Ziad's advice: after ___ minutes, have a short break.", ["forty-five", "five", "ninety"], 0), QC("Put your phone on ___ when you study.", ["silent", "loud", "the desk"], 0)])
L.save()
