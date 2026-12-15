"""Grade 2 «العلوم» term 1: reuses the Arabic term-1 builders (scripts/content/g1ar-t1) and writes to
content/grade2-science-t1. Question ids g2sc1-<key>-. Each lesson carries a virtual lab (src/lessons/science/Labs.tsx)."""
import json, os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import lib2
from lib import L
from lib2 import anim, T, W, R, Q

ROOT = os.path.abspath(os.path.join(HERE, "../../.."))
CONTENT = os.path.join(ROOT, "content/grade2-science-t1") + "/"
P = "g2sc1"
SUBJECT = "علوم"

def sql(lesson, title, unit_no, unit_title, lesson_no, minutes, summary):
    js = json.dumps(lesson, ensure_ascii=False).replace("'", "''")
    t, sm, ut = title.replace("'", "''"), summary.replace("'", "''"), unit_title.replace("'", "''")
    return f"""-- الصف الثاني · العلوم · الفصل الأول · الوحدة {unit_no} {unit_title} · {lesson_no}: {title}
delete from public.content_items where kind='lesson' and subject='{SUBJECT}' and grade_min=2 and term=1 and unit_no={unit_no} and lesson_no={lesson_no};
insert into public.content_items (kind,title,subject,grade_min,grade_max,term,unit_no,unit_title,lesson_no,minutes,summary,published,lesson)
values ('lesson','{t}','{SUBJECT}',2,2,1,{unit_no},'{ut}',{lesson_no},{minutes},'{sm}',true,'{js}'::jsonb);
"""
lib2.CONTENT = CONTENT
lib2.sql = sql
finish = lib2.finish
C = L("x").C
def TF(p, a): return dict(type="truefalse", prompt=p, answer=a)

