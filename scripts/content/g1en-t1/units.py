"""Grade 1 English (Team Together), semester 1: Welcome, units 1–4 and Meg's Learning Club (pupil's book p4–40, activity book as practice).
Each unit = 4 lessons: words and grammar · story, words and song · phonics · project, picture dictionary and review.
Hands-on activities: pack my school bag, a real classroom (touch and say, put things on the chair/desk/floor), paint my toys
(src/lessons/social/EnglishLabsG1T1.tsx), plus sorting games."""
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from englib import *

def pick(i, emoji, opts, ans, prompt="What's this?"): return ("c", i, f"{emoji} {prompt}", opts, ans)
def unit(no, title, L1, L2, L3, L4):
    U = dict(unit_no=no, unit_title=title)
    for n, (file, key, t, items, quiz, vt, scenes, stops, objs, summ, pg) in enumerate([L1, L2, L3, L4], 1):
        lesson(U, n, file, key, t, items, quiz, vt, scenes, stops, objs, summ, pg)

# ---------------------------------------------------------------- hand-on activities
BAG_SAY = {"pen": "I've got a pen.", "pencil": "I've got a pencil.", "ruler": "I've got a ruler.", "book": "I've got a book.",
           "crayon": "I've got a crayon.", "eraser": "I've got an eraser.", "case": "I've got a pencil case."}
BAG_NAME = {"case": "pencil case"}
def bag(title, keys):
    msgs = {k: BAG_SAY[k] for k in keys}
    msgs.update({"no-ball": "A ball is a toy. It isn't for school!", "no-teddy": "A teddy is a toy. It isn't for school!"})
    return act("bag", title, "Let's pack the school bag! Put the school things in the bag. Toys stay at home!",
               [(k, BAG_NAME.get(k, k)) for k in keys], msgs)
PUT_ON = {"book": "chair", "pens": "floor", "ruler": "desk", "teddy": "chair", "crayon": "desk", "bag": "floor"}
def put_line(k): return f"The {k} {'are' if k == 'pens' else 'is'} on the {PUT_ON[k]}."
def go_line(k): return f"Put the {k} on the {PUT_ON[k]}."
TAP = {"window": "It's a window.", "door": "It's a door.", "whiteboard": "It's a whiteboard.", "teacher": "It's a teacher.",
       "chair": "It's a chair.", "desk": "It's a desk.", "floor": "It's the floor.", "wall": "It's a wall."}
def classroom(title, taps, puts):
    msgs = {f"t-{k}": TAP[k] for k in taps}
    for k in puts: msgs[k] = put_line(k); msgs[f"go-{k}"] = go_line(k)
    msgs["no"] = "Oops! Look again."
    say = ("Touch the things in the classroom. What's this?" if taps else "") + (f" Now listen to the teacher. {go_line(puts[0])}" if puts else "")
    tasks = [(k, f"{k} → {PUT_ON[k]}") for k in puts] or [(f"t-{k}", k) for k in taps]
    return act("classroom", title, say.strip(), tasks, msgs)
def toys(title, pairs):
    msgs = {}
    for k, c in pairs: msgs[f"{k}-{c}"] = f"The {k} is {c}!"; msgs[f"go-{k}-{c}"] = f"Make the {k} {c}."
    for c in {c for _, c in pairs}: msgs[f"no-{c}"] = f"That's {c}. Try again!"
    return act("toys", title, f"Let's colour the toys! {msgs[f'go-{pairs[0][0]}-{pairs[0][1]}']}", [(f"{k}-{c}", f"{c} {k}") for k, c in pairs], msgs)

# ================================================================ Welcome
U = dict(unit_no=0, unit_title="Welcome")
COLOURS = sort("My activity: Colours", "What colour is it? Put each picture with its colour.",
  [("red", "🔴", "red"), ("blue", "🔵", "blue"), ("yellow", "🟡", "yellow"), ("green", "🟢", "green")],
  [("apple", "🍎", "apple", "red", "Red! The apple is red."), ("car", "🚗", "car", "red", "Red! The car is red."),
   ("sea", "🌊", "sea", "blue", "Blue! The sea is blue."), ("sun", "☀️", "sun", "yellow", "Yellow! The sun is yellow."),
   ("banana", "🍌", "banana", "yellow", "Yellow! The banana is yellow."), ("leaf", "🍃", "leaf", "green", "Green! The leaf is green."),
   ("frog", "🐸", "frog", "green", "Green! The frog is green.")], no="Look at the colour again!")
lesson(U, 1, "u0-01-hello", "hello", "Welcome: Hello!", [
  ("j", "Hello! Welcome to English! Let's meet Our Team: Malek, Hala, Ann and Bill.", "Welcome!", "👋"),
  ("s", "Hello! 👋\nHi! 🙋\nGood morning! 🌞\nGoodbye! 👋", "Say hello", "👋"),
  ("c", "morning", "🌞 In the morning, you say …", ["Good morning!", "Goodbye!"], 0),
  ("c", "bye", "🚪 When you go home, you say …", ["Goodbye!", "Hello!"], 0),
  ("s", "1 one   2 two   3 three   4 four   5 five\n6 six   7 seven   8 eight   9 nine   10 ten", "Numbers", "🔢"),
  ("c", "three", "🍎🍎🍎 How many?", ["three", "five"], 0), ("c", "five", "⭐⭐⭐⭐⭐ How many?", ["five", "four"], 0),
  ("o", "count", "Put the numbers in order.", ["one", "two", "three", "four"]),
  ("s", "red 🔴   blue 🔵   yellow 🟡   green 🟢   orange 🟠   brown 🟤", "Colours", "🎨"),
  ("lab", COLOURS),
  ("m", "col", "Match the colour.", [["red", "🔴"], ["blue", "🔵"], ["green", "🟢"], ["orange", "🟠"]]),
  ("j", "Great job! Say hello to your friend and count to ten!", "Well done!", "🎉"),
 ], [C("🌞 Good …!", ["morning", "goodbye"], 0), C("🔟 is …", ["ten", "six"], 0), C("🟤 is …", ["brown", "orange"], 0),
     C("🍌 What colour is it?", ["yellow", "blue"], 0), TF("🔴 This is green.", False)],
 "Video: Hello, Our Team!", [
   T("👋", "Hello!", "Hello! Welcome to English!", True),
   T("🧒", "Our Team", "This is Our Team: Malek, Hala, Ann and Bill."),
   T("🌞", "Good morning!", "Good morning! Hi! Hello!"),
   R([("1️⃣", "one"), ("2️⃣", "two"), ("3️⃣", "three"), ("4️⃣", "four"), ("5️⃣", "five")], "One, two, three, four, five."),
   R([("6️⃣", "six"), ("7️⃣", "seven"), ("8️⃣", "eight"), ("9️⃣", "nine"), ("🔟", "ten")], "Six, seven, eight, nine, ten."),
   R([("🔴", "red"), ("🔵", "blue"), ("🟡", "yellow"), ("🟢", "green")], "Red, blue, yellow, green."),
   T("🎉", "Well done!", "Well done! Let's play with colours.", True)],
 {2: ("🌞 In the morning, you say …", ["Good morning!", "Goodbye!"], 0), 5: ("🟢 is …", ["green", "red"], 0)},
 ["Greet people: Hello! Hi! Good morning! Goodbye!", "Count from one to ten.", "Name colours: red, blue, yellow, green, orange, brown."],
 "Greetings, numbers one to ten and colours, with a colour-sorting activity.", "4–5")

