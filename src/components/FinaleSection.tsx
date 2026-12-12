import { motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';

interface FinaleSectionProps {
  onReplay: () => void;
  reducedMotion: boolean;
}

export function FinaleSection({ onReplay, reducedMotion }: FinaleSectionProps) {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-[#070908] px-4 py-16 sm:px-8 sm:py-24">
      {/* Subtle emerald and obsidian radial backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(6,78,59,0.32)_0%,transparent_60%)]"
      />

      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Animated delicate central heart */}
        <div className="mb-10 flex flex-col items-center text-center">
          <motion.div
            animate={
              reducedMotion
                ? undefined
                : {
                    scale: [1, 1.07, 1],
                  }
            }
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="flex h-20 w-20 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-950/50 shadow-[0_0_45px_rgba(16,185,129,0.22)]"
          >
            <svg
              viewBox="0 0 64 64"
              className="h-10 w-10 text-emerald-400"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M32 54C32 54 10 39.6 10 23.2C10 15.8 15.6 10 22.8 10C27.2 10 30.6 12.2 32 15.2C33.4 12.2 36.8 10 41.2 10C48.4 10 54 15.8 54 23.2C54 39.6 32 54 32 54Z"
                stroke="currentColor"
                strokeWidth="2.2"
                fill="rgba(16,185,129,0.16)"
              />
              <circle cx="32" cy="27" r="2.2" fill="#D4AF37" />
            </svg>
          </motion.div>

          <p className="mt-6 text-xs tracking-[0.24em] uppercase text-[#D4AF37]">
            14.10.2026 — 14.12.2026
          </p>

          <h1 className="mt-3 font-serif text-4xl font-medium text-[#F4F1EA] sm:text-5xl lg:text-6xl">
            And That’s Only The Beginning...
          </h1>
        </div>

        {/* Closing Anniversary Letter */}
        <article className="rounded-2xl border border-white/10 bg-[#111513]/92 p-7 shadow-2xl sm:p-12">
          <div className="space-y-5 text-[15px] leading-relaxed text-[#DCE2DD] sm:text-base sm:leading-8">
            <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:text-emerald-400">
              Reaching two months with you feels both effortlessly natural and quietly
              extraordinary. Looking back at how everything grew—from a single “Hii” and my
              terrible “Chwanprash?” guess on 3 September, through all the laughter of our
              Obsession Era, our shared songs, the unforgettable turning points of 10, 14, and
              19 October, our ring talks, and the hilarious comfort of the Pillow
              Chronicles—I realize how deeply these first two months have shaped my days.
            </p>
            <p>
              What I am most grateful for isn’t just the big milestone dates, though I will
              always hold them close. It is the little moments woven in between: the ordinary
              evenings that softened the moment your name popped up on my screen, the inside
              jokes that made me smile to myself, and the quiet reassurance of knowing two
              people genuinely pay attention to each other’s worlds.
            </p>
            <p>
              I adore who you are as an individual—your humour, your shy sweetness, your
              signature emerald, black, and grey palette, your love for Annabelle and horror
              stories, the poetry of White Nights, and the music living inside your heart. I
              never want you to feel pressured to be anything other than completely yourself
              with me.
            </p>
            <p>
              These hundred-plus memories are only the opening volume. There are still
              countless conversations we haven’t had yet, new songs waiting to be traded, more
              silly jokes waiting to happen, and many gentle milestones still ahead on blank
              calendars. Thank you for making these first two months unforgettable.
            </p>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8 text-center">
            <p className="font-serif text-2xl font-medium text-[#F4F1EA] sm:text-3xl">
              Happy Two Months, My Timida. ❤️
            </p>
            <p className="mt-2 font-mono text-sm tracking-widest text-[#D4AF37] tabular-nums">
              14.10.2026 — 14.12.2026
            </p>
            <p className="mt-6 font-serif text-xl italic text-emerald-300">
              With all my love,
              <br />
              Your Shaurya.
            </p>
          </div>
        </article>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex min-h-[48px] items-center justify-center gap-3 rounded-lg border border-emerald-500/40 bg-emerald-950/70 px-7 py-3.5 text-sm font-medium tracking-widest uppercase text-[#F4F1EA] transition-all hover:border-emerald-400 hover:bg-emerald-900/80 focus-visible:outline-2 focus-visible:outline-emerald-400"
          >
            <RotateCcw className="h-4 w-4" />
            <span>RELIVE OUR STORY AGAIN</span>
          </button>
        </div>
      </div>
    </section>
  );
}
