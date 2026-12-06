"""Grade 3 «التربية الإسلاميّة» term 1: same builders as the term-2 books (scripts/content/g3is-t2), writes to
content/grade3-islamic-t1. Question ids g3is1-<key>-.
Quran text is the Uthmani text (quranenc.com, via the quran-json package). Ayahs are never read by the device voice:
say cards that show an ayah carry a `say` without it, and the Quran steps play recorded recitations."""
import json, os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import lib2
from lib import L
from lib2 import anim, T, W, R, Q

ROOT = os.path.abspath(os.path.join(HERE, "../../.."))
CONTENT = os.path.join(ROOT, "content/grade3-islamic-t1") + "/"
P = "g3is1"
SUBJECT = "تربية إسلامية"

SURAH = {
    96: ('العلق', ['ٱقۡرَأۡ بِٱسۡمِ رَبِّكَ ٱلَّذِي خَلَقَ', 'خَلَقَ ٱلۡإِنسَٰنَ مِنۡ عَلَقٍ', 'ٱقۡرَأۡ وَرَبُّكَ ٱلۡأَكۡرَمُ', 'ٱلَّذِي عَلَّمَ بِٱلۡقَلَمِ', 'عَلَّمَ ٱلۡإِنسَٰنَ مَا لَمۡ يَعۡلَمۡ', 'كَلَّآ إِنَّ ٱلۡإِنسَٰنَ لَيَطۡغَىٰٓ', 'أَن رَّءَاهُ ٱسۡتَغۡنَىٰٓ', 'إِنَّ إِلَىٰ رَبِّكَ ٱلرُّجۡعَىٰٓ', 'أَرَءَيۡتَ ٱلَّذِي يَنۡهَىٰ', 'عَبۡدًا إِذَا صَلَّىٰٓ', 'أَرَءَيۡتَ إِن كَانَ عَلَى ٱلۡهُدَىٰٓ', 'أَوۡ أَمَرَ بِٱلتَّقۡوَىٰٓ', 'أَرَءَيۡتَ إِن كَذَّبَ وَتَوَلَّىٰٓ', 'أَلَمۡ يَعۡلَم بِأَنَّ ٱللَّهَ يَرَىٰ', 'كَلَّا لَئِن لَّمۡ يَنتَهِ لَنَسۡفَعَۢا بِٱلنَّاصِيَةِ', 'نَاصِيَةٖ كَٰذِبَةٍ خَاطِئَةٖ', 'فَلۡيَدۡعُ نَادِيَهُۥ', 'سَنَدۡعُ ٱلزَّبَانِيَةَ', 'كَلَّا لَا تُطِعۡهُ وَٱسۡجُدۡۤ وَٱقۡتَرِب۩']),
    97: ('القدر', ['إِنَّآ أَنزَلۡنَٰهُ فِي لَيۡلَةِ ٱلۡقَدۡرِ', 'وَمَآ أَدۡرَىٰكَ مَا لَيۡلَةُ ٱلۡقَدۡرِ', 'لَيۡلَةُ ٱلۡقَدۡرِ خَيۡرٞ مِّنۡ أَلۡفِ شَهۡرٖ', 'تَنَزَّلُ ٱلۡمَلَـٰٓئِكَةُ وَٱلرُّوحُ فِيهَا بِإِذۡنِ رَبِّهِم مِّن كُلِّ أَمۡرٖ', 'سَلَٰمٌ هِيَ حَتَّىٰ مَطۡلَعِ ٱلۡفَجۡرِ']),
    1: ('الفاتحة', ['بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ', 'ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ', 'ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ', 'مَٰلِكِ يَوۡمِ ٱلدِّينِ', 'إِيَّاكَ نَعۡبُدُ وَإِيَّاكَ نَسۡتَعِينُ', 'ٱهۡدِنَا ٱلصِّرَٰطَ ٱلۡمُسۡتَقِيمَ', 'صِرَٰطَ ٱلَّذِينَ أَنۡعَمۡتَ عَلَيۡهِمۡ غَيۡرِ ٱلۡمَغۡضُوبِ عَلَيۡهِمۡ وَلَا ٱلضَّآلِّينَ']),
}
def AR(n): return str(n).translate(str.maketrans("0123456789", "٠١٢٣٤٥٦٧٨٩"))
def ay(s, a): return dict(s=s, a=a, text=SURAH[s][1][a - 1])
def A(s, a): return SURAH[s][1][a - 1]
def ayahs(s, nums=None): return [ay(s, a) for a in (nums or range(1, len(SURAH[s][1]) + 1))]

