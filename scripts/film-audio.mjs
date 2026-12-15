/** Voices for lesson films («فيديو الدرس») and «من حياتنا العملية» films with Azure Speech, one mp3 per line.
 *
 *    azure_speech_key=… node scripts/film-audio.mjs grade4-math-t1/u1-01-place-value.json [more lesson files] [--force]
 *
 * Every character keeps one voice in every film (crew "a" = the lesson film's family and teacher, crew "b" = the
 * «من حياتنا العملية» cast). Children are read by a voice set a little higher. Files go to public/lessons/film/<id>.mp3
 * and public/lessons/life/<id>.mp3; then run scripts/content/life/apply.py and scripts/content/teach/apply.py so the
 * lessons point at them. Recorded human voices, once they arrive, simply replace these files.
 *
 *    npx tsx scripts/film-audio.mjs --all <lesson files>
 * also voices the rest of the lesson in Fusha: say pages, question prompts (with the films' stops and the quiz) and the
 * reading of every «read the number aloud» number, into public/lessons/voice/<hash of the text>.mp3; teach/apply.py links them. */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const KEY = process.env.azure_speech_key ?? process.env.AZURE_SPEECH_KEY;
const REGION = process.env.AZURE_SPEECH_REGION ?? "eastus";
const VOICES = {
  a: { teacher: ["ar-JO-SanaNeural", "0%"], dad: ["ar-JO-TaimNeural", "0%"], mom: ["ar-SY-AmanyNeural", "-2%"],
       boy: ["ar-LB-LaylaNeural", "+12%"], girl: ["ar-SY-AmanyNeural", "+22%"], seller: ["ar-SY-LaithNeural", "-6%"] },
  b: { teacher: ["ar-LB-RamiNeural", "0%"], dad: ["ar-SY-LaithNeural", "0%"], mom: ["ar-JO-SanaNeural", "-3%"],
       boy: ["ar-LB-LaylaNeural", "+16%"], girl: ["ar-JO-SanaNeural", "+24%"], seller: ["ar-JO-TaimNeural", "-8%"] },
  /* grades 5–8: teenagers and their family */
  c: { teacher: ["ar-LB-LaylaNeural", "0%"], dad: ["ar-SY-LaithNeural", "-2%"], mom: ["ar-SY-AmanyNeural", "-2%"],
       boy: ["ar-JO-TaimNeural", "+6%"], girl: ["ar-SA-ZariyahNeural", "+5%"], seller: ["ar-LB-RamiNeural", "-6%"] },
};
const NARRATOR = ["ar-JO-SanaNeural", "0%"];
/* grades 5–8 lesson films are documentaries told by one calm young narrator in Fusha */
const DOC_NARRATOR = ["ar-SA-HamedNeural", "0%"];
const FUSHA = ["ar-SA-ZariyahNeural", "0%"];
const hash = (t) => crypto.createHash("sha1").update(t, "utf8").digest("hex").slice(0, 14);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const clean = (s) => s.replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu, "").replace(/km²/g, "كيلومتر مربع").replace(/…/g, "، ").trim();

async function say(text, [voice, pitch], rate) {
  const ssml = `<speak version="1.0" xml:lang="ar-JO"><voice name="${voice}"><prosody pitch="${pitch}" rate="${rate}">${esc(clean(text))}</prosody></voice></speak>`;
  for (let attempt = 0; ; attempt++) {
    const r = await fetch(`https://${REGION}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: "POST",
      headers: { "Ocp-Apim-Subscription-Key": KEY, "Content-Type": "application/ssml+xml", "X-Microsoft-OutputFormat": "audio-24khz-96kbitrate-mono-mp3", "User-Agent": "qaira-film-audio" },
      body: ssml,
    });
    if (r.status === 429 && attempt < 6) { await new Promise((ok) => setTimeout(ok, 4000 * (attempt + 1))); continue; }
    if (!r.ok) throw new Error(`azure ${r.status}: ${await r.text()}`);
    return Buffer.from(await r.arrayBuffer());
  }
}

const args = process.argv.slice(2), force = args.includes("--force");
let made = 0, kept = 0;
for (const rel of args.filter((a) => !a.startsWith("--") && a.endsWith(".json") && !a.includes("/tmp") && !a.startsWith("/"))) {
  const lesson = JSON.parse(fs.readFileSync(path.join(ROOT, "content", rel), "utf8"));
  for (const st of lesson.steps) {
    if (st.type !== "film" && st.type !== "life") continue;
    const dir = path.join(ROOT, "public/lessons", st.type === "film" ? "film" : "life");
    fs.mkdirSync(dir, { recursive: true });
    const crew = st.crew === "b" || st.crew === "c" ? st.crew : "a";
    const doc = st.shots.some((x) => x.set === "studio");
    for (const sh of st.shots) {
      if (!sh.id || !sh.say) continue;
      const out = path.join(dir, `${sh.id}.mp3`);
      if (fs.existsSync(out) && !force) { kept++; continue; }
      const v = sh.who ? VOICES[crew][sh.who] : doc ? DOC_NARRATOR : NARRATOR;
      fs.writeFileSync(out, await say(sh.say, v, st.type === "film" ? "-6%" : "-3%"));
      made++;
    }
  }
}

/* --all: the rest of the lesson, in Fusha */
if (args.includes("--all")) {
  const { arWords } = await import("../src/lessons/voice/arnum.ts");
  const dir = path.join(ROOT, "public/lessons/voice");
  fs.mkdirSync(dir, { recursive: true });
  const one = async (key, text) => {
    const out = path.join(dir, `${hash(key)}.mp3`);
    if (fs.existsSync(out) && !force) { kept++; return; }
    fs.writeFileSync(out, await say(text.replace(/_{2,}/g, "، فراغ، "), FUSHA, "-4%")); made++;
  };
  const q = async (x) => {
    await one(x.say || x.prompt, x.say || x.prompt);
    if (x.type === "saynum") await one(`saynum:${x.n}`, arWords(x.n));
  };
  for (const rel of args.filter((a) => !a.startsWith("--") && a.endsWith(".json") && !a.startsWith("/"))) {
    const lesson = JSON.parse(fs.readFileSync(path.join(ROOT, "content", rel), "utf8"));
    for (const st of lesson.steps) {
      if (st.type === "say") await one(st.say || st.text, st.say || st.text);
      else if (st.type === "question") await q(st.q);
      else if (st.type === "quiz") for (const x of st.questions) await q(x);
      else if (st.type === "film" || st.type === "life") for (const sh of st.shots) if (sh.stop) await q(sh.stop);
    }
  }
}

/* --texts file.json: voice a list of Fusha texts (e.g. the games' fixed prompts) by the same hash naming */
const ti = args.indexOf("--texts");
if (ti >= 0) {
  const dir = path.join(ROOT, "public/lessons/voice"); fs.mkdirSync(dir, { recursive: true });
  for (const t of JSON.parse(fs.readFileSync(args[ti + 1], "utf8"))) {
    const out = path.join(dir, `${hash(t)}.mp3`);
    if (fs.existsSync(out) && !force) { kept++; continue; }
    fs.writeFileSync(out, await say(t, FUSHA, "-4%")); made++;
  }
}
console.log("made", made, "kept", kept);
