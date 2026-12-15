"""Grade 4 English, term 1: lesson films. Each lesson has its own story with the twins' family; the explanation is
spoken in Arabic (Jordanian), and only the English being taught is said in English. Every point of the lesson is
shown on the English inserts (life/EnInsert.tsx: words, sentences, chats, a week of ticks, a timetable, comparing,
plates and glasses, a town map, then and now, word forms, counting in tens) and the science/social/Islamic ones
(cards, sort, path, fork). After the film: the labs, exercises, games and the quiz; no text pages."""
import json
from lib import F, I, Q, S, practice, q
from f_g4sc1 import bins, choice, fill, match, order, tf
from f_g4ss1 import cards, sort_
from f_g4is1 import night

T = "grade4-english-t1/"
GAMES = ("ألعبُ وأتعلّم",)


def W(who, say, items, title=None, stop=None, dur=None, set="class"):
    """the word spotlight: items = [(emoji, word, Arabic meaning)]"""
    return I(who, say, "words", stop=stop, dur=dur, set=set, items=[dict(e=e, w=w, **({"m": m} if m else {})) for e, w, m in items], **({"title": title} if title else {}))


def SN(who, say, lines, title=None, stop=None, dur=None, set="class"):
    """sentences built tile by tile: lines = [(sentence, [glowing words], Arabic meaning, emoji)] (the last two optional)"""
    out = []
    for l in lines:
        l = (l,) if isinstance(l, str) else l
        d = dict(t=l[0])
        if len(l) > 1 and l[1]: d["hl"] = list(l[1])
        if len(l) > 2 and l[2]: d["m"] = l[2]
        if len(l) > 3 and l[3]: d["e"] = l[3]
        out.append(d)
    return I(who, say, "sent", stop=stop, dur=dur, set=set, lines=out, **({"title": title} if title else {}))


def CH(who, say, items, title=None, stop=None, dur=None, set="class"):
    """a conversation: items = [(emoji, text, on the right?, Arabic meaning)] (the last two optional)"""
    out = []
    for it in items:
        d = dict(e=it[0], t=it[1])
        if len(it) > 2 and it[2]: d["r"] = True
        if len(it) > 3 and it[3]: d["m"] = it[3]
        out.append(d)
    return I(who, say, "chat", stop=stop, dur=dur, set=set, items=out, **({"title": title} if title else {}))


def VF(who, say, items, title=None, stop=None, dur=None, set="class"):
    """a word changes form: items = [(from, to, emoji, sound tag or Arabic meaning)]"""
    out = []
    for it in items:
        d = dict(a=it[0], b=it[1])
        if len(it) > 2 and it[2]: d["e"] = it[2]
        if len(it) > 3 and it[3]: d["tag" if it[3].startswith("/") else "m"] = it[3]
        out.append(d)
    return I(who, say, "vform", stop=stop, dur=dur, set=set, items=out, **({"title": title} if title else {}))


def SORT(who, say, bins_, items, title=None, stop=None, dur=None, set="class"):
    return I(who, say, "sort", stop=stop, dur=dur, set=set, **sort_(bins_, items), **({"title": title} if title else {}))


def CARDS(who, say, items, title=None, cols=None, stop=None, dur=None, set="class"):
    return I(who, say, "cards", stop=stop, dur=dur, set=set, items=cards(*items), **({"cols": cols} if cols else {}), **({"title": title} if title else {}))


def PATH(who, say, items, title=None, stop=None, dur=None, set="class"):
    return I(who, say, "path", stop=stop, dur=dur, set=set, items=cards(*items), **({"title": title} if title else {}))


def FORK(who, say, a, b, good, bad, title=None, stop=None, dur=None, set="class"):
    gl = [dict(e=e, t=t, k=0) for e, t in good]; bl = [dict(e=e, t=t, k=1) for e, t in bad]
    items = [x for i in range(max(len(gl), len(bl))) for x in (gl[i:i + 1] + bl[i:i + 1])]
    return I(who, say, "fork", stop=stop, dur=dur, set=set, a=a, b=b, items=items, **({"title": title} if title else {}))


def say_en(id, prompt, items):
    """say it aloud (the microphone checks it): items = [(emoji, text)]"""
    return q(type="sayit", id=id, prompt=prompt, lang="en", items=[dict(t=t, e=e) for e, t in items])


def QZ(id, prompt, options, answer=0):
    return Q(prompt, options, answer, id=id)


def QT(id, prompt, answer):
    return dict(type="truefalse", id=id, prompt=prompt, answer=answer)


def ep(add=(), drop=(), qdrop=(), qadd=(), fix=()):
    """English practice: labs, the book's exercises, games and the quiz, plus `add`; no text pages. `qdrop` takes
    questions out of the quiz (those about the book's own story) and `qadd` puts ours in. `fix` = [(old, new)] rewrites
    text outside the film (the greeting, a lab) that still tells the book's story or names its characters; a say card
    whose text changes loses its old voice clip."""
    base = practice(add=add, drop=drop, keep_says=GAMES)
    gone = set(qdrop) | {x["id"] for x in qadd}

    def fn(steps):
        out = base(steps)
        for s in out:
            if s["type"] == "quiz":
                s["questions"] = [x for x in s["questions"] if x.get("id") not in gone] + [dict(x) for x in qadd]
        if fix:
            for i, s in enumerate(out):
                if s["type"] == "film": continue
                js = json.dumps(s, ensure_ascii=False)
                for a, b in fix: js = js.replace(a, b)
                new = json.loads(js)
                if new != s:
                    if new["type"] == "say" and new.get("text") != s.get("text"): new.pop("audio", None)
                    out[i] = new
        return out
    return fn


# ================================================================== unit 0
# ------------------------------------------------------------------ u0-01 where are you from? «مخيّمُ العقبة»
# A summer camp by the sea in Aqaba with children from six countries. Layan wants to ask a girl where she is from;
# the leader shows the question, the countries and nationalities, he / she, the hobbies and like / likes / don't.
# Sami finds a friend who likes canoeing.
F(T + "u0-01-neighbours.json", "مخيّمُ العقبة", [
    S("road", "dad", "وصلنا مخيّم العقبة الصيفي! هون في ولاد من دول كثيرة.", p="dad:point", cam="wide", card=("🏕️", "Aqaba Summer Camp")),
    S("road", "girl", "بابا، شايفة بنت لابسة قبّعة حمرا. بدّي أتعرّف عليها بس كيف أسألها من وين هي بالإنجليزي؟", p="girl:think"),
    SN("teacher", "أنا مشرفة المخيّم. منسأل: Where are you from? يعني من وين إنت؟ والجواب: I'm from Jordan. وبعدها منقول الجنسيّة: I'm Jordanian.",
       [("Where are you from?", ["Where", "from?"], "مِن أين أنت؟", "❓"), ("I'm from Jordan.", ["from"], "أنا من الأردنّ.", "🇯🇴"), ("I'm Jordanian.", ["Jordanian."], "أنا أردنيّ.", "😊")], dur=19,
       stop=Q("Where are you from?", ["I'm from Jordan.", "I'm nine."], 0, id="g4en1-nbr-f1")),
    CH("girl", "ليان سألت البنت، وإجى ولاد ثانيين يعرّفوا عن حالهم.",
       [("👧", "Hi! Where are you from?", True), ("👱‍♀️", "I'm Lucia. I'm from Spain. I'm Spanish."), ("👦", "I'm Omar. I'm from Egypt. I'm Egyptian."),
        ("🧒", "I'm Harry. I'm from the UK. I'm British.")], dur=20),
    VF("teacher", "كل دولة إلها جنسيّة: Jordan بتصير Jordanian، و Egypt بتصير Egyptian. بس انتبهوا: Spain بتصير Spanish، و the UK بتصير British، و Qatar بتصير Qatari، و the UAE بتصير Emirati.",
       [("Jordan", "Jordanian", "🇯🇴"), ("Egypt", "Egyptian", "🇪🇬"), ("Spain", "Spanish", "🇪🇸"), ("the UK", "British", "🇬🇧"), ("Qatar", "Qatari", "🇶🇦"), ("the UAE", "Emirati", "🇦🇪")],
       title="country → nationality", dur=22,
       stop=Q("🇪🇬 Omar is from Egypt. He's …", ["Egyptian", "Egypt"], 0, id="g4en1-nbr-egypt")),
    SN("teacher", "ولمّا منحكي عن ولد منقول he، وعن بنت منقول she: Where's she from? She's from Spain. She's Spanish.",
       [("Where's she from?", ["she"], "مِن أين هي؟", "👱‍♀️"), ("She's from Spain. She's Spanish.", ["She's"], "هي من إسبانيا. هي إسبانيّة."), ("He's from Qatar. He's Qatari.", ["He's"], "هو من قطر. هو قطريّ.", "👦")], dur=18),
    S("park", "boy", "بابا، الولد اللي من الإمارات بيحبّ الكانوي! شو يعني canoeing؟", p="boy:point", cam="wide"),
    W("teacher", "هاي هوايات بنحبّها: canoeing ركوب القارب الصغير، swimming سباحة، reading قراءة، going shopping تسوّق، و playing مع أسماء الألعاب.",
      [("🛶", "canoeing", "التجديفُ بالقارب"), ("🏊", "swimming", "السباحة"), ("📚", "reading", "القراءة"), ("🛍️", "going shopping", "التسوّق"),
       ("🏀", "playing basketball", "كرةُ السلّة"), ("⚽", "playing football", "كرةُ القدم"), ("🎾", "playing tennis", "التنس"), ("🏓", "playing table tennis", "تنسُ الطاولة")],
      title="hobbies", dur=24, stop=Q("🛶 What's this hobby?", ["canoeing", "going shopping"], 0, id="g4en1-nbr-w-canoe")),
    SN("teacher", "ومنقول I like للحاجة اللي بنحبّها، و I don't like للّي ما بنحبّها. بس مع he و she منضيف s: He likes، و She doesn't like.",
       [("I like swimming.", ["like"], "أحبُّ السباحة.", "🏊"), ("I don't like tennis.", ["don't"], "لا أحبُّ التنس.", "🎾"), ("He likes canoeing.", ["likes"], "هو يحبُّ التجديف.", "🛶"),
        ("She doesn't like reading.", ["doesn't"], "هي لا تحبُّ القراءة.", "📚")], dur=22,
       stop=Q("Saeed ___ canoeing.", ["likes", "like"], 0, id="g4en1-nbr-f2")),
    S("park", "boy", "Saeed! I like canoeing, too! Let's go canoeing!", p="boy:cheer", cam="wide", card=("🛶", "Let's go canoeing!")),
    S("park", "girl", "ولوسيّا بتحبّ القراءة متلي، بس ما بتحبّ التسوّق. She doesn't like going shopping!", p="girl:cheer"),
    S("park", "dad", "شايف؟ بسؤال واحد صار عندكم أصحاب من كل العالم.", p="dad:cheer", card=("🌍", "friends from everywhere")),
], practice=ep(add=[
    match("g4en1-nbr-p1", "Match the country and the nationality.", [("Jordan", "Jordanian"), ("Spain", "Spanish"), ("the UK", "British"), ("the UAE", "Emirati")]),
    tf("g4en1-nbr-p2", "Read: «Lucia is from Spain. She likes reading.» Lucia is Spanish.", True),
    say_en("g4en1-nbr-p3", "قلْ عن نفسِك", [("🇯🇴", "I'm from Jordan. I'm Jordanian."), ("🏊", "I like swimming.")]),
], drop=["g4en1-nbr-nine", "g4en1-nbr-from", "g4en1-nbr-millie"]))


