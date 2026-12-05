// A gentle generative ambience built with the Web Audio API: a tanpura-style drone,
// a slow pentatonic (Mohanam) melody and an occasional temple bell. No audio files needed.

const SA = 146.83; // D3
const MOHANAM = [0, 2, 4, 7, 9, 12, 14, 16]; // semitone offsets: Sa Ri Ga Pa Dha Sa' Ri' Ga'
const semi = (n) => SA * Math.pow(2, n / 12);

export function createAmbientMusic(ctx, destination) {
  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(destination);

  // Soft feedback-delay "hall" for space.
  const delay = ctx.createDelay(2);
  delay.delayTime.value = 0.42;
  const fb = ctx.createGain();
  fb.gain.value = 0.32;
  const wet = ctx.createGain();
  wet.gain.value = 0.35;
  const tone = ctx.createBiquadFilter();
  tone.type = 'lowpass';
  tone.frequency.value = 2200;
  delay.connect(fb).connect(tone).connect(delay);
  delay.connect(wet).connect(master);

  const bus = ctx.createGain();
  bus.connect(master);
  bus.connect(delay);

  const timers = new Set();
  let stopped = false;
  const later = (fn, ms) => {
    const id = setTimeout(() => { timers.delete(id); if (!stopped) fn(); }, ms);
    timers.add(id);
  };

  function pluck(freq, when, { gain = 0.08, decay = 3.2, bright = 6 } = {}) {
    const g = ctx.createGain();
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(freq * bright, when);
    lp.frequency.exponentialRampToValueAtTime(freq * 1.5, when + decay);
    g.gain.setValueAtTime(0, when);
    g.gain.linearRampToValueAtTime(gain, when + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, when + decay);
    lp.connect(g).connect(bus);
    for (const [mult, type, det] of [[1, 'sawtooth', 0], [1, 'triangle', 6], [2, 'sine', -4]]) {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.value = freq * mult;
      o.detune.value = det;
      o.connect(lp);
      o.start(when);
      o.stop(when + decay + 0.1);
    }
  }

  function flute(freq, when, dur) {
    const o = ctx.createOscillator();
    const vib = ctx.createOscillator();
    const vibGain = ctx.createGain();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.value = freq;
    vib.frequency.value = 5.2;
    vibGain.gain.value = freq * 0.006;
    vib.connect(vibGain).connect(o.frequency);
    g.gain.setValueAtTime(0, when);
    g.gain.linearRampToValueAtTime(0.05, when + 0.35);
    g.gain.setValueAtTime(0.05, when + dur * 0.6);
    g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    o.connect(g).connect(bus);
    o.start(when); vib.start(when);
    o.stop(when + dur + 0.1); vib.stop(when + dur + 0.1);
  }

  function bell(when) {
    const base = semi(24 + 7);
    for (const [ratio, gain, decay] of [[1, 0.03, 5], [2.76, 0.015, 3], [5.4, 0.008, 2], [8.9, 0.004, 1.2]]) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.value = base * ratio;
      g.gain.setValueAtTime(0, when);
      g.gain.linearRampToValueAtTime(gain, when + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, when + decay);
      o.connect(g).connect(bus);
      o.start(when);
      o.stop(when + decay + 0.1);
    }
  }

  // Tanpura cycle: Pa  Sa' Sa' Sa (low)
  const tanpura = [semi(-5), semi(0), semi(0), semi(-12)];
  let step = 0;
  function droneLoop() {
    pluck(tanpura[step % 4], ctx.currentTime + 0.05, { gain: 0.07, decay: 4.2 });
    step += 1;
    later(droneLoop, step % 4 === 0 ? 1600 : 1150);
  }

  let melodyIndex = 3;
  function melodyLoop() {
    const move = [-2, -1, 1, 2, 0, 1, -1][Math.floor(Math.random() * 7)];
    melodyIndex = Math.max(0, Math.min(MOHANAM.length - 1, melodyIndex + move));
    const dur = [1.8, 2.4, 3.2][Math.floor(Math.random() * 3)];
    flute(semi(MOHANAM[melodyIndex] + 12), ctx.currentTime + 0.05, dur);
    later(melodyLoop, (dur + Math.random() * 1.6) * 1000);
  }

  function bellLoop() {
    bell(ctx.currentTime + 0.05);
    later(bellLoop, 14000 + Math.random() * 9000);
  }

  return {
    start(volume = 0.5) {
      stopped = false;
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(volume, now + 2.5);
      droneLoop();
      later(melodyLoop, 3500);
      later(bellLoop, 1200);
    },
    fadeTo(volume, seconds = 1) {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(volume, now + seconds);
    },
    stop() {
      stopped = true;
      timers.forEach(clearTimeout);
      timers.clear();
      this.fadeTo(0, 0.6);
    },
  };
}
