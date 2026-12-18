// Subtle synthesized UI sounds via Web Audio — no external files.
// Respect a mute preference persisted in localStorage.
let ctx: AudioContext | null = null;

const MUTE_KEY = "atrip_sound_muted";

export const isSoundMuted = (): boolean => {
  try {
    return localStorage.getItem(MUTE_KEY) === "1";
  } catch {
    return false;
  }
};

export const setSoundMuted = (muted: boolean): void => {
  try {
    localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
  } catch {
    /* private mode — session-only mute */
  }
};

export type SoundName =
  | "click"
  | "open"
  | "close"
  | "chime"
  | "whoosh"
  | "sparkle"
  | "ping"
  | "blip";

const tone = (
  audio: AudioContext,
  at: number,
  freqFrom: number,
  freqTo: number,
  duration: number,
  volume: number,
  type: OscillatorType,
) => {
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freqFrom, at);
  osc.frequency.exponentialRampToValueAtTime(Math.max(freqTo, 1), at + duration);
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(volume, at + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
  osc.connect(gain).connect(audio.destination);
  osc.start(at);
  osc.stop(at + duration + 0.02);
};

const noiseWhoosh = (audio: AudioContext, at: number, duration = 0.35, volume = 0.012) => {
  const len = Math.floor(audio.sampleRate * duration);
  const buffer = audio.createBuffer(1, len, audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  }
  const src = audio.createBufferSource();
  src.buffer = buffer;
  const filter = audio.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(300, at);
  filter.frequency.exponentialRampToValueAtTime(2400, at + duration);
  const gain = audio.createGain();
  gain.gain.setValueAtTime(volume, at);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
  src.connect(filter).connect(gain).connect(audio.destination);
  src.start(at);
};

export const playSound = (name: SoundName): void => {
  if (isSoundMuted()) return;
  try {
    ctx ??= new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    if (ctx.state === "suspended") void ctx.resume();
    const now = ctx.currentTime;
    switch (name) {
      case "click":
        tone(ctx, now, 620, 880, 0.07, 0.022, "sine");
        break;
      case "open":
        tone(ctx, now, 420, 700, 0.11, 0.02, "sine");
        break;
      case "close":
        tone(ctx, now, 600, 340, 0.1, 0.016, "sine");
        break;
      case "chime":
        tone(ctx, now, 880, 880, 0.16, 0.018, "triangle");
        tone(ctx, now + 0.07, 1318, 1318, 0.2, 0.014, "triangle");
        break;
      case "whoosh":
        noiseWhoosh(ctx, now);
        break;
      case "sparkle":
        tone(ctx, now, 1760, 2637, 0.14, 0.012, "sine");
        tone(ctx, now + 0.05, 2637, 3520, 0.18, 0.009, "sine");
        break;
      case "ping":
        tone(ctx, now, 1046, 1046, 0.18, 0.016, "sine");
        tone(ctx, now + 0.02, 1568, 1568, 0.14, 0.01, "sine");
        break;
      case "blip":
        tone(ctx, now, 300, 500, 0.05, 0.014, "square");
        break;
    }
  } catch {
    /* audio unsupported — stay silent */
  }
};