def sql(lesson, title, unit_no, unit_title, lesson_no, minutes, summary):
    js = json.dumps(lesson, ensure_ascii=False).replace("'", "''")
    t, sm, ut = title.replace("'", "''"), summary.replace("'", "''"), unit_title.replace("'", "''")
    return f"""-- الصف الثالث · التربية الإسلاميّة · الفصل الأول · الوحدة {unit_no} {unit_title} · {lesson_no}: {title}
delete from public.content_items where kind='lesson' and subject='{SUBJECT}' and grade_min=2 and term=1 and unit_no={unit_no} and lesson_no={lesson_no};
insert into public.content_items (kind,title,subject,grade_min,grade_max,term,unit_no,unit_title,lesson_no,minutes,summary,published,lesson)
values ('lesson','{t}','{SUBJECT}',2,2,1,{unit_no},'{ut}',{lesson_no},{minutes},'{sm}',true,'{js}'::jsonb);
"""
lib2.CONTENT = CONTENT
lib2.sql = sql
finish = lib2.finish
C = L("x").C
def TF(p, a): return dict(type="truefalse", prompt=p, answer=a)
def CQ(p, o, a, say=None):
    d = C(p, o, a); d["quran"] = True
    if say: d["say"] = say
    return d
def CS(p, o, a, say): d = C(p, o, a); d["say"] = say; return d

def act(kind, title, say, tasks, msgs):
    return {"type": "lab", "kind": kind, "title": title, "say": say, "msgs": msgs, "tasks": [{"id": i, "t": t} for i, t in tasks]}

def sort(title, say, bins, items, ok="أحسنت! مكانُها صحيح.", no="فكّرْ مرّةً أخرى، وجرّبْ مكاناً آخر."):
    """A sorting activity: bins [(id, emoji, text)], items [(id, emoji, text, bin, line said when placed right)]."""
    msgs = {"ok": ok, "no": no}
    for i, e, t, b, m in items: msgs[i] = m
    return {"type": "lab", "kind": "sort", "title": title, "say": say, "msgs": msgs,
            "tasks": [{"id": i, "t": t} for i, e, t in bins], "bins": [{"id": i, "e": e, "t": t} for i, e, t in bins],
            "items": [{"id": i, "e": e, "t": t, "bin": b} for i, e, t, b, m in items]}
GOOD, BAD = ("good", "😊", "سُلُوكٌ صَحِيحٌ"), ("bad", "☹️", "سُلُوكٌ غَيْرُ صَحِيحٍ")

