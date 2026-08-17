import { useState, FormEvent } from 'react';
import { X, Plus, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { FlashcardItem } from '../types';

interface AddWordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddWord: (word: FlashcardItem) => void;
}

export const AddWordModal = ({ isOpen, onClose, onAddWord }: AddWordModalProps) => {
  const [english, setEnglish] = useState('');
  const [indonesian, setIndonesian] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [phonetic, setPhonetic] = useState('');
  const [partOfSpeech, setPartOfSpeech] = useState('Word');
  const [exampleSentence, setExampleSentence] = useState('');
  const [exampleTranslation, setExampleTranslation] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!english.trim()) {
      setError('Mohon masukkan Kata Bahasa Inggris.');
      return;
    }
    if (!indonesian.trim()) {
      setError('Mohon masukkan Terjemahan Bahasa Indonesia.');
      return;
    }

    const newWord: FlashcardItem = {
      id: `custom-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      english: english.trim(),
      indonesian: indonesian.trim(),
      phonetic: phonetic.trim() || undefined,
      partOfSpeech: partOfSpeech !== 'Word' ? partOfSpeech : undefined,
      exampleSentence: exampleSentence.trim() || undefined,
      exampleTranslation: exampleTranslation.trim() || undefined,
      category: 'Kustom',
    };

    onAddWord(newWord);
    setEnglish('');
    setIndonesian('');
    setPhonetic('');
    setExampleSentence('');
    setExampleTranslation('');
    setError('');
    setShowAdvanced(false);
    onClose();
  };

  return (
    <div
      id="add-word-modal-backdrop"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        id="add-word-modal-card"
        className="w-full max-w-lg bg-white rounded-[32px] p-6 sm:p-8 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-blue-50 text-blue-600 border border-blue-100">
              <Plus className="w-5 h-5" />
            </div>
            <div>
              <span className="text-blue-600 font-bold text-[11px] tracking-widest uppercase block mb-0.5">
                Input Kosakata Baru
              </span>
              <h3 className="text-xl font-black text-slate-800 tracking-tight">Tambah Kartu Kosakata</h3>
            </div>
          </div>
          <button
            id="btn-close-add-modal"
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Main 2 Required Inputs */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Kata Bahasa Inggris <span className="text-red-500">*</span>
            </label>
            <input
              id="input-english-word"
              type="text"
              placeholder="Contoh: Resilient, Serendipity, Ephemeral..."
              value={english}
              onChange={(e) => {
                setEnglish(e.target.value);
                if (error) setError('');
              }}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 text-sm font-semibold text-slate-800 transition"
              required
              autoFocus
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Terjemahan Bahasa Indonesia <span className="text-red-500">*</span>
            </label>
            <input
              id="input-indonesian-word"
              type="text"
              placeholder="Contoh: Tangguh, Keberuntungan tak terduga..."
              value={indonesian}
              onChange={(e) => {
                setIndonesian(e.target.value);
                if (error) setError('');
              }}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 text-sm font-semibold text-slate-800 transition"
              required
            />
          </div>

          {/* Collapsible Advanced / Optional Details */}
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer py-1"
            >
              {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              <span>{showAdvanced ? 'Sembunyikan Opsi Tambahan' : 'Tambah Fonetik / Contoh Kalimat (Opsional)'}</span>
            </button>

            {showAdvanced && (
              <div className="mt-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Fonetik Pengucapan (Opsional)
                    </label>
                    <input
                      id="input-phonetic"
                      type="text"
                      placeholder="Contoh: /rɪˈzɪl.jənt/"
                      value={phonetic}
                      onChange={(e) => setPhonetic(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 text-xs font-mono text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Jenis Kata (Part of Speech)
                    </label>
                    <select
                      id="select-part-of-speech"
                      value={partOfSpeech}
                      onChange={(e) => setPartOfSpeech(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 text-xs font-medium text-slate-800 cursor-pointer"
                    >
                      <option value="Word">Umum (Word)</option>
                      <option value="Adjective">Adjective (Kata Sifat)</option>
                      <option value="Noun">Noun (Kata Benda)</option>
                      <option value="Verb">Verb (Kata Kerja)</option>
                      <option value="Adverb">Adverb (Kata Keterangan)</option>
                      <option value="Idiom">Idiom / Phrase</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Contoh Kalimat Bahasa Inggris
                  </label>
                  <input
                    id="input-example-sentence"
                    type="text"
                    placeholder="Contoh: She stayed resilient during hard times."
                    value={exampleSentence}
                    onChange={(e) => setExampleSentence(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 text-xs text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Terjemahan Contoh Kalimat
                  </label>
                  <input
                    id="input-example-translation"
                    type="text"
                    placeholder="Contoh: Dia tetap tangguh melewati masa-masa sulit."
                    value={exampleTranslation}
                    onChange={(e) => setExampleTranslation(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 text-xs text-slate-800"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="pt-4 flex items-center justify-end gap-2.5 border-t border-slate-100">
            <button
              id="btn-cancel-add-word"
              type="button"
              onClick={onClose}
              className="px-4 py-3 rounded-2xl text-slate-600 hover:bg-slate-100 text-xs font-bold transition cursor-pointer"
            >
              Batal
            </button>
            <button
              id="btn-submit-add-word"
              type="submit"
              className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-lg shadow-blue-500/20 transition cursor-pointer flex items-center gap-2"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Tambah Kartu</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

