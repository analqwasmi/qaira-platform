"""Grade 1 «العلوم» term 1: reuses the Arabic term-1 builders (scripts/content/g1ar-t1) and writes to
content/grade1-science-t1. Question ids g1sc1-<key>-. Each lesson carries a virtual lab (src/lessons/science/Labs.tsx)."""
import json, os, sys
HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "../g1ar-t1"))
import lib2
from lib import L
from lib2 import anim, T, W, R, Q

ROOT = os.path.abspath(os.path.join(HERE, "../../.."))
CONTENT = os.path.join(ROOT, "content/grade1-science-t1") + "/"
P = "g1sc1"
SUBJECT = "علوم"

def sql(lesson, title, unit_no, unit_title, lesson_no, minutes, summary):
    js = json.dumps(lesson, ensure_ascii=False).replace("'", "''")
    t, sm, ut = title.replace("'", "''"), summary.replace("'", "''"), unit_title.replace("'", "''")
    return f"""-- الصف الأول · العلوم · الفصل الأول · الوحدة {unit_no} {unit_title} · {lesson_no}: {title}
delete from public.content_items where kind='lesson' and subject='{SUBJECT}' and grade_min=1 and term=1 and unit_no={unit_no} and lesson_no={lesson_no};
insert into public.content_items (kind,title,subject,grade_min,grade_max,term,unit_no,unit_title,lesson_no,minutes,summary,published,lesson)
values ('lesson','{t}','{SUBJECT}',1,1,1,{unit_no},'{ut}',{lesson_no},{minutes},'{sm}',true,'{js}'::jsonb);
"""
lib2.CONTENT = CONTENT
lib2.sql = sql
finish = lib2.finish
C = L("x").C
def TF(p, a): return dict(type="truefalse", prompt=p, answer=a)