# ------------------------------------------------------------------ u0-02 numbers 1–100: «ألغازُ طريقِ جرش»
# The long drive to Jerash: Dad's number riddles in English. Counting in tens with the rods, -ty against -teen, the
# twenties with a hyphen, plus, minus and equals; Sami's riddle for Layan; the columns of Jerash.
F(T + "u0-02-numbers.json", "ألغازُ طريقِ جرش", [
    S("road", "dad", "طريق جرش طويل. مين بدّه يلعب ألغاز أرقام بالإنجليزي؟", p="dad:point", cam="wide", card=("🚗", "number riddles")),
    S("road", "boy", "أنا! بس أنا بعرف أعدّ لعشرين بس…", p="boy:think"),
    I("teacher", "ولا يهمّك، منعدّ بالعشرات: كل عمود فيه عشرة. ten, twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety, one hundred!", "count", dur=24),
    VF("teacher", "شوفوا السرّ: four بتصير forty، و six بتصير sixty: بنزيد ty. بس two بتصير twenty، و three بتصير thirty، و five بتصير fifty.",
       [("four", "forty", "4️⃣"), ("six", "sixty", "6️⃣"), ("seven", "seventy", "7️⃣"), ("two", "twenty", "2️⃣"), ("three", "thirty", "3️⃣"), ("five", "fifty", "5️⃣")],
       title="-ty = tens", dur=20,
       stop=Q("40 Say the number.", ["forty", "fourteen"], 0, id="g4en1-num-w-40")),
    SN("teacher", "وانتبهوا: fourteen يعني أربعطعش، و forty يعني أربعين. وبعد العشرين منحطّ خطّ صغير: twenty-one، twenty-five، twenty-nine.",
       [("14 fourteen   40 forty", ["fourteen", "forty"], "أربعةَ عشرَ / أربعون"), ("21 twenty-one", ["twenty-one"], "واحدٌ وعشرون"), ("25 twenty-five", ["twenty-five"], "خمسةٌ وعشرون"),
        ("29 twenty-nine", ["twenty-nine"], "تسعةٌ وعشرون")], dur=19,
       stop=Q("27 Say the number.", ["twenty-seven", "seventy-two"], 0, id="g4en1-num-w-27")),
    S("road", "girl", "بابا، شايفة شاحنة عليها ثمانية وثلاثين صندوق! Thirty-eight boxes!", p="girl:point"),
    SN("teacher", "وبالرياضيات: plus يعني زائد، minus يعني ناقص، و equals يعني يساوي.",
       [("12 + 8 = 20", ["+", "="], "", "➕"), ("Twelve plus eight equals twenty.", ["plus", "equals"], "اثنا عشرَ زائدُ ثمانيةٍ يساوي عشرين."),
        ("Sixty minus five equals fifty-five.", ["minus", "equals"], "ستّون ناقصُ خمسةٍ يساوي خمسةً وخمسين.", "➖")], dur=20),
    S("road", "dad", "لغز! Forty plus twenty minus ten equals …?", p="dad:point",
      stop=Q("Forty plus twenty minus ten equals …", ["fifty", "sixty"], 0, id="g4en1-num-f1")),
    S("road", "boy", "Fifty! هلّق دوري: ليان، Ninety minus thirty equals …?", p="boy:cheer"),
    S("road", "girl", "Sixty! سهلة!", p="girl:cheer", stop=Q("Ninety minus thirty equals …", ["sixty", "seventy"], 0, id="g4en1-num-f2")),
    S("street", "dad", "وصلنا جرش! يلّا نعدّ الأعمدة بالشارع المعمّد.", p="dad:point", cam="wide", card=("🏛️", "Jerash")),
    S("street", "boy", "Ten, twenty, thirty… أكثر من seventy عمود!", p="boy:cheer", card=("🏛️", "more than seventy columns")),
], practice=ep(add=[
    order("g4en1-num-p1", "Count in tens: put them in order.", ["sixty", "seventy", "eighty", "ninety", "one hundred"]),
    choice("g4en1-num-p2", "Fifty plus twenty equals …", ["seventy", "seventeen"]),
]))


# ================================================================== unit 1
# ------------------------------------------------------------------ u1-01 school subjects: «استبيانُ ليان»
# The first English lesson of the year: the subjects. Layan runs a class survey on favourite subjects; Sami hurts his
# knee in PE and goes to the school nurse; the people and places in school; her / his favourite subject.
F(T + "u1-01-subjects.json", "استبيانُ ليان", [
    S("class", "teacher", "Good morning, class! اليوم منتعلّم أسماء المواد بالإنجليزي.", p="teacher:point", cam="wide", card=("📚", "school subjects")),
    W("teacher", "المواد: Maths رياضيات، Science علوم، Arabic عربي، English إنجليزي، Social Studies اجتماعيّات، PE رياضة، Art فنّ، Islamic Studies تربية إسلاميّة، Digital Skills مهارات رقميّة.",
      [("➗", "Maths", "الرياضيّات"), ("🔬", "Science", "العلوم"), ("📖", "Arabic", "العربيّة"), ("🔤", "English", "الإنجليزيّة"), ("🗺️", "Social Studies", "الاجتماعيّات"),
       ("⚽", "PE", "التربيةُ الرياضيّة"), ("🎨", "Art", "الفنّ"), ("🕌", "Islamic Studies", "التربيةُ الإسلاميّة"), ("💻", "Digital Skills", "المهاراتُ الرقميّة")], dur=28,
      stop=Q("🎨 Which subject?", ["Art", "Maths"], 0, id="g4en1-subj-w-art")),
    S("class", "girl", "مِس، بدّي أعمل استبيان: شو المادّة المفضّلة عند كل واحد بالصف؟", p="girl:point"),
    SN("teacher", "فكرة حلوة! بتسألي: What's your favourite subject? والجواب: My favourite subject is Science. أو: What subjects do you like? I like Maths and Art.",
       [("What's your favourite subject?", ["favourite"], "ما مادّتُك المفضّلة؟", "❓"), ("My favourite subject is Science.", ["favourite"], "مادّتي المفضّلةُ هي العلوم.", "🔬"),
        ("What subjects do you like?", ["like?"], "ما الموادُّ التي تحبُّها؟"), ("I like Maths and Art.", ["like"], "أحبُّ الرياضيّاتِ والفنّ.", "😊")], dur=22),
    CH("girl", "ليان بلّشت تسأل.",
       [("👧", "What's your favourite subject?", True), ("👦", "My favourite subject is PE!"), ("🧒", "I like Maths and Digital Skills."), ("👧🏽", "English is my favourite subject.")], dur=16,
       stop=Q("What's your favourite subject?", ["My favourite subject is Science.", "I'm from Science."], 0, id="g4en1-subj-fav")),
    S("class", "boy", "آخ! وقعت بحصّة الرياضة وانجرحت ركبتي!", p="boy:think", card=("🩹", "")),
    W("teacher", "لمّا حدا يتعب بالمدرسة بيروح للـ school nurse ممرّضة المدرسة. ومدير المدرسة اسمه headteacher. والتجارب منعملها بالـ science lab مختبر العلوم.",
      [("👩‍⚕️", "school nurse", "ممرّضةُ المدرسة"), ("👨‍💼", "headteacher", "مديرُ المدرسة"), ("🧪", "science lab", "مختبرُ العلوم")], dur=16,
      stop=Q("🤒 Who helps you when you are ill at school?", ["the school nurse", "the headteacher"], 0, id="g4en1-subj-nurse")),
    S("class", "girl", "وهاي نتيجة الاستبيان: أكثر مادّة بيحبّوها الصف هي Science!", p="girl:hold", cam="wide", card=[("🔬", "Science 9"), ("⚽", "PE 7"), ("🎨", "Art 5")]),
    SN("teacher", "وبنحكي عن غيرنا: للبنت her، وللولد his. Layan likes Art. Her favourite subject is Art. Sami likes PE. His favourite subject is PE.",
       [("Layan likes Art.", ["likes"], "ليان تحبُّ الفنّ.", "👧"), ("Her favourite subject is Art.", ["Her"], "مادّتُها المفضّلةُ هي الفنّ."), ("Sami likes PE.", ["likes"], "سامي يحبُّ الرياضة.", "👦"),
        ("His favourite subject is PE.", ["His"], "مادّتُه المفضّلةُ هي الرياضة.")], dur=20,
       stop=Q("Sami likes PE. ___ favourite subject is PE.", ["His", "Her"], 0, id="g4en1-subj-f1")),
    S("class", "boy", "ومع إنّي وقعت، لسّا الرياضة مادّتي المفضّلة! PE is my favourite subject!", p="boy:cheer", cam="wide"),
], practice=ep(fix=[('حامد بلّش اليوم بمدرسة جديدة!', 'ليان عاملة استبيان عن المواد!')],
    add=[
    bins("g4en1-subj-p1", "Subject, person or place?", [("📚", "subject"), ("🧑", "person"), ("🏫", "place")],
         [("🔬", "Science", 0), ("👩‍⚕️", "school nurse", 1), ("🧪", "science lab", 2), ("🎨", "Art", 0), ("👨‍💼", "headteacher", 1)]),
    fill("g4en1-subj-p2", "Layan likes Art. ___ favourite subject is Art.", ["Her", "His"], prompt="Choose the word."),
], drop=["g4en1-subj-her"]))


# ------------------------------------------------------------------ u1-02 days and times: «حقيبةُ الرياضة»
# Sunday morning: Sami is wearing his PE kit. Mum asks when he has PE; the timetable: on + days, at + times;
# doesn't / don't have. He runs back to change, and they make a weekly bag plan.
F(T + "u1-02-story.json", "حقيبةُ الرياضة", [
    S("home", "mom", "سامي! ليش لابس أواعي الرياضة؟ اليوم الأحد!", p="mom:point", cam="wide", card=("👕", "Sunday")),
    S("home", "boy", "مش عنّا رياضة اليوم؟ When do we have PE?", p="boy:think"),
    I("girl", "خلّينا نشوف جدول الحصص. شوف: PE يوم الثلاثاء، الساعة تسعة.", "tt", set="home",
      days=["Sun", "Mon", "Tue", "Wed", "Thu"], times=["8 o'clock", "9 o'clock", "10 o'clock", "11 o'clock"],
      cells=[dict(d=0, t=0, e="➗", s="Maths"), dict(d=0, t=1, e="📖", s="Arabic"), dict(d=0, t=2, e="🔤", s="English"), dict(d=0, t=3, e="🕌", s="Islamic"),
             dict(d=1, t=0, e="🔬", s="Science"), dict(d=1, t=1, e="➗", s="Maths"), dict(d=1, t=2, e="🎨", s="Art"), dict(d=1, t=3, e="📖", s="Arabic"),
             dict(d=2, t=0, e="📖", s="Arabic"), dict(d=2, t=1, e="⚽", s="PE"), dict(d=2, t=2, e="🗺️", s="Social"), dict(d=2, t=3, e="➗", s="Maths"),
             dict(d=3, t=0, e="🔤", s="English"), dict(d=3, t=1, e="🔬", s="Science"), dict(d=3, t=2, e="💻", s="Digital"), dict(d=3, t=3, e="🎨", s="Art"),
             dict(d=4, t=0, e="🕌", s="Islamic"), dict(d=4, t=1, e="➗", s="Maths"), dict(d=4, t=2, e="⚽", s="PE"), dict(d=4, t=3, e="🔤", s="English")],
      hl=[2, 1], on="on Tuesdays", at="at 9 o'clock", dur=22),
    SN("teacher", "قاعدة سهلة: مع الأيّام منقول on: on Tuesdays. ومع الساعة منقول at: at 9 o'clock. والسؤال: When do we have PE?",
       [("When do we have PE?", ["When"], "متى لدينا رياضة؟", "❓"), ("We have PE on Tuesdays at 9 o'clock.", ["on", "at"], "لدينا رياضةٌ أيّامَ الثلاثاء في الساعةِ التاسعة.", "⚽"),
        ("on + day   at + time", ["on", "at"], "on مع الأيّام، at مع الساعة")], dur=21,
       stop=Q("We have Art ___ Mondays.", ["on", "at"], 0, id="g4en1-story-on")),
    S("home", "girl", "وأنا عندي Art on Mondays at 10 o'clock. بدّي آخذ ألواني!", p="girl:hold"),
    SN("teacher", "ولمّا ما في حصّة منقول don't have، ومع he و she منقول doesn't have: Sami doesn't have PE on Sundays.",
       [("I don't have Art today.", ["don't"], "ليس لديّ فنٌّ اليوم.", "🎨"), ("Sami doesn't have PE on Sundays.", ["doesn't"], "ليس لدى سامي رياضةٌ أيّامَ الأحد.", "👦"),
        ("Layan doesn't have Maths at 11 o'clock.", ["doesn't"], "ليس لدى ليان رياضيّاتٌ في الساعةِ الحاديةَ عشرة.", "👧")], dur=20,
       stop=Q("Sami ___ have PE on Sundays.", ["doesn't", "don't"], 0, id="g4en1-story-doesnt")),
    S("home", "boy", "يا ساتر! بغيّر أواعيّ بسرعة!", p="boy:think", cam="wide"),
    S("home", "mom", "ومن اليوم منعمل لوحة: كل يوم شو بنحطّ بالشنطة.", p="mom:point", card=[("⚽", "PE: Tuesdays, Thursdays"), ("🎨", "Art: Mondays, Wednesdays")]),
    S("class", "teacher", "When do you have English, Sami?", p="teacher:point", cam="wide",
      stop=Q("When do you have English?", ["I have English on Sundays at 10 o'clock.", "I like English."], 0, id="g4en1-story-when")),
    S("class", "boy", "I have English on Sundays at 10 o'clock! وبلبس أواعي المدرسة، مش الرياضة!", p="boy:cheer"),
], practice=ep(fix=[('أوّل يوم لحامد، وهو متوتّر شوي. يلّا نقرأ القصّة.', 'سامي لابس أواعي الرياضة يوم الأحد! يلّا نشوف القصّة.'), ('"title": "First day"', '"title": "Sami\'s PE kit"'), ("Hamed's timetable", "Sami's timetable")],
    add=[
    order("g4en1-story-p1", "Put our story in order.", ["Sami wears his PE kit on Sunday.", "Mum asks: When do you have PE?", "They look at the timetable.", "Sami changes his clothes."]),
    fill("g4en1-story-p2", "We have Maths ___ 8 o'clock.", ["at", "on"], prompt="Choose the word."),
], drop=["g4en1-story-nervous", "g4en1-story-sci", "g4en1-story-order"],
   qdrop=["g4en1-story-quiz-3", "g4en1-story-quiz-5"],
   qadd=[QZ("g4en1-story-qz6", "When does Sami have PE?", ["on Tuesdays", "on Sundays"]), QT("g4en1-story-qz7", "We say: at 9 o'clock.", True)]))


