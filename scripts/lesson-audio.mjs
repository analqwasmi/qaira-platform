#!/usr/bin/env node
/**
 * Pre-generates narration MP3s for a lesson JSON and writes the `audio` URLs back into it.
 *
 *   node scripts/lesson-audio.mjs content/grade1-arabic-t1/u1-03-alif.json public/lessons/1-arabic/u1-03
 *
 * Every say-card and question prompt gets one clip (text = `say` ?? `text`/`prompt`).
 * Register: steps/questions with "dialect": "jo" use the Jordanian voice, everything else Fusha (MSA).
 * Clips are named by a hash of (voice + text), so re-running only generates what changed.
 *
 * Provider (env TTS_PROVIDER = gemini | elevenlabs | azure; default gemini):
 *   gemini:     GEMINI_API_KEY (Google AI Studio), GEMINI_TTS_MODEL (default gemini-3.8-flash-tts),
 *               GEMINI_VOICE (default Sulafat). Register is set by a style instruction. Needs ffmpeg (PCM -> MP3).
 *   elevenlabs: ELEVENLABS_API_KEY, ELEVENLABS_VOICE_FUSHA, ELEVENLABS_VOICE_JO (voice ids), model eleven_multilingual_v2
 *   azure:      AZURE_SPEECH_KEY, AZURE_SPEECH_REGION, AZURE_VOICE_FUSHA (default ar-SA-ZariyahNeural),
 *               AZURE_VOICE_JO (default ar-JO-SanaNeural), AZURE_VOICE_EN (default en-US-AnaNeural, English lessons)
 */
import { readFile, writeFile, mkdir, access } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import { geminiTts } from "./gemini-tts.mjs";

const [lessonPath, outDir] = process.argv.slice(2);
if (!lessonPath || !outDir) { console.error("usage: lesson-audio.mjs <lesson.json> <public/lessons/...dir>"); process.exit(1); }
const provider = process.env.TTS_PROVIDER ?? "gemini";
const publicBase = "/" + path.relative("public", outDir).split(path.sep).join("/");

const lesson = JSON.parse(await readFile(lessonPath, "utf8"));

/** Collect [object, text, register] for everything the player reads aloud. */
const items = [];
for (const s of lesson.steps) {
  const reg = s.dialect === "jo" ? "jo" : "fusha";
  if (s.type === "say") items.push([s, s.say ?? s.text, reg]);
  if (s.type === "anim") for (const sc of s.scenes) if (sc.say) items.push([sc, sc.say, sc.dialect === "jo" ? "jo" : "fusha"]);
  if (s.type === "lab") { items.push([s, s.say, "fusha"]); s.msgsAudio = {}; for (const [k, t] of Object.entries(s.msgs)) items.push([{ set: (u) => (s.msgsAudio[k] = u) }, t, "fusha"]); }
  const qs = s.type === "question" ? [s.q] : s.type === "quiz" ? s.questions : s.type === "video" ? s.stops.map((x) => x.q) : s.type === "anim" ? s.scenes.flatMap((x) => (x.stop ? [x.stop] : [])) : [];
  for (const q of qs) {
    items.push([q, q.say ?? q.prompt, q.dialect === "jo" ? "jo" : reg]);
    if (q.quran) continue; // Quran text is never read by the device voice
    // Tile clips so children who can't read yet hear each option (always Fusha: these are lesson words).
    if (q.type === "choice") for (const o of q.options) if (o.text) items.push([o, o.text, "fusha"]);
    if (q.type === "fill") { q.optionsAudio = q.options.map(() => null); q.options.forEach((t, i) => items.push([{ set: (u) => (q.optionsAudio[i] = u) }, t, "fusha"])); }
    if (q.type === "order") { q.itemsAudio = q.items.map(() => null); q.items.forEach((t, i) => items.push([{ set: (u) => (q.itemsAudio[i] = u) }, t, "fusha"])); }
    if (q.type === "match") {
      q.pairsAudio = q.pairs.map(() => [null, null]);
      q.pairs.forEach((pr, i) => pr.forEach((t, j) => { if (/\p{L}/u.test(t)) items.push([{ set: (u) => (q.pairsAudio[i][j] = u) }, t, "fusha"]); }));
    }
  }
}

