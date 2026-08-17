import { BookOpen, Sparkles, Plus, Shuffle, HelpCircle, FolderKanban, ArrowLeftRight } from 'lucide-react';
import { LanguageMode } from '../types';

interface HeaderProps {
  categoryTitle: string;
  languageMode: LanguageMode;
  onChangeLanguageMode: (mode: LanguageMode) => void;
  onOpenCategoryModal: () => void;
  onOpenAddModal: () => void;
  onOpenHelpModal: () => void;
  onShuffle: () => void;
}

export const Header = ({
  categoryTitle,
  languageMode,
  onChangeLanguageMode,
  onOpenCategoryModal,
  onOpenAddModal,
  onOpenHelpModal,
  onShuffle,
}: HeaderProps) => {
  return (
    <header id="main-header" className="w-full bg-[#F8FAFC]/90 backdrop-blur-md border-b border-slate-200/60 sticky top-0 z-30 px-3 sm:px-8 py-2.5 sm:py-3.5">
      <div className="max-w-4xl mx-auto flex items-center justify-between gap-2 sm:gap-3">
        {/* Brand */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 shrink-0">
            <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="text-blue-600 font-bold text-[10px] sm:text-[11px] tracking-widest uppercase">
                Daily Session
              </span>
              <span className="hidden xs:inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-100">
                Spaced Repetition
              </span>
            </div>
            <h1 className="text-base sm:text-xl font-black text-slate-800 tracking-tight leading-tight">
              Vocab Builder
            </h1>
          </div>
        </div>

        {/* Action Controls in Header */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Language Mode Toggle (EN -> ID / ID -> EN) */}
          <div
            id="language-mode-toggle-group"
            className="flex items-center bg-slate-200/70 p-0.5 sm:p-1 rounded-xl border border-slate-200"
            title="Ubah Mode Bahasa Depan Kartu"
          >
            <button
              id="btn-mode-en-to-id"
              onClick={() => onChangeLanguageMode('en-to-id')}
              className={`px-2 sm:px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${
                languageMode === 'en-to-id'
                  ? 'bg-white text-blue-600 shadow-2xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
              title="Mode: Depan Bahasa Inggris, Belakang Bahasa Indonesia"
            >
              EN → ID
            </button>
            <button
              id="btn-mode-id-to-en"
              onClick={() => onChangeLanguageMode('id-to-en')}
              className={`px-2 sm:px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${
                languageMode === 'id-to-en'
                  ? 'bg-white text-blue-600 shadow-2xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
              title="Mode: Depan Bahasa Indonesia, Belakang Bahasa Inggris"
            >
              ID → EN
            </button>
          </div>

          {/* Active Category button */}
          <button
            id="btn-select-category"
            onClick={onOpenCategoryModal}
            title="Pilih Paket Kosakata"
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl text-xs font-bold bg-white hover:bg-slate-100/80 text-slate-700 transition border border-slate-200/80 shadow-2xs cursor-pointer"
          >
            <FolderKanban className="w-3.5 h-3.5 text-blue-600 shrink-0" />
            <span className="max-w-[70px] sm:max-w-[120px] truncate">{categoryTitle}</span>
          </button>

          {/* Shuffle button */}
          <button
            id="btn-shuffle-cards"
            onClick={onShuffle}
            title="Acak Urutan Kartu"
            className="p-1.5 sm:px-2.5 sm:py-2 rounded-xl text-xs font-bold bg-white hover:bg-slate-100/80 text-slate-700 transition border border-slate-200/80 shadow-2xs flex items-center gap-1 cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5 text-slate-600" />
            <span className="hidden lg:inline">Acak</span>
          </button>

          {/* Add Word button */}
          <button
            id="btn-add-word-modal"
            onClick={onOpenAddModal}
            title="Tambah Kosakata Baru"
            className="p-1.5 sm:px-3 sm:py-2 rounded-xl text-xs font-bold bg-blue-50 hover:bg-blue-100/80 text-blue-700 border border-blue-200/70 shadow-2xs flex items-center gap-1.5 transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-blue-600" />
            <span className="hidden md:inline">Tambah Kata</span>
          </button>

          {/* Help button */}
          <button
            id="btn-help-shortcuts"
            onClick={onOpenHelpModal}
            title="Petunjuk & Pintasan Keyboard"
            className="p-1.5 sm:p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-white transition border border-transparent hover:border-slate-200/80 cursor-pointer shadow-2xs"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};

