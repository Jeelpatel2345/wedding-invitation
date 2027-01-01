// Wedding background song player using the local Aaj Sajeya MP3 track
class WeddingAudioPlayer {
  private audio: HTMLAudioElement | null = null;
  private playing = false;

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.audio) {
      const el = new Audio('/audio/aaj-sajeya.mp3');
      el.loop = true;
      el.preload = 'auto';
      el.volume = 0.55;
      this.audio = el;
    }
    return this.audio;
  }

  public async start(): Promise<boolean> {
    const el = this.ensureAudio();
    if (!el) return false;
    try {
      await el.play();
      this.playing = true;
      return true;
    } catch {
      this.playing = false;
      return false;
    }
  }

  public stop(): void {
    if (this.audio) {
      this.audio.pause();
    }
    this.playing = false;
  }

  public isPlaying(): boolean {
    return this.playing;
  }
}

export const royalAudio = new WeddingAudioPlayer();