# ------------------------------------------------------------------ u1-03 how often: «لوحةُ النجوم»
# Mum's star chart on the fridge. Sami says he «always» tidies his room; the stars say «sometimes». Always / often /
# sometimes / never as a week of ticks; once / twice / three times a week, every day, at the weekend; where the
# words go; the s, z, iz endings.
F(T + "u1-03-often.json", "لوحةُ النجوم", [
    S("home", "mom", "علّقت لوحة النجوم عالثلّاجة: كل ما حدا رتّب غرفته بياخد نجمة.", p="mom:point", cam="wide", card=("⭐", "star chart")),
    S("home", "boy", "ماما، أنا دايماً برتّب غرفتي! I always tidy my room!", p="boy:cheer"),
    S("home", "girl", "دايماً؟ عدّ النجوم يا سامي: نجمتين بس هالأسبوع!", p="girl:point"),
    I("teacher", "شوفوا الأسبوع: always يعني كل يوم، often يعني أغلب الأيّام، sometimes يعني بعض الأيّام، و never يعني ولا يوم.", "freq",
      rows=[dict(w="always", n=7, m="دائماً"), dict(w="often", n=5, m="غالباً"), dict(w="sometimes", n=2, m="أحياناً"), dict(w="never", n=0, m="أبداً")], dur=22,
      stop=Q("Sami tidies his room on 2 days. He ___ tidies his room.", ["sometimes", "always"], 0, id="g4en1-often-f1")),
    I("teacher", "وبنقدر نعدّ: once a week مرّة بالأسبوع، twice a week مرّتين، three times a week ثلاث مرّات، و every day كل يوم.", "freq",
      rows=[dict(w="once a week", n=1, m="مرّةً في الأسبوع"), dict(w="twice a week", n=2, m="مرّتين في الأسبوع"), dict(w="three times a week", n=3, m="ثلاثَ مرّات"), dict(w="every day", n=7, m="كلَّ يوم")],
      dur=20, stop=Q("✅✅ He plays football ___ a week.", ["twice", "once"], 0, id="g4en1-often-twice")),
    SN("teacher", "وين منحطّ الكلمة؟ always قبل الفعل: I always brush my teeth. بس بعد is: She is always happy. و twice a week و every day بآخر الجملة.",
       [("I always brush my teeth.", ["always"], "أنظّفُ أسناني دائماً.", "🪥"), ("She is always happy.", ["is", "always"], "هي سعيدةٌ دائماً.", "😊"),
        ("He plays chess twice a week.", ["twice", "a", "week."], "يلعبُ الشطرنجَ مرّتين في الأسبوع.", "♟️"), ("We visit Grandma at the weekend.", ["at", "the", "weekend."], "نزورُ جدّتي في عطلةِ نهايةِ الأسبوع.", "👵")], dur=22,
       stop=Q("Which is right?", ["I always eat breakfast.", "I eat always breakfast."], 0, id="g4en1-often-f2")),
    S("home", "boy", "طيب، بصراحة: I sometimes tidy my room. بس I never forget my homework!", p="boy:think"),
    S("home", "mom", "حلو! والأسبوع الجاي بدّي أشوفك often بترتّب.", p="mom:cheer", card=("⭐", "often!")),
    SORT("teacher", "وآخر شي: لمّا نضيف s للفعل مع he و she، بتطلع بثلاث أصوات: s متل walks، و z متل plays، و iz متل washes.",
         [("🐍", "s"), ("🐝", "z"), ("🔔", "iz")],
         [("🚶", "walks", 0), ("🥤", "drinks", 0), ("🎮", "plays", 1), ("🏃", "runs", 1), ("🧼", "washes", 2), ("💃", "dances", 2)], dur=20,
         stop=Q("washes: which sound?", ["iz", "s"], 0, id="g4en1-often-f3")),
    S("home", "girl", "Sami often tidies his room now! شوف النجوم!", p="girl:cheer", cam="wide", card=("⭐", "⭐⭐⭐⭐⭐")),
], practice=ep(add=[
    bins("g4en1-often-p1", "How often? Sort the cards.", [("✅", "always (7 days)"), ("❌", "never (0 days)")],
         [("🪥", "I brush my teeth every day.", 0), ("🍰", "I don't eat cake for breakfast.", 1), ("😴", "I sleep at night every day.", 0), ("🐍", "I don't touch snakes.", 1)]),
    order("g4en1-often-p2", "Make a sentence.", ["He", "is", "always", "happy."]),
]))


# ------------------------------------------------------------------ u1-04 schools in the UK: «صديقةٌ من لندن»
# Layan's pen-friend Emily calls from London: the school day, the uniform, the book bag, Forest School. Sami fixes a
# football match with his friend Zaid (Do you want to …? Sorry, I can't …). Layan writes a diary page about her
# favourite lesson, with capital letters.
F(T + "u1-04-skills.json", "صديقةٌ من لندن", [
    S("home", "girl", "ماما! صاحبتي إميلي من لندن عم تتّصل فيديو!", p="girl:cheer", cam="wide", card=("📱", "a call from London")),
    CH("girl", "إميلي حكتلها عن مدرستها ببريطانيا.",
       [("👧", "What's your school like, Emily?", True), ("👱‍♀️", "School starts at nine o'clock and finishes at three o'clock."),
        ("👱‍♀️", "I wear a uniform: a blue jumper, a white shirt and a grey skirt."), ("👱‍♀️", "I take books home in my book bag and read after school.")], dur=22,
       stop=Q("When does Emily's school start?", ["at nine o'clock", "at seven o'clock"], 0, id="g4en1-skills-start")),
    CARDS("teacher", "مدارس بريطانيا: الدوام من تسعة لثلاثة تقريباً، أغلب الولاد بيلبسوا uniform زيّ موحّد، وبياخدوا الكتب بـ book bag، وبعض المدارس فيها Forest School مرّة بالأسبوع: درس برّا بين الشجر!",
          [("🕘", "9 o'clock – 3 o'clock", "مواعيدُ الدوام"), ("👔", "uniform", "زيٌّ موحّد"), ("🎒", "book bag", "حقيبةُ الكتب"), ("🌳", "Forest School", "درسٌ في الغابة")], cols=4,
          title="schools in the UK", dur=20,
          stop=Q("Forest School is an outdoor lesson.", ["True", "False"], 0, id="g4en1-skills-f1")),
    S("home", "boy", "وأنا بدّي أتّفق مع صاحبي زيد نلعب طابة. بس كيف أسأله بالإنجليزي؟", p="boy:think"),
    CH("boy", "بنسأل: Do you want to …? وإذا مش فاضي بيقول: Sorry, I can't. ومنقترح وقت ثاني: What about …? وبالآخر: Let's meet at half past four!",
       [("👦", "Do you want to play football tomorrow morning?", True), ("🧒", "Sorry, I can't. I go swimming on Saturday mornings."),
        ("👦", "What about in the afternoon?", True), ("🧒", "Yes! Let's meet at half past four in the park."), ("👦", "Great! See you then!", True)], dur=24,
       stop=Q("Do you want to play tennis on Friday?", ["Sorry, I can't. I'm not free.", "I'm from Jordan."], 0, id="g4en1-skills-cant")),
    S("park", "boy", "Zaid! أنا هون. وصلت half past four بالزبط!", p="boy:cheer", cam="wide", card=("🕟", "half past four")),
    S("home", "girl", "إميلي طلبت أكتبلها يوميّاتي عن حصّتي المفضّلة.", p="girl:hold"),
    SN("teacher", "منكتب جمل بسيطة: My favourite lesson is Science. I like it because we do experiments. وانتبهوا: حرف كبير بأوّل كل جملة، وبأسماء المواد.",
       [("My favourite lesson is Science.", ["My", "Science."], "حصّتي المفضّلةُ هي العلوم.", "🔬"), ("I like it because we do experiments.", ["I", "because"], "أحبُّها لأنّنا نُجري التجارب.", "🧪"),
        ("I also like Art because I like painting.", ["I", "Art"], "وأحبُّ الفنَّ أيضاً لأنّي أحبُّ الرسم.", "🎨")], dur=21,
       stop=Q("Which is right?", ["I like Maths.", "i like maths."], 0, id="g4en1-skills-capital")),
    S("home", "girl", "خلّصت! ببعتها لإميلي، وبسألها عن حصّتها المفضّلة كمان.", p="girl:cheer", cam="wide", card=("✉️", "Dear Emily…")),
], practice=ep(add=[
    order("g4en1-skills-p1", "Put the conversation in order.", ["Do you want to play football?", "Sorry, I can't. What about at four o'clock?", "OK! Let's meet in the park.", "See you then!"]),
    tf("g4en1-skills-p2", "Read: «Emily wears a uniform and takes books home in a book bag.» Emily doesn't wear a uniform.", False),
], drop=["g4en1-skills-diary", "g4en1-skills-friend", "g4en1-skills-meet"],
   qdrop=["g4en1-skills-quiz-3", "g4en1-skills-quiz-5"],
   qadd=[QZ("g4en1-skills-qz6", "Where does Emily live?", ["in London", "in Amman"]), QT("g4en1-skills-qz7", "We start a sentence with a capital letter.", True)]))


