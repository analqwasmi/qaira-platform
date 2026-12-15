"""Grade 8 English (Jordan High Note), semester 2 · Unit 7 «Going to town» (Student's Book pp 16–25).
1A Vocabulary and grammar: «Summer in the city», going to for intentions and plans, visit / do / take / have.
2A Vocabulary: places in the city and transport (Aqaba).
3A Listening: announcements, understanding new words.
4A Grammar: Present Continuous for future arrangements (a tour of Dubai), future time expressions.
5A Speaking: asking for and giving directions.
6A Reading and vocabulary: «Let's go!» travel website, travel words.
7A Writing: a short message."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from en import *
from sci import LEVELS, DEF

B = Book(8, "english", 2, lang="en")
B.unit(7, "Going to town")

# ------------------------------------------------------------------------------------------------ 1A
L = B.lesson(1, "u7-01-summer-going-to", "Vocabulary and Grammar: summer in the city, going to", "16–17",
             "What do you usually do in the summer?; Adel and Habib: three days until the holidays; Adel's family isn't going away, they're staying in the city, Adel is going to visit as many museums as he can; Habib's family isn't going to take any trips, their cousins are coming to stay for a month, so they're going to do some sightseeing in Amman; Habib wants something more original than the usual tourist places; Adel recommends the Roman Theatre and the Citadel (both in one day), the Folklore Museum (awesome exhibitions) and shopping at the mall (he's going there this weekend with friends: Why don't you come along?); going to + verb for future intentions and plans that can change: + I'm going to take a trip. We're going to have a barbecue. − He isn't going to visit Irbid. ? Are you going to have a picnic? Yes, we are./No, we aren't. Wh-? Where is he going to be this summer?; "
             "practice: What are you going to do this weekend? Maha isn't going to spend the weekend at the seaside, My parents are going to buy a new car and we're going to travel around the country, What are we going to eat tonight?; verb + noun: visit a museum/a city/family or friends, do (some) sightseeing, take a trip, have a meal/a picnic/a coffee/a barbecue; write and talk about weekend plans with follow-up questions; What are you going to do this summer?",
             ["Talks about plans and intentions with going to", "Makes negatives and questions with going to", "Uses visit, do, take and have with holiday activities"])
L.big("ثلاثةُ أيّامٍ على العطلة! ماذا ستفعلُ هذا الصيف؟ نتحدّثُ عن خططِنا بـ going to.", "roman-theatre", emoji="☀️")
L.trial("Try first:", [QC("What ___ you going to do this summer?", ["are", "do", "will"], 0)])
L.film("Summer in the city", [
    H("الوحدةُ السابعة: نذهبُ إلى المدينة. نبدأُ بخططِ الصيف.", "Going to town", kick="Unit 7", sub="Summer in the city"),
    CHAT("عادل وحبيب يتحدّثان عن الصيف.",
         [("👦", "Adel: Do you realise there are only three days until the holidays?", False), ("🧑", "Habib: Yes, I can't wait. Are you going somewhere nice?", True), ("👦", "Adel: No, we're not going away this year. We're staying in the city.", False), ("🧑", "Habib: So, what are you going to do this summer?", True), ("👦", "Adel: I'm going to visit as many museums as I can!", False)], title="Adel and Habib 1",
         stop=QC("What is Adel going to do this summer?", ["visit as many museums as he can", "travel to Aqaba", "take a trip abroad"], 0)),
    CHAT("خطّةُ حبيب، واقتراحاتُ عادل.",
         [("🧑", "Habib: We're not going to take any trips. Our cousins are coming to stay with us, so we're going to do some sightseeing in Amman.", True), ("👦", "Adel: I recommend the Roman Theatre and the Citadel! You can see both of them in one day.", False), ("👦", "Adel: And you could visit the Folklore Museum. They have some awesome exhibitions there.", False), ("👦", "Adel: Take them shopping at the mall! I'm going to go there this weekend. Why don't you come along?", False), ("🧑", "Habib: That's a great idea!", True)], title="Adel and Habib 2",
         stop=QC("Which is NOT one of Adel's suggestions?", ["the Dead Sea", "the Folklore Museum", "shopping at the mall"], 0)),
    DEF("نستخدمُ going to للخطط والنوايا في المستقبل، وهي خططٌ قد تتغيّر.", "النيّة والخطّة", "going to + verb", "future intentions and plans that can change"),
    SP("جدولُ going to.",
       ("+ and −", ["I'm going to take a trip.", "We're going to have a barbecue.", "He isn't going to visit Irbid.", "She isn't going to do much sightseeing."]),
       ("? and Wh-?", ["Are you going to have a picnic?", "Yes, we are. / No, we aren't.", "Where is he going to be this summer?", "What are they going to do?"]), title="Going to",
       stop=QC("Maha ___ the weekend at the seaside.", ["isn't going to spend", "not going to spend", "doesn't going to spend"], 0)),
    SP("أفعالٌ مع أسماء: أيُّ فعلٍ يسبقُ أيَّ اسم؟",
       ("visit · do", ["visit a museum / a city / family or friends", "do (some) sightseeing"]),
       ("take · have", ["take a trip", "have a meal / a picnic / a coffee / a barbecue"]), title="Verb + noun",
       stop=QC("We're going to ___ some sightseeing.", ["do", "take", "have"], 0)),
])
L.life("خطّةُ نهايةِ الأسبوع", [
    S("home", "girl", "What are you going to do this weekend, Dad?", card=("📅", "this weekend")),
    S("home", "dad", "We're going to visit Grandma in Salt, and then we're going to have a picnic.", card=("🧺", "visit · have a picnic")),
    S("home", "girl", "Great! Are we going to take a trip to the Dead Sea, too?", card=("🌊", "take a trip")),
    S("home", "dad", "No, we aren't. But next month, maybe!", stop=QC("«No, we aren't» answers …", ["Are we going to …?", "Do we …?", "Will we …?"], 0)),
    CAREER("dad", "مين بياخذ السيّاح للأماكن السياحيّة؟ المرشد السياحي: We're going to visit the Roman Theatre and the Citadel.", "roman-theatre", "المرشدُ السياحيّ", set="home"),
])
L.level(1, [
    QBINS("Which verb goes with the noun?", [("visit", ""), ("do", ""), ("take", ""), ("have", "")], [("a museum", 0), ("family or friends", 0), ("a city", 0), ("some sightseeing", 1), ("a trip", 2), ("a meal", 3), ("a picnic", 3), ("a barbecue", 3), ("a coffee", 3)]),
    QTF("Habib's cousins are coming to stay with his family.", True),
    QTF("Adel's family is going away this summer.", False),
])
L.level(2, [
    "Complete with going to and the verb.",
    QF("Complete:", "‘What ___ this weekend?’ ‘I'm not sure. I've got no plans.’ (do)", ["are you going to do", "you are going to do", "do you going to do"], 0),
    QF("Complete:", "Maha ___ the weekend at the seaside because she wants to stay at home. (not spend)", ["isn't going to spend", "aren't going to spend", "isn't going spend"], 0),
    QF("Complete:", "My parents ___ a new car this summer. (buy)", ["are going to buy", "is going to buy", "going to buy"], 0),
    QF("Complete:", "… and we ___ around the country. (travel)", ["are going to travel", "is going to travel", "going travel"], 0),
    QF("Complete:", "‘What ___ tonight?’ ‘We can have a takeaway if you like.’ (we / eat)", ["are we going to eat", "we are going to eat", "do we going to eat"], 0),
    QC("We use going to + verb to talk about …", ["things we plan or intend to do in the future", "things we are doing now", "things we did yesterday"], 0),
])
L.level(3, [
    QSAY("Tell your partner your plans for the weekend and ask a follow-up question.", [("🗓️", "I'm going to visit a book festival with my friends on Saturday."), ("❓", "Where is it? / Who are you going to go with?")]),
    QWRITE("Write four sentences with going to about your plans for this weekend. Use visit, do, take and have.", ["visit …", "do …", "take …", "have …"], min=30,
           checks=[("going to", r"\bgoing to\b"), ("visit/do/take/have", r"\b(visit|do|take|have)\b")],
           model="On Friday I'm going to visit my grandparents in Irbid. On Saturday morning we're going to have a picnic in the park. In the afternoon I'm going to do some sightseeing in Jerash with my cousins. I'm not going to take a trip to Aqaba this weekend because it's too far."),
])
L.quiz([QC("He ___ going to visit Irbid.", ["isn't", "aren't", "don't"], 0), QC("We're going to ___ a barbecue.", ["have", "do", "visit"], 0), QC("Going to is for …", ["plans that can change", "past events", "daily routines"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 2A
L = B.lesson(2, "u7-02-city-transport", "Vocabulary: places in the city and transport", "18",
             "Places: bank, bridge, castle, hospital, hotel, library, market, museum, park, port, post office, sports centre, square, station, supermarket, tourist information centre, town hall; people describing places in Aqaba (with your teacher); Aqaba: getting here by boat (the marina or port of Jordan's only coastal city on the Red Sea), by bus (Aqaba bus station in the city centre), by car (Highway 15, park in a car park), by plane (King Hussein International Airport, then take a taxi or hire a car); getting around: go on foot, ride a bike or moped (hot climate, hilly outside the city), go by bus (convenient, run frequently, buy a ticket when you get on and tell the driver where to get off), take an open-top bus or a private tour; transport verbs: drive a/your car, get on/off a/the bus/metro/train, ride a/your bike/moped/motorbike, go on foot, go by train/coach/bus/plane/metro/taxi/car, take a/the taxi/bus/train/metro; "
             "Farid's text to Amer: take a bus to the city centre, get off at Hussein Bin Ali Street, go on foot to a bakehouse, go by bus to the Archaeological Museum, meet for dinner in one of the restaurants near the museum; What transport do you use to go shopping, visit family, get to school, go on holiday?",
             ["Names seventeen places in a city", "Uses drive, get on/off, ride, go on foot, go by and take with transport", "Explains how to get to and around Aqaba"])
L.big("العقبة، مدينةُ الأردنّ الوحيدةُ على البحر الأحمر: كيف نصلُها، وكيف نتنقّلُ فيها؟ بالقارب، والحافلة، والدرّاجة، وعلى الأقدام!", "aqaba", emoji="🚌")
L.trial("Try first:", [QC("We ___ a bike.", ["ride", "drive", "go"], 0)])
L.film("Getting around Aqaba", [
    H("درسُ مفردات: أماكنُ المدينة والمواصلات.", "Places and transport", kick="Lesson 2A", sub="Vocabulary"),
    WORDS("أماكنُ في المدينة، الجزءُ الأوّل.",
          [("🏦", "bank", "بنك"), ("🌉", "bridge", "جسر"), ("🏰", "castle", "قلعة"), ("🏥", "hospital", "مستشفى"), ("🏨", "hotel", "فندق"), ("📚", "library", "مكتبة"), ("🛒", "market", "سوق"), ("🏛️", "museum", "متحف"), ("🌳", "park", "حديقة")], title="Places 1"),
    WORDS("أماكنُ في المدينة، الجزءُ الثاني.",
          [("⚓", "port", "ميناء"), ("📮", "post office", "مكتبُ بريد"), ("🏋️", "sports centre", "مركزٌ رياضيّ"), ("⛲", "square", "ساحة"), ("🚉", "station", "محطّة"), ("🏬", "supermarket", "سوبرماركت"), ("ℹ️", "tourist information centre", "مركزُ معلوماتٍ سياحيّة"), ("🏛️", "town hall", "مبنى البلديّة")], title="Places 2",
          stop=QC("Ships arrive at the …", ["port", "post office", "square"], 0)),
    EPAGE("Getting here: كيف تصلُ إلى العقبة.",
          ["By boat: arrive at the marina or port of Jordan's only coastal city on the Red Sea.", "By bus: arrive at Aqaba bus station in the city centre.", "By car: drive your car along Highway 15 straight into Aqaba and park in one of the city's car parks.", "By plane: arrive at King Hussein International Airport and take a taxi or hire a car."],
          title="Aqaba: getting here", hl=["By boat", "By bus", "drive your car", "take a taxi"],
          stop=QC("Aqaba is Jordan's only …", ["coastal city", "mountain city", "desert city"], 0)),
    EPAGE("Getting around: كيف تتنقّلُ فيها.",
          ["You can go on foot to most places in the city centre.", "Ride a bike or moped – but be aware of the hot climate, and outside of the city is hilly.", "Go by bus – buses are convenient and run frequently. Buy a ticket when you get on and tell the driver where you want to get off.", "Take an open-top bus or private tour of all the major tourist attractions."],
          title="Aqaba: getting around", hl=["go on foot", "Ride a bike", "Go by bus", "get on", "get off", "Take"],
          stop=QC("When do you buy a bus ticket in Aqaba?", ["when you get on", "when you get off", "at the airport"], 0)),
    SP("أفعالُ المواصلات.",
       ("drive · get on/off · ride", ["drive a/your car", "get on/off a/the bus/metro/train", "ride a/your bike/moped/motorbike"]),
       ("go · take", ["go on foot", "go by train/coach/bus/plane/metro/taxi/car", "take a/the taxi/bus/train/metro"]), title="Transport verbs",
       stop=QC("We go ___ foot.", ["on", "by", "in"], 0)),
    CHAT("رسالةُ فريد لعامر.",
         [("🧑", "Why don't you take a bus to the city centre and get off at Hussein Bin Ali Street?", False), ("🧑", "From there you can go on foot to a nice bakehouse and have lunch.", False), ("🧑", "Then you can go by bus to visit the Archaeological Museum and learn Aqaba's history.", False), ("🧑", "When I finish college, I can meet you for dinner in one of the restaurants near the museum.", False)], title="Farid's message"),
])
L.life("كيف بتروح؟", [
    S("street", "boy", "How do you get to school, Rami?", card=("🏫", "get to school")),
    S("street", "girl", "I usually go on foot. When it rains, I take the bus.", card=("🚶", "go on foot · take the bus")),
    S("street", "boy", "I ride my bike. And my dad drives his car to work.", card=("🚲", "ride · drive")),
    S("street", "girl", "On holiday we go by plane to Aqaba!", p="girl:happy", stop=QC("We ___ a car.", ["drive", "ride", "go on"], 0)),
    CAREER("girl", "مين بيستقبل الطيّارات؟ موظّف المطار: Arrive at King Hussein International Airport and take a taxi.", "amman-airport", "موظّفُ المطار", set="street"),
])
L.level(1, [
    QM("Match the place and what you do there.", [("bank", "get money"), ("library", "borrow books"), ("post office", "send a letter"), ("station", "get on a train"), ("hospital", "see a doctor"), ("tourist information centre", "ask about places to visit")]),
    QBINS("Which verb?", [("drive", "🚗"), ("ride", "🚲"), ("go on", "🚶"), ("take", "🚕")], [("a car", 0), ("your car", 0), ("a bike", 1), ("a moped", 1), ("a motorbike", 1), ("foot", 2), ("a taxi", 3), ("the metro", 3)]),
])
L.level(2, [
    "Choose the correct words in Farid's message.",
    QF("Choose:", "Why don't you ___ a bus to the city centre?", ["take", "drive", "ride"], 0),
    QF("Choose:", "… and get ___ at Hussein Bin Ali Street?", ["off", "on", "in"], 0),
    QF("Choose:", "From there you can go on ___ to a nice bakehouse.", ["foot", "taxi", "bus"], 0),
    QF("Choose:", "Then you can ___ by bus to visit the Archaeological Museum.", ["go", "get", "drive"], 0),
    QF("Choose:", "Then you can go by bus to visit the Archaeological ___.", ["Museum", "Port", "Bank"], 0),
    QF("Choose:", "I can meet you for dinner in one of the ___ near the museum.", ["restaurants", "banks", "stations"], 0),
    QTF("Outside Aqaba the land is hilly.", True),
])
L.level(3, [
    QWRITE("What transport do you use to go shopping, visit family, get to school and go on holiday? When do you use it?", ["shopping", "visiting family", "school", "holiday"], min=30,
           checks=[("transport verb", r"\b(drive|ride|take|go by|go on foot|get on|get off)\b")],
           model="I go on foot to school because it's near my house. When we go shopping, my mum drives her car to the mall. We take a taxi to visit my aunt in Zarqa. On holiday we go by coach to Aqaba."),
])
L.quiz([QC("You can send a letter at the …", ["post office", "square", "castle"], 0), QC("get ___ the bus at the next stop", ["off", "by", "at"], 0), QC("We go ___ plane.", ["by", "on", "with"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 3A
L = B.lesson(3, "u7-03-listening-announcements", "Listening: announcements", "19",
             "Where do you hear announcements?; four announcements matched with a bus, a museum, a supermarket, an underground station (with your teacher); questions: what is the problem (someone can't get their car out of the car park: a car is blocking a blue car in the shop's car park), who the announcement is for, the main purpose (thank people, encourage people to visit the shop, ask people to leave the museum immediately), the purpose (a warning, information, advice); Active Listening: understanding new words (decide what type of word it is, e.g. a noun or a verb; try to write the word; is it similar to a word in your language?); missing words and meanings: blocking (stopping something from moving), a word meaning get on (do not … an underground train if you don't feel well), a word for a group of things to choose from (a large … of books and gifts), a word for things you own or are carrying (take all your … with you when you leave the bus).",
             ["Identifies where an announcement is and its purpose", "Decides if a missing word is a verb or a noun", "Guesses new words in announcements from context"])
L.big("«Attention please!» في المحطّة والمتحفِ والسوبرماركت نسمعُ إعلانات. كيف نفهمُ كلمةً لا نعرفُها وهي تمرُّ بسرعة؟", None, emoji="📢")
L.trial("Try first:", [QC("«Your car is ___ a blue car.» The missing word is a …", ["verb", "noun", "adjective"], 0)])
L.film("Announcements", [
    H("درسُ استماع: الإعلانات.", "Announcements", kick="Lesson 3A", sub="Listening"),
    TALE("أين نسمعُ الإعلانات؟ في الحافلة والمتحف والسوبرماركت ومحطّةِ القطارِ تحتَ الأرض.", "town",
         [("📢", 50, 40, "pop", 2), ("🚌", 20, 72, "pop", 1.2), ("🏛️", 40, 72, "pop", 1.2), ("🛒", 60, 72, "pop", 1.2), ("🚇", 80, 72, "pop", 1.2)], cap="a bus · a museum · a supermarket · an underground station"),
    SL("الاستماع: أربعةُ إعلانات. نسمعُها مع المعلّم ونطابقُ كلَّ إعلانٍ بمكانه، ثمّ نجيبُ عن المشكلة، ولمن الإعلان، والهدفِ منه.",
       ["What is the problem?", "Who is the announcement for?", "What is the main purpose of the announcement?", "What is the purpose: a warning, information or advice?"], title="Four announcements (7.4)"),
    LEVELS("Active Listening: كيف تفهمُ كلمةً جديدةً تسمعُها؟",
           [("Decide what type of word it is: a noun or a verb?", "1️⃣"), ("Try to write the word.", "2️⃣"), ("Is it similar to a word in your language?", "3️⃣")]),
    SL("جملٌ من الإعلانات. خمّنِ الكلمةَ الناقصة، ونوعَها.",
       ["Your car is blocking a blue car in the shop's car park. (verb)", "If you don't feel well, please do not ___ an underground train. (verb)", "We have a large ___ of books and gifts. (noun)", "Please take all your ___ with you when you leave the bus. (noun)"], title="Missing words (7.6)",
       stop=QC("«a large ___ of books» needs a …", ["noun", "verb", "preposition"], 0)),
    SP("المعاني.",
       ("verbs", ["blocking = stopping something from moving", "a verb that means get on (a train)"]),
       ("nouns", ["a group of things to choose from", "things you own or are carrying"]), title="Meanings",
       stop=QC("«Your car is blocking a blue car.» So the problem is …", ["someone can't get their car out of the car park", "two drivers are arguing", "the shop is closed"], 0)),
])
L.life("في المترو", [
    S("street", "mom", "Listen, there's an announcement.", card=("📢", "announcement")),
    S("street", "boy", "It says «Please take all your things with you when you leave».", card=("🎒", "your things")),
    S("street", "mom", "Yes. That's information for all passengers. Check your bag!", card=("ℹ️", "information")),
    S("street", "boy", "Got it! 😊", p="boy:happy", stop=QC("Things you own or are carrying are your …", ["belongings", "tickets only", "stations"], 0)),
    CAREER("mom", "مين بيقرأ الإعلانات بالراديو والمحطّات؟ المذيع: Attention please. The museum is closing in ten minutes.", "radio-studio", "المذيع", set="street"),
])
L.level(1, [
    QBINS("Verb or noun?", [("Verb", "🏃"), ("Noun", "📦")], [("block", 0), ("leave", 0), ("get on", 0), ("selection", 1), ("ticket", 1), ("passenger", 1), ("belongings", 1)]),
    QM("Match the word and the meaning.", [("blocking", "stopping something from moving"), ("get on", "go into a bus or a train"), ("a selection", "a group of things to choose from"), ("belongings", "things you own or are carrying")]),
])
L.level(2, [
    QC("What is the purpose of «The museum is closing in ten minutes»?", ["to give information", "to give advice", "to thank people"], 0),
    QC("What is the purpose of «Don't touch the doors. They are closing»?", ["to give a warning", "to give information", "to thank people"], 0),
    QC("«If you don't feel well, please do not get on the train.» This is …", ["advice for all passengers", "a thank you", "an advert"], 0),
    QF("Complete:", "Your car is ___ a blue car in the shop's car park.", ["blocking", "selling", "buying"], 0),
    QTF("A missing word after «a large» is usually a verb.", False),
])
L.level(3, [
    QWRITE("Write a short announcement for your school (a warning, information or advice). Say who it is for.", ["who it's for", "the message", "the purpose"], min=20,
           checks=[("attention or please", r"\b(Attention|Please|please)\b")],
           model="Attention, please. This is a message for all students. The library is closing early today at 1 p.m. Please return your books before then. Thank you."),
])
L.quiz([QC("First step to understand a new word:", ["decide if it's a noun or a verb", "stop listening", "ask for a new announcement"], 0), QC("«blocking» means …", ["stopping something from moving", "buying", "leaving"], 0), QC("You hear «Mind the gap» at …", ["an underground station", "a museum", "a library"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 4A
L = B.lesson(4, "u7-04-present-continuous-future", "Grammar: Present Continuous for future arrangements", "20",
             "Would you like to visit Dubai?; Aisha the tour guide: this evening we're meeting at the hotel reception at eight, then we're having dinner at Galas, a traditional steak house; tomorrow Fadia is taking you on a sculpture tour in the morning, then you're having a picnic lunch in Creek Park; in the afternoon we're taking a trip to Dubai Miracle Garden, then we're going up to the top of the Burj Khalifa, to the observation deck (Katy: That sounds amazing! Fantastic!); we use the Present Continuous for future plans and arrangements that we are sure about (I'm flying to New York on Saturday); time expressions: in the morning, next Saturday, this weekend, tonight; Watch Out!: I'm going to visit the museum (my intention) vs I'm visiting the museum (my plan and I've got the tickets); "
             "Heba and Rana: What time are you leaving the hotel tomorrow? We're meeting in the hotel reception at about two-thirty. I'm seeing Dalia in the afternoon. Is Dalia joining us for dinner? Yes, she is.; Talal's diary: Mon 10 p.m. fly home from New York, Tue 7.30 p.m. pizza with Sami, Wed 2 p.m. tennis, Thur 4 p.m. tidy my room, Fri spending time with family, Sat Yousuf's dinner 8 p.m., Sun morning help Dad in the garden; write a diary and arrange a time to meet.",
             ["Uses the Present Continuous for fixed future arrangements", "Tells the difference between going to (intention) and Present Continuous (arrangement)", "Writes diary sentences with future time expressions"])
L.big("التذاكرُ في جيبك والموعدُ محدّد؟ إذن نقول: I'm flying to Dubai on Saturday. المضارعُ المستمرّ يتحدّثُ عن المستقبلِ أيضاً!", None, emoji="🗓️")
L.trial("Try first:", [QC("We ___ dinner at Galas this evening. (arranged)", ["are having", "have", "had"], 0)])
L.film("A weekend in Dubai", [
    H("درسُ قواعد: المضارعُ المستمرّ للترتيباتِ المستقبليّة.", "Future arrangements", kick="Lesson 4A", sub="Grammar"),
    CHAT("عائشة، المرشدةُ السياحيّة في دبي، تشرحُ برنامجَ عطلةِ نهايةِ الأسبوع.",
         [("👩", "Aisha: This evening, we're meeting at the hotel reception at eight. Then we're having dinner at Galas, a traditional steak house.", False), ("👱‍♀️", "Katy: What are we doing tomorrow?", True), ("👩", "Aisha: My colleague, Fadia, is taking you on a sculpture tour in the morning, then you're having a picnic lunch in Creek Park!", False), ("👱‍♀️", "Katy: That sounds amazing! What are we doing in the afternoon?", True), ("👩", "Aisha: We're taking a trip to Dubai Miracle Garden. Then, we're going up to the top of the Burj Khalifa, to the observation deck.", False)], title="Aisha, the tour guide",
         stop=QC("Where are they having a picnic lunch?", ["in Creek Park", "at Galas", "in the Miracle Garden"], 0)),
    DEF("نستخدمُ المضارعَ المستمرَّ للخططِ والترتيباتِ المستقبليّة التي نحن متأكّدون منها.", "الترتيبُ المستقبليّ", "Present Continuous", "future plans and arrangements that we are sure about"),
    SL("أمثلةٌ وكلماتُ الوقت.",
       ["I'm flying to New York on Saturday.", "We're having dinner at Galas.", "Fadia is taking you on a sculpture tour.", "Time expressions: in the morning, next Saturday, this weekend, tonight"], title="Present Continuous: future"),
    SP("Watch Out! النيّةُ أم الترتيب؟",
       ("going to = intention", ["I'm going to visit the museum.", "(That's my intention.)"]),
       ("Present Continuous = arrangement", ["I'm visiting the museum.", "(That's my plan and I've got the tickets.)"]), title="going to vs Present Continuous",
       stop=QC("I've got the tickets. I ___ the museum tomorrow.", ["'m visiting", "visit", "visited"], 0)),
    CHAT("هبة ورنا.",
         [("👧", "Heba: What time are you leaving the hotel tomorrow?", False), ("👩", "Rana: We're meeting in the hotel reception at about two-thirty. Why?", True), ("👧", "Heba: I can't come. I'm seeing Dalia in the afternoon.", False), ("👩", "Rana: Is Dalia joining us for dinner in the evening?", True), ("👧", "Heba: Yes, she is.", False)], title="Heba and Rana (7.8)"),
    SL("مفكّرةُ طلال.",
       ["Mon: 10 p.m. fly home from New York", "Tue: 7.30 p.m. pizza with Sami", "Wed: 2 p.m. tennis", "Thur: 4 p.m. tidy my room", "Fri: spending time with family", "Sat: Yousuf's dinner 8 p.m.", "Sun: morning – help Dad in garden"], title="Talal's diary",
       stop=QC("On Monday, Talal ___ home from New York at 10 p.m.", ["is flying", "flies always", "flew"], 0)),
])
L.life("موعدُنا الخميس", [
    S("home", "girl", "Are you free on Thursday? Let's meet.", card=("📅", "Thursday")),
    S("home", "boy", "Sorry, I'm playing football at four. I'm meeting Sami on Friday, too.", card=("⚽", "I'm playing · I'm meeting")),
    S("home", "girl", "What are you doing on Saturday morning?", card=("❓", "What are you doing …?")),
    S("home", "boy", "Nothing! Let's meet at the library at ten.", p="boy:happy", stop=QC("«I'm playing football at four» is …", ["an arrangement", "a habit", "a past event"], 0)),
    CAREER("boy", "مين بيرتّب برامج الرحلات؟ المرشدة السياحيّة: This evening we're meeting at the hotel reception at eight.", "abdali", "المرشدةُ السياحيّة", set="home"),
])
L.level(1, [
    QBINS("Intention or arrangement?", [("Intention (going to)", "💭"), ("Arrangement (Present Continuous)", "🎟️")], [("I'm going to learn to swim one day.", 0), ("We're going to visit Petra some time.", 0), ("I'm flying to New York on Saturday.", 1), ("We're meeting at the reception at eight.", 1), ("I'm seeing the dentist at 4 p.m. tomorrow.", 1)]),
    QM("Match the day and Talal's plan.", [("Monday", "flying home from New York"), ("Tuesday", "having pizza with Sami"), ("Wednesday", "playing tennis"), ("Thursday", "tidying his room"), ("Saturday", "going to Yousuf's dinner"), ("Sunday", "helping Dad in the garden")]),
])
L.level(2, [
    "Complete the conversation.",
    QF("Complete:", "What time ___ the hotel tomorrow? (you / leave)", ["are you leaving", "you are leaving", "do you leaving"], 0),
    QF("Complete:", "___ in the hotel reception at about two-thirty. (we / meet)", ["We're meeting", "We meeting", "We meets"], 0),
    QF("Complete:", "I can't come. ___ Dalia in the afternoon. (I / see)", ["I'm seeing", "I seeing", "I'm see"], 0),
    QF("Complete:", "___ us for dinner in the evening? (Dalia / join)", ["Is Dalia joining", "Does Dalia joining", "Dalia is join"], 0),
    QC("We use the Present Continuous for future plans and arrangements that we …", ["are sure about", "aren't sure about", "did yesterday"], 0),
    QO("Put the words in order.", ["On Tuesday", "Talal", "is having", "pizza", "with Sami."]),
])
L.level(3, [
    QWRITE("Write your diary for next week (real or imaginary) in five sentences with the Present Continuous and time expressions.", ["five days", "Present Continuous", "times"], min=35,
           checks=[("Present Continuous", r"\b(I'm|I am|we're|we are|he's|she's) \w+ing\b"), ("time expression", r"\b(on Monday|on Tuesday|on Wednesday|on Thursday|on Friday|on Saturday|on Sunday|tonight|this weekend|next|in the morning|at \d)")],
           model="On Sunday I'm taking a Maths test in the morning. On Monday I'm visiting my grandma after school. On Tuesday at 5 p.m. I'm playing basketball with my team. On Wednesday evening we're having dinner with our cousins. This weekend I'm going to the Book Fair with my dad."),
])
L.quiz([QC("I'm ___ Dalia this afternoon. (arranged)", ["seeing", "see", "saw"], 0), QC("«I've got the tickets.» → I'm …", ["visiting the museum", "going to visit the museum one day", "visited the museum"], 0), QC("A time expression for the future:", ["next Saturday", "last Saturday", "yesterday"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 5A
L = B.lesson(5, "u7-05-speaking-directions", "Speaking: asking for and giving directions", "21",
             "Emily and Lily are meeting at a new restaurant called Brandon's, really near Blackwall underground station, at 1 p.m. (Lily suggested 12.30); a woman gives Emily directions (listening with your teacher: to which places, which places on the map are Kingsway and Blackwall stations; three conversations: post office, visitor information centre, market); map: Green Street, Queen Street, North Road, supermarket, library, bank, park, gym, hotel, museum; Speaking box: asking for directions: Excuse me … / Sorry … Where's (Blackwall station)? How do I get to …? Can you tell me the way to (the station)? Where's the nearest (post office)? Is there (a bus stop) near here?; giving directions: Go/Walk to the end of (Queen Street). Go/Walk straight on. Take the first road on the left/right. Go/Walk along (Green Street). Turn left/right at the (traffic lights). Go/Walk past (the library). It's on the left/right. It's opposite/next to (a supermarket); pair work: from the museum to the supermarket, from Kingsway station to the park, from the supermarket to the gym.",
             ["Asks politely for directions in five ways", "Gives directions with go straight on, turn, take, past, opposite, next to", "Follows directions on a map"])
L.big("ضعتَ في مدينةٍ جديدة؟ «Excuse me, how do I get to the station?» نتعلّمُ أن نسألَ عن الطريق ونصفَه.", None, emoji="🗺️")
L.trial("Try first:", [QC("Turn left ___ the traffic lights.", ["at", "on", "in"], 0)])
L.film("Where's Blackwall station?", [
    H("درسُ محادثة: السؤالُ عن الطريق ووصفُه.", "Directions", kick="Lesson 5A", sub="Speaking"),
    CHAT("إيميلي وليلي تتّفقان على موعد.",
         [("👱‍♀️", "Emily: Hi, Lily. What time do you want to meet?", False), ("👩", "Lily: Is 12.30 OK? Do you know where the restaurant is?", True), ("👱‍♀️", "Emily: 1 p.m. is better. I don't even know the name of the restaurant!", False), ("👩", "Lily: 1 p.m. is fine. It's a new place called Brandon's. It's really near Blackwall underground station.", True)], title="Emily and Lily",
         stop=QC("What time are they meeting?", ["1 p.m.", "12.30", "2 p.m."], 0)),
    SP("السؤالُ عن الطريق.",
       ("Asking politely", ["Excuse me … / Sorry …", "Where's (Blackwall station)?", "How do I get to (Blackwall station)?"]),
       ("More questions", ["Can you tell me the way to (the station)?", "Where's the nearest (post office)?", "Is there (a bus stop) near here?"]), title="Asking for directions"),
    SP("وصفُ الطريق.",
       ("Moving", ["Go/Walk to the end of (Queen Street).", "Go/Walk straight on.", "Take the first road on the left/right.", "Go/Walk along (Green Street)."]),
       ("Turning and finding", ["Turn left/right at the (traffic lights).", "Go/Walk past (the library).", "It's on the left/right.", "It's opposite/next to (a supermarket)."]), title="Giving directions",
       stop=QC("«Go past the library» means …", ["walk by it and continue", "go into it", "stop at it"], 0)),
    TALE("على الخريطة: امشِ في Green Street، ثمّ انعطفْ يميناً عند الإشارة، ومُرَّ بجانبِ المكتبة. المتحفُ على اليسار.", "town",
         [("🚶", 15, 70, "walk", 1.2, (70, 70)), ("🚦", 45, 55, "pop", 1), ("📚", 60, 45, "pop", 1), ("🏛️", 85, 45, "pop", 1.4)], cap="Go along · turn right · go past · it's on the left"),
    SL("الاستماع: امرأةٌ تصفُ لإيميلي الطريق، ثمّ ثلاثُ محادثاتٍ أخرى. نسمعُها مع المعلّم ونحدّدُ الأماكنَ على الخريطة.",
       ["Kingsway station → ?", "Blackwall station → ?", "post office → ?", "visitor information centre → ?", "market → ?"], title="On the map (7.9, 7.10)"),
])
L.life("وين المكتبة؟", [
    S("street", "boy", "Excuse me, how do I get to the library?", card=("📚", "How do I get to …?")),
    S("street", "seller", "Go straight on and take the first road on the right.", card=("➡️", "the first road on the right")),
    S("street", "seller", "Walk past the bank. The library is on the left, opposite the park.", card=("🏦", "past · opposite")),
    S("street", "boy", "Thank you very much!", p="boy:happy", stop=QC("Where's the library?", ["on the left, opposite the park", "next to the bank", "at the end of the street"], 0)),
    CAREER("seller", "مين بيساعد الزوّار يلاقوا طريقهم؟ موظّف مركز المعلومات السياحيّة: Where's the nearest post office? It's next to the square.", "amman-skyline", "موظّفُ المعلوماتِ السياحيّة", set="street"),
])
L.level(1, [
    QBINS("Asking or giving directions?", [("Asking", "❓"), ("Giving", "👉")], [("Excuse me, where's the station?", 0), ("How do I get to the museum?", 0), ("Is there a bus stop near here?", 0), ("Where's the nearest post office?", 0), ("Go straight on.", 1), ("Turn left at the traffic lights.", 1), ("It's opposite the bank.", 1), ("Walk past the library.", 1)]),
    QM("Match the arrow and the direction.", [("⬆️", "Go straight on."), ("⬅️", "Turn left."), ("➡️", "Turn right."), ("🔄", "Go back.")]),
])
L.level(2, [
    QF("Complete:", "Can you tell me the ___ to the station?", ["way", "road", "street"], 0),
    QF("Complete:", "Walk to the ___ of Queen Street.", ["end", "past", "opposite"], 0),
    QF("Complete:", "Take the first road ___ the left.", ["on", "at", "in"], 0),
    QF("Complete:", "Go ___ Green Street.", ["along", "opposite", "next"], 0),
    QF("Complete:", "It's next ___ a supermarket.", ["to", "of", "at"], 0),
    QO("Put the conversation in order.", ["Excuse me, where's the nearest bank?", "Go straight on and turn right at the traffic lights.", "Is it far?", "No. It's on the left, next to the gym.", "Thank you!"]),
])
L.level(3, [
    QSAY("Give directions from your school to your house.", [("🏫", "Go out of the school and turn …"), ("🏠", "Walk past … My house is on the … next to …")]),
    QWRITE("Write directions from your school to a place near it (a shop, a park, a mosque …).", ["start", "two directions", "where it is"], min=25,
           checks=[("direction", r"\b(Go|Walk|Turn|Take)\b"), ("position", r"\b(left|right|opposite|next to|straight on)\b")],
           model="Go out of the school gate and turn left. Walk along the main street and take the first road on the right. Go past the bakery. The park is on the left, opposite the supermarket."),
])
L.quiz([QC("Which one asks for directions?", ["How do I get to the station?", "Go straight on.", "It's on the left."], 0), QC("It's ___ the supermarket. (across the street)", ["opposite", "past", "along"], 0), QC("Turn right ___ the traffic lights.", ["at", "on", "to"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 6A
L = B.lesson(6, "u7-06-reading-travel-website", "Reading and Vocabulary: a travel website", "22–23",
             "«Let's go!»: a website where readers provide information on places and interests to help you find the perfect family holiday destination; create an online profile and write a brief summary of your favourite destination; «Find a travel destination»: 1 An Omani Summer (Alia: travelling to Oman with her parents and brother, looking forward to visiting Salalah again, great for history and beach fans, palace ruins, her brother goes scuba diving, bird watching); 2 A Grand Tour of Europe (Lewis: in the past families travelled to Europe to admire art and architecture, leaving in July, need to check the train timetables and buy tickets now, Paris, Venice, Florence, Rome and Vienna, cheap accommodation in hostels, book tours for museums and art galleries, third trip); 3 English in Oxford (Raed: loves to travel but doesn't like going on his own, once a year his family visits Oxford in the UK for two weeks, going in July, sightseeing, Oxford was the first university city in England, everybody cycles so they're going to hire bikes); 4 A Desert Adventure (Ruby: Petra and Wadi Rum in Jordan's southern desert, one visit is not enough, going again, tomorrow they're going to book flights, this time they're going to take a tour with a private tour guide); "
             "travel words: check the timetables, travel, accommodation, tickets, book a flight, a sightseeing tour, hire bikes; Harry and Cody plan a trip from Sydney to Perth; plan a family trip (Where are you planning to go? When are you leaving? What are you going to do?); reflect: the most interesting places to visit in Jordan and the best way to get around Jordan.",
             ["Finds specific information in four travel posts", "Uses travel words: timetable, accommodation, ticket, book, tour, hire", "Plans a family trip and asks about plans"])
L.big("صلالة، وجولةٌ في أوروبّا، وأكسفورد، والبترا ووادي رم. أربعُ عائلاتٍ تحكي عن عطلتِها القادمة. أيُّها يناسبُ عائلتَك؟", "wadi-rum", emoji="🧳")
L.trial("Try first:", [QC("A place to stay on holiday is …", ["accommodation", "a timetable", "a ticket"], 0)])
L.film("Let's go!", [
    H("درسُ قراءة: موقعُ «Let's go!» للسفر.", "Let's go!", kick="Lesson 6A", sub="Reading and Vocabulary"),
    EPAGE("الإعلان: ما الموقعُ وما خدمتُه؟",
          ["Are you planning a trip, but you're not sure where to go?", "Then ‘Let's go!’ is the website for you.", "Our readers provide information on places and interests to help you find the perfect family holiday destination.", "All you need to do is create an online profile and write a brief summary of your favourite holiday destination."],
          title="The advert", hl=["Let's go!", "the perfect family holiday destination", "online profile"],
          stop=QC("Who provides the information on the website?", ["its readers", "a travel company", "the government"], 0)),
    EPAGE("1 صيفٌ في عُمان، و 2 جولةٌ في أوروبّا.",
          ["Alia: I'm travelling to Oman with my parents and brother this year! I'm really looking forward to visiting Salalah again. It's great for history and beach fans. I love visiting the palace ruins and my brother always goes scuba diving. It's a great place for bird watching, too!", "Lewis: We're leaving in July, but we need to check the train timetables and buy our tickets now. We're going to visit Paris, Venice, Florence, Rome and Vienna. We're going to find cheap accommodation in hostels and we want to book tours for the museums and art galleries."],
          title="Alia · Lewis", hl=["looking forward to", "Salalah", "check the train timetables", "tickets", "accommodation", "book tours"],
          stop=QC("What is Alia looking forward to?", ["visiting Salalah again", "scuba diving", "visiting Rome"], 0)),
    EPAGE("3 أكسفورد، و 4 مغامرةٌ في الصحراء.",
          ["Raed: I love to travel, but I don't like going on my own. Once a year, my family and I visit Oxford in the UK for two weeks. Oxford was the first university city in England. Everybody cycles in Oxford, so we're going to hire bikes to get around.", "Ruby: My family's favourite destination is Petra and Wadi Rum in Jordan's southern desert. One visit is not enough! Tomorrow, we're going to book our flights. And this time, we're going to take a tour with a private tour guide."],
          title="Raed · Ruby", hl=["travel", "two weeks", "hire bikes", "book our flights", "a tour", "private tour guide"],
          stop=QC("How long are Raed and his family staying in Oxford?", ["two weeks", "a month", "one weekend"], 0)),
    WORDS("كلماتُ السفر المظلّلة.",
          [("🕐", "timetable", "جدولُ المواعيد"), ("🧳", "travel", "يسافر"), ("🏨", "accommodation", "مكانُ الإقامة"), ("🎟️", "ticket", "تذكرة"), ("✈️", "book a flight", "يحجزُ رحلةً جوّيّة"), ("🚌", "a sightseeing tour", "جولةٌ سياحيّة"), ("🚲", "hire bikes", "يستأجرُ درّاجات")], title="Travel words",
          stop=QC("What are Ruby and her family doing differently on this trip?", ["taking a tour with a private tour guide", "going to Oxford", "travelling by train"], 0)),
    CHAT("هاري وكودي يخطّطان من سيدني إلى بيرث.",
         [("🧑", "Harry: I'd love to go to Perth. Let's check the train timetables.", False), ("👦", "Cody: I'm not going to go from Sydney to Perth by train! It's too far. It's better to book a flight.", True), ("👦", "Cody: We have to find accommodation in Perth. And I'm not buying a train ticket for such a long trip.", True), ("🧑", "Harry: We could take a sightseeing tour around Sydney now if you like?", False), ("👦", "Cody: No. Let's hire bikes!", True)], title="Harry and Cody (7.12)"),
])
L.life("عطلتُنا القادمة", [
    S("home", "girl", "Where are you planning to go this summer?", card=("🌍", "planning to go")),
    S("home", "dad", "We're planning to visit Cairo. We're leaving in March.", card=("🗓️", "leaving in March")),
    S("home", "girl", "What are you going to do there?", card=("❓", "going to do")),
    S("home", "dad", "We're going to book a sightseeing tour to the pyramids and find accommodation near the Nile.", stop=QC("Accommodation is …", ["a place to stay", "a flight", "a guide"], 0)),
    CAREER("dad", "مين بيحجز الرحلات والفنادق؟ وكيل السفر: You need to book your flights and accommodation now.", "amman-airport", "وكيلُ السفر", set="home"),
])
L.level(1, [
    QM("Match the person and the destination.", [("Alia", "Salalah, Oman"), ("Lewis", "Paris, Venice, Florence, Rome and Vienna"), ("Raed", "Oxford, UK"), ("Ruby", "Petra and Wadi Rum")]),
    QBINS("Whose trip?", [("Alia", "🏖️"), ("Lewis", "🎨"), ("Raed", "🚲"), ("Ruby", "🏜️")], [("palace ruins and bird watching", 0), ("scuba diving", 0), ("hostels and art galleries", 1), ("train timetables", 1), ("hire bikes", 2), ("the first university city in England", 2), ("a private tour guide", 3), ("book flights tomorrow", 3)]),
])
L.level(2, [
    QF("Complete:", "Let's ___ the train timetables.", ["check", "hire", "book"], 0),
    QF("Complete:", "We have to find ___ in Perth.", ["accommodation", "timetables", "tours"], 0),
    QF("Complete:", "I'm not buying a train ___ for such a long trip.", ["ticket", "tour", "flight"], 0),
    QF("Complete:", "It's too far. It's better to ___ a flight.", ["book", "check", "hire"], 0),
    QF("Complete:", "We could take a sightseeing ___ around Sydney.", ["tour", "ticket", "timetable"], 0),
    QF("Complete:", "No. Let's ___ bikes!", ["hire", "book", "check"], 0),
    QTF("This is Lewis's first trip to Europe.", False),
    QTF("Ruby's family thinks one visit to Petra and Wadi Rum is not enough.", True),
])
L.level(3, [
    QSAY("Plan a family trip and answer your partner's questions.", [("🗺️", "We're planning to visit … We're leaving in …"), ("🎒", "We're going to … We're going to stay in …")]),
    QWRITE("What do you think are the most interesting places to visit in Jordan? What's the best way to get around Jordan?", ["two or three places", "why", "transport"], min=35,
           checks=[("a place in Jordan", r"\b(Petra|Wadi Rum|Jerash|Aqaba|Dead Sea|Ajloun|Amman|Madaba|Karak|Dana|Azraq|Umm Qais)\b"), ("transport", r"\b(car|bus|coach|taxi|plane|bike|foot)\b")],
           model="I think the most interesting places in Jordan are Petra, Wadi Rum and Jerash. Petra is amazing because it's carved into the rock, and you can sleep in a camp in Wadi Rum. The best way to get around Jordan is by car because you can stop wherever you want. You can also take a tour bus."),
])
L.quiz([QC("Which cities is Lewis planning to visit?", ["Paris, Venice, Florence, Rome and Vienna", "Oxford and London", "Salalah and Muscat"], 0), QC("Why are Raed's family going to hire bikes?", ["Everybody cycles in Oxford.", "Taxis are expensive.", "There are no buses."], 0), QC("A list of train times is a …", ["timetable", "ticket", "tour"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 7A
L = B.lesson(7, "u7-07-writing-short-message", "Writing: a short message", "24–25",
             "What messages do you read or write? (computer chat, email, letter, social media message, (post-it) note, text message); message 1 from Mum to William: Going to be late tonight – going to parents' evening. Dinner in oven – just need to heat it up for ten minutes. Don't forget homework. See you later, Mum (she is going to be late home because she is going to the parents' evening); message 2 from Reem to Muna: Really sorry. We're in the car, but going to be late – heavy traffic. We'll be at your house by 7.30. Please tell your mum. Thanks! (Reem isn't going to get to Muna's house on time); the full version of message 1 (I'm going to be late home tonight because I'm going to the parents' evening. There's some dinner in the oven – you just need to heat it up …); "
             "Writing box: in an informal message you can leave out the verb to be (am, is, are), determiners (some), subject pronouns (I, you, he, she, it, we, they), there is/there are, articles (the, a, an), conjunctions (because …), prepositions (for, in, on, at …); shorten William's message to Mum (Thanks a lot for dinner …); role play: arrange shopping on Saturday afternoon; writing task: a message to your friend to apologise for a change of plans (you agreed to help your mum/dad), explain the reason, suggest a new plan, then shorten it.",
             ["Understands short informal messages", "Knows which words we can leave out of a short message", "Writes and shortens a message that apologises, explains and suggests a new plan"])
L.big("«Late tonight – heavy traffic. Sorry!» رسائلُ قصيرةٌ تحذفُ كلماتٍ كثيرة ونفهمُها. ما الكلماتُ التي نستطيعُ حذفَها؟", None, emoji="📱")
L.trial("Try first:", [QC("«Dinner in oven.» Which words are missing?", ["There's some … the", "I … a", "Because … at"], 0)])
L.film("Short messages", [
    H("درسُ كتابة: رسالةٌ قصيرة.", "A short message", kick="Lesson 7A", sub="Writing"),
    SL("الرسالةُ الأولى: من الأمّ إلى ويليام.",
       ["William,", "Going to be late tonight – going to parents' evening.", "Dinner in oven – just need to heat it up for ten minutes.", "Don't forget homework.", "See you later, Mum"], title="Message 1",
       stop=QC("Why is Mum going to be late?", ["She's going to the parents' evening.", "She's working late.", "There's heavy traffic."], 0)),
    SL("الرسالةُ الثانية: من ريم إلى منى.",
       ["Muna,", "Really sorry. We're in the car, but going to be late – heavy traffic.", "We'll be at your house by 7.30.", "Please tell your mum.", "Thanks! Reem"], title="Message 2",
       stop=QC("What's the problem?", ["Reem isn't going to get to Muna's house on time.", "Reem is ill.", "Muna is at Reem's house."], 0)),
    SP("قارنِ الرسالةَ القصيرةَ بالكاملة.",
       ("Short", ["Going to be late tonight –", "going to parents' evening.", "Dinner in oven –", "just need to heat it up …"]),
       ("Full", ["I'm going to be late home tonight", "because I'm going to the parents' evening.", "There's some dinner in the oven –", "you just need to heat it up …"]), title="Short vs full"),
    LEVELS("صندوقُ الكتابة: في الرسالةِ غيرِ الرسميّة نحذف…",
           [("the verb to be: am, is, are", "✂️"), ("determiners: some", "✂️"), ("subject pronouns: I, you, he, she, it, we, they", "✂️"), ("there is / there are", "✂️"), ("articles: the, a, an", "✂️"), ("conjunctions: because …", "✂️"), ("prepositions: for, in, on, at …", "✂️")],
           stop=QC("Which word can we leave out?", ["the", "dinner", "late"], 0)),
    VFORM("نختصرُ رسالةَ ويليام لأمّه.",
          [("Thanks a lot for dinner.", "Thanks for dinner.", "🍝"), ("I loved your lasagne!", "Loved your lasagne!", "❤️"), ("I'm sorry that I'm not home. I'm at Tyler's.", "Sorry not home. At Tyler's.", "🏠"), ("We've got some History homework to do.", "Got History homework to do.", "📚"), ("Dad is picking me up at 10 o'clock.", "Dad picking me up at 10.", "🚗")], title="Shorten it"),
])
L.life("غيّرتُ الخطّة", [
    S("home", "girl", "Oh no! I agreed to go shopping with Hala on Saturday, but I'm helping Mum.", card=("🛍️", "a change of plans")),
    S("home", "mom", "Send her a short message. Say sorry, explain why and suggest a new plan.", card=("📱", "apologise · explain · suggest")),
    S("home", "girl", "«Hala, really sorry – can't go shopping Sat. Helping Mum. Sunday at 4 instead?»", card=("✍️", "short message")),
    S("home", "mom", "Perfect. Short and clear!", stop=QC("What three things does the message do?", ["apologise, explain, suggest a new plan", "say hello, ask a question, say goodbye", "describe, compare, recommend"], 0)),
    CAREER("mom", "مين بيكتب رسائل قصيرة وواضحة بالشغل؟ السكرتيرة: Meeting moved to 3 – room 2. Thanks!", "old-phone", "السكرتيرة", set="home"),
])
L.level(1, [
    QBINS("Which kind of word is it?", [("to be", ""), ("pronoun", ""), ("article", ""), ("preposition", "")], [("am", 0), ("is", 0), ("are", 0), ("I", 1), ("we", 1), ("they", 1), ("the", 2), ("a", 2), ("an", 2), ("in", 3), ("at", 3), ("for", 3)]),
    QTF("Message 2 is formal.", False),
])
L.level(2, [
    QC("Message 1: Which sentence is true?", ["The woman is going to be late home because she is going to the parents' evening.", "The woman can't go to the parents' evening because she is working late.", "The woman is going to meet her son at the parents' evening."], 0),
    QC("Message 2: Which sentence is true?", ["Reem isn't going to get to Muna's house on time.", "Reem and Muna are meeting at Reem's house.", "Reem is going to tell her mum."], 0),
    QC("Shorten: «I'm at Tyler's.»", ["At Tyler's.", "I'm Tyler's.", "Tyler's I'm at."], 0),
    QC("Shorten: «There's some dinner in the oven.»", ["Dinner in oven.", "Some in oven.", "There's dinner the oven."], 0),
    QERR("Which word did the writer leave out?", ["Going to be late tonight."], 0, ["I'm (subject pronoun + to be)", "the (article)", "for (preposition)"], 0, why="The full sentence is «I'm going to be late tonight»."),
])
L.level(3, [
    QWRITE("You agreed to go shopping with a friend on Saturday afternoon, but you remember you agreed to help your mum/dad. Write a message: apologise, explain the reason and suggest a new plan. Then shorten it.", ["apologise", "explain", "suggest a new plan", "short version"], min=25,
           checks=[("sorry", r"\b(sorry|Sorry)\b"), ("reason", r"\b(help|helping)\b"), ("new plan", r"\b(instead|How about|Sunday|another|next)\b")],
           model="Full: Hi Sami, I'm really sorry, but I can't go shopping with you on Saturday afternoon. I forgot that I'm helping my dad in the garden. How about Sunday at 5 instead? Fadi\nShort: Sami, really sorry – can't go shopping Sat afternoon. Helping Dad in garden. Sunday at 5 instead? Fadi"),
])
L.quiz([QC("In an informal message, we can leave out …", ["articles and pronouns", "the main verb", "the names"], 0), QC("«Heavy traffic» explains …", ["why Reem is late", "where Reem is", "what Reem is eating"], 0), QC("A short message is usually …", ["informal", "very formal", "a book review"], 0)])
L.save()