# ================================================================ Unit 1 Family and friends
FAM = sort("My activity: Boy or girl?", "Is it a boy or a girl? Sort the family.",
  [("boy", "👦", "boy"), ("girl", "👧", "girl")],
  [("malek", "👦", "Malek", "boy", "Malek is a boy."), ("hala", "👧", "Hala", "girl", "Hala is a girl."),
   ("bill", "👦🏼", "Bill", "boy", "Bill is a boy."), ("ann", "👧🏼", "Ann", "girl", "Ann is a girl."),
   ("brother", "🧒🏻", "brother", "boy", "My brother is a boy."), ("sister", "👧🏽", "sister", "girl", "My sister is a girl.")], no="Look again!")
PEOPLE = sort("My activity: Family and pets", "Is it family or a pet? Sort the pictures.",
  [("family", "👨‍👩‍👧‍👦", "family"), ("pet", "🐾", "pet")],
  [("mum", "👩", "mum", "family", "This is my mum."), ("dad", "👨", "dad", "family", "This is my dad."),
   ("sis", "👧", "sister", "family", "This is my sister."), ("bro", "👦", "brother", "family", "This is my brother."),
   ("cat", "🐱", "cat", "pet", "This is my cat."), ("fish", "🐟", "fish", "pet", "This is my fish.")], no="Look again!")
