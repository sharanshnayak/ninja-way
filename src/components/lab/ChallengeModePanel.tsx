import React, { useState } from 'react';
import { Target, CheckCircle2, XCircle, HelpCircle } from 'lucide-react';

interface ChallengeModePanelProps {
  prompt: string;
  targetLabel: string;
  expectedValue: string;
  unit: string;
  hint: string;
  onSuccess?: () => void;
}

export const ChallengeModePanel: React.FC<ChallengeModePanelProps> = ({
  prompt,
  targetLabel,
  expectedValue,
  unit,
  hint,
  onSuccess,
}) => {
  const [guess, setGuess] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);

  const numericExpected = parseFloat(expectedValue);
  const numericGuess = parseFloat(guess);
  const isValidNum = !Number.isNaN(numericExpected) && !Number.isNaN(numericGuess);
  const tolerance = Math.max(0.05, Math.abs(numericExpected) * 0.05);
  const isCorrect = isValidNum
    ? Math.abs(numericGuess - numericExpected) <= tolerance
    : guess.trim().toLowerCase() === expectedValue.trim().toLowerCase();

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guess.trim()) return;
    setSubmitted(true);
    if (isCorrect && onSuccess) {
      onSuccess();
    }
  };

  return (
    <div className="p-3.5 bg-[#0B0D14] border border-amber-500/40 rounded-xl space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
          <Target className="w-4 h-4" />
          <span>JEE Predict-Before-Run Challenge</span>
        </div>
        <button
          type="button"
          onClick={() => setShowHint((h) => !h)}
          className="text-[11px] font-semibold text-slate-400 hover:text-amber-300 flex items-center gap-1"
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span>{showHint ? 'Hide Hint' : 'Hint'}</span>
        </button>
      </div>

      <p className="text-xs text-slate-200 leading-relaxed">{prompt}</p>

      {showHint && (
        <div className="p-2.5 rounded-lg bg-[#141624] border border-slate-800 text-[11px] text-amber-200">
          {hint}
        </div>
      )}

      <form onSubmit={handleVerify} className="flex items-center gap-2">
        <div className="flex-1 flex items-center gap-1.5 bg-[#12141F] border border-slate-700 rounded-lg px-2.5 py-1.5">
          <span className="text-[11px] text-slate-400 shrink-0">{targetLabel}:</span>
          <input
            type="text"
            inputMode="decimal"
            value={guess}
            onChange={(e) => {
              setGuess(e.target.value);
              setSubmitted(false);
            }}
            placeholder="Predict..."
            className="w-full bg-transparent text-xs font-mono-num font-bold text-white focus:outline-none"
          />
          {unit && <span className="text-[11px] font-mono-num text-slate-400 shrink-0">{unit}</span>}
        </div>

        <button
          type="submit"
          className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-amber-600 hover:bg-amber-500 text-white shrink-0"
        >
          Verify
        </button>
      </form>

      {submitted && (
        <div
          className={`p-2 rounded-lg text-xs flex items-center gap-2 font-mono-num ${
            isCorrect
              ? 'bg-emerald-950/40 border border-emerald-500/40 text-emerald-300'
              : 'bg-red-950/40 border border-red-500/40 text-red-300'
          }`}
        >
          {isCorrect ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <XCircle className="w-4 h-4 shrink-0" />}
          <span>
            {isCorrect
              ? `Spot on! Simulated output is ${expectedValue} ${unit} (+15 XP)`
              : `Not quite — simulated result is ${expectedValue} ${unit} (±5% margin). Compare your formula!`}
          </span>
        </div>
      )}
    </div>
  );
};
