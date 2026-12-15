"""«من حياتنا العملية»: Grade 1 English, terms 1 and 2. Arabic dialogue; the English of the lesson is spoken in English."""
from lib import T

A = "grade1-english-t1/"
B = "grade1-english-t2/"

T(A + "u0-01-hello.json", "ضيفة من بريطانيا", "home", "mom", "إجت جارتنا الجديدة من بريطانيا. شو منقلّها بالإنجليزي؟",
  "Hello! Welcome!", ("👋", "Hello!"), "وبعدين منقول: Hi! يعني أهلاً.",
  ("شو منقول لمّا نسلّم بالإنجليزي؟", "How do we say أهلاً in English?"), ["Hello!", "Goodbye!"], 0, "برافو! صارت جارتنا مبسوطة.")
T(A + "u1-01-family.json", "صاحب جديد بالحديقة", "park", "dad", "في ولد بيحكي إنجليزي. اسألوه عن اسمه!",
  "What's your name?", ("🙂", "What's your name?"), "وأنا بقلّه: My name's Layan. I'm six.",
  ("كيف منسأل عن الاسم؟", "Which question asks for a name?"), ["What's your name?", "How old?"], 0, "صار عندكم صاحب جديد!")
T(A + "u1-02-story.json", "منساعد ماما", "home", "mom", "الضيوف جايين، والمطبخ مليان شغل!",
  "Can I help, Mum?", ("🙋", "Can I help?"), "وأنا كمان بقول: Can I help? وبحطّ الصحون.",
  ("كيف منعرض المساعدة بالإنجليزي؟", "How do we offer help?"), ["Can I help?", "Go away!"], 0, "Thank you! يعني شكراً يا حبايبي.")
T(A + "u1-03-phonics.json", "صيد الأصوات بالبيت", "home", "dad", "يلّا ندوّر على أشياء بتبلّش بصوت s أو d!",
  "Sun! s, s, sun!", ("☀️", "s · sun"), "وهاد Dad! d, d, dad!",
  ("أيّ كلمة بتبلّش بصوت s؟", "Which word starts with s?"), ["six", "dog"], 0, "صيّادين أصوات شاطرين!")
T(A + "u1-04-project.json", "مسرح الدمى", "home", "mom", "عملنا دمى أصابع للعيلة. يلّا نعرّف عليهم!",
  "This is my mum. This is my dad.", ("🧤", "This is my..."), "This is my brother! وهاد سامي.",
  ("كيف منقول هاي ماما؟", "How do we say هاي ماما؟"), ["This is my mum.", "This is my dad."], 0, "مسرحيّة حلوة كثير!")
T(A + "u2-01-bag.json", "شنطة أوّل يوم", "home", "mom", "يلّا نجهّز الشنطة لبكرة. شو فيها؟",
  "I've got a pen. I've got a ruler.", [("🖊️", "pen"), ("📏", "ruler")], "And I've got a book! وعندي ممحاية: eraser.",
  ("شو يعني ruler؟", "What is a ruler?"), ["مسطرة", "قلم"], 0, "الشنطة جاهزة!")
T(A + "u2-02-story.json", "وين الشنطة؟", "park", "dad", "ليان! وين شنطتك؟",
  "Oh no! نسيتها تحت الشجرة.", ("🎒", "Where's my bag?"), "Here it is! لقيتها!",
  ("كيف منسأل وين الشنطة؟", "How do we ask وين شنطتي؟"), ["Where's my bag?", "What's your name?"], 0, "دايماً منتذكّر أغراضنا.")
T(A + "u2-03-phonics.json", "ألوان العلبة", "home", "dad", "مين بيلاقي إشي بيبلّش بصوت p؟",
  "Pen! p, p, pen!", ("🖊️", "p · pen"), "وهاد Pink! وهاي Red: r, r, red!",
  ("أيّ كلمة بتبلّش بصوت p؟", "Which word starts with p?"), ["pencil", "book"], 0, "سمعكم حلو كثير!")
T(A + "u2-04-project.json", "دكّانة القرطاسية", "shop", "seller", "أهلاً! شو بدكم من القرطاسية؟",
  "A pencil case, please!", ("✏️", "pencil case"), "And a crayon and an eraser, please!",
  ("شو يعني crayon؟", "What is a crayon?"), ["ألوان شمع", "مسطرة"], 0, "تفضّلوا! Thank you!")
T(A + "u3-01-classroom.json", "جولة بالصفّ", "class", "teacher", "What's this? شو هاد؟",
  "It's a door!", ("🚪", "It's a door."), "And it's a window! وهاد whiteboard.",
  ("شو يعني window؟", "What is a window?"), ["شبّاك", "باب"], 0, "Well done! أحسنتم.")
T(A + "u3-02-story.json", "الأقلام وقعت", "class", "teacher", "Good morning, children!",
  "Good morning! أوه، الأقلام وقعت عالأرض!", ("🖍️", "on the floor"), "خلّينا نلمّها: The pens are on the desk now.",
  ("شو يعني floor؟", "What is the floor?"), ["الأرض", "الحيط"], 0, "Thank you! صفّنا مرتّب.")
