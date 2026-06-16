class AmbientAudioService {
  constructor() {
    this.audioContext = null;
    this.isPlaying = false;
    this.gainNode = null;
    this.noiseSource = null;
  }

  init() {
    if (this.audioContext) return;
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      console.warn('AudioContext not supported for ambient');
    }
  }

  start() {
    this.init();
    if (!this.audioContext || this.isPlaying) return;

    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }

    // Create a robust procedural stream sound using white noise and a lowpass filter
    const bufferSize = this.audioContext.sampleRate * 2; // 2 seconds of noise
    const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
    const data = buffer.getChannelData(0);
    
    // Generate white noise
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    this.noiseSource = this.audioContext.createBufferSource();
    this.noiseSource.buffer = buffer;
    this.noiseSource.loop = true;

    // Filter to sound like a flowing stream / wind
    const filter = this.audioContext.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 400; // Low frequency for water rumble
    filter.Q.value = 0.5;

    // Master volume for ambient
    this.gainNode = this.audioContext.createGain();
    this.gainNode.gain.value = 0; // Start silent, fade in

    this.noiseSource.connect(filter);
    filter.connect(this.gainNode);
    this.gainNode.connect(this.audioContext.destination);

    this.noiseSource.start();
    this.isPlaying = true;
    
    // Fade in to normal volume (0.15 is pleasant background)
    this.gainNode.gain.setTargetAtTime(0.15, this.audioContext.currentTime, 1.0);
  }

  setDucking(isDucking) {
    if (!this.gainNode || !this.audioContext) return;
    
    // Duck down to 0.03 when an encounter starts, back up to 0.15 when walking
    const targetVolume = isDucking ? 0.03 : 0.15;
    this.gainNode.gain.setTargetAtTime(targetVolume, this.audioContext.currentTime, 0.5);
  }

  stop() {
    if (this.noiseSource) {
      this.noiseSource.stop();
      this.noiseSource.disconnect();
      this.noiseSource = null;
    }
    if (this.gainNode) {
      this.gainNode.disconnect();
      this.gainNode = null;
    }
    this.isPlaying = false;
  }
}

export const ambientAudio = new AmbientAudioService();
