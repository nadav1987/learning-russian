class AudioService {
  constructor() {
    this.audioContext = null;
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      console.warn('AudioContext not supported');
    }
    this.currentAudio = null;
    this.sequenceId = 0;
  }

  unlock() {
    if (this.audioContext && this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }
  }

  play(text, lang = 'ru') {
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
    }
    
    return new Promise((resolve) => {
      const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${lang}&q=${encodeURIComponent(text)}`;
      this.currentAudio = new Audio(url);
      this.currentAudio.onended = resolve;
      this.currentAudio.onerror = resolve;
      this.currentAudio.play().catch(e => {
        console.error('Audio play failed:', e);
        resolve();
      });
    });
  }

  playSuccess() {
    if (!this.audioContext) return;
    
    // Resume context if suspended
    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }

    // A cheerful major arpeggio (C5, E5, G5, C6) for positive reinforcement
    const playNote = (freq, startTime, duration) => {
      const osc = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);
      
      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(0.15, startTime + 0.05);
      gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
      
      osc.connect(gainNode);
      gainNode.connect(this.audioContext.destination);
      
      osc.start(startTime);
      osc.stop(startTime + duration);
    };

    const now = this.audioContext.currentTime;
    playNote(523.25, now, 0.2);       // C5
    playNote(659.25, now + 0.1, 0.2); // E5
    playNote(783.99, now + 0.2, 0.2); // G5
    playNote(1046.50, now + 0.3, 0.4); // C6
  }
}

export const audio = new AudioService();