T(A + "u3-03-phonics.json", "عدّ التدي بير", "home", "mom", "يلّا نعدّ الدببة: t, t, teddy!",
  "Ten teddies! t, t, ten!", ("🧸", "t · teddy"), "وهاي Mum: m, m, mum!",
  ("أيّ كلمة بتبلّش بصوت m؟", "Which word starts with m?"), ["mum", "ten"], 0, "عشرة دببة وصوت حلو!")
T(A + "u3-04-project.json", "علبة الأقلام", "class", "teacher", "عملنا علبة أقلام. وين القلم؟",
  "The pen is on the desk.", ("🖊️", "on the desk"), "And the bag is on the chair!",
  ("شو يعني desk؟", "What is a desk?"), ["طاولة", "كرسي"], 0, "Great job! شغل حلو.")
T(A + "u4-01-toys.json", "صندوق الألعاب", "home", "dad", "يلّا نرتّب الألعاب! What colour is it?",
  "It's a ball. It's blue!", ("⚽", "a blue ball"), "And it's a doll. It's pink!",
  ("شو يعني What colour is it؟", "What does What colour is it mean?"), ["شو لونه؟", "شو اسمه؟"], 0, "ترتّب الصندوق! برافو.")
T(A + "u4-02-story.json", "منتشارك الألعاب", "park", "dad", "صاحبكم ما معه لعبة. شو منعمل؟",
  "Let's share! بنلعب مع بعض.", ("🤝", "Let's share!"), "What's your favourite toy? My favourite toy is a kite!",
  ("شو يعني Let's share؟", "What does Let's share mean?"), ["خلّينا نتشارك", "خلّينا نروح"], 0, "المشاركة بتفرّح الكل!")
T(A + "u4-03-phonics.json", "لعبة تركيب الكلمات", "home", "mom", "معي ثلاث بطاقات: c, a, t.",
  "Cat! قطّة!", ("🐱", "c-a-t"), "وأنا معي r, e, d: Red!",
  ("c-a-t شو بتصير؟", "c-a-t makes..."), ["cat", "red"], 0, "صرتوا بتقرأوا كلمات!")
T(A + "u4-04-project.json", "بيع الألعاب القديمة", "street", "dad", "منعمل بسطة ألعاب قديمة للخير.",
  "A red car! A big robot!", [("🚗", "car"), ("🤖", "robot")], "And a yoyo and a train!",
  ("شو يعني robot؟", "What is a robot?"), ["إنسان آلي", "قطار"], 0, "جمعنا مصاري للخير!")
T(A + "u5-01-days.json", "روزنامة الأسبوع", "home", "mom", "يلّا نكتب أيّام الأسبوع عالروزنامة!",
  "Sunday، Monday، Tuesday...", ("🗓️", "Days of the week"), "Wednesday، Thursday، Friday، Saturday!",
  ("شو يعني Friday؟", "What is Friday?"), ["الجمعة", "الأحد"], 0, "سبع أيّام، وكل يوم إله اسم!")

T(B + "u0-01-welcome.json", "عرّفنا على أختك", "park", "dad", "صاحبك أجا. عرّفه على أختك!",
  "This is my sister. Her name's Layan.", ("👧", "This is my sister."), "Hello! وهاد أخوي: This is my brother.",
  ("كيف منقول هاي أختي؟", "How do we say هاي أختي؟"), ["This is my sister.", "This is my dad."], 0, "صاروا كلهم أصحاب!")
T(B + "u5-01-body.json", "تمارين الصبح", "home", "dad", "يلّا تمارين الصبح! Touch your head!",
  "This is my head!", ("🙆", "head · arms · legs"), "And these are my arms! وهدول legs.",
  ("شو يعني legs؟", "What are legs?"), ["إجرين", "إيدين"], 0, "صحّة وعافية!")
T(B + "u5-02-story.json", "قطار الملاهي", "park", "dad", "Look! A funny train!",
  "It's got big red faces!", ("🚂", "a funny train"), "يلّا نركب! It's fun!",
  ("شو يعني funny؟", "What does funny mean?"), ["مضحك", "كبير"], 0, "أحلى رحلة!")
T(B + "u5-03-phonics.json", "صيد الحروف بالحديقة", "park", "dad", "مين بيلاقي إشي بيبلّش بصوت h؟",
  "Hat! h, h, hat!", ("🎩", "h · hat"), "وهاد Lion بالصورة: l, l, lion!",
  ("أيّ كلمة بتبلّش بصوت l؟", "Which word starts with l?"), ["lion", "hat"], 0, "صيّادين شاطرين!")
T(B + "u5-04-project.json", "رسمنا صاحب مضحك", "home", "mom", "يلّا نرسم صاحب مضحك!",
  "Big head! Long arms!", ("🎨", "head · face · hair"), "And funny hair! وعيون كبار.",
  ("شو يعني face؟", "What is a face?"), ["وجه", "شعر"], 0, "صاحب مضحك كثير!")