unit(1, "Family and friends",
 ("u1-01-family", "fam1", "Family and friends: What's your name?", [
   ("j", "Hello! What's your name? Let's meet Our Team and their friends!", "Family and friends", "👨‍👩‍👧‍👦"),
   ("s", "girl 👧   boy 👦   cat 🐱   friend 🤝", "New words", "📖"),
   pick("girl", "👧", ["girl", "boy"], 0, "Who's this?"), pick("boy", "👦", ["boy", "girl"], 0, "Who's this?"), pick("cat", "🐱", ["cat", "friend"], 0),
   ("s", "What's your name? — My name's Malek.\nHow old are you? — I'm six.", "My name's … I'm …", "🗣️"),
   ("c", "name", "What's your name?", ["My name's Hala.", "I'm six."], 0),
   ("c", "old", "How old are you?", ["I'm six.", "My name's Bill."], 0),
   ("lab", FAM),
   ("f", "fill", "Complete.", "My ___ Ann.", ["name's", "old"], 0),
   ("j", "Great! Now ask your friend: What's your name? How old are you?", "Well done!", "🎉"),
  ], [C("👧 Who's this?", ["a girl", "a boy"], 0), C("My ___ Malek.", ["name's", "six"], 0), C("How old are you?", ["I'm six.", "I'm Hala."], 0),
      C("🐱 What's this?", ["a cat", "a friend"], 0), TF("👦 This is a girl.", False)],
  "Video: What's your name?", [
   T("👋", "Hello!", "Hello! What's your name?", True),
   T("👦", "Malek", "Hi! My name's Malek. I'm six."),
   T("👧", "Hala", "Hello! My name's Hala. I'm five."),
   R([("👧", "girl"), ("👦", "boy"), ("🐱", "cat"), ("🤝", "friend")], "Girl, boy, cat, friend."),
   T("🤝", "Friends", "Bill and Ann are my friends."),
   T("🎉", "Well done!", "Well done! What's your name?", True)],
  {1: ("How old is Malek?", ["six", "five"], 0), 3: ("🤝 is …", ["friend", "cat"], 0)},
  ["Introduce yourself: My name's … I'm …", "Ask: What's your name? How old are you?", "Name girl, boy, cat, friend."],
  "Introducing yourself (What's your name? How old are you?), words girl, boy, cat, friend, and a boy/girl sorting activity.", "6–7"),
 ("u1-02-story", "fam2", "Story: Be helpful", [
   ("j", "Hello! Ann and Bill are at Malek's house. Let's listen to the story!", "Story time", "🏡"),
   ("s", "1. Ann and Bill visit Malek and Hala. Hello!\n2. Mum is in the kitchen. Can I help, Mum?\n3. Dad is in the garden. Look! A cat in the tree!\n4. Malek's family and friends come to the garden.\n5. Bill helps Dad. Ann helps Mum with the food.\n6. Everyone eats. The cat is happy, too!", "The family picnic", "🧺"),
   ("c", "where", "Where is Dad?", [("🌳", "in the garden"), ("🏫", "at school")], 0),
   ("c", "help", "Ann helps Mum with …", ["the food", "the cat"], 0),
   ("s", "Values: Be helpful! Help your family at home.", "Be helpful", "🤲"),
   ("s", "mum 👩   dad 👨   brother 👦   sister 👧\nWho's this? — This is my mum.", "New words", "📖"),
   pick("mum", "👩", ["mum", "dad"], 0, "Who's this?"), pick("dad", "👨", ["dad", "sister"], 0, "Who's this?"),
   ("c", "this", "👧 Who's this?", ["This is my sister.", "This is my dad."], 0),
   ("m", "words", "Match.", [["mum", "👩"], ["dad", "👨"], ["brother", "👦"], ["sister", "👧"]]),
   ("s", "♪ This is my mum, this is my dad, this is my sister and brother, too!\nThis is my family, my family and me! ♪", "Listen and sing", "🎵"),
   ("j", "Great! Help your family today!", "Well done!", "🎉"),
  ], [C("👨 Who's this?", ["This is my dad.", "This is my mum."], 0), C("👩 is …", ["mum", "sister"], 0), C("Be …", ["helpful", "sad"], 0),
      C("👦 is my …", ["brother", "sister"], 0), TF("Ann helps Mum.", True)],
  "Video: The family picnic", [
   T("🏡", "At Malek's house", "Ann and Bill visit Malek and Hala!", True),
   T("👩", "Mum", "Mum is in the kitchen. Can I help, Mum?"),
   T("🌳", "In the garden", "Dad is in the garden. Look! A cat in the tree!"),
   T("🤲", "Be helpful", "Bill helps Dad. Ann helps Mum. Be helpful!"),
   R([("👩", "mum"), ("👨", "dad"), ("👦", "brother"), ("👧", "sister")], "Mum, dad, brother, sister."),
   T("🎉", "Well done!", "Well done! Let's sing.", True)],
  {2: ("Where is the cat?", ["in the tree", "in the kitchen"], 0), 4: ("👧 is …", ["sister", "brother"], 0)},
  ["Follow a short illustrated story.", "Name family members: mum, dad, brother, sister.", "Ask and answer: Who's this? This is my …", "Value: be helpful."],
  "Story «The family picnic» (be helpful), family words, Who's this? This is my …, and a song.", "8–9"),
 ("u1-03-phonics", "ph1", "Phonics: Ss Dd Cc Aa", [
   ("j", "Hello! Let's listen to sounds: s, d, c, a!", "Phonics", "🔤"),
   ("s", "Ss: sing, sister, six, sun\nDd: dad, dig, doll, duck", "Ss  Dd", "🔤"),
   ("c", "s", "☀️ sun starts with …", ["s", "d"], 0), ("c", "d", "🦆 duck starts with …", ["d", "s"], 0),
   ("lab", phon("My activity: s or d?", ["s", "d"], [("sun", "☀️"), ("six", "6️⃣"), ("sing", "🎤"), ("dad", "👨"), ("doll", "🪆"), ("duck", "🦆")])),
   ("s", "Cc: cap, cat, cup, cut\nAa: Ann, ant, apple, arrow", "Cc  Aa", "🔤"),
   ("c", "c", "🐱 cat starts with …", ["c", "a"], 0), ("c", "a", "🍎 apple starts with …", ["a", "c"], 0),
   ("lab", phon("My activity: c or a?", ["c", "a"], [("cap", "🧢"), ("cat", "🐱"), ("cup", "☕"), ("ant", "🐜"), ("apple", "🍎"), ("arrow", "➡️")])),
   ("o", "spell", "Make the word: sun", ["s", "u", "n"]),
   ("j", "Super! You know s, d, c and a!", "Well done!", "🎉"),
  ], [C("6️⃣ six starts with …", ["s", "d"], 0), C("👨 dad starts with …", ["d", "c"], 0), C("🧢 cap starts with …", ["c", "a"], 0),
      C("🐜 ant starts with …", ["a", "s"], 0), TF("🦆 duck starts with s.", False)],
  "Video: Ss Dd Cc Aa", [
   T("🔤", "Phonics", "Let's listen to sounds!", True),
   R([("☀️", "sun"), ("6️⃣", "six"), ("🎤", "sing")], "s, s, sun. s, s, six. s, s, sing."),
   R([("👨", "dad"), ("🪆", "doll"), ("🦆", "duck")], "d, d, dad. d, d, doll. d, d, duck."),
   R([("🐱", "cat"), ("🧢", "cap"), ("☕", "cup")], "c, c, cat. c, c, cap. c, c, cup."),
   R([("🍎", "apple"), ("🐜", "ant"), ("➡️", "arrow")], "a, a, apple. a, a, ant. a, a, arrow."),
   T("🎉", "Well done!", "Well done! Let's sort the sounds.", True)],
  {1: ("☀️ sun starts with …", ["s", "d"], 0), 4: ("🍎 apple starts with …", ["a", "c"], 0)},
  ["Hear the first sound of words with s, d, c, a.", "Match the letters to their sounds.", "Trace s, d, c, a."],
  "Phonics s, d, c, a with two sound-sorting activities.", "10–11"),
 ("u1-04-project", "proj1", "Project: Finger puppets", [
   ("j", "Hello! Let's make finger puppets of a family!", "Project", "🧤"),
   ("s", "Make a puppet: mum, dad, brother, sister. Show your puppets and say: This is my mum. This is my dad.", "Finger puppets", "🧤"),
   ("lab", PEOPLE),
   ("c", "who", "👨 Who's this?", ["This is my dad.", "This is my cat."], 0),
   ("s", "boy, brother, cat, dad, friend, girl, mum, sister", "Picture dictionary", "📒"),
   ("m", "pd", "Match.", [["boy", "👦"], ["girl", "👧"], ["cat", "🐱"], ["friend", "🤝"]]),
   pick("friend", "🤝", ["friend", "brother"], 0),
   ("o", "spell", "Make the word: cat", ["c", "a", "t"]),
   ("j", "Show your finger puppets to your family!", "Well done!", "🏆"),
  ], [C("🐱 is a …", ["pet", "brother"], 0), C("👩 Who's this?", ["This is my mum.", "This is my dad."], 0), C("👧 is a …", ["girl", "boy"], 0),
      C("🤝 is my …", ["friend", "cat"], 0), TF("A cat is a pet.", True)],
  "Video: My family puppets", [
   T("🧤", "Finger puppets", "Let's make finger puppets!", True),
   T("👩", "This is my mum.", "This is my mum. This is my dad."),
   R([("👦", "boy"), ("👧", "girl"), ("🤝", "friend"), ("🐱", "cat")], "Boy, girl, friend, cat."),
   R([("👩", "mum"), ("👨", "dad"), ("👦", "brother"), ("👧", "sister")], "Mum, dad, brother, sister."),
   T("🎉", "Well done!", "Well done! Show your puppets.", True)],
  {1: ("👨 is …", ["dad", "mum"], 0), 2: ("🐱 is a …", ["cat", "friend"], 0)},
  ["Make finger puppets and present the family.", "Review all family words.", "Say: This is my …"],
  "Project «Finger puppets» (family or pet sorting), picture dictionary and unit review.", "12–13"),
)

