import { X, Sparkles, MessageCircle, GraduationCap, PlusCircle, Check } from 'lucide-react';
import { VocabularyCategory } from '../types';

interface CategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: VocabularyCategory[];
  activeCategoryId: string;
  onSelectCategory: (categoryId: string) => void;
  customWordCount: number;
}

export const CategoryModal = ({
  isOpen,
  onClose,
  categories,
  activeCategoryId,
  onSelectCategory,
  customWordCount,
}: CategoryModalProps) => {
  if (!isOpen) return null;

  const getIcon = (name: string) => {
    switch (name) {
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-blue-500" />;
      case 'MessageCircle':
        return <MessageCircle className="w-5 h-5 text-blue-500" />;
      case 'GraduationCap':
        return <GraduationCap className="w-5 h-5 text-blue-600" />;
      default:
        return <PlusCircle className="w-5 h-5 text-blue-500" />;
    }
  };

  return (
    <div
      id="category-modal-backdrop"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        id="category-modal-card"
        className="w-full max-w-md bg-white rounded-[32px] p-6 sm:p-7 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
          <div>
            <span className="text-blue-600 font-bold text-[11px] tracking-widest uppercase block mb-0.5">
              Koleksi Kosakata
            </span>
            <h3 className="text-xl font-black text-slate-800 tracking-tight">Pilih Paket Belajar</h3>
          </div>
          <button
            id="btn-close-category-modal"
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          {categories.map((cat) => {
            const isSelected = cat.id === activeCategoryId;
            return (
              <button
                key={cat.id}
                id={`category-item-${cat.id}`}
                onClick={() => {
                  onSelectCategory(cat.id);
                  onClose();
                }}
                className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-3.5 cursor-pointer ${
                  isSelected
                    ? 'border-blue-500 bg-blue-50/40 shadow-xs ring-2 ring-blue-500/20'
                    : 'border-slate-200/80 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="p-2.5 rounded-xl bg-white border border-slate-100 shadow-2xs mt-0.5">
                  {getIcon(cat.iconName)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-slate-800 truncate">{cat.title}</h4>
                    {isSelected && (
                      <span className="p-1 rounded-full bg-blue-600 text-white">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{cat.description}</p>
                  <span className="inline-block mt-2 text-[11px] font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100">
                    {cat.items.length} Kosakata
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 text-center">
          <p className="text-xs text-slate-500">
            Total kata kustom tersimpan: <strong className="text-blue-600 font-bold">{customWordCount}</strong>
          </p>
        </div>
      </div>
    </div>
  );
};