# ================================================================== unit 2
# ------------------------------------------------------------------ u2-01 food and drink: «قائمةُ الرحلة»
# Saturday picnic: Sami writes the shopping list. The twelve foods and drinks, sweet or savoury, the list in ABC
# order, and the guessing game in the car.
F(T + "u2-01-food.json", "قائمةُ الرحلة", [
    S("home", "dad", "بكرة رحلة لدبّين! سامي، اكتب قائمة الأكل بالإنجليزي.", p="dad:point", cam="wide", card=("📝", "shopping list")),
    S("home", "boy", "تمام! بس شو اسم الشيبس… قصدي شو اسم الأكلات بالإنجليزي؟", p="boy:think"),
    W("teacher", "هاي أكلات ومشروبات: fruit فواكه، vegetables خضار، sandwiches سندويشات، cereal حبوب الفطور، noodles نودلز، olives زيتون، cupcakes كب كيك، salad سلطة، milkshake ميلك شيك، tea شاي، coffee قهوة، lemonade ليموناضة.",
      [("🍇", "fruit", "فاكهة"), ("🥕", "vegetables", "خضروات"), ("🥪", "sandwiches", "شطائر"), ("🥣", "cereal", "حبوبُ الفطور"), ("🍜", "noodles", "معكرونةُ النودلز"), ("🫒", "olives", "زيتون"),
       ("🧁", "cupcakes", "كعكاتٌ صغيرة"), ("🥗", "salad", "سلطة"), ("🥤", "milkshake", "حليبٌ مخفوق"), ("🍵", "tea", "شاي"), ("☕", "coffee", "قهوة"), ("🍋", "lemonade", "ليمونادة")],
      title="food and drink", dur=30,
      stop=Q("🍜 What's this?", ["noodles", "olives"], 0, id="g4en1-food-w-noodles")),
    SORT("teacher", "وفي أكل sweet حلو، وأكل savoury مالح. الكب كيك والميلك شيك sweet، والزيتون والنودلز savoury.",
         [("🍬", "sweet"), ("🧂", "savoury")],
         [("🧁", "cupcakes", 0), ("🫒", "olives", 1), ("🥤", "milkshake", 0), ("🍜", "noodles", 1), ("🍋", "lemonade", 0), ("🥪", "sandwiches", 1)], dur=20,
         stop=Q("Olives are …", ["savoury", "sweet"], 0, id="g4en1-food-f1")),
    S("home", "boy", "خلصت القائمة! بس ماما بتقول لازم ترتيب الحروف ABC.", p="boy:hold"),
    CARDS("teacher", "ترتيب ABC: منشوف أوّل حرف. c قبل f، و f قبل l، و l قبل o. وإذا أوّل حرف متشابه، منشوف الحرف الثاني: cereal قبل coffee لأنّ e قبل o.",
          [("1", "cereal"), ("2", "coffee"), ("3", "fruit"), ("4", "lemonade"), ("5", "olives"), ("6", "salad")], cols=6, title="ABC order", dur=21,
          stop=Q("Which comes first in ABC order?", ["cereal", "coffee"], 0, id="g4en1-food-f2")),
    S("road", "dad", "بالسيّارة منلعب لعبة التخمين: Food or drink? Sweet or savoury?", p="dad:point", cam="wide"),
    CH("girl", "ليان فكّرت بأكلة، وسامي عم يخمّن.",
       [("👦", "Is it food or drink?", True), ("👧", "It's a drink."), ("👦", "Is it sweet or savoury?", True), ("👧", "It's sweet. It's brown and cold."), ("👦", "Is it a milkshake?", True), ("👧", "Yes!")], dur=20,
       stop=Q("It's a drink. It's sweet. It's yellow. It's …", ["lemonade", "coffee"], 0, id="g4en1-food-guess")),
    S("park", "boy", "دوري! It's food. It's savoury. It's small and green.", p="boy:cheer", cam="wide",
      stop=Q("It's food. It's savoury. It's small and green.", ["olives", "cupcakes"], 0, id="g4en1-food-guess2")),
    S("park", "girl", "Olives! وهلّق يلّا ناكل: sandwiches and salad!", p="girl:cheer", card=("🧺", "picnic time!")),
], practice=ep(add=[
    say_en("g4en1-food-p1", "Say the words.", [("🧁", "cupcakes"), ("🥤", "milkshake"), ("🫒", "olives"), ("🍋", "lemonade")]),
], drop=["g4en1-food-abc"]))


# ------------------------------------------------------------------ u2-02 a lot of, some, a few, a little, any: «فطورُ عيدِ الأمّ»
# Mother's Day: the twins want to make Mum breakfast in bed and open the fridge. There is / there are with a lot of,
# some, a few, a little, not any; countable and uncountable; Dad brings the bread.
F(T + "u2-02-story.json", "فطورُ عيدِ الأمّ", [
    S("home", "girl", "سامي، اليوم عيد الأم! يلّا نعمل لماما فطور مفاجأة.", p="girl:point", cam="wide", card=("💐", "Mother's Day")),
    S("home", "boy", "يلّا! بس خلّينا نشوف شو في بالثلّاجة.", p="boy:hold"),
    I("teacher", "شوفوا الثلّاجة: There are a lot of eggs: بيض كثير. There are a few tomatoes: شوية بندورة. There's a little milk: شوية حليب. There isn't any bread: ما في خبز أبداً.", "qty",
      items=[dict(e="🥚", w="a lot of eggs", n=12, m="بيضٌ كثير"), dict(e="🍅", w="a few tomatoes", n=3, m="قليلٌ من البندورة"), dict(e="🥛", w="a little milk", fill=0.25, m="قليلٌ من الحليب"),
             dict(e="🧀", w="some cheese", n=5, m="بعضُ الجبن"), dict(e="🍞", w="not any bread", n=0, m="لا خبزَ أبداً")], title="in the fridge", dur=26),
    SN("teacher", "القاعدة: a few للأشياء اللي بنعدّها: a few eggs. و a little للأشياء اللي ما بنعدّها: a little milk. و any مع النفي والسؤال.",
       [("There are a few tomatoes.", ["a", "few"], "يوجدُ قليلٌ من حبّاتِ البندورة.", "🍅"), ("There's a little milk.", ["a", "little"], "يوجدُ قليلٌ من الحليب.", "🥛"),
        ("There are a lot of eggs.", ["a", "lot", "of"], "يوجدُ كثيرٌ من البيض.", "🥚"), ("There isn't any bread.", ["isn't", "any"], "لا يوجدُ أيُّ خبز.", "🍞")], dur=22,
       stop=Q("🥛 (a small bit) There's ___ milk.", ["a little", "a few"], 0, id="g4en1-story-alittle")),
    S("home", "girl", "مشكلة! There isn't any bread! كيف بدنا نعمل سندويشات؟", p="girl:think"),
    SN("teacher", "و there is للمفرد واللي ما بينعدّ، و there are للجمع: There's some cheese. There are some olives. There aren't any cupcakes.",
       [("There's some cheese.", ["There's", "some"], "يوجدُ بعضُ الجبن.", "🧀"), ("There are some olives.", ["There", "are", "some"], "توجدُ بعضُ حبّاتِ الزيتون.", "🫒"),
        ("There aren't any cupcakes.", ["aren't", "any"], "لا توجدُ أيُّ كعكات.", "🧁")], dur=18,
       stop=Q("🚫🧁 There aren't ___ cupcakes.", ["any", "some"], 0, id="g4en1-story-any")),
    S("home", "dad", "شششش! جبت خبز طازة من المخبز. Now there's a lot of bread!", p="dad:hold", cam="wide", card=("🍞", "a lot of bread")),
    S("home", "boy", "وأنا عملت عجّة بالبيض، وحطّيت a few tomatoes.", p="boy:cheer"),
    S("home", "girl", "وأنا عملت شاي بـ a little milk، متل ما بتحبّ ماما.", p="girl:hold", stop=Q("🥚🥚🥚🥚🥚🥚 There are ___ eggs.", ["a lot of", "a little"], 0, id="g4en1-story-alot")),
    S("home", "mom", "يا حبايبي! أحلى فطور بحياتي. Thank you!", p="mom:cheer", cam="wide", card=("💐", "Happy Mother's Day!")),
], practice=ep(fix=[('الولاد بدّهم يعملوا رحلة كمان، و Bo عنده أسئلة كثير!', 'سامي وليان بدّهم يفاجئوا ماما بفطور عيد الأم!'), ('"title": "A picnic with Bo"', '"title": "A Mother\'s Day breakfast"')],
    add=[
    bins("g4en1-story-p1", "a few or a little?", [("🔢", "a few (we count)"), ("🥛", "a little (we don't count)")],
         [("🍎", "apples", 0), ("🥛", "milk", 1), ("🥪", "sandwiches", 0), ("🥗", "salad", 1), ("🫒", "olives", 0), ("☕", "coffee", 1)]),
    tf("g4en1-story-p2", "Read: «There isn't any bread in the fridge.» There's a lot of bread.", False),
], drop=["g4en1-story-bread", "g4en1-story-lemon", "g4en1-story-shed", "g4en1-story-afew"],
   qdrop=["g4en1-story-quiz-4", "g4en1-story-quiz-5"],
   qadd=[QZ("g4en1-story-qz6", "What did Dad bring?", ["bread", "cupcakes"]), QT("g4en1-story-qz7", "We say «a few» with things we can count.", True)]))


# ------------------------------------------------------------------ u2-03 containers: «دكّانُ أبو خليل»
# The twins shop for Grandma at the corner shop: a can of, a bottle of, a bowl of, a cup of, a glass of, a plate of,
# a box of, a bag of; Is there any …? Are there any …? with short answers.
F(T + "u2-03-containers.json", "دكّانُ أبو خليل", [
    S("shop", "girl", "مرحبا عمّو! ستّي بعتتنا نشتري أغراض. معي القائمة.", p="girl:hold", cam="wide", card=("🏪", "the corner shop")),
    S("shop", "seller", "أهلين! بس القائمة بالإنجليزي! يلّا نقرأها سوا.", p="seller:point"),
    W("teacher", "الأشياء بتيجي بعلب وأوعية: a can of lemonade علبة ليموناضة، a bottle of water قنّينة ماي، a box of cereal علبة حبوب، a bag of fruit كيس فواكه، a cup of coffee فنجان قهوة، a glass of milk كاسة حليب، a bowl of soup زبديّة شوربة، a plate of sandwiches صحن سندويشات.",
      [("🥫", "a can of lemonade", "علبةُ ليمونادة"), ("💧", "a bottle of water", "قارورةُ ماء"), ("📦", "a box of cereal", "علبةُ حبوب"), ("🛍️", "a bag of fruit", "كيسُ فاكهة"),
       ("☕", "a cup of coffee", "فنجانُ قهوة"), ("🥛", "a glass of milk", "كأسُ حليب"), ("🥣", "a bowl of soup", "وعاءُ حساء"), ("🍽️", "a plate of sandwiches", "صحنُ شطائر")],
      title="containers", dur=30, stop=Q("🥣 a ___ of soup", ["bowl", "bag"], 0, id="g4en1-cont-soup")),
    S("shop", "boy", "ستّي بدها a box of cereal و two bottles of water.", p="boy:point"),
    SN("teacher", "ولمّا بدنا نسأل إذا في: مع الجمع Are there any …? والجواب Yes, there are أو No, there aren't. ومع اللي ما بينعدّ Is there any …? والجواب Yes, there is أو No, there isn't.",
       [("Are there any apples?", ["Are", "any"], "هل توجدُ تفّاحات؟", "🍎"), ("Yes, there are. / No, there aren't.", ["are.", "aren't."], ""),
        ("Is there any milk?", ["Is", "any"], "هل يوجدُ حليب؟", "🥛"), ("Yes, there is. / No, there isn't.", ["is.", "isn't."], "")], dur=23),
    CH("girl", "ليان سألت عمّو أبو خليل.",
       [("👧", "Are there any apples?", True), ("🧔", "Yes, there are. A bag of apples!"), ("👧", "Is there any milk?", True), ("🧔", "No, there isn't. Sorry!"),
        ("👦", "Is there any lemonade?", True), ("🧔", "Yes, there is. A can of lemonade.")], dur=21,
       stop=Q("🍎🍎 Are there any apples?", ["Yes, there are.", "Yes, there is."], 0, id="g4en1-cont-q1")),
    S("shop", "seller", "الحليب خلص اليوم، بس في دكّان ثاني جنبي.", p="seller:point"),
    S("shop", "boy", "Is there any coffee for Grandad?", p="boy:think", stop=Q("🚫☕ Is there any coffee?", ["No, there isn't.", "No, there aren't."], 0, id="g4en1-cont-q2")),
    S("shop", "seller", "No, there isn't! بس عندي شاي طيّب.", p="seller:cheer"),
    S("home", "girl", "ستّي! جبنا a box of cereal، two bottles of water، a bag of apples و a can of lemonade.", p="girl:cheer", cam="wide",
      card=[("📦", "a box of cereal"), ("💧", "two bottles of water"), ("🛍️", "a bag of apples")]),
], practice=ep(add=[
    match("g4en1-cont-p1", "Match.", [("a glass of", "milk"), ("a bowl of", "soup"), ("a box of", "cereal"), ("a plate of", "sandwiches")]),
    fill("g4en1-cont-p2", "___ there any olives? Yes, there are.", ["Are", "Is"], prompt="Choose the word."),
]))