# Every virtual lab: its title, what to do, its tasks, and every line it says (recorded like any other line).
LABS = {
  "alike": ("مختبري: نحنُ متشابهون ومختلفون", "المسْ رأسَ أيِّ طفل، ثمّ يدَيه، ثمّ رجلَيه، ثمّ شعرَه. بماذا نتشابه؟ وبماذا نختلف؟",
            [("head", "الرأس"), ("hands", "اليدان"), ("legs", "الرجلان"), ("diff", "نختلف")],
            {"head": "لكلٍّ منّا رأس.", "hands": "لكلٍّ منّا يدان اثنتان.", "legs": "لكلٍّ منّا رجلان اثنتان. نحنُ متشابهون!",
             "diff": "لكنّنا نختلفُ في ملامحِنا: لونُ الشعرِ وشكلُه، ولونُ العينين."}),
  "needs": ("مختبري: حاجاتُ الإنسانِ الأساسيّة", "اسحبْ إلى الطفلِ ما يحتاجُ إليه لكي يعيش.",
            [("water", "الماء"), ("food", "الغذاء"), ("air", "الهواء"), ("home", "المسكن")],
            {"water": "أحتاجُ إلى الماءِ لأشرب.", "food": "أحتاجُ إلى الغذاءِ الصحّيِّ المتنوّعِ لأنمو.",
             "air": "أحتاجُ إلى الهواءِ لأتنفّس.", "home": "أحتاجُ إلى مسكنٍ صحّيٍّ نظيفٍ تدخلُه أشعّةُ الشمس."}),
  "wash": ("مختبري: أهمّيّةُ غسلِ اليدين", "على اليدينِ مسحوقٌ يمثّلُ الجراثيم. اغسلْهما بالماءِ وحدَه، ثمّ بالماءِ والصابون، وافركْهما بإصبعك.",
           [("water", "الماء وحده"), ("soap", "الماء والصابون")],
           {"water": "غسلتُ يديَّ بالماءِ وحدَه، فبقيَ كثيرٌ من الجراثيم!", "soap": "غسلتُ يديَّ بالماءِ والصابون، فأصبحتا نظيفتين تماماً."}),
  "parts": ("مختبري: أجزاءُ النبات", "ابنِ النبتةَ جزءاً جزءاً: اسحبِ الجذورَ أوّلاً، ثمّ الساق، ثمّ الأوراق، ثمّ الزهرة، ثمّ الثمرة.",
            [("roots", "الجذور"), ("stem", "الساق"), ("leaves", "الأوراق"), ("flower", "الزهرة"), ("fruit", "الثمرة")],
            {"roots": "الجذورُ تثبّتُ النباتَ في التربة، وتمتصُّ الماءَ والأملاحَ الذائبةَ فيها.", "stem": "الساقُ تحملُ الأوراقَ والأزهار، وتنقلُ الماءَ إلى أجزاءِ النبات.",
             "leaves": "الأوراقُ يصنعُ فيها النباتُ غذاءَه.", "flower": "الأزهارُ ذاتُ ألوانٍ متنوّعة، ومنها تتكوّنُ الثمار.",
             "fruit": "الثمرةُ تحتوي على البذور، والبذورُ تنمو فتنتجُ نباتاً جديداً.", "order": "ابدأْ من الأسفل: الجذورُ أوّلاً."}),
  "light": ("مختبري: هل تحتاجُ النباتاتُ إلى الضوء؟", "اسقِ النبتتين، ثمّ اسحبِ الشمسَ عبرَ السماءِ لتمرَّ الأيّام، ثمّ ارفعِ الصندوقَ وقارنْ بينهما.",
            [("water", "سقيت النبتتين"), ("light", "نبتة في الضوء"), ("dark", "نبتة في الظلام")],
            {"water": "سقيتُ النبتتين. النباتاتُ تحتاجُ إلى الماءِ لتصنعَ غذاءَها.",
             "dark": "النبتةُ التي بقيتْ في الضوءِ نمتْ خضراء، أمّا التي في الظلامِ فاصفرّتْ وذبلت. النباتاتُ تحتاجُ إلى الضوء."}),
  "body": ("مختبري: أجزاءُ جسمِ الحيوان", "المسْ رأسَ الأرنب، ثمّ جذعَه، ثمّ أطرافَه.",
           [("head", "الرأس"), ("torso", "الجذع"), ("limbs", "الأطراف")],
           {"head": "الرأسُ فيه العينان، والأذنان، والأنف، والفم.", "torso": "الجذعُ يتوسّطُ جسمَ الحيوان، ويتكوّنُ من البطنِ والصدرِ والظهر.",
            "limbs": "الأطرافُ تشملُ اليدين والرجلين، وتساعدُ الحيوانَ على الحركة."}),
  "feed": ("مختبري: حاجاتُ الحيوانات", "أطعمْ كلَّ حيوانٍ الغذاءَ المناسبَ له، ثمّ خُذِ الأرنبَ إلى مأواه.",
           [("herb", "آكل العشب"), ("carn", "آكل اللحوم"), ("shelter", "المأوى")],
           {"herb": "البقرةُ تأكلُ العشب: إنّها من آكلاتِ العشب.", "carn": "الأسدُ يأكلُ اللحم: إنّه من آكلاتِ اللحوم.",
            "shelter": "الأرنبُ يحفرُ جُحراً يحتمي فيه من أعدائِه. الجُحرُ مأواه.",
            "no-grass": "الأسدُ لا يأكلُ العشب.", "no-meat": "البقرةُ لا تأكلُ اللحم."}),
  "habitat": ("مختبري: أين يعيش؟", "اسحبْ كلَّ حيوانٍ إلى البيئةِ التي يعيشُ فيها.",
              [("desert", "الصحراء"), ("polar", "المنطقة القطبيّة"), ("forest", "الغابة"), ("water", "البيئة المائيّة")],
              {"desert": "الجملُ يعيشُ في الصحراء، وهي بيئةٌ حارّةٌ وجافّةٌ وأمطارُها قليلة.", "polar": "الدبُّ القطبيُّ يعيشُ في المنطقةِ القطبيّة، وفروُه السميكُ يحميه من البرد.",
               "forest": "القردُ يعيشُ في الغابة، حيثُ الأشجارُ الكثيرةُ الطويلة.", "water": "السمكُ يعيشُ في البيئةِ المائيّة.",
               "no-camel": "الجملُ لا يعيشُ هنا. فكّرْ: أين الحرُّ والرمال؟", "no-bear": "الدبُّ القطبيُّ يحتاجُ إلى مكانٍ باردٍ جدّاً.",
               "no-monkey": "القردُ يحتاجُ إلى أشجارٍ كثيرة.", "no-fish": "السمكُ يحتاجُ إلى الماء."}),
  "chain": ("مختبري: السلسلةُ الغذائيّة", "رتّبِ الكائناتِ الحيّةَ في سلسلةٍ غذائيّة: ابدأْ بالنبات، ثمّ من يأكلُه.",
            [("chain", "سلسلة كاملة")],
            {"grass": "تبدأُ السلسلةُ الغذائيّةُ بالنبات، لأنّه يصنعُ غذاءَه بنفسِه.", "hopper": "الجرادةُ تأكلُ العشب.", "frog": "الضفدعُ يأكلُ الجرادة.",
             "snake": "الأفعى تأكلُ الضفدع.", "eagle": "والصقرُ يأكلُ الأفعى. هذه سلسلةٌ غذائيّة!", "order": "فكّرْ: من يأكلُ الكائنَ الأخير؟"}),
}
SORTS = {
  "habits": ("نشاطي: عاداتٌ صحّيّةٌ وغيرُ صحّيّة", "اسحبْ كلَّ عادةٍ إلى مكانِها: عادةٌ صحّيّة، أم عادةٌ غيرُ صحّيّة؟",
             [("good", "عادة صحّيّة", "✅"), ("bad", "عادة غير صحّيّة", "⛔")],
             [("brush", "تنظيفُ الأسنان", "🪥", "good"), ("sleep", "النومُ مبكّراً", "🛏️", "good"), ("sport", "ممارسةُ الرياضة", "⚽", "good"), ("wash", "غسلُ اليدين", "🧼", "good"),
              ("sweets", "كثرةُ الحلويات", "🍩", "bad"), ("late", "السهرُ لوقتٍ متأخّر", "🌙", "bad"), ("screen", "الجلوسُ طويلاً أمامَ الشاشة", "📱", "bad")],
             {"good": "أحسنت! هذه عادةٌ صحّيّةٌ تحافظُ على جسمِك.", "bad": "صحيح، هذه عادةٌ غيرُ صحّيّة، يجبُ أن نتجنّبَها.", "ok": "أحسنت!", "no": "فكّرْ مرّةً أخرى: هل تحافظُ هذه العادةُ على صحّتي؟"}),
  "eatparts": ("نشاطي: ماذا نأكلُ من النبات؟", "اسحبْ كلَّ طعامٍ إلى الجزءِ الذي نأكلُه من النبات.",
               [("fruit", "ثمار", "🍉"), ("leaf", "أوراق", "🥬"), ("root", "جذور", "🥕"), ("seed", "بذور", "🫛")],
               [("melon", "البطّيخ", "🍉", "fruit"), ("apple", "التفّاح", "🍎", "fruit"), ("cabbage", "الملفوف", "🥬", "leaf"), ("parsley", "البقدونس", "🌿", "leaf"),
                ("radish", "الفجل", "🫚", "root"), ("carrot", "الجزر", "🥕", "root"), ("peas", "البازلاء", "🫛", "seed"), ("lentil", "العدس", "🫘", "seed")],
               {"fruit": "البطّيخُ والتفّاحُ ثمار.", "leaf": "الملفوفُ والبقدونسُ أوراق.", "root": "الفجلُ والجزرُ جذور.", "seed": "البازلاءُ والعدسُ بذور.",
                "ok": "أحسنت!", "no": "فكّرْ: أيَّ جزءٍ من النباتِ نأكل؟"}),
  "living": ("نشاطي: حيٌّ أم غيرُ حيّ؟", "اسحبْ كلَّ شيءٍ إلى مكانِه في البيئة: كائنٌ حيّ، أم شيءٌ غيرُ حيّ؟",
             [("alive", "كائنات حيّة", "🌱"), ("thing", "أشياء غير حيّة", "🪨")],
             [("tree", "شجرة", "🌳", "alive"), ("bird", "عصفور", "🐦", "alive"), ("child", "طفل", "🧒", "alive"), ("gazelle", "غزال", "🦌", "alive"),
              ("rock", "صخرة", "🪨", "thing"), ("water", "ماء", "💧", "thing"), ("soil", "تربة", "🟫", "thing"), ("air", "هواء", "🌬️", "thing")],
             {"alive": "أحسنت! الإنسانُ والنباتاتُ والحيواناتُ كائناتٌ حيّة.", "thing": "أحسنت! التربةُ والماءُ والهواءُ والصخورُ أشياءُ غيرُ حيّة.",
              "ok": "أحسنت!", "no": "فكّرْ: هل ينمو؟ هل يتنفّس؟"}),
}
def sort_lab(kind):
    t, say, bins, items, msgs = SORTS[kind]
    return {"type": "lab", "kind": "sort", "title": t, "say": say, "msgs": msgs, "tasks": [{"id": i, "t": x} for i, x, _ in bins],
            "bins": [{"id": i, "t": x, "e": e} for i, x, e in bins], "items": [{"id": i, "t": x, "e": e, "bin": b} for i, x, e, b in items]}
