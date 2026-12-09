"""«من حياتنا العملية»: Grade 2 English, terms 1 and 2. Arabic dialogue; the English of the lesson is spoken in English."""
from lib import T

A = "grade2-english-t1/"
B = "grade2-english-t2/"

T(A + "u0-01-hello.json", "أوّل يوم بالسنة", "class", "teacher", "Hello! It's a new school year!",
  "Hello! My name's Sami. I'm seven.", ("👋", "Hello!"), "Hi! My name's Layan. I'm seven too.",
  ("كيف منعرّف عن حالنا؟", "How do we say اسمي سامي؟"), ["My name's Sami.", "I'm seven."], 0, "Welcome back! أهلاً فيكم.")
T(A + "u0-02-colours.json", "قوس قزح بعد المطر", "park", "dad", "Look! A rainbow!",
  "Red, orange, yellow!", ("🌈", "a rainbow"), "Green, blue, purple! حلو كثير.",
  ("شو يعني purple؟", "What colour is purple?"), ["بنفسجي", "أصفر"], 0, "سبحان الله! ألوان حلوة.")
T(A + "u1-01-toys.json", "صندوق ابن عمّي", "home", "mom", "ابن عمّكم جاب صندوق ألعاب. What's in it?",
  "What's this? It's a car!", ("🚗", "It's a car."), "And it's a kite! طيّارة ورق.",
  ("شو منسأل لنعرف شو الإشي؟", "How do we ask شو هاد؟"), ["What's this?", "Where's this?"], 0, "يلّا نلعب مع بعض!")
T(A + "u1-02-outside.json", "شو هاد بالسما؟", "park", "dad", "اتطلّعوا لفوق! Is it a bird?",
  "No, it isn't. It's a plane!", ("✈️", "Is it a bird?"), "Yes, it is! هاد عصفور حقيقي.",
  ("كيف منجاوب بلا؟", "How do we say لا، مش هو؟"), ["No, it isn't.", "Yes, it is."], 0, "عيونكم شاطرة!")
T(A + "u1-03-story.json", "الباب الأخضر", "home", "dad", "شوفوا الباب الصغير بالمخزن!",
  "Wow! It's a secret workshop!", ("🔧", "a secret workshop"), "شوفوا! A robot and a train!",
  ("شو يعني secret؟", "What does secret mean?"), ["سرّي", "كبير"], 0, "مغامرة حلوة!")
T(A + "u1-04-phonics.json", "لعبة صاحبي الجديدة", "park", "dad", "صاحبكم معه لعبة جديدة. اسألوه بأدب!",
  "Excuse me. What's this?", ("🙋", "Excuse me."), "Can I play with it, please?",
  ("كيف منستأذن بأدب؟", "How do we ask politely?"), ["Can I play with it, please?", "Give it to me!"], 0, "Yes, you can! وصاروا يلعبوا.")
T(A + "u2-01-things.json", "تجهيز الشنطة", "home", "mom", "يلّا نجهّز أغراض المدرسة!",
  "This is my pencil.", ("✏️", "This is my pencil."), "And this is my ruler! وهاي ممحاتي: my rubber.",
  ("شو يعني ruler؟", "What is a ruler?"), ["مسطرة", "ممحاة"], 0, "كلشي جاهز!")
T(A + "u2-02-where.json", "وين قلمي؟", "home", "mom", "سامي بيدوّر على إشي...",
  "Oh no! Where's my pen?", ("🖊️", "Where's my pen?"), "Is it in the bag? No... It's under the chair!",
  ("شو يعني under؟", "What does under mean?"), ["تحت", "فوق"], 0, "لقيناه!")
T(A + "u2-03-story.json", "القطّ بالصفّ", "class", "teacher", "في قطّ بالصفّ! Jump!",
  "He's on the desk!", ("🐱", "on the desk"), "Now he's under the computer!",
  ("شو يعني on؟", "What does on mean?"), ["على", "تحت"], 0, "يلّا نطلّعه بلطف!")
