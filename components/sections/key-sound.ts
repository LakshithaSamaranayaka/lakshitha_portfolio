let audioCtx: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioContextCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioContextCtor) return null;

  if (!audioCtx) {
    audioCtx = new AudioContextCtor();
  }
  if (audioCtx.state === "suspended") {
    void audioCtx.resume();
  }
  return audioCtx;
}

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
    return noiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 0.08);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBuffer = buffer;
  return buffer;
}

/**
 * Soft tactile hover tick (subtle, non-fatiguing).
 */
export function playKeyHoverSound(pitchMultiplier = 1, volume = 0.08) {
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== "running") return;

  const now = ctx.currentTime;

  // 1. Crisp switch transient
  const noise = ctx.createBufferSource();
  noise.buffer = getNoiseBuffer(ctx);

  const bandpass = ctx.createBiquadFilter();
  bandpass.type = "bandpass";
  bandpass.frequency.setValueAtTime(2400 * pitchMultiplier, now);
  bandpass.Q.setValueAtTime(2.2, now);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.0001, now);
  noiseGain.gain.linearRampToValueAtTime(volume, now + 0.002);
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

  noise.connect(bandpass);
  bandpass.connect(noiseGain);
  noiseGain.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 0.026);

  // 2. Subtle muted body tap
  const osc = ctx.createOscillator();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(340 * pitchMultiplier, now);
  osc.frequency.exponentialRampToValueAtTime(125 * pitchMultiplier, now + 0.028);

  const oscGain = ctx.createGain();
  oscGain.gain.setValueAtTime(0.0001, now);
  oscGain.gain.linearRampToValueAtTime(volume * 0.7, now + 0.002);
  oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);

  osc.connect(oscGain);
  oscGain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.036);
}

/**
 * Deeper premium key-press "thock" for clicks/selection.
 */
export function playKeyPressSound(pitchMultiplier = 1, volume = 0.22) {
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== "running") return;

  const now = ctx.currentTime;

  // Stem clack
  const noise = ctx.createBufferSource();
  noise.buffer = getNoiseBuffer(ctx);

  const highpass = ctx.createBiquadFilter();
  highpass.type = "bandpass";
  highpass.frequency.setValueAtTime(1950 * pitchMultiplier, now);
  highpass.Q.setValueAtTime(1.4, now);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.0001, now);
  noiseGain.gain.linearRampToValueAtTime(volume * 0.65, now + 0.003);
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

  noise.connect(highpass);
  highpass.connect(noiseGain);
  noiseGain.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 0.05);

  // Deep case thock
  const osc = ctx.createOscillator();
  osc.type = "sine";
  osc.frequency.setValueAtTime(230 * pitchMultiplier, now);
  osc.frequency.exponentialRampToValueAtTime(68 * pitchMultiplier, now + 0.065);

  const oscGain = ctx.createGain();
  oscGain.gain.setValueAtTime(0.0001, now);
  oscGain.gain.linearRampToValueAtTime(volume, now + 0.003);
  oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);

  osc.connect(oscGain);
  oscGain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.08);
}