RESERVES = ("نشاطي: المحميّاتُ الطبيعيّةُ في الأردنّ", "المسْ كلَّ محميّةٍ على خريطةِ الأردنّ، وتعرّفْ إلى الكائناتِ التي تحميها.",
            [("dana", "ضانا"), ("barqash", "غابات برقش"), ("azraq", "الأزرق المائيّة"), ("ajloun", "عجلون"), ("shaumari", "الشومري")],
            {"dana": "محميّةُ ضانا في محافظةِ الطفيلة، يعيشُ فيها الماعزُ الجبليُّ والوشق.", "barqash": "محميّةُ غاباتِ برقش، فيها أشجارٌ كثيرةٌ ويعيشُ فيها طائرُ الحجل.",
             "azraq": "محميّةُ الأزرقِ المائيّة، تعيشُ فيها الطيورُ والأسماكُ والضفادع.", "ajloun": "محميّةُ عجلون، غابةٌ من أشجارِ البلّوطِ يعيشُ فيها الغزلانُ والسناجب.",
             "shaumari": "محميّةُ الشومري، يعيشُ فيها غزالُ المها العربيّ."})
def reserve_lab():
    t, say, tasks, msgs = RESERVES
    return {"type": "lab", "kind": "jordan", "mode": "reserves", "title": t, "say": say, "msgs": msgs, "tasks": [{"id": i, "t": x} for i, x in tasks]}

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
        elif k == "reserves": c.steps.append(reserve_lab())
        else: raise ValueError(k)

def lesson(U, lesson_no, file, key, title, items, quiz, video_title, scenes, stops, objectives, summary, pages, minutes=20):
    c = L(f"{P}-{key}-")
    run(c, items)
    c.quiz(f"اختبار: {title.split(':')[0]}", [(f"quiz-{i+1}", q) for i, q in enumerate(quiz)])
    v = anim(video_title, scenes)
    for n, (si, (p, o, a)) in enumerate(sorted(stops.items())):
        v["scenes"][si]["stop"] = Q(f"{P}-{key}-v{n+1}", p, o, a)
    finish(c, v, objectives, file, title, **U, lesson_no=lesson_no, minutes=minutes, summary=summary, pages=pages)
