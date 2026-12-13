import { useMemo } from 'react';
import { AnimatedShaderBackground } from '@/components/ui/animated-shader-hero';
import OrbitCardsHero, { type OrbitHeroCard } from '@/components/ui/orbit-cards-hero';
import { INITIAL_25_SLIDES } from '../data/curvedSlides';

interface GreetingPageProps {
  onEnter: (startIndex?: number) => void;
}

const ORBIT_INDICES = [0, 2, 4, 5, 6, 9, 10, 12, 14, 17, 20, 24];

export function GreetingPage({ onEnter }: GreetingPageProps) {
  const orbitCards: OrbitHeroCard[] = useMemo(
    () =>
      ORBIT_INDICES.map((slideIdx) => {
        const slide = INITIAL_25_SLIDES[slideIdx];
        return {
          id: slide.id,
          image: slide.image,
          title: slide.fullTitle,
          subtitle: slide.date,
        };
      }),
    []
  );

  return (
    <OrbitCardsHero
      cards={orbitCards}
      background={<AnimatedShaderBackground />}
      eyebrow="14 October 2026 — 14 December 2026 · Two Months of Us"
      title="To My"
      italicTitle="Favourite Person..."
      subtitle="Some stories are written in books. Ours was written in thousands of little messages."
      body={
        <div className="space-y-3 border-t border-white/12 pt-5 text-center sm:text-left">
          <p className="font-serif text-xl text-[#F4F1EA]/88">
            Happy Two-Month Anniversary, Timida.
          </p>
          <p>
            From a tiny 'Hii' on 1 August to making it official on 14 October and reaching two months together today, you turned ordinary days into my favourite part of every week. This little universe holds twenty-five memories I never want to forget.
          </p>
        </div>
      }
      signature="Always grateful for you, Shaurya"
      ctaLabel="Open Our 25 Memories"
      onCtaClick={() => onEnter(0)}
      onCardClick={(cardIdx) => {
        const targetSlide = ORBIT_INDICES[cardIdx] ?? 0;
        onEnter(targetSlide);
      }}
    />
  );
}
