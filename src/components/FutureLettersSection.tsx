import { useState } from 'react';
import { FutureLetter } from '../types/memory';

interface FutureLettersSectionProps {
  letters: FutureLetter[];
}

export function FutureLettersSection({ letters }: FutureLettersSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(letters[0]?.id ?? '');
  const activeLetter = letters.find((l) => l.id === selectedId) ?? letters[0];

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-8 border-b border-white/10 pb-6">
        <p className="text-xs tracking-[0.22em] uppercase text-[#D4AF37]">
          Original Letters · From Shaurya to Timida
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium text-[#F4F1EA] sm:text-5xl">
          Our Future Letters
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9CA6A0]">
          Four quiet letters written for today, six months from now, our future selves, and
          every tiny detail I never want to misplace.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Letter Selector Column */}
        <div className="space-y-3 lg:col-span-4">
          {letters.map((letter, idx) => {
            const isSelected = letter.id === activeLetter.id;
            return (
              <button
                key={letter.id}
                type="button"
                onClick={() => setSelectedId(letter.id)}
                className={`w-full rounded-xl border p-4 text-left transition-colors ${
                  isSelected
                    ? 'border-emerald-400/60 bg-emerald-950/50'
                    : 'border-white/10 bg-[#111513] hover:border-white/25'
                }`}
              >
                <span className="font-mono text-xs text-[#D4AF37] tabular-nums">
                  Letter {String(idx + 1).padStart(2, '0')}
                </span>
                <h2 className="mt-1 font-serif text-xl text-[#F4F1EA]">{letter.title}</h2>
                <p className="mt-0.5 text-xs text-[#9CA6A0]">{letter.subtitle}</p>
              </button>
            );
          })}
        </div>

        {/* Letter Reading Column */}
        <article className="rounded-2xl border border-white/10 bg-[#111513] p-7 shadow-2xl sm:p-12 lg:col-span-8">
          <p className="text-xs tracking-widest uppercase text-emerald-400">
            {activeLetter.subtitle}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium text-[#F4F1EA] sm:text-4xl">
            {activeLetter.title}
          </h2>

          <div className="mt-8 border-t border-white/10 pt-7">
            <p className="font-serif text-xl italic text-[#D4AF37]">
              {activeLetter.salutation}
            </p>

            <div className="mt-5 space-y-5 text-[15px] leading-relaxed text-[#DCE2DD] sm:text-base sm:leading-8">
              {activeLetter.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <p className="mt-8 whitespace-pre-line font-serif text-xl italic text-emerald-300">
              {activeLetter.signOff}
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