# ================================================================ Unit 2 My school bag
unit(2, "My school bag",
 ("u2-01-bag", "bag1", "My school bag: I've got …", [
   ("j", "Hello! What's in your school bag? Let's see!", "My school bag", "🎒"),
   ("s", "pen 🖊️   eraser 🧽   ruler 📏   bag 🎒", "New words", "📖"),
   pick("pen", "🖊️", ["pen", "ruler"], 0), pick("ruler", "📏", ["ruler", "bag"], 0), pick("bag", "🎒", ["bag", "pen"], 0),
   ("s", "I've got a pen.\nI've got a ruler.\nI've got an eraser.", "I've got …", "🎒"),
   ("c", "got", "🖊️ I've got a …", ["pen", "bag"], 0),
   ("lab", bag("My activity: Pack my bag", ["pen", "pencil", "ruler", "eraser"])),
   ("f", "fill", "Complete.", "I've got a ___. 📏", ["ruler", "pen"], 0),
   ("o", "spell", "Make the word: pen", ["p", "e", "n"]),
   ("j", "Great! Tell your friend: I've got a pen!", "Well done!", "🎉"),
  ], [C("🖊️ What's this?", ["pen", "eraser"], 0), C("I've ___ a ruler.", ["got", "name"], 0), C("🎒 What's this?", ["bag", "ruler"], 0),
      C("A ball is …", ["a toy", "for school"], 0), TF("📏 This is a ruler.", True)],
  "Video: My school bag", [
   T("🎒", "My school bag", "What's in my school bag?", True),
   W("🖊️", "pen", None, "I've got a pen."), W("📏", "ruler", None, "I've got a ruler."), W("🧽", "eraser", None, "I've got an eraser."),
   T("🎒", "Ready!", "My school bag is ready for school!"),
   T("🎉", "Well done!", "Well done! Let's pack the bag.", True)],
  {1: ("🖊️ What's this?", ["pen", "ruler"], 0), 3: ("🧽 What's this?", ["eraser", "bag"], 0)},
  ["Name classroom objects: bag, eraser, pen, ruler.", "Say what you've got: I've got …"],
  "Classroom objects bag, eraser, pen, ruler, I've got …, and a pack-my-school-bag activity.", "14–15"),
 ("u2-02-story", "bag2", "Story: Look after your things", [
   ("j", "Hello! Lama is going to school. Let's listen to the story!", "Story time", "🏫"),
   ("s", "1. Lama goes to school with her bag.\n2. She plays in the garden. Oh no! She puts her bag under the tree.\n3. In class: Open your bags, please!\n4. Lama hasn't got her bag. I haven't got a pencil. I haven't got a book!\n5. Lama runs to the tree. Here's my bag!", "Lama's bag", "🎒"),
   ("c", "where", "Where is Lama's bag?", [("🌳", "under the tree"), ("🏫", "in the class")], 0),
   ("c", "nopencil", "In class, Lama hasn't got …", ["a pencil", "a friend"], 0),
   ("s", "Values: Look after your things! Keep your bag with you.", "Look after your things", "🎒"),
   ("s", "pencil ✏️   pencil case 👝   book 📕   crayon 🖍️\nI haven't got a crayon.", "New words", "📖"),
   pick("pencil", "✏️", ["pencil", "book"], 0), pick("book", "📕", ["book", "crayon"], 0), pick("crayon", "🖍️", ["crayon", "pencil case"], 0),
   ("c", "havent", "🚫🖍️ I ___ got a crayon.", ["haven't", "have"], 0),
   ("m", "words", "Match.", [["pencil", "✏️"], ["book", "📕"], ["crayon", "🖍️"], ["pencil case", "👝"]]),
   ("s", "♪ Pencil, pencil case, book and crayon, in my school bag, in my school bag!\nI've got a pencil, I've got a book, look in my school bag! ♪", "Listen and sing", "🎵"),
   ("j", "Great! Look after your things!", "Well done!", "🎉"),
  ], [C("📕 What's this?", ["book", "crayon"], 0), C("I ___ got a pencil. 🚫✏️", ["haven't", "have"], 0), C("Look after your …", ["things", "tree"], 0),
      C("👝 What's this?", ["pencil case", "pen"], 0), TF("Lama runs to the tree.", True)],
  "Video: Lama's bag", [
   T("🏫", "Lama goes to school", "Lama goes to school with her bag.", True),
   T("🌳", "Under the tree", "Oh no! She puts her bag under the tree."),
   T("😟", "I haven't got …", "I haven't got a pencil. I haven't got a book!"),
   T("🏃‍♀️", "Here's my bag!", "Lama runs to the tree. Here's my bag! Look after your things!"),
   R([("✏️", "pencil"), ("👝", "pencil case"), ("📕", "book"), ("🖍️", "crayon")], "Pencil, pencil case, book, crayon."),
   T("🎉", "Well done!", "Well done! Let's sing.", True)],
  {1: ("Where is the bag?", ["under the tree", "in the class"], 0), 4: ("🖍️ What's this?", ["crayon", "pencil"], 0)},
  ["Follow a short illustrated story.", "Name pencil, pencil case, book, crayon.", "Say what you haven't got: I haven't got …", "Value: look after your things."],
  "Story «Lama's bag» (look after your things), words pencil, pencil case, book, crayon, I haven't got …, and a song.", "16–17"),
 ("u2-03-phonics", "ph2", "Phonics: Pp Rr Ee Bb", [
   ("j", "Hello! Let's listen to sounds: p, r, e, b!", "Phonics", "🔤"),
   ("s", "Pp: pen, pencil, pencil case, pink\nRr: rabbit, red, ruler, run", "Pp  Rr", "🔤"),
   ("c", "p", "🖊️ pen starts with …", ["p", "r"], 0), ("c", "r", "🐰 rabbit starts with …", ["r", "p"], 0),
   ("lab", phon("My activity: p or r?", ["p", "r"], [("pen", "🖊️"), ("pencil", "✏️"), ("pink", "🩷"), ("rabbit", "🐰"), ("red", "🔴"), ("run", "🏃")])),
   ("s", "Ee: egg, elbow, elephant\nBb: bag, ball, book, boy", "Ee  Bb", "🔤"),
   ("c", "e", "🐘 elephant starts with …", ["e", "b"], 0), ("c", "b", "⚽ ball starts with …", ["b", "e"], 0),
   ("lab", phon("My activity: e or b?", ["e", "b"], [("egg", "🥚"), ("elbow", "💪"), ("elephant", "🐘"), ("bag", "🎒"), ("ball", "⚽"), ("book", "📕")])),
   ("o", "spell", "Make the word: red", ["r", "e", "d"]),
   ("j", "Super! You know p, r, e and b!", "Well done!", "🎉"),
  ], [C("✏️ pencil starts with …", ["p", "b"], 0), C("📏 ruler starts with …", ["r", "e"], 0), C("🥚 egg starts with …", ["e", "p"], 0),
      C("👦 boy starts with …", ["b", "r"], 0), TF("🐰 rabbit starts with p.", False)],
  "Video: Pp Rr Ee Bb", [
   T("🔤", "Phonics", "Let's listen to sounds!", True),
   R([("🖊️", "pen"), ("✏️", "pencil"), ("🩷", "pink")], "p, p, pen. p, p, pencil. p, p, pink."),
   R([("🐰", "rabbit"), ("🔴", "red"), ("🏃", "run")], "r, r, rabbit. r, r, red. r, r, run."),
   R([("🥚", "egg"), ("💪", "elbow"), ("🐘", "elephant")], "e, e, egg. e, e, elbow. e, e, elephant."),
   R([("🎒", "bag"), ("⚽", "ball"), ("📕", "book")], "b, b, bag. b, b, ball. b, b, book."),
   T("🎉", "Well done!", "Well done! Let's sort the sounds.", True)],
  {1: ("🖊️ pen starts with …", ["p", "r"], 0), 4: ("⚽ ball starts with …", ["b", "e"], 0)},
  ["Hear the first sound of words with p, r, e, b.", "Match the letters to their sounds.", "Trace p, r, e, b."],
  "Phonics p, r, e, b with two sound-sorting activities.", "18–19"),
 ("u2-04-project", "proj2", "Project: A school bag", [
   ("j", "Hello! Let's make a school bag and fill it!", "Project", "🎒"),
   ("lab", bag("My activity: My school bag", ["pen", "pencil", "ruler", "book", "crayon", "eraser", "case"])),
   ("s", "In my school bag: I've got a book. I've got a pencil case. I haven't got a ball!", "My school bag", "🎒"),
   ("c", "ball", "⚽ Is a ball for your school bag?", ["No, it's a toy.", "Yes."], 0),
   ("s", "bag, book, crayon, eraser, pen, pencil, pencil case, ruler", "Picture dictionary", "📒"),
   ("m", "pd", "Match.", [["bag", "🎒"], ["pen", "🖊️"], ["eraser", "🧽"], ["ruler", "📏"]]),
   pick("case", "👝", ["pencil case", "crayon"], 0),
   ("o", "spell", "Make the word: bag", ["b", "a", "g"]),
   ("j", "Show your school bag to your family and say: I've got …", "Well done!", "🏆"),
  ], [C("🧽 What's this?", ["eraser", "ruler"], 0), C("I've got a ___. 📕", ["book", "ball"], 0), C("🖍️ What's this?", ["crayon", "pen"], 0),
      C("Look after your …", ["things", "toys only"], 0), TF("A teddy is a school thing.", False)],
  "Video: School bag review", [
   T("🎒", "A school bag", "Let's fill the school bag!", True),
   R([("🎒", "bag"), ("📕", "book"), ("🖍️", "crayon"), ("🧽", "eraser")], "Bag, book, crayon, eraser."),
   R([("🖊️", "pen"), ("✏️", "pencil"), ("👝", "pencil case"), ("📏", "ruler")], "Pen, pencil, pencil case, ruler."),
   T("🙅", "I haven't got …", "I've got a book. I haven't got a ball!"),
   T("🎉", "Well done!", "Well done! Pack your bag.", True)],
  {1: ("📕 What's this?", ["book", "bag"], 0), 2: ("👝 What's this?", ["pencil case", "pen"], 0)},
  ["Make a school bag and talk about it.", "Review all classroom-object words.", "Use I've got … / I haven't got …"],
  "Project «A school bag» (pack seven school things, leave the toys), picture dictionary and unit review.", "20–21"),
)

