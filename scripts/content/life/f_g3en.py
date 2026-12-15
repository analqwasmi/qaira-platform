"""«من حياتنا العملية»: Grade 3 English, terms 1 and 2. Arabic dialogue; the English of the lesson is spoken in English."""
from lib import T

A = "grade3-english-t1/"
B = "grade3-english-t2/"

T(A + "u0-01-school.json", "ترتيب المطبخ", "home", "mom", "ساعدوني نرتّب المطبخ!",
  "This is a cup, and these are spoons!", ("🥄", "this · these · that · those"), "And that is a big pan! وفوق الرفّ: those are plates.",
  ("للأشياء البعيدة الكثيرة منقول؟", "Far away and many: these or those?"), ["those", "these"], 0, "مطبخ مرتّب! Thank you!")
T(A + "u0-02-numbers.json", "عدّ الدرج", "home", "dad", "يلّا نعدّ الدرج لفوق!",
  "Eleven, twelve, thirteen...", ("🔢", "11 → 20"), "Nineteen, twenty! وصلنا!",
  ("شو يعني twenty؟", "What is twenty?"), ["20", "12"], 0, "رياضة وعدّ!")
T(A + "u1-01-routines.json", "منبّه بكرة", "home", "mom", "يلّا نضبط المنبّه لبكرة!",
  "I get up at six o'clock!", ("⏰", "I get up."), "Then I have breakfast and go to school!",
  ("شو يعني I get up؟", "What does I get up mean?"), ["بصحى", "بنام"], 0, "المنبّه جاهز!")
T(A + "u1-02-story.json", "بطاقة لماما", "home", "dad", "بكرة عيد ميلاد ماما! يلّا نعمل بطاقة.",
  "I've got paints and paintbrushes!", ("🖌️", "paintbrushes"), "Let's paint a colourful heart!",
  ("شو يعني paintbrushes؟", "What are paintbrushes?"), ["فراشي الرسم", "دفاتر"], 0, "ماما رح تنبسط كثير!", closer="dad")
T(A + "u1-03-times.json", "أوقات اليوم", "home", "dad", "In the morning شو منعمل؟",
  "In the morning I have breakfast.", ("🌅", "morning · evening"), "In the evening I read a story.",
  ("شو يعني evening؟", "What is evening?"), ["المسا", "الصبح"], 0, "يوم كامل!")
T(A + "u1-04-culture.json", "كعك الصبح", "shop", "seller", "صباح الخير! كعك سخن للفطور؟",
  "Yes, please! I have ka'ak and eggs for breakfast.", ("🥯", "breakfast"), "And I have cereal and milk!",
  ("شو يعني breakfast؟", "What is breakfast?"), ["فطور", "عشا"], 0, "فطور طيّب!")
T(A + "u2-01-clothes.json", "شو لابسين؟", "home", "mom", "What are you wearing today?",
  "I'm wearing jeans and a shirt.", ("👖", "I'm wearing..."), "I'm wearing a dress and boots.",
  ("شو يعني boots؟", "What are boots?"), ["جزمة", "قبّعة"], 0, "حلوين!")
T(A + "u2-02-story.json", "شنطة عجلون", "home", "mom", "بكرة رايحين على عجلون والجوّ بارد. جهّزوا الشنطة!",
  "I've got a scarf and a hat!", ("🧣", "a scarf"), "And my jeans and warm socks!",
  ("شو يعني scarf؟", "What is a scarf?"), ["شال", "جوارب"], 0, "شنطة جاهزة!")
T(A + "u2-03-things.json", "وين المفاتيح؟", "home", "dad", "Where are my keys?",
  "They're on the table! They're silver.", ("🔑", "keys"), "And your glasses are black!",
  ("شو يعني glasses؟", "What are glasses?"), ["نظّارات", "مفاتيح"], 0, "Thank you! يلّا نطلع.")
T(A + "u2-04-culture.json", "استعراض الاستقلال", "street", "dad", "Let's watch the parade!",
  "Look! Horses and drums!", ("🥁", "parade"), "And people are wearing red!",
  ("شو يعني parade؟", "What is a parade?"), ["استعراض", "مدرسة"], 0, "استعراض حلو!")
