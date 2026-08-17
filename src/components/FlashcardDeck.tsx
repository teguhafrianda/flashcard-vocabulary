import { useState, useRef, MouseEvent } from 'react';
import { motion, useMotionValue, useTransform, AnimatePresence, PanInfo } from 'motion/react';
import { Volume2, RotateCw, Check, X, Bookmark, Sparkles, Languages } from 'lucide-react';
import { FlashcardItem, LanguageMode } from '../types';
import { speakEnglish } from '../utils/audio';

interface FlashcardDeckProps {
  currentCard: FlashcardItem;
  nextCards: FlashcardItem[];
  languageMode?: LanguageMode;
  onSwipeRight: () => void;
  onSwipeLeft: () => void;
  isFlipped: boolean;
  onToggleFlip: () => void;
}

export const FlashcardDeck = ({
  currentCard,
  nextCards,
  languageMode = 'en-to-id',
  onSwipeRight,
  onSwipeLeft,
  isFlipped,
  onToggleFlip,
}: FlashcardDeckProps) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [exitDirection, setExitDirection] = useState<'left' | 'right' | null>(null);

  // Motion values for smooth physical drag tilt and badges
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-250, 0, 250], [-16, 0, 16]);
  const rightBadgeOpacity = useTransform(x, [20, 100], [0, 1]);
  const leftBadgeOpacity = useTransform(x, [-20, -100], [0, 1]);
  const cardShadow = useTransform(
    x,
    [-200, 0, 200],
    [
      '0 25px 45px -12px rgba(239, 68, 68, 0.3), 0 10px 20px -5px rgba(0, 0, 0, 0.08)',
      '0 20px 40px -10px rgba(0, 0, 0, 0.08), 0 10px 20px -10px rgba(0, 0, 0, 0.04)',
      '0 25px 45px -12px rgba(16, 185, 129, 0.3), 0 10px 20px -5px rgba(0, 0, 0, 0.08)',
    ]
  );

  const hasDragged = useRef(false);

  const handleDragStart = () => {
    hasDragged.current = false;
  };

  const handleDrag = (_: unknown, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 6 || Math.abs(info.offset.y) > 6) {
      hasDragged.current = true;
    }
  };

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const swipeThreshold = 95;
    const velocityThreshold = 400;

    if (info.offset.x > swipeThreshold || info.velocity.x > velocityThreshold) {
      setExitDirection('right');
      setTimeout(() => {
        onSwipeRight();
        setExitDirection(null);
      }, 200);
    } else if (info.offset.x < -swipeThreshold || info.velocity.x < -velocityThreshold) {
      setExitDirection('left');
      setTimeout(() => {
        onSwipeLeft();
        setExitDirection(null);
      }, 200);
    }
  };

  const handleCardClick = () => {
    // Only flip if not currently in a substantial drag motion
    if (!hasDragged.current) {
      onToggleFlip();
    }
  };

  const handlePronounce = (e: MouseEvent) => {
    e.stopPropagation();
    setIsSpeaking(true);
    speakEnglish(currentCard.english, () => setIsSpeaking(false));
  };

  const isEnToId = languageMode === 'en-to-id';

  return (
    <div id="flashcard-stage-container" className="relative w-full max-w-sm sm:max-w-md h-[410px] sm:h-[450px] flex items-center justify-center perspective-1200 select-none mx-auto px-4">
      {/* Visual Stack Layers (Bottom-most cards for tactile stacked physical feel) */}
      {nextCards.slice(0, 2).map((card, index) => {
        const depthIndex = index + 1; // 1 or 2
        const scale = 1 - depthIndex * 0.04;
        const translateY = depthIndex * 14;
        const opacity = depthIndex === 1 ? 0.7 : 0.4;

        return (
          <div
            key={card.id || `stack-${depthIndex}`}
            className="absolute inset-0 max-w-sm sm:max-w-md h-[390px] sm:h-[420px] m-auto bg-white rounded-[32px] border border-slate-200/70 shadow-md transition-all duration-300 pointer-events-none"
            style={{
              transform: `translateY(${translateY}px) scale(${scale})`,
              opacity,
              zIndex: 10 - depthIndex,
            }}
          >
            {/* Minimal top indicator on stacked cards */}
            <div className="p-7 opacity-40 flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
                {card.category || (isEnToId ? 'English → Indo' : 'Indo → English')}
              </span>
              <div className="w-7 h-7 rounded-full bg-slate-100" />
            </div>
          </div>
        );
      })}

      {/* Main Active Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${currentCard.id}-${languageMode}`}
          id={`active-flashcard-${currentCard.id}`}
          className="absolute inset-0 max-w-sm sm:max-w-md h-[390px] sm:h-[420px] m-auto cursor-grab active:cursor-grabbing z-20"
          style={{ x, rotate, boxShadow: cardShadow }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.8}
          onDragStart={handleDragStart}
          onDrag={handleDrag}
          onDragEnd={handleDragEnd}
          onClick={handleCardClick}
          initial={{ scale: 0.94, y: 15, opacity: 0 }}
          animate={{
            scale: 1,
            y: 0,
            opacity: 1,
            x: exitDirection === 'right' ? 450 : exitDirection === 'left' ? -450 : 0,
          }}
          exit={{
            x: exitDirection === 'right' ? 500 : -500,
            opacity: 0,
            scale: 0.85,
            rotate: exitDirection === 'right' ? 22 : -22,
            transition: { duration: 0.22, ease: 'easeOut' },
          }}
          transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        >
          {/* Visual Swipe Status Badges Over Card during Drag */}
          <motion.div
            id="badge-swipe-right-indicator"
            style={{ opacity: rightBadgeOpacity }}
            className="absolute top-6 left-6 z-30 pointer-events-none border-2 border-emerald-500 bg-emerald-500 text-white font-black text-xs sm:text-sm px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 -rotate-12 uppercase tracking-wider"
          >
            <Check className="w-4 h-4 stroke-[3]" />
            <span>Sudah Hafal</span>
          </motion.div>

          <motion.div
            id="badge-swipe-left-indicator"
            style={{ opacity: leftBadgeOpacity }}
            className="absolute top-6 right-6 z-30 pointer-events-none border-2 border-rose-500 bg-rose-500 text-white font-black text-xs sm:text-sm px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 rotate-12 uppercase tracking-wider"
          >
            <X className="w-4 h-4 stroke-[3]" />
            <span>Ulangi Lagi</span>
          </motion.div>

          {/* 3D Flip Card Container */}
          <div
            id="card-flip-inner"
            className="relative w-full h-full transform-style-3d transition-transform duration-500 ease-out"
            style={{
              transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
              transformStyle: 'preserve-3d',
              WebkitTransformStyle: 'preserve-3d',
            }}
          >
            {/* FRONT SIDE (Default Visible Face at 0deg) */}
            <div
              id="card-side-front"
              className="card-face card-face-front absolute inset-0 w-full h-full bg-white text-slate-800 rounded-[32px] border border-slate-200/80 p-7 sm:p-8 flex flex-col justify-between shadow-2xs overflow-hidden"
              style={{
                backgroundColor: '#FFFFFF',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(0deg)',
              }}
            >
              {/* Card Header Info */}
              <div className="flex items-center justify-between z-10">
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-slate-400">
                    {isEnToId ? 'Language: English' : 'Bahasa: Indonesia'}
                  </span>
                </div>

                {/* Pronounce Audio Button (Only in EN face or if available) */}
                {isEnToId ? (
                  <button
                    id="btn-audio-pronounce"
                    onClick={handlePronounce}
                    title="Dengarkan pengucapan kata (Audio TTS)"
                    className={`p-2.5 rounded-2xl transition-all border cursor-pointer ${
                      isSpeaking
                        ? 'bg-blue-600 text-white border-blue-600 scale-110 shadow-md shadow-blue-200'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200/70 hover:text-blue-600'
                    }`}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                ) : (
                  <div className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold tracking-wider uppercase border border-blue-100">
                    Tebak English
                  </div>
                )}
              </div>

              {/* Main Center Text */}
              <div className="my-auto text-center z-10 px-2 py-4">
                <div className="inline-flex items-center gap-1 mb-2 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-blue-50 text-blue-600 border border-blue-100">
                  <Bookmark className="w-3 h-3 text-blue-500" />
                  {currentCard.partOfSpeech || 'Word'}
                </div>

                {/* Question Text based on Mode */}
                <h2 className="text-3xl sm:text-5xl font-black text-slate-800 tracking-tight leading-tight mb-2">
                  {isEnToId ? currentCard.english : currentCard.indonesian}
                </h2>

                {isEnToId && currentCard.phonetic && (
                  <div className="inline-block mt-1 px-3 py-1 rounded-full bg-slate-50 border border-slate-100 text-xs font-mono text-slate-400">
                    {currentCard.phonetic}
                  </div>
                )}

                {!isEnToId && (
                  <p className="text-xs text-slate-400 mt-2 font-medium">
                    Ketuk kartu untuk melihat kata bahasa Inggris & pengucapannya
                  </p>
                )}
              </div>

              {/* Card Footer Guidance */}
              <div className="z-10 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 font-medium">
                <span className="flex items-center gap-1.5 text-slate-500">
                  <RotateCw className="w-3.5 h-3.5 text-blue-500" /> Ketuk untuk terjemahan
                </span>
                <span className="text-[11px] text-slate-400">Geser ↔ untuk respon</span>
              </div>
            </div>

            {/* BACK SIDE (Flipped Answer Face at 180deg) */}
            <div
              id="card-side-back"
              className="card-face card-face-back absolute inset-0 w-full h-full bg-[#E0F2FE] text-[#0369a1] rounded-[32px] border border-blue-200/70 p-7 sm:p-8 flex flex-col justify-between shadow-2xs overflow-hidden"
              style={{
                backgroundColor: '#E0F2FE',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
            >
              {/* Header on back */}
              <div className="flex items-center justify-between z-10">
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-blue-500">
                    {isEnToId ? 'Bahasa: Indonesia' : 'Language: English'}
                  </span>
                </div>

                <button
                  id="btn-audio-pronounce-back"
                  onClick={handlePronounce}
                  title="Dengarkan pengucapan kata bahasa Inggris"
                  className="p-2.5 rounded-2xl bg-white hover:bg-blue-50 text-blue-600 border border-blue-200 transition cursor-pointer shadow-2xs"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              {/* Main Translation */}
              <div className="my-auto z-10 py-2">
                <div className="text-center mb-3">
                  <span className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-1 block">
                    {isEnToId ? currentCard.english : currentCard.indonesian}
                  </span>
                  <h3 className="text-3xl sm:text-4xl font-black text-blue-950 leading-snug">
                    {isEnToId ? currentCard.indonesian : currentCard.english}
                  </h3>
                  {!isEnToId && currentCard.phonetic && (
                    <div className="inline-block mt-1.5 px-3 py-0.5 rounded-full bg-white/70 text-xs font-mono text-blue-700">
                      {currentCard.phonetic}
                    </div>
                  )}
                </div>

                {/* Example Sentence Container */}
                {currentCard.exampleSentence && (
                  <div className="bg-white/80 backdrop-blur-xs p-4 rounded-2xl border border-blue-100/90 shadow-2xs">
                    <p className="text-xs font-medium text-slate-700 italic mb-1">
                      "{currentCard.exampleSentence}"
                    </p>
                    {currentCard.exampleTranslation && (
                      <p className="text-[11px] text-blue-700 font-medium">
                        → {currentCard.exampleTranslation}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Bottom Instruction */}
              <div className="z-10 pt-4 border-t border-blue-200/50 flex items-center justify-between text-xs text-blue-400 font-medium">
                <span className="flex items-center gap-1.5 text-blue-600">
                  <RotateCw className="w-3.5 h-3.5 text-blue-500" /> Ketuk untuk kembali
                </span>
                <span className="text-[11px] text-blue-600 font-bold">Swipe Kanan = Hafal</span>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