# ================================================================ Unit 3 Our classroom
unit(3, "Our classroom",
 ("u3-01-classroom", "room1", "Our classroom: What's this?", [
   ("j", "Hello! Look at our classroom! What can you see?", "Our classroom", "🏫"),
   ("s", "teacher 👩‍🏫   whiteboard ⬜   door 🚪   window 🪟", "New words", "📖"),
   pick("door", "🚪", ["door", "window"], 0), pick("window", "🪟", ["window", "door"], 0), pick("teacher", "👩‍🏫", ["teacher", "whiteboard"], 0, "Who's this?"),
   ("s", "What's this? — It's a door.\nWhat's this? — It's a window.", "What's this? It's a …", "❓"),
   ("lab", classroom("My activity: Touch and say", ["window", "door", "whiteboard", "teacher"], [])),
   ("c", "its", "🪟 What's this?", ["It's a window.", "It's a door."], 0),
   ("f", "fill", "Complete.", "It's a ___. ⬜", ["whiteboard", "teacher"], 0),
   ("j", "Great! Point and ask your friend: What's this?", "Well done!", "🎉"),
  ], [C("🚪 What's this?", ["It's a door.", "It's a window."], 0), C("👩‍🏫 Who's this?", ["teacher", "door"], 0), C("⬜ What's this?", ["whiteboard", "window"], 0),
      C("What's ___?", ["this", "name"], 0), TF("🪟 It's a window.", True)],
  "Video: Our classroom", [
   T("🏫", "Our classroom", "Look at our classroom!", True),
   W("🚪", "door", None, "What's this? It's a door."), W("🪟", "window", None, "What's this? It's a window."),
   W("⬜", "whiteboard", None, "What's this? It's a whiteboard."), W("👩‍🏫", "teacher", None, "This is our teacher."),
   T("🎉", "Well done!", "Well done! Touch and say.", True)],
  {1: ("🚪 What's this?", ["It's a door.", "It's a window."], 0), 3: ("⬜ What's this?", ["whiteboard", "teacher"], 0)},
  ["Name things in the classroom: teacher, whiteboard, door, window.", "Ask and answer: What's this? It's a …"],
  "Classroom words teacher, whiteboard, door, window, What's this? It's a …, in a touch-and-say classroom.", "22–23"),
 ("u3-02-story", "room2", "Story: Be tidy", [
   ("j", "Hello! Where are the pens? Let's listen to the story!", "Story time", "🖊️"),
   ("s", "1. The children are in the classroom. Good morning!\n2. Oh no! The pens are on the floor.\n3. Lama puts the pens in the pen pot.\n4. The book is on the chair. Malek puts it on the desk.\n5. The classroom is tidy. Well done, children!", "Find the pens", "🖊️"),
   ("c", "pens", "Where are the pens?", [("⬇️", "on the floor"), ("🪟", "on the window")], 0),
   ("c", "tidy", "The classroom is …", ["tidy", "sad"], 0),
   ("s", "Values: Be tidy! Put your things in their place.", "Be tidy", "🧹"),
   ("s", "chair 🪑   desk 🗄️   floor ⬇️   wall 🧱\nThe book is on the chair. The pens are on the floor.", "New words", "📖"),
   pick("chair", "🪑", ["chair", "desk"], 0), pick("wall", "🧱", ["wall", "floor"], 0),
   ("lab", classroom("My activity: Be tidy", ["chair", "desk", "floor", "wall"], ["book", "pens", "ruler", "teddy"])),
   ("c", "on", "📕 The book is ___ the chair.", ["on", "is"], 0),
   ("s", "♪ Chair and desk, floor and wall, in my classroom, I can see them all!\nThe book is on the chair, the pens are on the floor, tidy, tidy, tidy up! ♪", "Listen and sing", "🎵"),
   ("j", "Great! Be tidy at school and at home!", "Well done!", "🎉"),
  ], [C("🪑 What's this?", ["chair", "desk"], 0), C("The pens ___ on the floor.", ["are", "is"], 0), C("Be …", ["tidy", "messy"], 0),
      C("🧱 What's this?", ["wall", "floor"], 0), TF("The book is on the chair.", True)],
  "Video: Find the pens", [
   T("🏫", "In the classroom", "Good morning, children!", True),
   T("🖊️", "Oh no!", "Oh no! The pens are on the floor."),
   T("🫙", "The pen pot", "Lama puts the pens in the pen pot."),
   T("🪑", "On the chair", "The book is on the chair. Malek puts it on the desk."),
   R([("🪑", "chair"), ("🗄️", "desk"), ("⬇️", "floor"), ("🧱", "wall")], "Chair, desk, floor, wall."),
   T("🧹", "Be tidy!", "The classroom is tidy. Be tidy!", True)],
  {1: ("Where are the pens?", ["on the floor", "on the desk"], 0), 3: ("Where is the book?", ["on the chair", "on the wall"], 0)},
  ["Follow a short illustrated story.", "Name chair, desk, floor, wall.", "Say where things are: The book is on the chair.", "Value: be tidy."],
  "Story «Find the pens» (be tidy), words chair, desk, floor, wall, on, a tidy-the-classroom activity and a song.", "24–25"),
 ("u3-03-phonics", "ph3", "Phonics: Tt Mm Ww Ii", [
   ("j", "Hello! Let's listen to sounds: t, m, w, i!", "Phonics", "🔤"),
   ("s", "Tt: teacher, teddy, ten, two\nMm: milk, moon, mouse, mum", "Tt  Mm", "🔤"),
   ("c", "t", "🧸 teddy starts with …", ["t", "m"], 0), ("c", "m", "🐭 mouse starts with …", ["m", "t"], 0),
   ("lab", phon("My activity: t or m?", ["t", "m"], [("teddy", "🧸"), ("ten", "🔟"), ("two", "2️⃣"), ("milk", "🥛"), ("moon", "🌙"), ("mouse", "🐭")])),
   ("s", "Ww: wall, water, wave, whiteboard\nIi: igloo, in, ink, insect", "Ww  Ii", "🔤"),
   ("c", "w", "💧 water starts with …", ["w", "i"], 0), ("c", "i", "🐞 insect starts with …", ["i", "w"], 0),
   ("lab", phon("My activity: w or i?", ["w", "i"], [("wall", "🧱"), ("water", "💧"), ("wave", "👋"), ("igloo", "🛖"), ("ink", "🖋️"), ("insect", "🐞")])),
   ("o", "spell", "Make the word: ten", ["t", "e", "n"]),
   ("j", "Super! You know t, m, w and i!", "Well done!", "🎉"),
  ], [C("🔟 ten starts with …", ["t", "m"], 0), C("🌙 moon starts with …", ["m", "w"], 0), C("👋 wave starts with …", ["w", "i"], 0),
      C("🛖 igloo starts with …", ["i", "t"], 0), TF("👩 mum starts with w.", False)],
  "Video: Tt Mm Ww Ii", [
   T("🔤", "Phonics", "Let's listen to sounds!", True),
   R([("🧸", "teddy"), ("🔟", "ten"), ("2️⃣", "two")], "t, t, teddy. t, t, ten. t, t, two."),
   R([("🥛", "milk"), ("🌙", "moon"), ("🐭", "mouse")], "m, m, milk. m, m, moon. m, m, mouse."),
   R([("🧱", "wall"), ("💧", "water"), ("👋", "wave")], "w, w, wall. w, w, water. w, w, wave."),
   R([("🛖", "igloo"), ("🖋️", "ink"), ("🐞", "insect")], "i, i, igloo. i, i, ink. i, i, insect."),
   T("🎉", "Well done!", "Well done! Let's sort the sounds.", True)],
  {1: ("🧸 teddy starts with …", ["t", "m"], 0), 4: ("🐞 insect starts with …", ["i", "w"], 0)},
  ["Hear the first sound of words with t, m, w, i.", "Match the letters to their sounds.", "Trace t, m, w, i."],
  "Phonics t, m, w, i with two sound-sorting activities.", "26–27"),
 ("u3-04-project", "proj3", "Project: A pen pot", [
   ("j", "Hello! Let's make a pen pot and tidy our classroom!", "Project", "🫙"),
   ("lab", classroom("My activity: Tidy the classroom", [], ["book", "pens", "ruler", "crayon", "bag", "teddy"])),
   ("s", "My pen pot: The pens are in my pen pot. The pen pot is on the desk.", "My pen pot", "🫙"),
   ("c", "potdesk", "Where is the pen pot?", ["on the desk", "on the floor"], 0),
   ("s", "chair, desk, door, floor, teacher, wall, whiteboard, window", "Picture dictionary", "📒"),
   ("m", "pd", "Match.", [["chair", "🪑"], ["door", "🚪"], ["window", "🪟"], ["teacher", "👩‍🏫"]]),
   pick("desk", "🗄️", ["desk", "door"], 0),
   ("o", "spell", "Make the word: milk", ["m", "i", "l", "k"]),
   ("j", "Show your pen pot to your family!", "Well done!", "🏆"),
  ], [C("🪟 What's this?", ["window", "wall"], 0), C("The ruler is ___ the desk.", ["on", "are"], 0), C("👩‍🏫 Who's this?", ["teacher", "desk"], 0),
      C("⬜ What's this?", ["whiteboard", "floor"], 0), TF("The bag is on the floor.", True)],
  "Video: Classroom review", [
   T("🫙", "A pen pot", "Let's make a pen pot!", True),
   R([("🪑", "chair"), ("🗄️", "desk"), ("🚪", "door"), ("⬇️", "floor")], "Chair, desk, door, floor."),
   R([("👩‍🏫", "teacher"), ("🧱", "wall"), ("⬜", "whiteboard"), ("🪟", "window")], "Teacher, wall, whiteboard, window."),
   T("🖊️", "In the pen pot", "The pens are in the pen pot. The pen pot is on the desk."),
   T("🎉", "Well done!", "Well done! Tidy the classroom.", True)],
  {1: ("🚪 What's this?", ["door", "desk"], 0), 2: ("🪟 What's this?", ["window", "wall"], 0)},
  ["Make a pen pot and talk about it.", "Review all classroom words.", "Say where things are: on the chair, on the desk, on the floor."],
  "Project «A pen pot» (put six things where the teacher says), picture dictionary and unit review.", "28–29"),
)

