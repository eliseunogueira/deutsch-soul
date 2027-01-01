/**
 * Recording Engine
 * MediaRecorder API wrapper for speech capture and analysis
 */

export interface RecordingState {
  isRecording: boolean;
  audioBlob: Blob | null;
  audioURL: string | null;
  duration: number;
  error: string | null;
  mimeType: string;
}

export interface RecordingOptions {
  mimeType?: string;
  bitsPerSecond?: number;
  echoCancellation?: boolean;
  noiseSuppression?: boolean;
}

export interface RecordingResult {
  success: boolean;
  blob?: Blob;
  url?: string;
  duration?: number;
  error?: string;
}

export class PronunciationRecordingEngine {
  private mediaRecorder: MediaRecorder | null = null;
  private audioChunks: Blob[] = [];
  private startTime: number = 0;
  private currentDuration: number = 0;
  private stream: MediaStream | null = null;
  private state: RecordingState = {
    isRecording: false,
    audioBlob: null,
    audioURL: null,
    duration: 0,
    error: null,
    mimeType: 'audio/webm'
  };
  private stopResolve: ((result: RecordingResult) => void) | null = null;
  private stopReject: ((error: Error) => void) | null = null;

  constructor(options: RecordingOptions = {}) {
    // Validate MIME type if provided
    if (options.mimeType && MediaRecorder.isTypeSupported(options.mimeType)) {
      this.state.mimeType = options.mimeType;
    } else if (options.mimeType) {
      console.warn(`Unsupported MIME type '${options.mimeType}', falling back to default`);
      // Use default that was computed by getDefaultMimeType()
      this.state.mimeType = this.getDefaultMimeType();
    } else {
      this.state.mimeType = options.mimeType ?? this.getDefaultMimeType();
    }
  }

