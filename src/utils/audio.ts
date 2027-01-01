// Gentle Web Audio API ambient wedding chime & tanpura-inspired drone (plays only after user click)
class RoyalChimePlayer {
  private ctx: AudioContext | null = null;
  private gain: GainNode | null = null;
  private timer: number | null = null;
  private playing = false;

  public start(): boolean {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return false;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      if (this.playing) return true;

      const master = this.ctx.createGain();
      master.gain.setValueAtTime(0.001, this.ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.06, this.ctx.currentTime + 1.2);
      master.connect(this.ctx.destination);
      this.gain = master;

      // Soft Yaman-inspired pentatonic notes (Sa, Ga, Pa, Dha, Sa')
      const notes = [261.63, 329.63, 392.0, 440.0, 523.25, 392.0, 329.63];
      let step = 0;

      const playNote = () => {
        if (!this.ctx || !this.gain || !this.playing) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const noteGain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(notes[step % notes.length], now);
        noteGain.gain.setValueAtTime(0.001, now);
        noteGain.gain.exponentialRampToValueAtTime(0.35, now + 0.35);
        noteGain.gain.exponentialRampToValueAtTime(0.001, now + 2.4);
        osc.connect(noteGain);
        noteGain.connect(this.gain);
        osc.start(now);
        osc.stop(now + 2.5);
        step += 1;
      };

      this.playing = true;
      playNote();
      this.timer = window.setInterval(playNote, 2200);
      return true;
    } catch {
      return false;
    }
  }

  public stop(): void {
    this.playing = false;
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    if (this.gain && this.ctx) {
      try {
        this.gain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      } catch {
        // ignore
      }
    }
  }

  public isPlaying(): boolean {
    return this.playing;
  }
}

export const royalAudio = new RoyalChimePlayer();
