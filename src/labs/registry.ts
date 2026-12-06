import type { Bi } from "@/i18n/shared";

export type Format = "lesson" | "lab" | "story" | "memory" | "timeline";
export const FORMAT: Record<Format, Bi> = {
  lesson: { ar: "درس تفاعلي", en: "Interactive lesson" },
  lab: { ar: "مختبر افتراضي", en: "Virtual lab" },
  story: { ar: "قصة تفاعلية", en: "Interactive story" },
  memory: { ar: "مدرّب حفظ", en: "Memory trainer" },
  timeline: { ar: "خط زمني", en: "Timeline" },
};

export type LabMeta = {
  slug: string;
  format: Format;
  title: Bi;
  subject: Bi;
  grades: Bi;
  minutes: number;
  summary: Bi;
  objectives: Bi[];
  sample: boolean;
};

const PHY = { ar: "فيزياء", en: "Physics" }, CHEM = { ar: "كيمياء", en: "Chemistry" }, BIO = { ar: "أحياء", en: "Biology" };
const HIST = { ar: "تاريخ", en: "History" }, LANG = { ar: "لغة وأدب", en: "Language & literature" };

export const LABS: LabMeta[] = [
  {
    slug: "g1-arabic-u1", format: "lesson", title: { ar: "العربية لغتي · الصف الأول · الفصل الأول", en: "Grade 1 Arabic · Term 1" }, subject: { ar: "لغة عربية", en: "Arabic" },
    grades: { ar: "الصف الأول", en: "Grade 1" }, minutes: 150,
    summary: { ar: "دروس كتاب «العربية لغتي» للصف الأول بالترتيب، وحدةً وحدة: استماع وتحدّث، الحروف مع الحركات والمدّ والتنوين، الأناشيد، وألعاب المراجعة. كل درس بفيديو ورسومات من QAIRA.", en: "The Jordanian Grade 1 Arabic book, unit by unit: listening, speaking, letters with vowels and tanween, songs and review games, each with a QAIRA-made video (Arabic only)." },
    objectives: [{ ar: "يتعرّف أحرف المدّ والحركات", en: "Long and short vowels" }, { ar: "يقرأ ويكتب الباء والميم مع المدّ", en: "Read and write Baa and Meem" }, { ar: "يحلّل الكلمات إلى مقاطع", en: "Split words into syllables" }],
    sample: true,
  },
  {
    slug: "g1-arabic-t2", format: "lesson", title: { ar: "العربية لغتي · الصف الأول · الفصل الثاني", en: "Grade 1 Arabic · Term 2" }, subject: { ar: "لغة عربية", en: "Arabic" },
    grades: { ar: "الصف الأول", en: "Grade 1" }, minutes: 150,
    summary: { ar: "الفصل الثاني من «العربية لغتي» بالترتيب: بقيّة الحروف، والشدّة والتنوين، وقصص القراءة بطلاقة وفهم، والأناشيد، والكتابة والإملاء، وأبني لغتي. كل درس بفيديو من QAIRA.", en: "Term 2 of the Jordanian Grade 1 Arabic book: the remaining letters, shadda and tanween, reading stories, songs, writing and dictation, and grammar patterns, each with a QAIRA-made video (Arabic only)." },
    objectives: [{ ar: "يقرأ الحروف خ ذ غ ث ه ظ ء", en: "Read the letters خ ذ غ ث ه ظ ء" }, { ar: "يقرأ قصصاً قصيرة بطلاقة وفهم", en: "Read short stories fluently" }, { ar: "يكتب الشدّة والتنوين والتاء", en: "Write shadda, tanween and taa" }],
    sample: true,
  },
  {
    slug: "g1-math-t1", format: "lesson", title: { ar: "الرياضيات · الصف الأول · الفصل الأول", en: "Grade 1 Maths · Term 1" }, subject: { ar: "رياضيات", en: "Mathematics" },
    grades: { ar: "الصف الأول", en: "Grade 1" }, minutes: 160,
    summary: { ar: "كتاب الرياضيات للصف الأول بالترتيب: إطار العشرة، وخطّ الأعداد، ولوحة الأرقام، والعشرات والآحاد، والمقارنة، وكلّ درس بفيديو من QAIRA.", en: "The Jordanian Grade 1 maths book in order, with ten-frames, number lines, a number keypad, tens and ones, comparing, and a QAIRA-made video per lesson (Arabic only)." },
    objectives: [{ ar: "يعدّ ويقرأ ويكتب الأعداد حتى 10", en: "Count, read and write numbers to 10" }, { ar: "يحدّد المواقع والاتجاهات", en: "Position and direction" }, { ar: "يستعمل العدّ الترتيبي", en: "Ordinal numbers" }],
    sample: true,
  },
  {
    slug: "g1-english-t1", format: "lesson", title: { ar: "اللغة الإنجليزيّة · الصف الأول · الفصل الأول", en: "Grade 1 English · Semester 1" }, subject: { ar: "لغة إنجليزية", en: "English" },
    grades: { ar: "الصف الأول", en: "Grade 1" }, minutes: 300,
    summary: { ar: "كتاب Team Together للصف الأول، الفصل الأول، بالترتيب: الترحيب والألوان والأعداد، والعائلة والأصدقاء، وحقيبتي المدرسيّة، وصفّنا، ولعبتي المفضّلة، ونادي التعلّم. أنشطة باليد: يحزم الطفل حقيبته المدرسيّة ويترك الألعاب في البيت، ويلمس أشياء صفّ حقيقيّ ويرتّبه كما تطلب المعلّمة (على الكرسيّ، على الطاولة، على الأرض)، ويلوّن ألعابه باللون الذي يسمعه، وكلّ درس بقصّة وأغنية وفيديو من QAIRA.", en: "Team Together Grade 1, semester 1, in order: welcome, colours and numbers, family and friends, my school bag, our classroom, my favourite toy and the Learning Club. Hands-on activities: pack the school bag and leave the toys at home, touch a real classroom and tidy it as the teacher says (on the chair, on the desk, on the floor), paint the toys the colour you hear, with a story, a song and a QAIRA-made video." },
    objectives: [{ ar: "يسمّي أفراد العائلة وأدوات المدرسة وأشياء الصفّ والألعاب", en: "Family, school things, classroom and toy words" }, { ar: "يستعمل My name's / I've got / It's a / on / What colour is it?", en: "My name's, I've got, It's a, on, What colour is it?" }, { ar: "يميّز الأصوات ويقرأ كلمات CVC", en: "Initial sounds and CVC words" }],
    sample: true,
  },
  {
    slug: "g1-english-t2", format: "lesson", title: { ar: "اللغة الإنجليزيّة · الصف الأول · الفصل الثاني", en: "Grade 1 English · Semester 2" }, subject: { ar: "لغة إنجليزية", en: "English" },
    grades: { ar: "الصف الأول", en: "Grade 1" }, minutes: 300,
    summary: { ar: "كتاب Team Together للصف الأول، الفصل الثاني، بالترتيب: جسمي، والملابس، والحيوانات، والطعام، ونادي التعلّم. لكلّ وحدة درس كلمات وقواعد، وقصّة بقيمتها وأغنيتها، ودرس أصوات يصنّف فيه الطفل الكلمات حسب صوتها الأوّل، ومشروع تفاعليّ: يبني صديقاً مضحكاً جزءاً جزءاً، ويُلبس دمية ورقيّة، ويصنّف الحيوانات والطعام وإشارات المرور، وكلّ درس بفيديو من QAIRA.", en: "Team Together Grade 1, semester 2, in order: my body, clothes, animals, food and the Learning Club. Each unit has words and grammar, a story with its value and song, phonics where the child sorts words by their first sound, and an interactive project: build a funny friend part by part, dress a paper doll, sort animals, food and road signs, with a QAIRA-made video per lesson." },
    objectives: [{ ar: "يسمّي أجزاء الجسم والملابس والحيوانات والطعام", en: "Body, clothes, animals and food words" }, { ar: "يستعمل He's got / I'm wearing / They're / I like", en: "He's got, I'm wearing, They're, I like" }, { ar: "يميّز الأصوات ويقرأ كلمات CVC", en: "Initial sounds and CVC words" }],
    sample: true,
  },
  {
    slug: "g4-arabic-t2", format: "lesson", title: { ar: "العربية لغتي · الصف الرابع · الفصل الثاني", en: "Grade 4 Arabic · Term 2" }, subject: { ar: "لغة عربية", en: "Arabic" },
    grades: { ar: "الصف الرابع", en: "Grade 4" }, minutes: 500,
    summary: { ar: "الفصل الثاني من «العربية لغتي» للصف الرابع بالترتيب: أصدقائي بهجة حياتي، وإرادتي قوّتي، ومن طرائف أشعب وجحا، وعلى لسان الحيوان، والعالم من حولي. لكلّ وحدة استماع وتحدّث، وقراءة بطلاقة وفهم بأسئلة على نمط الاختبارات الدوليّة مع نشيدها ونصّ إضافيّ من كتاب التمارين، ومسرحيّة «جحا العادل»، وكتابة وإملاء وخطّ نسخ وأشكال كتابيّة (الدعوة وأجزاء القصّة وبدايتها)، وأبني لغتي (الجملة الاسميّة، الأسماء الموصولة، إسناد المضارع، النفي، كان وأخواتها)، مع أنشطة تصنيف تفاعليّة في كلّ درس، وكلّ درس بفيديو من QAIRA.", en: "Term 2 of the Jordanian Grade 4 Arabic book, in order: friends, willpower, Ash'ab and Juha tales, animal fables and the world around me. Each unit has listening, speaking, reading with international-test style questions, a song and an extra text from the exercise book, a Juha play, writing, dictation, naskh handwriting and written forms, and grammar (nominal sentences, relative pronouns, verbs with pronouns, negation, kana and its sisters), with interactive sorting activities and a QAIRA-made video per lesson (Arabic only)." },
    objectives: [{ ar: "يقرأ النصوص بطلاقة ويجيب عن أسئلة الفهم والاستنتاج", en: "Fluent reading with comprehension and inference" }, { ar: "يميّز التاء المربوطة والهاء والهمزة المتطرّفة والألف الفارقة", en: "Taa marbuta, final hamza and the separating alif" }, { ar: "يستعمل الأسماء الموصولة والنفي وكان وأخواتها", en: "Relative pronouns, negation, kana and its sisters" }],
    sample: true,
  },
  {
    slug: "g4-english-t2", format: "lesson", title: { ar: "اللغة الإنجليزيّة · الصف الرابع · الفصل الثاني", en: "Grade 4 English · Term 2" }, subject: { ar: "لغة إنجليزية", en: "English" },
    grades: { ar: "الصف الرابع", en: "Grade 4" }, minutes: 440,
    summary: { ar: "كتاب Team Together للصف الرابع، الفصل الثاني، بالترتيب: رسالة حامد من عجلون، والهوايات، ومدينتنا، وتاريخنا، ولنحتفل، ونادي Bo التعليميّ (النقل قبل مئة عام) والمناسبات. لكلّ وحدة درس كلمات، وقصّة بقيمتها، ودرس قواعد وأغنية، ودرس ثقافة ومهارات وأصوات. أنشطة تفاعليّة: حفريّة أثريّة ننظّف فيها التربة بالفرشاة بهدوء وعناية لنكتشف العملات والجرّة والخوذة، وتقويم نختار فيه التواريخ بالأعداد الترتيبيّة، وفرز الهوايات والأماكن والمدينة بين الماضي والحاضر وأصوات /əʊ/ و/ɔɪ/ و/aʊ/ ونهايات -ed، مع تمارين كتاب الأنشطة.", en: "The Team Together Grade 4 book, semester 2, in order: Hamed's message from Ajloun, hobbies, our town, our history, let's celebrate, Bo's Learning Club (transport 100 years ago) and festivals. Each unit has a words lesson, a story with its value, a grammar and song lesson and a culture, skills and phonics lesson. Activities: an archaeology dig where you brush the soil slowly and carefully to find coins, a jug and a helmet, a calendar for ordinal dates, and sorting hobbies, places, the town then and now, the sounds /əʊ/, /ɔɪ/, /aʊ/ and -ed endings, with activity-book practice." },
    objectives: [{ ar: "يسمّي الهوايات وأماكن المدينة والمكتشفات الأثريّة والمناسبات", en: "Hobbies, places in town, historical finds and celebrations" }, { ar: "يستعمل can وظروف الحال وwas/were والماضي البسيط المنتظم وغير المنتظم", en: "can, adverbs of manner, was/were and the past simple" }, { ar: "يميّز الأصوات /əʊ/ و/ɔɪ/ و/aʊ/ ونهايات -ed ويقرأ ويكتب نماذج ويوميّات ودعوات", en: "Sounds /əʊ/, /ɔɪ/, /aʊ/ and -ed; forms, diaries and invitations" }],
    sample: true,
  },
  {
    slug: "g4-social-t2", format: "lesson", title: { ar: "الدراسات الاجتماعيّة · الصف الرابع · الفصل الثاني", en: "Grade 4 Social Studies · Term 2" }, subject: { ar: "دراسات اجتماعية", en: "Social studies" },
    grades: { ar: "الصف الرابع", en: "Grade 4" }, minutes: 345,
    summary: { ar: "كتاب الدراسات الاجتماعيّة للصف الرابع، الفصل الثاني، بالترتيب: نحيا معاً، ومشاركتي في مجتمعي، والعالم من حولي، والخرائط الجغرافيّة. أنشطة تفاعليّة: المجموعة الشمسيّة بكواكبها الثمانية، ودوران الأرض حول محورها وحول الشمس والفصول الأربعة، والمناطق الحراريّة، والتبديل بين الخريطة الطبيعيّة والسياسيّة، وعناصر الخريطة والجهات الثمانية، وخريطة دول بلاد الشام والعراق وشبه الجزيرة العربيّة، مع فرز الحقائق والآراء والحقوق والواجبات. وفي كلّ درس فيديو من QAIRA.", en: "The Jordanian Grade 4 social studies book, term 2, in order: living together, taking part in my community, the world around me, and geographic maps. Activities: the solar system and its eight planets, Earth's daily and yearly motion and the four seasons, the thermal zones, switching between natural and political maps, map elements and the eight directions, and a map of the Levant, Iraq and the Arabian Peninsula, plus sorting facts and opinions and rights and duties, with a QAIRA-made video per lesson (Arabic only)." },
    objectives: [{ ar: "يحترم الآخرين ويحاور ويميّز الحقيقة من الرأي ويعرف حقوقه وواجباته", en: "Respect, dialogue, fact vs opinion, rights and duties" }, { ar: "يصف المجموعة الشمسيّة وحركة الأرض والمناطق الحراريّة", en: "The solar system, Earth's motion and thermal zones" }, { ar: "يقرأ الخريطة وأنواعها ويتعرّف دول المشرق العربيّ وعواصمها", en: "Read maps and know the Arab states of Asia and their capitals" }],
    sample: true,
  },
  {
    slug: "g4-science-t1", format: "lesson", title: { ar: "العلوم · الصف الرابع · الفصل الأول", en: "Grade 4 Science · Term 1" }, subject: { ar: "علوم", en: "Science" },
    grades: { ar: "الصف الرابع", en: "Grade 4" }, minutes: 200,
    summary: { ar: "كتاب العلوم للصف الرابع، الفصل الأول، بالترتيب: تصنيف الكائنات الحيّة وممالكها، ودورات حياة النباتات والحيوانات والعلاقات بينها، وجسم الإنسان وصحّته، والمادّة وتغيّراتها. ستّة مختبرات باليد: يسحب الطفل الحيوانات في مفتاح التصنيف، وينقل حبوب اللقاح بالنحلة ويزرع البذرة، ويرتّب دورة حياة الضفدع حول البركة، ويراقب عفن الخبز أسبوعاً، ويزن بالميزان الإلكترونيّ ويقيس الحجم بالمخبار، ويذيب الجليد ويشعل الشمعة، وكلّ درس بفيديو من QAIRA.", en: "The Grade 4 science book, term 1, in order: classifying living things and the six kingdoms, plant and animal life cycles and relationships, the human body and health, and matter and its changes. Six hands-on labs: walk animals down a classification key, pollinate a flower with a bee and plant the seed, build the frog's life cycle round a pond, watch bread mould for a week, weigh on a scale and measure volume in a cylinder, melt ice and burn a candle, plus a QAIRA-made video per lesson (Arabic only)." },
    objectives: [{ ar: "يصنّف الكائنات الحيّة ويستخدم مفتاح التصنيف", en: "Classify living things with a key" }, { ar: "يصف دورات حياة النباتات والحيوانات والعلاقات بينها", en: "Plant and animal life cycles and relationships" }, { ar: "يقيس الكتلة والحجم ويميّز التغيّر الفيزيائيّ من الكيميائيّ", en: "Mass, volume, physical vs chemical change" }],
    sample: true,
  },
  {
    slug: "g4-science-t2", format: "lesson", title: { ar: "العلوم · الصف الرابع · الفصل الثاني", en: "Grade 4 Science · Term 2" }, subject: { ar: "علوم", en: "Science" },
    grades: { ar: "الصف الرابع", en: "Grade 4" }, minutes: 420,
    summary: { ar: "كتاب العلوم للصف الرابع، الفصل الثاني، بالترتيب: الضوء، وحركة الأرض، والقوّة والطاقة، والكهرباء، والموارد الطبيعيّة في البيئة، مع مراجعة كلّ وحدة وإثرائها. أحد عشر مختبراً افتراضيّاً: الضوء يسير في خطوط مستقيمة، والانعكاس المنتظم وغير المنتظم، والموادّ الشفّافة والمعتمة، والظلّ مع الشمس والمصباح، ودوران الأرض والليل والنهار، والفصول الأربعة على المدار، وقوى التلامس والتأثير عن بعد، وطاقة الوضع والطاقة الحركيّة، والدارة الكهربائيّة، والموادّ الموصلة والعازلة، ودورة الماء. وفي كلّ درس فيديو من QAIRA.", en: "The Jordanian Grade 4 science book, term 2, in order: light, the Earth's motion, force and energy, electricity, and natural resources, with each unit's review and enrichment. Eleven virtual labs: light in straight lines, regular and diffuse reflection, transparent and opaque materials, shadows from the Sun and a torch, day and night, the four seasons on the orbit, contact and non-contact forces, potential and kinetic energy, a simple circuit, conductors and insulators, and the water cycle, with a QAIRA-made video per lesson (Arabic only)." },
    objectives: [{ ar: "يفسّر سير الضوء وانعكاسه وتكوّن الظلال", en: "How light travels, reflects and makes shadows" }, { ar: "يفسّر الليل والنهار والفصول الأربعة بحركة الأرض", en: "Day, night and the seasons from the Earth's motion" }, { ar: "يميّز القوى وأشكال الطاقة ويركّب دارة كهربائيّة", en: "Forces, energy, and building a circuit" }, { ar: "يصنّف الموارد الطبيعيّة ويصف دورة الماء", en: "Natural resources and the water cycle" }],
    sample: true,
  },
  {
    slug: "g4-islamic-t2", format: "lesson", title: { ar: "التربية الإسلاميّة · الصف الرابع · الفصل الثاني", en: "Grade 4 Islamic Studies · Term 2" }, subject: { ar: "تربية إسلامية", en: "Islamic studies" },
    grades: { ar: "الصف الرابع", en: "Grade 4" }, minutes: 620,
    summary: { ar: "كتاب التربية الإسلاميّة للصف الرابع، الفصل الثاني، بالترتيب: سورتا البلد والضحى حفظاً، وسورتا المعارج والمزّمّل تلاوةً، مع قارئ المصحف (أستمع، أردّد، أحفظ) وتسميع بالميكروفون، واسم الله العظيم، والإيمان بالكتب الإلهيّة، وقصّة السيّدة آسية، وأبو بكر الصدّيق، والمسلمون في شعب أبي طالب، وحديثا «تهادوا تحابّوا» و«ليس منّا من لم يرحم صغيرنا»، ومكانة المسجد وآدابه، وصلاتا الجماعة والجمعة، والاحترام. في كلّ درس فيديو من QAIRA بوقفات وأسئلة، وأنشطة تصنيف ومطابقة وترتيب، وتمارين كتاب التمارين.", en: "The Jordanian Grade 4 Islamic studies book, term 2, in order: memorising Al-Balad and Ad-Duha and reciting Al-Ma'arij and Al-Muzzammil on a Quran reader with a microphone recitation check, Allah the Magnificent, belief in the revealed books, the story of Asiya, Abu Bakr as-Siddiq, the boycott in Shi'b Abi Talib, hadiths on gifts and on mercy and respect for elders, the mosque and its manners, congregational and Friday prayer, and respect, with a QAIRA-made video and sorting activities per lesson (Arabic only)." },
    objectives: [{ ar: "يحفظ سورتي البلد والضحى ويتلو سورتي المعارج والمزّمّل", en: "Memorise Al-Balad and Ad-Duha; recite Al-Ma'arij and Al-Muzzammil" }, { ar: "يعرف الكتب الإلهيّة وأحكام صلاة الجماعة والجمعة وآداب المسجد", en: "The revealed books, congregational and Friday prayer, mosque manners" }, { ar: "يحفظ الأحاديث ويقتدي بالصحابة ويتحلّى بالاحترام", en: "Memorise the hadiths, follow the companions, practise respect" }],
    sample: true,
  },
  {
    slug: "g4-math-t2", format: "lesson", title: { ar: "الرياضيات · الصف الرابع · الفصل الثاني", en: "Grade 4 Maths · Term 2" }, subject: { ar: "رياضيات", en: "Maths" },
    grades: { ar: "الصف الرابع", en: "Grade 4" }, minutes: 900,
    summary: { ar: "كتاب الرياضيات للصف الرابع، الفصل الثاني، بالترتيب: الكسور، والأعداد العشريّة، والأنماط والمعادلات، والقياس، والإحصاء والاحتمال. الكسور تُكتب مكدّسة كما في الكتاب، ويلوّن الطالب شرائط الكسور وفطائرها ويشطب منها ليطرح، ويكتب الكسر والعدد الكسريّ في صناديق البسط والمقام، ويظلّل شبكة الأعشار والأجزاء من مئة، ويكمل الأنماط بقفزاتها وجداول آلة المدخلات والمخرجات، ويحوّل الوحدات بسلسلة km ← m ← cm ← mm، ويرسم التمثيل بالنقاط، ويدير قرص الاحتمالات بنفسه، مع تمارين كتاب التمارين وفيديو من QAIRA لكلّ درس.", en: "Grade 4 maths, term 2, in book order: fractions, decimals, patterns and equations, measurement, and statistics and probability. Fractions are stacked as in the book; children shade and cross out fraction strips and pies, type fractions and mixed numbers, shade tenths and hundredths grids, complete patterns and input/output machines, convert units along the km → m → cm → mm chain, build dot plots and spin a real probability spinner, with exercise-book practice and a QAIRA-made video per lesson." },
    objectives: [{ ar: "يجد الكسور المتكافئة ويجمع الكسور المتشابهة ويقارنها", en: "Equivalent, like and mixed fractions" }, { ar: "يقرأ الأعداد العشريّة ويحوّلها ويقارنها ويقرّبها", en: "Read, convert, compare and round decimals" }, { ar: "يكمل الأنماط ويكتب المعادلات ويحوّل وحدات القياس", en: "Patterns, equations and unit conversion" }],
    sample: true,
  },
  {
    slug: "g3-arabic-t1", format: "lesson", title: { ar: "العربية لغتي · الصف الثالث · الفصل الأول", en: "Grade 3 Arabic · Term 1" }, subject: { ar: "لغة عربية", en: "Arabic" },
    grades: { ar: "الصف الثالث", en: "Grade 3" }, minutes: 480,
    summary: { ar: "الفصل الأوّل من «العربية لغتي» للصفّ الثالث بوحداته الخمس: من قصص القرآن، ووطني الأجمل، وكوكبنا مسؤوليّتنا، وطعامي المفضّل، ومهنتي مستقبلي. في كلّ وحدة: استماع وتحدّث وقراءة بقصص من QAIRA (صاحب الجنّتين، حوت يونس، برقش الكنز العظيم، في الريف الجميل، بنك من نوع خاصّ، أحلام تطير)، ونشيد، وإملاء وخطّ، وبناء اللغة. أنشطة باليد: يسحب الطفل الكلمات إلى اللام الشمسيّة أو القمريّة، ويصيد الأفعال بالشبكة، ويُدخل الخراف إلى حظيرة واو الجماعة، ويصف الفاكهة بعجلة الحواسّ، ويرمي السهام على كان وأخواتها، وكلّ درس بفيديو من QAIRA.", en: "Grade 3 «Arabic Is My Language», term 1, five units: Quran stories, My beautiful homeland, Our planet is our responsibility, My favourite food and My future job. Each unit has listening, speaking and reading with QAIRA-written stories, a nasheed, spelling and handwriting, and grammar. Hands-on activities: drag words to the sun or moon lam, net the verbs, herd the sheep into the plural-waw pen, describe fruit on a senses wheel, and throw darts at kana and its sisters, with a QAIRA-made video per lesson." },
    objectives: [{ ar: "يستمع ويتحدّث ويقرأ بطلاقة وفهم، ويتمثّل أساليب الاستفهام والتعجّب والنداء والأمر", en: "Listen, speak and read fluently; questions, exclamations, calls and commands" }, { ar: "يكتب اللام الشمسيّة والقمريّة وهذا وذلك والذي والألف بعد واو الجماعة كتابة صحيحة", en: "Spell sun/moon lam, demonstratives, relatives and the plural alif" }, { ar: "يبني الجملة الاسميّة والفعليّة ويستعمل المضارع مع الضمائر وكان وأخواتها", en: "Nominal and verbal sentences, present tense with pronouns, kana and its sisters" }],
    sample: true,
  },
  {
    slug: "g3-arabic-t2", format: "lesson", title: { ar: "العربية لغتي · الصف الثالث · الفصل الثاني", en: "Grade 3 Arabic · Term 2" }, subject: { ar: "لغة عربية", en: "Arabic" },
    grades: { ar: "الصف الثالث", en: "Grade 3" }, minutes: 480,
    summary: { ar: "الفصل الثاني من «العربية لغتي» للصف الثالث بالترتيب: كنز الأمانة، وأحرس بلدي، وقصص عالميّة، وأزرع أرضي، وطرائف ونوادر. لكلّ وحدة استماع وتحدّث، وقصّة قراءة بطلاقة وفهم مع نشيدها وقصّة إضافيّة من كتاب التمارين، وكتابة وإملاء وخطّ نسخ وأشكال كتابيّة (بطاقات التهنئة والوصف والشكر والدعوة والرسالة)، وأبني لغتي، مع أنشطة تصنيف تفاعليّة: علامات الترقيم، والهمزات الثلاث، والألف الفارقة، وحروف العطف، والنفي والنهي، وكلّ درس بفيديو من QAIRA.", en: "Term 2 of the Jordanian Grade 3 Arabic book, in order: the treasure of honesty, guarding my country, world stories, I plant my land, and funny tales. Each unit has listening, speaking, a reading story with its song plus an extra story from the exercise book, writing, dictation, naskh handwriting and written forms (greeting, description, thank-you and invitation cards and a letter), and grammar patterns, with interactive sorting activities and a QAIRA-made video per lesson (Arabic only)." },
    objectives: [{ ar: "يميّز همزات الوصل والقطع والمدّ والألف الفارقة", en: "Hamza types and the separating alif" }, { ar: "يستعمل حروف العطف وأساليب النفي والنهي والنداء والتمنّي", en: "Conjunctions, negation, prohibition, vocative and wishing" }, { ar: "يكتب البطاقات والرسالة مكتملة العناصر", en: "Write cards and a letter with all their parts" }],
    sample: true,
  },
  {
    slug: "g2-arabic-t1", format: "lesson", title: { ar: "العربية لغتي · الصف الثاني · الفصل الأول", en: "Grade 2 Arabic · Term 1" }, subject: { ar: "لغة عربية", en: "Arabic" },
    grades: { ar: "الصف الثاني", en: "Grade 2" }, minutes: 450,
    summary: { ar: "الفصل الأوّل من «العربية لغتي» للصف الثاني بالترتيب: في حبّ الوطن، وكوكبنا، ومن قصص الحيوان، وأحبّ أن أكون، وقصص القرآن. لكلّ وحدة استماع وتحدّث، وقصّة قراءة بطلاقة وفهم مع نشيدها، وكتابة وإملاء وخطّ نسخ، وأبني لغتي، مع مختبرات باليد: يدير الطفل الكرة الأرضيّة بإصبعه فيرى الليل والنهار، ويرفع الشمس فيتبخّر الماء وتتجمّع القطرات وتمطر، ويُسقط الحصى في جرّة الغراب حتّى يرتفع الماء، ويصنّف اللامين الشمسيّة والقمريّة والهمزات والتاء المربوطة، وكلّ درس بفيديو من QAIRA.", en: "Term 1 of the Jordanian Grade 2 Arabic book, in order: love of the homeland, our planet, animal stories, I want to be, and Quran stories. Each unit has listening, speaking, a reading story with its song, writing, dictation and naskh handwriting, and grammar patterns, with hands-on labs (spin the Earth for day and night, lift the sun to drive the water cycle, drop pebbles into the crow's pitcher) and sorting activities, plus a QAIRA-made video per lesson (Arabic only)." },
    objectives: [{ ar: "يميّز اللام الشمسيّة والقمريّة والتاء المربوطة والهاء والألف المتطرّفة", en: "Sun/moon lam, ta marbuta vs ha, final alif forms" }, { ar: "يقرأ قصصاً بطلاقة وفهم ويحدّد عناصر القصّة", en: "Read stories fluently and name story elements" }, { ar: "يكتب بطاقة التعريف والأمنية والشكر والفقرة", en: "Write ID, wish and thank-you cards and a paragraph" }],
    sample: true,
  },
  {
    slug: "g2-arabic-t2", format: "lesson", title: { ar: "العربية لغتي · الصف الثاني · الفصل الثاني", en: "Grade 2 Arabic · Term 2" }, subject: { ar: "لغة عربية", en: "Arabic" },
    grades: { ar: "الصف الثاني", en: "Grade 2" }, minutes: 450,
    summary: { ar: "الفصل الثاني من «العربية لغتي» للصف الثاني بالترتيب: مدن بلدي، وبرنامجي المفضّل، ومن القصص العالميّة، والرياضة حياة، والصدق ينجي. لكلّ وحدة استماع وتحدّث، وقصّة قراءة بطلاقة وفهم مع نشيدها، وكتابة وإملاء وخطّ نسخ، وأبني لغتي، مع أنشطة تفاعليّة: خريطة الأردنّ، وتصنيف همزتي الوصل والقطع والتنوين وعلامات الترقيم، وكلّ درس بفيديو من QAIRA.", en: "Term 2 of the Jordanian Grade 2 Arabic book, in order: my country's cities, my favourite programme, world stories, sport is life and honesty saves. Each unit has listening, speaking, a reading story with its song, writing, dictation and naskh handwriting, and grammar patterns, with interactive activities (a Jordan map, sorting hamza types, tanween and punctuation) and a QAIRA-made video per lesson (Arabic only)." },
    objectives: [{ ar: "يميّز همزتي الوصل والقطع والتنوين", en: "Hamzat al-wasl/al-qat' and tanween" }, { ar: "يقرأ قصصاً بطلاقة وفهم ويتمثّل الأساليب", en: "Read stories fluently with expression" }, { ar: "يكتب بطاقات التهنئة والدعوة والفقرة", en: "Write greeting and invitation cards and a paragraph" }],
    sample: true,
  },
  {
    slug: "g3-math-t1", format: "lesson", title: { ar: "الرياضيات · الصف الثالث · الفصل الأول", en: "Grade 3 Maths · Term 1" }, subject: { ar: "رياضيات", en: "Maths" },
    grades: { ar: "الصف الثالث", en: "Grade 3" }, minutes: 900,
    summary: { ar: "كتاب الرياضيات للصف الثالث، الفصل الأول، بالترتيب: الأعداد ضمن 9999، والجمع، والطرح، وحقائق الضرب، وحقائق القسمة، والهندسة. أدوات باليد: يسحب الطفل مكعّب الألف وقطع المئات والعشرات والآحاد إلى لوحة المنازل، ويجمع ويطرح أعداداً من أربع منازل عموديّاً فيحمل ويعيد التجميع بلمسة، ويوزّع القطع بالتساوي ويجد الباقي، ويدير ضلع الزاوية بإصبعه ليصنع زاوية قائمة أو حادّة أو منفرجة ويتحقّق بزاوية الورقة، ويتسابق في تحدّي حقائق الضرب والقسمة، وكلّ درس بفيديو من QAIRA.", en: "The Grade 3 maths book, term 1, in order: numbers to 9999, addition, subtraction, multiplication facts, division facts and geometry. Hands-on tools: drag the thousand cube and hundreds, tens and ones onto a place-value mat, add and subtract four-digit numbers in columns with a tap to carry or regroup, share counters equally and find the remainder, turn an angle's arm by hand to make right, acute and obtuse angles and check with a paper corner, and race through times-table and division fact drills, with a QAIRA-made video per lesson (Arabic only)." },
    objectives: [{ ar: "يقرأ الأعداد ضمن 9999 ويكتبها ويقارنها ويرتّبها ويقرّبها إلى أقرب 10 أو 100 أو 1000", en: "Read, write, compare, order and round numbers to 9999" }, { ar: "يجمع ويطرح أعداداً من أربع منازل مع إعادة التجميع ويقدّر الناتج", en: "Add and subtract four-digit numbers with regrouping, and estimate" }, { ar: "يتقن حقائق الضرب والقسمة حتّى 10 ويجد الباقي", en: "Master multiplication and division facts to 10, with remainders" }, { ar: "يميّز النقطة والمستقيم والشعاع والقطعة، والزوايا، والمستقيمات المتوازية والمتعامدة", en: "Points, lines, rays, segments, angles, parallel and perpendicular lines" }],
    sample: true,
  },
  {
    slug: "g3-math-t2", format: "lesson", title: { ar: "الرياضيات · الصف الثالث · الفصل الثاني", en: "Grade 3 Maths · Term 2" }, subject: { ar: "رياضيات", en: "Maths" },
    grades: { ar: "الصف الثالث", en: "Grade 3" }, minutes: 1100,
    summary: { ar: "كتاب الرياضيات للصف الثالث، الفصل الثاني، بالترتيب: الضرب والقسمة على عدد من منزلة واحدة، والكسور، والزمن، والهندسة والقياس، والإحصاء والاحتمالات. في كلّ درس فيديو من QAIRA بوقفات وأسئلة، وأدوات تفاعليّة: الضرب العموديّ بالحمل، والقسمة الطويلة بالباقي، وشبكة يبني عليها الطفل أشكالاً بمساحة ومحيط محدّدين، والكسور على خطّ الأعداد، وتمثيل البيانات بالأعمدة، وأشكال فنّ والتقويم، مع تمارين الكتاب واختبار كلّ وحدة.", en: "The Jordanian Grade 3 maths book, term 2, in order: multiplying and dividing by one digit, fractions, time, geometry and measurement, and data and chance. Every lesson has a QAIRA-made video with stop questions and interactive tools: column multiplication with carrying, long division with remainders, a grid for building shapes of a given area and perimeter, fractions on a number line, bar graphs to draw, Venn diagrams and calendars, plus workbook practice and a test per unit (Arabic only)." },
    objectives: [{ ar: "يضرب ويقسم على عدد من منزلة واحدة مع الباقي", en: "Multiply and divide by one digit, with remainders" }, { ar: "يمثّل الكسور ويقارنها ويرتّبها", en: "Represent, compare and order fractions" }, { ar: "يقيس الزمن والطول والكتلة والسعة والمحيط والمساحة", en: "Time, length, mass, capacity, perimeter and area" }, { ar: "يمثّل البيانات ويفسّرها", en: "Represent and read data" }],
    sample: true,
  },
  {
    slug: "g3-islamic-t1", format: "lesson", title: { ar: "التربية الإسلامية · الصف الثالث · الفصل الأول", en: "Grade 3 Islamic Education · Term 1" }, subject: { ar: "تربية إسلامية", en: "Islamic Education" },
    grades: { ar: "الصف الثالث", en: "Grade 3" }, minutes: 260,
    summary: { ar: "كتاب التربية الإسلاميّة للصف الثالث، الفصل الأول، بالترتيب: نور الإيمان، وعلم وعمل، ورسالة الإسلام، ومكارم الأخلاق. يحفظ الطفل سورتي العلق والقدر مع القارئ ويسمّعهما بصوته، ويصلّي ركعة كاملة بتحريك المصلّي بإصبعه، ويزيل الأذى عن الشارع بيده، ويسعى بين الصفا والمروة سبعة أشواط حتّى يخرج ماء زمزم، وكلّ درس بفيديو من QAIRA.", en: "The Jordanian Grade 3 Islamic education book, term 1: the beginning of revelation, Surat al-Alaq and al-Qadr with recitation and memorisation, learning the Quran, the actions of prayer, two hadiths, the call to Islam, the messengers, manners of speech and the story of Hajar. Hands-on: pray one rak'a by moving the worshipper, clear harm from the road, and walk between as-Safa and al-Marwa to Zamzam, with a QAIRA-made video per lesson (Arabic only)." },
    objectives: [{ ar: "يتلو سورتي العلق والقدر ويحفظهما", en: "Recite and memorise al-Alaq and al-Qadr" }, { ar: "يؤدّي أعمال الصلاة بالترتيب", en: "Perform the actions of prayer in order" }, { ar: "يحفظ حديثي حبّ الخير وإماطة الأذى ويلتزم آداب الحديث", en: "Two hadiths and manners of speech" }],
    sample: true,
  },
  {
    slug: "g3-islamic-t2", format: "lesson", title: { ar: "التربية الإسلاميّة · الصف الثالث · الفصل الثاني", en: "Grade 3 Islamic Studies · Term 2" }, subject: { ar: "تربية إسلامية", en: "Islamic studies" },
    grades: { ar: "الصف الثالث", en: "Grade 3" }, minutes: 300,
    summary: { ar: "كتاب التربية الإسلاميّة للصف الثالث، الفصل الثاني، بالترتيب: العليم، وسورتا الأعلى والشمس مع قارئ المصحف (أستمع، أردّد، أحفظ) وتسميع بالميكروفون، وأحاديث الإرشاد إلى الخير وفضل الابتسامة، ومبطلات الوضوء والسنن الرواتب، والسابقون إلى الإسلام وحمزة بن عبد المطّلب رضي الله عنه، وبرّ الوالدين والأسرة. في كلّ درس فيديو من QAIRA وأنشطة تصنيف للمواقف والسلوكيّات.", en: "The Jordanian Grade 3 Islamic studies book, term 2, in order: Allah the All-Knowing, the surahs Al-A'la and Ash-Shams on a Quran reader (listen, repeat, memorise) with a microphone recitation check, hadiths on guiding to good and the virtue of smiling, what breaks wudu and the regular sunnah prayers, the first Muslims and Hamza ibn Abd al-Muttalib, and honouring parents and family, with a QAIRA-made video and sorting activities per lesson (Arabic only)." },
    objectives: [{ ar: "يتلو سورتي الأعلى والشمس ويحفظهما غيباً", en: "Recite and memorise Al-A'la and Ash-Shams" }, { ar: "يعرف مبطلات الوضوء والسنن الرواتب", en: "What breaks wudu and the sunnah prayers" }, { ar: "يحفظ الأحاديث ويقتدي بالصحابة ويبرّ والديه", en: "Memorise the hadiths, follow the companions, honour parents" }],
    sample: true,
  },
  {
    slug: "g3-english-t1", format: "lesson", title: { ar: "اللغة الإنجليزيّة · الصف الثالث · الفصل الأول", en: "Grade 3 English · Semester 1" }, subject: { ar: "لغة إنجليزية", en: "English" },
    grades: { ar: "الصف الثالث", en: "Grade 3" }, minutes: 440,
    summary: { ar: "كتاب اللغة الإنجليزيّة للصف الثالث، الفصل الأول، بالترتيب: العودة إلى المدرسة، ويوم سعيد، ولنتنكّر، ومركز الأنشطة، وأريد أن أكون معلّماً، ثمّ المراجعة ونادي الرياضيات (قراءة الساعة) والمناسبات (الشهور والفصول وعيد الاستقلال). أنشطة باليد: يدير الطفل عقرب الدقائق في ساعة حقيقيّة فتتغيّر السماء من الصباح إلى الليل، ويُلبس سامي ملابسه قطعةً قطعة (الجوارب قبل الحذاء)، ويوصل كلّ عامل إلى وسيلة النقل التي يذهب بها إلى عمله، وكلّ درس بقصّة وفيديو من QAIRA.", en: "The Grade 3 English book, semester 1, in order: back to school, It's a happy day!, Let's dress up!, The activity centre and I want to be a teacher!, then the language booster, the maths club (telling the time) and festivals (months and seasons, Independence Day). Hands-on activities: turn the minute hand of a real clock as the sky changes from morning to night, dress Sami piece by piece (socks before trainers), and send each worker to work on the right vehicle, with a story and a QAIRA-made video per lesson." },
    objectives: [{ ar: "يسمّي الأنشطة اليوميّة والملابس والهوايات والمهن ووسائل النقل", en: "Routines, clothes, activities, jobs and transport words" }, { ar: "يستعمل I don't / You're wearing / our, their / He plays / Does she…? / I want to be / by bus", en: "I don't, You're wearing, our/their, He plays, Does she…?, I want to be, by bus" }, { ar: "يقرأ الساعة ويقرأ الأصوات pl وbl وdr وtr وbr وsk وsw وst وwh", en: "Tell the time; phonics pl, bl, dr, tr, br, sk, sw, st, wh" }],
    sample: true,
  },
  {
    slug: "g3-english-t2", format: "lesson", title: { ar: "اللغة الإنجليزيّة · الصف الثالث · الفصل الثاني", en: "Grade 3 English · Term 2" }, subject: { ar: "لغة إنجليزية", en: "English" },
    grades: { ar: "الصف الثالث", en: "Grade 3" }, minutes: 400,
    summary: { ar: "كتاب Team Together للصف الثالث، الفصل الثاني، بالترتيب: يومي المفضّل، والمزرعة، والغابة والتخييم، والبيت وحروف الجرّ، والحيوانات البرّيّة والطعام، ونادي التعلّم (أماكن المدينة والخرائط) والمناسبات. لكلّ وحدة درس كلمات، وقصّة بقيمتها، ودرس قواعد وقراءة، ودرس ثقافة أردنيّة وأصوات. أنشطة تفاعليّة: غرفة جلوس نضع فيها الأشياء خلف الكنبة وأمامها وبجانبها وبين رفوف الكتب، ولعبة البحث عن الأدلّة في غرف البيت، وتلبيس الدمية، وفرز الكلمات حسب الصوت، مع تمارين كتاب الأنشطة.", en: "The Team Together Grade 3 book, term 2, in order: my favourite day, the farm, the forest and camping, the home and prepositions, wild animals and food, and the learning club (places in town and maps) and festivals. Each unit has a words lesson, a story with its value, a grammar and reading lesson and a Jordan culture and phonics lesson. Activities: a living room where things go behind, in front of, next to and between, a room-by-room clue hunt, dressing a doll and sorting words by sound, with activity-book practice." },
    objectives: [{ ar: "يسمّي حيوانات المزرعة والبرّيّة وأدوات التخييم والأثاث والطعام", en: "Farm and wild animals, camping objects, furniture and food" }, { ar: "يستعمل Is it …ing / Have you got / There's / Can … / Is there", en: "Is it …ing, Have you got, There's, Can, Is there" }, { ar: "يميّز الأصوات ng, cl, fl, sl, ck, fr, gr, cr", en: "Sounds ng, cl, fl, sl, ck, fr, gr, cr" }],
    sample: true,
  },
  {
    slug: "g3-social-t1", format: "lesson", title: { ar: "الدراسات الاجتماعية · الصف الثالث · الفصل الأول", en: "Grade 3 Social Studies · Term 1" }, subject: { ar: "دراسات اجتماعية", en: "Social Studies" },
    grades: { ar: "الصف الثالث", en: "Grade 3" }, minutes: 200,
    summary: { ar: "كتاب الدراسات الاجتماعيّة للصف الثالث، الفصل الأول، بالترتيب: واجبي ومسؤوليّتي، والمواطنة، وأعتزّ بوطني. أنشطة باليد: يرتّب الطفل غرفته، ويفرز النفايات في حاويات إعادة التدوير، ويغلق الصنبور ويطفئ الضوء ويركّب لوحاً شمسيّاً، ويبني علم الأردنّ، ويصنّف الحقائق والآراء والقواعد وإنجازات جلالة الملك، وكلّ درس بفيديو من QAIRA.", en: "The Jordanian Grade 3 social studies book, term 1, in order: my duties and responsibility, citizenship, and pride in my homeland. Hands-on activities: tidy a bedroom, sort litter into recycling bins, close the tap, switch off the light and mount a solar panel, build the flag of Jordan, and sort facts vs opinions, rules by place and the King's achievements, with a QAIRA-made video per lesson (Arabic only)." },
    objectives: [{ ar: "يتحمّل مسؤوليّاته في الأسرة والمدرسة والمجتمع والوطن", en: "Responsibilities at home, school, community and homeland" }, { ar: "يعبّر عن رأيه بأدب ويلتزم بالأنظمة ويحافظ على الموارد", en: "Opinion, rules and natural resources" }, { ar: "يتعرّف إلى جلالة الملك ووليّ العهد ورموز الوطن", en: "The King, the Crown Prince and national symbols" }],
    sample: true,
  },
  {
    slug: "g3-social-t2", format: "lesson", title: { ar: "الدراسات الاجتماعيّة · الصف الثالث · الفصل الثاني", en: "Grade 3 Social Studies · Term 2" }, subject: { ar: "دراسات اجتماعية", en: "Social studies" },
    grades: { ar: "الصف الثالث", en: "Grade 3" }, minutes: 180,
    summary: { ar: "كتاب الدراسات الاجتماعيّة للصف الثالث، الفصل الثاني، بالترتيب: حياتنا بين الماضي والحاضر، والمعالم الطبيعيّة لسطح الأرض، ووطني الأردنّ. أنشطة تفاعليّة: خطّ زمن التجارة ورحلة الحليب والقمح، وسوق المستهلك الذكيّ بعشرة دنانير وحصّالة، ومستكشف سطح الأرض، وحارس البيئة، والجهات الثمانية، وعناصر خريطة الأردنّ، وخرائط معالم الأردنّ الطبيعيّة وآثاره. وفي كلّ درس فيديو من QAIRA.", en: "The Jordanian Grade 3 social studies book, term 2, in order: our life between past and present, the natural features of the Earth's surface, and my homeland Jordan. Activities: timelines of trade, milk and bread, a smart-shopper market with ten dinars and a piggy bank, a landforms explorer, an environment guard, the eight directions, the parts of a map of Jordan, and maps of Jordan's natural landmarks and antiquities, with a QAIRA-made video per lesson (Arabic only)." },
    objectives: [{ ar: "يميّز مظاهر التطوّر ومراحل التجارة والإنتاج ويستهلك بذكاء", en: "Progress, trade, production and smart consumption" }, { ar: "يتعرّف معالم سطح الأرض ومعالم الأردنّ ويحافظ على البيئة", en: "Landforms, Jordan's landmarks and caring for the environment" }, { ar: "يقرأ الخريطة بعناصرها وجهاتها ويتعرّف آثار وطنه", en: "Read a map, the eight directions and Jordan's antiquities" }],
    sample: true,
  },
  {
    slug: "g3-science-t1", format: "lesson", title: { ar: "العلوم · الصف الثالث · الفصل الأول", en: "Grade 3 Science · Term 1" }, subject: { ar: "علوم", en: "Science" },
    grades: { ar: "الصف الثالث", en: "Grade 3" }, minutes: 220,
    summary: { ar: "كتاب العلوم للصف الثالث، الفصل الأول، بالترتيب: الكائنات الحيّة (دورات الحياة، والسلوك، والأنظمة البيئيّة)، والمادّة (حالاتها والكتلة والمخاليط)، والقوى والآلات البسيطة. ثمانية مختبرات باليد: يرتّب الطفل دورة حياة الدجاجة على عجلة، ويرسم أسهم الشبكة الغذائيّة بإصبعه، ويسكب الماء ويضغط البالون، ويزن بالميزان ذي الكفّتين، ويهزّ الغربال ويجذب المسامير بالمغناطيس، ويعلّق الأجسام في الميزان النابضيّ، ويحرّك نقطة ارتكاز السيسو، ويرفع العلم بالبكرة، وكلّ درس بفيديو من QAIRA.", en: "The Grade 3 science book, term 1, in order: living things (life cycles, behaviour, ecosystems), matter (states, mass and mixtures), and forces and simple machines. Eight hands-on labs: build a hen's life cycle, draw a food web by finger, pour water and squeeze a balloon, weigh on a two-pan balance, sieve and use a magnet, hang things on a spring scale, move a seesaw's pivot and raise a flag with a pulley, plus a QAIRA-made video per lesson (Arabic only)." },
    objectives: [{ ar: "يرتّب مراحل دورات الحياة ويميّز السلوك الفطريّ والمتعلَّم", en: "Order life cycles; innate vs learned behaviour" }, { ar: "يصف حالات المادّة ويقيس الكتلة ويفصل المخاليط", en: "States of matter, mass and separating mixtures" }, { ar: "يفسّر الجاذبيّة والوزن ويستخدم الآلات البسيطة", en: "Gravity, weight and simple machines" }],
    sample: true,
  },
  {
    slug: "g3-science-t2", format: "lesson", title: { ar: "العلوم · الصف الثالث · الفصل الثاني", en: "Grade 3 Science · Term 2" }, subject: { ar: "علوم", en: "Science" },
    grades: { ar: "الصف الثالث", en: "Grade 3" }, minutes: 235,
    summary: { ar: "كتاب العلوم للصف الثالث، الفصل الثاني، بالترتيب: المادّة، والأرض ومكوّناتها، وسلامة الإنسان وصحّته، مع مراجعة كلّ وحدة وإثرائها. مختبرات افتراضيّة: جُسيمات المادّة في حالاتها الثلاث، وميزان ذو كفّتين بالعيارات، وفصل المخاليط بالمغناطيس والغربال والترشيح، وأشكال اليابسة والماء، وتكوّن الأحفورة، والحواسّ التي تنبّه إلى الخطر، والشارع الآمن. وفي كلّ درس فيديو من QAIRA.", en: "The Jordanian Grade 3 science book, term 2, in order: matter, the Earth and its parts, and human safety and health, with each unit's review and enrichment. Virtual labs: particles in the three states, a two-pan balance with gram masses, separating mixtures by magnet, sieve and filter, landforms and water, how a fossil forms, the senses that warn of danger, and a safe street, with a QAIRA-made video per lesson (Arabic only)." },
    objectives: [{ ar: "يقارن حالات المادّة ويقيس الكتلة ويفصل المخاليط", en: "Compare states of matter, measure mass, separate mixtures" }, { ar: "يميّز أشكال اليابسة والماء ويصف تكوّن الأحافير", en: "Landforms, water bodies and how fossils form" }, { ar: "يحدّد مصادر الخطر ويتّبع السلوكات السليمة", en: "Hazard sources and safe behaviour" }],
    sample: true,
  },
  {
    slug: "g2-math-t1", format: "lesson", title: { ar: "الرياضيات · الصف الثاني · الفصل الأول", en: "Grade 2 Maths · Term 1" }, subject: { ar: "رياضيات", en: "Maths" },
    grades: { ar: "الصف الثاني", en: "Grade 2" }, minutes: 800,
    summary: { ar: "كتاب الرياضيات للصف الثاني، الفصل الأول، بالترتيب: الأعداد ضمن ثلاث منازل، ومقارنة الأعداد وترتيبها وتقريبها، والجمع، والطرح، ومعالجة البيانات. أدوات باليد: يسحب الطفل قطع المئات والعشرات والآحاد إلى لوحة المنازل ليكوّن العدد، ويجمع ويطرح عموديّاً فيحمل ويعيد التجميع بلمسة، ويدحرج كرة التقريب على التلّة إلى أقرب عشرة أو مئة، ويسحب العلم على خطّ الأعداد، ويرسم إشارات العدّ في جدول البيانات، وكلّ درس بفيديو من QAIRA.", en: "The Grade 2 maths book, term 1, in order: three-digit numbers, comparing, ordering and rounding, addition, subtraction and data. Hands-on tools: drag hundreds, tens and ones blocks onto a place-value mat, add and subtract in columns carrying and regrouping with a tap, roll the rounding ball down the hill, drag a flag along the number line, and draw tally marks, with a QAIRA-made video per lesson (Arabic only)." },
    objectives: [{ ar: "يقرأ الأعداد ضمن 999 ويكتبها ويمثّلها ويقارنها ويرتّبها ويقرّبها", en: "Read, write, model, compare, order and round numbers to 999" }, { ar: "يجمع ويطرح أعداداً من ثلاث منازل مع إعادة التجميع ويقدّر الناتج", en: "Add and subtract three-digit numbers with regrouping, and estimate" }, { ar: "يجمع البيانات وينظّمها ويمثّلها بالصور وجداول الإشارات", en: "Collect, organise and show data in pictographs and tally tables" }],
    sample: true,
  },
  {
    slug: "g2-math-t2", format: "lesson", title: { ar: "الرياضيات · الصف الثاني · الفصل الثاني", en: "Grade 2 Maths · Term 2" }, subject: { ar: "رياضيات", en: "Maths" },
    grades: { ar: "الصف الثاني", en: "Grade 2" }, minutes: 900,
    summary: { ar: "كتاب الرياضيات للصف الثاني، الفصل الثاني، بالترتيب: الضرب، والقسمة، والكسور والأشكال الهندسيّة، والزمن والنقود، والقياس. في كلّ درس فيديو من QAIRA بوقفات وأسئلة، وأدوات تفاعليّة: شبكات يلوّنها الطفل، وتوزيع الأشياء على الأطباق، وتحدّي السرعة في جداول الضرب والقسمة، وساعة تُضبط لأقرب 5 دقائق، والدنانير الأردنيّة الورقيّة والمعدنيّة، ومسطرة بالسنتيمتر، مع تمارين الكتاب واختبار كلّ وحدة.", en: "The Jordanian Grade 2 maths book, term 2, in order: multiplication, division, fractions and shapes, time and money, and measurement. Every lesson has a QAIRA-made video with stop questions and interactive tools: arrays to shade, sharing onto plates, a times-table speed drill, a clock set to 5 minutes, Jordanian notes and coins, and a centimetre ruler, plus workbook practice and a test per unit (Arabic only)." },
    objectives: [{ ar: "يتقن حقائق الضرب والقسمة للأعداد 2، 3، 4، 5", en: "Multiplication and division facts for 2–5" }, { ar: "يتعرّف كسور الوحدة والمجسّمات والأشكال المستوية", en: "Unit fractions, solids and plane shapes" }, { ar: "يقرأ الوقت لأقرب 5 دقائق ويتعامل بالدينار", en: "Time to 5 minutes and the Jordanian dinar" }],
    sample: true,
  },
  {
    slug: "g2-english-t1", format: "lesson", title: { ar: "اللغة الإنجليزيّة · الصف الثاني · الفصل الأول", en: "Grade 2 English · Semester 1" }, subject: { ar: "لغة إنجليزية", en: "English" },
    grades: { ar: "الصف الثاني", en: "Grade 2" }, minutes: 440,
    summary: { ar: "كتاب اللغة الإنجليزيّة للصف الثاني، الفصل الأول، بالترتيب: الترحيب والأعداد والألوان، وألعابي، وأين قلمي، وحرّك جسمك، وعائلتي، ثمّ المراجعة والعلوم (الحواسّ الخمس) والمناسبات (عيد الاستقلال ويوم الأرض ومهرجان الطائرات الورقيّة). أنشطة باليد: يسحب الطفل الغطاء عن ألعاب الورشة السرّيّة، ويضع الأشياء في الخزانة وعلى الرفّ وتحت الطاولة كما تطلب المعلّمة، ويركّب الروبوت Gymbot قطعةً قطعة فيتحرّك، ويرسم وجهاً ويختار لون الشعر الصحيح، ويرفع الطائرات الورقيّة إلى السماء، وكلّ درس بقصّة وفيديو من QAIRA.", en: "The Grade 2 English book, semester 1, in order: hello, numbers and colours, toys, school things, the body, the family, then the language booster, science (the five senses) and festivals (Independence Day, Earth Day, Kite Festival Day). Hands-on activities: pull the cloth off the toys in the secret workshop, put things in the cupboard, on the shelf or under the table as the teacher says, build the robot Gymbot part by part until he moves, make a face and choose the right hair, and fly kites up into the sky, with a story and a QAIRA-made video per lesson." },
    objectives: [{ ar: "يسمّي الألعاب وأدوات المدرسة وأجزاء الجسم والوجه وأفراد العائلة", en: "Toys, school things, body, face and family words" }, { ar: "يستعمل What's this? / Is it a…? / Where's…? in, on, under / I've got / He's got / Who's this?", en: "What's this?, Is it a…?, Where's…?, in/on/under, I've got, He's got, Who's this?" }, { ar: "يقرأ الأصوات i-e وa-e وsh وch وee وar وth", en: "Phonics i-e, a-e, sh, ch, ee, ar, th" }],
    sample: true,
  },
  {
    slug: "g2-english-t2", format: "lesson", title: { ar: "اللغة الإنجليزيّة · الصف الثاني · الفصل الثاني", en: "Grade 2 English · Term 2" }, subject: { ar: "لغة إنجليزية", en: "English" },
    grades: { ar: "الصف الثاني", en: "Grade 2" }, minutes: 320,
    summary: { ar: "كتاب Team Together للصف الثاني، الفصل الثاني، بالترتيب: الحيوانات، والطعام، والطقس والملابس، والبيت، ونادي التعلّم والمناسبات. لكلّ وحدة درس كلمات، وقصّة بقيمتها، ودرس قواعد، ودرس أصوات مع فقرة عن الأردنّ، وفيها أنشطة تفاعليّة: فرز الكلمات حسب الصوت، وتلبيس الدمية حسب الطقس، والبحث عن أفراد العائلة في غرف البيت، مع تمارين كتاب الأنشطة.", en: "The Team Together Grade 2 book, term 2, in order: animals, food, weather and clothes, home, and the learning club and festivals. Each unit has a words lesson, a story with its value, a grammar lesson and a phonics lesson with a Jordan culture page, plus activities: sorting words by sound, dressing for the weather and finding family members in the rooms of a house, with activity-book practice." },
    objectives: [{ ar: "يسمّي الحيوانات والطعام والطقس والملابس وغرف البيت", en: "Animals, food, weather, clothes and rooms" }, { ar: "يستعمل It's got / Do you like / I'm wearing / Where's", en: "It's got, Do you like, I'm wearing, Where's" }, { ar: "يميّز الأصوات ai, ea, ir, or, oo", en: "Sounds ai, ea, ir, or, oo" }],
    sample: true,
  },
  {
    slug: "g2-social-t1", format: "lesson", title: { ar: "الدراسات الاجتماعية · الصف الثاني · الفصل الأول", en: "Grade 2 Social Studies · Term 1" }, subject: { ar: "دراسات اجتماعية", en: "Social Studies" },
    grades: { ar: "الصف الثاني", en: "Grade 2" }, minutes: 220,
    summary: { ar: "كتاب الدراسات الاجتماعيّة للصف الثاني، الفصل الأول، بالترتيب: الأسرة في وطني، وحقوق الطفل، وأنا ومجتمعي. أنشطة باليد: يبني الطفل شجرة عائلته، ويجعل بيتاً فيه أخطار آمناً، ويعبر الشارع عند إشارة المرور، ويوصل طفلاً مريضاً إلى المستشفى في متاهة، ويصبّ القهوة العربيّة للضيوف من الدلّة، ويرفع علم الأردنّ، وكلّ درس بفيديو من QAIRA.", en: "The Jordanian Grade 2 social studies book, term 1, in order: the family, children's rights, and me and my community. Hands-on activities: build a family tree, make a home safe, cross at the traffic light, lead a sick child through a maze to the hospital, pour Arabic coffee for guests, and raise the flag of Jordan, with a QAIRA-made video per lesson (Arabic only)." },
    objectives: [{ ar: "يميّز الأسرة النواة والممتدّة ويلتزم آداب الحوار والاستئذان", en: "Family types, dialogue and manners" }, { ar: "يذكر حقوق الطفل: الأمن والصحّة والتعليم واللعب", en: "Children's rights: safety, health, education, play" }, { ar: "يميّز المدينة والقرية والبادية ويعتزّ بعادات وطنه ومناسباته ومهنه", en: "Communities, customs, national days and professions" }],
    sample: true,
  },
  {
    slug: "g2-social-t2", format: "lesson", title: { ar: "الدراسات الاجتماعيّة · الصف الثاني · الفصل الثاني", en: "Grade 2 Social Studies · Term 2" }, subject: { ar: "دراسات اجتماعية", en: "Social studies" },
    grades: { ar: "الصف الثاني", en: "Grade 2" }, minutes: 290,
    summary: { ar: "كتاب الدراسات الاجتماعيّة للصف الثاني، الفصل الثاني، بالترتيب: رحلة عبر الزمن، وحاجاتي ورغباتي، وأنا والعالم. في كلّ درس نشاط تفاعليّ: خطوط زمنيّة يرتّب فيها الطفل مصادر الضوء ووسائل النقل والمساكن والكتابة، وحصّالة يدّخر فيها ثمن الكرة بالدينار، وبيت يوقف فيه هدر الماء والكهرباء، وسلال التدوير، وخريطة العالم بقارّاتها ومحيطاتها، وخريطة الأردنّ بأشكال سطحه، وكلّ درس بفيديو من QAIRA.", en: "The Jordanian Grade 2 social studies book, term 2, in order: a journey through time, needs and wants, and me and the world. Every lesson has an interactive activity: time lines for light, transport, homes and writing, a piggy bank that saves dinars for a ball, a house whose water and power waste the child stops, recycling bins, a world map of continents and oceans, and a map of Jordan's landforms, with a QAIRA-made video per lesson (Arabic only)." },
    objectives: [{ ar: "يرتّب تطوّر حياة الإنسان عبر الزمن", en: "Order how life changed over time" }, { ar: "يدّخر ويرشّد الاستهلاك ويعيد التدوير", en: "Save, consume wisely and recycle" }, { ar: "يقرأ خريطة العالم وخريطة الأردنّ", en: "Read a world map and a map of Jordan" }],
    sample: true,
  },
  {
    slug: "g2-science-t1", format: "lesson", title: { ar: "العلوم · الصف الثاني · الفصل الأول", en: "Grade 2 Science · Term 1" }, subject: { ar: "علوم", en: "Science" },
    grades: { ar: "الصف الثاني", en: "Grade 2" }, minutes: 200,
    summary: { ar: "كتاب العلوم للصف الثاني، الفصل الأول، بالترتيب: خصائص الكائنات الحيّة وصفاتها، وتفاعل الكائنات الحيّة في البيئة، والأرض والشمس. مختبرات باليد: يزرع الطفل العدس ويسقيه ويحرّك الشمس أسبوعين ثمّ يقيس طوله بالمسطرة، ويطابق صغار الأرانب بآبائها، وينقل الحيوانات إلى مأواها، ويبحث بعدسة مكبّرة عن حيوانات مموّهة، ويفحص الصخور والتربة، وينفخ على الرمل ويسكب الماء ليرى التعرية، ويُبعد كرات متساوية ليفهم لماذا تبدو الشمس كبيرة، وكلّ درس بفيديو من QAIRA.", en: "The Jordanian Grade 2 science book, term 1, in order: features of living things, living things in their environment, and the Earth and the Sun. Hands-on labs: grow lentils and measure them, match young rabbits to their parents, take animals to their shelters, hunt for camouflaged animals with a magnifying glass, examine rocks and soil, blow and pour on sand to see erosion, and roll equal balls away to see why the Sun looks big, with a QAIRA-made video per lesson (Arabic only)." },
    objectives: [{ ar: "يذكر خصائص الكائنات الحيّة ويفسّر الوراثة", en: "Features of living things and heredity" }, { ar: "يوضّح المأوى والسلسلة الغذائيّة والتكيّف", en: "Shelter, food chains and adaptation" }, { ar: "يفسّر التجوية والتعرية ولماذا تبدو الشمس كبيرة", en: "Weathering, erosion and why the Sun looks big" }],
    sample: true,
  },
  {
    slug: "g2-science-t2", format: "lesson", title: { ar: "العلوم · الصف الثاني · الفصل الثاني", en: "Grade 2 Science · Term 2" }, subject: { ar: "علوم", en: "Science" },
    grades: { ar: "الصف الثاني", en: "Grade 2" }, minutes: 230,
    summary: { ar: "كتاب العلوم للصف الثاني، الفصل الثاني، بالترتيب: جسم الإنسان وصحّته، والصوت والضوء، والمادّة. في كلّ درس مختبر افتراضيّ: قلب ينبض ورئتان تتنفّسان، وأكواب الماء اليوميّة، وطبل يعلو صوته ويخفت، ومسطرة تهتزّ بنغمة حادّة وغليظة، ومصباح يمرّ ضوؤه عبر موادّ مختلفة، وميزان ذو كفّتين، وملاعق تسخن، وماء يتجمّد ويتبخّر، وكلّ درس بفيديو من QAIRA.", en: "The Jordanian Grade 2 science book, term 2, in order: the human body and health, sound and light, and matter. Every lesson has a virtual lab: a beating heart and breathing lungs, daily water cups, a drum played soft and loud, a ruler twanged high and low, a flashlight shone through different materials, a two-pan balance, spoons that heat up, and water that freezes and evaporates, with a QAIRA-made video per lesson (Arabic only)." },
    objectives: [{ ar: "يسمّي أعضاء الجسم ووظائفها ويتّبع عادات صحّيّة", en: "Body organs, their jobs and healthy habits" }, { ar: "يصف خصائص الصوت ومصادر الضوء", en: "Properties of sound and sources of light" }, { ar: "يصف خصائص المادّة وحالاتها وتحوّلاتها", en: "Properties, states and changes of matter" }],
    sample: true,
  },
  {
    slug: "g2-islamic-t1", format: "lesson", title: { ar: "التربية الإسلامية · الصف الثاني · الفصل الأول", en: "Grade 2 Islamic Education · Term 1" }, subject: { ar: "تربية إسلامية", en: "Islamic Education" },
    grades: { ar: "الصف الثاني", en: "Grade 2" }, minutes: 260,
    summary: { ar: "كتاب التربية الإسلاميّة للصف الثاني، الفصل الأول، بالترتيب: الله ربّي، ومحمّد ﷺ رسولي، وديني يهديني، وأخلاقي حياتي. سور الفيل والشرح والتين على القارئ بالاستماع والترديد والتسميع والحفظ، وحديثا برّ الوالدين والصدق، وأنشطة باليد: يدير الطفل بوصلة نحو القبلة، ويتوضّأ خطوة بخطوة بصنبور يفتحه ويغلقه، ويرتّب غرفته ويكنس غبارها، وكلّ درس بفيديو من QAIRA.", en: "The Jordanian Grade 2 Islamic education book, term 1, in order. Surahs al-Fil, al-Sharh and al-Tin on the reader (listen, repeat, recite, memorise), hadiths on parents and truthfulness, and hands-on activities: turn a compass to the qibla, make wudu step by step at a tap you open and close, and tidy and sweep a bedroom, with a QAIRA-made video per lesson (Arabic only)." },
    objectives: [{ ar: "يتلو سور الفيل والشرح والتين ويحفظها", en: "Recite and memorise al-Fil, al-Sharh and al-Tin" }, { ar: "يعدّد أركان الإيمان ويؤدّي أعمال الوضوء بالترتيب", en: "Pillars of faith and the steps of wudu" }, { ar: "يحفظ حديثي برّ الوالدين والصدق ويتمثّل الأخلاق الحميدة", en: "Hadiths on parents and truthfulness, good manners" }],
    sample: true,
  },
  {
    slug: "g2-islamic-t2", format: "lesson", title: { ar: "التربية الإسلاميّة · الصف الثاني · الفصل الثاني", en: "Grade 2 Islamic Studies · Term 2" }, subject: { ar: "تربية إسلامية", en: "Islamic studies" },
    grades: { ar: "الصف الثاني", en: "Grade 2" }, minutes: 270,
    summary: { ar: "كتاب التربية الإسلاميّة للصف الثاني، الفصل الثاني، بالترتيب: القادر، وسور النصر وقريش والمسد والماعون مع قارئ المصحف (أستمع، أردّد، أحفظ) وتسميع بالميكروفون، والصلوات الخمس وركعاتها، ومهنة النبيّ ﷺ قبل البعثة، وأحاديث حسن الجوار وإتقان العمل، وحسن الخلق والصداقة واحترام المعلّم. في كلّ درس فيديو من QAIRA وأنشطة تصنيف للمواقف والسلوكيّات.", en: "The Jordanian Grade 2 Islamic studies book, term 2, in order: Allah the Able, the surahs An-Nasr, Quraysh, Al-Masad and Al-Ma'un on a Quran reader (listen, repeat, memorise) with a microphone recitation check, the five prayers and their rak'ahs, the Prophet's work before prophethood, hadiths on neighbours and doing work well, good manners, friendship and respecting the teacher, with a QAIRA-made video and sorting activities per lesson (Arabic only)." },
    objectives: [{ ar: "يتلو السور المقرّرة ويحفظها غيباً", en: "Recite and memorise the set surahs" }, { ar: "يحدّد أوقات الصلوات الخمس وعدد ركعاتها", en: "Prayer times and rak'ahs" }, { ar: "يحفظ الأحاديث ويتمثّل حسن الخلق", en: "Memorise the hadiths and live good manners" }],
    sample: true,
  },
  {
    slug: "g1-social-t1", format: "lesson", title: { ar: "الدراسات الاجتماعيّة · الصف الأول · الفصل الأول", en: "Grade 1 Social Studies · Term 1" }, subject: { ar: "دراسات اجتماعية", en: "Social studies" },
    grades: { ar: "الصف الأول", en: "Grade 1" }, minutes: 240,
    summary: { ar: "كتاب الدراسات الاجتماعيّة للصف الأول، الفصل الأول، بالترتيب: أنا وأسرتي ومجتمعي، ووطني الجميل، وحقوقي وواجباتي. في كلّ درس نشاط تفاعليّ: شارعٌ حقيقيّ يلمس فيه الطفل أضواء إشارة المرور ثمّ يعبر بالطفل من ممرّ المشاة، ويبني علم الأردنّ بيده فيرفرف، ويستكشف محافظات الأردنّ على الخريطة، ويصنّف السلوكيّات وأماكن الحيّ، وكلّ درس بفيديو من QAIRA.", en: "The Jordanian Grade 1 social studies book, term 1, in order: me, my family and my community, my beautiful homeland, and my rights and duties. Every lesson has an interactive activity: a real street where the child works the traffic light and walks across the zebra crossing, builds the flag of Jordan by hand until it waves, explores the governorates on a map, and sorts behaviours and neighbourhood places, with a QAIRA-made video per lesson (Arabic only)." },
    objectives: [{ ar: "يعرّف بنفسه وأسرته وحيّه", en: "Me, my family and my neighbourhood" }, { ar: "يتعرّف وطنه وعلمه وملكه", en: "My homeland, its flag and its King" }, { ar: "يعرف حقوقه في اللعب والصحّة والتعليم وواجباته", en: "My rights to play, health and education, and my duties" }],
    sample: true,
  },
  {
    slug: "g1-social-t2", format: "lesson", title: { ar: "الدراسات الاجتماعيّة · الصف الأول · الفصل الثاني", en: "Grade 1 Social Studies · Term 2" }, subject: { ar: "دراسات اجتماعية", en: "Social studies" },
    grades: { ar: "الصف الأول", en: "Grade 1" }, minutes: 240,
    summary: { ar: "كتاب الدراسات الاجتماعيّة للصف الأول، الفصل الثاني، بالترتيب: لنعمل معاً، وموقعي ومكاني، وكوكبنا الجميل. في كلّ درس نشاط تفاعليّ: يرتّب الطفل يومه فتتحرّك الشمس والساعة، ويضع الأشياء في الجهات الأربع، ويستكشف خريطة الأردنّ وحدوده وجباله وسهوله ووديانه، ويشغّل محطّة طقس، ويصنّف السلوكيّات ووسائل النقل والسلع والخدمات، وكلّ درس بفيديو من QAIRA.", en: "The Jordanian Grade 1 social studies book, term 2, in order: working together, my place, and our beautiful planet. Every lesson has an interactive activity: sort your day under a moving sun and clock, place things in the four directions, explore a map of Jordan with its neighbours and landforms, run a weather station, and sort behaviours, transport, goods and services, with a QAIRA-made video per lesson (Arabic only)." },
    objectives: [{ ar: "يحدّد الجهات الأربع وحدود الأردنّ", en: "The four directions and Jordan's neighbours" }, { ar: "يتعرّف أشكال سطح الأرض في الأردنّ", en: "Landforms of Jordan" }, { ar: "يصف حالات الطقس ويحافظ على البيئة", en: "Weather and caring for the environment" }],
    sample: true,
  },
  {
    slug: "g1-science-t1", format: "lesson", title: { ar: "العلوم · الصف الأول · الفصل الأول", en: "Grade 1 Science · Term 1" }, subject: { ar: "علوم", en: "Science" },
    grades: { ar: "الصف الأول", en: "Grade 1" }, minutes: 260,
    summary: { ar: "كتاب العلوم للصف الأول، الفصل الأول، بالترتيب: الإنسان والصحّة، والنباتات والحيوانات، وأماكن عيش الكائنات الحيّة. في كلّ درس مختبر يعمل فيه الطفل بيده: يغسل يديه فتزول الجراثيم، ويبني نبتة جزءاً جزءاً، ويسقي نبتتين ويحرّك الشمس أيّاماً، ويطعم البقرة والأسد، وينقل الحيوانات إلى بيئاتها، ويبني سلسلة غذائيّة، ويستكشف محميّات الأردنّ، وكلّ درس بفيديو من QAIRA.", en: "The Jordanian Grade 1 science book, term 1, in order: people and health, plants and animals, and where living things live. Every lesson has a hands-on lab: wash germs off hands, build a plant part by part, water two plants and drag the sun through the days, feed a cow and a lion, carry animals to their habitats, build a food chain and explore Jordan's nature reserves, with a QAIRA-made video per lesson (Arabic only)." },
    objectives: [{ ar: "يحدّد حاجات الإنسان والنبات والحيوان", en: "Needs of people, plants and animals" }, { ar: "يسمّي أجزاء النبات والحيوان", en: "Parts of plants and animals" }, { ar: "يربط الكائنات ببيئاتها ويرتّب السلسلة الغذائيّة", en: "Habitats and food chains" }],
    sample: true,
  },
  {
    slug: "g1-science-t2", format: "lesson", title: { ar: "العلوم · الصف الأول · الفصل الثاني", en: "Grade 1 Science · Term 2" }, subject: { ar: "علوم", en: "Science" },
    grades: { ar: "الصف الأول", en: "Grade 1" }, minutes: 240,
    summary: { ar: "كتاب العلوم للصف الأول، الفصل الثاني، بالترتيب: الحركة والقوّة، وعلوم الأرض والفضاء، والمادّة في عالمنا. في كلّ درس مختبر افتراضيّ يجرّب فيه الطفل بنفسه: يدفع السيّارة ويسحبها، ويقرّب المغناطيسين، ويقلّب الفصول على شجرة، ويصنع كثباناً رمليّة، ويختبر الموادّ بالماء والمغناطيس، ويضع الصلب والسائل والغاز في أوعية مختلفة، وكلّ درس بفيديو من QAIRA.", en: "The Jordanian Grade 1 science book, term 2, in order: motion and forces, Earth and space, and materials. Every lesson has a virtual lab the child runs: push, pull and stop a car, bring magnets together, flip a tree through the seasons, blow sand into dunes, test materials with water and a magnet, and pour solids, liquids and gases into different containers, with a QAIRA-made video per lesson (Arabic only)." },
    objectives: [{ ar: "يميّز الدفع والسحب والتجاذب والتنافر", en: "Push, pull, attraction and repulsion" }, { ar: "يصف الفصول الأربعة والأرض والشمس والقمر", en: "The seasons, Earth, Sun and Moon" }, { ar: "يصنّف الموادّ وحالاتها", en: "Classify materials and their states" }],
    sample: true,
  },
  {
    slug: "g1-islamic-t1", format: "lesson", title: { ar: "التربية الإسلاميّة · الصف الأول · الفصل الأول", en: "Grade 1 Islamic Studies · Term 1" }, subject: { ar: "تربية إسلامية", en: "Islamic studies" },
    grades: { ar: "الصف الأول", en: "Grade 1" }, minutes: 270,
    summary: { ar: "كتاب التربية الإسلاميّة للصف الأول، الفصل الأول، بالترتيب: اسم الله الخالق، والشّهادتان، وبسم الله أبدأ، والقرآن الكريم وآداب تلاوته، وسورتا الفاتحة والعصر مع قارئ المصحف (أستمع، أردّد، أحفظ) وتسميع بالميكروفون، وولادة النبيّ ﷺ ونسبه، وحديثا آداب الطعام والاستئذان، ونظافتي، وكلّ درس بفيديو ونشاط تصنيف من QAIRA.", en: "The Jordanian Grade 1 Islamic studies book, term 1, in order: God the Creator, the two testimonies, starting with Bismillah, the Quran and the manners of reciting it, Surat al-Fatiha and al-Asr on a Quran reader (listen, repeat, memorise) with a microphone recitation check, the Prophet's birth and lineage, hadiths on table manners and asking permission, and cleanliness, with a QAIRA-made video and a sorting activity per lesson (Arabic only)." },
    objectives: [{ ar: "يتلو سورتي الفاتحة والعصر ويحفظهما غيباً", en: "Recite and memorise al-Fatiha and al-Asr" }, { ar: "ينطق الشّهادتين ويقول «بسم الله» عند كلّ عمل", en: "The two testimonies and saying Bismillah" }, { ar: "يلتزم بآداب الطعام والاستئذان والنظافة", en: "Table manners, asking permission, cleanliness" }],
    sample: true,
  },
  {
    slug: "g1-islamic-t2", format: "lesson", title: { ar: "التربية الإسلاميّة · الصف الأول · الفصل الثاني", en: "Grade 1 Islamic Studies · Term 2" }, subject: { ar: "تربية إسلامية", en: "Islamic studies" },
    grades: { ar: "الصف الأول", en: "Grade 1" }, minutes: 260,
    summary: { ar: "كتاب التربية الإسلاميّة للصف الأول، الفصل الثاني، بالترتيب: سور الإخلاص والفلق والكوثر والناس مع قارئ المصحف (أستمع، أردّد، أحفظ) وتسميع بالميكروفون تضيء فيه الكلمات، وأركان الإسلام، والسيرة، والحديث الشريف، والأخلاق، وكلّ درس بفيديو من QAIRA.", en: "The Jordanian Grade 1 Islamic studies book, term 2, in order: four surahs on a Quran reader (listen, repeat, memorise) with a microphone recitation check that lights up each word, the pillars of Islam, the Prophet's life, a hadith and manners, with a QAIRA-made video per lesson (Arabic only)." },
    objectives: [{ ar: "يتلو السور المقرّرة ويحفظها غيباً", en: "Recite and memorise the set surahs" }, { ar: "يعدّد أركان الإسلام", en: "Name the five pillars of Islam" }, { ar: "يقتدي بأخلاق النبيّ ﷺ", en: "Follow the Prophet's manners" }],
    sample: true,
  },
  {
    slug: "g1-math-t2", format: "lesson", title: { ar: "الرياضيات · الصف الأول · الفصل الثاني", en: "Grade 1 Maths · Term 2" }, subject: { ar: "رياضيات", en: "Mathematics" },
    grades: { ar: "الصف الأول", en: "Grade 1" }, minutes: 160,
    summary: { ar: "كتاب الرياضيات للصف الأول، الفصل الثاني، بالترتيب: الجمع والطرح ضمن منزلتين، والأشكال الهندسيّة، والكسور، والساعة والقطع النقديّة الأردنيّة، والقياس، وكلّ درس بفيديو من QAIRA.", en: "The Jordanian Grade 1 maths book, term 2, in order: two-digit adding and subtracting, shapes and solids, halves and quarters, clocks and Jordanian coins, and measuring, with a QAIRA-made video per lesson (Arabic only)." },
    objectives: [{ ar: "يجمع ويطرح ضمن منزلتين", en: "Add and subtract within 100" }, { ar: "يقرأ الوقت ويتعامل بالنقود الأردنيّة", en: "Tell the time and use Jordanian coins" }, { ar: "يتعرّف النصف والربع", en: "Halves and quarters" }],
    sample: true,
  },
  {
    slug: "g1-arabic-alif", format: "lesson", title: { ar: "حرف المدّ الألف (ا، ى)", en: "The long vowel Alif (ا، ى)" }, subject: { ar: "لغة عربية", en: "Arabic" },
    grades: { ar: "الصف الأول", en: "Grade 1" }, minutes: 20,
    summary: { ar: "من كتاب «العربية لغتي» للصف الأول، الوحدة الأولى: يسمع الطفل صوت الألف ويميّزه ويجرّده ويكتبه بإصبعه، ثم تمارين إضافية واختبار.", en: "From the Jordanian Grade 1 Arabic book, unit 1: children hear, spot, isolate and finger-write the long vowel Alif, then practise and take a short quiz (Arabic only)." },
    objectives: [{ ar: "يتعرّف صوت حرف المدّ الألف وشكليه", en: "Recognise the sound and two shapes of Alif" }, { ar: "يميّز الكلمات التي فيها صوته سماعاً", en: "Hear which words contain it" }, { ar: "يرسم الحرف بشكليه", en: "Write both shapes" }],
    sample: true,
  },
  {
    slug: "lesson-demo", format: "lesson", title: { ar: "لِنَعُدّ حتى خمسة", en: "Let’s Count to Five" }, subject: { ar: "رياضيات", en: "Mathematics" },
    grades: { ar: "الصف الأول", en: "Grade 1" }, minutes: 8,
    summary: { ar: "درس للصف الأول: شرح مسموع، فيديو يتوقف ليسأل، كتابة العدد بالإصبع، واختبار قصير. هكذا تُبنى دروسنا.", en: "A Grade 1 lesson: spoken explanation, a video that pauses to ask, finger-tracing a number, and a short quiz. This is how our lessons are built." },
    objectives: [{ ar: "يعدّ من ١ إلى ٥", en: "Count from 1 to 5" }, { ar: "يربط العدد بكميته", en: "Match numbers to quantities" }, { ar: "يكتب العدد ٣", en: "Write the number 3" }],
    sample: true,
  },
  {
    slug: "house-of-wisdom", format: "story", title: { ar: "يوم في بيت الحكمة", en: "A Day at the House of Wisdom" }, subject: HIST,
    grades: { ar: "الصف السابع – العاشر", en: "Grades 7–10" }, minutes: 15,
    summary: { ar: "قصة تفاعلية: يعيش الطالب يوماً مترجماً في بغداد العباسية، وكل قرار سؤال فهم بتغذية راجعة تشرح التاريخ.", en: "An interactive story: students spend a day as a translator in Abbasid Baghdad, where every decision is a comprehension check with feedback that explains the history." },
    objectives: [
      { ar: "فهم دور بيت الحكمة في حركة الترجمة", en: "Understand the House of Wisdom’s role in the translation movement" },
      { ar: "ربط الأحداث بأماكنها وأزمنتها", en: "Connect events to their places and times" },
      { ar: "التعرف إلى إسهامات علماء الحضارة الإسلامية", en: "Recognise contributions of scholars of Islamic civilisation" },
    ],
    sample: true,
  },
  {
    slug: "poetry-memory", format: "memory", title: { ar: "حفظ الشعر بالاسترجاع المتدرج", en: "Memorising Poetry by Retrieval" }, subject: LANG,
    grades: { ar: "الصف السادس – الثاني عشر", en: "Grades 6–12" }, minutes: 10,
    summary: { ar: "يقرأ الطالب الأبيات ثم تختفي كلماتها تدريجياً حتى يكملها من ذاكرته. يصلح للشعر والنصوص والتعريفات والمفردات.", en: "Students read the lines, then words vanish stage by stage until they recall them all. Works for poems, set texts, definitions and vocabulary." },
    objectives: [
      { ar: "حفظ نص بالاسترجاع لا بالتكرار", en: "Memorise a text through retrieval, not repetition" },
      { ar: "الانتباه لبنية البيت ومفرداته", en: "Notice the structure and diction of each line" },
      { ar: "قياس الإتقان بعدد الأخطاء", en: "Measure mastery by mistakes made" },
    ],
    sample: true,
  },
  {
    slug: "history-timeline", format: "timeline", title: { ar: "محطات من التاريخ العربي", en: "Milestones of Arab History" }, subject: HIST,
    grades: { ar: "الصف السابع – الحادي عشر", en: "Grades 7–11" }, minutes: 10,
    summary: { ar: "يرتّب الطالب أحداثاً مفصلية من الهجرة إلى استقلال الأردن، ويرى الصورة الكاملة بدل حفظ التواريخ منفصلة.", en: "Students order pivotal events from the Hijra to Jordan’s independence, building the full picture instead of memorising isolated dates." },
    objectives: [
      { ar: "ترتيب الأحداث زمنياً", en: "Sequence events chronologically" },
      { ar: "ربط الأحداث ببعضها", en: "Relate events to one another" },
      { ar: "تثبيت التواريخ بالفهم", en: "Anchor dates through understanding" },
    ],
    sample: false,
  },
  {
    slug: "pendulum", format: "lab", title: { ar: "البندول البسيط", en: "The Simple Pendulum" }, subject: PHY,
    grades: { ar: "الصف التاسع – الحادي عشر", en: "Grades 9–11" }, minutes: 25,
    summary: { ar: "قِس زمن الدورة وغيّر الطول والجاذبية والزاوية، واكتشف متى يصح قانون البندول ومتى ينهار.", en: "Time the period, change length, gravity and amplitude, and find out exactly where the pendulum law holds — and where it breaks." },
    objectives: [
      { ar: "قياس زمن الدورة بدقة عبر عشر اهتزازات", en: "Measure the period precisely over ten oscillations" },
      { ar: "استنتاج العلاقة بين T² وطول الخيط", en: "Derive the relationship between T² and length" },
      { ar: "مقارنة الجاذبية على أجرام مختلفة", en: "Compare gravity across different worlds" },
    ],
    sample: true,
  },
  {
    slug: "ohms-law", format: "lab", title: { ar: "قانون أوم", en: "Ohm's Law" }, subject: PHY,
    grades: { ar: "الصف الثامن – العاشر", en: "Grades 8–10" }, minutes: 20,
    summary: { ar: "دائرة كهربائية حية بفولتميتر وأميتر. سجّل القراءات وارسم منحنى الجهد والتيار لتكشف مقاومة مجهولة.", en: "A live circuit with a voltmeter and ammeter. Record readings, plot V against I, and unmask an unknown resistor." },
    objectives: [
      { ar: "قراءة أجهزة القياس الكهربائية", en: "Read electrical measuring instruments" },
      { ar: "رسم منحنى V–I وتفسير ميله", en: "Plot a V–I graph and interpret its slope" },
      { ar: "حساب مقاومة مجهولة من البيانات", en: "Determine an unknown resistance from data" },
    ],
    sample: true,
  },
  {
    slug: "titration", format: "lab", title: { ar: "المعايرة الحمضية القاعدية", en: "Acid–Base Titration" }, subject: CHEM,
    grades: { ar: "الصف العاشر – الثاني عشر", en: "Grades 10–12" }, minutes: 30,
    summary: { ar: "سحاحة، دورق، ومقياس pH. أضف القاعدة قطرة قطرة وراقب القفزة عند نقطة التكافؤ لتحسب تركيز الحمض.", en: "Burette, flask and pH meter. Add base drop by drop, catch the jump at the equivalence point, and calculate the acid's concentration." },
    objectives: [
      { ar: "التحكم الدقيق بالإضافة قرب نقطة التكافؤ", en: "Control additions near the equivalence point" },
      { ar: "قراءة منحنى المعايرة", en: "Read and interpret a titration curve" },
      { ar: "حساب التركيز من العلاقة الكمية", en: "Calculate concentration stoichiometrically" },
    ],
    sample: true,
  },
  {
    slug: "projectile", format: "lab", title: { ar: "حركة المقذوفات", en: "Projectile Motion" }, subject: PHY,
    grades: { ar: "الصف العاشر – الحادي عشر", en: "Grades 10–11" }, minutes: 20,
    summary: { ar: "اضبط الزاوية والسرعة والارتفاع لإصابة هدف. كل محاولة تترك أثرها لتقارن وتصحح.", en: "Set angle, speed and height to hit a target. Every shot leaves its trace so students compare and correct." },
    objectives: [
      { ar: "تحليل الحركة إلى مركبتين", en: "Resolve motion into two components" },
      { ar: "التنبؤ بالمدى قبل التجربة", en: "Predict range before firing" },
      { ar: "فهم أثر الزاوية على المدى والارتفاع", en: "Understand how angle shapes range and height" },
    ],
    sample: false,
  },
  {
    slug: "enzyme", format: "lab", title: { ar: "نشاط الإنزيمات", en: "Enzyme Activity" }, subject: BIO,
    grades: { ar: "الصف العاشر – الثاني عشر", en: "Grades 10–12" }, minutes: 30,
    summary: { ar: "إنزيم الكاتاليز يحلل فوق أكسيد الهيدروجين. غيّر الحرارة والـ pH وقِس الأكسجين الناتج لتجد الظروف المثلى.", en: "Catalase breaks down hydrogen peroxide. Vary temperature and pH, collect the oxygen, and find the optimum conditions." },
    objectives: [
      { ar: "تصميم تجربة بمتغير مستقل واحد", en: "Design a fair test with one independent variable" },
      { ar: "قياس معدل التفاعل", en: "Measure rate of reaction" },
      { ar: "تفسير تمسخ الإنزيم بالحرارة", en: "Explain thermal denaturation" },
    ],
    sample: false,
  },
];

export const labBySlug = (slug: string) => LABS.find((l) => l.slug === slug);