T(A + "u2-04-phonics.json", "نسيت قلمي", "class", "teacher", "ليان نسيت قلمها اليوم.",
  "Excuse me. Can I borrow it, please?", ("✏️", "Can I borrow it?"), "Yes, you can! تفضّلي.",
  ("شو يعني borrow؟", "What does borrow mean?"), ["أستعير", "أشتري"], 0, "Thank you! أحلى صحاب.")
T(A + "u3-01-body.json", "روبوت بالمعرض", "class", "teacher", "شوفوا الروبوت بمعرض العلوم!",
  "He's got a head and two arms!", ("🤖", "He's got a head."), "And he's got two legs!",
  ("شو يعني He's got؟", "What does He's got mean?"), ["عنده", "بيحبّ"], 0, "روبوت رائع!")
T(A + "u3-02-story.json", "تمارين بالحديقة", "park", "dad", "يلّا نتحرّك متل الروبوت!",
  "I can jump!", ("🦘", "I can jump!"), "I can run! وأنا بقدر أنطّ كمان.",
  ("كيف منقول بقدر أركض؟", "How do we say بقدر أركض؟"), ["I can run.", "I can jump."], 0, "رياضيّين أبطال!")
T(A + "u3-03-teachers.json", "يوم المعلّم", "class", "teacher", "اليوم خمسة تشرين الأوّل، يوم المعلّم!",
  "Thank you, teacher!", ("💌", "Thank you, teacher!"), "We love you! عملنالك كرت.",
  ("شو منقول للمعلّم؟", "What do we say to our teacher?"), ["Thank you, teacher!", "Goodbye!"], 0, "شكراً يا أحلى طلّاب!")
T(A + "u3-04-phonics.json", "الحديقة الصبح", "park", "dad", "Let's go to the park and move!",
  "Feet, knees, tree! صوت ee!", ("🌳", "ee · tree"), "Touch your knees! وهلّق المسوا الشجرة.",
  ("أيّ كلمة فيها صوت ee؟", "Which word has ee?"), ["tree", "cat"], 0, "رياضة وأصوات!")
T(A + "u4-01-family.json", "ألبوم الصور", "home", "dad", "هاي صورة العيلة. Who's this?",
  "It's my grandad!", ("👴", "It's my grandad."), "And it's my granny! ستّي.",
  ("شو يعني grandad؟", "What is a grandad?"), ["جدّ", "عمّ"], 0, "ذكريات حلوة!")
T(A + "u4-02-face.json", "لعبة مين أنا؟", "home", "mom", "يلّا نلعب Guess who!",
  "He's got black hair and brown eyes.", ("🕵️", "He's got..."), "Is it Dad? Yes!",
  ("شو يعني brown eyes؟", "What are brown eyes?"), ["عيون بنّيّة", "شعر أسود"], 0, "عرفتوه!")
T(A + "u4-03-story.json", "الرسم عند ستّي", "home", "dad", "يوم الجمعة عند ستّي: يلّا نلعب لعبة الرسم!",
  "Draw a big nose!", ("🎨", "Draw a..."), "And draw long hair! هههه.",
  ("شو يعني Draw؟", "What does Draw mean?"), ["ارسم", "العب"], 0, "رسمة مضحكة!")
T(A + "u4-04-phonics.json", "تشرّفنا", "park", "dad", "عرّفوا صاحبكم على أختكم!",
  "This is my sister. Her name's Layan.", ("🤝", "Nice to meet you!"), "Hello! Nice to meet you!",
  ("شو منقول لمّا نتعرّف على حدا؟", "What do we say when we meet someone?"), ["Nice to meet you!", "Go away!"], 0, "صحاب جداد!")
T(A + "u5-01-booster.json", "بالمكتبة", "class", "teacher", "اليوم منختار كتب من المكتبة.",
  "My favourite book is about space!", ("📚", "My favourite book"), "My favourite book is a story about a cat!",
  ("شو يعني favourite؟", "What does favourite mean?"), ["المفضّل", "الكبير"], 0, "القراءة متعة!")
T(A + "u5-02-senses.json", "مشوار الحواس", "park", "dad", "بالحديقة منستعمل حواسنا الخمس!",
  "I see a flower with my eyes.", ("👀", "I see..."), "I hear a bird with my ears!",
  ("كيف منقول بسمع؟", "How do we say بسمع؟"), ["I hear", "I see"], 0, "حواسنا نعمة!")
