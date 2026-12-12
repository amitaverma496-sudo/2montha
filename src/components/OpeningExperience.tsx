import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowLeft, Heart } from 'lucide-react';

interface OpeningExperienceProps {
  onComplete: () => void;
  reducedMotion: boolean;
}

export function OpeningExperience({ onComplete, reducedMotion }: OpeningExperienceProps) {
  const [screen, setScreen] = useState<1 | 2 | 3 | 4>(1);
  const [isOpeningBurst, setIsOpeningBurst] = useState(false);

  const handleOpenUniverse = () => {
    if (reducedMotion) {
      setScreen(2);
      return;
    }
    setIsOpeningBurst(true);
    setTimeout(() => {
      setIsOpeningBurst(false);
      setScreen(2);
    }, 650);
  };

  const transition = reducedMotion
    ? { duration: 0.05 }
    : { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#070908] text-[#F4F1EA]">
      {/* Subtle atmospheric backdrop on Screen 1 */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/src/assets/images/hero_emerald_universe_1797067765296.jpg"
          alt="Emerald and gold night sky above still water"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-25 transition-opacity duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070908]/80 via-[#070908]/85 to-[#070908]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,78,59,0.24)_0%,transparent_65%)]" />
      </div>

      {/* Top quiet progress indicator */}
      {screen > 1 && (
        <div className="relative z-20 mx-auto flex max-w-4xl items-center justify-between px-6 pt-6 sm:px-10">
          <button
            type="button"
            onClick={() => setScreen((prev) => (prev > 1 ? ((prev - 1) as 1 | 2 | 3 | 4) : 1))}
            className="inline-flex min-h-[40px] items-center gap-2 text-sm text-[#9CA6A0] transition-colors hover:text-[#F4F1EA] focus-visible:outline-2 focus-visible:outline-emerald-500"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </button>
          <div className="flex items-center gap-3 text-xs tracking-widest uppercase text-[#9CA6A0] tabular-nums">
            <span>Prelude</span>
            <span aria-hidden="true">·</span>
            <span>{screen} / 4</span>
          </div>
          <button
            type="button"
            onClick={onComplete}
            className="min-h-[40px] text-sm text-[#9CA6A0] underline decoration-white/20 underline-offset-4 transition-colors hover:text-[#F4F1EA] focus-visible:outline-2 focus-visible:outline-emerald-500"
          >
            Skip to Book
          </button>
        </div>
      )}

      <div className="relative z-10 flex min-h-[calc(100vh-4rem)] items-center justify-center px-6 py-12 sm:px-10">
        <AnimatePresence mode="wait">
          {screen === 1 && (
            <motion.section
              key="screen-1"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
              transition={transition}
              className="mx-auto flex max-w-3xl flex-col items-center text-center"
            >
              <p className="mb-6 text-xs tracking-[0.25em] uppercase text-[#D4AF37]">
                14 October 2026 — 14 December 2026
              </p>

              <h1 className="font-serif text-4xl font-medium tracking-tight text-[#F4F1EA] sm:text-6xl lg:text-7xl">
                To My Favourite Person...
              </h1>

              <motion.p
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reducedMotion ? 0 : 0.45, ...transition }}
                className="mt-8 max-w-xl font-serif text-xl italic leading-relaxed text-[#D8DDD9] sm:text-2xl"
              >
                Some stories are written in books.
                <br />
                Ours was written in thousands of little messages.
              </motion.p>

              <motion.div
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reducedMotion ? 0 : 0.85, ...transition }}
                className="mt-12 flex flex-col items-center gap-5"
              >
                <button
                  type="button"
                  onClick={handleOpenUniverse}
                  disabled={isOpeningBurst}
                  className="group relative inline-flex min-h-[48px] items-center justify-center gap-3 rounded-lg border border-emerald-400/40 bg-emerald-950/70 px-8 py-4 text-sm font-medium tracking-widest uppercase text-[#F4F1EA] shadow-[0_0_35px_rgba(16,185,129,0.22)] transition-all duration-200 hover:border-emerald-400/75 hover:bg-emerald-900/80 hover:shadow-[0_0_45px_rgba(16,185,129,0.38)] focus-visible:outline-2 focus-visible:outline-emerald-400"
                >
                  <span>OPEN OUR LITTLE UNIVERSE ♡</span>
                </button>

                <button
                  type="button"
                  onClick={onComplete}
                  className="min-h-[40px] text-xs tracking-wider text-[#9CA6A0] transition-colors hover:text-[#F4F1EA]"
                >
                  Enter the Archive Directly
                </button>
              </motion.div>
            </motion.section>
          )}

          {screen === 2 && (
            <motion.section
              key="screen-2"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
              transition={transition}
              className="mx-auto w-full max-w-2xl rounded-2xl border border-white/10 bg-[#111513]/90 p-8 shadow-2xl backdrop-blur-md sm:p-12"
            >
              <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-xs tracking-[0.2em] uppercase text-emerald-400">
                  A Personal Letter
                </span>
                <Heart className="h-4 w-4 text-[#D4AF37]" />
              </div>

              <h2 className="font-serif text-3xl font-medium text-[#F4F1EA] sm:text-4xl">
                My dearest Timida,
              </h2>

              <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-[#D6DCD7] sm:text-base sm:leading-7">
                <p>
                  If someone had told me back on 3 September—right when you sent a tiny
                  “Hii” and challenged me with “Hume pehchano”—that two months later I would
                  be building an entire little universe just to hold our conversations, I might
                  have laughed in disbelief. Yet here I am, because without making any grand
                  noise about it, you quietly became one of the most important parts of my
                  everyday life.
                </p>
                <p>
                  What amazes me most is how ordinary hours stopped feeling ordinary the moment
                  you were part of them. A random afternoon check-in, an absurd inside joke, a
                  song shared between tasks, or late-evening banter over pillows turned plain
                  days into something I genuinely look forward to waking up for. You have this
                  rare gift of making even the simplest conversation feel warm, lively, and
                  worth keeping.
                </p>
                <p>
                  I adore everything that makes you unmistakably you—your quick humour, the
                  playful spark behind “Obsession,” the sweet shyness hidden inside “Timida,”
                  your love for emerald, black, and grey, your fascinating fondness for
                  Annabelle and horror stories, your appreciation for White Nights and acoustic
                  guitar melodies, and the steady kindness underneath all of your teasing.
                </p>
                <p>
                  I am endlessly grateful that our paths crossed the way they did. More than
                  anything, I want us to keep creating calm, funny, deeply meaningful
                  memories—one unhurried conversation at a time.
                </p>
              </div>

              <div className="mt-8 flex flex-col justify-between gap-6 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
                <p className="font-serif text-lg italic text-[#D4AF37]">
                  Always glad it was you, Shaurya
                </p>
                <button
                  type="button"
                  onClick={() => setScreen(3)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-emerald-700 px-6 py-2.5 text-sm font-medium text-[#F4F1EA] transition-colors hover:bg-emerald-600 focus-visible:outline-2 focus-visible:outline-emerald-400"
                >
                  <span>Continue</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.section>
          )}

          {screen === 3 && (
            <motion.section
              key="screen-3"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
              transition={transition}
              className="mx-auto w-full max-w-2xl rounded-2xl border border-white/10 bg-[#111513]/90 p-8 shadow-2xl backdrop-blur-md sm:p-12"
            >
              <div className="mb-6 flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#D4AF37]">
                <span>14 October 2026</span>
                <span aria-hidden="true">·</span>
                <span>14 December 2026</span>
              </div>

              <h2 className="font-serif text-3xl font-medium text-[#F4F1EA] sm:text-5xl">
                Two Months. Countless Little Moments.
              </h2>

              <div className="mt-7 grid grid-cols-1 gap-4 border-y border-white/10 py-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#9CA6A0]">
                    Where Us Officially Began
                  </p>
                  <p className="mt-1 font-serif text-2xl text-emerald-400 tabular-nums">
                    14 October 2026
                  </p>
                  <p className="mt-1 text-sm text-[#B7C0BA]">
                    Our girlfriend-boyfriend milestone—the day everything aligned.
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#9CA6A0]">
                    Celebrating Today
                  </p>
                  <p className="mt-1 font-serif text-2xl text-[#D4AF37] tabular-nums">
                    14 December 2026
                  </p>
                  <p className="mt-1 text-sm text-[#B7C0BA]">
                    Two months of laughter, patience, music, and growing close.
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#D6DCD7] sm:text-base sm:leading-7">
                <p>
                  Two months might look small on a calendar, yet between 14 October 2026 and
                  14 December 2026, you filled sixty-one days with more warmth, laughter, and
                  genuine happiness than most people gather in half a year.
                </p>
                <p>
                  Today isn’t just about counting dates—it is about appreciating how deeply
                  loved, heard, and cherished you deserve to feel every single day. Thank you
                  for choosing me on 14 October, and for making every day since feel lighter
                  simply by being yourself.
                </p>
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  type="button"
                  onClick={() => setScreen(4)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-emerald-700 px-6 py-2.5 text-sm font-medium text-[#F4F1EA] transition-colors hover:bg-emerald-600 focus-visible:outline-2 focus-visible:outline-emerald-400"
                >
                  <span>One Last Note</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.section>
          )}

          {screen === 4 && (
            <motion.section
              key="screen-4"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
              transition={transition}
              className="mx-auto flex w-full max-w-2xl flex-col items-center rounded-2xl border border-emerald-500/25 bg-[#111513]/92 p-8 text-center shadow-2xl backdrop-blur-md sm:p-14"
            >
              <span className="text-xs tracking-[0.22em] uppercase text-emerald-400">
                Before You Begin
              </span>

              <h2 className="mt-4 font-serif text-3xl font-medium text-[#F4F1EA] sm:text-4xl">
                Our Little Universe
              </h2>

              <p className="mt-3 text-sm text-[#9CA6A0]">
                Two people. Countless conversations. A thousand little reasons to smile.
              </p>

              <blockquote className="my-8 border-y border-white/10 py-7 font-serif text-xl italic leading-relaxed text-[#EAE7DF] sm:text-2xl">
                “This little universe is made from pieces of us. Some are big memories, some
                are silly conversations, and some are tiny details that might seem ordinary to
                everyone else. But to me, they deserve their own little place forever.”
              </blockquote>

              <button
                type="button"
                onClick={onComplete}
                className="inline-flex min-h-[48px] items-center justify-center gap-3 rounded-lg bg-emerald-700 px-8 py-3.5 text-sm font-medium tracking-widest uppercase text-[#F4F1EA] shadow-[0_0_30px_rgba(16,185,129,0.28)] transition-all hover:bg-emerald-600 focus-visible:outline-2 focus-visible:outline-emerald-400"
              >
                <span>LET’S REVISIT OUR STORY</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
