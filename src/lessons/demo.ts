import type { Lesson } from "./schema";

/** Player showcase (not curriculum content): counting to five, Grade 1 style. */
export const DEMO: Record<"ar" | "en", Lesson> = {
  ar: {
    v: 1, lang: "ar", objectives: ["يعدّ من ١ إلى ٥", "يربط العدد بكميته", "يكتب العدد ٣"],
    steps: [
      { type: "say", emoji: "👋", title: "أهلاً بك!", text: "اليوم سنعدّ معاً من واحد إلى خمسة. اضغط على السمّاعة لتسمعني مرة أخرى." },
      { type: "video", src: "/lessons/demo/count-ar.mp4", caption: "شاهد وعُدّ مع التفاحات", stops: [
        { at: 4.8, q: { id: "v-three", type: "choice", prompt: "كم تفاحة ترى الآن؟", options: [{ text: "٢" }, { text: "٣" }, { text: "٤" }], answer: 1 } },
        { at: 9.4, q: { id: "v-after4", type: "choice", prompt: "ما العدد الذي يأتي بعد ٤؟", options: [{ text: "٣" }, { text: "٥" }, { text: "١" }], answer: 1 } },
      ] },
      { type: "question", q: { id: "count-4", type: "count", prompt: "عُدّ الأقلام. كم قلماً؟", emoji: "✏️", n: 4, options: [3, 4, 5] } },
      { type: "question", q: { id: "trace-3", type: "trace", prompt: "اكتب العدد ثلاثة بإصبعك", letter: "٣" } },
      { type: "question", q: { id: "order-1-5", type: "order", prompt: "رتّب الأعداد من الأصغر إلى الأكبر", items: ["١", "٢", "٣", "٤", "٥"] } },
      { type: "question", q: { id: "match-qty", type: "match", prompt: "صِل كل عدد بما يساويه", pairs: [["١", "⭐"], ["٢", "⭐⭐"], ["٣", "⭐⭐⭐"]] } },
      { type: "quiz", title: "اختبار قصير", questions: [
        { id: "qz-five", type: "choice", prompt: "أيّ مجموعة فيها خمس كرات؟", options: [{ text: "⚽⚽⚽" }, { text: "⚽⚽⚽⚽⚽" }, { text: "⚽⚽" }], answer: 1 },
        { id: "qz-bigger", type: "truefalse", prompt: "العدد ٤ أكبر من العدد ٢", answer: true },
        { id: "qz-fill", type: "fill", prompt: "أكمل العدّ", sentence: "١ ، ٢ ، ___ ، ٤", options: ["٥", "٣", "١"], answer: 1 },
      ] },
    ],
  },
  en: {
    v: 1, lang: "en", objectives: ["Count from 1 to 5", "Match numbers to quantities", "Write the number 3"],
    steps: [
      { type: "say", emoji: "👋", title: "Hello!", text: "Today we’ll count together from one to five. Tap the speaker to hear me again." },
      { type: "video", src: "/lessons/demo/count-en.mp4", caption: "Watch and count the apples", stops: [
        { at: 4.8, q: { id: "v-three", type: "choice", prompt: "How many apples can you see now?", options: [{ text: "2" }, { text: "3" }, { text: "4" }], answer: 1 } },
        { at: 9.4, q: { id: "v-after4", type: "choice", prompt: "Which number comes after 4?", options: [{ text: "3" }, { text: "5" }, { text: "1" }], answer: 1 } },
      ] },
      { type: "question", q: { id: "count-4", type: "count", prompt: "Count the pencils. How many?", emoji: "✏️", n: 4, options: [3, 4, 5] } },
      { type: "question", q: { id: "trace-3", type: "trace", prompt: "Trace the number three with your finger", letter: "3" } },
      { type: "question", q: { id: "order-1-5", type: "order", prompt: "Put the numbers in order, smallest first", items: ["1", "2", "3", "4", "5"] } },
      { type: "question", q: { id: "match-qty", type: "match", prompt: "Match each number to its amount", pairs: [["1", "⭐"], ["2", "⭐⭐"], ["3", "⭐⭐⭐"]] } },
      { type: "quiz", title: "Quick quiz", questions: [
        { id: "qz-five", type: "choice", prompt: "Which group has five balls?", options: [{ text: "⚽⚽⚽" }, { text: "⚽⚽⚽⚽⚽" }, { text: "⚽⚽" }], answer: 1 },
        { id: "qz-bigger", type: "truefalse", prompt: "4 is bigger than 2", answer: true },
        { id: "qz-fill", type: "fill", prompt: "Finish the count", sentence: "1, 2, ___, 4", options: ["5", "3", "1"], answer: 1 },
      ] },
    ],
  },
};