T(B + "u6-01-clothes.json", "وين جاكيتي؟", "home", "mom", "بدنا نطلع، والجو برد!",
  "Where's my jacket?", ("🧥", "Where's my jacket?"), "Here it is! And my jumper!",
  ("شو يعني jumper؟", "What is a jumper?"), ["كنزة", "تنّورة"], 0, "يلّا، لبسنا ودفينا!")
T(B + "u6-02-story.json", "قبل الحفلة", "class", "teacher", "Get ready for the show! Be on time!",
  "Where's my blue jacket?", ("🧥", "blue jacket"), "It's here, on the chair!",
  ("شو يعني Be on time؟", "What does Be on time mean?"), ["خلّيك عالوقت", "تأخّر"], 0, "العرض بلّش، وكلنا جاهزين!")
T(B + "u6-03-phonics.json", "صيد الحروف بالخزانة", "home", "mom", "مين بيلاقي إشي بيبلّش بصوت j؟",
  "Jacket! j, j, jacket!", ("🧥", "j · jacket"), "And jeans! وهاي umbrella: u, u, umbrella!",
  ("أيّ كلمة بتبلّش بصوت j؟", "Which word starts with j?"), ["jeans", "umbrella"], 0, "خزانة مليانة أصوات!")
T(B + "u6-04-project.json", "عرض الأزياء", "home", "dad", "يلّا عرض أزياء بالصالون!",
  "I'm wearing a blue T-shirt!", ("👕", "I'm wearing..."), "I'm wearing a red dress!",
  ("شو يعني I'm wearing؟", "What does I'm wearing mean?"), ["أنا لابس", "أنا بحبّ"], 0, "أحلى عارضين!")
T(B + "u7-01-animals.json", "حديقة الحيوانات", "park", "dad", "وصلنا حديقة الحيوانات! Look!",
  "They're tigers!", ("🐯", "tigers"), "And it's a giraffe! طويلة كثير!",
  ("شو يعني monkey؟", "What is a monkey?"), ["قرد", "نمر"], 0, "يوم حلو مع الحيوانات!")
T(B + "u7-02-story.json", "الأفعى الطويلة", "park", "dad", "شوفوا هناك! What's that?",
  "A long green snake!", ("🐍", "a long green snake"), "And they're frogs! صغار وخضر.",
  ("شو يعني long؟", "What does long mean?"), ["طويل", "قصير"], 0, "مغامرة حلوة!")
T(B + "u7-03-phonics.json", "صندوق الثعلب", "home", "mom", "شو بالصندوق؟ Box!",
  "A fox in a box!", ("🦊", "x · fox · box"), "وهاد zebra: z, z, zebra!",
  ("أيّ كلمة بتخلص بصوت x؟", "Which word ends with x?"), ["fox", "zebra"], 0, "خلّصنا كل الحروف!")
T(B + "u7-04-project.json", "حفلة الأقنعة", "class", "teacher", "لابسين أقنعة! What are you?",
  "I'm a tiger!", ("🎭", "I'm a..."), "I'm a monkey! I'm a frog!",
  ("شو يعني frog؟", "What is a frog?"), ["ضفدع", "سحلية"], 0, "حفلة حلوة كثير!")
T(B + "u8-01-food.json", "عصير الليمون", "home", "mom", "حرّ اليوم! مين بدّه lemonade؟",
  "I like lemonade!", ("🍋", "lemonade"), "And I like apples and cakes!",
  ("كيف منقول بحبّ التفّاح؟", "How do we say بحبّ التفّاح؟"), ["I like apples.", "I like cakes."], 0, "صحّة وهنا!")
T(B + "u8-02-story.json", "حفلة بالحديقة", "park", "dad", "حفلة بالحديقة! شو جبنا؟",
  "Carrots and grapes!", [("🥕", "carrots"), ("🍇", "grapes")], "And juice and sweets!",
  ("شو يعني grapes؟", "What are grapes?"), ["عنب", "جزر"], 0, "أحلى حفلة!")
T(B + "u8-03-phonics.json", "مطبخ الكلمات", "home", "mom", "شو هاي؟ p, a, n.",
  "Pan! مقلاية!", ("🍳", "p-a-n"), "و h, e, n: Hen! جاجة!",
  ("h-e-n شو بتصير؟", "h-e-n makes..."), ["hen", "pan"], 0, "طبخنا كلمات طيّبة!")
T(B + "u8-04-project.json", "صحن الأكل", "home", "dad", "يلّا نعبّي صحن الغدا!",
  "I like grapes!", ("🍽️", "I like..."), "I don't like sweets كثير، بس بحبّ apples.",
  ("شو يعني I don't like؟", "What does I don't like mean?"), ["ما بحبّ", "بحبّ"], 0, "صحن صحّي وطيّب!")
T(B + "u9-01-signs.json", "عالطريق", "street", "dad", "بدنا نقطع الشارع. شو منعمل؟",
  "Stop! Look left and right.", ("🛑", "Stop!"), "Wait for the green light!",
  ("شو يعني Stop؟", "What does Stop mean?"), ["قِف", "اركض"], 0, "قطعنا بأمان!")
