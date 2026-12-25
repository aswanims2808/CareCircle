import React, { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, AlertCircle } from 'lucide-react';

interface SpeechRecognitionResultItem {
  transcript: string;
}

interface SpeechRecognitionResult {
  0: SpeechRecognitionResultItem;
  isFinal: boolean;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResult>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

interface WindowWithSpeech extends Window {
  SpeechRecognition?: SpeechRecognitionConstructor;
  webkitSpeechRecognition?: SpeechRecognitionConstructor;
}

interface VoiceInputProps {
  onTranscript: (text: string) => void;
}

export const VoiceInput: React.FC<VoiceInputProps> = ({ onTranscript }) => {
  const [isListening, setIsListening] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  const speechWindow =
    typeof window !== 'undefined' ? (window as unknown as WindowWithSpeech) : null;
  const SpeechRecognitionAPI =
    speechWindow?.SpeechRecognition || speechWindow?.webkitSpeechRecognition;
  const isSupported = Boolean(SpeechRecognitionAPI);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // Ignore cleanup errors
        }
      }
    };
  }, []);

  const handleToggle = () => {
    if (!SpeechRecognitionAPI) return;
    setErrorMsg(null);

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognitionAPI();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onresult = (event) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          }
        }
        const trimmed = finalTranscript.trim();
        if (trimmed) {
          onTranscript(trimmed);
        }
      };

      recognition.onerror = (event) => {
        setIsListening(false);
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setErrorMsg(
            'Microphone access was denied. Please allow microphone permission in your browser or type your message.'
          );
        } else if (event.error === 'no-speech') {
          setErrorMsg('No speech was detected. Please try again and speak clearly.');
        } else {
          setErrorMsg('Voice input could not start. Please type your message instead.');
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
      setIsListening(true);
    } catch {
      setIsListening(false);
      setErrorMsg('Voice input could not start. Please type your message instead.');
    }
  };

  if (!isSupported) {
    return (
      <p
        className="text-sm font-medium mt-2"
        style={{ color: 'var(--text-secondary)' }}
      >
        Voice input isn&apos;t supported in this browser — please type your message.
      </p>
    );
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={isListening}
        aria-label={
          isListening
            ? 'Stop voice recording'
            : 'Speak your notes using microphone'
        }
        title={
          isListening
            ? 'Tap to stop recording'
            : 'Tap to speak your notes'
        }
        className={`inline-flex items-center gap-2.5 px-5 py-3 rounded-xl border-2 font-extrabold text-base touch-target gentle-transition cursor-pointer ${
          isListening ? 'bg-red-700 text-white border-red-700 animate-pulse' : ''
        }`}
        style={
          isListening
            ? undefined
            : {
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--accent-primary)',
                color: 'var(--accent-primary)',
              }
        }
      >
        {isListening ? (
          <>
            <MicOff className="w-5 h-5 shrink-0" aria-hidden="true" />
            Listening... Tap to Stop
          </>
        ) : (
          <>
            <Mic className="w-5 h-5 shrink-0" aria-hidden="true" />
            Speak Notes
          </>
        )}
      </button>

      {errorMsg && (
        <div
          role="alert"
          className="p-3 rounded-xl bg-red-50 border-2 border-red-300 text-red-900 text-sm font-bold flex items-start gap-2"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}
    </div>
  );
};
