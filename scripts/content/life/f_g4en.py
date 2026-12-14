"""«من حياتنا العملية»: Grade 4 English, terms 1 and 2. Arabic dialogue; the English of the lesson is spoken in English."""
from lib import T

A = "grade4-english-t1/"
B = "grade4-english-t2/"

T(A + "u0-01-neighbours.json", "جيران جداد", "street", "dad", "Look! A new family is moving in next door!",
  "Hello! Welcome to our street!", ("🏠", "neighbours"), "Nice to meet you! Where are you from?",
  ("شو يعني neighbours؟", "What are neighbours?"), ["جيران", "أقارب"], 0, "صار عنّا جيران حلوين!")
T(A + "u0-02-numbers.json", "عدّ المصاري", "home", "dad", "Let's count in tens to one hundred!",
  "Ten, twenty, thirty, forty, fifty!", ("💯", "10 → 100"), "Sixty, seventy, eighty, ninety, one hundred!",
  ("شو يعني seventy؟", "What is seventy?"), ["70", "17"], 0, "مية قرش!")
T(A + "u1-01-subjects.json", "جدول الحصص", "class", "teacher", "What's your favourite subject?",
  "My favourite subject is science!", ("📚", "subjects"), "I like maths and art!",
  ("شو يعني subject؟", "What is a subject?"), ["مادّة دراسيّة", "معلّم"], 0, "كل المواد حلوة!")
T(A + "u1-02-story.json", "الطالب الجديد", "class", "teacher", "It's Hamed's first day!",
  "Hi Hamed! Come and sit with us.", ("🙂", "first day"), "Do you want to play at break time?",
  ("شو يعني first day؟", "What does first day mean?"), ["أوّل يوم", "آخر يوم"], 0, "صحاب جداد!")
T(A + "u1-03-often.json", "قدّيش بتلعب؟", "park", "dad", "How often do you play football?",
  "I always play on Fridays!", ("⚽", "always · often · sometimes"), "I sometimes play tennis.",
  ("شو يعني always؟", "What does always mean?"), ["دايماً", "أبداً"], 0, "رياضيّين!")
T(A + "u1-04-skills.json", "مدرسة ببريطانيا", "class", "teacher", "Let's read about a school in the UK!",
  "They wear a uniform too!", ("🏫", "uniform"), "And they have lunch at school!",
  ("شو يعني uniform؟", "What is a uniform?"), ["زيّ مدرسي", "شنطة"], 0, "مدارس العالم حلوة!")
T(A + "u2-01-food.json", "رحلة الحديقة", "park", "dad", "Let's have a picnic in the park!",
  "There's some fruit and some bread.", ("🧺", "some"), "Are there any sandwiches? Yes, there are!",
  ("شو يعني picnic؟", "What is a picnic?"), ["رحلة أكل بالطبيعة", "مدرسة"], 0, "رحلة طيّبة!")
T(A + "u2-02-story.json", "فريق الاكتشاف", "park", "dad", "Look! There's a picnic in the park!",
  "Oh no! The ants are on the cake!", ("🐜", "Oh no!"), "Let's move the food!",
  ("شو يعني ants؟", "What are ants?"), ["نمل", "نحل"], 0, "أنقذنا الكيكة!")
T(A + "u2-03-containers.json", "سلّة الرحلة", "home", "mom", "Let's pack our picnic basket!",
  "A can of lemonade!", ("🥫", "a can · a bottle"), "And a bottle of water and a box of biscuits!",
  ("شو يعني a bottle of water؟", "What is a bottle of water?"), ["قنينة مي", "علبة عصير"], 0, "السلّة جاهزة!")
T(A + "u2-04-skills.json", "مطبخ العالم", "home", "mom", "Let's taste some special dishes!",
  "Mansaf is from Jordan!", ("🍲", "Mansaf"), "And pizza is from Italy!",
  ("المنسف من وين؟", "Where is mansaf from?"), ["Jordan", "Italy"], 0, "صحّتين!")
T(A + "u3-01-land.json", "رحلة النهر", "road", "dad", "Let's take a trip along the river!",
  "Look! A river and a mountain!", ("🏞️", "river · mountain"), "And a forest! غابة.",
  ("شو يعني mountain؟", "What is a mountain?"), ["جبل", "نهر"], 0, "رحلة حلوة!")
T(A + "u3-02-story.json", "حملة التنظيف", "park", "dad", "This forest is beautiful, but the river is dirty!",
  "Let's clean it up!", ("🧹", "clean-up"), "First, we pick up the rubbish!",
  ("شو يعني rubbish؟", "What is rubbish?"), ["زبالة", "شجر"], 0, "النهر رجع نظيف!")
