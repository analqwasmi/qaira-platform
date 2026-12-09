"""«من حياتنا العملية»: Grade 3 English, terms 1 and 2. Arabic dialogue; the English of the lesson is spoken in English."""
from lib import T

A = "grade3-english-t1/"
B = "grade3-english-t2/"

T(A + "u0-01-school.json", "رجعنا للمدرسة", "class", "teacher", "Good morning, everyone! Welcome back!",
  "Good morning, teacher!", ("🏫", "Welcome back!"), "Nice to see you! اشتقنالك.",
  ("شو منقول الصبح؟", "What do we say in the morning?"), ["Good morning!", "Good night!"], 0, "سنة حلوة إلكم!")
T(A + "u0-02-numbers.json", "عدّ الدرج", "home", "dad", "يلّا نعدّ الدرج لفوق!",
  "Eleven, twelve, thirteen...", ("🔢", "11 → 20"), "Nineteen, twenty! وصلنا!",
  ("شو يعني twenty؟", "What is twenty?"), ["20", "12"], 0, "رياضة وعدّ!")
T(A + "u1-01-routines.json", "يومي", "home", "mom", "احكوا عن صبحكم!",
  "I get up. I have breakfast.", ("⏰", "I get up."), "I go to school!",
  ("شو يعني I get up؟", "What does I get up mean?"), ["بصحى", "بنام"], 0, "يوم منظّم!")
T(A + "u1-02-story.json", "حصّة الفنّ", "class", "teacher", "It's Saturday. Art lesson!",
  "I paint a red and yellow bird!", ("🎨", "colourful"), "It's colourful!",
  ("شو يعني colourful؟", "What does colourful mean?"), ["ملوّن", "صغير"], 0, "فنّانين!")
T(A + "u1-03-times.json", "أوقات اليوم", "home", "dad", "In the morning شو منعمل؟",
  "In the morning I have breakfast.", ("🌅", "morning · evening"), "In the evening I read a story.",
  ("شو يعني evening؟", "What is evening?"), ["المسا", "الصبح"], 0, "يوم كامل!")
T(A + "u1-04-culture.json", "فطور العيلة", "home", "mom", "Breakfast time! شو بتحبّوا تفطروا؟",
  "I have hummus and falafel!", ("🫓", "Breakfast"), "I have bread and zaatar!",
  ("شو يعني breakfast؟", "What is breakfast?"), ["فطور", "عشا"], 0, "صحّة وهنا!")
T(A + "u2-01-clothes.json", "شو لابسين؟", "home", "mom", "What are you wearing today?",
  "I'm wearing jeans and a shirt.", ("👖", "I'm wearing..."), "I'm wearing a dress and boots.",
  ("شو يعني boots؟", "What are boots?"), ["جزمة", "قبّعة"], 0, "حلوين!")
T(A + "u2-02-story.json", "يوم التنكّر", "class", "teacher", "Are you ready for dress-up day?",
  "I'm a pirate!", ("🏴‍☠️", "dress-up day"), "I'm a princess!",
  ("شو يعني ready؟", "What does ready mean?"), ["جاهز", "تعبان"], 0, "يوم ممتع!")
T(A + "u2-03-things.json", "وين المفاتيح؟", "home", "dad", "Where are my keys?",
  "They're on the table! They're silver.", ("🔑", "keys"), "And your glasses are black!",
  ("شو يعني glasses؟", "What are glasses?"), ["نظّارات", "مفاتيح"], 0, "Thank you! يلّا نطلع.")
T(A + "u2-04-culture.json", "استعراض الاستقلال", "street", "dad", "Let's watch the parade!",
  "Look! Horses and drums!", ("🥁", "parade"), "And people are wearing red!",
  ("شو يعني parade؟", "What is a parade?"), ["استعراض", "مدرسة"], 0, "استعراض حلو!")
T(A + "u3-01-activities.json", "مركز الأنشطة", "park", "dad", "What's he doing?",
  "He's playing tennis!", ("🎾", "He's playing..."), "She's swimming!",
  ("شو يعني She's swimming؟", "What does She's swimming mean?"), ["هي عم تسبح", "هي عم تركض"], 0, "نشاطات حلوة!")
T(A + "u3-02-story.json", "وين ليان؟", "park", "dad", "Where's Layan?",
  "She's playing table tennis!", ("🏓", "Where's...?"), "Here I am!",
  ("كيف منسأل وين ليان؟", "How do we ask وين ليان؟"), ["Where's Layan?", "Who's Layan?"], 0, "لقيناها!")
T(A + "u3-03-week.json", "أسبوعي", "home", "mom", "شو بتعمل كل يوم؟",
  "On Monday I play football.", ("🗓️", "On Monday..."), "On Friday I visit Granny!",
  ("شو يعني On Friday؟", "What does On Friday mean?"), ["يوم الجمعة", "يوم الاثنين"], 0, "أسبوع مليان!")
