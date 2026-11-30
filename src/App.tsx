import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { User } from 'firebase/auth';
import { SLIDES_DATA, getStudentLabel } from './data/slidesData';
import { initAuth } from './lib/googleAuth';
import { SlideDeckContent } from './components/SlideDeckContent';
import { SlideOverviewModal } from './components/SlideOverviewModal';
import { GoogleSlidesModal } from './components/GoogleSlidesModal';

const TOTAL_SLIDES = SLIDES_DATA.length;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 48 : -48,
    opacity: 0,
    scale: 0.99,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.36,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -48 : 48,
    opacity: 0,
    scale: 0.99,
    transition: {
      duration: 0.24,
      ease: [0.4, 0, 1, 1] as const,
    },
  }),
};

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [showOverview, setShowOverview] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = initAuth(
      (signedInUser, token) => {
        setUser(signedInUser);
        setAccessToken(token);
      },
      (signedInUser) => {
        setUser(signedInUser);
        setAccessToken(null);
      }
    );
    return () => unsubscribe();
  }, []);

  const goToSlide = useCallback((nextIndex: number) => {
    setCurrentIndex((prev) => {
      const clamped = Math.max(0, Math.min(TOTAL_SLIDES - 1, nextIndex));
      if (clamped === prev) return prev;
      setDirection(clamped > prev ? 1 : -1);
      return clamped;
    });
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => {
      if (prev >= TOTAL_SLIDES - 1) return prev;
      setDirection(1);
      return prev + 1;
    });
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => {
      if (prev <= 0) return prev;
      setDirection(-1);
      return prev - 1;
    });
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (typeof document === 'undefined') return;
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () =>
      document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (showOverview || showExportModal) {
        if (e.key === 'Escape') {
          setShowOverview(false);
          setShowExportModal(false);
        }
        return;
      }

      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
        case ' ':
          e.preventDefault();
          nextSlide();
          break;
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          prevSlide();
          break;
        case 'Home':
          e.preventDefault();
          goToSlide(0);
          break;
        case 'End':
          e.preventDefault();
          goToSlide(TOTAL_SLIDES - 1);
          break;
        case 'f':
        case 'F':
          toggleFullscreen();
          break;
        case 'g':
        case 'G':
          setShowOverview((v) => !v);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    nextSlide,
    prevSlide,
    goToSlide,
    toggleFullscreen,
    showOverview,
    showExportModal,
  ]);

  const currentSlideMeta = SLIDES_DATA[currentIndex];
  const progressPct = ((currentIndex + 1) / TOTAL_SLIDES) * 100;

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex h-screen flex-col overflow-hidden bg-gradient-to-br from-[#07233D] via-[#0A365E] to-[#114E86] text-white">
        {/* Main Presentation Stage (no top bar) */}
        <main className="relative flex min-h-0 flex-1 flex-col items-center justify-center overflow-hidden px-4 py-4 sm:px-6 sm:py-5">
          <div className="relative flex h-full w-full max-w-[1260px] flex-col overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#0A365E] via-[#0B3C68] to-[#13548E] shadow-2xl">
            {/* Moroccan flag ribbon line along top edge */}
            <div className="flex h-1.5 w-full shrink-0">
              <div className="h-full w-3/4 bg-[#C12B2A]" />
              <div className="h-full w-1/4 bg-[#006233]" />
            </div>

            {/* Animated slide progress bar */}
            <div className="h-0.5 w-full shrink-0 bg-white/10">
              <motion.div
                className="h-full bg-[#FDE04F]"
                initial={false}
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            {/* Subtle pitch geometry SVG lines in backdrop */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 650"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
              preserveAspectRatio="none"
            >
              <circle
                cx="600"
                cy="325"
                r="140"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              <line
                x1="600"
                y1="0"
                x2="600"
                y2="650"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              <rect
                x="24"
                y="24"
                width="1152"
                height="602"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
            </svg>

            {/* Animated Slide Content Viewport */}
            <div className="relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto p-5 sm:p-7 lg:p-8">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="flex min-h-0 flex-1 flex-col"
                >
                  <SlideDeckContent
                    slideIndex={currentIndex}
                    onGoToSlide={goToSlide}
                    onOpenExport={() => setShowExportModal(true)}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </main>

        {/* Bottom Presenter Control Bar (no Lecture auto, no Notes) */}
        <footer className="shrink-0 border-t border-white/10 bg-[#061F36]/90 px-4 py-2.5 backdrop-blur-md sm:px-6">
          <div className="mx-auto flex max-w-[1260px] flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                disabled={currentIndex === 0}
                aria-label="Diapositive précédente"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 text-xs font-semibold text-white hover:bg-white/15 disabled:opacity-35 transition-colors whitespace-nowrap"
              >
                <ChevronLeft className="h-4 w-4" />
                Précédent
              </button>
              <button
                type="button"
                onClick={nextSlide}
                disabled={currentIndex === TOTAL_SLIDES - 1}
                aria-label="Diapositive suivante"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#FDE04F] px-3.5 text-xs font-bold text-[#072644] hover:bg-[#FBCD2D] disabled:opacity-35 transition-colors whitespace-nowrap"
              >
                Suivant
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {/* Slide Dots + Student indicator */}
            <div className="hidden md:flex items-center gap-3">
              {currentIndex > 0 && currentIndex < TOTAL_SLIDES - 1 && (
                <span className="text-xs font-semibold text-[#FDE04F]">
                  {getStudentLabel(currentSlideMeta.student)}
                </span>
              )}
              <div className="flex items-center gap-1.5">
                {SLIDES_DATA.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    aria-label={`Aller à la diapositive ${slide.id}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === currentIndex
                        ? 'w-6 bg-[#FDE04F]'
                        : 'w-2 bg-white/25 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>
              <span className="font-mono text-xs font-bold tabular-nums text-sky-100">
                {String(currentIndex + 1).padStart(2, '0')} / {TOTAL_SLIDES}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowOverview(true)}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 text-xs font-medium text-sky-100 hover:bg-white/15 transition-colors whitespace-nowrap"
              >
                <LayoutGrid className="h-4 w-4" />
                Plan ({TOTAL_SLIDES})
              </button>
              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={
                  isFullscreen ? 'Quitter le plein écran' : 'Mode plein écran'
                }
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-sky-100 hover:bg-white/15 transition-colors"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-4 w-4" />
                ) : (
                  <Maximize2 className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </footer>

        {/* Modals */}
        <SlideOverviewModal
          isOpen={showOverview}
          onClose={() => setShowOverview(false)}
          currentSlide={currentIndex}
          onSelectSlide={goToSlide}
        />

        <GoogleSlidesModal
          isOpen={showExportModal}
          onClose={() => setShowExportModal(false)}
          user={user}
          accessToken={accessToken}
          onAuthSuccess={(u, tok) => {
            setUser(u);
            setAccessToken(tok);
          }}
          onLogout={() => {
            setUser(null);
            setAccessToken(null);
          }}
        />
      </div>
    </MotionConfig>
  );
}
