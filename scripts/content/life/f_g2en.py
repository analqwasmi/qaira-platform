"""«من حياتنا العملية»: Grade 2 English, terms 1 and 2. Arabic dialogue; the English of the lesson is spoken in English."""
from lib import T

A = "grade2-english-t1/"
B = "grade2-english-t2/"

T(A + "u0-01-hello.json", "جيران جداد", "street", "dad", "جيران جداد سكنوا بعمارتنا! يلّا نسلّم عليهم.",
  "Hello! My name's Yazan. What's your name?", ("👋", "What's your name?"), "Hi! I'm Jana. How old are you? I'm seven!",
  ("كيف منسأل عن العمر؟", "How do we ask عن العمر؟"), ["How old are you?", "What's your name?"], 0, "Welcome! أهلاً فيكم بالعمارة.")
T(A + "u0-02-colours.json", "قوس قزح بعد المطر", "park", "dad", "Look! A rainbow!",
  "Red, orange, yellow!", ("🌈", "a rainbow"), "Green, blue, purple! حلو كثير.",
  ("شو يعني purple؟", "What colour is purple?"), ["بنفسجي", "أصفر"], 0, "سبحان الله! ألوان حلوة.")
T(A + "u1-01-toys.json", "صندوق ابن عمّي", "home", "mom", "ابن عمّكم جاب صندوق ألعاب. What's in it?",
  "What's this? It's a car!", ("🚗", "It's a car."), "And it's a kite! طيّارة ورق.",
  ("شو منسأل لنعرف شو الإشي؟", "How do we ask شو هاد؟"), ["What's this?", "Where's this?"], 0, "يلّا نلعب مع بعض!")
T(A + "u1-02-outside.json", "شو هاد بالسما؟", "park", "dad", "اتطلّعوا لفوق! Is it a bird?",
  "No, it isn't. It's a plane!", ("✈️", "Is it a bird?"), "Yes, it is! هاد عصفور حقيقي.",
  ("كيف منجاوب بلا؟", "How do we say لا، مش هو؟"), ["No, it isn't.", "Yes, it is."], 0, "عيونكم شاطرة!")
T(A + "u1-03-story.json", "ألعاب للكل", "home", "mom", "ابن خالتكم الصغير بدّه يلعب بالروبوت.",
  "Here you are! Let's play together.", ("🤝", "Share your toys."), "And this is my train! منلعب كلنا مع بعض.",
  ("شو منعمل بألعابنا مع الضيوف؟", "What do we do with our toys?"), ["We share our toys.", "We hide our toys."], 0, "أحلى إشي اللعب مع بعض!")
T(A + "u1-04-phonics.json", "طيّارة بالمحلّ", "shop", "seller", "شوفوا: a kite! طيّارة ورق جديدة.",
  "Excuse me. Can I play with it, please?", ("🙋", "Can I play with it, please?"), "Kite, bike, cake! صوت i-e وصوت a-e.",
  ("كيف منستأذن بأدب؟", "How do we ask politely?"), ["Can I play with it, please?", "Give it to me!"], 0, "Yes, you can! تفضّل.")
T(A + "u2-01-things.json", "تجهيز الشنطة", "home", "mom", "يلّا نجهّز أغراض المدرسة!",
  "This is my pencil.", ("✏️", "This is my pencil."), "And this is my ruler! وهاي ممحاتي: my rubber.",
  ("شو يعني ruler؟", "What is a ruler?"), ["مسطرة", "ممحاة"], 0, "كلشي جاهز!")
T(A + "u2-02-where.json", "وين قلمي؟", "home", "mom", "سامي بيدوّر على إشي...",
  "Oh no! Where's my pen?", ("🖊️", "Where's my pen?"), "Is it in the bag? No... It's under the chair!",
  ("شو يعني under؟", "What does under mean?"), ["تحت", "فوق"], 0, "لقيناه!")
T(A + "u2-03-story.json", "بالمكتبة", "class", "teacher", "رحنا عالـ library! Be careful with the books.",
  "I'm careful! بقلّب الصفحة بشويش.", ("📚", "library · playground · hall"), "والكمبيوتر بالـ hall، منستعمله بلطف.",
  ("شو يعني library؟", "What is a library?"), ["مكتبة", "ساحة"], 0, "صحّ! منحافظ على أغراض المدرسة.")