T(A + "u3-01-activities.json", "جيراننا النشيطين", "street", "dad", "شوفوا الجيران بالحارة! What's he doing?",
  "He's playing basketball!", ("🏀", "He's playing basketball."), "And she's roller skating!",
  ("شو يعني She's roller skating؟", "What does She's roller skating mean?"), ["هي عم تتزلّج بالعجلات", "هي عم تقرأ"], 0, "حارتنا نشيطة!")
T(A + "u3-02-story.json", "بابا عالتلفون", "home", "mom", "بابا اتّصل! بدّه يعرف شو برنامجكم.",
  "I do my homework at five o'clock!", ("🕔", "at five o'clock"), "And I read a story at six o'clock!",
  ("شو يعني at five o'clock؟", "What does at five o'clock mean?"), ["الساعة خمسة", "الساعة عشرة"], 0, "بابا جاي الساعة سبعة!")
T(A + "u3-03-week.json", "أسبوعي", "home", "mom", "شو بتعمل كل يوم؟",
  "On Monday I play football.", ("🗓️", "On Monday..."), "On Friday I visit Granny!",
  ("شو يعني On Friday؟", "What does On Friday mean?"), ["يوم الجمعة", "يوم الاثنين"], 0, "أسبوع مليان!")
T(A + "u3-04-culture.json", "طابة من الدكّانة", "shop", "seller", "هاي طابة رغبي جديدة عنّا!",
  "It isn't round. It's oval!", ("🏉", "oval"), "And this football is round!",
  ("شو يعني oval؟", "What does oval mean?"), ["بيضاوي", "مدوّر"], 0, "تفضّلوا، العبوا بأمان!")
T(A + "u4-01-jobs.json", "زيارة الإطفائيّة", "street", "dad", "شوفوا سيّارة الإطفاء! What do you want to be?",
  "I want to be a firefighter!", ("🚒", "a firefighter"), "And I want to be a nurse! بدّي أساعد الناس.",
  ("شو يعني firefighter؟", "What is a firefighter?"), ["إطفائي", "طيّار"], 0, "أحلامكم بتخدم الناس!")
T(A + "u4-02-story.json", "بيت جديد بالحارة", "street", "dad", "شوفوا! بيبنوا بيت جديد بالحارة.",
  "He's a builder! بيبني البيت.", ("👷", "He's a builder."), "And she's a police officer! بتنظّم السير.",
  ("للمرأة منقول...؟", "For a woman we say...?"), ["She's", "He's"], 0, "كل مهنة مهمّة!")
T(A + "u4-03-transport.json", "وصل الأكل", "street", "dad", "وصل الأكل! How does he come?",
  "By motorbike! بسرعة.", ("🏍️", "by motorbike"), "And Grandpa comes by bus!",
  ("شو يعني by motorbike؟", "What does by motorbike mean?"), ["بالموتور", "بالقارب"], 0, "صحتين!")
T(A + "u4-04-culture.json", "الباص تأخّر", "street", "dad", "الباص تأخّر اليوم! How do we go to school?",
  "Let's walk to school! المدرسة قريبة.", ("🚶", "walk to school"), "And Rami rides his bike to school!",
  ("شو يعني walk to school؟", "What does walk to school mean?"), ["نمشي للمدرسة", "نركب الباص"], 0, "وصلنا بالوقت!")
T(A + "u5-01-booster.json", "صاحب جديد", "park", "dad", "عندكم صاحب جديد بالحديقة! احكوله عن هواياتكم.",
  "My favourite hobby is football!", ("⚽", "favourite hobby"), "And my favourite hobby is reading!",
  ("شو يعني favourite؟", "What does favourite mean?"), ["المفضّل", "الصعب"], 0, "صرتوا صحاب!")
T(A + "u5-02-time.json", "كم الساعة؟", "home", "dad", "What time is it?",
  "It's seven o'clock!", ("🕖", "seven o'clock"), "Time for school!",
  ("شو يعني seven o'clock؟", "What is seven o'clock?"), ["الساعة سبعة", "الساعة عشرة"], 0, "يلّا بسرعة!")
T(A + "u5-03-seasons.json", "أعياد الميلاد", "class", "teacher", "When's your birthday? بأيّ شهر؟",
  "My birthday is in July. It's summer!", ("🎂", "July · summer"), "My birthday is in January. It's winter!",
  ("January بأيّ فصل؟", "January is in...?"), ["winter", "summer"], 0, "Happy birthday للكل!")
