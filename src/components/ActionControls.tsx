import { X, RotateCw, Check, ArrowLeft, ArrowRight } from 'lucide-react';

interface ActionControlsProps {
  onSwipeLeft: () => void;
  onToggleFlip: () => void;
  onSwipeRight: () => void;
  disabled?: boolean;
}

export const ActionControls = ({
  onSwipeLeft,
  onToggleFlip,
  onSwipeRight,
  disabled = false,
}: ActionControlsProps) => {
  return (
    <div id="action-controls-container" className="w-full max-w-sm sm:max-w-md mx-auto px-4 mt-2 sm:mt-4">
      <div className="flex items-center justify-around gap-4">
        {/* Left Action: Belum Hafal / Ulangi (Swipe Left) */}
        <div className="flex flex-col items-center gap-1.5 flex-1">
          <button
            id="btn-action-repeat-left"
            onClick={onSwipeLeft}
            disabled={disabled}
            title="Belum Hafal - Geser Kiri (atau tekan [←] / [A])"
            className="btn-action w-14 h-14 sm:w-16 sm:h-16 rounded-3xl bg-red-50 text-red-500 border-2 border-red-100 flex items-center justify-center shadow-lg shadow-red-100/80 hover:bg-red-100 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed group transition-all"
          >
            <X className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.5]" />
          </button>
          <div className="text-center">
            <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
              Ulangi
            </span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center justify-center gap-0.5">
              <ArrowLeft className="w-2.5 h-2.5" /> Swipe Left
            </span>
          </div>
        </div>

        {/* Middle Action: Balik Kartu (Flip) */}
        <div className="flex flex-col items-center gap-1.5">
          <button
            id="btn-action-flip-middle"
            onClick={onToggleFlip}
            disabled={disabled}
            title="Balik Kartu (atau tekan [Spasi])"
            className="btn-action w-12 h-12 sm:w-14 sm:h-14 rounded-3xl bg-slate-100 text-slate-600 border border-slate-200 flex items-center justify-center shadow-sm hover:bg-slate-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed group transition-all"
          >
            <RotateCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
          </button>
          <div className="text-center">
            <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
              Balik
            </span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              [Spasi]
            </span>
          </div>
        </div>

        {/* Right Action: Sudah Hafal (Swipe Right) */}
        <div className="flex flex-col items-center gap-1.5 flex-1">
          <button
            id="btn-action-mastered-right"
            onClick={onSwipeRight}
            disabled={disabled}
            title="Sudah Hafal - Geser Kanan (atau tekan [→] / [D])"
            className="btn-action w-14 h-14 sm:w-16 sm:h-16 rounded-3xl bg-emerald-50 text-emerald-500 border-2 border-emerald-100 flex items-center justify-center shadow-lg shadow-emerald-100/80 hover:bg-emerald-100 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed group transition-all"
          >
            <Check className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.5]" />
          </button>
          <div className="text-center">
            <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
              Hafal
            </span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center justify-center gap-0.5">
              Swipe Right <ArrowRight className="w-2.5 h-2.5" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