# Every virtual lab: its title, what to do, its tasks, and every line it says (recorded like any other line).
LABS = {
  "seeds": ("مختبري: النباتاتُ تنمو وتتغيّر", "ازرعْ بذورَ العدسِ في طبقِ كرتونةِ البيض، واسقِها، ثمّ اسحبِ الشمسَ لتمرَّ الأيّام، وقِسْ طولَ النبتة.",
            [("plant", "زرعت البذور"), ("water", "سقيتها"), ("grow", "مرّ أسبوعان"), ("measure", "قست الطول")],
            {"plant": "وضعتُ البذورَ في التربة. الآنَ تحتاجُ إلى الماء.", "water": "سقيتُ البذور. البذورُ تحتاجُ إلى الماءِ لتنمو.",
             "grow": "مرّ أسبوعان: نمتِ البذورُ وأصبحتْ نباتاتٍ صغيرة. النموُّ من خصائصِ الكائناتِ الحيّة!",
             "measure": "قِستُ طولَ النبتة. النباتُ عندما ينمو يزدادُ طولُه ويكبرُ حجمُه."}),
  "heredity": ("مختبري: الأرانبُ وصغارُها", "انظرْ إلى الأرانبِ الكبيرة، ثمّ اسحبْ كلَّ أرنبٍ صغيرٍ إلى الأرنبِ الذي يُشبهُه.",
            [("k0", "الصغير الأبيض"), ("k1", "الصغير البنّيّ"), ("k2", "الصغير متدلّي الأذنين")],
            {"k0": "هذا الصغيرُ أبيضُ وعيناه حمراوان، مثلُ الأرنبِ (أ).", "k1": "هذا الصغيرُ بنّيُّ اللون، مثلُ الأرنبِ (ب).",
             "k2": "أذناه متدلّيتان ولونُه مثلُ الأرنبِ (جـ). الصغارُ ترثُ صفاتِها من آبائِها: هذه هي الوراثة!",
             "no": "انظرْ جيّداً إلى لونِ الفروِ وشكلِ الأذنين."}),
  "shelter": ("مختبري: المأوى", "اسحبْ كلَّ حيوانٍ إلى المأوى المناسبِ له.",
            [("bird", "العصفور"), ("squirrel", "السنجاب"), ("rabbit", "الأرنب"), ("worm", "دودة الأرض")],
            {"bird": "يبني العصفورُ عشَّه على أغصانِ الأشجار.", "squirrel": "يعيشُ السنجابُ في تجاويفِ الأشجار.",
             "rabbit": "يحفرُ الأرنبُ جحراً في الأرضِ يحتمي فيه.", "worm": "تعيشُ دودةُ الأرضِ في التربة، فتهوّيها وتحسّنُها.",
             "no-bird": "العصفورُ يبني عشَّه عالياً على الشجرة.", "no-squirrel": "السنجابُ يحبُّ تجويفاً في جذعِ الشجرة.",
             "no-rabbit": "الأرنبُ يعيشُ في جحرٍ تحتَ الأرض.", "no-worm": "دودةُ الأرضِ تعيشُ داخلَ التربة."}),
  "camo": ("مختبري: من يختبئُ هنا؟", "حرّكِ العدسةَ المكبّرةَ ببطء، وابحثْ عن الحيواناتِ التي تختبئُ بالتمويه.",
            [("viper", "الأفعى"), ("moth", "الفراشة الليليّة"), ("chameleon", "الحرباء"), ("hopper", "الجرادة")],
            {"viper": "وجدتُ أفعى لونُها مثلُ لونِ الرمال!", "moth": "فراشةٌ لونُها مثلُ لحاءِ الشجرة.",
             "chameleon": "الحرباءُ تغيّرُ لونَها لتشبهَ الأوراقَ الخضراء.", "hopper": "جرادةٌ خضراءُ تختبئُ بينَ الأعشاب. هذا هو التمويه!"}),
  "magnify": ("مختبري: بمَ تختلفُ الصخورُ عن التربة؟", "حرّكِ العدسةَ المكبّرةَ فوقَ الصخور، ثمّ فوقَ التربة، ثمّ المسْ كلّاً منهما.",
            [("rock", "الصخور"), ("soil", "التربة"), ("feel", "أيّهما أنعم؟")],
            {"rock": "الصخورُ صلبةٌ، ألوانُها مختلفة.", "soil": "التربةُ فيها فتاتٌ صخريٌّ صغير، وبقايا نباتاتٍ وحيوانات.",
             "feel-rock": "الصخرُ صلبٌ وخشن.", "feel-soil": "التربةُ أكثرُ نعومة. هي فتاتُ الصخورِ مع الماءِ والهواءِ وبقايا الكائناتِ الحيّة."}),
  "erosion": ("مختبري: نموذجُ التعرية", "انفخْ على الرملِ بالماصّة، ثمّ اسكبِ الماءَ برفقٍ على الرملِ في الحوضِ الآخر.",
            [("wind", "الرياح"), ("water", "الماء")],
            {"wind": "نقلتِ الرياحُ حبيباتِ الرملِ من مكانٍ إلى آخر، وتغيّرَ شكلُ الكومة.",
             "water": "حملَ الماءُ الرملَ وشقَّ فيه مجرى. انتقالُ الفتاتِ الصخريِّ بالرياحِ والماءِ يُسمّى التعرية."}),
  "distance": ("مختبري: تأثيرُ المسافةِ في تقديرِ الحجم", "عندَك ثلاثُ كراتٍ متساويةٍ في الحجم. اسحبِ الخضراءَ إلى ٢٥ متراً، والزرقاءَ إلى ٥٠ متراً.",
            [("g", "٢٥ متراً"), ("b", "٥٠ متراً")],
            {"g": "الكرةُ الخضراءُ ابتعدتْ، فبدتْ أصغر.", "b": "الكرةُ الزرقاءُ أبعدُها، فبدتْ أصغرَها. الأشياءُ البعيدةُ تبدو صغيرة، لذلك تبدو النجومُ نقاطاً لامعة، وتبدو الشمسُ كبيرةً لأنّها أقربُ النجومِ إلينا."}),
  "chain": ("مختبري: السلسلةُ الغذائيّة", "رتّبِ الكائناتِ الحيّةَ في سلسلةٍ غذائيّة: ابدأْ بالنبات، ثمّ من يأكلُه.",
            [("chain", "سلسلة كاملة")],
            {"grass": "تبدأُ السلسلةُ الغذائيّةُ بالنبات، لأنّه يصنعُ غذاءَه بنفسِه.", "hopper": "الجرادةُ تأكلُ العشب.", "frog": "الضفدعُ يأكلُ الجرادة.",
             "snake": "الأفعى تأكلُ الضفدع.", "eagle": "والصقرُ يأكلُ الأفعى. هذه سلسلةٌ غذائيّة!", "order": "فكّرْ: من يأكلُ الكائنَ الأخير؟"}),
}
SORTS = {
  "born": ("نشاطي: كيف تتكاثر؟", "اسحبْ كلَّ حيوانٍ إلى طريقةِ تكاثرِه: بالبيض، أم بالولادة؟",
           [("egg", "يتكاثر بالبيض", "🥚"), ("birth", "يتكاثر بالولادة", "🍼")],
           [("hen", "الدجاجة", "🐔", "egg"), ("turtle", "السلحفاة", "🐢", "egg"), ("pigeon", "الحمامة", "🕊️", "egg"),
            ("cat", "القطّة", "🐈", "birth"), ("cow", "البقرة", "🐄", "birth"), ("camel", "الجمل", "🐪", "birth"), ("rabbit", "الأرنب", "🐇", "birth")],
           {"egg": "صحيح! هذا الحيوانُ يتكاثرُ بالبيض.", "birth": "صحيح! هذا الحيوانُ يتكاثرُ بالولادة.", "ok": "أحسنت!", "no": "فكّرْ: هل يضعُ بيضاً؟"}),
  "eaters": ("نشاطي: ماذا يأكل؟", "اسحبْ كلَّ حيوانٍ إلى مجموعتِه: آكلاتُ العشب، أم آكلاتُ اللحوم؟",
           [("herb", "آكلات العشب", "🌿"), ("carn", "آكلات اللحوم", "🥩")],
           [("sheep", "الخروف", "🐑", "herb"), ("cow", "البقرة", "🐄", "herb"), ("camel", "الجمل", "🐪", "herb"), ("rabbit", "الأرنب", "🐇", "herb"),
            ("lion", "الأسد", "🦁", "carn"), ("tiger", "النمر", "🐅", "carn"), ("eagle", "الصقر", "🦅", "carn")],
           {"herb": "أسنانُه مسطّحةٌ تساعدُه على مضغِ الأعشاب.", "carn": "له أنيابٌ حادّةٌ ومخالب تساعدُه على أكلِ اللحوم.", "ok": "أحسنت!", "no": "فكّرْ في أسنانِه: مسطّحةٌ أم حادّة؟"}),
  "living": ("نشاطي: كائنٌ حيٌّ أم لا؟", "اسحبْ كلَّ صورةٍ إلى مكانِها: كائنٌ حيّ، أم ليس كائناً حيّاً؟",
           [("alive", "كائن حيّ", "🌱"), ("not", "ليس كائناً حيّاً", "🪨")],
           [("bird", "عصفور", "🐦", "alive"), ("tree", "شجرة", "🌳", "alive"), ("fish", "سمكة", "🐟", "alive"), ("ant", "نملة", "🐜", "alive"),
            ("cloud", "سحابة", "☁️", "not"), ("car", "سيّارة", "🚗", "not"), ("rock", "صخرة", "🪨", "not")],
           {"alive": "كائنٌ حيّ: ينمو، ويتكاثر، ويتغذّى، ويستجيب.", "not": "ليس كائناً حيّاً: لا ينمو ولا يتكاثر.", "ok": "أحسنت!", "no": "فكّرْ: هل ينمو؟ هل يتكاثر؟"}),
  "benefit": ("نشاطي: كيف تستفيدُ الكائناتُ من بعضِها؟", "اسحبْ كلَّ صورةٍ إلى الفائدةِ التي تقدّمُها.",
           [("food", "غذاء", "🍃"), ("shelter", "مأوى وحماية", "🏠"), ("help", "مساعدة على التكاثر أو النموّ", "🌸")],
           [("grass", "عشبٌ يأكلُه الخروف", "🐑", "food"), ("nest", "عشٌّ على الشجرة", "🪺", "shelter"), ("hollow", "سنجابٌ في تجويفِ شجرة", "🐿️", "shelter"),
            ("bee", "نحلةٌ على زهرة", "🐝", "help"), ("worm", "دودةُ الأرضِ في التربة", "🪱", "help"), ("leaf", "حشرةٌ تأكلُ ورقة", "🐛", "food")],
           {"food": "النباتاتُ غذاءٌ لكثيرٍ من الحيوانات.", "shelter": "النباتاتُ توفّرُ للحيواناتِ المأوى والحماية.", "help": "الحيواناتُ تساعدُ النباتاتِ على التكاثرِ والنموّ.",
            "ok": "أحسنت!", "no": "فكّرْ: ماذا يستفيدُ هذا الكائن؟"}),
}
def sort_lab(kind):
    t, say, bins, items, msgs = SORTS[kind]
    return {"type": "lab", "kind": "sort", "title": t, "say": say, "msgs": msgs, "tasks": [{"id": i, "t": x} for i, x, _ in bins],
            "bins": [{"id": i, "t": x, "e": e} for i, x, e in bins], "items": [{"id": i, "t": x, "e": e, "bin": b} for i, x, e, b in items]}