T(A + "u2-04-phonics.json", "قصّة ابن عمّي", "home", "dad", "ابن عمّكم جاب قصّة جديدة عن الفضاء!",
  "Excuse me. Can I borrow it, please?", ("📘", "Can I borrow it, please?"), "وهو قال: Here you are! بس لازم نرجّعها نظيفة.",
  ("شو يعني borrow؟", "What does borrow mean?"), ["أستعير", "أشتري"], 0, "Thank you! وبكرا منرجّعها.")
T(A + "u3-01-body.json", "رجل الثلج", "street", "dad", "نزل الثلج! يلّا نعمل رجل ثلج.",
  "Look! He's got one carrot nose and two eyes!", ("☃️", "one · two"), "And I've got two hands... بردانين!",
  ("شو يعني I've got؟", "What does I've got mean?"), ["عندي", "بحبّ"], 0, "Wow! رجل ثلج رائع!")
T(A + "u3-02-story.json", "تمارين الصبح", "home", "dad", "تمارين الصبح! Stretch!",
  "Bend! Touch your toes!", ("🤸", "bend · stretch · touch"), "Stamp and clap! منتمرّن كل يوم.",
  ("شو يعني clap؟", "What does clap mean?"), ["صفّق", "اقفز"], 0, "Well done! أجسام قويّة!")
T(A + "u3-03-teachers.json", "معلّمة السنة الماضية", "street", "dad", "شوفوا! هاي معلّمتكم من السنة الماضية.",
  "Hello, Miss! What a cool bag!", ("💐", "What a cool...!"), "Thank you, teacher! جبنالك وردة من حديقتنا.",
  ("كيف منمدح إشي حلو؟", "How do we pay a compliment?"), ["What a cool bag!", "Where's the bag?"], 0, "ما أحلى الوفاء للمعلّم!")
T(A + "u3-04-phonics.json", "مرطبان الحلو", "shop", "seller", "أهلاً! What would you like?",
  "Three green sweets, please!", ("🍬", "ee · three · green"), "From the big jar! وصوت ar متل jar و star.",
  ("أيّ كلمة فيها صوت ee؟", "Which word has ee?"), ["green", "red"], 0, "Here you are! تفضّلوا.")
T(A + "u4-01-family.json", "عالباب", "street", "dad", "وصلنا دار ستّي وسيدي! Who's this at the door?",
  "It's my grandad!", ("👴", "It's my grandad."), "And it's my granny! بتلوّحلنا.",
  ("شو يعني granny؟", "What is a granny?"), ["جدّة", "أخت"], 0, "أهلاً بالحبايب!")
T(A + "u4-02-face.json", "لعبة مين أنا؟", "home", "mom", "يلّا نلعب Guess who!",
  "He's got black hair and brown eyes.", ("🕵️", "He's got..."), "Is it Dad? Yes!",
  ("شو يعني brown eyes؟", "What are brown eyes?"), ["عيون بنّيّة", "شعر أسود"], 0, "عرفتوه!")
T(A + "u4-03-story.json", "جمعة بالحديقة", "park", "dad", "يوم الجمعة مع العيلة! Let's play a game!",
  "Let's play football! يلّا يا ماما ويا بابا!", ("👨‍👩‍👧‍👦", "Have fun with your family."), "This is fun! ماما سجّلت هدف!",
  ("شو القيمة؟", "What is the value?"), ["Have fun with your family.", "Play alone."], 0, "أحلى يوم مع العيلة!")
T(A + "u4-04-phonics.json", "صاحبي عندنا", "home", "mom", "إجا صاحبك على البيت!",
  "Mum, this is my friend. His name's Karim.", ("🤝", "This is my friend."), "Hello, Karim! Nice to meet you!",
  ("شو منقول لمّا نتعرّف على حدا؟", "What do we say when we meet someone?"), ["Nice to meet you!", "Go away!"], 0, "أهلاً فيك يا كريم!")
T(A + "u5-01-booster.json", "هديّة ستّي", "home", "mom", "ستّكم بدّها تجيبلكم كتب. What's your favourite book?",
  "My favourite book is about a big helicopter!", ("🚁", "My favourite book is..."), "My favourite book is about a funny monster!",
  ("شو يعني favourite؟", "What does favourite mean?"), ["المفضّل", "الكبير"], 0, "ستّي رح تنبسط باختياركم!")
T(A + "u5-02-senses.json", "مشوار الحواس", "park", "dad", "بالحديقة منستعمل حواسنا الخمس!",
  "I see a flower with my eyes.", ("👀", "I see..."), "I hear a bird with my ears!",
  ("كيف منقول بسمع؟", "How do we say بسمع؟"), ["I hear", "I see"], 0, "حواسنا نعمة!")