def run(c, items):
    """Compact tuples:
    ("s", text, title, emoji[, say|None])  ("j", text, title, emoji) Jordanian card
    ("c", id, prompt, opts, ans[, kw])  ("t", id, prompt, ans)  ("m", id, prompt, pairs)  ("o", id, prompt, items)
    ("f", id, prompt, sentence, opts, ans)
    ("q", surah, mode[, title])  the surah on the Quran reader (listen | repeat | memorize)
    ("qa", ref, s, a, text[, audio])  one ayah, or part of one, quoted on the Quran reader («قال تعالى»)
    ("r", id, prompt, s, [ayah numbers][, hidden])  recite into the microphone
    ("fq", id, prompt, sentence, opts, ans)  ("oq", id, prompt, items)  ("cq", id, prompt, opts, ans)  Quran-text questions"""
    for it in items:
        k, a = it[0], it[1:]
        if k == "s": c.say(a[0], title=a[1], emoji=a[2], say=a[3] if len(a) > 3 else None)
        elif k == "j": c.say(a[0], title=a[1], emoji=a[2], jo=True)
        elif k == "c": c.choice(a[0], a[1], a[2], a[3], **(a[4] if len(a) > 4 else {}))
        elif k == "t": c.tf(a[0], a[1], a[2])
        elif k == "m": c.match(a[0], a[1], a[2], **(a[3] if len(a) > 3 else {}))
        elif k == "o": c.order(a[0], a[1], a[2])
        elif k == "f": c.fill(a[0], a[1], a[2], a[3], a[4])
        elif k == "q":
            s = a[0]; d = {"type": "quran", "surah": s, "name": SURAH[s][0], "ayahs": ayahs(s), "mode": a[1]}
            if len(a) > 2: d["title"] = a[2]
            if s == 1: d["bismillah"] = False
            c.steps.append(d)
        elif k == "qa":
            x = dict(s=a[1], a=a[2], text=a[3])
            if len(a) > 4: x["audio"] = a[4]
            c.steps.append({"type": "quran", "title": "قال تعالى", "surah": a[1], "name": a[0].split(":")[0], "ref": a[0], "ayahs": [x], "mode": "listen", "bismillah": False})
        elif k == "qs":   # ("qs", s, [ayah numbers][, title])  ayahs of the studied surah quoted on the reader
            c.steps.append({"type": "quran", "title": a[2] if len(a) > 2 else "قال تعالى", "surah": a[0], "name": SURAH[a[0]][0], "ayahs": ayahs(a[0], a[1]), "mode": "listen", "bismillah": False})
        elif k == "lab": c.steps.append(a[0])
        elif k == "r": c.q(a[0], type="recite", prompt=a[1], ayahs=ayahs(a[2], a[3]), hidden=bool(len(a) > 4 and a[4]), review=False)
        elif k == "fq": c.fill(a[0], a[1], a[2], a[3], a[4], quran=True)
        elif k == "oq": c.order(a[0], a[1], a[2], quran=True)
        elif k == "cq": c.choice(a[0], a[1], a[2], a[3], quran=True)
        else: raise ValueError(k)

def surah_drill(key, s, fills, half=None):
    """The standard recitation block of a surah lesson: repeat, recite in parts, order the ayahs, fill the missing word,
    memorise, then recite from memory. fills = [(ayah no, word to hide, [options])]."""
    n = len(SURAH[s][1]); h = half or (n + 1) // 2
    out = [("j", f"هلّق دورك! اسمع كلّ آية من سورة {SURAH[s][0]} وردّدها بعد القارئ بصوت واضح.", "أَسْتَمِعُ وَأُرَدِّدُ", "🗣️"),
           ("q", s, "repeat", f"أُرَدِّدُ: سُورَةُ {SURAH[s][0]}"),
           ("r", "rec-1", f"اتلُ الآيات ({AR(1)}–{AR(h)}) وأنت تنظر إليها", s, list(range(1, h + 1))),
           ("r", "rec-2", f"اتلُ الآيات ({AR(h + 1)}–{AR(n)})", s, list(range(h + 1, n + 1))),
           ("oq", "order", "رتّب آيات السورة كما في المصحف", SURAH[s][1][:min(n, 4)])]
    for i, (a, w, opts) in enumerate(fills):
        t = A(s, a); assert w in t, (s, a, w)
        out.append(("fq", f"fill-{i+1}", "أكمل الآية الكريمة", t.replace(w, "___", 1), opts, opts.index(w)))
    out += [("j", "يلّا نحفظ! اختار «أحفظ»، واخفي الكلمات شوي شوي، ولمّا تنسى كلمة المسها.", "أَحْفَظُ السُّورَةَ", "🧠"),
            ("q", s, "memorize", f"أَحْفَظُ: سُورَةُ {SURAH[s][0]}"),
            ("r", "rec-all", f"اتلُ سورة {SURAH[s][0]} غيباً", s, list(range(1, n + 1)), True)]
    return out

