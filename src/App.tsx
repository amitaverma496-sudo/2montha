import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import CurvedLensCarousel from '@/components/ui/3d-curved-carousel';
import { GreetingPage } from './components/GreetingPage';
import { PasswordGate } from './components/PasswordGate';
import { SecretSurpriseModal } from './components/SecretSurpriseModal';
import { INITIAL_25_SLIDES } from './data/curvedSlides';

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [sessionToken, setSessionToken] = useState<string | null>(null);
  const [entered, setEntered] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [syncTargetIndex, setSyncTargetIndex] = useState<number | undefined>(undefined);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [surpriseOpen, setSurpriseOpen] = useState(false);
  const [surpriseAnswer, setSurpriseAnswer] = useState('');

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const slides = INITIAL_25_SLIDES;
  const current = slides[activeIndex] ?? slides[0];
  const isFinalSlide = activeIndex === slides.length - 1;

  const handleCarouselChange = (idx: number) => {
    setDirection(idx >= activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  const stepFromContent = (delta: 1 | -1) => {
    const next = (activeIndex + delta + slides.length) % slides.length;
    setDirection(delta);
    setActiveIndex(next);
    setSyncTargetIndex(next);
  };

  if (!sessionToken) {
    return (
      <main className="min-h-screen w-full bg-[#070908] text-[#F4F1EA]">
        <PasswordGate
          onUnlock={(token) => {
            setSessionToken(token);
            window.scrollTo({ top: 0, behavior: 'auto' });
          }}
        />
      </main>
    );
  }

  if (!entered) {
    return (
      <main className="min-h-screen w-full bg-[#070908] text-[#F4F1EA]">
        <GreetingPage
          onEnter={(startIdx = 0) => {
            setActiveIndex(startIdx);
            setSyncTargetIndex(startIdx);
            setEntered(true);
            window.scrollTo({ top: 0, behavior: 'auto' });
          }}
        />
      </main>
    );
  }

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen w-full bg-[#070908] text-[#F4F1EA]"
    >
      {/* 3D Curved Lens Carousel */}
      <CurvedLensCarousel
        slides={slides}
        label="Our Little Universe"
        bend={0.55}
        background="#070908"
        ink="#F4F1EA"
        height="clamp(460px, 80svh, 780px)"
        targetIndex={syncTargetIndex}
        onChange={handleCarouselChange}
      />

      {/* Clean Slidable Space for Memory Content Only */}
      <section
        aria-label="Memory Content Space"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
          touchStartY.current = e.touches[0].clientY;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null || touchStartY.current === null) return;
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          const dy = e.changedTouches[0].clientY - touchStartY.current;
          touchStartX.current = null;
          touchStartY.current = null;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
            stepFromContent(dx < 0 ? 1 : -1);
          }
        }}
        className="border-t border-white/10 bg-[#070908]"
      >
        <div className="mx-auto max-w-3xl px-6 py-12 sm:px-8 sm:py-16">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.article
              key={current.id}
              custom={direction}
              initial={{ x: direction > 0 ? 36 : -36, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: direction > 0 ? -36 : 36, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.14}
              onDragEnd={(_, info) => {
                if (info.offset.x < -70) stepFromContent(1);
                else if (info.offset.x > 70) stepFromContent(-1);
              }}
              className="min-h-[220px] select-none"
            >
              <p className="font-mono text-xs tracking-[0.22em] uppercase text-emerald-400/85">
                {String(current.slideNumber).padStart(2, '0')} / {slides.length} · {current.date}
              </p>

              <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-[#F4F1EA] sm:text-4xl">
                {current.fullTitle}
              </h2>

              <p className="mt-6 max-w-prose text-base leading-8 text-[#DCE2DD] sm:text-[17px] sm:leading-8">
                {current.story}
              </p>

              {current.closingNote ? (
                <div className="mt-10 border-t border-white/10 pt-8">
                  <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#D4AF37]">
                    A little note for the last page
                  </p>
                  <p className="mt-4 max-w-prose whitespace-pre-line font-serif text-lg leading-relaxed text-[#F4F1EA]">
                    {current.closingNote}
                  </p>
                </div>
              ) : null}

              {isFinalSlide ? (
                <div
                  className="mt-10 flex justify-center sm:justify-start"
                  onPointerDown={(e) => e.stopPropagation()}
                >
                  <motion.button
                    type="button"
                    onClick={() => setSurpriseOpen(true)}
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : {
                            scale: [1, 1.025, 1],
                            boxShadow: [
                              '0 0 20px rgba(16, 185, 129, 0.22), inset 0 0 12px rgba(16, 185, 129, 0.08)',
                              '0 0 38px rgba(16, 185, 129, 0.50), inset 0 0 18px rgba(16, 185, 129, 0.18)',
                              '0 0 20px rgba(16, 185, 129, 0.22), inset 0 0 12px rgba(16, 185, 129, 0.08)',
                            ],
                            borderColor: [
                              'rgba(52, 211, 153, 0.45)',
                              'rgba(110, 231, 183, 0.90)',
                              'rgba(52, 211, 153, 0.45)',
                            ],
                          }
                    }
                    transition={
                      prefersReducedMotion
                        ? undefined
                        : {
                            duration: 3.1,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }
                    }
                    whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.03 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                    className="inline-flex min-h-[54px] w-full items-center justify-center rounded-full border border-emerald-400/65 bg-emerald-950/80 px-7 py-3.5 text-center text-xs font-medium tracking-[0.22em] uppercase text-[#F4F1EA] shadow-[0_0_26px_rgba(16,185,129,0.28)] transition-colors duration-300 hover:bg-emerald-900/85 focus-visible:outline-2 focus-visible:outline-emerald-400 sm:w-auto sm:px-9"
                  >
                    ONE LAST LITTLE SURPRISE ♡
                  </motion.button>
                </div>
              ) : null}
            </motion.article>
          </AnimatePresence>
        </div>
      </section>

      <SecretSurpriseModal
        open={surpriseOpen}
        answer={surpriseAnswer}
        onAnswerChange={setSurpriseAnswer}
        onClose={() => setSurpriseOpen(false)}
        onReturnToStart={() => {
          setSurpriseOpen(false);
          setSurpriseAnswer('');
          setEntered(false);
          window.scrollTo({ top: 0, behavior: 'auto' });
        }}
      />
    </motion.main>
  );
}