T(A + "u3-03-long.json", "مين أطول؟", "home", "dad", "Who is taller?",
  "I'm taller than Layan!", ("📏", "taller · more beautiful"), "But my drawing is more beautiful!",
  ("كيف منقول أطول؟", "How do we say أطول؟"), ["taller", "more tall"], 0, "كل واحد مميّز!")
T(A + "u3-04-skills.json", "وادي رم", "road", "dad", "Wadi Rum has red sand and amazing rocks!",
  "It's amazing!", ("🏜️", "amazing"), "It's the most beautiful desert!",
  ("شو يعني amazing؟", "What does amazing mean?"), ["مدهش", "ممل"], 0, "بلدنا مدهش!")
T(A + "u4-01-jobs.json", "لمّا أكبر", "home", "dad", "What do you want to be when you grow up?",
  "I want to be a scientist!", ("🔬", "scientist"), "I want to be a farmer!",
  ("شو يعني scientist؟", "What is a scientist?"), ["عالِم", "مزارع"], 0, "أحلام كبيرة!")
T(A + "u4-02-story.json", "سيّارة قدّام البيت", "street", "dad", "There's a car outside. Who is it?",
  "Is it Grandad?", ("🚗", "Who is it?"), "Yes! It's Grandad!",
  ("كيف منسأل مين هو؟", "How do we ask مين هو؟"), ["Who is it?", "What is it?"], 0, "أهلاً يا جدّو!")
T(A + "u4-03-rules.json", "قوانين المسبح", "park", "dad", "Rules keep us safe!",
  "You must wear a swimming cap!", ("🏊", "must · mustn't"), "You mustn't run!",
  ("شو يعني mustn't؟", "What does mustn't mean?"), ["ممنوع", "لازم"], 0, "سباحة آمنة!")
T(A + "u4-04-skills.json", "مهن غريبة", "street", "dad", "Some jobs are really unusual!",
  "He cleans windows on tall buildings!", ("🏢", "unusual jobs"), "I love my job! بيقول.",
  ("شو يعني unusual؟", "What does unusual mean?"), ["غريب", "عادي"], 0, "كل شغل محترم!")
T(A + "u9-01-club.json", "حوض السمك", "home", "mom", "Welcome to Bo's Learning Club!",
  "The fish is above the plant!", ("🐠", "above · below"), "The stone is below the fish!",
  ("شو يعني below؟", "What does below mean?"), ["تحت", "فوق"], 0, "حوض حلو!")
T(A + "u9-02-festivals.json", "الأيّام المميّزة", "class", "teacher", "Let's celebrate special days!",
  "Happy Teachers' Day!", ("🎉", "special days"), "And Happy Mother's Day!",
  ("شو يعني celebrate؟", "What does celebrate mean?"), ["نحتفل", "ننام"], 0, "أيّام حلوة!")

T(B + "u0-01-hamed.json", "رسالة فيديو", "home", "dad", "Let's watch Hamed's video message!",
  "Hello! I'm Hamed. I live in Amman.", ("📹", "video message"), "Let's send him a message too!",
  ("شو يعني message؟", "What is a message?"), ["رسالة", "صورة"], 0, "يلّا نصوّر!")
T(B + "u5-01-hobbies.json", "هواياتنا", "home", "mom", "What do you like doing?",
  "I like fishing!", ("🎣", "I like ...ing"), "I like playing chess!",
  ("شو يعني fishing؟", "What is fishing?"), ["صيد سمك", "طبخ"], 0, "هوايات حلوة!")
T(B + "u5-02-story.json", "العصفور الصغير", "park", "dad", "Look! A baby bird!",
  "Let's help it!", ("🐦", "a baby bird"), "Put it back in the nest!",
  ("شو يعني nest؟", "What is a nest?"), ["عشّ", "شجرة"], 0, "رجع لأمّه!")
T(B + "u5-03-can.json", "شو بتقدر تعمل؟", "home", "mom", "What can you do?",
  "I can sew well!", ("🧵", "I can... well"), "I can't swim well, بس بتعلّم!",
  ("شو يعني can't؟", "What does can't mean?"), ["ما بقدر", "بقدر"], 0, "كلنا منتعلّم!")
T(B + "u5-04-games.json", "ألعاب الطابة", "park", "dad", "Let's learn about ball games!",
  "Basketball is popular!", ("🏀", "ball games"), "And volleyball!",
  ("شو يعني popular؟", "What does popular mean?"), ["مشهور", "صعب"], 0, "يلّا نلعب!")
T(B + "u6-01-places.json", "مشوار بالمدينة", "street", "dad", "Let's take a walk around the town!",
  "There's a museum!", ("🏛️", "museum · market"), "And a market and a square!",
  ("شو يعني museum؟", "What is a museum?"), ["متحف", "سوق"], 0, "مدينتنا حلوة!")
