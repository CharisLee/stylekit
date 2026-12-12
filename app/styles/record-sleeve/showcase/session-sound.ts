// Four bars, 80 bpm. The same pitches drive the printed score and the sound.
const beat = 0.75;
const parts = ["horn", "bass", "brush"] as const;
export type Part = (typeof parts)[number];
export type Mix = Part | "trio";

export function playStudy(phrase: readonly number[], mix: Mix, onEnd: () => void) {
  const context = new AudioContext();
  const start = context.currentTime + 0.06;
  const channels = { horn: context.createGain(), bass: context.createGain(), brush: context.createGain() };
  for (const part of parts) {
    channels[part].gain.value = mix === "trio" || mix === part ? 1 : 0;
    channels[part].connect(context.destination);
  }

  function tone(part: "horn" | "bass", midi: number, at: number, duration: number) {
    const osc = context.createOscillator();
    const volume = context.createGain();
    const bass = part === "bass";
    const frequency = 440 * 2 ** ((midi - 69) / 12);
    osc.type = bass ? "sine" : "triangle";
    osc.frequency.setValueAtTime(frequency * (bass ? 1.04 : 0.986), at);
    osc.frequency.exponentialRampToValueAtTime(frequency, at + 0.04);
    volume.gain.setValueAtTime(0, at);
    volume.gain.linearRampToValueAtTime(bass ? 0.23 : 0.08, at + (bass ? 0.012 : 0.06));
    volume.gain.exponentialRampToValueAtTime(0.0001, at + duration);
    osc.connect(volume).connect(channels[part]);
    osc.start(at);
    osc.stop(at + duration);
    return osc;
  }

  const noise = context.createBuffer(1, Math.floor(context.sampleRate * 0.24), context.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = (2 * Math.random() - 1) * (1 - i / samples.length) ** 4;
  const brush = context.createBiquadFilter();
  brush.type = "bandpass";
  brush.frequency.value = 3300;
  brush.connect(channels.brush);
  const bass = [38, 45, 48, 49, 43, 50, 43, 47, 36, 43, 47, 38, 41, 40, 38, 33];
  for (let i = 0; i < 16; i++) {
    const at = start + beat * i;
    const pluck = tone("bass", bass[i], at, beat);
    if (i === 15) pluck.onended = onEnd;
    const hit = context.createBufferSource();
    const velocity = context.createGain();
    velocity.gain.value = i % 2 ? 0.11 : 0.045;
    hit.buffer = noise;
    hit.connect(velocity).connect(brush);
    hit.start(at + (i % 2 ? 0.012 : 0));
    if (phrase[i]) tone("horn", phrase[i], at + (i % 2 ? 0.12 : 0), beat * 0.8);
  }

  return {
    setMix(next: Mix) {
      for (const part of parts) {
        channels[part].gain.setTargetAtTime(next === "trio" || next === part ? 1 : 0, context.currentTime, 0.012);
      }
    },
    stop() {
      void context.close();
    },
  };
}