# ------------------------------------------------------------------ u2-04 food around the world: «مهرجانُ الأكلات»
# The school food festival: Jordan's mansaf, Japan's sushi, bubble tea, karabeej halab. Sami runs the fruit salad
# stand (Can I have …, please? Anything else? Here you are.), the recipe in order, the long ee sound.
F(T + "u2-04-skills.json", "مهرجانُ الأكلات", [
    S("class", "teacher", "اليوم مهرجان الأكلات بالمدرسة! كل صف عامل طاولة لأكلة من بلد.", p="teacher:point", cam="wide", card=("🍽️", "food festival")),
    CARDS("teacher", "Mansaf من الأردن: لحمة مع لبن ورز، وبيتاكل بالإيد. Sushi من اليابان: رز مع سمك أو خضار، بالعيدان chopsticks. Bubble tea من آسيا: مشروب حلو فيه كرات جيلي. و karabeej halab: حلو أردني بالقطر.",
          [("🇯🇴", "mansaf", "Jordan: meat, yoghurt and rice"), ("🍣", "sushi", "Japan: rice with fish, chopsticks"), ("🧋", "bubble tea", "Asia: sweet, jelly balls"), ("🍩", "karabeej halab", "Jordan: sweet with syrup")],
          cols=4, title="special dishes", dur=24,
          stop=Q("Where is mansaf from?", ["Jordan", "Japan"], 0, id="g4en1-skills-mansaf")),
    S("class", "boy", "أنا على طاولة سلطة الفواكه! بس لازم أحكي مع الزباين بالإنجليزي.", p="boy:hold"),
    CH("boy", "اسمعوا كيف منشتري بأدب: Can I have …, please? والبيّاع بيقول Anything else? ومنجاوب No, that's it, thanks!",
       [("👦", "Can I help you?", True), ("👧", "Can I have a bowl of fruit salad, please?"), ("👦", "Sure. Here you are! Anything else?", True), ("👧", "Can I have some grapes, please?"),
        ("👦", "Here you are. Anything else?", True), ("👧", "No, that's it, thanks!"), ("👦", "That's one dinar, please.", True)], dur=26,
       stop=Q("You want three lemons. You say:", ["Can I have three lemons, please?", "Here you are."], 0, id="g4en1-skills-please")),
    PATH("teacher", "وسامي كتب طريقة سلطة الفواكه: First أوّلاً، Then بعدين، After that بعد هيك، Last بالآخر.",
         [("🚿", "First, wash the fruit."), ("🔪", "Then, cut it."), ("🥣", "After that, put it in a bowl."), ("🍯", "Last, add some honey.")], title="a recipe", dur=20,
         stop=Q("In a recipe, what comes after «First»?", ["Then", "Last"], 0, id="g4en1-skills-f1")),
    S("class", "girl", "Yum! أطيب سلطة! وأنا جرّبت المنسف بالإيد متل الجدود.", p="girl:cheer", cam="wide"),
    SORT("teacher", "وصوت ee الطويل: بنسمعه بـ tea، و sweet، و three، و cheese. بس مش بـ bread ولا cup.",
         [("🔊", "long ee"), ("🔇", "no ee")],
         [("🍵", "tea", 0), ("🍬", "sweet", 0), ("3️⃣", "three", 0), ("🧀", "cheese", 0), ("🍞", "bread", 1), ("☕", "cup", 1)], dur=18,
         stop=Q("Which word has the long ee sound?", ["cheese", "cup"], 0, id="g4en1-skills-f2")),
    S("class", "teacher", "Thank you, everyone! مهرجان رائع.", p="teacher:cheer", cam="wide", card=("🏆", "the best stand!")),
], practice=ep(add=[
    order("g4en1-skills-p1", "Put the recipe in order.", ["First, wash the fruit.", "Then, cut it.", "After that, put it in a bowl.", "Last, add some honey."]),
    choice("g4en1-skills-p2", "Anything else?", ["No, that's it, thanks!", "Can I help you?"]),
], drop=["g4en1-skills-recipe"]))


# ================================================================== unit 3
# ------------------------------------------------------------------ u3-01 landscapes: «صورُ الطائرة»
# Back from a trip, Dad shows the photos he took from the plane window: the landscape words, wide / deep / high,
# a town is smaller than a city, and the «Is there …?» guessing game with the photos.
F(T + "u3-01-land.json", "صورُ الطائرة", [
    S("home", "dad", "تعالوا شوفوا الصور اللي صوّرتها من شبّاك الطيّارة!", p="dad:hold", cam="wide", card=("✈️", "photos from the plane")),
    S("home", "boy", "واو! شو هاد الخطّ الأزرق الطويل؟", p="boy:point"),
    W("teacher", "هاي كلمات الطبيعة: river نهر، mountain جبل، lake بحيرة، waterfall شلّال، city مدينة كبيرة، town بلدة صغيرة، forest غابة، hill تلّة، island جزيرة.",
      [("🌊", "river", "نهر"), ("⛰️", "mountain", "جبل"), ("🏞️", "lake", "بحيرة"), ("💦", "waterfall", "شلّال"), ("🏙️", "city", "مدينة"), ("🏘️", "town", "بلدة"),
       ("🌲", "forest", "غابة"), ("🌄", "hill", "تلّة"), ("🏝️", "island", "جزيرة")], title="landscapes", dur=28,
      stop=Q("🏝️ What's this?", ["island", "hill"], 0, id="g4en1-land-w-island")),
    SN("teacher", "و town أصغر من city. والجبل أعلى من التلّة. ومنوصف المكان بثلاث كلمات: wide عريض، deep عميق، high عالي.",
       [("A town is smaller than a city.", ["smaller"], "البلدةُ أصغرُ من المدينة.", "🏘️"), ("The river is wide.", ["wide."], "النهرُ عريض.", "↔️"),
        ("The lake is deep.", ["deep."], "البحيرةُ عميقة.", "⬇️"), ("The mountain is high.", ["high."], "الجبلُ عالٍ.", "⬆️")], dur=21,
       stop=Q("⬇️🌊 The water goes down a long way. It's …", ["deep", "wide"], 0, id="g4en1-land-deep")),
    S("home", "girl", "بابا، بدّي ألعب لعبة: بختار صورة، وسامي بيخمّن بأسئلة.", p="girl:hold"),
    SN("teacher", "منسأل: Is there an island? والجواب: Yes, there is. أو No, there isn't. ومع الجمع: Are there any hills? Yes, there are.",
       [("Is there an island?", ["Is", "there"], "هل توجدُ جزيرة؟", "🏝️"), ("Yes, there is. / No, there isn't.", ["is.", "isn't."], ""),
        ("Are there any hills?", ["Are", "there"], "هل توجدُ تلال؟", "🌄"), ("Yes, there are.", ["are."], "")], dur=18,
       stop=Q("🏝️ Is there an island?", ["Yes, there is.", "Yes, there are."], 0, id="g4en1-land-isthere")),
    CH("boy", "سامي بلّش يخمّن.",
       [("👦", "Is there a river?", True), ("👧", "No, there isn't."), ("👦", "Is there a high mountain?", True), ("👧", "Yes, there is. And there's a waterfall."),
        ("👦", "Are there any trees?", True), ("👧", "Yes, there are. It's a forest!"), ("👦", "It's photo three!", True)], dur=22),
    S("home", "dad", "صح! هاي صورة عجلون من فوق: جبل عالي، وغابة، وشلّال صغير.", p="dad:cheer", card=[("⛰️", "mountain"), ("🌲", "forest"), ("💦", "waterfall")]),
    S("home", "girl", "دوري يا بابا: It's got water all around it. What is it?", p="girl:point",
      stop=Q("It's got water all around it. What is it?", ["an island", "a forest"], 0, id="g4en1-land-f1")),
    S("home", "boy", "An island! متل الجزيرة اللي بالعقبة!", p="boy:cheer", cam="wide"),
], practice=ep(add=[
    match("g4en1-land-p1", "Match the word and its meaning.", [("wide", "عريض"), ("deep", "عميق"), ("high", "عالٍ")]),
    say_en("g4en1-land-p2", "Say the words.", [("🌊", "river"), ("💦", "waterfall"), ("🏝️", "island"), ("🌲", "forest")]),
]))


# ------------------------------------------------------------------ u3-02 -er than, the -est: «يومُ التنظيف»
# The family joins a clean-up day at the King Talal Dam picnic area. Comparing: bags, sticks, rocks; -er than and
# the -est, the spelling (big → bigger, wide → wider), Jordan's highest mountain and the world's; a clean bank.
F(T + "u3-02-story.json", "يومُ التنظيف", [
    S("park", "dad", "اليوم يوم تنظيف ضفّة السدّ. البسوا الكفوف!", p="dad:point", cam="wide", card=("🧤", "clean-up day")),
    S("park", "boy", "بابا، كيسي أكبر من كيس ليان! My bag is bigger than Layan's bag!", p="boy:hold"),
    S("park", "girl", "بس كيسي أثقل! My bag is heavier!", p="girl:hold"),
    I("teacher", "لمّا نقارن بين شيئين منزيد er ومنقول than: high بتصير higher than. ولمّا نقول الأكثر بين الكل منقول the ومنزيد est: the highest.", "cmp",
      items=[dict(e="🌄", t="hill", v=300), dict(e="⛰️", t="mountain", v=1800), dict(e="🏔️", t="Everest", v=8849)], forms=["high", "higher than", "the highest"], pair=[1, 0], unit="m", dur=24,
      stop=Q("A mountain is ___ than a hill.", ["higher", "high"], 0, id="g4en1-story-higher")),
    VF("teacher", "وانتبهوا للكتابة: big بتصير bigger بحرفين g، و wide بتصير wider بس r لأنّها بتخلص بـ e، و deep بتصير deeper.",
       [("big", "bigger", "🛍️"), ("big", "the biggest", "🛍️"), ("wide", "wider", "↔️"), ("wide", "the widest", "↔️"), ("deep", "deeper", "⬇️"), ("deep", "the deepest", "⬇️")],
       title="-er / -est", dur=20),
    S("park", "boy", "آه! رجلي غطست بالطين! The mud is deeper than my shoes!", p="boy:think", cam="wide"),
    SN("teacher", "ومن بلدنا: جبل أمّ الدامي أعلى جبل بالأردن. و Everest أعلى جبل بالعالم.",
       [("Umm ad-Dami is the highest mountain in Jordan.", ["the", "highest"], "جبلُ أمّ الدامي أعلى جبلٍ في الأردنّ.", "🇯🇴"),
        ("Everest is the highest mountain in the world.", ["the", "highest"], "إفرست أعلى جبلٍ في العالم.", "🏔️"), ("A river is wider than a road.", ["wider", "than"], "النهرُ أعرضُ من الشارع.", "🌊")], dur=20,
       stop=Q("Everest is ___ mountain in the world.", ["the highest", "higher"], 0, id="g4en1-story-f1")),
    I("teacher", "وبالأطوال كمان: سامي tall، ليان taller، وبابا the tallest.", "cmp", set="park",
      items=[dict(e="👦", t="Sami", v=130), dict(e="👧", t="Layan", v=134), dict(e="👨", t="Dad", v=180)], forms=["tall", "taller than", "the tallest"], pair=[1, 0], unit="cm", dur=18,
      stop=Q("Who is the tallest?", ["Dad (180 cm)", "Sami (130 cm)"], 0, id="g4en1-story-tallest")),
    S("park", "dad", "شوفوا الضفّة! صارت أنضف بكثير. It's cleaner than this morning!", p="dad:cheer", cam="wide", card=("✨", "cleaner!")),
    S("park", "girl", "وأحلى شي: إحنا ساعدنا! This is the cleanest picnic area!", p="girl:cheer"),
], practice=ep(fix=[('يا ويلي! النهر وسخ. يلّا نساعد فريق الاستكشاف ينظّفوه.', 'اليوم يوم تنظيف ضفّة السدّ! يلّا نساعد العيلة.')],
    add=[
    bins("g4en1-story-p1", "-er or -est?", [("⚖️", "two things: -er than"), ("👑", "all: the -est")],
         [("🏙️", "A city is bigger than a town.", 0), ("🏔️", "Everest is the highest mountain.", 1), ("🌊", "A river is wider than a road.", 0), ("🧒", "Dad is the tallest in my family.", 1)]),
    tf("g4en1-story-p2", "Read: «Layan is taller than Sami.» Sami is the tallest.", False),
], drop=["g4en1-story-dirty", "g4en1-story-gloves", "g4en1-story-wood", "g4en1-story-deepest"],
   qdrop=["g4en1-story-quiz-4", "g4en1-story-quiz-5"],
   qadd=[QZ("g4en1-story-qz6", "This is the ___ lake in Jordan.", ["deepest", "deeper"]), QT("g4en1-story-qz7", "The family picks up rubbish on clean-up day.", True)]))


