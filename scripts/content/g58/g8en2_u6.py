"""Grade 8 English (Jordan High Note), semester 2 · Unit 6 «The arts around us» (Student's Book pp 4–15).
1A Vocabulary and grammar: «Extreme arts!», the arts and jobs in the arts, comparative and superlative adjectives, (not) as … as.
2A Reading and vocabulary: the Amman International Book Fair, understanding new words, opinion adjectives.
3A Vocabulary: literature, types of books, parts of a book.
4A Grammar: too, (not) enough, qualities of an author.
5A Listening and vocabulary: an interview with a mural artist, meanings of get.
6A Speaking: making, accepting and refusing suggestions.
7A Writing: a book review.
Life Skills: how to work in a team on school projects (pp 14–15)."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from en import *
from sci import LEVELS, DEF

B = Book(8, "english", 2, lang="en")
B.unit(6, "The arts around us")

# ------------------------------------------------------------------------------------------------ 1A
L = B.lesson(1, "u6-01-arts-comparatives", "Vocabulary and Grammar: the arts, comparatives and superlatives", "4–5",
             "«Extreme arts!»: the biggest, the most interesting and the best artworks in the class art exhibition; Dana's painting of a Jordanian landscape is the biggest artwork, but it isn't as big as real life, it's also the most interesting, with trees and beautiful mountains in the background; Amal's photograph is the most colourful artwork: she planted a flower, took pictures every few days and edited the photos into one picture (some art is better when you know how it was made); the writer and Eman made sculptures of a human head, Eman's is more beautiful, as big as a real woman's head, with closed eyes, the best artwork in the class; "
             "the arts and people: film (actor/actress, scriptwriter, director), folk dance (choreographer, folk dancer), literature (author, writer, poet), music (composer, musician), painting (painter), photography (photographer), sculpture (sculptor), theatre (actor/actress, director); comparatives and superlatives: one syllable cold/colder/the coldest, ending in -e wide/wider/the widest, vowel + consonant hot/hotter/the hottest, two syllables ending in -y tidy/tidier/the tidiest, two or more syllables interesting/more interesting/the most interesting, irregular good/better/the best, bad/worse/the worst; rules: -er/-est with one-syllable adjectives, more/the most before adjectives with two or more syllables, than after comparatives; "
             "practice (better than, scarier than, smaller than); Watch Out!: (not) as … as (Her painting isn't as big as a real train; Photography isn't as difficult as painting; Paintings aren't as good as sculptures).",
             ["Names the arts and the people who work in them", "Forms comparatives and superlatives, including irregular ones", "Compares two things with (not) as … as"])
L.big("أكبرُ لوحة، وأجملُ منحوتة، وأكثرُ صورةٍ ملوّنة! في معرضِ الصفّ نقارنُ الأعمالَ الفنّيّة بالإنجليزيّة.", None, emoji="🎨")
L.trial("Try first:", [QC("Eman's sculpture is ___ than mine.", ["more beautiful", "beautifuller", "the most beautiful"], 0)])
L.film("Extreme arts!", [
    H("الفصلُ الثاني يبدأُ بالوحدة السادسة: الفنونُ من حولنا.", "The arts around us", kick="Unit 6", sub="Extreme arts!"),
    EPAGE("مقالٌ عن معرضِ الفنّ في الصفّ. نبدأُ بلوحةِ دانا وصورةِ أمل.",
          ["Dana's painting of a Jordanian landscape is the biggest artwork in the exhibition, but it isn't as big as real life!", "It's also the most interesting. There are a lot of trees and beautiful mountains in the background.", "Amal's photograph is the most colourful artwork. She planted a flower and took pictures of it every few days to see how it changed.", "Then she edited the photos into one picture. Some art is better when you know how it was made."],
          title="Extreme arts!", hl=["the biggest", "isn't as big as", "the most interesting", "the most colourful", "better"],
          stop=QC("What did Amal create?", ["a photograph", "a sculpture", "a painting"], 0)),
    EPAGE("والمنحوتات: الكاتبُ وإيمان نحتا رأساً بشريّاً.",
          ["I made a sculpture of a human head and so did Eman.", "Her sculpture is more beautiful than mine. It's as big as a real woman's head, and her eyes are closed.", "I think it's the best artwork in our class."],
          title="Eman's sculpture", hl=["more beautiful than", "as big as", "the best"],
          stop=QC("Whose artwork is the best, in the writer's opinion?", ["Eman's", "Dana's", "Amal's"], 0)),
    SP("الفنونُ والعاملون فيها.",
       ("The arts", ["film", "folk dance", "literature", "music", "painting · photography", "sculpture · theatre"]),
       ("People", ["actor/actress, scriptwriter, director", "choreographer, folk dancer", "author, writer, poet", "composer, musician", "painter · photographer", "sculptor · actor/actress, director"]), title="The arts · People",
       stop=QC("A person who writes music is a …", ["composer", "poet", "sculptor"], 0)),
    WORDS("خمسُ مهنٍ جديدة.",
          [("🎬", "scriptwriter", "كاتبُ سيناريو"), ("💃", "choreographer", "مصمّمُ رقصات"), ("📜", "poet", "شاعر"), ("🎼", "composer", "ملحّن"), ("🎭", "director", "مخرج"), ("🗿", "sculptor", "نحّات")], title="Jobs in the arts"),
    SP("المقارنةُ والتفضيل: الصفاتُ القصيرة.",
       ("one syllable", ["cold → colder (than) → the coldest", "wide → wider → the widest (ends in -e)", "hot → hotter → the hottest (vowel + consonant)"]),
       ("two syllables, -y", ["tidy → tidier (than) → the tidiest", "scary → scarier → the scariest", "funny → funnier → the funniest"]), title="-er / -est",
       stop=QC("big → ?", ["bigger, the biggest", "biger, the bigest", "more big, the most big"], 0)),
    SP("الصفاتُ الطويلة، والشاذّة.",
       ("two or more syllables", ["interesting → more interesting (than)", "→ the most interesting", "beautiful → more beautiful → the most beautiful"]),
       ("irregular", ["good → better (than) → the best", "bad → worse (than) → the worst"]), title="more / the most · irregular",
       stop=QC("Which two adjectives are irregular?", ["good and bad", "cold and hot", "tidy and wide"], 0)),
    LEVELS("ثلاثُ قواعد.",
           [("-er/-est → one-syllable adjectives", "1️⃣"), ("more/the most → before adjectives with two or more syllables", "2️⃣"), ("than → after comparatives", "3️⃣")]),
    SL("Watch Out! نقارنُ شيئين أيضاً بـ (not) as … as.",
       ["Her painting isn't as big as a real train.", "It's as big as a real woman's head.", "Painting is more difficult than photography. → Photography isn't as difficult as painting.", "Sculptures are better than paintings. → Paintings aren't as good as sculptures."], title="(not) as … as",
       stop=QC("Paintings ___ sculptures.", ["aren't as good as", "aren't as better as", "isn't as good than"], 0)),
])
L.life("معرضُ المدرسة", [
    S("class", "girl", "Look at this sculpture! It's bigger than my painting.", card=("🗿", "bigger than")),
    S("class", "boy", "But your painting is more colourful. It's the most colourful in the exhibition!", card=("🌈", "the most colourful")),
    S("class", "girl", "Thanks! I'm not as good as Dana at painting, but I'm a better photographer.", p="girl:happy", card=("📷", "not as good as · better")),
    S("class", "teacher", "All your artworks are wonderful. Who wants to be a sculptor one day?", stop=QC("A sculptor makes …", ["sculptures", "films", "poems"], 0)),
    CAREER("teacher", "مين بيكتب الخطّ العربي الجميل؟ الخطّاط: His calligraphy is the most beautiful artwork here.", "calligraphy", "الخطّاط"),
])
L.level(1, [
    QM("Match the art and the person.", [("music", "composer"), ("folk dance", "choreographer"), ("literature", "poet"), ("sculpture", "sculptor"), ("film", "scriptwriter"), ("photography", "photographer")]),
    QBINS("How do we make the comparative?", [("-er", ""), ("-ier", ""), ("more", ""), ("irregular", "")], [("cold", 0), ("wide", 0), ("hot", 0), ("small", 0), ("tidy", 1), ("scary", 1), ("funny", 1), ("interesting", 2), ("beautiful", 2), ("colourful", 2), ("good", 3), ("bad", 3)]),
])
L.level(2, [
    "Complete with the comparative form. Add than if necessary.",
    QF("Complete:", "You're ___ me at photography. (good)", ["better than", "gooder than", "the best"], 0),
    QF("Complete:", "The last book in the series was ___ the first one. (scary)", ["scarier than", "more scary", "scaryer than"], 0),
    QF("Complete:", "This painting of the elephant is ___ a real elephant. (small)", ["smaller than", "more small than", "the smallest"], 0),
    QF("Complete:", "Dana's painting is ___ artwork in the exhibition. (big)", ["the biggest", "the bigest", "bigger"], 0),
    QF("Complete:", "This was ___ film of the year. (bad)", ["the worst", "the baddest", "worse"], 0),
    "Rewrite with (not) as … as.",
    QC("Painting is more difficult than photography. → Photography …", ["isn't as difficult as painting.", "is as difficult as painting.", "isn't as difficult than painting."], 0),
    QC("Sculptures are better than paintings. → Paintings …", ["aren't as good as sculptures.", "are as good as sculptures.", "aren't as better as sculptures."], 0),
    QTF("Dana's painting is as big as real life.", False),
])
L.level(3, [
    QWRITE("Compare three artworks or arts you know (a painting, a song, a film …). Use comparatives, superlatives and (not) as … as.", ["a comparative", "a superlative", "(not) as … as"], min=35,
           checks=[("comparative", r"\b(\w+er than|more \w+ than|better than|worse than)\b"), ("superlative", r"\b(the \w+est|the most|the best|the worst)\b"), ("as … as", r"\bas \w+ as\b")],
           model="I love the mosaics in Madaba. They are older than the paintings in our school and more colourful. The most beautiful one is the map of the Holy Land. Photos of it are nice, but they aren't as good as the real mosaic."),
])
L.quiz([QC("good → better → …", ["the best", "the goodest", "the better"], 0), QC("A person who directs a film is a …", ["director", "poet", "composer"], 0), QC("Her painting ___ as big as a real train.", ["isn't", "aren't", "not"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 2A
L = B.lesson(2, "u6-02-reading-book-fair", "Reading and Vocabulary: the Amman International Book Fair", "6–7",
             "Cultural festivals in Jordan and abroad; «A brief guide to: Amman International Book Fair: a place of books and culture since 2000»: a renowned event visited from across the world, organised by the Jordan Publishers Union with the Ministry of Culture, usually at the Jordan International Exhibition Centre, capacity for exhibits from around 4,000 publishers, around 150,000 people have visited the two-week event in recent years; a prestigious event showing how important publishing is to the country, how it can improve society and making an international audience aware of Jordan's achievements; visitors learn about books and culture of around 20 other countries (Saudi Arabia, Morocco, the USA, Canada, Italy, China, India); Arabic and international books on many subjects, children's books and poetry, previous exhibitions on Islamic writing and works of art; children's events: storytelling and classes in calligraphy; the Fair remembers the Jordanian poet Mustafa Wahbi Al Tal, whose legacy is poetry Jordanians still enjoy around 120 years after he was born; "
             "comments: Matilda volunteered (awesome experience), Fred saves up to buy a ticket every year (brilliant books), Habib found it very interesting but too crowded, Ali: you queue a lot but it doesn't have to be boring, so many fascinating people; Active Reading: understanding new words (read the whole sentence, decide if it's a verb, noun or adjective, use the context): renowned = well-known, capacity = the largest number of people who can be in the audience, prestigious = people respect it, legacy = how it affects people or events in the future; opinion adjectives: awesome, brilliant (very good), boring, crowded, fascinating (very interesting); a report about volunteers at Chapter Fest (true/false with your teacher); reflect: is volunteering at a book festival a good idea?",
             ["Completes notes about the Amman International Book Fair", "Guesses new words from context", "Uses opinion adjectives: awesome, brilliant, boring, crowded, fascinating"])
L.big("معرضُ عمّان الدوليّ للكتاب: آلافُ الناشرين، ومئةٌ وخمسونَ ألفَ زائر، وورشُ خطٍّ عربيٍّ للأطفال. نقرأُ دليلاً عنه ونتعلّمُ كيف نفهمُ الكلمةَ الجديدةَ من سياقها.", "amman-library", emoji="📚")
L.trial("Try first:", [QC("A «renowned» event is …", ["well-known", "wealthy", "small"], 0)])
L.film("A brief guide to the Book Fair", [
    H("درسُ قراءة: معرضُ عمّان الدوليّ للكتاب، منذ عام 2000.", "Amman International Book Fair", kick="Lesson 2A", sub="Reading and Vocabulary"),
    EPAGE("الفقرةُ الأولى: من ينظّمُه، وأين، وكم زائراً.",
          ["The Amman International Book Fair is a renowned event which people visit from across the world.", "The event is organised by the Jordan Publishers Union with the Ministry of Culture and usually takes place at the Jordan International Exhibition Centre.", "The Centre has the capacity to have exhibits from around 4,000 publishers and around 150,000 people have visited the two-week event in recent years."],
          title="The facts", hl=["renowned", "Jordan International Exhibition Centre", "capacity", "150,000", "two-week"],
          stop=QC("How long does the Book Fair last for?", ["around 14 days", "ten days", "a week"], 0)),
    EPAGE("الفقرةُ الثانية: لماذا هو مهمّ.",
          ["The prestigious event shows how important the publishing industry is to the country and how it can help improve society.", "It makes an international audience aware of Jordan's achievements in publishing.", "Visitors learn about the books and culture of around 20 other countries: Saudi Arabia, Morocco, the USA, Canada, Italy, China and India."],
          title="Books and culture", hl=["prestigious", "around 20 other countries"],
          stop=QC("What can you learn about at the Book Fair?", ["both books from other countries and culture", "only Jordanian books", "only sport"], 0)),
    EPAGE("ماذا تجدُ هناك، ومن يتذكّرُ المعرض.",
          ["You can see Arabic and international books on many subjects, including children's books and poetry.", "There are also events for children such as storytelling and classes in calligraphy.", "The Fair also remembers the Jordanian poet Mustafa Wahbi Al Tal, whose legacy is the beautiful poetry that Jordanians still enjoy today, around 120 years after he was born."],
          title="At the Fair", hl=["storytelling", "calligraphy", "Mustafa Wahbi Al Tal", "legacy"],
          stop=QC("Who was Mustafa Wahbi Al Tal?", ["a famous Jordanian poet", "a famous publisher", "the man who started the Fair"], 0)),
    LEVELS("Active Reading: كيف تفهمُ كلمةً جديدة؟",
           [("Read the whole sentence with the new word.", "1️⃣"), ("Decide if it's a verb, a noun or an adjective.", "2️⃣"), ("Read the sentences around it and use the context.", "3️⃣")]),
    WORDS("الكلماتُ التي تحتها خطّ، ومعانيها من السياق.",
          [("🌟", "renowned", "مشهور: well-known"), ("🏟️", "capacity", "السَّعة: the largest number of people who can be in the audience"), ("🏅", "prestigious", "مرموق: people respect it"), ("📜", "legacy", "الإرث: how it affects people or events in the future")], title="New words",
          stop=QC("If people respect something, it's …", ["prestigious", "crowded", "boring"], 0)),
    CHAT("تعليقاتُ الزوّار، وفيها صفاتُ رأي.",
         [("👩", "Matilda: I volunteered at a book fair last year. It was an awesome experience.", False), ("👦", "Fred: There are so many brilliant books to buy. I save up to buy a ticket every year!", True), ("🧑", "Habib: It was very interesting, but too crowded.", False), ("👨", "Ali: You queue a lot, but it doesn't have to be boring. There are so many fascinating people to talk to.", True)], title="Comments"),
    SP("صفاتُ الرأي.",
       ("very good / very interesting", ["awesome = very good", "brilliant = very good", "fascinating = very interesting"]),
       ("other adjectives", ["boring = the opposite of interesting", "crowded = a lot of people in one place"]), title="Opinion adjectives",
       stop=QC("I couldn't get on the bus because it was too …", ["crowded", "brilliant", "awesome"], 0)),
    SL("الاستماع: تقريرٌ عن المتطوّعين في مهرجان Chapter Fest. نسمعُه مع المعلّم ونحكمُ صح أم خطأ على أربعِ جمل: عددُ المتطوّعين، متى يبدؤون، هل يحتاجون خبرة، ومتى ينتهون.",
       ["Over 1,000 people volunteer to work at Chapter Fest.", "Volunteers usually start work on the first day of the festival.", "Volunteers don't need experience in this kind of work.", "Volunteers finish working when the festival ends."], title="Volunteers at a book festival (6.3)"),
])
L.life("نروح عالمعرض؟", [
    S("home", "boy", "Mum, can we go to the Amman International Book Fair this week?", card=("📚", "Book Fair")),
    S("home", "mom", "Of course! It's a renowned event. Last year it was a bit crowded, though.", card=("👥", "crowded")),
    S("home", "boy", "I don't mind. There's a calligraphy class for children. It sounds fascinating!", p="boy:happy", card=("✒️", "fascinating")),
    S("home", "mom", "And I want to buy some poetry by Mustafa Wahbi Al Tal.", stop=QC("A «fascinating» class is …", ["very interesting", "very boring", "very crowded"], 0)),
    CAREER("mom", "مين بيعمل الكتب وبيعرضها بالمعرض؟ الناشر: Around 4,000 publishers have exhibits at the Fair.", "qalam-pens", "الناشر", set="home"),
])
L.level(1, [
    QM("Match the word and its meaning.", [("renowned", "well-known"), ("capacity", "the largest number of people who can be in the audience"), ("prestigious", "people respect it"), ("legacy", "how it affects people in the future")]),
    QBINS("Positive or negative?", [("Positive", "😊"), ("Negative", "😕")], [("awesome", 0), ("brilliant", 0), ("fascinating", 0), ("boring", 1), ("crowded", 1)]),
])
L.level(2, [
    "Complete the notes about the Book Fair.",
    QF("Complete:", "Year it started: ___", ["2000", "1920", "2020"], 0),
    QF("Complete:", "Where it takes place: the ___, Amman", ["Jordan International Exhibition Centre", "Jordan Museum", "Roman Theatre"], 0),
    QF("Complete:", "Number of visitors: around ___", ["150,000", "4,000", "20"], 0),
    QF("Complete:", "Children's events: storytelling and classes in ___", ["calligraphy", "football", "cooking"], 0),
    "Complete with an adjective.",
    QF("Complete:", "The documentary was ___. I couldn't stop watching it!", ["brilliant", "boring", "crowded"], 0),
    QF("Complete:", "I tried to read that book, but I fell asleep. It was really ___.", ["boring", "awesome", "fascinating"], 0),
    QTF("Around 20 other countries take part in the Fair.", True),
    QTF("The Fair is organised by the Ministry of Education alone.", False),
])
L.level(3, [
    QWRITE("Do you think volunteering at a book festival is a good idea? Say why or why not.", ["your opinion", "a reason", "an opinion adjective"], min=30,
           checks=[("opinion", r"\b(I think|In my opinion|I don't think)\b"), ("because", r"\bbecause\b"), ("an adjective", r"\b(awesome|brilliant|fascinating|boring|crowded|interesting)\b")],
           model="I think volunteering at a book festival is a brilliant idea because you meet fascinating people and you learn about books from other countries. It can be tiring because the halls are crowded, but it's a great experience."),
])
L.quiz([QC("The Fair usually takes place at …", ["the Jordan International Exhibition Centre", "the Roman Theatre", "Aqaba"], 0), QC("«Legacy» is about …", ["the future", "the past", "money"], 0), QC("An adjective for «a lot of people in one place»:", ["crowded", "brilliant", "boring"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 3A
L = B.lesson(3, "u6-03-literature", "Vocabulary: literature", "8",
             "Types of literature: biography, comedy, detective fiction, graphic novel, science fiction, mystery, magazine, non-fiction, novel, thriller (I really like science fiction. It's my favourite type of book.); four people talking about books they read (what type each read, with your teacher); parts of a book and people: reader (the person who reads a book), plot (the story of a book), chapter (a part of a book), character (a person in a book), setting (where the story happens), author (the person who writes a book), illustrator (the person who draws pictures for a book), ending (the way that a book finishes); discuss the book with the funniest/scariest character, the most disappointing ending, the most predictable plot, the most original plot; describe the plot of a book without its title and your partner guesses.",
             ["Names ten types of book", "Defines eight words about books", "Describes a plot so a partner can guess the book"])
L.big("روايةٌ بوليسيّة أم خيالٌ علميّ أم قصّةٌ مصوّرة؟ ومن المؤلّفُ ومن الرسّام؟ كلماتٌ نحتاجُها لنتحدّثَ عن الكتب.", None, emoji="📖")
L.trial("Try first:", [QC("The person who draws pictures for a book is the …", ["illustrator", "reader", "author"], 0)])
L.film("Types of books", [
    H("درسُ مفردات: الأدب وأنواعُ الكتب.", "Literature", kick="Lesson 3A", sub="Vocabulary"),
    WORDS("أنواعُ الكتب، الجزءُ الأوّل.",
          [("👤", "biography", "سيرةٌ ذاتيّة"), ("😂", "comedy", "كوميديا"), ("🕵️", "detective fiction", "قصصٌ بوليسيّة"), ("💬", "graphic novel", "روايةٌ مصوّرة"), ("🚀", "science fiction", "خيالٌ علميّ")], title="Types of books 1"),
    WORDS("أنواعُ الكتب، الجزءُ الثاني.",
          [("❓", "mystery", "غموض"), ("📰", "magazine", "مجلّة"), ("📘", "non-fiction", "كتبٌ واقعيّة غير قصصيّة"), ("📗", "novel", "رواية"), ("😱", "thriller", "قصّةُ تشويقٍ وإثارة")], title="Types of books 2",
          stop=QC("A book about the life of a real person is a …", ["biography", "thriller", "comedy"], 0)),
    DEF("أجزاءُ الكتاب. أوّلاً: الحبكة.", "الحبكة", "plot", "the story of a book"),
    SP("ثمانيةُ تعريفات.",
       ("people", ["reader: the person who reads a book", "author: the person who writes a book", "illustrator: the person who draws pictures for a book", "character: a person in a book"]),
       ("the book", ["plot: the story of a book", "chapter: a part of a book", "setting: where the story happens", "ending: the way that a book finishes"]), title="Literature words",
       stop=QC("Where the story happens is the …", ["setting", "ending", "chapter"], 0)),
    SL("الاستماع: أربعةُ أشخاصٍ يتحدّثون عن كتبٍ قرؤوها. نسمعُهم مع المعلّم ونعرفُ نوعَ كتابِ كلٍّ منهم.", ["Person 1 → ?", "Person 2 → ?", "Person 3 → ?", "Person 4 → ?"], title="Four readers (6.4)"),
    SL("أكملْ بأسماءِ كتبٍ تعرفُها، ثمّ ناقشْ زميلَك.",
       ["The book with the funniest character is …", "The book with the scariest character is …", "The book with the most disappointing ending is …", "The book with the most predictable plot is …", "The book with the most original plot is …"], title="Talk about books"),
])
L.life("خمّن الكتاب", [
    S("class", "girl", "Guess my book! The setting is a desert island. The main character is a boy.", card=("🏝️", "setting · character")),
    S("class", "girl", "The plot is exciting and the ending is happy. The illustrator's pictures are beautiful.", card=("🎨", "plot · ending · illustrator")),
    S("class", "boy", "Is it a novel or a graphic novel?", card=("📗", "novel?")),
    S("class", "girl", "It's a novel. There are twelve chapters.", stop=QC("A «chapter» is …", ["a part of a book", "a person in a book", "the end of a book"], 0)),
    CAREER("teacher", "مين بيرسم صور الكتب؟ الرسّام: The illustrator draws the pictures for the book.", "monet-sunrise", "الرسّام"),
])
L.level(1, [
    QM("Match the word and the definition.", [("reader", "the person who reads a book"), ("plot", "the story of a book"), ("chapter", "a part of a book"), ("character", "a person in a book"), ("setting", "where the story happens"), ("author", "the person who writes a book"), ("illustrator", "the person who draws pictures"), ("ending", "the way that a book finishes")]),
    QBINS("Fiction or non-fiction?", [("Fiction (a made-up story)", "🦄"), ("Non-fiction (real facts)", "📊")], [("science fiction", 0), ("detective fiction", 0), ("thriller", 0), ("mystery", 0), ("biography", 1), ("a book about volcanoes", 1)]),
])
L.level(2, [
    QF("Complete:", "A story with a detective who solves a crime is ___.", ["detective fiction", "a biography", "a magazine"], 0),
    QF("Complete:", "A story about robots in the year 3000 is ___.", ["science fiction", "non-fiction", "a comedy"], 0),
    QF("Complete:", "A story with lots of pictures, like a long comic, is a ___.", ["graphic novel", "biography", "magazine"], 0),
    QF("Complete:", "I knew what was going to happen. The plot was very ___.", ["predictable", "original", "scary"], 0),
    QTF("The author is the person who draws pictures for a book.", False),
    QTF("The ending is the way that a book finishes.", True),
])
L.level(3, [
    QSAY("Describe the plot of a book you know without its title. Can your partner guess?", [("📗", "The setting is … The main character is … At the beginning … In the end …"), ("🎭", "It's a … (type of book). The ending is …")]),
    QWRITE("Write about your favourite type of book and a book you like: its plot, setting and characters.", ["type of book", "setting", "main character", "plot"], min=30,
           checks=[("type of book", r"\b(novel|fiction|biography|comedy|thriller|mystery|magazine|graphic novel)\b"), ("setting or character", r"\b(setting|set in|character)\b")],
           model="I really like science fiction. My favourite book is set on Mars in the future. The main character is a girl who wants to grow plants there. The plot is exciting and original, and the ending is happy."),
])
L.quiz([QC("A thriller is …", ["exciting and a bit scary", "about real facts", "funny"], 0), QC("The person who reads a book is the …", ["reader", "author", "illustrator"], 0), QC("A book about a real person's life is a …", ["biography", "novel", "comedy"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 4A
L = B.lesson(4, "u6-04-too-enough", "Grammar: too, (not) enough", "9",
             "Favourite authors and their books; qualities of an author: brave, confident, creative, easy-going, exciting, patient, talented; an interview with an author about what makes a good author (with your teacher); sentences: That was a very exciting thriller. I'm sometimes not patient enough. If a computer is too expensive, use a notebook. That's good enough to write down your ideas; too, (not) enough: too + adjective (The story was too complicated), adjective + enough (He's creative enough to be an illustrator), not + adjective + enough (The plot was not interesting enough); enough when there is the right amount, not enough when there is less than we need or want, too when there is more than we need or want; "
             "conversations: I'm not talented enough and I would be too worried about everybody seeing my work; The story's interesting, but it's too long. It took me a month to read it; rewrite: These paintings are too traditional for me (= aren't modern enough), The plot wasn't original enough, The book was too short (= wasn't long enough).",
             ["Describes the qualities of an author", "Uses too + adjective and (not) adjective + enough", "Rewrites sentences with too and enough"])
L.big("القصّةُ طويلةٌ جدّاً؟ أم ليست مثيرةً بما يكفي؟ كلمتان صغيرتان، too و enough، تقولان الكثيرَ عن رأيِك.", None, emoji="⚖️")
L.trial("Try first:", [QC("The story was ___ complicated.", ["too", "enough", "not"], 0)])
L.film("Too or enough?", [
    H("درسُ قواعد: too و (not) enough.", "Too, (not) enough", kick="Lesson 4A", sub="Grammar"),
    WORDS("صفاتُ الكاتبِ الجيّد. ما أهمُّها برأيك؟",
          [("🦁", "brave", "شجاع"), ("💪", "confident", "واثق"), ("💡", "creative", "مبدع"), ("😌", "easy-going", "هادئ"), ("🎢", "exciting", "مثير"), ("⏳", "patient", "صبور"), ("🌟", "talented", "موهوب")], title="Qualities of an author"),
    SL("الاستماع: مقابلةٌ مع كاتبة تتحدّثُ عن صفاتِ الكاتبِ الجيّد. نسمعُها مع المعلّم. ومن جُمَلِها:",
       ["That was a very exciting thriller.", "I'm sometimes not patient enough.", "If a computer is too expensive, use a notebook.", "That's good enough to write down your ideas."], title="An interview with an author (6.6)"),
    LEVELS("ثلاثُ صيغ، وثلاثُ كمّيّات.",
           [("too + adjective → more than we need or want", "⬆️"), ("adjective + enough → the right amount", "✅"), ("not + adjective + enough → less than we need or want", "⬇️")],
           stop=QC("The plot was not interesting ___.", ["enough", "too", "very"], 0)),
    SL("أمثلةٌ من صندوقِ القواعد. لاحظ: enough بعدَ الصفة، و too قبلَها.",
       ["The story was too complicated.", "He's creative enough to be an illustrator.", "The plot was not interesting enough."], title="Examples",
       stop=QC("He's ___ to be an illustrator.", ["creative enough", "enough creative", "too creative enough"], 0)),
    CHAT("محادثتان من الكتاب.",
         [("👦", "Why aren't you in the school art festival?", False), ("👧", "I'm not talented enough and I would be too worried about everybody seeing my work.", True), ("👦", "What's that book like?", False), ("👧", "The story's interesting, but it's too long. It took me a month to read it.", True)], title="Conversations (6.7)",
         stop=QC("It took her a month to read the book because it was …", ["too long", "long enough", "not long enough"], 0)),
    VFORM("نعيدُ الصياغةَ بالعكس: too مع صفة = not مع ضدِّها + enough.",
          [("too traditional", "not modern enough", "🖼️"), ("too short", "not long enough", "📏"), ("not original enough", "too predictable", "📖")], title="Rewrite"),
])
L.life("مسابقةُ القصّة", [
    S("class", "teacher", "Why don't you enter the story competition, Sara?", card=("🏆", "competition")),
    S("class", "girl", "I'm not confident enough. And my story is too short.", card=("📏", "not confident enough · too short")),
    S("class", "teacher", "Your story is long enough! And you're talented enough. Just start!", card=("✅", "long enough · talented enough")),
    S("class", "girl", "OK, I'll try! 😊", p="girl:happy", stop=QC("«Your story is long enough» means …", ["it's the right length", "it's too long", "it's too short"], 0)),
    CAREER("teacher", "مين بيكتب الروايات؟ الكاتب: A good author is creative and patient enough to finish a book.", "qalam-pens", "الكاتب"),
])
L.level(1, [
    QBINS("Too much, right amount or too little?", [("more than we want", "⬆️"), ("the right amount", "✅"), ("less than we want", "⬇️")], [("too long", 0), ("too expensive", 0), ("too complicated", 0), ("good enough", 1), ("creative enough", 1), ("talented enough", 1), ("not patient enough", 2), ("not interesting enough", 2), ("not original enough", 2)]),
    QO("Put the words in order.", ["He's", "creative", "enough", "to be", "an illustrator."]),
])
L.level(2, [
    QF("Complete:", "I'm not ___ and I would be ___ about everybody seeing my work.", ["talented enough / too worried", "too talented / worried enough", "enough talented / too worried"], 0),
    QF("Complete:", "The story's ___, but it's ___. It took me a month to read it.", ["interesting / too long", "too interesting / long enough", "interesting enough / too short"], 0),
    QF("Complete:", "I'm sometimes not ___ enough.", ["patient", "too patient", "patience"], 0),
    QF("Complete:", "If a computer is ___ expensive, use a notebook.", ["too", "enough", "not"], 0),
    "Rewrite the sentences.",
    QC("These paintings are too traditional for me. →", ["These paintings aren't modern enough for me.", "These paintings are modern enough for me.", "These paintings aren't traditional enough for me."], 0),
    QC("The book was too short. →", ["The book wasn't long enough.", "The book was long enough.", "The book was too long."], 0),
    QERR("Find the mistake.", ["The plot was enough original.", "It was too boring.", "She's patient enough."], 0, ["The plot was original enough.", "The plot was too enough original.", "The plot was original too."], 0, why="enough comes after the adjective."),
])
L.level(3, [
    QWRITE("Write about a book, a film or a show you didn't like. Use too and (not) enough to say why.", ["too + adjective", "adjective + enough", "not + adjective + enough"], min=30,
           checks=[("too", r"\btoo \w+"), ("enough", r"\b\w+ enough\b")],
           model="I didn't like the last film I watched. The story was too complicated and it was too long. The actors were good, but the ending wasn't exciting enough. It wasn't original enough for me."),
])
L.quiz([QC("We use too when there is …", ["more than we need or want", "the right amount", "less than we need"], 0), QC("She isn't old ___ to drive.", ["enough", "too", "very"], 0), QC("too short = not ___ enough", ["long", "short", "small"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 5A
L = B.lesson(5, "u6-05-listening-murals", "Listening and Vocabulary: murals, get", "10",
             "Quiz «What do you know about mural art?»: mural art is one of the oldest types of artwork (true), murals are usually painted on walls (true); an interview about Hani, a mural artist: who is speaking (a radio interviewer and a mural artist, two artists, or an interviewer and an expert), how Hani felt about the paintings he did in his notebook, who helped him paint his first mural, what kinds of projects he likes most (questions answered with your teacher); meanings of get: I got my first set of paints from my aunt (receive), I got interested in murals (become), I got them from a local bookshop (buy), When I got to school, there was some exciting news (arrive); practice: get a good grade, get something to eat, get to school, get warmer; reflect: murals in your town, do you like mural art?",
             ["Finds specific information in an interview about murals", "Knows four meanings of get: receive, become, buy, arrive", "Talks about murals in their town"])
L.big("لوحاتٌ ضخمةٌ على الجدران تُجمّلُ الشوارعَ والمستشفيات. نستمعُ لمقابلةٍ مع رسّامِ جداريّات، ونتعلّمُ أربعةَ معانٍ لفعلٍ واحد: get.", None, emoji="🧱")
L.trial("Try first:", [QC("When I got to school … «got to» means …", ["arrived at", "bought", "became"], 0)])
L.film("Mural art", [
    H("درسُ استماعٍ ومفردات: فنُّ الجداريّات.", "Murals", kick="Lesson 5A", sub="Listening and Vocabulary"),
    TALE("الجداريّة لوحةٌ كبيرة تُرسَمُ على جدار، وهي من أقدمِ أنواعِ الفنّ.", "town",
         [("🧱", 50, 55, "pop", 2.2), ("🎨", 30, 70, "float", 1.2), ("👨‍🎨", 70, 70, "bounce", 1.4)], cap="Murals are usually painted on walls.",
         stop=QTF("Mural art is one of the oldest types of artwork.", True)),
    SL("الاستماع: مقابلةٌ عن هاني، رسّامِ الجداريّات. نسمعُها مع المعلّم ونجيبُ: مَن المتحدّثان؟ وكيف شعرَ هاني برسوماتِه في دفترِه؟ ومَن ساعدَه في أوّلِ جداريّة؟ وأيُّ المشاريعِ يحبُّ أكثر؟",
       ["Who is speaking?", "How did Hani feel about the paintings in his notebook?", "Who helped Hani paint his first mural?", "What kinds of projects does Hani like the most?"], title="An interview (6.8)"),
    SP("فعلُ get له معانٍ كثيرة.",
       ("get = receive / become", ["I got my first set of paints from my aunt. → receive", "I got interested in murals. → become"]),
       ("get = buy / arrive", ["I got them from a local bookshop. → buy", "When I got to school, there was some exciting news. → arrive"]), title="Meanings of get",
       stop=QC("I got interested in murals. «got» = …", ["became", "bought", "arrived"], 0)),
    SL("تعابيرُ مع get.",
       ["I got a good grade in the exam.", "I'm hungry. Where can I get something to eat?", "What time do you usually get to school?", "She waited until it got warmer before she went for a walk."], title="get + …",
       stop=QC("What time do you usually ___ school?", ["get to", "get", "get at"], 0)),
])
L.life("جداريّةُ المدرسة", [
    S("street", "boy", "Look! There's a new mural on the wall of the hospital.", card=("🧱", "a new mural")),
    S("street", "dad", "It's beautiful. The artists got the paint from a local shop.", card=("🛒", "got = bought")),
    S("street", "boy", "I got interested in murals last year. I want to paint one at school!", p="boy:happy", card=("🎨", "got interested = became")),
    S("street", "dad", "Great idea! Let's get to school early tomorrow and ask your teacher.", stop=QC("«get to school» means …", ["arrive at school", "buy a school", "receive a school"], 0)),
    CAREER("dad", "مين بيرسم على الجدران الكبيرة؟ رسّام الجداريّات: I got my first set of paints from my aunt.", "hay-wain", "رسّامُ الجداريّات", set="street"),
])
L.level(1, [
    QM("Match get with its meaning.", [("I got my first set of paints from my aunt.", "receive"), ("I got interested in murals.", "become"), ("I got them from a local bookshop.", "buy"), ("When I got to school, there was news.", "arrive")]),
    QTF("Murals are usually painted on walls.", True),
])
L.level(2, [
    QF("Complete:", "I ___ in the exam. I was so happy!", ["got a good grade", "got to school", "got warmer"], 0),
    QF("Complete:", "I'm hungry. Where can I ___?", ["get something to eat", "get to school", "get warmer"], 0),
    QF("Complete:", "What time do you usually ___?", ["get to school", "get a good grade", "get something to eat"], 0),
    QF("Complete:", "She waited until it ___ before she went for a walk.", ["got warmer", "got to school", "got a grade"], 0),
    QBINS("What does get mean here?", [("receive", ""), ("become", ""), ("buy", ""), ("arrive", "")], [("I got a letter.", 0), ("It got dark.", 1), ("I got bread at the shop.", 2), ("We got home late.", 3), ("He got tired.", 1), ("She got a present.", 0)]),
])
L.level(3, [
    QWRITE("What murals are there in your town? Do you like mural art? Write about a mural you'd like to paint.", ["murals in your town", "your opinion", "your mural idea"], min=30,
           checks=[("mural", r"\bmural"), ("opinion", r"\b(I like|I love|I don't like|I think)\b")],
           model="There are some murals on the walls in Jabal Al Weibdeh. I really like mural art because it makes the streets colourful. I'd like to paint a mural of Wadi Rum on our school wall."),
])
L.quiz([QC("«I got them from a bookshop.» got = …", ["bought", "became", "arrived"], 0), QC("A mural is a painting on a …", ["wall", "notebook", "phone"], 0), QC("It got warmer. got = …", ["became", "received", "bought"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 6A
L = B.lesson(6, "u6-06-speaking-suggestions", "Speaking: suggestions", "11",
             "What do you do when you're bored? (check my phone, do sport, go for a walk, go to an exhibition, watch TV); Owen and Ryan: Ryan's phone is dead; Owen suggests the art exhibition (Ryan: That's a good idea … No way! That's too far!), the book festival (I don't think so. I haven't got any money), football in the park instead (I'm not sure. I'm wearing my best trainers), the new wildlife documentary (OK, let's do that); five messages from Ryan's parents: his grandparents are visiting and he needs to go; Speaking box: making suggestions What/How about (playing) …? Why don't we (go) …? Let's (go) …; accepting That's a good idea. Yes, why not? OK, let's do that.; refusing No way! (informal) I don't think so. I'm not sure.; suggesting an alternative Let's … instead; "
             "practice: How about calling Charlie? Why don't we go to a restaurant for lunch? Let's go shopping today!; replies: Yes, why not? I need some new clothes (shopping); No way! I made pizza (restaurant); I don't think that's a great idea. He's visiting his grandad at the hospital (calling Charlie); role play.",
             ["Makes suggestions with How about, Why don't we and Let's", "Accepts and refuses politely and suggests an alternative", "Role-plays making plans"])
L.big("زهقان؟ «Why don't we go to the exhibition?» نتعلّمُ كيف نقترحُ ونقبلُ ونرفضُ بلطف.", None, emoji="💡")
L.trial("Try first:", [QC("How about ___ football?", ["playing", "play", "to play"], 0)])
L.film("What shall we do?", [
    H("درسُ محادثة: الاقتراحات.", "Suggestions", kick="Lesson 6A", sub="Speaking"),
    CHAT("رايان بطاريةُ هاتفِه فارغة، وأوين يقترحُ نشاطات.",
         [("🧑", "Ryan: My phone's dead. Let's do something.", False), ("👦", "Owen: Why don't we go to that art exhibition?", True), ("🧑", "Ryan: That's a good idea. Where is it?", False), ("👦", "Owen: In the centre of town.", True), ("🧑", "Ryan: No way! That's too far!", False)], title="Owen and Ryan 1",
         stop=QC("Why does Ryan refuse the exhibition?", ["It's too far.", "He hasn't got money.", "He's wearing his best trainers."], 0)),
    CHAT("يكملُ أوين اقتراحاتِه.",
         [("👦", "Owen: OK. What about going to the book festival?", True), ("🧑", "Ryan: I don't think so. I haven't got any money.", False), ("👦", "Owen: OK. Let's play football in the park instead.", True), ("🧑", "Ryan: I'm not sure. I'm wearing my best trainers.", False), ("👦", "Owen: How about watching that new wildlife documentary?", True), ("🧑", "Ryan: OK, let's do that.", False)], title="Owen and Ryan 2",
         stop=QC("Which suggestion does Ryan accept?", ["the wildlife documentary", "football", "the book festival"], 0)),
    SL("النهاية: خمسُ رسائلَ من أهلِ رايان! نسيَ أنّ جدَّيه في زيارة، فلا بدّ أن يذهبَ الآن، ويسألُ أوين: هل نفعلُ شيئاً غداً؟",
       ["That's strange. Five messages from my parents.", "Oh, no. I forgot! My grandparents are visiting.", "I need to go. Now!", "Do you want to do something tomorrow?"], title="The ending"),
    SP("صندوقُ المحادثة.",
       ("Making suggestions", ["What/How about (playing) …?", "Why don't we (go) …?", "Let's (go) …", "Alternative: Let's … instead."]),
       ("Replies", ["Accept: That's a good idea. / Yes, why not? / OK, let's do that.", "Refuse: No way! (informal) / I don't think so. / I'm not sure."]), title="Suggestions",
       stop=QC("After «How about», the verb ends in …", ["-ing", "-ed", "nothing"], 0)),
    THEN("لاحظ شكلَ الفعلِ بعدَ كلِّ عبارة.", "+ -ing", "+ base verb",
         [("🗣️", "How about calling Charlie?", 0), ("🗣️", "What about going to the book festival?", 0), ("🗣️", "Why don't we go to a restaurant?", 1), ("🗣️", "Let's go shopping today!", 1)], title="Verb forms"),
])
L.life("نطلع اليوم؟", [
    S("park", "girl", "I'm bored. Why don't we go to the Jordan Museum?", card=("🏛️", "Why don't we …?")),
    S("park", "boy", "I'm not sure. I went there last week.", card=("🤔", "I'm not sure.")),
    S("park", "girl", "OK. How about going for a walk in the park instead?", card=("🚶", "How about …ing?")),
    S("park", "boy", "Yes, why not? Let's take some sandwiches!", p="boy:happy", stop=QC("«Yes, why not?» means you …", ["accept", "refuse", "are angry"], 0)),
    CAREER("girl", "مين بيرتّب المعارض ويقترح شو نشوف؟ أمين المتحف: How about visiting the new exhibition?", "jordan-museum", "أمينُ المتحف", set="park"),
])
L.level(1, [
    QBINS("Make, accept or refuse?", [("Make", "💡"), ("Accept", "👍"), ("Refuse", "👎")], [("How about …?", 0), ("Why don't we …?", 0), ("Let's …", 0), ("That's a good idea.", 1), ("Yes, why not?", 1), ("OK, let's do that.", 1), ("No way!", 2), ("I don't think so.", 2), ("I'm not sure.", 2)]),
    QM("Match the suggestion and the reply.", [("How about calling Charlie?", "I don't think that's a great idea. He's visiting his grandad."), ("Why don't we go to a restaurant for lunch?", "No way! I made pizza."), ("Let's go shopping today!", "Yes, why not? I need some new clothes.")]),
])
L.level(2, [
    QF("Choose:", "___ calling Charlie?", ["How about", "Let's", "Why don't we"], 0),
    QF("Choose:", "___ go to a restaurant for lunch?", ["Why don't we", "How about", "What about"], 0),
    QF("Choose:", "___ go shopping today!", ["Let's", "What about", "How about"], 0),
    QF("Complete:", "___ way! I made pizza. It's delicious!", ["No", "Not", "Yes"], 0),
    QF("Complete:", "I don't think that's a great ___.", ["idea", "way", "sure"], 0),
    QO("Put the conversation in order.", ["Let's do something.", "Why don't we go to that art exhibition?", "No way! That's too far!", "How about watching that new wildlife documentary?", "OK, let's do that."]),
])
L.level(3, [
    QSAY("Role play: plan the weekend with a friend. Make two suggestions, refuse one and accept one.", [("💡", "Why don't we … ? / How about …ing?"), ("👎", "I'm not sure. / I don't think so."), ("👍", "That's a good idea. / OK, let's do that.")]),
    QWRITE("Write a short dialogue (6 lines) where two friends make, refuse and accept suggestions.", ["a suggestion", "a refusal", "an alternative with instead", "an acceptance"], min=30,
           checks=[("suggestion", r"\b(How about|What about|Why don't we|Let's)\b"), ("instead", r"\binstead\b"), ("accept or refuse", r"(good idea|why not|I'm not sure|I don't think so|No way)")],
           model="A: I'm bored. Why don't we go to the cinema?\nB: I don't think so. I haven't got any money.\nA: OK. Let's play football in the park instead.\nB: I'm not sure. It's very hot.\nA: How about reading our new comics at my house?\nB: That's a good idea!"),
])
L.quiz([QC("Which one makes a suggestion?", ["Why don't we go?", "No way!", "I'm not sure."], 0), QC("«No way!» is …", ["informal", "very formal", "a suggestion"], 0), QC("What about ___ to the park?", ["going", "go", "went"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ 7A
L = B.lesson(7, "u6-07-writing-book-review", "Writing: a book review", "12–13",
             "Do you read book reviews, before or after reading? Where are the best reviews? What information do you expect?; Salwa's review: The Field Next To My House, a novel by Callum Briann, published in 2023, nominated for two major book awards, a comedy set in a small town in an imaginary country, the main character is an ordinary man (we don't know his name), his life is not exciting, but one day he sees something out of his living room window that changes everything; she won't spoil it; the plot develops quickly, very funny, she recommends it to everybody; table: title, type, setting, main character, author, plot, opinion; "
             "Writing box: general information (… is a (science fiction novel), It was published in …, The characters include …, The author is …, The book was nominated for …), characters and story (The main characters are …, The plot is …, The book is set in …), opinion (You have to use your imagination! My favourite part was … It was really exciting! I thought this book was amazing.), summary (Overall, I (don't) think … I would/wouldn't recommend this book to …); Watch Out!: present tenses to describe the plot; the graphic novel review (published in 2020, set in a large dark city, the main characters are two brothers, one goes missing, the illustrator is very good but the story was boring, the ending is easy to guess, overall I wouldn't recommend it); writing task: a review of a book.",
             ["Finds the information in a book review", "Uses the phrases of the Writing box and present tenses for the plot", "Writes a book review with an opinion and a recommendation"])
L.big("قبلَ أن تشتريَ كتاباً، تقرأُ مراجعتَه. اليومَ أنتَ المراجِع: معلومات، وحبكة، ورأي، وتوصية.", None, emoji="✍️")
L.trial("Try first:", [QC("We describe the plot of a book in …", ["present tenses", "the past only", "the future"], 0)])
L.film("Salwa's book reviews", [
    H("درسُ كتابة: مراجعةُ كتاب.", "A book review", kick="Lesson 7A", sub="Writing"),
    EPAGE("الفقرةُ الأولى: معلوماتٌ عامّة.",
          ["The Field Next To My House is a novel written by Callum Briann.", "It was published in 2023 and was nominated for two major book awards.", "In my opinion, this book deserves both the awards, and more!"],
          title="Paragraph 1", hl=["is a novel written by", "It was published in", "was nominated for"],
          stop=QC("When was the book published?", ["in 2023", "in 2020", "in 2000"], 0)),
    EPAGE("الفقرةُ الثانية: النوعُ والمكانُ والشخصيّةُ والحبكة، بالمضارع.",
          ["The Field Next To My House is a comedy and it is set in a small town in an imaginary country.", "The characters include the man who lives in the house! We don't know his name, but we know that he is an ordinary man.", "His life is not exciting, but then one day, he sees something out of his living room window that changes everything!", "I can't say any more than that. I don't want to spoil it for you, Reader!"],
          title="Paragraph 2", hl=["is a comedy", "is set in", "The characters include", "sees", "changes"],
          stop=QC("Where is the story set?", ["in a small town in an imaginary country", "in a large dark city", "in Amman"], 0)),
    EPAGE("الفقرةُ الأخيرة: الرأيُ والتوصية.",
          ["The plot of this story develops quickly and you can't stop reading.", "I thought this book was very funny! I really enjoyed it and I would recommend it to everybody."],
          title="Paragraph 3", hl=["I thought this book was", "I would recommend it to"]),
    SP("جدولُ التخطيط.",
       ("Facts", ["Title: The Field Next To My House", "Type of book: a comedy (novel)", "Setting: a small town in an imaginary country", "Main character: an ordinary man", "Author: Callum Briann"]),
       ("Plot and opinion", ["An ordinary man lives an ordinary life.", "One day he sees something out of his window that changes everything!", "Salwa's opinion: the book is very funny."]), title="Plan"),
    SP("صندوقُ الكتابة.",
       ("Information · story", ["… is a (science fiction novel).", "It was published in … · The author is …", "The characters include … · The main characters are …", "The book was nominated for …", "The plot is … · The book is set in …"]),
       ("Opinion · summary", ["You have to use your imagination!", "My favourite part was … · It was really exciting!", "I thought this book was amazing.", "Overall, I (don't) think …", "I would/wouldn't recommend this book to …"]), title="Writing: a book review",
       stop=QC("Which phrase summarises?", ["Overall, I think …", "It was published in …", "The characters include …"], 0)),
    EPAGE("مراجعةٌ ثانية لروايةٍ مصوّرة. اخترِ الكلمات.",
          ["It's a graphic novel. It was published in 2020. The story is set in a large, dark city and the main characters are two brothers with very different personalities.", "One of them goes missing. Then his brother sets off on an adventure to find him.", "The drawings were excellent. The illustrator is very good, but I thought the story was boring. And the ending is easy to guess.", "Overall, I don't think it was very good and I wouldn't recommend this book to anyone."],
          title="A graphic novel review (6.11)", hl=["published in", "set in", "characters", "illustrator", "ending", "Overall", "recommend"],
          stop=QC("Would the writer recommend the graphic novel?", ["No", "Yes", "Only to children"], 0)),
])
L.life("مراجعتي", [
    S("home", "girl", "Dad, I'm writing a review of my favourite book for the school website.", card=("💻", "a book review")),
    S("home", "dad", "Good! Start with the title, the author and the type of book.", card=("📋", "general information")),
    S("home", "girl", "Then I describe the plot: «A girl finds a map and goes on an adventure.»", card=("🗺️", "present tenses")),
    S("home", "dad", "And finish with your opinion. Would you recommend it?", stop=QC("We end a review with …", ["a summary and a recommendation", "the title", "the author's address"], 0)),
    CAREER("dad", "مين بيكتب مراجعات الكتب بالجرايد؟ الناقد الأدبي: I would recommend this book to everybody.", "amman-library", "الناقدُ الأدبيّ", set="home"),
])
L.level(1, [
    QBINS("Which part of the review?", [("General information", "ℹ️"), ("Characters and story", "📖"), ("Opinion", "💭"), ("Summary", "✅")], [("It was published in …", 0), ("The author is …", 0), ("The book was nominated for …", 0), ("The plot is …", 1), ("The book is set in …", 1), ("The main characters are …", 1), ("My favourite part was …", 2), ("I thought this book was amazing.", 2), ("Overall, I think …", 3), ("I would recommend this book to …", 3)]),
    QTF("Salwa doesn't want to spoil the story for the reader.", True),
])
L.level(2, [
    "Choose the correct words for the graphic novel review.",
    QF("Choose:", "It was published ___ 2020.", ["in", "out", "up"], 0),
    QF("Choose:", "The story is set ___ a large, dark city.", ["in", "about", "on"], 0),
    QF("Choose:", "The main ___ are two brothers.", ["characters", "chapters", "plots"], 0),
    QF("Choose:", "The drawings were excellent. The ___ is very good.", ["illustrator", "reader", "ending"], 0),
    QF("Choose:", "And the ___ is easy to guess.", ["ending", "final", "finish"], 0),
    QF("Choose:", "___, I don't think it was very good.", ["Overall", "Above", "Around"], 0),
    QF("Choose:", "I wouldn't ___ this book to anyone.", ["recommend", "tell", "talk"], 0),
    QERR("Which sentence describes a plot correctly?", ["One day, he saw something that changed everything.", "One day, he sees something that changes everything."], 0, ["One day, he sees something that changes everything.", "One day, he will see something that changed everything."], 0, why="We use present tenses to describe the plot of a book."),
])
L.level(3, [
    QWRITE("Write a review of a book. Plan with the table, use the Writing box phrases, present tenses for the plot and opinion adjectives.", ["title, type, author", "setting and characters", "plot (present tenses)", "opinion and recommendation"], min=70,
           checks=[("type of book", r"\bis a\b"), ("set in", r"\bset in\b"), ("characters", r"\bcharacter"), ("recommend", r"\brecommend"), ("Overall", r"\bOverall\b")],
           model="Journey to the Centre of the Earth is a science fiction novel by Jules Verne. It was first published in 1864. The book is set in Iceland and deep under the ground. The main characters are Professor Lidenbrock, his nephew Axel and their guide Hans. The professor finds an old message and decides to travel to the centre of the Earth. On the way, they find a huge sea and strange animals. My favourite part was the storm on the underground sea. It was really exciting! Overall, I think this book is brilliant and I would recommend it to everyone who loves adventure."),
])
L.quiz([QC("«It was nominated for …» gives …", ["general information", "the plot", "a summary"], 0), QC("Salwa thought the book was …", ["very funny", "boring", "too long"], 0), QC("Overall, I ___ recommend this book.", ["would", "am", "did"], 0)])
L.save()

# ------------------------------------------------------------------------------------------------ Life Skills
L = B.lesson(8, "ls3-01-team-projects", "Life Skills: how to work in a team on school projects", "14–15",
             "Do you do projects at school? On your own or with a team?; «Creating successful school projects»: Elliot Wright, headteacher of Hillpool Secondary School: students who plan carefully get the best results; four key stages: A Deciding on the project (a project on Jordan can't cover everything, choose a topic to focus on, e.g. geography, brainstorm aspects: desert, mountains, valleys), B Planning your project (plan together, each member has a different role, give each person a specific task, agree a deadline for research and producing information: factfiles, maps, tables, graphs, videos), C Researching the information (talk about the best ways of finding information: the library and the Internet), D Presenting the project (decide in detail what to include and how to present, choose the most important elements, practise before presenting); teamworking skills for the world of work; "
             "chart: read the instructions, choose the topic, brainstorm ideas, agree the content, decide each person's role and tasks, agree on a deadline, consult books and the Internet, decide how to present, practise your presentation; Life Skills box: discuss the project first, give each person a different role, listen to other people's ideas and opinions, use brainstorming, explain things to others if they don't understand; project: a short brochure about Jordan in groups of four (culture, art and literature, food, geography, sport), then discuss how well you worked as a team.",
             ["Names the four stages of a team project", "Gives each team member a role and a deadline", "Plans a short brochure about Jordan with a team"])
L.big("مشروعٌ جماعيّ ناجح لا يحدثُ صدفة: نختارُ الموضوع، ونوزّعُ الأدوار، ونبحث، ثمّ نعرض. مهارةٌ ستحتاجُها في كلِّ عملٍ في حياتك.", "abdali", emoji="🤝")
L.trial("Try first:", [QC("What's the first stage of a project?", ["Deciding on the project", "Presenting the project", "Researching"], 0)])
L.film("Creating successful school projects", [
    H("مهاراتٌ حياتيّة: كيف نعملُ فريقاً في مشاريعِ المدرسة.", "Team projects", kick="Life Skills", sub="How to work in a team"),
    EPAGE("مديرُ مدرسة يقدّمُ نصائحَه.",
          ["In my experience, the students that plan their projects carefully get the best results.", "Talk about the key stages of your project with your team.", "In my opinion, there are four key stages in a project."], title="Elliot Wright, headteacher", hl=["plan", "carefully", "four key stages"]),
    LEVELS("المراحلُ الأربع.",
           [("A Deciding on the project", "🎯"), ("B Planning your project", "🗓️"), ("C Researching the information", "🔎"), ("D Presenting the project", "🎤")],
           stop=QC("Which stage comes after planning?", ["Researching the information", "Deciding on the project", "Presenting"], 0)),
    EPAGE("المرحلةُ الأولى والثانية.",
          ["A: Your project can't provide information about everything, so choose which topic you want to focus on, for example, geography.", "You can brainstorm ideas: the desert, the mountains or the valleys.", "B: It's a good idea for each member of the team to have a different role. Give each person a specific task and agree on a deadline.", "You produce factfiles, maps, tables, graphs and videos for the presentation."],
          title="A and B", hl=["choose", "brainstorm", "different role", "specific task", "deadline"],
          stop=QC("Why does each person need a different role?", ["Each team member has different skills.", "To finish without talking.", "Because the teacher is busy."], 0)),
    EPAGE("المرحلةُ الثالثة والرابعة.",
          ["C: Talk together about the best ways of finding information. You can use the library and the Internet.", "D: Decide in detail what to include and how to present it. Choose the most important elements.", "Practise the presentation before you present it to the class."],
          title="C and D", hl=["library", "Internet", "most important elements", "Practise"]),
    SL("صندوقُ المهارات: خمسُ نصائح.",
       ["Before you start, discuss the project with your team.", "Each member has different skills, so give each person a different role.", "Listen to other people's ideas and opinions.", "Use brainstorming to choose the best ideas.", "Explain things to the others if they don't understand."], title="Life Skills tips",
       stop=QC("Why is «Listen to other people's ideas» important?", ["Everyone feels part of the team and you get better ideas.", "So you can talk more.", "It isn't important."], 0)),
])
L.life("كتيّبٌ عن الأردنّ", [
    S("class", "teacher", "In groups of four, make a short brochure about Jordan. Choose one topic.", card=("📄", "a brochure")),
    S("class", "girl", "Let's brainstorm! Food, sport or geography?", card=("💡", "brainstorm")),
    S("class", "boy", "Food! I can find recipes in the library. Lina can take photos.", card=("📸", "roles")),
    S("class", "girl", "Good. And let's agree a deadline: next Thursday. Then we practise the presentation.", p="girl:happy", stop=QC("What should a team agree on?", ["a deadline", "nothing", "only the colour"], 0)),
    CAREER("teacher", "مين بيدير فريق ويوزّع المهام؟ مدير المشاريع: Give each person a specific task and agree on a deadline.", "gears", "مديرُ المشاريع"),
])
L.level(1, [
    QO("Put the four stages in order.", ["Deciding on the project", "Planning your project", "Researching the information", "Presenting the project"]),
    QBINS("Which stage?", [("A Deciding", "🎯"), ("B Planning", "🗓️"), ("C Researching", "🔎"), ("D Presenting", "🎤")], [("Choose the topic.", 0), ("Brainstorm ideas.", 0), ("Decide each person's role.", 1), ("Agree on a deadline.", 1), ("Consult books and the Internet.", 2), ("Decide how to present the information.", 3), ("Practise before you present.", 3)]),
])
L.level(2, [
    "Complete the chart.",
    QF("Complete:", "A: ___ the topic.", ["Choose", "Present", "Practise"], 0),
    QF("Complete:", "A: ___ ideas.", ["Brainstorm", "Consult", "Practise"], 0),
    QF("Complete:", "B: Decide each person's ___ and tasks.", ["role", "deadline", "topic"], 0),
    QF("Complete:", "B: Agree on a ___.", ["deadline", "role", "library"], 0),
    QF("Complete:", "C: Consult books and the ___.", ["Internet", "deadline", "brochure"], 0),
    QF("Complete:", "D: Decide ___ to present the information.", ["how", "why", "who"], 0),
    QF("Complete:", "D: ___ your presentation before you present it to the class.", ["Practise", "Choose", "Brainstorm"], 0),
    QTF("Elliot Wright says the students who plan carefully get the best results.", True),
])
L.level(3, [
    QWRITE("Plan a short brochure about Jordan with your team: the topic, what to include, each person's role and the deadline.", ["topic", "what to include", "roles", "deadline"], min=35,
           checks=[("topic", r"\b(culture|art|literature|food|geography|sport)\b"), ("role", r"\b(role|task|will)\b"), ("deadline", r"\bdeadline\b")],
           model="Our topic is geography. We want to include the desert, the Dead Sea and the mountains of Ajloun. Omar's role is to find facts in the library. Hala will make the maps, Yousef will find photos, and I will write the text. Our deadline is next Wednesday. We will practise the presentation on Thursday."),
])
L.quiz([QC("How many key stages are there?", ["four", "two", "six"], 0), QC("Where can you research?", ["the library and the Internet", "only TV", "nowhere"], 0), QC("Before you present, you should …", ["practise", "stop", "change the topic"], 0)])
L.save()
