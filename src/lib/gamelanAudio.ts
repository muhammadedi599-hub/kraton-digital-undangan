// Supports custom MP3 playback or a gentle Slendro pentatonic Web Audio fallback
// so audio works reliably offline in Fase 1A without third-party hotlinks.
const SLENDRO_FREQUENCIES = [261.63, 293.66, 349.23, 392.0, 440.0, 523.25];
const MELODY_PATTERN = [0, 2, 3, 5, 3, 2, 1, 0, 3, 4, 5, 3, 2, 0];

export class GamelanAudioController {
  private audioEl: HTMLAudioElement | null = null;
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private intervalId: number | null = null;
  private step = 0;
  private playing = false;
  private src?: string;

  constructor(src?: string) {
    this.src = src?.trim() || undefined;
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  public async start(): Promise<boolean> {
    if (this.playing) return true;

    if (this.src) {
      try {
        if (!this.audioEl) {
          this.audioEl = new Audio(this.src);
          this.audioEl.loop = true;
          this.audioEl.volume = 0.35;
        }
        await this.audioEl.play();
        this.playing = true;
        return true;
      } catch {
        return false;
      }
    }

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return false;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
      }

      if (this.ctx.state === "suspended") {
        await this.ctx.resume();
      }

      const now = this.ctx.currentTime;
      this.masterGain?.gain.cancelScheduledValues(now);
      this.masterGain?.gain.linearRampToValueAtTime(0.14, now + 1.4);

      this.playing = true;
      this.playNote();
      this.intervalId = window.setInterval(() => {
        this.playNote();
      }, 1650);
      return true;
    } catch {
      return false;
    }
  }

  public pause(): void {
    this.playing = false;

    if (this.audioEl) {
      this.audioEl.pause();
    }

    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.4);
    }
  }

  public destroy(): void {
    this.pause();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.audioEl = null;
  }

  private playNote(): void {
    if (!this.ctx || !this.masterGain || !this.playing) return;

    const now = this.ctx.currentTime;
    const freq =
      SLENDRO_FREQUENCIES[MELODY_PATTERN[this.step % MELODY_PATTERN.length]];
    const isGongBeat = this.step % 7 === 0;
    this.step += 1;

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    // Subtle metallic bronze partial typical of Javanese gender/saron
    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(freq * 2.01, now);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.18, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(0.55, now + 0.04);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

    osc.connect(env);
    overtone.connect(overtoneGain);
    overtoneGain.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 2.5);
    overtone.stop(now + 2.5);

    if (isGongBeat) {
      const gong = this.ctx.createOscillator();
      const gongEnv = this.ctx.createGain();
      gong.type = "sine";
      gong.frequency.setValueAtTime(130.81, now);
      gongEnv.gain.setValueAtTime(0.0001, now);
      gongEnv.gain.exponentialRampToValueAtTime(0.4, now + 0.12);
      gongEnv.gain.exponentialRampToValueAtTime(0.0001, now + 4.0);
      gong.connect(gongEnv);
      gongEnv.connect(this.masterGain);
      gong.start(now);
      gong.stop(now + 4.1);
    }
  }
}
