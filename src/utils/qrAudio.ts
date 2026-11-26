type SoundCue = 'scan' | 'success' | 'error';

interface ToneSegment {
  freq: number;
  durationSec: number;
  gain: number;
  gapAfterSec?: number;
}

function encodeWavDataUri(segments: ToneSegment[], sampleRate = 22050): string {
  const totalSamples = segments.reduce((sum, seg) => {
    const toneSamples = Math.floor(seg.durationSec * sampleRate);
    const gapSamples = Math.floor((seg.gapAfterSec ?? 0) * sampleRate);
    return sum + toneSamples + gapSamples;
  }, 0);

  const buffer = new ArrayBuffer(44 + totalSamples * 2);
  const view = new DataView(buffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i += 1) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + totalSamples * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // Mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, totalSamples * 2, true);

  let sampleOffset = 44;
  for (const seg of segments) {
    const toneSamples = Math.floor(seg.durationSec * sampleRate);
    const gapSamples = Math.floor((seg.gapAfterSec ?? 0) * sampleRate);

    for (let i = 0; i < toneSamples; i += 1) {
      const t = i / sampleRate;
      const attack = Math.min(1, i / (sampleRate * 0.012));
      const release = Math.min(1, (toneSamples - i) / (sampleRate * 0.035));
      const envelope = attack * release;
      const sample =
        Math.sin(2 * Math.PI * seg.freq * t) * seg.gain * envelope;
      const clamped = Math.max(-1, Math.min(1, sample));
      view.setInt16(sampleOffset, clamped * 0x7fff, true);
      sampleOffset += 2;
    }

    for (let g = 0; g < gapSamples; g += 1) {
      view.setInt16(sampleOffset, 0, true);
      sampleOffset += 2;
    }
  }

  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return `data:audio/wav;base64,${btoa(binary)}`;
}

class QrSoundPlayer {
  private clips: Partial<Record<SoundCue, HTMLAudioElement>> = {};
  private initialized = false;

  private ensureInitialized() {
    if (this.initialized || typeof window === 'undefined' || typeof Audio === 'undefined') {
      return;
    }
    this.initialized = true;

    const scanUri = encodeWavDataUri([
      { freq: 880, durationSec: 0.06, gain: 0.14 },
    ]);

    const successUri = encodeWavDataUri([
      { freq: 1046.5, durationSec: 0.09, gain: 0.25, gapAfterSec: 0.025 },
      { freq: 1318.51, durationSec: 0.18, gain: 0.28 },
    ]);

    const errorUri = encodeWavDataUri([
      { freq: 349.23, durationSec: 0.11, gain: 0.24, gapAfterSec: 0.05 },
      { freq: 277.18, durationSec: 0.16, gain: 0.22 },
    ]);

    this.clips = {
      scan: new Audio(scanUri),
      success: new Audio(successUri),
      error: new Audio(errorUri),
    };

    Object.values(this.clips).forEach((audio) => {
      if (audio) {
        audio.preload = 'auto';
        audio.volume = 0.65;
      }
    });
  }

  unlockFromUserGesture() {
    this.ensureInitialized();
  }

  play(cue: SoundCue, muted: boolean) {
    if (muted) return;
    this.ensureInitialized();
    const audio = this.clips[cue];
    if (!audio) return;

    try {
      audio.currentTime = 0;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Ignore browser autoplay rejection gracefully
        });
      }
    } catch {
      // Ignore audio errors on restricted environments
    }
  }
}

export const qrSoundPlayer = new QrSoundPlayer();