T(A + "u5-03-festivals.json", "عيد الاستقلال", "street", "dad", "It's Independence Day in Jordan!",
  "Look at the flags!", ("🇯🇴", "Independence Day"), "Happy Independence Day!",
  ("كيف منهنّي بالعيد؟", "How do we say كل عام وإنتو بخير بالاستقلال؟"), ["Happy Independence Day!", "Good night!"], 0, "عاش الأردن!")
T(A + "u5-04-kites.json", "مهرجان الطيّارات", "park", "dad", "It's windy! يلّا نطيّر الطيّارات!",
  "My kite is a fish!", ("🪁", "My kite is..."), "My kite is big and red!",
  ("شو يعني windy؟", "What does windy mean?"), ["فيه هوا", "ماطر"], 0, "طارت عالي!")

T(B + "u0-01-hello.json", "صندوق ألعاب جديد", "home", "mom", "Hello! Let's play!",
  "A kite and a teddy!", ("🧸", "Toys"), "And a dinosaur! ديناصور.",
  ("شو يعني teddy؟", "What is a teddy?"), ["دبدوب", "طيّارة"], 0, "يلّا نلعب!")
T(B + "u5-01-animals.json", "مركز إنقاذ الحيوانات", "park", "dad", "Let's go to the rescue centre!",
  "A cat and a duck!", ("🦆", "Help the animals!"), "And a rabbit! منحطّله أكل ومي.",
  ("شو يعني rabbit؟", "What is a rabbit?"), ["أرنب", "بطّة"], 0, "الحيوانات بأمان!")
T(B + "u5-02-story.json", "البيض الغريب", "park", "dad", "شوفوا! بيض غريب بالعشّ!",
  "Are they ducks?", ("🥚", "Are they...?"), "No, they aren't. They're baby birds!",
  ("كيف منجاوب بلا للجمع؟", "How do we say لا، مش هم؟"), ["No, they aren't.", "Yes, they are."], 0, "مفاجأة حلوة!")
T(B + "u5-03-body.json", "القطّة والببغاء", "home", "dad", "Let's look at animal bodies!",
  "The cat has got fur and a tail.", ("🐈", "fur · tail"), "And the parrot has got feathers!",
  ("شو يعني tail؟", "What is a tail?"), ["ذيل", "فرو"], 0, "كل حيوان إله جسم مميّز!")
T(B + "u5-04-phonics.json", "مطر بالحديقة", "park", "dad", "إجا المطر! rain!",
  "Rain, tail! صوت ai.", ("🌧️", "ai · rain"), "And rabbit, parrot!",
  ("أيّ كلمة فيها صوت ai؟", "Which word has ai?"), ["rain", "dog"], 0, "يلّا نروّح قبل ما نتبلّل!")
T(B + "u6-01-food.json", "بالسوق", "shop", "seller", "أهلاً! Do you like peas?",
  "No, I don't. I like apples!", ("🍎", "Do you like...?"), "Yes, I do! I like peas.",
  ("كيف منجاوب بآه؟", "How do we say آه، بحبّها؟"), ["Yes, I do.", "No, I don't."], 0, "تفضّلوا!")
T(B + "u6-02-story.json", "حديقة الخضرا", "park", "dad", "Look! Carrot seeds!",
  "منزرعهم ومنسقيهم: Water the seeds!", ("🥕", "carrots · beans"), "And tomatoes! بعد كم أسبوع.",
  ("شو يعني seeds؟", "What are seeds?"), ["بذور", "أوراق"], 0, "رح ناكل من زرعنا!")
T(B + "u6-03-likes.json", "الرحلة", "park", "dad", "Let's have a picnic! Do you like chicken?",
  "Yes, I do! And I like juice.", ("🍗", "chicken · juice"), "I don't like milk، بس بحبّ water.",
  ("شو يعني water؟", "What is water?"), ["مي", "حليب"], 0, "رحلة طيّبة!")
