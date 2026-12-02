let ctx: AudioContext | null = null;
export let sfxEnabled = true;

export function setSfxEnabled(val: boolean) {
  sfxEnabled = val;
}

export function playSFX(type: "key" | "error" | "combo" | "pass") {
  if (!sfxEnabled || typeof window === "undefined") return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!ctx) ctx = new AudioCtx();
    if (ctx.state === "suspended") ctx.resume();
    const now = ctx.currentTime;
    if (type === "pass") {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const o = ctx!.createOscillator();
        const g = ctx!.createGain();
        o.connect(g); g.connect(ctx!.destination);
        o.type = "sine"; o.frequency.setValueAtTime(freq, now + idx * 0.09);
        g.gain.setValueAtTime(0.09, now + idx * 0.09);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.3);
        o.start(now + idx * 0.09); o.stop(now + idx * 0.09 + 0.32);
      });
      return;
    }
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    if (type === "key") {
      o.type = "triangle"; o.frequency.setValueAtTime(520, now); o.frequency.exponentialRampToValueAtTime(160, now + 0.035);
      g.gain.setValueAtTime(0.06, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      o.start(now); o.stop(now + 0.045);
    } else if (type === "error") {
      o.type = "sawtooth"; o.frequency.setValueAtTime(165, now); o.frequency.linearRampToValueAtTime(110, now + 0.09);
      g.gain.setValueAtTime(0.07, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      o.start(now); o.stop(now + 0.11);
    } else {
      o.type = "sine"; o.frequency.setValueAtTime(620, now); o.frequency.exponentialRampToValueAtTime(980, now + 0.12);
      g.gain.setValueAtTime(0.08, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      o.start(now); o.stop(now + 0.16);
    }
  } catch {}
}
