/**
 * Audio processing utilities for Gemini Live API
 * 16kHz PCM little-endian for input
 * 24kHz PCM little-endian for output
 */

// Resample Float32Array audio buffer from browser input rate (e.g. 48kHz/44.1kHz) to 16kHz
export function resampleFloat32(
  input: Float32Array,
  inputSampleRate: number,
  targetSampleRate = 16000
): Float32Array {
  if (!inputSampleRate || inputSampleRate === targetSampleRate || input.length === 0) {
    return input;
  }
  const ratio = inputSampleRate / targetSampleRate;
  const outputLength = Math.max(1, Math.round(input.length / ratio));
  const output = new Float32Array(outputLength);

  for (let i = 0; i < outputLength; i++) {
    const srcPos = i * ratio;
    const low = Math.floor(srcPos);
    const high = Math.min(low + 1, input.length - 1);
    const weight = srcPos - low;
    output[i] = input[low] * (1 - weight) + input[high] * weight;
  }
  return output;
}

// Calculate normalized RMS amplitude (0..1) for live mic level meter
export function computeRmsLevel(input: Float32Array): number {
  if (input.length === 0) return 0;
  let sum = 0;
  for (let i = 0; i < input.length; i++) {
    sum += input[i] * input[i];
  }
  const rms = Math.sqrt(sum / input.length);
  return Math.min(1, rms * 4.5);
}

// Convert Float32Array to 16-bit little-endian linear PCM base64 string
export function floatTo16BitPCM(input: Float32Array): string {
  const buffer = new ArrayBuffer(input.length * 2);
  const view = new DataView(buffer);
  for (let i = 0; i < input.length; i++) {
    const s = Math.max(-1, Math.min(1, input[i]));
    const int16 = s < 0 ? Math.round(s * 0x8000) : Math.round(s * 0x7fff);
    view.setInt16(i * 2, int16, true);
  }
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.byteLength; i += chunkSize) {
    const slice = bytes.subarray(i, Math.min(i + chunkSize, bytes.byteLength));
    binary += String.fromCharCode(...slice);
  }
  return btoa(binary);
}

// Convert Base64 16-bit little-endian PCM into AudioBuffer for 24kHz playback
export function base64ToAudioBuffer(
  base64Data: string,
  audioCtx: AudioContext,
  sampleRate = 24000
): AudioBuffer {
  const binaryString = atob(base64Data);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  const sampleCount = Math.floor(len / 2);
  const view = new DataView(bytes.buffer, bytes.byteOffset, sampleCount * 2);
  const audioBuffer = audioCtx.createBuffer(1, Math.max(1, sampleCount), sampleRate);
  const channelData = audioBuffer.getChannelData(0);
  for (let i = 0; i < sampleCount; i++) {
    channelData[i] = view.getInt16(i * 2, true) / 32768.0;
  }
  return audioBuffer;
}
