import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { SLIDES_DATA, STUDENTS_PLAN } from '../data/slidesData';

interface SlideOverviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentSlide: number;
  onSelectSlide: (index: number) => void;
}

export const SlideOverviewModal: React.FC<SlideOverviewModalProps> = ({
  isOpen,
  onClose,
  currentSlide,
  onSelectSlide,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="overview-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="flex max-h-[88vh] w-full max-w-5xl flex-col rounded-2xl border border-white/15 bg-[#0A365E] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <h3
                  id="overview-modal-title"
                  className="font-display text-xl font-bold text-white"
                >
                  Plan des {SLIDES_DATA.length} diapositives · {STUDENTS_PLAN.length} étudiants
                </h3>
                <p className="text-xs text-sky-200/80">
                  Cliquez sur une diapositive ou un intervenant pour y accéder directement.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer le plan"
                className="rounded-lg p-2 text-sky-200 hover:bg-white/10 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6 overflow-y-auto p-6">
              {STUDENTS_PLAN.map((student) => {
                const studentSlides = SLIDES_DATA.filter(
                  (s) => s.student === student.id
                );
                return (
                  <div key={student.id} className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
                      <div className="flex items-center gap-2.5 text-sm font-bold text-[#FDE04F]">
                        <span>{student.label}</span>
                        <span aria-hidden="true" className="text-white/30">
                          ·
                        </span>
                        <span className="text-white">{student.partTitle}</span>
                      </div>
                      <span className="font-mono text-xs tabular-nums text-sky-200/80">
                        {student.slideRange}
                      </span>
                    </div>

                    <div
                      className={`grid grid-cols-1 gap-3 ${
                        studentSlides.length >= 5
                          ? 'sm:grid-cols-2 lg:grid-cols-5'
                          : studentSlides.length === 4
                          ? 'sm:grid-cols-2 lg:grid-cols-4'
                          : 'sm:grid-cols-3'
                      }`}
                    >
                      {studentSlides.map((slide) => {
                        const idx = slide.id - 1;
                        const isActive = idx === currentSlide;
                        return (
                          <button
                            key={slide.id}
                            type="button"
                            onClick={() => {
                              onSelectSlide(idx);
                              onClose();
                            }}
                            className={`group flex flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                              isActive
                                ? 'border-[#FDE04F] bg-[#124D82] shadow-lg'
                                : 'border-white/10 bg-[#072644] hover:border-white/30 hover:bg-[#0D3D6B]'
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2 text-xs">
                                <span className="font-medium text-sky-200">
                                  {slide.section}
                                </span>
                                <span className="font-mono tabular-nums text-[#FDE04F]">
                                  {String(slide.id).padStart(2, '0')} / {SLIDES_DATA.length}
                                </span>
                              </div>
                              <h4 className="mt-2 font-display text-sm font-bold text-white group-hover:text-[#FDE04F] transition-colors">
                                {slide.titlePrefix}
                                <span className="text-[#EF4444]">
                                  {slide.titleHighlight}
                                </span>
                                {slide.titleSuffix}
                              </h4>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
