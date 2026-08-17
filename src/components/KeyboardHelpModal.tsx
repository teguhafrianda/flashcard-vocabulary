import { X, Keyboard, Hand, Check, RotateCw, Volume2, ArrowRight, ArrowLeft } from 'lucide-react';

interface KeyboardHelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const KeyboardHelpModal = ({ isOpen, onClose }: KeyboardHelpModalProps) => {
  if (!isOpen) return null;

  return (
    <div
      id="keyboard-help-modal-backdrop"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        id="keyboard-help-card"
        className="w-full max-w-md bg-white rounded-[32px] p-6 sm:p-7 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-blue-50 text-blue-600 border border-blue-100">
              <Keyboard className="w-5 h-5" />
            </div>
            <div>
              <span className="text-blue-600 font-bold text-[11px] tracking-widest uppercase block mb-0.5">
                Panduan Interaksi
              </span>
              <h3 className="text-xl font-black text-slate-800 tracking-tight">Gestur & Pintasan</h3>
            </div>
          </div>
          <button
            id="btn-close-help-modal"
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Gestures Section */}
        <div className="mb-5">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
            <Hand className="w-3.5 h-3.5 text-blue-500" /> Gestur Layar Sentuh / Mouse
          </h4>
          <div className="space-y-2 text-xs">
            <div className="p-3 rounded-2xl bg-slate-50 flex items-center justify-between">
              <span className="text-slate-700 font-medium">Ketuk / Klik Kartu</span>
              <span className="font-bold text-blue-600">Balik Kartu (Flip 3D)</span>
            </div>
            <div className="p-3 rounded-2xl bg-emerald-50/80 border border-emerald-100 flex items-center justify-between">
              <span className="text-emerald-950 font-medium">Geser (Swipe) ke Kanan</span>
              <span className="font-black text-emerald-600 uppercase tracking-wider">Sudah Hafal</span>
            </div>
            <div className="p-3 rounded-2xl bg-red-50/80 border border-red-100 flex items-center justify-between">
              <span className="text-red-950 font-medium">Geser (Swipe) ke Kiri</span>
              <span className="font-black text-red-500 uppercase tracking-wider">Ulangi di Akhir</span>
            </div>
          </div>
        </div>

        {/* Keyboard Shortcuts Section */}
        <div>
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
            <Keyboard className="w-3.5 h-3.5 text-blue-500" /> Pintasan Keyboard (Desktop)
          </h4>
          <div className="space-y-2 text-xs">
            <div className="p-3 rounded-2xl bg-slate-50 flex items-center justify-between">
              <span className="text-slate-700 font-medium">Balik Kartu</span>
              <kbd className="px-2.5 py-1 bg-white rounded-lg border border-slate-200 shadow-2xs font-mono font-bold text-slate-700">
                Space / Enter
              </kbd>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 flex items-center justify-between">
              <span className="text-slate-700 font-medium">Tandai Sudah Hafal</span>
              <div className="flex gap-1.5">
                <kbd className="px-2.5 py-1 bg-emerald-50 rounded-lg border border-emerald-200 shadow-2xs font-mono font-bold text-emerald-700">
                  →
                </kbd>
                <kbd className="px-2.5 py-1 bg-emerald-50 rounded-lg border border-emerald-200 shadow-2xs font-mono font-bold text-emerald-700">
                  D
                </kbd>
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 flex items-center justify-between">
              <span className="text-slate-700 font-medium">Tandai Belum Hafal</span>
              <div className="flex gap-1.5">
                <kbd className="px-2.5 py-1 bg-red-50 rounded-lg border border-red-200 shadow-2xs font-mono font-bold text-red-600">
                  ←
                </kbd>
                <kbd className="px-2.5 py-1 bg-red-50 rounded-lg border border-red-200 shadow-2xs font-mono font-bold text-red-600">
                  A
                </kbd>
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 flex items-center justify-between">
              <span className="text-slate-700 font-medium">Dengarkan Pengucapan (Audio)</span>
              <div className="flex gap-1.5">
                <kbd className="px-2.5 py-1 bg-blue-50 rounded-lg border border-blue-200 shadow-2xs font-mono font-bold text-blue-700">
                  ↑
                </kbd>
                <kbd className="px-2.5 py-1 bg-blue-50 rounded-lg border border-blue-200 shadow-2xs font-mono font-bold text-blue-700">
                  W
                </kbd>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-3 text-center">
          <button
            id="btn-understand-help"
            onClick={onClose}
            className="w-full py-3.5 rounded-2xl bg-slate-900 hover:bg-black text-white text-xs font-bold transition cursor-pointer shadow-lg"
          >
            Mengerti, Lanjutkan Belajar
          </button>
        </div>
      </div>
    </div>
  );
};