# ================================================================ Unit 4 My favourite toy
FEEL = sort("My activity: Happy or sad?", "Is it happy or sad? Sort the faces.",
  [("happy", "😀", "happy"), ("sad", "😢", "sad")],
  [("gift", "🎁", "a new toy", "happy", "A new toy! I'm happy."), ("broken", "💔", "a broken toy", "sad", "My toy is broken. I'm sad."),
   ("play", "⚽", "play with friends", "happy", "I play with my friends. I'm happy."), ("lost", "🧸", "my teddy is lost", "sad", "My teddy is lost. I'm sad."),
   ("share", "🤝", "share toys", "happy", "We share toys. We're happy!"), ("rain", "🌧️", "no park today", "sad", "No park today. I'm sad.")], no="Look at the picture again!")
unit(4, "My favourite toy",
 ("u4-01-toys", "toy1", "My favourite toy: What colour is it?", [
   ("j", "Hello! Do you like toys? Let's play!", "My favourite toy", "🧸"),
   ("s", "ball ⚽   car 🚗   robot 🤖   teddy 🧸", "New words", "📖"),
   pick("ball", "⚽", ["ball", "car"], 0), pick("robot", "🤖", ["robot", "teddy"], 0), pick("teddy", "🧸", ["teddy", "ball"], 0),
   ("s", "What colour is it? — It's red.\nI'm happy! 😀  I'm sad. 😢", "What colour is it?", "🎨"),
   ("lab", toys("My activity: Colour the toys", [("car", "red"), ("ball", "blue"), ("robot", "green")])),
   ("c", "colour", "🚗 What colour is it?", ["It's red.", "It's happy."], 0),
   ("lab", FEEL),
   ("f", "fill", "Complete.", "I'm ___. 😀", ["happy", "sad"], 0),
   ("j", "Great! Ask your friend: What colour is it?", "Well done!", "🎉"),
  ], [C("🤖 What's this?", ["robot", "teddy"], 0), C("🔵 What colour is it?", ["It's blue.", "It's red."], 0), C("😢 I'm …", ["sad", "happy"], 0),
      C("🚗 What's this?", ["car", "ball"], 0), TF("😀 I'm happy.", True)],
  "Video: My toys", [
   T("🧸", "My toys", "Let's look at my toys!", True),
   W("⚽", "ball", None, "A ball. What colour is it? It's blue."), W("🚗", "car", None, "A car. It's red."),
   W("🤖", "robot", None, "A robot. It's green."), W("🧸", "teddy", None, "A teddy. It's brown."),
   T("😀", "I'm happy!", "I've got a new toy. I'm happy!"),
   T("🎉", "Well done!", "Well done! Let's colour the toys.", True)],
  {1: ("⚽ What's this?", ["ball", "car"], 0), 4: ("😀 I'm …", ["happy", "sad"], 0)},
  ["Name toys: ball, car, robot, teddy.", "Ask and answer: What colour is it? It's …", "Say how you feel: I'm happy / sad."],
  "Toys ball, car, robot, teddy, What colour is it?, happy and sad, with a paint-the-toys activity.", "30–31"),
 ("u4-02-story", "toy2", "Story: Share", [
   ("j", "Hello! Our Team are in the park with their toys. Let's listen!", "Story time", "🌳"),
   ("s", "1. The children are in the park. Look! A train and a plane.\n2. Sue has got a doll. What's your favourite toy? It's my doll.\n3. Sue is sad. She hasn't got a train.\n4. Malek says: Here you are! Let's share!\n5. The children share their toys. Everyone is happy!", "Let's share", "🤝"),
   ("c", "sad", "Why is Sue sad?", ["She hasn't got a train.", "She's got a doll."], 0),
   ("c", "share", "The children …", ["share their toys", "go home"], 0),
   ("s", "Values: Share! Play together and share your toys.", "Share", "🤝"),
   ("s", "train 🚂   plane ✈️   doll 🪆   yoyo 🪀\nWhat's your favourite toy? — It's my train.", "New words", "📖"),
   pick("train", "🚂", ["train", "plane"], 0), pick("yoyo", "🪀", ["yoyo", "doll"], 0),
   ("c", "fav", "What's your favourite toy?", ["It's my plane.", "I'm six."], 0),
   ("m", "words", "Match.", [["train", "🚂"], ["plane", "✈️"], ["doll", "🪆"], ["yoyo", "🪀"]]),
   ("s", "♪ Train and plane, doll and yoyo, let's play together, let's share!\nWhat's your favourite toy? It's my yoyo, round and round! ♪", "Listen and sing", "🎵"),
   ("j", "Great! Share your toys with your friends!", "Well done!", "🎉"),
  ], [C("✈️ What's this?", ["plane", "train"], 0), C("What's your ___ toy?", ["favourite", "colour"], 0), C("Let's …", ["share", "cry"], 0),
      C("🪆 What's this?", ["doll", "yoyo"], 0), TF("The children share their toys.", True)],
  "Video: Let's share", [
   T("🌳", "In the park", "The children are in the park!", True),
   T("🪆", "Sue's doll", "What's your favourite toy? It's my doll."),
   T("😢", "Sue is sad", "Sue is sad. She hasn't got a train."),
   T("🤝", "Let's share!", "Here you are! Let's share! Everyone is happy."),
   R([("🚂", "train"), ("✈️", "plane"), ("🪆", "doll"), ("🪀", "yoyo")], "Train, plane, doll, yoyo."),
   T("🎉", "Well done!", "Well done! Let's sing.", True)],
  {2: ("Sue is …", ["sad", "happy"], 0), 4: ("🚂 What's this?", ["train", "plane"], 0)},
  ["Follow a short illustrated story.", "Name train, plane, doll, yoyo.", "Ask and answer: What's your favourite toy? It's my …", "Value: share."],
  "Story «Let's share» (share), words train, plane, doll, yoyo, What's your favourite toy?, and a song.", "32–33"),
 ("u4-03-phonics", "ph4", "Phonics: e-a-i words", [
   ("j", "Hello! Let's put sounds together to read words!", "Phonics", "🔤"),
   ("s", "r-e-d → red 🔴\nc-a-t → cat 🐱\nm-a-t → mat 🟫\ns-i-t → sit 🪑\nw-e-b → web 🕸️\nb-e-d → bed 🛏️", "Sound and say", "🔤"),
   ("o", "cat", "🐱 Make the word: cat", ["c", "a", "t"]),
   ("o", "web", "🕸️ Make the word: web", ["w", "e", "b"]),
   ("o", "sit", "🪑 Make the word: sit", ["s", "i", "t"]),
   ("c", "read", "Read: b-e-d", [("🛏️", "bed"), ("🐱", "cat")], 0),
   ("s", "s-a-d → sad 😢\nc-a-p → cap 🧢\nm-a-p → map 🗺️\nt-a-p → tap 🚰\nb-a-t → bat 🦇\nw-e-t → wet 💦", "Listen, order and write", "🔤"),
   ("o", "map", "🗺️ Make the word: map", ["m", "a", "p"]),
   ("o", "sad", "😢 Make the word: sad", ["s", "a", "d"]),
   ("o", "wet", "💦 Make the word: wet", ["w", "e", "t"]),
   ("c", "read2", "Read: c-a-p", [("🧢", "cap"), ("🗺️", "map")], 0),
   ("j", "Super! You can read words!", "Well done!", "🎉"),
  ], [C("r-e-d is …", ["red", "bed"], 0), C("🦇 is …", ["bat", "tap"], 0), C("🕸️ is …", ["web", "wet"], 0),
      C("🗺️ is …", ["map", "mat"], 0), TF("s-i-t is sit.", True)],
  "Video: e-a-i words", [
   T("🔤", "Phonics", "Let's put sounds together!", True),
   B(["c", "a", "t"], "cat", "🐱", "c, a, t. Cat!"), B(["r", "e", "d"], "red", "🔴", "r, e, d. Red!"),
   B(["s", "i", "t"], "sit", "🪑", "s, i, t. Sit!"), B(["m", "a", "p"], "map", "🗺️", "m, a, p. Map!"),
   T("🎉", "Well done!", "Well done! Now you make words.", True)],
  {2: ("r, e, d is …", ["red", "bed"], 0), 4: ("m, a, p is …", ["map", "mat"], 0)},
  ["Blend sounds to read CVC words with e, a, i.", "Order letters to write CVC words."],
  "Reading and writing CVC words: red, cat, mat, sit, web, bed, sad, cap, map, tap, bat, wet.", "34–35"),
 ("u4-04-project", "proj4", "Project: A toy box", [
   ("j", "Hello! Let's make a toy box and colour our toys!", "Project", "🧺"),
   ("lab", toys("My activity: My toy box", [("car", "red"), ("ball", "blue"), ("plane", "yellow"), ("robot", "green"), ("train", "orange"), ("doll", "pink"), ("yoyo", "red")])),
   ("s", "My toy box: My car is red. My plane is yellow. My favourite toy is my train. It's orange!", "My toy box", "🧺"),
   ("c", "favtrain", "My favourite toy is my train. It's …", ["orange", "happy"], 0),
   ("s", "ball, car, doll, plane, robot, teddy, train, yoyo", "Picture dictionary", "📒"),
   ("m", "pd", "Match.", [["ball", "⚽"], ["car", "🚗"], ["robot", "🤖"], ["teddy", "🧸"]]),
   pick("plane", "✈️", ["plane", "doll"], 0),
   ("o", "spell", "Make the word: bed", ["b", "e", "d"]),
   ("j", "Show your toy box to your family and say: My favourite toy is …", "Well done!", "🏆"),
  ], [C("🚂 What's this?", ["train", "car"], 0), C("🟡 What colour is it?", ["It's yellow.", "It's blue."], 0), C("🪀 What's this?", ["yoyo", "ball"], 0),
      C("Let's ___ our toys.", ["share", "sad"], 0), TF("🤖 This is a teddy.", False)],
  "Video: Toy review", [
   T("🧺", "A toy box", "Let's make a toy box!", True),
   R([("⚽", "ball"), ("🚗", "car"), ("🪆", "doll"), ("✈️", "plane")], "Ball, car, doll, plane."),
   R([("🤖", "robot"), ("🧸", "teddy"), ("🚂", "train"), ("🪀", "yoyo")], "Robot, teddy, train, yoyo."),
   T("🎨", "What colour is it?", "My car is red. My plane is yellow."),
   T("🎉", "Well done!", "Well done! Colour your toys.", True)],
  {1: ("🪆 What's this?", ["doll", "plane"], 0), 2: ("🧸 What's this?", ["teddy", "robot"], 0)},
  ["Make a toy box and talk about it.", "Review all toy words and colours.", "Say: My favourite toy is my …"],
  "Project «A toy box» (paint seven toys the colour the child hears), picture dictionary and unit review.", "36–37"),
)