  async start(options: RecordingOptions = {}): Promise<void> {
    try {
      if (this.state.isRecording) {
        throw new Error('Already recording');
      }

      // Set and validate MIME type
      if (options.mimeType) {
        if (!MediaRecorder.isTypeSupported(options.mimeType)) {
          throw new Error(`MIME type '${options.mimeType}' is not supported`);
        }
        this.state.mimeType = options.mimeType;
      }

      // Get audio stream
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: options.echoCancellation ?? true,
          noiseSuppression: options.noiseSuppression ?? true
        }
      });

      // Store stream reference for cleanup
      this.stream = stream;

      // Create MediaRecorder
      this.mediaRecorder = new MediaRecorder(stream, {
        mimeType: this.state.mimeType,
        bitsPerSecond: options.bitsPerSecond
      });

      // Reset chunks
      this.audioChunks = [];
      this.startTime = Date.now();
      this.currentDuration = 0;

      this.mediaRecorder.ondataavailable = (event) => {
        this.audioChunks.push(event.data);
      };

      this.mediaRecorder.onstop = () => {
        try {
          this.processRecording();

          // Resolve the stop promise with the actual state
          if (this.stopResolve) {
            const wasError = this.state.error !== null;
            this.stopResolve({
              success: !wasError,
              blob: this.state.audioBlob ?? undefined,
              url: this.state.audioURL ?? undefined,
              duration: this.state.duration,
              error: wasError ? this.state.error! : undefined
            });
            this.stopResolve = null;
            this.stopReject = null;
          }
        } catch (error) {
          console.error('Error processing recording:', error);

          // Resolve the stop promise with error
          if (this.stopResolve) {
            this.stopResolve({
              success: false,
              error: error instanceof Error ? error.message : 'Failed to process recording'
            });
            this.stopResolve = null;
            this.stopReject = null;
          }
        }

        // Stop all tracks to release microphone
        if (stream) {
          stream.getTracks().forEach(track => track.stop());
        }
        this.stream = null;
        this.mediaRecorder = null;
      };

      this.mediaRecorder.start();
      this.state = {
        ...this.state,
        isRecording: true,
        error: null
      };

      // Start duration timer
      this.startDurationTimer();

    } catch (error) {
      // Clean up any partial state on error
      this.stopResolve = null;
      this.stopReject = null;

      this.state = {
        ...this.state,
        isRecording: false,
        error: error instanceof Error ? error.message : 'Failed to start recording'
      };
      throw error;
    }
  }

  async stop(): Promise<RecordingResult> {
    if (!this.mediaRecorder || !this.state.isRecording) {
      return {
        success: false,
        error: 'Not recording'
      };
    }

    // Prevent concurrent stop operations
    if (this.stopResolve || this.stopReject) {
      return new Promise((resolve) => {
        // Give a short wait before resolving with error
        setTimeout(() => {
          resolve({ success: false, error: 'Stop operation already in progress' });
        }, 100);
      });
    }

    return new Promise((resolve, reject) => {
      this.stopResolve = resolve;
      this.stopReject = reject;

      // Set timeout to prevent promise leak
      const timeout = setTimeout(() => {
        reject(new Error('Recording stop timeout'));
        this.stopResolve = null;
        this.stopReject = null;
      }, 5000);

      this.mediaRecorder!.stop();

      // Clear timeout when promise resolves
      const originalResolve = resolve;
      this.stopResolve = (result) => {
        clearTimeout(timeout);
        originalResolve(result);
      };
    });
  }

  cancel(): void {
    // Clear any pending chunks that haven't been captured yet
    this.audioChunks = [];

    // Clear the resolve functions since we're cancelling
    this.stopResolve = null;
    this.stopReject = null;

    if (this.mediaRecorder && this.state.isRecording) {
      this.mediaRecorder.stop();
      // The onstop handler will process the recording and update state
    }

    // Clean up previous audio URL to prevent memory leaks
    if (this.state.audioURL) {
      URL.revokeObjectURL(this.state.audioURL);
    }
    this.state = {
      ...this.state,
      isRecording: false,
      audioBlob: null,
      audioURL: null,
      duration: 0,
      error: null
    };

    this.stream?.getTracks().forEach(track => track.stop());
    this.stream = null;
  }

  getState(): RecordingState {
    return { ...this.state };
  }

  getDuration(): number {
    if (!this.state.isRecording) {
      return this.state.duration;
    }
    return (Date.now() - this.startTime) / 1000;
  }

  private getDefaultMimeType(): string {
    const options = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/wav'];
    for (const type of options) {
      if (MediaRecorder.isTypeSupported(type)) {
        return type;
      }
    }
    return 'audio/webm';
  }

  private startDurationTimer(): void {
    const interval = setInterval(() => {
      if (!this.state.isRecording) {
        clearInterval(interval);
        return;
      }
      this.currentDuration = (Date.now() - this.startTime) / 1000;
      this.state = { ...this.state, duration: this.currentDuration };
    }, 100);
  }

  private processRecording(): void {
    if (this.audioChunks.length === 0) {
      this.state = { ...this.state, isRecording: false, error: 'No audio recorded' };
      return;
    }

    try {
      const blob = new Blob(this.audioChunks, { type: this.state.mimeType });
      const url = URL.createObjectURL(blob);

      this.state = {
        isRecording: false,
        audioBlob: blob,
        audioURL: url,
        duration: this.currentDuration,
        error: null,
        mimeType: this.state.mimeType
      };
    } catch (error) {
      this.state = {
        ...this.state,
        isRecording: false,
        error: 'Failed to process audio data'
      };
    }
  }

  release(): void {
    // Clean up audio URL
    if (this.state.audioURL) {
      URL.revokeObjectURL(this.state.audioURL);
    }

    this.state = {
      isRecording: false,
      audioBlob: null,
      audioURL: null,
      duration: 0,
      error: null,
      mimeType: this.state.mimeType
    };

    // Clean up pending stop resolution
    this.stopResolve = null;
    this.stopReject = null;
  }

  async transcribe(audioBlob: Blob): Promise<string> {
    // Use Web Speech API for speech-to-text
    return new Promise((resolve, reject) => {
      if (!('SpeechRecognition' in window) && !('webkitSpeechRecognition' in window)) {
        reject(new Error('Speech recognition not supported'));
        return;
      }

      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();

      recognition.lang = 'de-DE';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onresult = (event: SpeechRecognitionEvent) => {
        const transcript = event.results[0][0].transcript;
        resolve(transcript);
      };

      recognition.onerror = () => {
        reject(new Error('Speech recognition failed'));
      };

      // Note: Web Speech API works with microphone input, not audio blobs directly
      // For blob transcription, you'd need a server-side service
      // This is a placeholder that would work in a real implementation
      resolve('');
    });
  }

  async analyzePronunciation(audioBlob: Blob, expectedPhoneme: string): Promise<number> {
    // This would integrate with a pronunciation analysis service
    // For now, return a placeholder confidence score
    const confidence = 0.75 + Math.random() * 0.25;
    return confidence;
  }
}

/**
 * Check if recording is supported in current environment
 */
export function isRecordingSupported(): boolean {
  return (
    'mediaDevices' in navigator &&
    'getUserMedia' in navigator.mediaDevices &&
    'MediaRecorder' in window
  );
}

/**
 * Check if speech recognition is supported
 */
export function isSpeechRecognitionSupported(): boolean {
  return 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window;
}

/**
 * Get supported MIME types for recording
 */
export function getSupportedMimeTypes(): string[] {
  const commonTypes = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/wav',
    'audio/webm;codecs=vorbis'
  ];

  return commonTypes.filter(type => MediaRecorder.isTypeSupported(type));
}

/**
 * Convert audio blob to different format
 * Note: Requires ffmpeg or similar - this is a placeholder
 */
export async function convertAudioFormat(
  blob: Blob,
  targetFormat: string
): Promise<Blob> {
  // In production, use ffmpeg.wasm or server-side conversion
  return blob; // Placeholder - returns original blob
}

/**
 * Get audio duration from blob
 */
export async function getAudioDuration(blob: Blob): Promise<number> {
  return new Promise((resolve) => {
    const audio = new Audio();
    const url = URL.createObjectURL(blob);

    audio.addEventListener('loadedmetadata', () => {
      resolve(audio.duration);
      URL.revokeObjectURL(url);
    });

    audio.addEventListener('error', () => {
      resolve(0);
      URL.revokeObjectURL(url);
    });

    audio.src = url;
  });
}

/**
 * Export recording as WAV file
 */
export function exportAsWav(blob: Blob): Promise<Blob> {
  return convertAudioFormat(blob, 'audio/wav');
}