import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, RotateCcw, FolderKanban, Plus, Sparkles } from 'lucide-react';
import { SessionStats } from '../types';

interface CompletionModalProps {
  stats: SessionStats;
  onResetSession: () => void;
  onOpenCategoryModal: () => void;
  onOpenAddModal: () => void;
}

export const CompletionModal = ({
  stats,
  onResetSession,
  onOpenCategoryModal,
  onOpenAddModal,
}: CompletionModalProps) => {
  useEffect(() => {
    // Fire confetti celebration effect!
    const duration = 2.5 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#3B82F6', '#10B981', '#6366F1', '#F59E0B', '#06B6D4'],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#3B82F6', '#10B981', '#6366F1', '#F59E0B', '#06B6D4'],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  const durationSeconds = Math.max(1, Math.round((Date.now() - stats.startTime) / 1000));
  const minutes = Math.floor(durationSeconds / 60);
  const seconds = durationSeconds % 60;
  const timeFormatted = minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;

  return (
    <div
      id="completion-screen-container"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-300"
    >
      <div
        id="completion-card"
        className="w-full max-w-md bg-white rounded-[40px] p-7 sm:p-9 shadow-2xl border border-slate-100 text-center relative overflow-hidden"
      >
        {/* Sleek Trophy Icon Container */}
        <div className="w-20 h-20 mx-auto rounded-3xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100 shadow-sm mb-4">
          <Trophy className="w-10 h-10" />
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5" /> Sesi Selesai 100%
        </div>

        <h2 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight mb-2">
          Luar Biasa! 🎉
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mb-6 max-w-xs mx-auto">
          Semua kosakata dalam antrean sesi ini telah berhasil Anda kuasai.
        </p>

        {/* Summary stats grid */}
        <div className="grid grid-cols-3 gap-2.5 p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 mb-6 text-left">
          <div className="bg-white p-2.5 rounded-xl border border-slate-100 shadow-2xs">
            <span className="text-[11px] text-slate-600 block font-medium">Kata Hafal</span>
            <span className="text-lg font-black text-slate-800">{stats.masteredCount}</span>
          </div>
          <div className="bg-white p-2.5 rounded-xl border border-slate-100 shadow-2xs">
            <span className="text-[11px] text-slate-600 block font-medium">Pengulangan</span>
            <span className="text-lg font-black text-amber-600">{stats.repeatCount}x</span>
          </div>
          <div className="bg-white p-2.5 rounded-xl border border-slate-100 shadow-2xs">
            <span className="text-[11px] text-slate-600 block font-medium">Durasi</span>
            <span className="text-sm font-bold text-slate-700 leading-6">{timeFormatted}</span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col gap-2.5">
          <button
            id="btn-completion-reset-session"
            onClick={onResetSession}
            className="w-full py-4 px-4 rounded-2xl bg-slate-900 hover:bg-black active:scale-98 text-white font-bold text-sm shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Mulai Ulang Sesi Ini</span>
          </button>

          <button
            id="btn-completion-select-category"
            onClick={onOpenCategoryModal}
            className="w-full py-3.5 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 active:scale-98 text-slate-700 font-bold text-sm border border-slate-200/80 flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <FolderKanban className="w-4 h-4 text-blue-600" />
            <span>Pilih Paket Kosakata Lain</span>
          </button>

          <button
            id="btn-completion-add-word"
            onClick={onOpenAddModal}
            className="w-full py-2.5 px-4 rounded-xl text-blue-600 hover:bg-blue-50 font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Tambah Kosakata Kustom Baru</span>
          </button>
        </div>
      </div>
    </div>
  );
};

