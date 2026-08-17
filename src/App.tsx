import { useState, useEffect, useCallback, useMemo } from 'react';
import { INITIAL_VOCABULARY, VOCABULARY_CATEGORIES } from './data/vocabulary';
import { FlashcardItem, VocabularyCategory, SessionStats, LanguageMode } from './types';
import { Header } from './components/Header';
import { ProgressBar } from './components/ProgressBar';
import { FlashcardDeck } from './components/FlashcardDeck';
import { ActionControls } from './components/ActionControls';
import { CompletionModal } from './components/CompletionModal';
import { CategoryModal } from './components/CategoryModal';
import { AddWordModal } from './components/AddWordModal';
import { KeyboardHelpModal } from './components/KeyboardHelpModal';
import { speakEnglish } from './utils/audio';
import { Layers, Sparkles, BookOpen, Shuffle } from 'lucide-react';

const LOCAL_STORAGE_CUSTOM_KEY = 'vocab_custom_words_v1';
const LOCAL_STORAGE_ACTIVE_CAT = 'vocab_active_category_v1';
const LOCAL_STORAGE_LANG_MODE = 'vocab_lang_mode_v1';

export default function App() {
  // Load custom vocabulary from localStorage
  const [customWords, setCustomWords] = useState<FlashcardItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_CUSTOM_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Active Category State
  const [activeCategoryId, setActiveCategoryId] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_ACTIVE_CAT);
      return saved || 'starter-10';
    } catch {
      return 'starter-10';
    }
  });

  // Language Mode: 'en-to-id' (Default English front) vs 'id-to-en' (Indonesian front)
  const [languageMode, setLanguageMode] = useState<LanguageMode>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_LANG_MODE);
      return saved === 'id-to-en' ? 'id-to-en' : 'en-to-id';
    } catch {
      return 'en-to-id';
    }
  });

  // Modals state
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);

  // Combine standard presets and custom category
  const allCategories: VocabularyCategory[] = useMemo(() => {
    const list = [...VOCABULARY_CATEGORIES];
    if (customWords.length > 0) {
      list.push({
        id: 'custom-words',
        title: 'Kosakata Kustom Anda',
        description: 'Daftar kata yang Anda tambahkan sendiri secara manual.',
        iconName: 'PlusCircle',
        items: customWords,
      });
    }
    return list;
  }, [customWords]);

  const activeCategory = useMemo(() => {
    return allCategories.find((c) => c.id === activeCategoryId) || allCategories[0];
  }, [allCategories, activeCategoryId]);

  // Flashcard Queue & Session State
  const [queue, setQueue] = useState<FlashcardItem[]>(() => [...INITIAL_VOCABULARY]);
  const [initialCount, setInitialCount] = useState<number>(INITIAL_VOCABULARY.length);
  const [masteredCount, setMasteredCount] = useState<number>(0);
  const [repeatCount, setRepeatCount] = useState<number>(0);
  const [totalSwipes, setTotalSwipes] = useState<number>(0);
  const [sessionStartTime, setSessionStartTime] = useState<number>(() => Date.now());
  const [isFlipped, setIsFlipped] = useState<boolean>(false);

  // Save custom words to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_CUSTOM_KEY, JSON.stringify(customWords));
    } catch (e) {
      console.warn('Failed to save to localStorage', e);
    }
  }, [customWords]);

  // Save active category selection
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_ACTIVE_CAT, activeCategoryId);
    } catch (e) {
      console.warn('Failed to save category preference', e);
    }
  }, [activeCategoryId]);

  // Save language mode preference
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_LANG_MODE, languageMode);
    } catch (e) {
      console.warn('Failed to save language mode preference', e);
    }
  }, [languageMode]);

  // Function to initialize or reset a session with specific cards
  const startSessionWithCards = useCallback((cards: FlashcardItem[]) => {
    const freshCards = cards.length > 0 ? [...cards] : [...INITIAL_VOCABULARY];
    setQueue(freshCards);
    setInitialCount(freshCards.length);
    setMasteredCount(0);
    setRepeatCount(0);
    setTotalSwipes(0);
    setSessionStartTime(Date.now());
    setIsFlipped(false);
  }, []);

  // When active category changes, restart session
  const handleSelectCategory = useCallback(
    (categoryId: string) => {
      setActiveCategoryId(categoryId);
      const targetCat = allCategories.find((c) => c.id === categoryId);
      if (targetCat) {
        startSessionWithCards(targetCat.items);
      }
    },
    [allCategories, startSessionWithCards]
  );

  // Handle adding custom word: immediately adds to database AND pushes into active playing queue
  const handleAddWord = useCallback(
    (newWord: FlashcardItem) => {
      setCustomWords((prev) => [newWord, ...prev]);
      setQueue((prev) => [newWord, ...prev]);
      setInitialCount((prev) => prev + 1);
      setIsFlipped(false);
    },
    []
  );

  // Handle changing language mode
  const handleChangeLanguageMode = useCallback((mode: LanguageMode) => {
    setLanguageMode(mode);
    setIsFlipped(false);
  }, []);

  // Shuffle the active queue
  const handleShuffle = useCallback(() => {
    setQueue((prevQueue) => {
      if (prevQueue.length <= 1) return prevQueue;
      const shuffled = [...prevQueue];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return shuffled;
    });
    setIsFlipped(false);
  }, []);

  // Toggle card flip
  const handleToggleFlip = useCallback(() => {
    setIsFlipped((prev) => !prev);
  }, []);

  // SWIPE RIGHT (Benar / Sudah Hafal)
  // Menandakan pengguna sudah hafal -> kartu dihapus dari antrean
  const handleSwipeRight = useCallback(() => {
    if (queue.length === 0) return;

    setQueue((prevQueue) => {
      const remaining = prevQueue.slice(1);
      return remaining;
    });
    setMasteredCount((prev) => prev + 1);
    setTotalSwipes((prev) => prev + 1);
    setIsFlipped(false);
  }, [queue.length]);

  // SWIPE KIRI (Salah / Lupa / Belum Hafal)
  // Spaced Repetition: Ambil data kosakata dan masukkan/push kembali ke urutan paling akhir array
  const handleSwipeLeft = useCallback(() => {
    if (queue.length === 0) return;

    setQueue((prevQueue) => {
      if (prevQueue.length === 0) return prevQueue;
      const currentCard = prevQueue[0];
      const remaining = prevQueue.slice(1);
      // Push back to the end of the queue
      return [...remaining, currentCard];
    });
    setRepeatCount((prev) => prev + 1);
    setTotalSwipes((prev) => prev + 1);
    setIsFlipped(false);
  }, [queue.length]);

  // Keyboard Shortcuts listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger shortcuts if user is typing in an input or modal is open
      if (
        isCategoryModalOpen ||
        isAddModalOpen ||
        isHelpModalOpen ||
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA' ||
        document.activeElement?.tagName === 'SELECT'
      ) {
        return;
      }

      if (queue.length === 0) return;

      if (e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault();
        handleToggleFlip();
      } else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') {
        e.preventDefault();
        handleSwipeRight();
      } else if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') {
        e.preventDefault();
        handleSwipeLeft();
      } else if (e.key === 'ArrowUp' || e.key.toLowerCase() === 'w') {
        e.preventDefault();
        if (queue[0]) {
          speakEnglish(queue[0].english);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    queue,
    isCategoryModalOpen,
    isAddModalOpen,
    isHelpModalOpen,
    handleToggleFlip,
    handleSwipeRight,
    handleSwipeLeft,
  ]);

  const currentCard = queue[0];
  const nextCards = queue.slice(1);
  const isCompleted = queue.length === 0;

  const sessionStats: SessionStats = {
    initialCount,
    masteredCount,
    repeatCount,
    totalSwipes,
    startTime: sessionStartTime,
  };

  return (
    <div
      id="app-root-container"
      className="min-h-screen bg-[#F8FAFC] text-slate-800 flex flex-col font-sans selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden"
    >
      {/* Top Navigation Header */}
      <Header
        categoryTitle={activeCategory?.title || '10 Kosakata Utama'}
        languageMode={languageMode}
        onChangeLanguageMode={handleChangeLanguageMode}
        onOpenCategoryModal={() => setIsCategoryModalOpen(true)}
        onOpenAddModal={() => setIsAddModalOpen(true)}
        onOpenHelpModal={() => setIsHelpModalOpen(true)}
        onShuffle={handleShuffle}
      />

      {/* Main Flashcard Stage Area */}
      <main id="main-content-area" className="flex-1 flex flex-col justify-between max-w-xl w-full mx-auto py-3 sm:py-5 px-3">
        {/* Progress Tracker */}
        <ProgressBar
          initialCount={initialCount}
          remainingCount={queue.length}
          masteredCount={masteredCount}
          repeatCount={repeatCount}
        />

        {/* Center Card Stage */}
        <div id="deck-wrapper" className="my-auto py-2">
          {currentCard ? (
            <FlashcardDeck
              currentCard={currentCard}
              nextCards={nextCards}
              languageMode={languageMode}
              onSwipeRight={handleSwipeRight}
              onSwipeLeft={handleSwipeLeft}
              isFlipped={isFlipped}
              onToggleFlip={handleToggleFlip}
            />
          ) : (
            <div id="empty-state-view" className="w-full max-w-sm sm:max-w-md mx-auto p-8 rounded-[32px] bg-white border border-slate-200/80 shadow-md text-center">
              <div className="w-16 h-16 mx-auto rounded-3xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 border border-blue-100">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black text-slate-800 mb-1">Semua Kartu Selesai!</h3>
              <p className="text-xs text-slate-500 mb-5">
                Antrean kosong. Semua kata pada sesi ini telah berhasil Anda hafalkan.
              </p>
              <button
                id="btn-restart-empty-state"
                onClick={() => startSessionWithCards(activeCategory.items)}
                className="w-full py-3.5 px-4 rounded-2xl bg-slate-900 hover:bg-black text-white font-bold text-xs transition cursor-pointer shadow-lg"
              >
                Ulangi Sesi Sekarang
              </button>
            </div>
          )}
        </div>

        {/* Bottom Tactile Action Buttons */}
        <div id="action-controls-wrapper">
          <ActionControls
            onSwipeLeft={handleSwipeLeft}
            onToggleFlip={handleToggleFlip}
            onSwipeRight={handleSwipeRight}
            disabled={isCompleted}
          />
        </div>

        {/* Footer Subtext */}
        <footer id="app-footer" className="mt-3 text-center">
          <div className="text-slate-400 text-xs font-semibold bg-white px-4 py-2 rounded-full border border-slate-200/70 shadow-2xs inline-flex items-center gap-1.5 mx-auto">
            <span>Tap to reveal answer</span>
            <span className="text-slate-300">•</span>
            <span>Swipe to verify mastery</span>
          </div>
        </footer>
      </main>

      {/* Completion Victory Modal (Triggered when queue is empty and initialCount > 0) */}
      {isCompleted && (
        <CompletionModal
          stats={sessionStats}
          onResetSession={() => startSessionWithCards(activeCategory.items)}
          onOpenCategoryModal={() => {
            setIsCategoryModalOpen(true);
          }}
          onOpenAddModal={() => {
            setIsAddModalOpen(true);
          }}
        />
      )}

      {/* Category Selection Modal */}
      <CategoryModal
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
        categories={allCategories}
        activeCategoryId={activeCategoryId}
        onSelectCategory={handleSelectCategory}
        customWordCount={customWords.length}
      />

      {/* Add Custom Word Modal */}
      <AddWordModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddWord={handleAddWord}
      />

      {/* Keyboard Shortcuts & Gestures Help Modal */}
      <KeyboardHelpModal
        isOpen={isHelpModalOpen}
        onClose={() => setIsHelpModalOpen(false)}
      />
    </div>
  );
}