T(A + "u5-03-festivals.json", "كيكة العلم", "home", "mom", "عملنا كيكة بألوان العلم! It's Independence Day!",
  "Happy Independence Day, Jordan!", ("🇯🇴", "Happy Independence Day!"), "And on Earth Day we recycle: البلاستيك بسلّة، والورق بسلّة.",
  ("كيف منهنّي بعيد الاستقلال؟", "How do we say كل عام وإنتو بخير بالاستقلال؟"), ["Happy Independence Day!", "Good night!"], 0, "عاش الأردنّ! وصحّة الكيكة!")
T(A + "u5-04-kites.json", "طيّارة عالسطح", "home", "dad", "الهوا قويّ اليوم! It's windy.",
  "Look! A kite in the sky! ولد الجيران بيطيّرها عالسطح.", ("🪁", "kite · string · tail"), "It's a big red kite! It's got a long tail.",
  ("شو يعني string؟", "What is a string?"), ["خيط", "ذيل"], 0, "منسكّر الشبّاك، الهوا قوي!")

T(B + "u0-01-hello.json", "صندوق ألعاب جديد", "home", "mom", "Hello! Let's play!",
  "A kite and a teddy!", ("🧸", "Toys"), "And a dinosaur! ديناصور.",
  ("شو يعني teddy؟", "What is a teddy?"), ["دبدوب", "طيّارة"], 0, "يلّا نلعب!")
T(B + "u5-01-animals.json", "قطط الجيران", "street", "dad", "قطّة الجيران جابت صغار!",
  "What are these? They're kittens!", ("🐈", "What are these?"), "One kitten, two kittens, three kittens!",
  ("كيف منسأل عن أكثر من وحدة؟", "How do we ask شو هدول؟"), ["What are these?", "What's this?"], 0, "منحطّلهم مي، وبنتركهم مع أمّهم.")
T(B + "u5-02-story.json", "عصافير الشتا", "park", "dad", "الدنيا برد، والعصافير جوعانة.",
  "Let's help the birds! حطّينا حبوب ومي.", ("🐦", "Take care of animals."), "Are they sparrows? Yes, they are!",
  ("كيف منهتمّ بالحيوانات؟", "How do we take care of animals?"), ["We give them food and water.", "We throw stones."], 0, "العصافير مبسوطة!")
T(B + "u5-03-body.json", "القطّة والببغاء", "home", "dad", "Let's look at animal bodies!",
  "The cat has got fur and a tail.", ("🐈", "fur · tail"), "And the parrot has got feathers!",
  ("شو يعني tail؟", "What is a tail?"), ["ذيل", "فرو"], 0, "كل حيوان إله جسم مميّز!")
T(B + "u5-04-phonics.json", "مطر بالحديقة", "park", "dad", "إجا المطر! rain!",
  "Rain, tail! صوت ai.", ("🌧️", "ai · rain"), "And rabbit, parrot!",
  ("أيّ كلمة فيها صوت ai؟", "Which word has ai?"), ["rain", "dog"], 0, "يلّا نروّح قبل ما نتبلّل!")
T(B + "u6-01-food.json", "الغدا جاهز", "home", "mom", "الغدا جاهز! Do you like carrots?",
  "Yes, I do! I like carrots.", ("🥕", "Do you like...?"), "No, I don't. بس I like potatoes!",
  ("كيف منجاوب بلا؟", "How do we say لا، ما بحبّها؟"), ["No, I don't.", "Yes, I do."], 0, "صحّة وهنا!")
T(B + "u6-02-story.json", "شوربة الخضرا", "home", "mom", "اليوم منطبخ شوربة خضرا!",
  "Carrots and beans! أنا بغسلهم.", ("🍲", "carrot · bean · tomato"), "And a tomato! أكل صحّي.",
  ("أيّ أكل صحّي أكثر؟", "Which food is healthy?"), ["carrots", "sweets"], 0, "شوربة طيّبة وصحّيّة!")
T(B + "u6-03-likes.json", "حفلة الصفّ", "class", "teacher", "حفلة الصفّ! Do you like cheese?",
  "Yes, I do! I like cheese and bread.", ("🧀", "Can I have..., please?"), "Can I have some juice, please?",
  ("كيف منطلب أكل بأدب؟", "How do we ask for food politely?"), ["Can I have some juice, please?", "Juice now!"], 0, "Here you are! حفلة طيّبة.")
T(B + "u6-04-phonics.json", "عصفور عالغصن", "park", "dad", "شوفوا العصفور عالغصن!",
  "Look at its beak! منقاره صغير.", ("🐦", "ea · beak · feather"), "And a feather on its head! ريشة.",
  ("أيّ كلمة فيها ea؟", "Which word has ea?"), ["beak", "bird"], 0, "طار العصفور!")