def lab(kind):
    t, say, tasks, msgs = LABS[kind]
    return {"type": "lab", "kind": kind, "title": t, "say": say, "msgs": msgs, "tasks": [{"id": i, "t": x} for i, x in tasks]}

def run(c, items):
    """("s", text, title, emoji[, say])  ("j", text, title, emoji) Jordanian  ("c", id, prompt, opts, ans[, kw])  ("t", id, prompt, ans)
    ("m", id, prompt, pairs)  ("o", id, prompt, items)  ("f", id, prompt, sentence, opts, ans)  ("lab", kind)"""
    for it in items:
        k, a = it[0], it[1:]
        if k == "s": c.say(a[0], title=a[1], emoji=a[2], say=a[3] if len(a) > 3 else None)
        elif k == "j": c.say(a[0], title=a[1], emoji=a[2], jo=True)
        elif k == "c": c.choice(a[0], a[1], a[2], a[3], **(a[4] if len(a) > 4 else {}))
        elif k == "t": c.tf(a[0], a[1], a[2])
        elif k == "m": c.match(a[0], a[1], a[2])
        elif k == "o": c.order(a[0], a[1], a[2])
        elif k == "f": c.fill(a[0], a[1], a[2], a[3], a[4])
        elif k == "lab": c.steps.append(lab(a[0]))
        elif k == "sort": c.steps.append(sort_lab(a[0]))
        else: raise ValueError(k)

def lesson(U, lesson_no, file, key, title, items, quiz, video_title, scenes, stops, objectives, summary, pages, minutes=20):
    c = L(f"{P}-{key}-")
    run(c, items)
    c.quiz(f"اختبار: {title.split(':')[0]}", [(f"quiz-{i+1}", q) for i, q in enumerate(quiz)])
    v = anim(video_title, scenes)
    for n, (si, (p, o, a)) in enumerate(sorted(stops.items())):
        v["scenes"][si]["stop"] = Q(f"{P}-{key}-v{n+1}", p, o, a)
    finish(c, v, objectives, file, title, **U, lesson_no=lesson_no, minutes=minutes, summary=summary, pages=pages)