T(B + "u6-04-phonics.json", "فطور المناقيش", "home", "mom", "مناقيش زعتر للفطور!",
  "Peas, beak! صوت ea.", ("🫓", "ea · peas"), "And head, feather!",
  ("أيّ كلمة فيها ea؟", "Which word has ea?"), ["peas", "cat"], 0, "صحّة وهنا!")
T(B + "u7-01-weather.json", "شو الطقس؟", "home", "dad", "What's the weather like?",
  "It's rainy and cloudy!", ("🌧️", "rainy · cloudy"), "Tomorrow it's sunny! منطلع رحلة.",
  ("شو يعني sunny؟", "What does sunny mean?"), ["مشمس", "ماطر"], 0, "خلّينا نجهّز!")
T(B + "u7-02-story.json", "الجوّ المجنون", "park", "dad", "برد فجأة!",
  "I'm cold! وأنا لابس شورت.", ("🥶", "I'm cold!"), "Put on your jacket!",
  ("شو يعني I'm cold؟", "What does I'm cold mean?"), ["بردان", "شوبان"], 0, "دفينا!")
T(B + "u7-03-clothes.json", "لبسة الرحلة", "home", "mom", "It's hot. شو بدكم تلبسوا؟",
  "I'm wearing a T-shirt and shorts.", ("👕", "I'm wearing..."), "And shoes and a hat!",
  ("شو منلبس لمّا It's hot؟", "What do we wear when it's hot?"), ["shorts", "a coat"], 0, "جاهزين!")
T(B + "u7-04-phonics.json", "عيد الفطر", "home", "dad", "Eid Mubarak! عيد مبارك!",
  "My new shirt! صوت ir.", ("👔", "ir · shirt"), "And a bird on my dress!",
  ("أيّ كلمة فيها ir؟", "Which word has ir?"), ["bird", "fork"], 0, "كل عام وإنتو بخير!")
T(B + "u8-01-home.json", "جولة بالبيت", "home", "mom", "Who's at home?",
  "Dad is in the kitchen!", ("🏠", "kitchen · hall"), "And Mum is in the living room.",
  ("شو يعني kitchen؟", "What is a kitchen?"), ["مطبخ", "غرفة نوم"], 0, "بيتنا حلو!")
T(B + "u8-02-story.json", "الكنز المخبّى", "home", "dad", "خبّيت كنز بالبيت! دوّروا!",
  "Is it in the bedroom? No!", ("🗝️", "Is it in...?"), "It's in the kitchen! لقيناه!",
  ("كيف منسأل إذا بغرفة النوم؟", "How do we ask إذا بغرفة النوم؟"), ["Is it in the bedroom?", "What's this?"], 0, "شطّار!")
T(B + "u8-03-help.json", "مساعدة بالبيت", "home", "mom", "Let's help at home!",
  "I make the bed!", ("🛏️", "make the bed"), "I water the plants!",
  ("شو يعني tidy up؟", "What does tidy up mean?"), ["رتّب", "العب"], 0, "شكراً يا حبايبي!")
T(B + "u8-04-phonics.json", "خيمة بوادي رم", "road", "dad", "منام الليلة بخيمة بوادي رم!",
  "Look at the moon! صوت oo.", ("🌙", "oo · moon"), "And a book in the bedroom tent!",
  ("أيّ كلمة فيها oo؟", "Which word has oo?"), ["moon", "sun"], 0, "ليلة حلوة!")
T(B + "u9-01-club.json", "النادي", "park", "dad", "Let's play and learn! شو بتحبّوا تلعبوا؟",
  "I play tennis!", ("🎾", "play tennis"), "I play badminton!",
  ("شو يعني play tennis؟", "What does play tennis mean?"), ["بلعب تنس", "بلعب طابة"], 0, "يلّا نلعب!")
T(B + "u9-02-festivals.json", "يوم برايل", "class", "teacher", "اليوم يوم برايل: Touch and count!",
  "One, two, three dots!", ("⠿", "Braille"), "We can read with our fingers!",
  ("شو يعني Touch؟", "What does Touch mean?"), ["المس", "شوف"], 0, "كلنا منتعلّم بطرق مختلفة!")