T(A + "u3-04-culture.json", "طابة غريبة", "park", "dad", "The ball is oval!",
  "Let's play rugby!", ("🏉", "oval"), "There are fifteen players!",
  ("شو يعني oval؟", "What does oval mean?"), ["بيضاوي", "مربّع"], 0, "لعبة جديدة!")
T(A + "u4-01-jobs.json", "لمّا أكبر", "home", "dad", "What do you want to be?",
  "I want to be a doctor!", ("🩺", "I want to be..."), "I want to be a pilot!",
  ("شو يعني pilot؟", "What is a pilot?"), ["طيّار", "طبيب"], 0, "أحلام كبيرة!")
T(A + "u4-02-story.json", "معرض المهن", "class", "teacher", "Welcome to our job fair!",
  "She's an artist!", ("🖌️", "an artist"), "He's a chef! بيطبخ.",
  ("شو يعني chef؟", "What is a chef?"), ["طبّاخ", "رسّام"], 0, "مهن رائعة!")
T(A + "u4-03-transport.json", "كيف بيروحوا عالشغل؟", "street", "dad", "Off to work they go!",
  "He goes by bus!", ("🚌", "by bus"), "She goes by car!",
  ("شو يعني by bus؟", "What does by bus mean?"), ["بالباص", "مشي"], 0, "يلّا عالشغل!")
T(A + "u4-04-culture.json", "طريق المدرسة", "street", "dad", "How do you go to school?",
  "I walk to school!", ("🚶", "I walk."), "I go by bus!",
  ("شو يعني walk؟", "What does walk mean?"), ["أمشي", "أسوق"], 0, "وصلنا!")
T(A + "u5-01-booster.json", "هواياتنا", "home", "mom", "What's your favourite hobby?",
  "My favourite hobby is taking photos!", ("📷", "hobby"), "My hobby is drawing!",
  ("شو يعني hobby؟", "What is a hobby?"), ["هواية", "وظيفة"], 0, "هوايات حلوة!")
T(A + "u5-02-time.json", "كم الساعة؟", "home", "dad", "What time is it?",
  "It's seven o'clock!", ("🕖", "seven o'clock"), "Time for school!",
  ("شو يعني seven o'clock؟", "What is seven o'clock?"), ["الساعة سبعة", "الساعة عشرة"], 0, "يلّا بسرعة!")
T(A + "u5-03-seasons.json", "شجرة الفصول", "park", "dad", "شجرتنا بتتغيّر كل فصل.",
  "In winter it's cold!", ("🌳", "winter · summer"), "In summer it's hot!",
  ("شو يعني winter؟", "What is winter?"), ["الشتا", "الصيف"], 0, "أربع فصول حلوين!")
T(A + "u5-04-independence.json", "عيد الاستقلال", "street", "dad", "Happy Independence Day, Jordan!",
  "We love Jordan!", ("🇯🇴", "Independence Day"), "Look at the fireworks!",
  ("شو يعني fireworks؟", "What are fireworks?"), ["ألعاب ناريّة", "أعلام"], 0, "كل عام والأردن بخير!")

T(B + "u0-01-day.json", "يومي المفضّل", "home", "mom", "What's your favourite day?",
  "My favourite day is Friday!", ("🗓️", "favourite day"), "My favourite day is Saturday!",
  ("كيف منسأل عن اليوم المفضّل؟", "How do we ask about a favourite day?"), ["What's your favourite day?", "How old are you?"], 0, "كل يوم حلو!")
T(B + "u5-01-farm.json", "مزرعة جدّي", "park", "dad", "Let's go to the farm!",
  "A cow and a donkey!", ("🐄", "cow · donkey"), "And chickens and ducks!",
  ("شو يعني donkey؟", "What is a donkey?"), ["حمار", "بقرة"], 0, "مزرعة حلوة!")
T(B + "u5-02-story.json", "انتبهي يا ليان!", "park", "dad", "Watch out! في جاجة قدّامك!",
  "I'm feeding the chickens!", ("🐔", "Watch out!"), "Oh! Sorry, chicken!",
  ("شو يعني Watch out؟", "What does Watch out mean?"), ["انتبه", "تعال"], 0, "مزرعة مليانة مغامرات!")
T(B + "u5-03-jobs.json", "شغل المزرعة", "park", "dad", "There's no time to play!",
  "I collect the eggs!", ("🥚", "collect the eggs"), "I milk the cows!",
  ("شو يعني collect؟", "What does collect mean?"), ["يجمع", "يأكل"], 0, "يعطيكم العافية!")
T(B + "u5-04-phonics.json", "عطلة بالمزرعة", "park", "dad", "Let's spend a weekend on a farm!",
  "We help with the sheep!", ("🐑", "sheep"), "And we plant trees!",
  ("شو يعني sheep؟", "What are sheep?"), ["خراف", "بقر"], 0, "عطلة حلوة!")
