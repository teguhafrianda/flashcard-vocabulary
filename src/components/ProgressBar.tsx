import { Sparkles, CheckCircle2, RotateCcw, Layers } from 'lucide-react';

interface ProgressBarProps {
  initialCount: number;
  remainingCount: number;
  masteredCount: number;
  repeatCount: number;
}

export const ProgressBar = ({
  initialCount,
  remainingCount,
  masteredCount,
  repeatCount,
}: ProgressBarProps) => {
  const percentage = initialCount > 0 
    ? Math.min(100, Math.round((masteredCount / initialCount) * 100))
    : 0;

  const wordsLeftFormatted = remainingCount.toString().padStart(2, '0');
  const initialFormatted = initialCount.toString().padStart(2, '0');

  return (
    <div id="progress-bar-container" className="w-full max-w-lg mx-auto px-4 py-2 flex flex-col gap-3.5">
      {/* Sleek Counter Header Section */}
      <div className="flex justify-between items-end px-0.5">
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="text-blue-600 font-bold text-xs tracking-widest uppercase">
              Target Kosakata
            </span>
          </div>
          <span className="text-xs text-slate-600 font-medium">
            {masteredCount} kata dikuasai ({percentage}%)
          </span>
        </div>
        
        <div className="flex flex-col items-end">
          <span id="counter" className="text-2xl font-mono font-bold text-slate-500 tracking-tight">
            {wordsLeftFormatted}
            <span className="text-slate-300 mx-1">/</span>
            {initialFormatted}
          </span>
          <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">
            Sisa Antrean
          </span>
        </div>
      </div>

      {/* Progress Track */}
      <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
        <div
          id="progress-indicator-fill"
          className="progress-fill bg-blue-500 h-full rounded-full"
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* Compact Badges Row */}
      <div className="flex items-center justify-between text-xs font-semibold text-slate-600 gap-2">
        <div id="badge-remaining" className="flex items-center gap-1.5 bg-white px-2.5 py-1 rounded-xl border border-slate-200/70 shadow-2xs">
          <Layers className="w-3.5 h-3.5 text-blue-500" />
          <span>Antrean: <strong className="text-slate-800 font-bold">{remainingCount}</strong></span>
        </div>

        <div id="badge-mastered" className="flex items-center gap-1.5 bg-emerald-50/80 text-emerald-800 px-2.5 py-1 rounded-xl border border-emerald-200/60 shadow-2xs">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          <span>Hafal: <strong className="font-bold">{masteredCount}</strong></span>
        </div>

        <div id="badge-repeated" className="flex items-center gap-1.5 bg-amber-50/80 text-amber-800 px-2.5 py-1 rounded-xl border border-amber-200/60 shadow-2xs">
          <RotateCcw className="w-3.5 h-3.5 text-amber-600" />
          <span>Diulang: <strong className="font-bold">{repeatCount}</strong></span>
        </div>
      </div>
    </div>
  );
};