T(B + "u7-01-weather.json", "نشرة الطقس", "home", "dad", "شوفوا نشرة الطقس! What's the weather like in Aqaba?",
  "It's sunny and hot!", ("☀️", "What's the weather like?"), "And in Ajloun it's rainy and cloudy. It isn't sunny.",
  ("شو يعني cloudy؟", "What does cloudy mean?"), ["غايم", "مشمس"], 0, "خلّينا نجهّز للطقس!")
T(B + "u7-02-story.json", "شمس قويّة", "road", "dad", "الشمس قويّة اليوم! It's hot.",
  "I'm hot! بشلح الجاكيت.", ("🧢", "Be prepared!"), "I've got my sun hat! جبتها معي.",
  ("شو منلبس لمّا It's sunny؟", "What do we wear when it's sunny?"), ["a sun hat", "a coat"], 0, "شاطرين! جاهزين لكل طقس.")
T(B + "u7-03-clothes.json", "محلّ الأواعي", "shop", "seller", "تفضّلوا! عنّا أواعي الشتا. Put on the coat!",
  "I'm wearing a new coat!", ("🧥", "I'm wearing..."), "And I'm wearing a hat! Take off the hat... صغيرة عليّ.",
  ("شو منلبس لمّا It's cold؟", "What do we wear when it's cold?"), ["a coat", "shorts"], 0, "بيليق عليكم!")
T(B + "u7-04-phonics.json", "وين الشوك؟", "home", "mom", "العشا جاهز! وين الشوك؟",
  "Here's a fork! صوت or.", ("🍴", "or · fork · ir · bird"), "And a bird on my shirt! صوت ir.",
  ("أيّ كلمة فيها or؟", "Which word has or?"), ["fork", "bird"], 0, "صحّة وهنا!")
T(B + "u8-01-home.json", "شقّة ستّي الجديدة", "street", "dad", "ستّكم انتقلت على شقّة جديدة! It's a flat.",
  "Where's Granny? She's in the kitchen!", ("🏢", "flat · kitchen · hall"), "And Grandad isn't in the hall. He's in the garden!",
  ("شو يعني flat؟", "What is a flat?"), ["شقّة", "بيت"], 0, "مبروك الشقّة يا ستّي!")
T(B + "u8-02-story.json", "الكنز المخبّى", "home", "dad", "خبّيت كنز بالبيت! دوّروا!",
  "Is it in the bedroom? No!", ("🗝️", "Is it in...?"), "It's in the kitchen! لقيناه!",
  ("كيف منسأل إذا بغرفة النوم؟", "How do we ask إذا بغرفة النوم؟"), ["Is it in the bedroom?", "What's this?"], 0, "شطّار!")
T(B + "u8-03-help.json", "نساعد ستّي", "home", "mom", "ستّكم تعبانة اليوم. Let's help Granny!",
  "Can I help you, Granny? I'm watering the plants!", ("🪴", "Can I help you?"), "Look! He's watering, and I'm tidying up!",
  ("شو يعني tidy up؟", "What does tidy up mean?"), ["رتّب", "العب"], 0, "الله يرضى عليكم!")
T(B + "u8-04-phonics.json", "خيمة بوادي رم", "road", "dad", "منام الليلة بخيمة بوادي رم!",
  "Look at the moon! صوت oo.", ("🌙", "oo · moon"), "And a book in the bedroom tent!",
  ("أيّ كلمة فيها oo؟", "Which word has oo?"), ["moon", "sun"], 0, "ليلة حلوة!")
T(B + "u9-01-club.json", "شو نلعب؟", "park", "dad", "وصلنا الحديقة! شو نلعب؟",
  "Let's play badminton!", ("🏸", "Let's... · What about...?"), "What about hide and seek? I enjoy it!",
  ("كيف منقترح؟", "How do we make a suggestion?"), ["Let's play badminton!", "I'm at the park."], 0, "يلّا نلعب الاثنين!")
T(B + "u9-02-festivals.json", "جارنا القارئ", "street", "dad", "جارنا أبو ماهر ما بيشوف، بس بيقرأ بإصابعه!",
  "Touch and read! هاي نقاط برايل.", ("⠿", "Braille · touch · read"), "One, two, three dots! بيقرأ قصّة لابنه.",
  ("شو يعني touch؟", "What does touch mean?"), ["المس", "شوف"], 0, "برايل بتفتح القراءة للكل!")