T(B + "u6-01-adjectives.json", "مشوار بالغابة", "park", "dad", "Let's go walking in the forest!",
  "My shoes are dirty!", ("👟", "dirty · clean"), "My bag is clean!",
  ("شو يعني dirty؟", "What does dirty mean?"), ["وسخ", "نظيف"], 0, "منغسلهم بالبيت!")
T(B + "u6-02-story.json", "الخريطة الممزّعة", "park", "dad", "شنطتي قديمة، وطاحت الخريطة!",
  "The map is old and torn!", ("🗺️", "old map"), "Let's find the way!",
  ("شو يعني old؟", "What does old mean?"), ["قديم", "جديد"], 0, "لقينا الطريق!")
T(B + "u6-03-camping.json", "التخييم", "park", "dad", "Let's go camping!",
  "A tent and a sleeping bag!", ("⛺", "a tent"), "And a torch!",
  ("شو يعني tent؟", "What is a tent?"), ["خيمة", "كيس نوم"], 0, "ليلة حلوة!")
T(B + "u6-04-phonics.json", "طبخة الزرب", "park", "dad", "Let's cook Zarb!",
  "We dig a hole!", ("🔥", "Zarb"), "We put the food in the hole!",
  ("شو يعني dig؟", "What does dig mean?"), ["نحفر", "نطبخ"], 0, "زرب طيّب!")
T(B + "u7-01-furniture.json", "بيتي", "home", "mom", "Please come to my home!",
  "This is the sofa!", ("🛋️", "sofa"), "And this is the window!",
  ("شو يعني sofa؟", "What is a sofa?"), ["كنباية", "شبّاك"], 0, "أهلاً فيكم!")
T(B + "u7-02-story.json", "لعبة الأدلّة", "home", "dad", "Let's play the clue game!",
  "The clue is behind the sofa!", ("🔍", "clue"), "Found it!",
  ("شو يعني clue؟", "What is a clue?"), ["دليل", "كنز"], 0, "شطّار!")
T(B + "u7-03-places.json", "وين القطّة؟", "home", "mom", "Where's the cat?",
  "It's behind the door!", ("🐱", "behind"), "No, it's in front of the TV!",
  ("شو يعني behind؟", "What does behind mean?"), ["ورا", "قدّام"], 0, "قطّة شقيّة!")
T(B + "u7-04-phonics.json", "كوخ الخشب", "road", "dad", "Let's visit a log cabin!",
  "It's made of logs!", ("🪵", "log cabin"), "It's warm inside!",
  ("شو يعني log؟", "What is a log?"), ["جذع خشب", "حجر"], 0, "كوخ دافي!")
T(B + "u8-01-wild.json", "حديقة الحيوانات", "park", "dad", "What do you see?",
  "I see a monkey!", ("🐒", "I see..."), "I see a tiger!",
  ("شو يعني tiger؟", "What is a tiger?"), ["نمر", "قرد"], 0, "حيوانات رائعة!")
T(B + "u8-02-story.json", "مسرحيّة الحيوانات", "class", "teacher", "شو دورك بالمسرحيّة؟",
  "I'm a penguin. I can swim!", ("🐧", "I can swim."), "I'm a parrot. I can fly!",
  ("شو يعني I can swim؟", "What does I can swim mean?"), ["بقدر أسبح", "بقدر أطير"], 0, "مسرحيّة حلوة!")
T(B + "u8-03-food.json", "مقهى الحديقة", "shop", "seller", "I'm hungry! شو بدكم؟",
  "A burger, please!", ("🍔", "a burger, please"), "A coconut juice, please!",
  ("شو منقول لمّا نطلب بأدب؟", "What do we add to be polite?"), ["please", "no"], 0, "تفضّلوا!")
T(B + "u8-04-phonics.json", "مركز الإنقاذ", "park", "dad", "Let's visit a rescue centre!",
  "We help wild animals!", ("🦌", "rescue centre"), "Look! A gazelle!",
  ("شو يعني rescue؟", "What does rescue mean?"), ["إنقاذ", "لعب"], 0, "منحمي الحيوانات!")
T(B + "u9-01-town.json", "بالمدينة", "street", "dad", "Let's go to town!",
  "There's a park!", ("🏙️", "park · supermarket"), "And there's a supermarket!",
  ("شو يعني supermarket؟", "What is a supermarket?"), ["سوبرماركت", "حديقة"], 0, "مشوار حلو!")
T(B + "u9-02-maps.json", "خريطة الرحلة", "road", "dad", "Why do we need maps?",
  "To find places!", ("🗺️", "a map"), "The museum is next to the park!",
  ("شو يعني next to؟", "What does next to mean?"), ["جنب", "بعيد"], 0, "وصلنا!")
T(B + "u9-03-festivals.json", "مهرجان الزيتون", "street", "dad", "Let's celebrate! مهرجان الزيتون!",
  "Olives and olive oil!", ("🫒", "olive festival"), "I like olives!",
  ("شو يعني olive؟", "What is an olive?"), ["زيتونة", "تفّاحة"], 0, "مهرجان حلو!")
