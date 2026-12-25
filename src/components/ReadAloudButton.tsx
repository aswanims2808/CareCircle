import React, { useEffect, useState } from 'react';
import { Volume2, Square } from 'lucide-react';

interface ReadAloudButtonProps {
  text: string;
  label?: string;
}

export const ReadAloudButton: React.FC<ReadAloudButtonProps> = ({
  text,
  label = 'Read Aloud',
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const isSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => {
    return () => {
      if (isSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isSupported]);

  if (!isSupported || !text.trim()) {
    return null;
  }

  const handleToggle = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    // Cancel any previous speech before starting a new one
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={isSpeaking}
      aria-label={isSpeaking ? 'Stop reading aloud' : label}
      title={isSpeaking ? 'Stop reading aloud' : label}
      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border-2 text-sm font-bold touch-target gentle-transition cursor-pointer shrink-0"
      style={{
        backgroundColor: isSpeaking
          ? 'var(--accent-cta)'
          : 'var(--bg-subtle)',
        color: isSpeaking ? '#FFFFFF' : 'var(--accent-primary)',
        borderColor: isSpeaking
          ? 'var(--accent-cta)'
          : 'var(--accent-primary)',
      }}
    >
      {isSpeaking ? (
        <>
          <Square className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
          Stop
        </>
      ) : (
        <>
          <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          Listen
        </>
      )}
    </button>
  );
};
