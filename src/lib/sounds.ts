// Subtle synthesized UI sounds via Web Audio — no external files.
// Two independent volume channels (ambient / interaction), persisted in localStorage.
let ctx: AudioContext | null = null;

const KEY = "atrip_audio_prefs";

type AudioPrefs = { ambient: number; interaction: number; muted: boolean };

const DEFAULTS: AudioPrefs = { ambient: 0.5, interaction: 0.7, muted: false };

let prefs: AudioPrefs = (() => {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...DEFAULTS, ...JSON.parse(raw) };
  } catch { /* ignore */ }
  return { ...DEFAULTS };
})();

const persist = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(prefs));
  } catch { /* private mode */ }
};

export const getVolumes = (): AudioPrefs => ({ ...prefs });
export const setAmbientVolume = (v: number) => { prefs.ambient = Math.min(1, Math.max(0, v)); persist(); };
export const setInteractionVolume = (v: number) => { prefs.interaction = Math.min(1, Math.max(0, v)); persist(); };
export const setSoundMuted = (m: boolean) => { prefs.muted = m; persist(); };
export const isSoundMuted = () => prefs.muted;

export type SoundName =
  | "click" | "open" | "close" | "chime"      // interaction
  | "whoosh" | "sparkle" | "ping" | "tap";    // ambient / soft feedback

const AMBIENT: SoundName[] = ["whoosh", "sparkle"];

type ToneSpec = {
  freqFrom: number;
  freqTo: number;
  duration: number;
  volume: number;
  type: OscillatorType;
  delay?: number;
};

// Soft, low-pitched palette — no harsh beeps.
const TONES: Record<SoundName, ToneSpec[]> = {
  click: [{ freqFrom: 440, freqTo: 560, duration: 0.09, volume: 0.05, type: "sine" }],
  open: [{ freqFrom: 320, freqTo: 480, duration: 0.14, volume: 0.045, type: "sine" }],
  close: [{ freqFrom: 480, freqTo: 300, duration: 0.13, volume: 0.04, type: "sine" }],
  chime: [
    { freqFrom: 660, freqTo: 660, duration: 0.18, volume: 0.04, type: "triangle" },
    { freqFrom: 990, freqTo: 990, duration: 0.22, volume: 0.028, type: "triangle", delay: 0.08 },
  ],
  ping: [
    { freqFrom: 880, freqTo: 880, duration: 0.2, volume: 0.04, type: "sine" },
    { freqFrom: 1320, freqTo: 1320, duration: 0.16, volume: 0.022, type: "sine", delay: 0.02 },
  ],
  tap: [{ freqFrom: 220, freqTo: 180, duration: 0.06, volume: 0.06, type: "sine" }],
  sparkle: [
    { freqFrom: 1568, freqTo: 2093, duration: 0.16, volume: 0.025, type: "sine" },
    { freqFrom: 2093, freqTo: 2637, duration: 0.2, volume: 0.018, type: "sine", delay: 0.06 },
  ],
  whoosh: [],
};

const playTone = (audio: AudioContext, at: number, s: ToneSpec, vol: number) => {
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = s.type;
  osc.frequency.setValueAtTime(s.freqFrom, at);
  osc.frequency.exponentialRampToValueAtTime(Math.max(s.freqTo, 1), at + s.duration);
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(s.volume * vol, at + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + s.duration);
  osc.connect(gain).connect(audio.destination);
  osc.start(at + (s.delay ?? 0));
  osc.stop(at + (s.delay ?? 0) + s.duration + 0.02);
};

const playNoise = (audio: AudioContext, at: number, duration: number, volume: number) => {
  const len = Math.floor(audio.sampleRate * duration);
  const buffer = audio.createBuffer(1, len, audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = audio.createBufferSource();
  src.buffer = buffer;
  const filter = audio.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(400, at);
  filter.frequency.exponentialRampToValueAtTime(1600, at + duration);
  const gain = audio.createGain();
  gain.gain.setValueAtTime(volume, at);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
  src.connect(filter).connect(gain).connect(audio.destination);
  src.start(at);
};

export const playSound = (name: SoundName): void => {
  if (prefs.muted) return;
  const vol = (AMBIENT.includes(name) ? prefs.ambient : prefs.interaction) * 0.9;
  if (vol <= 0.001) return;
  try {
    ctx ??= new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    if (ctx.state === "suspended") void ctx.resume();
    const now = ctx.currentTime;
    if (name === "whoosh") {
      playNoise(ctx, now, 0.5, 0.03 * vol);
      return;
    }
    for (const spec of TONES[name]) playTone(ctx, now, spec, vol);
  } catch { /* audio unsupported — stay silent */ }
};

// Female-voice speech synthesis for destination/category names on hover.
let cachedVoice: SpeechSynthesisVoice | null = null;

const FEMALE_HINTS = [
  "samantha", "karen", "mónica", "monica", "paulina", "amelie", "audrey",
  "google español", "google castellano", "helena", "laura", "zira", "eva",
  "female", "mujer", "yuna", "kyoko", "ting-ting", "veena", "fiona",
];

const pickVoice = (lang: string): SpeechSynthesisVoice | null => {
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  const base = lang.slice(0, 2).toLowerCase();
  const matching = voices.filter((v) => v.lang.toLowerCase().startsWith(base));
  const pool = matching.length ? matching : voices;
  const female = pool.find((v) => FEMALE_HINTS.some((h) => v.name.toLowerCase().includes(h)));
  return female ?? pool[0] ?? null;
};

export const speakName = (text: string, lang: string = "es"): void => {
  if (prefs.muted || prefs.interaction <= 0.001) return;
  try {
    const synth = window.speechSynthesis;
    if (!synth) return;
    synth.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    cachedVoice ??= pickVoice(lang);
    if (cachedVoice) utter.voice = cachedVoice;
    utter.lang = lang;
    utter.pitch = 1.35;  // brighter pitch → clearly feminine
    utter.rate = 0.92;   // slow, calm
    utter.volume = Math.min(1, prefs.interaction) * 0.75;
    synth.speak(utter);
  } catch { /* speech unsupported */ }
};
