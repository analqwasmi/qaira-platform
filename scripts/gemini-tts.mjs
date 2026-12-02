/** Gemini text-to-speech (Google AI Studio key) -> MP3 buffer. Used by lesson-audio.mjs and praise-audio.mjs. */
import { spawnSync } from "node:child_process";

/** Gemini 3.x TTS speaks any plain-text instruction aloud, so the register goes in a bracketed direction tag. */
const STYLE = {
  fusha: "[Modern Standard Arabic (Fusha) with correct harakat and precise, clear articulation; warm female teacher reading slowly to a six-year-old]",
  jo: "[Natural Jordanian Ammani Arabic dialect; warm, excited female teacher cheering on a six-year-old]",
};

export async function geminiTts(text, reg) {
  const model = process.env.GEMINI_TTS_MODEL ?? "gemini-3.8-flash-tts";
  const body = {
    contents: [{ parts: [{ text: `${STYLE[reg] ?? STYLE.fusha} ${text}` }] }],
    generationConfig: {
      responseModalities: ["AUDIO"],
      speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: process.env.GEMINI_VOICE ?? "Sulafat" } } },
    },
  };
  for (let attempt = 0; ; attempt++) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "x-goog-api-key": process.env.GEMINI_API_KEY ?? process.env.gemeni_key ?? process.env.GEMINI_KEY, "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    if (r.status === 429 && attempt < 5) { await new Promise((ok) => setTimeout(ok, 15000 * (attempt + 1))); continue; }
    if (!r.ok) throw new Error(`gemini ${r.status}: ${await r.text()}`);
    const j = await r.json();
    const b64 = j.candidates?.[0]?.content?.parts?.find((p) => p.inlineData)?.inlineData?.data;
    if (!b64) throw new Error(`gemini: no audio in response ${JSON.stringify(j).slice(0, 300)}`);
    // 24 kHz, 16-bit, mono little-endian PCM -> MP3
    const ff = spawnSync("ffmpeg", ["-loglevel", "error", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", "pipe:0", "-codec:a", "libmp3lame", "-b:a", "96k", "-f", "mp3", "pipe:1"],
      { input: Buffer.from(b64, "base64"), maxBuffer: 64 * 1024 * 1024 });
    if (ff.status !== 0) throw new Error(`ffmpeg: ${ff.stderr}`);
    return ff.stdout;
  }
}
