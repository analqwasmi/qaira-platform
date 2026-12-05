"""Grade 4 «الدراسات الاجتماعية» term 2: reuses the Arabic term-1 builders (scripts/content/g1ar-t1) and writes to
content/grade4-social-t2. Question ids g4ss2-<key>-. Each lesson carries an interactive activity
(src/lessons/social/SocialLabs.tsx, shown through the "lab" step): my day, the compass, a map of Jordan, a weather station, sorting."""
import json, os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import lib2
from lib import L
from lib2 import anim, T, W, R, Q

ROOT = os.path.abspath(os.path.join(HERE, "../../.."))
CONTENT = os.path.join(ROOT, "content/grade4-social-t2") + "/"
P = "g4ss2"
SUBJECT = "دراسات اجتماعية"

def sql(lesson, title, unit_no, unit_title, lesson_no, minutes, summary):
    js = json.dumps(lesson, ensure_ascii=False).replace("'", "''")
    t, sm, ut = title.replace("'", "''"), summary.replace("'", "''"), unit_title.replace("'", "''")
    return f"""-- الصف الرابع · الدراسات الاجتماعية · الفصل الثاني · الوحدة {unit_no} {unit_title} · {lesson_no}: {title}
delete from public.content_items where kind='lesson' and subject='{SUBJECT}' and grade_min=4 and term=2 and unit_no={unit_no} and lesson_no={lesson_no};
insert into public.content_items (kind,title,subject,grade_min,grade_max,term,unit_no,unit_title,lesson_no,minutes,summary,published,lesson)
values ('lesson','{t}','{SUBJECT}',4,4,2,{unit_no},'{ut}',{lesson_no},{minutes},'{sm}',true,'{js}'::jsonb);
"""
lib2.CONTENT = CONTENT
lib2.sql = sql
finish = lib2.finish
C = L("x").C
def CINE(say, dur, cam, ship=None, tags=(), jo=False, set="solar"):
    """A filmed shot (src/lessons/cine): the camera glides through cam keyframes [x, y, width] on a drawn set,
    the spaceship follows ship [x, y, scale], and each tag (at 0..1, x, y, text[, "down"]) pops in as it is named."""
    c = {"set": set, "cam": cam}
    if ship: c["ship"] = ship
    if tags: c["tags"] = [dict(at=g[0], x=g[1], y=g[2], t=g[3], **({"to": g[4]} if len(g) > 4 else {})) for g in tags]
    d = dict(kind="cine", say=say, dur=dur, cine=c)
    if jo: d["dialect"] = "jo"
    return d
def TF(p, a): return dict(type="truefalse", prompt=p, answer=a)

def sort(title, say, bins, items, ok="أحسنت! مكانُها صحيح.", no="فكّرْ مرّةً أخرى، وجرّبْ مكاناً آخر.", kind="sort"):
    """bins [(id, emoji, text)]; items [(id, emoji, text, bin, line said when placed right)]"""
    msgs = {"ok": ok, "no": no}
    for i, e, t, b, m in items: msgs[i] = m
    return {"type": "lab", "kind": kind, "title": title, "say": say, "msgs": msgs,
            "tasks": [{"id": i, "t": t} for i, e, t in bins], "bins": [{"id": i, "e": e, "t": t} for i, e, t in bins],
            "items": [{"id": i, "e": e, "t": t, "bin": b} for i, e, t, b, m in items]}

def act(kind, title, say, tasks, msgs, mode=None):
    d = {"type": "lab", "kind": kind, "title": title, "say": say, "msgs": msgs, "tasks": [{"id": i, "t": t} for i, t in tasks]}
    if mode: d["mode"] = mode
    return d

COMPASS = act("compass", "نشاطي: أضعُ كلَّ صورةٍ في جهتِها", "ضعِ الشمسَ في الشرق، والشجرةَ في الغرب، والنجمةَ في الشمال، والسمكةَ في الجنوب.",
    [("sun", "الشمس في الشرق"), ("tree", "الشجرة في الغرب"), ("star", "النجمة في الشمال"), ("fish", "السمكة في الجنوب")],
    {"sun": "أحسنت! الشمسُ تُشرقُ من جهةِ الشرق.", "tree": "أحسنت! وضعتَ الشجرةَ في جهةِ الغرب.", "star": "أحسنت! النجمةُ في جهةِ الشمال.",
     "fish": "أحسنت! السمكةُ في جهةِ الجنوب.", "no": "ليست هذه جهتَها. انظرْ إلى اسمِ الجهةِ وجرّبْ مرّةً أخرى."})
JORDAN_DIRS = act("jordan", "نشاطي: خريطةُ وطني الأردنّ", "هذه خريطةُ وطني الأردنّ. ألمسْ كلَّ جهة، لتعرفَ الدولةَ التي تحدُّ الأردنَّ منها.",
    [("north", "الشمال"), ("east", "الشرق"), ("south", "الجنوب"), ("west", "الغرب")],
    {"north": "تحدُّ الأردنَّ من الشمالِ سوريا.", "east": "تحدُّ الأردنَّ من الشرقِ العراق.", "south": "تحدُّ الأردنَّ من الجنوبِ السعوديّة.",
     "west": "تحدُّ الأردنَّ من الغربِ فلسطين."}, mode="dirs")