def lesson(U, lesson_no, file, key, title, items, quiz, video_title, scenes, stops, objectives, summary, pages, minutes=20):
    c = L(f"{P}-{key}-")
    run(c, items)
    c.quiz(f"اختبار: {title.split(':')[0]}", [(f"quiz-{i+1}", q) for i, q in enumerate(quiz)])
    v = anim(video_title, scenes)
    for n, (si, (p, o, a)) in enumerate(sorted(stops.items())):
        v["scenes"][si]["stop"] = Q(f"{P}-{key}-v{n+1}", p, o, a)
    finish(c, v, objectives, file, title, **U, lesson_no=lesson_no, minutes=minutes, summary=summary, pages=pages)

def run3(c, items):
    """run() plus ("qr", s, [ayah numbers], mode, title): part of a long surah on the Quran reader."""
    rest = []
    for it in items:
        if it[0] == "qr":
            s, nums, mode, title = it[1:]
            run(c, rest); rest = []
            c.steps.append({"type": "quran", "title": title, "surah": s, "name": SURAH[s][0], "ayahs": ayahs(s, nums), "mode": mode, "bismillah": nums[0] == 1 and s != 1})  # al-Fatiha: the basmala is its first ayah
        else: rest.append(it)
    run(c, rest)

def part_drill(s, a0, a1, fills, order=None):
    """The recitation block for ayahs a0..a1 of a long surah: repeat, recite in two parts, order, fill the word,
    memorise, recite from memory. fills = [(ayah no, word to hide, [options])]."""
    nums = list(range(a0, a1 + 1)); h = a0 + (len(nums) + 1) // 2 - 1; name = SURAH[s][0]
    rng = f"({AR(a0)}–{AR(a1)})"
    out = [("j", f"هلّق دورك! اسمع كلّ آية من سورة {name} {rng} وردّدها بعد القارئ بصوت واضح.", "أَسْتَمِعُ وَأُرَدِّدُ", "🗣️"),
           ("qr", s, nums, "repeat", f"أُرَدِّدُ: سُورَةُ {name} {rng}"),
           ("r", "rec-1", f"اتلُ الآيات ({AR(a0)}–{AR(h)}) وأنت تنظر إليها", s, list(range(a0, h + 1))),
           ("r", "rec-2", f"اتلُ الآيات ({AR(h + 1)}–{AR(a1)})", s, list(range(h + 1, a1 + 1))),
           ("oq", "order", "رتّب الآيات الكريمة كما في المصحف", [A(s, a) for a in (order or nums[:4])])]
    for i, (a, w, opts) in enumerate(fills):
        t = A(s, a); assert w in t, (s, a, w)
        out.append(("fq", f"fill-{i+1}", "أكمل الآية الكريمة", t.replace(w, "___", 1), opts, opts.index(w)))
    out += [("j", "يلّا نحفظ! اختار «أحفظ»، واخفي الكلمات شوي شوي، ولمّا تنسى كلمة المسها.", "أَحْفَظُ الْآيَاتِ", "🧠"),
            ("qr", s, nums, "memorize", f"أَحْفَظُ: سُورَةُ {name} {rng}"),
            ("r", "rec-all", f"اتلُ الآيات {rng} من سورة {name} غيباً", s, nums, True)]
    return out

def lesson3(U, lesson_no, file, key, title, items, quiz, video_title, scenes, stops, objectives, summary, pages, minutes=25):
    c = L(f"{P}-{key}-")
    run3(c, items)
    c.quiz(f"اختبار: {title.split(':')[0]}", [(f"quiz-{i+1}", q) for i, q in enumerate(quiz)])
    v = anim(video_title, scenes)
    for n, (si, (p, o, a)) in enumerate(sorted(stops.items())):
        v["scenes"][si]["stop"] = Q(f"{P}-{key}-v{n+1}", p, o, a)
    finish(c, v, objectives, file, title, **U, lesson_no=lesson_no, minutes=minutes, summary=summary, pages=pages)

def wd(s, a, i): return A(s, a).split()[i]
def fill(s, a, i, others): w = wd(s, a, i); return (a, w, [w] + others)