// English lessons: every line in the English voice.
if (lesson.lang === "en") for (const it of items) it[2] = "en";

/** Isolated letters are read by their names, otherwise TTS engines mumble them. */
const LETTER = { "ا": "ألِف", "ى": "ألِفٌ مقصورة", "و": "واو", "ي": "ياء", "ب": "باء", "م": "ميم", "ل": "لام", "د": "دال", "ن": "نون", "ر": "راء", "س": "سين", "ف": "فاء", "ص": "صاد", "ق": "قاف", "ح": "حاء", "ز": "زاي", "ت": "تاء", "ة": "تاءٌ مربوطة", "ش": "شين", "ط": "طاء", "ج": "جيم", "ض": "ضاد", "ع": "عين", "ك": "كاف" };
const spoken = (t) => lesson.lang === "en" ? t.replace(/_{2,}/g, "…") : t.trim().split(/\s+/).every((c) => LETTER[c]) ? t.trim().split(/\s+/).map((c) => LETTER[c]).join("، ") : t.replace(/_{2,}/g, "…");

async function tts(text, reg) {
  text = spoken(text);
  if (provider === "gemini") return geminiTts(text, reg);
  if (provider === "elevenlabs") {
    const voice = reg === "jo" ? process.env.ELEVENLABS_VOICE_JO : process.env.ELEVENLABS_VOICE_FUSHA;
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_44100_128`, {
      method: "POST",
      headers: { "xi-api-key": process.env.ELEVENLABS_API_KEY, "content-type": "application/json" },
      body: JSON.stringify({ text, model_id: "eleven_multilingual_v2", language_code: reg === "en" ? "en" : "ar", voice_settings: { stability: 0.55, similarity_boost: 0.8, speed: 0.9 } }),
    });
    if (!r.ok) throw new Error(`elevenlabs ${r.status}: ${await r.text()}`);
    return Buffer.from(await r.arrayBuffer());
  }
  if (provider === "azure") {
    const voice = reg === "en" ? (process.env.AZURE_VOICE_EN ?? "en-US-AnaNeural") : reg === "jo" ? (process.env.AZURE_VOICE_JO ?? "ar-JO-SanaNeural") : (process.env.AZURE_VOICE_FUSHA ?? "ar-SA-ZariyahNeural");
    const lang = voice.slice(0, 5);
    const esc = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const ssml = `<speak version="1.0" xml:lang="${lang}"><voice name="${voice}"><prosody rate="-10%">${esc}</prosody></voice></speak>`;
    // Free F0 tier allows ~20 requests/minute: back off and retry on 429.
    let r;
    for (let attempt = 0; ; attempt++) {
      r = await fetch(`https://${process.env.AZURE_SPEECH_REGION}.tts.speech.microsoft.com/cognitiveservices/v1`, {
        method: "POST",
        headers: { "Ocp-Apim-Subscription-Key": process.env.AZURE_SPEECH_KEY, "Content-Type": "application/ssml+xml", "X-Microsoft-OutputFormat": "audio-24khz-96kbitrate-mono-mp3" },
        body: ssml,
      });
      if (r.status !== 429 || attempt >= 8) break;
      const wait = Number(r.headers.get("retry-after")) || 15;
      await new Promise((res) => setTimeout(res, wait * 1000));
    }
    if (!r.ok) throw new Error(`azure ${r.status}: ${await r.text()}`);
    return Buffer.from(await r.arrayBuffer());
  }
  throw new Error(`unknown TTS_PROVIDER ${provider}`);
}

await mkdir(outDir, { recursive: true });
let made = 0;
for (const [obj, text, reg] of items) {
  const name = createHash("sha1").update(`${provider}|${reg}|${text}`).digest("hex").slice(0, 12) + ".mp3";
  const file = path.join(outDir, name);
  try { await access(file); } catch { await writeFile(file, await tts(text, reg)); made++; }
  const url = `${publicBase}/${name}`;
  if (typeof obj.set === "function") obj.set(url); else obj.audio = url;
}
await writeFile(lessonPath, JSON.stringify(lesson, null, 1) + "\n");
console.log(`${items.length} clips (${made} new) -> ${outDir}`);