JORDAN_LAND = act("jordan", "نشاطي: أشكالُ سطحِ الأرضِ في وطني", "انظرْ إلى خريطةِ وطني الأردنِّ الجميل، وألمسْ كلَّ علامةٍ لتتعرّفَ إلى شكلِ سطحِ الأرضِ فيها.",
    [("mountain", "جبل"), ("plain", "سهل"), ("river", "نهر"), ("valley", "وادٍ"), ("sea", "بحر")],
    {"mountain": "جبالُ عجلون: أرضٌ مرتفعةٌ ولها قمّة، تكسوها الأشجار.", "plain": "سهولُ إربد: أرضٌ واسعةٌ ومنبسطة، يُزرعُ فيها القمح.",
     "river": "نهرُ اليرموك: مجرى مائيٌّ له ضفّتان.", "valley": "وادي رم: أرضٌ منخفضةٌ تقعُ بين جبلين.",
     "sea": "خليجُ العقبة: منطقةٌ واسعةٌ تتجمّعُ فيها المياهُ المالحة."}, mode="land")
WEATHER = act("weather", "نشاطي: محطّةُ الطقس", "أنا الراصدُ الجوّيّ! اخترْ حالةَ الطقس، وشاهدْ كيف تتغيّرُ السماءُ وميزانُ الحرارةِ وملابسُ الطفل.",
    [("hot", "حارّ"), ("cold", "بارد"), ("clear", "صافٍ"), ("rainy", "ماطر"), ("cloudy", "غائم")],
    {"hot": "الطقسُ حارّ: درجةُ الحرارةِ مرتفعة، ونرتدي الملابسَ الخفيفة.", "cold": "الطقسُ بارد: درجةُ الحرارةِ منخفضة، ونرتدي الملابسَ الثقيلة.",
     "clear": "الطقسُ صافٍ: لا توجدُ غيومٌ في السماء.", "rainy": "الطقسُ ماطر: تتساقطُ الأمطار، فنحملُ المظلّة.",
     "cloudy": "الطقسُ غائم: الغيومُ كثيرةٌ في السماء."})

def run(c, items):
    """("s", text, title, emoji[, say])  ("j", text, title, emoji) Jordanian  ("c", id, prompt, opts, ans[, kw])  ("t", id, prompt, ans)
    ("m", id, prompt, pairs)  ("o", id, prompt, items)  ("f", id, prompt, sentence, opts, ans)  ("lab", step dict)"""
    for it in items:
        k, a = it[0], it[1:]
        if k == "s": c.say(a[0], title=a[1], emoji=a[2], say=a[3] if len(a) > 3 else None)
        elif k == "j": c.say(a[0], title=a[1], emoji=a[2], jo=True)
        elif k == "c": c.choice(a[0], a[1], a[2], a[3], **(a[4] if len(a) > 4 else {}))
        elif k == "t": c.tf(a[0], a[1], a[2])
        elif k == "m": c.match(a[0], a[1], a[2])
        elif k == "o": c.order(a[0], a[1], a[2])
        elif k == "f": c.fill(a[0], a[1], a[2], a[3], a[4])
        elif k == "lab": c.steps.append(dict(a[0], caption=True))
        else: raise ValueError(k)

def lesson(U, lesson_no, file, key, title, items, quiz, video_title, scenes, stops, objectives, summary, pages, minutes=20):
    c = L(f"{P}-{key}-")
    run(c, items)
    c.quiz(f"اختبار: {title.split(':')[0]}", [(f"quiz-{i+1}", q) for i, q in enumerate(quiz)])
    v = anim(video_title, scenes)
    for n, (si, (p, o, a)) in enumerate(sorted(stops.items())):
        v["scenes"][si]["stop"] = Q(f"{P}-{key}-v{n+1}", p, o, a)
    finish(c, v, objectives, file, title, **U, lesson_no=lesson_no, minutes=minutes, summary=summary, pages=pages)


def timeline(title, say, items, done, ends=None, no="ليست هذه. فكّرْ: أيُّها جاءَ قبلَ الآخر؟", task="رتّبتُها من الأقدمِ إلى الأحدث"):
    """items [(id, emoji, text, line said when tapped in turn)] in the right order; ends [(id, emoji, text)] the two ends of the line"""
    d = {"type": "lab", "kind": "timeline", "title": title, "say": say, "msgs": {"no": no, "done": done, **{i: m for i, e, t, m in items}},
         "tasks": [{"id": "order", "t": task}], "items": [{"id": i, "e": e, "t": t, "bin": ""} for i, e, t, m in items]}
    if ends: d["bins"] = [{"id": i, "e": e, "t": t} for i, e, t in ends]
    return d