# ------------------------------------------------------------------ u3-03 more … than, the most: «تصويتُ الرحلة»
# The class votes on the school trip. The eight adjectives; long words take more … than and the most; short ones
# -er; the vote: the most exciting place wins.
F(T + "u3-03-long.json", "تصويتُ الرحلة", [
    S("class", "teacher", "رحلة الصف قرّبت! كل واحد بيوصف المكان اللي بيحبّه، وبعدين منصوّت.", p="teacher:point", cam="wide", card=("🗳️", "the class vote")),
    W("teacher", "كلمات الوصف: exciting مثير، interesting ممتع ومفيد، delicious لذيذ، beautiful جميل، boring مملّ، colourful ملوّن، dangerous خطير، difficult صعب.",
      [("🎢", "exciting", "مثير"), ("🧐", "interesting", "ممتع"), ("😋", "delicious", "لذيذ"), ("🌸", "beautiful", "جميل"), ("😴", "boring", "مملّ"), ("🌈", "colourful", "ملوّن"),
       ("⚠️", "dangerous", "خطير"), ("🧗", "difficult", "صعب")], title="adjectives", dur=26,
      stop=Q("🌈 Which word?", ["colourful", "boring"], 0, id="g4en1-long-w-colourful")),
    S("class", "boy", "أنا بدّي مدينة الألعاب! It's exciting-er! يعني أكثر إثارة!", p="boy:cheer"),
    SN("teacher", "لا يا سامي! الكلمات الطويلة ما بنزيدلها er، منحطّ قبلها more: more exciting than. وللأكثر بين الكل: the most exciting.",
       [("The funfair is more exciting than the museum.", ["more", "than"], "مدينةُ الألعابِ أكثرُ إثارةً من المتحف.", "🎢"),
        ("The museum is more interesting than the zoo.", ["more", "than"], "المتحفُ أكثرُ إمتاعاً من حديقةِ الحيوان.", "🏛️"),
        ("Dana is the most beautiful place in Jordan!", ["the", "most"], "ضانا أجملُ مكانٍ في الأردنّ!", "🌸")], dur=22,
       stop=Q("Climbing is ___ difficult than swimming.", ["more", "most"], 0, id="g4en1-long-more")),
    SORT("teacher", "القاعدة: الكلمة القصيرة بتاخد er، والطويلة بتاخد more.",
         [("✏️", "-er"), ("➕", "more …")],
         [("⬆️", "high → higher", 0), ("🎢", "exciting → more exciting", 1), ("⬇️", "deep → deeper", 0), ("🌸", "beautiful → more beautiful", 1), ("🛍️", "big → bigger", 0), ("⚠️", "dangerous → more dangerous", 1)], dur=18),
    S("class", "girl", "وأنا بقول: the Dead Sea is more interesting! بنطفي عالمي!", p="girl:point"),
    I("teacher", "يلّا نعدّ الأصوات: مين المكان الأكثر إثارة؟", "cmp",
      items=[dict(e="🏛️", t="museum", v=6), dict(e="🌊", t="Dead Sea", v=9), dict(e="🎢", t="funfair", v=12)], forms=["exciting", "more exciting than", "the most exciting"], pair=[1, 0], dur=18,
      stop=Q("Which place is the most exciting? (12 votes)", ["the funfair", "the museum"], 0, id="g4en1-long-f1")),
    S("class", "boy", "يس! The funfair is the most exciting place!", p="boy:cheer", cam="wide"),
    S("class", "teacher", "بس تذكّروا: The rollercoaster is dangerous. لازم نسمع التعليمات!", p="teacher:point",
      stop=Q("Chocolate ice cream is ___ than vanilla.", ["more delicious", "the most delicious"], 0, id="g4en1-long-choc")),
    S("class", "girl", "والمرّة الجاية: the Dead Sea!", p="girl:cheer", card=("🌊", "next time!")),
], practice=ep(add=[
    fill("g4en1-long-p1", "The Dead Sea is ___ interesting place in Jordan.", ["the most", "more"], prompt="Choose the words."),
    tf("g4en1-long-p2", "We say «more higher».", False),
]))


# ------------------------------------------------------------------ u3-04 national parks: «ضيفةٌ في وادي رم»
# A camping night in Wadi Rum; a tourist from Spain lost her way back to her camp. The parks (Wadi Rum, the Grand
# Canyon, the Musandam Fjords); asking and giving the way on the map; the night story in order; the long i sound.
F(T + "u3-04-skills.json", "ضيفةٌ في وادي رم", [
    S("road", "dad", "وصلنا وادي رم! رمل أحمر وصخور عملاقة.", p="dad:point", cam="wide", card=("🏜️", "Wadi Rum")),
    CARDS("teacher", "محميّات من العالم: Wadi Rum بالأردن: رمل أحمر، وجمال، ورسومات قديمة عالصخور. The Grand Canyon بأمريكا: وادي عميق كثير ونهر Colorado تحت. و Musandam Fjords بعُمان: مي بكل مكان ودلافين وسلاحف.",
          [("🏜️", "Wadi Rum", "Jordan: red sand, camels, rock drawings"), ("🏞️", "the Grand Canyon", "the USA: very deep, a river"), ("🐬", "Musandam Fjords", "Oman: boats, dolphins, turtles")],
          cols=3, title="national parks", dur=24,
          stop=Q("What can you see in Wadi Rum?", ["camels and red rocks", "dolphins and turtles"], 0, id="g4en1-skills-rum")),
    S("road", "girl", "بابا، في سائحة شكلها ضايعة، عم تسأل بالإنجليزي!", p="girl:point"),
    CH("girl", "السائحة سألت بأدب، وليان جاوبتها.",
       [("👩", "Excuse me, can you tell me the way to the Sun Camp, please?"), ("👧", "Sure! Go straight ahead. Turn right at the big rock.", True),
        ("👧", "Go across the road. The camp is on the left.", True), ("👩", "Thank you very much!")], dur=20,
       stop=Q("You want to find the library. You say:", ["Excuse me, can you tell me the way to the library, please?", "Turn left."], 0, id="g4en1-skills-way")),
    I("teacher", "كلمات الاتّجاهات: go straight ahead امشِ دغري، turn right لفّ يمين، turn left لفّ شمال، go across اقطع الشارع، go along امشِ على طول الشارع.", "route",
      steps=[dict(t="go straight ahead", d="S"), dict(t="turn right", d="R"), dict(t="go along the road", d="S"), dict(t="turn left", d="L"), dict(t="go across the road", d="X")],
      goal=dict(e="⛺", w="Sun Camp"), start="🚙", dur=24,
      stop=Q("⬅️", ["turn left", "turn right"], 0, id="g4en1-skills-left")),
    PATH("teacher", "وهيك صارت القصّة بالترتيب: السائحة ضاعت، سألت ليان، ليان شرحتلها الطريق، ووصلت المخيّم بأمان.",
         [("😟", "The tourist is lost."), ("🗣️", "She asks Layan the way."), ("🧭", "Layan gives directions."), ("⛺", "She gets to the camp.")], title="the story in order", dur=16),
    night(S("road", "dad", "الليل بوادي رم: شوفوا النجوم!", p="dad:point", cam="wide", card=("✨", "night in Wadi Rum")), "blue"),
    SORT("teacher", "وصوت i الطويل: متل night، و light، و ride، و bike. بس مش متل fish ولا big.",
         [("🔊", "long i"), ("🔇", "short i")],
         [("🌙", "night", 0), ("💡", "light", 0), ("🚲", "bike", 0), ("🐟", "fish", 1), ("🛍️", "big", 1), ("🏇", "ride", 0)], dur=18,
         stop=Q("Which word has the long i sound?", ["bike", "fish"], 0, id="g4en1-skills-f1")),
    night(S("road", "girl", "Good night, Wadi Rum! بكرة منركب جمال!", p="girl:cheer"), "blue"),
], practice=ep(add=[
    order("g4en1-skills-p1", "Put the story in order.", ["The tourist is lost.", "She asks Layan the way.", "Layan gives directions.", "She gets to the camp."]),
    match("g4en1-skills-p2", "Match.", [("⬅️", "turn left"), ("➡️", "turn right"), ("⬆️", "go straight ahead"), ("🚸", "go across the road")]),
], drop=["g4en1-skills-whistle", "g4en1-skills-rescue"],
   qdrop=["g4en1-skills-quiz-3"], qadd=[QZ("g4en1-skills-qz6", "Who gives the tourist directions?", ["Layan", "Dad"])]))


