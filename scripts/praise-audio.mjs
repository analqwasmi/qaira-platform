#!/usr/bin/env node
/** Generates the shared Jordanian-dialect feedback clips used by the player for Arabic lessons:
 *  public/lessons/_shared/praise-1..6.mp3 and retry-1..4.mp3 (counts = PRAISE/RETRY in src/lessons/speak.ts).
 *  Same env as lesson-audio.mjs: GEMINI_API_KEY (default), or TTS_PROVIDER=azure with AZURE_SPEECH_KEY/REGION. */
import { writeFile, mkdir } from "node:fs/promises";
import { geminiTts } from "./gemini-tts.mjs";
const PRAISE = ["برافو عليك!", "يا سلام، شاطر!", "صح، يعطيك العافية!", "ممتاز، كمّل هيك!", "والله إنك بطل!", "أحسنت، جواب صح!"];
const RETRY = ["قرّبت! جرّب كمان مرة.", "ولا يهمك، حاول مرة ثانية.", "مش هاي، فكّر شوي وجرّب.", "يلّا، جرّب مرة كمان!"];
const voice = process.env.AZURE_VOICE_JO ?? "ar-JO-SanaNeural";
async function say(text) {
  if ((process.env.TTS_PROVIDER ?? "gemini") === "gemini") return geminiTts(text, "jo");
  const ssml = `<speak version="1.0" xml:lang="ar-JO"><voice name="${voice}"><prosody rate="-5%">${text}</prosody></voice></speak>`;
  const r = await fetch(`https://${process.env.AZURE_SPEECH_REGION}.tts.speech.microsoft.com/cognitiveservices/v1`, {
    method: "POST",
    headers: { "Ocp-Apim-Subscription-Key": process.env.AZURE_SPEECH_KEY, "Content-Type": "application/ssml+xml", "X-Microsoft-OutputFormat": "audio-24khz-96kbitrate-mono-mp3" },
    body: ssml,
  });
  if (!r.ok) throw new Error(`azure ${r.status}: ${await r.text()}`);
  return Buffer.from(await r.arrayBuffer());
}
await mkdir("public/lessons/_shared", { recursive: true });
for (const [i, t] of PRAISE.entries()) await writeFile(`public/lessons/_shared/praise-${i + 1}.mp3`, await say(t));
for (const [i, t] of RETRY.entries()) await writeFile(`public/lessons/_shared/retry-${i + 1}.mp3`, await say(t));
console.log(`${PRAISE.length} praise + ${RETRY.length} retry clips`);
