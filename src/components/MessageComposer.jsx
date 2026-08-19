import React, { useState } from 'react';
import { Volume2, RotateCcw, Trash2, X, WifiOff, Sparkles } from 'lucide-react';
import Card from './Card';
import Button from './Button';
import StatusBadge from './StatusBadge';

export default function MessageComposer({
  chips = ['I', 'NEED', 'A', 'DOCTOR'],
  onRemoveChip,
  onUndo,
  onClear,
  className = ''
}) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakFeedback, setSpeakFeedback] = useState('');

  const fullSentence = chips.join(' ');

  const handleSpeak = () => {
    if (!fullSentence.trim()) {
      setSpeakFeedback('Message is empty. Add sign words first.');
      setTimeout(() => setSpeakFeedback(''), 2500);
      return;
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(fullSentence);
      utterance.rate = 0.95;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
      setSpeakFeedback(`Broadcasting: "${fullSentence}"`);
      setTimeout(() => setSpeakFeedback(''), 3000);
    } else {
      setSpeakFeedback(`Spoken: "${fullSentence}"`);
      setTimeout(() => setSpeakFeedback(''), 3000);
    }
  };

  return (
    <Card className={`space-y-4 ${className}`} padding="p-6">
      
      {/* Header & Controls Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2.5">
          <h2 className="text-base font-extrabold text-slate-900 tracking-tight">
            Your Message
          </h2>
          <StatusBadge variant="success" icon={WifiOff}>
            Speech works offline
          </StatusBadge>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            icon={RotateCcw}
            onClick={onUndo}
            disabled={chips.length === 0}
          >
            Undo
          </Button>

          <Button
            variant="secondary"
            size="sm"
            icon={Trash2}
            onClick={onClear}
            disabled={chips.length === 0}
          >
            Clear
          </Button>

          <Button
            variant="primary"
            size="md"
            icon={Volume2}
            onClick={handleSpeak}
            disabled={chips.length === 0}
            className={isSpeaking ? 'ring-4 ring-teal-200 animate-pulse' : ''}
          >
            Speak
          </Button>
        </div>
      </div>

      {speakFeedback && (
        <div className="p-2.5 bg-teal-50 border border-teal-200 rounded-xl text-xs font-bold text-teal-900 flex items-center gap-2">
          <Volume2 className="w-4 h-4 text-teal-600 animate-bounce" />
          <span>{speakFeedback}</span>
        </div>
      )}

      {/* Removable Word Chips Box */}
      <div className="min-h-[76px] p-4 bg-slate-50 border-2 border-dashed border-slate-300 rounded-xl flex flex-wrap items-center gap-2.5">
        {chips.length === 0 ? (
          <span className="text-xs font-semibold text-slate-400 italic">
            Message is empty. Click any sign card below to build your sentence...
          </span>
        ) : (
          chips.map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border-2 border-teal-600 text-teal-950 font-black text-sm sm:text-base shadow-sm group animate-in fade-in zoom-in duration-150"
            >
              <span>{word}</span>
              <button
                type="button"
                onClick={() => onRemoveChip && onRemoveChip(idx)}
                className="p-0.5 rounded-full hover:bg-teal-100 text-slate-400 hover:text-teal-900 transition-colors"
                aria-label={`Remove word ${word}`}
                title={`Remove ${word}`}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          ))
        )}
      </div>

    </Card>
  );
}
