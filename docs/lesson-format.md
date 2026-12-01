# QAIRA interactive lesson format (v1)

Source of truth: `src/lessons/schema.ts` in github.com/analqwasmi/qaira-platform.
Player: `src/lessons/LessonPlayer.tsx` (Grade-1 friendly: auto narration, big tiles, tap/drag, finger tracing).

## Where a lesson lives
One row in `public.content_items` per lesson (migrations 0004 + 0005 must be run):

| column | value |
|---|---|
| kind | `'lesson'` |
| title | lesson title as in the textbook (Arabic) |
| subject | `'لغة عربية'` (Arabic), `'رياضيات'`, `'علوم'`, `'تربية إسلامية'`, `'لغة إنجليزية'`, `'دراسات اجتماعية'` … (must match SUBJECT_EN keys in src/components/AppShell.tsx) |
| grade_min = grade_max | the grade (1) |
| term | 1 or 2 |
| unit_no, unit_title | textbook unit number and title |
| lesson_no | order inside the unit (book order) |
| minutes | estimated duration |
| summary | one line |
| published | true |
| lesson | the JSON below (jsonb) |

Insert as SQL the person runs in Supabase, or paste JSON in Admin → Content → "الدرس التفاعلي (JSON)".

## JSON
```ts
type Lesson = { v: 1; lang: "ar" | "en"; objectives?: string[]; steps: Step[] };

type Step =
  | { type: "say"; title?: string; text: string; say?: string; audio?: string; image?: string; emoji?: string }
      // narration card; `say` overrides what is read aloud (e.g. with tashkeel); `audio` = recorded mp3 URL (else device TTS)
  | { type: "video"; src: string; poster?: string; caption?: string; stops: { at: number; q: Question }[] }
      // video pauses at `at` seconds, shows the question, resumes after; student can't skip past an unanswered stop
  | { type: "question"; q: Question }
  | { type: "quiz"; title?: string; questions: Question[]; pass?: number };   // end-of-lesson test → score sent to teacher

type Question = { id: string /* unique in lesson, stable forever (spaced review keys on it) */;
  prompt: string; say?: string; audio?: string; image?: string; emoji?: string; explain?: string;
  review?: boolean /* default true: goes into spaced review; trace is never reviewed */ } & (
  | { type: "choice"; options: { text?: string; image?: string; emoji?: string; audio?: string }[]; answer: number }
  | { type: "truefalse"; answer: boolean }
  | { type: "order"; items: string[]; itemsAudio?: string[] }   // items in CORRECT order; shown shuffled
  | { type: "match"; pairs: [string, string][]; pairsAudio?: [string | null, string | null][] }  // left ↔ right, right shuffled
  | { type: "count"; emoji: string; n: number; options: number[] }
  | { type: "trace"; letter: string }                // finger-trace a letter/digit, e.g. "ب" or "٣"
  | { type: "fill"; sentence: string; options: string[]; optionsAudio?: string[]; answer: number }  // sentence contains ___
);
```

Scoring: quiz % if the lesson has a quiz, otherwise % of questions right on the first try.
Spaced review (Leitner 1, 2, 4, 7, 15, 30 days): every reviewable question returns in the student's "مراجعة اليوم".

## Hearing options
Every option/item can carry a recorded clip (`Choice.audio`, `fill.optionsAudio[i]`, `order.itemsAudio[i]`, `match.pairsAudio[i] = [left, right]`).
A small speaker on the tile plays it; tapping the tile itself answers. Choice tiles with words get the speaker even without a clip (device voice).

## Feedback clips
Correct / try-again phrases for Arabic lessons are recorded clips picked at random:
`public/lessons/_shared/praise-1.mp3 … praise-6.mp3` and `retry-1.mp3 … retry-4.mp3` (Jordanian dialect).
Missing files fall back to the device voice. Counts are `PRAISE`/`RETRY` in src/lessons/speak.ts.

Extra keys such as `"dialect": "jo"` on steps are ignored by the player.

## Media
Put images/audio/video under `public/lessons/<grade>-<subject-slug>/<unit>-<lesson>/…` in the repo and reference them as `/lessons/...`.
Video: H.264 MP4, ≤ 30 MB, 16:9. Narration audio: MP3. Images: PNG/WebP/SVG.

## Minimal example
```json
{"v":1,"lang":"ar","objectives":["يميّز صوت حرف الباء"],"steps":[
 {"type":"say","emoji":"👋","text":"أهلاً! اليوم نتعرّف على حرف الباء."},
 {"type":"question","q":{"id":"b-sound","type":"choice","prompt":"أيّ صورة تبدأ بصوت الباء؟","options":[{"emoji":"🦆","text":"بطة"},{"emoji":"🐟","text":"سمكة"}],"answer":0}},
 {"type":"question","q":{"id":"b-trace","type":"trace","prompt":"اكتب حرف الباء بإصبعك","letter":"ب"}},
 {"type":"quiz","questions":[{"id":"b-q1","type":"truefalse","prompt":"كلمة «باب» تبدأ بحرف الباء","answer":true}]}
]}
```