T(B + "u6-02-story.json", "فيضان بالساحة", "street", "dad", "Oh no! The square is flooded!",
  "Be careful! The water is deep!", ("🌊", "flood"), "Let's go home safely.",
  ("شو يعني flood؟", "What is a flood?"), ["فيضان", "ثلج"], 0, "وصلنا بأمان!")
T(B + "u6-03-was.json", "وين كنت مبارح؟", "home", "mom", "Where were you yesterday?",
  "I was at the park!", ("🗓️", "I was..."), "I was at Granny's house!",
  ("شو يعني I was؟", "What does I was mean?"), ["كنت", "رح أكون"], 0, "يوم حلو!")
T(B + "u6-04-buildings.json", "بنايات تاريخيّة", "street", "dad", "Historic buildings can be old!",
  "The Citadel is very old!", ("🏰", "historic"), "It's on a hill in Amman.",
  ("شو يعني historic؟", "What does historic mean?"), ["تاريخي", "حديث"], 0, "تاريخ عريق!")
T(B + "u7-01-finds.json", "بالمتحف", "street", "dad", "Let's learn about the past!",
  "Look! An old helmet!", ("⛑️", "helmet · shield"), "And a ring and a shield!",
  ("شو يعني helmet؟", "What is a helmet?"), ["خوذة", "خاتم"], 0, "اكتشافات مدهشة!")
T(B + "u7-02-story.json", "جرّة المصاري", "home", "dad", "Amman was called Philadelphia!",
  "They found a jug of coins!", ("🏺", "a jug of coins"), "Old coins! Wow!",
  ("شو يعني coins؟", "What are coins?"), ["قطع نقود", "صحون"], 0, "كنز من الماضي!")
T(B + "u7-03-past.json", "شو عملت مبارح؟", "home", "mom", "What did you do yesterday?",
  "I played football!", ("⚽", "played"), "I watched a film!",
  ("ماضي play شو؟", "Past of play?"), ["played", "plays"], 0, "يوم ممتع!")
T(B + "u7-04-jordan.json", "تاريخ الأردن", "class", "teacher", "People have lived in Jordan for a long time!",
  "The Nabataeans built Petra!", ("🏜️", "Petra"), "And the Romans built Jerash!",
  ("مين بنى البتراء؟", "Who built Petra?"), ["The Nabataeans", "The Romans"], 0, "تاريخ عظيم!")
T(B + "u8-01-celebrate.json", "عرس خالي", "home", "mom", "Let's learn celebration words!",
  "The bride and the groom!", ("💍", "bride · groom"), "And a big cake!",
  ("شو يعني bride؟", "What is a bride?"), ["عروس", "عريس"], 0, "ألف مبروك!")
T(B + "u8-02-story.json", "خاتم ستّي", "home", "dad", "Granny lost her wedding ring!",
  "I found it under the sofa!", ("💍", "wedding ring"), "Thank you! قالت ستّي.",
  ("شو يعني found؟", "What does found mean?"), ["لقيت", "ضيّعت"], 0, "ستّي مبسوطة!")
T(B + "u8-03-irregular.json", "مشوار مبارح", "home", "mom", "Some verbs are irregular!",
  "I went to the park!", ("🚶", "go → went"), "I ate a sandwich and saw a bird!",
  ("ماضي go شو؟", "Past of go?"), ["went", "goed"], 0, "شطّار!")
T(B + "u8-04-festivals.json", "مهرجان الفوانيس", "street", "dad", "Let's read about festivals!",
  "The Lantern Festival is beautiful!", ("🏮", "festival"), "There are lights everywhere!",
  ("شو يعني lantern؟", "What is a lantern?"), ["فانوس", "بالون"], 0, "مهرجان حلو!")
T(B + "u9-01-booster.json", "لمّا رجعت عالبيت", "home", "mom", "What did you do when you got home?",
  "I took off my shoes!", ("👟", "take off · put on"), "I put on my slippers!",
  ("شو يعني take off؟", "What does take off mean?"), ["يشلح", "يلبس"], 0, "أهلاً بالبيت!")
T(B + "u9-02-transport.json", "قبل مية سنة", "road", "dad", "How did people travel 100 years ago?",
  "They travelled by train and by camel!", ("🚂", "travelled"), "Now we travel by car and plane!",
  ("شو يعني travelled؟", "What does travelled mean?"), ["سافروا", "ناموا"], 0, "تطوّر كبير!")
T(B + "u9-03-festivals.json", "ثلاث أيّام مميّزة", "class", "teacher", "Let's learn about three special days!",
  "Earth Day! منحمي الأرض.", ("🌍", "Earth Day"), "And Children's Day!",
  ("شو يعني Earth Day؟", "What is Earth Day?"), ["يوم الأرض", "يوم الطفل"], 0, "أيّام حلوة!")