T(A + "u5-04-independence.json", "نزيّن الصفّ", "class", "teacher", "بكرة عيد الاستقلال! يلّا نزيّن الصفّ.",
  "I've got a flag! منعلّقه عالشبّاك.", ("🇯🇴", "a flag"), "And we sing for Jordan!",
  ("شو يعني flag؟", "What is a flag?"), ["علم", "شجرة"], 0, "Happy Independence Day!")
T(B + "u0-01-day.json", "رسالة لابن خالتي", "home", "mom", "ابن خالتكم ببريطانيا بدّه يعرف عن يوم السبت عندكم.",
  "On Saturday I get up at nine!", ("📱", "On Saturday..."), "And I have lunch with Granny!",
  ("شو يعني have lunch؟", "What does have lunch mean?"), ["نتغدّى", "ننام"], 0, "رسالة حلوة، بعتناها!")
T(B + "u5-01-farm.json", "كتاب المزرعة", "home", "mom", "قبل النوم، يلّا نقرأ كتاب المزرعة!",
  "It's a duck! Quack, quack!", ("🦆", "a duck"), "And it's a goat!",
  ("شو يعني goat؟", "What is a goat?"), ["عنزة", "بطّة"], 0, "تصبحوا على خير!")
T(B + "u5-02-story.json", "وين ابن عمّكم؟", "home", "mom", "وين ابن عمّكم سليم؟ Is he sleeping?",
  "No, he isn't! He's watering the flowers!", ("🌷", "Is he...? No, he isn't."), "And Uncle is washing the car!",
  ("Is he sleeping? شو الجواب؟", "Is he sleeping?"), ["No, he isn't.", "Yes, she is."], 0, "عيلة شغّيلة!")
T(B + "u5-03-jobs.json", "فيديو من المزرعة", "home", "mom", "سيدكم بعتلنا فيديو من المزرعة!",
  "Are they milking the cows? Yes, they are!", ("🐄", "Are they ...ing?"), "Are they feeding the hens? No, they aren't. They're collecting the eggs!",
  ("كيف منجاوب بلا؟", "How do we say لا، مش عم يعملوا هيك؟"), ["No, they aren't.", "Yes, they are."], 0, "سلّمولنا على سيدي!")
T(B + "u5-04-phonics.json", "عيد ميلاد ستّي", "home", "mom", "شو هالصوت الحلو؟",
  "We're singing! Happy birthday, Granny!", ("🎤", "singing"), "And this is a ring for Granny!",
  ("شو يعني singing؟", "What does singing mean?"), ["عم نغنّي", "عم نقفز"], 0, "الله يخلّيلنا ستّكم!")
T(B + "u6-01-adjectives.json", "الغسيل نشف؟", "home", "mom", "يلّا نلمّ الغسيل! Is it wet or dry?",
  "My T-shirt is dry and clean!", ("👕", "dry · clean"), "But my socks are wet!",
  ("شو يعني wet؟", "What does wet mean?"), ["مبلول", "ناشف"], 0, "منستنّاهم شوي!")
T(B + "u6-02-story.json", "القطعة الضايعة", "home", "dad", "ضاعت آخر قطعة بالبزل! What can we do?",
  "Let's look under the sofa!", ("🧩", "What can we do?"), "Here it is! لقيتها!",
  ("شو يعني What can we do؟", "What does What can we do mean?"), ["شو منقدر نعمل؟", "وين رحنا؟"], 0, "Well done, everyone!")
T(B + "u6-03-camping.json", "رحلة البحر الميّت", "class", "teacher", "بكرة رحلة البحر الميّت! Have you got sunscreen?",
  "Yes, I have!", ("🧴", "sunscreen"), "I haven't got a towel! بجيبها بكرة.",
  ("شو يعني sunscreen؟", "What is sunscreen?"), ["واقي شمس", "معجون أسنان"], 0, "رحلة ممتعة!")
T(B + "u6-04-phonics.json", "عالطريق للعقبة", "road", "dad", "قرّبنا عالعقبة! جاهزين للبحر؟",
  "Here are my flip flops!", ("🩴", "flip flops"), "And look at the big flag on the hill!",
  ("شو يعني flag؟", "What is a flag?"), ["علم", "شبشب"], 0, "يوم بحر حلو!")
