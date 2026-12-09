"""«من حياتنا العملية» films: a short cartoon film for a lesson, placed right after the lesson video.
Each film is keyed by its lesson file (relative to content/). Lines are in Jordanian dialect (dialect "jo") because the
family is talking at home and in the car; questions keep the lesson's Fusha. Shot fields: see src/lessons/life/LifeFilm.tsx."""

def Q(id, prompt, opts, ans):
    return dict(type="choice", id=id, prompt=prompt, options=[dict(text=str(o)) for o in opts], answer=ans)

FAMILY_CAR = [dict(who="dad", seat=0), dict(who="boy", seat=1), dict(who="girl", seat=2)]

PILOT = {
    # Grade 4 maths, term 1, unit 1 lesson 1: place value up to the hundred thousands
    "grade4-math-t1/u1-01-place-value.json": dict(type="life", title="من حياتنا العملية: رحلة العدّاد", shots=[
        dict(set="street", cam="wide", who="dad", cast=[dict(who="girl", x=470, pose="idle"), dict(who="boy", x=610, pose="idle"), dict(who="dad", x=1000, pose="wave")],
             say="يلا يا ولاد! اركبوا السيارة، اليوم رايحين رحلة على العقبة."),
        dict(set="street", cam="two", at=560, who="boy", cast=[dict(who="girl", x=470, pose="cheer"), dict(who="boy", x=610, pose="think"), dict(who="dad", x=1000)],
             say="يا سلام! بس يابا، قدّيش بعيدة العقبة عن عمّان؟"),
        dict(set="road", cam="push", at=800, who="dad", riders=FAMILY_CAR,
             say="حوالي تلات مية وتلاتين كيلو. والسيارة بتعدّ كل كيلو بنمشيه على العدّاد. شوفوه!"),
        dict(set="dash", who="girl", prop=dict(kind="odo", from_=99990, to=99998, big=True),
             say="مكتوب تسعة وتسعين ألف وتسع مية وتسعين... وعم بزيد كل شوي!"),
        dict(set="dash", who="boy", dur=7, prop=dict(kind="odo", from_=99998, to=100000, big=True),
             say="استنّوا... شوفوا! كل الدواليب لفّت مع بعض!"),
        dict(set="road", cam="two", at=800, who="dad", riders=FAMILY_CAR,
             say="صار العدد مية ألف! لمّا الآحاد بتكمّل عشرة بتلفّ وبتزيد العشرات، وهيك كل منزلة بتسلّم اللي بعدها."),
        dict(set="dash", who="girl", dur=9, prop=dict(kind="odo", from_=100000, to=100000, big=True, labels=True),
             say="يعني كل دولاب منزلة: الآحاد والعشرات والمئات هي دورة الآحاد، وبعدها آحاد الألوف وعشراتها ومئاتها هي دورة الألوف."),
        dict(set="dash", who="boy", prop=dict(kind="odo", from_=100000, to=100000, big=True, labels=True, hl=0),
             say="والواحد هون بمنزلة مئات الألوف، يعني قيمته مية ألف!"),
        dict(set="road", cam="wide", who="dad", riders=FAMILY_CAR, sign="العقبة",
             say="وصلنا العقبة يا شباب! يلا نشوف العدّاد قدّيش صار."),
        dict(set="dash", who="girl", dur=7, prop=dict(kind="odo", from_=100000, to=100330, big=True),
             say="مية ألف وتلات مية وتلاتين! يعني مشينا تلات مية وتلاتين كيلو بالزبط.",
             stop=Q("g4ma1-pv-life-1", "على العدّاد 100330: ما قيمةُ الرقمِ 3 الذي في منزلةِ المئات؟", [3, 30, 300, 3000], 2)),
        dict(set="home", cam="wide", who="mom", cast=[dict(who="girl", x=430, pose="wave"), dict(who="boy", x=580), dict(who="dad", x=930), dict(who="mom", x=1150, pose="wave")],
             say="أهلين بالمسافرين! شو أحلى إشي شفتوه بالرحلة؟"),
        dict(set="home", cam="two", at=520, who="boy", cast=[dict(who="girl", x=430, pose="cheer"), dict(who="boy", x=580, pose="point"), dict(who="dad", x=930), dict(who="mom", x=1150)],
             say="العدّاد يا ماما! تعلّمنا إنه الأعداد الكبيرة حوالينا بكل مكان، وبنقراها دورة دورة.",
             stop=Q("g4ma1-pv-life-2", "عدّادُ سيارةِ العمِّ يُظهرُ 245318. ما قيمةُ الرقمِ 4؟", [40000, 4000, 400, 4], 0)),
    ]),
}

def fix(film):
    """from_ is written with an underscore above only because `from` is a Python keyword."""
    for s in film["shots"]:
        s.setdefault("dialect", "jo")
        p = s.get("prop")
        if p and "from_" in p: p["from"] = p.pop("from_")
    return film


import glob, importlib, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from lib import FILMS as _ALL
for _f in sorted(glob.glob(os.path.join(os.path.dirname(__file__), "f_*.py"))):
    importlib.import_module(os.path.basename(_f)[:-3])
FILMS = dict(_ALL)
FILMS.update(PILOT)