# ================================================================ Meg's Learning Club
U = dict(unit_no=5, unit_title="Learning Club")
DAYS = sort("My activity: School day or weekend?", "In Jordan, Friday and Saturday are the weekend. Sort the days!",
  [("school", "🏫", "school day"), ("weekend", "🏡", "weekend")],
  [("sun", "☀️", "Sunday", "school", "Sunday. It's a school day."), ("mon", "📘", "Monday", "school", "Monday. It's a school day."),
   ("tue", "📗", "Tuesday", "school", "Tuesday. It's a school day."), ("wed", "📙", "Wednesday", "school", "Wednesday. It's a school day."),
   ("thu", "📕", "Thursday", "school", "Thursday. It's a school day."), ("fri", "🕌", "Friday", "weekend", "Friday. It's the weekend!"),
   ("sat", "🎈", "Saturday", "weekend", "Saturday. It's the weekend!")], no="Think again: is it a school day?")
lesson(U, 1, "u5-01-days", "days", "Learning Club: Days of the week", [
  ("j", "Hello! Meg has a busy week. Let's learn the days of the week!", "Learning Club", "📅"),
  ("s", "Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday", "Days of the week", "📅"),
  ("o", "order", "Put the days in order.", ["Sunday", "Monday", "Tuesday", "Wednesday"]),
  ("c", "after", "What day comes after Monday?", ["Tuesday", "Friday"], 0),
  ("c", "before", "What day comes before Saturday?", ["Friday", "Sunday"], 0),
  ("lab", DAYS),
  ("s", "♪ Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday! Seven days, seven days, seven days in a week! ♪", "Listen and sing", "🎵"),
  ("c", "seven", "How many days are in a week?", ["seven", "five"], 0),
  ("j", "Great! What day is it today?", "Well done!", "🏆"),
 ], [C("Monday, ___, Wednesday", ["Tuesday", "Sunday"], 0), C("The first school day is …", ["Sunday", "Friday"], 0), C("A week has … days.", ["seven", "ten"], 0),
     C("Thursday, ___, Saturday", ["Friday", "Monday"], 0), TF("Saturday is a school day in Jordan.", False)],
 "Video: Days of the week", [
   T("📅", "Days of the week", "Let's learn the days of the week!", True),
   R([("☀️", "Sunday"), ("📘", "Monday"), ("📗", "Tuesday"), ("📙", "Wednesday")], "Sunday, Monday, Tuesday, Wednesday."),
   R([("📕", "Thursday"), ("🕌", "Friday"), ("🎈", "Saturday")], "Thursday, Friday, Saturday."),
   T("7️⃣", "Seven days", "There are seven days in a week."),
   T("🎉", "Well done!", "Well done! Let's sort the days.", True)],
 {1: ("What comes after Sunday?", ["Monday", "Friday"], 0), 3: ("How many days?", ["seven", "five"], 0)},
 ["Say the days of the week in order.", "Tell school days from the weekend."],
 "Learning Club: the seven days of the week in order, with a school-day/weekend sorting activity.", "38–40")