T(B + "u7-01-furniture.json", "معرض الأثاث", "shop", "seller", "أهلاً! شو بدكم للبيت؟",
  "A bookcase, please! لكتبي.", ("📚", "a bookcase"), "And a mirror for my room!",
  ("شو يعني mirror؟", "What is a mirror?"), ["مراية", "خزانة"], 0, "تفضّلوا، التوصيل ببلاش!")
T(B + "u7-02-story.json", "نرتّب الألعاب", "home", "mom", "يلّا نرتّب الغرفة! Where's your teddy?",
  "It's under the bed!", ("🧸", "under the bed"), "And my pyjamas are on the bed!",
  ("شو يعني under؟", "What does under mean?"), ["تحت", "فوق"], 0, "غرفة مرتّبة!")
T(B + "u7-03-places.json", "مقاعد الصفّ", "class", "teacher", "مين قاعد جنب سامي؟ Who's next to Sami?",
  "Layan is next to me!", ("🪑", "next to"), "And the board is in front of us!",
  ("شو يعني next to؟", "What does next to mean?"), ["جنب", "ورا"], 0, "صفّنا مرتّب!")
T(B + "u7-04-phonics.json", "دكّانة الألعاب", "shop", "seller", "شو بدكم من الألعاب؟",
  "A black truck, please!", ("🛻", "a black truck"), "And a sheep and a chicken for my farm!",
  ("شو يعني truck؟", "What is a truck?"), ["شاحنة", "دجاجة"], 0, "تفضّلوا!")
T(B + "u8-01-wild.json", "مسابقة الرسم", "class", "teacher", "ارسموا حيوانكم المفضّل!",
  "I'm drawing an elephant!", ("🐘", "an elephant"), "And I'm drawing a kangaroo!",
  ("شو يعني kangaroo؟", "What is a kangaroo?"), ["كنغر", "فيل"], 0, "رسومات رائعة!")
T(B + "u8-02-story.json", "بالمسبح", "park", "dad", "مين بيعرف يسبح؟ Can you swim?",
  "Yes, I can! I can swim!", ("🏊", "I can swim."), "I can't swim. بس I can run fast!",
  ("شو يعني I can't swim؟", "What does I can't swim mean?"), ["ما بقدر أسبح", "بقدر أسبح"], 0, "منتعلّم السباحة بالصيف!")
T(B + "u8-03-food.json", "شو في بالثلّاجة؟", "home", "mom", "قبل السوق: Is there any milk?",
  "No, there isn't! لازم نشتري.", ("🥛", "Is there any milk?"), "Are there any grapes? Yes, there are!",
  ("Is there any milk? لو خالص، شو الجواب؟", "Is there any milk? (none)"), ["No, there isn't.", "Yes, there are."], 0, "يلّا عالسوبرماركت!")
T(B + "u8-04-phonics.json", "حوض الضفادع", "shop", "seller", "عنّا حوض فيه حيوانات صغيرة!",
  "Look! A green frog!", ("🐸", "a green frog"), "And a little crab!",
  ("شو يعني frog؟", "What is a frog?"), ["ضفدع", "سلطعون"], 0, "منتفرّج بس، وما منلمسهم!")
T(B + "u9-01-town.json", "مشاوير امبارح", "home", "dad", "وين كنتوا امبارح مع ماما؟",
  "I was at the post office! بعتنا رسالة لستّي.", ("📮", "post office"), "And I was at the chemist's!",
  ("شو يعني chemist's؟", "What is a chemist's?"), ["صيدليّة", "مخبز"], 0, "يوم مليان مشاوير!")
T(B + "u9-02-maps.json", "ضعنا شوي", "road", "dad", "ضعنا شوي! Let's look at the map.",
  "The hospital is in the west!", ("🧭", "in the west"), "And our hotel is in the north!",
  ("شو يعني north؟", "What does north mean?"), ["شمال", "جنوب"], 0, "لقينا الطريق!")
T(B + "u9-03-festivals.json", "ورشة الإسوارة", "class", "teacher", "اليوم ورشة! Let's make a bracelet.",
  "My bracelet is blue and green!", ("📿", "a bracelet"), "And I'm making a basket!",
  ("شو يعني workshop؟", "What is a workshop?"), ["ورشة", "بسطة"], 0, "فنّانين!")