# ================================================================== unit 4
# ------------------------------------------------------------------ u4-01 jobs: «يومُ المهن»
# Career day at school: parents come in their work clothes. The twelve jobs and where they work; the guessing game
# with yes / no questions; Sami's dream job.
F(T + "u4-01-jobs.json", "يومُ المهن", [
    S("class", "teacher", "اليوم يوم المهن! أهالي الطلّاب جايين يحكولنا عن شغلهم.", p="teacher:point", cam="wide", card=("👷", "career day")),
    W("teacher", "المهن: scientist عالِم، farmer مزارع، firefighter إطفائي، police officer شرطي، waiter نادل، teacher معلّم، mechanic ميكانيكي، doctor طبيب، chef طبّاخ، vet طبيب بيطري، carpenter نجّار، bus driver سائق باص.",
      [("🧑‍🔬", "scientist", "عالِم"), ("🧑‍🌾", "farmer", "مزارع"), ("🧑‍🚒", "firefighter", "إطفائيّ"), ("👮", "police officer", "شرطيّ"), ("🤵", "waiter / waitress", "نادل / نادلة"), ("🧑‍🏫", "teacher", "معلّم"),
       ("🧑‍🔧", "mechanic", "ميكانيكيّ"), ("🧑‍⚕️", "doctor", "طبيب"), ("🧑‍🍳", "chef", "طاهٍ"), ("🐾", "vet", "طبيبٌ بيطريّ"), ("🪚", "carpenter", "نجّار"), ("🚌", "bus driver", "سائقُ حافلة")],
      title="jobs", dur=32, stop=Q("🧑‍🚒 Who is it?", ["firefighter", "farmer"], 0, id="g4en1-jobs-w-fire")),
    SORT("teacher", "وكل مهنة إلها مكان: the doctor works in a hospital، the chef works in a restaurant، the farmer works on a farm، the mechanic works in a garage.",
         [("🏥", "hospital"), ("🍽️", "restaurant"), ("🚜", "farm"), ("🔧", "garage")],
         [("🧑‍⚕️", "doctor", 0), ("🧑‍🍳", "chef", 1), ("🧑‍🌾", "farmer", 2), ("🧑‍🔧", "mechanic", 3), ("🤵", "waiter", 1), ("🐄", "cows", 2)], dur=20,
         stop=Q("Who works with animals?", ["a vet", "a bus driver"], 0, id="g4en1-jobs-animals")),
    S("class", "girl", "مِس! خلّينا نلعب لعبة تخمين المهنة!", p="girl:cheer"),
    CH("girl", "ليان فكّرت بمهنة، والصف بيسأل أسئلة جوابها yes أو no.",
       [("👦", "Does this person help animals?", True), ("👧", "No."), ("👦", "Does this person work in a restaurant?", True), ("👧", "Yes!"),
        ("👦", "Does this person cook food?", True), ("👧", "Yes!"), ("👦", "Is this person a chef?", True), ("👧", "Yes, a chef!")], dur=24),
    S("class", "teacher", "دوري: This person drives children to school every day.", p="teacher:point",
      stop=Q("This person drives people to school every day.", ["a bus driver", "a police officer"], 0, id="g4en1-jobs-guess")),
    S("class", "boy", "وأنا لمّا أكبر بدّي أصير firefighter! بساعد الناس.", p="boy:cheer", cam="wide", card=("🧑‍🚒", "I want to be a firefighter!")),
    S("class", "girl", "وأنا vet، لأنّي بحبّ الحيوانات.", p="girl:cheer", card=("🐾", "I want to be a vet!"),
      stop=Q("Who helps ill people?", ["a doctor", "a carpenter"], 0, id="g4en1-jobs-ill")),
], practice=ep(add=[
    match("g4en1-jobs-p1", "Match the job and the place.", [("chef", "restaurant"), ("doctor", "hospital"), ("farmer", "farm"), ("mechanic", "garage")]),
    say_en("g4en1-jobs-p2", "Say the jobs.", [("🧑‍🔬", "scientist"), ("🪚", "carpenter"), ("🐾", "vet"), ("🧑‍🚒", "firefighter")]),
]))


# ------------------------------------------------------------------ u4-02 present continuous: «مكالمةُ الحرارة»
# Sami has a fever and stays home on career day; Layan video-calls him from the school fair: what is everyone doing
# right now? am / is / are + -ing, negatives, questions and short answers.
F(T + "u4-02-story.json", "مكالمةُ الحرارة", [
    S("home", "mom", "حرارتك عالية يا سامي، اليوم بتضلّ بالبيت.", p="mom:point", cam="wide", card=("🤒", "")),
    S("home", "boy", "بس اليوم معرض المهن! رح يفوتني كل إشي!", p="boy:think"),
    S("class", "girl", "سامي! أنا عم أحكيك فيديو من المعرض. I'm walking to the stands!", p="girl:hold", cam="wide", card=("📱", "a video call")),
    SN("teacher", "لمّا نحكي عن شي عم يصير هلّق منقول am أو is أو are، ومنزيد ing للفعل: I'm walking، he's cooking، they're playing.",
       [("I'm walking.", ["I'm", "walking."], "أنا أمشي الآن.", "🚶"), ("The chef is cooking.", ["is", "cooking."], "الطاهي يطبخُ الآن.", "🧑‍🍳"),
        ("The carpenter is cutting some wood.", ["is", "cutting"], "النجّارُ يقطعُ بعضَ الخشب.", "🪚"), ("They're playing a game.", ["They're", "playing"], "إنّهم يلعبون لعبة.", "🎲")], dur=22,
       stop=Q("The chef is ___ dinner.", ["cooking", "cook"], 0, id="g4en1-story-ing")),
    CH("boy", "سامي صار يسأل عن كل شي.",
       [("👦", "What's the vet doing?", True), ("👧", "She's looking after a cat."), ("👦", "What are the firefighters doing?", True), ("👧", "They're showing the fire engine!"),
        ("👦", "Is the farmer selling vegetables?", True), ("👧", "Yes, he is!")], dur=22),
    SN("teacher", "والنفي: isn't و aren't. والسؤال بنقلب: Are you wearing a jacket? والجواب القصير: Yes, I am. أو No, I'm not.",
       [("They aren't playing football. They're reading.", ["aren't", "They're"], "هم لا يلعبون كرةَ القدم. إنّهم يقرؤون.", "📚"),
        ("Are you wearing a green jacket?", ["Are", "wearing"], "هل ترتدي سترةً خضراء؟", "🧥"), ("Yes, I am. / No, I'm not.", ["am.", "not."], "")], dur=20,
       stop=Q("Are you wearing a green jacket?", ["No, I'm not.", "No, I don't."], 0, id="g4en1-story-areyou")),
    S("home", "boy", "ليان، Are you wearing your blue dress?", p="boy:point"),
    S("class", "girl", "No, I'm not! I'm wearing my school uniform! وهلّق the mechanic is fixing a car!", p="girl:cheer",
      stop=Q("🧑‍🌾🌱 What's the farmer doing?", ["He's growing vegetables.", "He's serving coffee."], 0, id="g4en1-story-doing")),
    S("home", "mom", "شو بتعمل يا سامي؟ What are you doing?", p="mom:point"),
    S("home", "boy", "I'm watching the fair with Layan! وحاسس حالي أحسن!", p="boy:cheer", cam="wide", card=("😊", "I'm feeling better!")),
], practice=ep(fix=[('مين ببيت حامد؟ يلّا نقرأ القصّة.', 'سامي مريض، واليوم معرض المهن! يلّا نشوف القصّة.'), ('"title": "Who is it?"', '"title": "A video call"')],
    add=[
    fill("g4en1-story-p1", "They ___ playing football. They're reading.", ["aren't", "isn't"], prompt="Choose the word."),
    choice("g4en1-story-p2", "👦📱 What's Sami doing?", ["He's watching the fair on the phone.", "He's cooking dinner."]),
], drop=["g4en1-story-wear", "g4en1-story-amer", "g4en1-story-arent"],
   qdrop=["g4en1-story-quiz-4", "g4en1-story-quiz-5"],
   qadd=[QZ("g4en1-story-qz6", "Why is Sami at home?", ["He's ill.", "He's playing."]), QT("g4en1-story-qz7", "We say: I'm walking.", True)]))


# ------------------------------------------------------------------ u4-03 must / mustn't: «رحلةُ الباص»
# The school bus trip to the library: the driver's rules and the librarian's. The eight rule words, must and
# mustn't on the two roads, and why rules keep us safe.
F(T + "u4-03-rules.json", "رحلةُ الباص", [
    S("street", "dad", "يلّا بسرعة! باص الرحلة بيطلع الساعة سبعة.", p="dad:point", cam="wide", card=("🚌", "the school trip")),
    S("street", "boy", "بابا، شو بصير إذا تأخّرت؟", p="boy:think"),
    W("teacher", "كلمات القوانين: arrive on time توصل عالوقت، be late تتأخّر، follow the rules تتبع القوانين، break the rules تكسر القوانين، be quiet تكون هادي، shout تصرّخ، put litter in the bin تحطّ الزبالة بالسلّة، drop litter ترمي الزبالة.",
      [("⏰", "arrive on time", "أصلُ في الموعد"), ("🐢", "be late", "أتأخّر"), ("📋", "follow the rules", "أتبعُ القوانين"), ("💥", "break the rules", "أخالفُ القوانين"),
       ("🤫", "be quiet in class", "أهدأُ في الصفّ"), ("📢", "shout in class", "أصرخُ في الصفّ"), ("🗑️", "put litter in the bin", "أضعُ النفاياتِ في السلّة"), ("🥤", "drop litter", "أرمي النفايات")],
      title="rules", dur=30, stop=Q("⏰ You must ___.", ["arrive on time", "be late"], 0, id="g4en1-rules-late")),
    S("road", "dad", "سائق الباص قال: You must wear your seat belt. You mustn't stand up!", p="dad:point", cam="wide"),
    FORK("teacher", "must يعني لازم، و mustn't يعني ممنوع. You must follow the rules. You mustn't drop litter.", "You must ✅", "You mustn't ❌",
         [("📋", "follow the rules"), ("⏰", "arrive on time"), ("🗑️", "put litter in the bin"), ("🤫", "be quiet in the library")],
         [("🥤", "drop litter"), ("📢", "shout"), ("💥", "break the rules")], title="rules", dur=22,
         stop=Q("You ___ be quiet in the library.", ["must", "mustn't"], 0, id="g4en1-rules-must")),
    S("class", "teacher", "وصلنا المكتبة! أمينة المكتبة بتقول: You must be quiet. You mustn't eat near the books.", p="teacher:point", cam="wide", card=("📚", "the library")),
    SN("teacher", "و must و mustn't بيضلّوا نفس الشي مع الكل: I must، he must، they mustn't. وبعدهم الفعل بدون s.",
       [("You must be quiet in the library.", ["must"], "يجبُ أن تكونَ هادئاً في المكتبة.", "🤫"), ("He mustn't drop litter.", ["mustn't"], "يُمنعُ أن يرميَ النفايات.", "🥤"),
        ("We must buy a ticket.", ["must"], "يجبُ أن نشتريَ تذكرة.", "🎫")], dur=18,
       stop=Q("You ___ play with fire.", ["mustn't", "must"], 0, id="g4en1-rules-mustnt")),
    S("class", "boy", "مِس، هاد الولد رمى علبة عالأرض!", p="boy:point"),
    S("class", "girl", "You mustn't drop litter! حطّها بالسلّة، الله يخلّيك.", p="girl:point", stop=Q("'You must buy a ticket.' Who says it?", ["the bus driver", "the chef"], 0, id="g4en1-rules-where")),
    S("street", "boy", "بابا! وصلنا عالوقت، والكل اتبع القوانين!", p="boy:cheer", cam="wide", card=("📋", "We followed the rules!")),
], practice=ep(add=[
    bins("g4en1-rules-p1", "must or mustn't?", [("✅", "You must …"), ("❌", "You mustn't …")],
         [("⏰", "arrive on time", 0), ("📢", "shout in class", 1), ("🗑️", "put litter in the bin", 0), ("🥤", "drop litter", 1), ("💺", "wear a seat belt", 0)]),
]))


# ------------------------------------------------------------------ u4-04 unusual jobs and emergencies: «دخّانٌ عند الجيران»
# A TV show about unusual jobs (a skyscraper window cleaner, a camel trainer, a tea taster); then smoke from the
# neighbours' kitchen: Layan calls 911 (name, address, emergency); the ay sound; Sami writes «When I grow up».
F(T + "u4-04-skills.json", "دخّانٌ عند الجيران", [
    S("home", "boy", "ماما، تعالي شوفي البرنامج: مهن غريبة بالعالم!", p="boy:point", cam="wide", card=("📺", "amazing jobs")),
    CARDS("teacher", "مهن غريبة: skyscraper window cleaner بينظّف شبابيك العمارات العالية كثير، لازم يكون حذر. camel trainer بيجهّز الجمال للسباق، وبيتأكّد إنّها صحّتها منيحة. و tea taster بيذوق مئات كاسات الشاي كل يوم!",
          [("🏙️", "window cleaner", "cleans very tall buildings"), ("🐪", "camel trainer", "gets camels ready for a race"), ("🍵", "tea taster", "tries hundreds of cups of tea")],
          cols=3, title="unusual jobs", dur=22,
          stop=Q("What does a camel trainer do?", ["gets camels ready for a race", "cleans windows"], 0, id="g4en1-skills-camel")),
    S("home", "girl", "ماما! في دخّان طالع من مطبخ الجيران!", p="girl:point", cam="wide"),
    S("home", "mom", "بسرعة، اتّصلي بالطوارئ 911 واحكي بهدوء، وأنا بدقّ عليهم الباب.", p="mom:point", card=("☎️", "911")),
    CH("girl", "ليان اتّصلت، وجاوبت على كل سؤال بهدوء: الاسم، والعنوان، وشو المشكلة.",
       [("🧑‍💼", "Hello, emergency services. What service do you need?"), ("👧", "I need the fire service, please.", True), ("🧑‍💼", "What's your name?"), ("👧", "Layan.", True),
        ("🧑‍💼", "What's your address?"), ("👧", "12 Jasmine Street, Amman.", True), ("🧑‍💼", "What's the emergency?"), ("👧", "There's smoke in my neighbour's kitchen!", True),
        ("🧑‍💼", "The fire engine is on its way.")], dur=30,
       stop=Q("My house is on fire! I need …", ["the fire service", "a chef"], 0, id="g4en1-skills-fire")),
    CARDS("teacher", "خدمات الطوارئ: ambulance الإسعاف للمريض والمصاب، the fire service الدفاع المدني للحريق، و the police الشرطة. ودايماً منحكي الاسم والعنوان والمشكلة.",
          [("🚑", "ambulance", "a broken leg, an ill person"), ("🚒", "the fire service", "fire and smoke"), ("🚓", "the police", "a thief, a car crash")], cols=3, dur=18,
          stop=Q("Your brother has got a broken leg. You need …", ["an ambulance", "a waiter"], 0, id="g4en1-skills-ambulance")),
    S("home", "mom", "الحمد لله! كانت الطبخة محروقة بس، والإطفائيّة وصلوا بسرعة.", p="mom:cheer", cam="wide"),
    SORT("teacher", "وصوت ay: بنسمعه بـ rain، و play، و cake، و snake. بس مش بـ cat ولا hat.",
         [("🔊", "ay sound"), ("🔇", "no ay")],
         [("🌧️", "rain", 0), ("🎮", "play", 0), ("🎂", "cake", 0), ("🐍", "snake", 0), ("🐱", "cat", 1), ("🎩", "hat", 1)], dur=18,
         stop=Q("Which word has the ay sound?", ["rain", "hat"], 0, id="g4en1-skills-f1")),
    SN("teacher", "وسامي كتب عن حلمه: When I grow up, I want to be a firefighter because I want to help people. وكل فكرة جديدة بفقرة جديدة.",
       [("When I grow up, I want to be a firefighter", ["want", "to", "be"], "عندما أكبرُ أريدُ أن أصبحَ إطفائيّاً", "🧑‍🚒"), ("because I want to help people.", ["because"], "لأنّي أريدُ أن أساعدَ الناس.")], dur=16,
       stop=Q("What do you want to be when you grow up?", ["I want to be a vet because I like animals.", "I'm nine."], 0, id="g4en1-skills-want")),
], practice=ep(add=[
    order("g4en1-skills-p1", "Put the phone call in order.", ["What service do you need?", "What's your name?", "What's your address?", "What's the emergency?"]),
    choice("g4en1-skills-p2", "A thief is in the shop! You need …", ["the police", "an ambulance"]),
], drop=["g4en1-skills-foley", "g4en1-skills-nader"],
   qdrop=["g4en1-skills-quiz-2", "g4en1-skills-quiz-3"],
   qadd=[QZ("g4en1-skills-qz6", "What's your address?", ["12 Jasmine Street.", "An ambulance."]), QZ("g4en1-skills-qz7", "What did Layan need?", ["the fire service", "a bus driver"])]))


# ================================================================== unit 9
# ------------------------------------------------------------------ u9-01 the club: «حوضُ السمك»
# A new aquarium in the living room: where things are (top, bottom, above, below, up, down); the plan to buy fish
# (where, when, who, what, why + will); water plants and a pond food chain.
F(T + "u9-01-club.json", "حوضُ السمك", [
    S("home", "dad", "جبت حوض سمك! وين نحطّه؟", p="dad:hold", cam="wide", card=("🐠", "an aquarium")),
    S("home", "girl", "على الرفّ الفوقاني! بس أكل السمك وين؟", p="girl:point"),
    CARDS("teacher", "كلمات المكان: top فوق، bottom تحت، above فوق الشيء، below تحت الشيء، up لفوق، down لتحت. The fish food is on the top shelf. It's above the books.",
          [("🔝", "top", "the top shelf"), ("⏬", "bottom", "the bottom shelf"), ("🔼", "above", "above the books"), ("🔽", "below", "below the plant"), ("⬆️", "up", ""), ("⬇️", "down", "")],
          cols=6, title="where is it?", dur=20,
          stop=Q("🔼 The fish food is ___ the books.", ["above", "below"], 0, id="g4en1-club-f1")),
    S("home", "boy", "بابا، بكرة رح نشتري سمك؟ بدّي أعرف كل شي!", p="boy:cheer"),
    SN("teacher", "أسئلة الاستفهام: Where وين، When إمتى، Who مع مين، What شو، Why ليش. ومع المستقبل منقول will.",
       [("Where will you go? To the pet shop.", ["Where", "will"], "إلى أين ستذهب؟ إلى متجرِ الحيوانات.", "📍"), ("When will you go? Tomorrow morning.", ["When", "will"], "متى ستذهب؟ صباحَ الغد.", "⏰"),
        ("Who will you go with? With my dad.", ["Who", "will"], "مع مَن ستذهب؟ مع أبي.", "👨"), ("What will you buy? Two fish.", ["What", "will"], "ماذا ستشتري؟ سمكتين.", "🐟")], dur=24,
       stop=Q("___ will you go? To the pet shop.", ["Where", "Who"], 0, id="g4en1-club-f2")),
    S("home", "girl", "و Why will you buy plants? ليش نباتات؟", p="girl:think"),
    CARDS("teacher", "لأنّ في نباتات بتعيش بالمي: water lily زنبق الماء بالمي العذبة، أوراقه كبيرة بتساعده يطفو. و seaweed الأعشاب البحريّة بالمي المالحة، جذوره طويلة بتمنعه يروح مع الموج. وكلّها بتحتاج ضوء الشمس.",
          [("🪷", "water lily", "freshwater, big leaves, floats"), ("🌿", "seaweed", "salty sea water, long roots"), ("☀️", "light from the Sun", "all plants need it")], cols=3, title="plants in water", dur=22,
          stop=Q("A water lily grows in …", ["freshwater", "salty water"], 0, id="g4en1-club-lily")),
    PATH("teacher", "وبالبركة في سلسلة غذائيّة: بتبلّش بالشمس، النبتة بتاخد طاقتها، الحشرة بتاكل النبتة، السمكة بتاكل الحشرة، والطير بياكل السمكة.",
         [("☀️", "the Sun"), ("🌿", "water plant"), ("🦟", "insect"), ("🐟", "fish"), ("🐦", "bird")], title="a water food chain", dur=18,
         stop=Q("Food chains start with …", ["the Sun", "the fish"], 0, id="g4en1-club-f3")),
    S("home", "boy", "جبنا سمكتين ونبتة! السمك فوق، والنبتة تحت بالـ bottom.", p="boy:cheer", cam="wide", card=("🐠", "two fish and a plant")),
], practice=ep(fix=[('أهلاً بنادي Bo! اليوم: كلمات المكان، والأسئلة، ومفاجأة علميّة.', 'أهلاً! اليوم: كلمات المكان، والأسئلة، وحوض سمك جديد بالصف.'), ("Bo's Learning Club", 'Language booster')],
    add=[
    match("g4en1-club-p1", "Match the question and the answer.", [("Where will you go?", "To the pet shop."), ("When will you go?", "Tomorrow."), ("Who will you go with?", "With my dad."), ("Why will you buy plants?", "For the fish.")]),
], drop=["g4en1-club-qwords"]))


# ------------------------------------------------------------------ u9-02 special days: «تقويمُ الصفّ»
# Layan's class calendar of special days: World Environment Day (5th of June), World Friendship Day, Flag Day in
# Jordan (16th of April). What we do on each; Layan's favourite.
F(T + "u9-02-festivals.json", "تقويمُ الصفّ", [
    S("class", "teacher", "اليوم منعلّق تقويم الأيّام المميّزة على حيط الصف.", p="teacher:point", cam="wide", card=("🗓️", "special days")),
    I("teacher", "عنّا ثلاث أيّام مميّزة: Flag Day يوم العلم بالأردن بـ 16 نيسان، World Environment Day يوم البيئة العالمي بـ 5 حزيران، و World Friendship Day يوم الصداقة العالمي.", "tline",
      ev=[dict(y="16th April", e="🇯🇴", t="Flag Day"), dict(y="5th June", e="🌍", t="World Environment Day"), dict(y="30th July", e="🤝", t="World Friendship Day")], dur=18),
    CARDS("teacher", "يوم البيئة: منفكّر كيف نساعد عالمنا: نروح عالمدرسة بالبسكليت، ونعيد التدوير، وناخد أكياس معنا عالسوق، ونستعمل قنّينة معدن، ونقلّل البلاستيك.",
          [("🚲", "ride a bike to school"), ("♻️", "recycle more"), ("🛍️", "take bags to the market"), ("🧴", "use a metal water bottle"), ("🚫", "use less plastic")], cols=5,
          title="World Environment Day: 5th June", dur=20,
          stop=Q("How can you help the environment?", ["use less plastic", "drop litter"], 0, id="g4en1-fest-plastic")),
    S("class", "boy", "أنا رح آخذ قنّينة معدن بدل البلاستيك!", p="boy:hold"),
    CARDS("teacher", "يوم الصداقة: منقول thank you لأصحابنا، ومنفكّر كيف نكون صديق منيح، ومنعمل بطاقات ورسائل، أو منعطي friendship bracelet إسوارة صداقة.",
          [("💌", "make a card"), ("✍️", "write a message"), ("📿", "give a friendship bracelet"), ("🙏", "say thank you")], cols=4, title="World Friendship Day", dur=17,
          stop=Q("On Friendship Day we say «thank you» to our friends.", ["True", "False"], 0, id="g4en1-fest-friend")),
    CARDS("teacher", "يوم العلم بالأردن 16 نيسان: منحتفل بعلمنا ومنغنّي النشيد الوطني، ومنحكي عن الولاء والانتماء. وبالمدرسة في مسيرة وطابور مميّز، والأهالي بيجوا يحضروا.",
          [("🇯🇴", "celebrate our flag"), ("🎶", "sing the national anthem"), ("🚶", "a parade around the school"), ("🏫", "a special assembly")], cols=4, title="Flag Day: 16th April", dur=19,
          stop=Q("What happens at school on Flag Day?", ["a parade and an assembly", "a swimming race"], 0, id="g4en1-fest-parade")),
    S("class", "girl", "My favourite day is Flag Day! بحبّ لمّا نغنّي النشيد كلّنا سوا.", p="girl:cheer", cam="wide", card=("🇯🇴", "Flag Day")),
    S("class", "boy", "وأنا بحبّ World Environment Day. رح أروح عالمدرسة بالبسكليت!", p="boy:cheer",
      stop=Q("When is World Environment Day?", ["the 5th of June", "the 16th of April"], 0, id="g4en1-fest-env")),
], practice=ep(add=[
    match("g4en1-fest-p1", "Match the day and what we do.", [("Flag Day", "sing the national anthem"), ("World Environment Day", "use less plastic"), ("World Friendship Day", "make a card for a friend")]),
]))
