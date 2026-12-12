"use client";

import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";

export interface OrbitHeroCard {
  id: string;
  image: string;
  title: string;
  subtitle?: string;
}

export interface OrbitCardsHeroProps {
  cards: OrbitHeroCard[];
  eyebrow?: string;
  title?: string;
  italicTitle?: string;
  subtitle?: string;
  body?: ReactNode;
  signature?: string;
  ctaLabel?: string;
  onCtaClick?: () => void;
  onCardClick?: (index: number) => void;
  speed?: number;
  className?: string;
  style?: CSSProperties;
}

export default function OrbitCardsHero({
  cards,
  eyebrow = "14 October 2026 — 14 December 2026",
  title = "To My",
  italicTitle = "Favourite Person...",
  subtitle = "Some stories are written in books. Ours was written in thousands of little messages.",
  body,
  signature,
  ctaLabel = "Open Our 25 Memories",
  onCtaClick,
  onCardClick,
  speed = 0.12,
  className,
  style,
}: OrbitCardsHeroProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const pointerRef = useRef({ tx: 0, ty: 0, x: 0, y: 0, hover: false });
  const phaseOffsetRef = useRef(0);
  const dragRef = useRef({ active: false, lastX: 0 });

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage || cards.length === 0) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = stage.clientWidth || 1024;
    let height = stage.clientHeight || 760;

    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect) {
        width = Math.max(1, rect.width);
        height = Math.max(1, rect.height);
      }
    });
    ro.observe(stage);

    let raf = 0;
    let last = performance.now();
    let angle = 0;

    const updateCards = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;

      const p = pointerRef.current;
      p.x += (p.tx - p.x) * 0.08;
      p.y += (p.ty - p.y) * 0.08;

      if (!reduced.matches && !dragRef.current.active) {
        const rate = p.hover ? speed * 0.35 : speed;
        angle += dt * rate;
      }

      const count = cards.length;
      const isCompact = width < 640;
      const rx = isCompact ? width * 0.44 : Math.min(width * 0.43, 620);
      const ry = isCompact ? height * 0.38 : Math.min(height * 0.38, 340);
      const cardW = isCompact ? 86 : Math.min(144, Math.max(110, width * 0.11));
      const cardH = Math.round(cardW * 1.28);

      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const theta = angle + phaseOffsetRef.current + (i / count) * Math.PI * 2;
        const cos = Math.cos(theta);
        const sin = Math.sin(theta);

        // Orbit around the outer halo so center greeting stays crisp and readable
        const x = cos * rx + p.x * (22 * (0.4 + (sin + 1) * 0.5));
        const y = sin * ry + p.y * (14 * (0.4 + (sin + 1) * 0.5));

        // Depth factor from -1 (top/back arc) to +1 (bottom/front arc)
        const depth = (sin + 1) * 0.5;
        const scale = 0.72 + depth * 0.34;
        const opacity = 0.28 + depth * 0.66;
        const tiltDeg = cos * 11;
        const zIdx = Math.round(1 + depth * 12);

        el.style.width = `${cardW}px`;
        el.style.height = `${cardH}px`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIdx);
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)}) rotate(${tiltDeg.toFixed(2)}deg)`;
      }

      if (!reduced.matches) {
        raf = requestAnimationFrame(updateCards);
      }
    };

    raf = requestAnimationFrame(updateCards);

    const onReducedChange = () => {
      cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(updateCards);
    };
    reduced.addEventListener("change", onReducedChange);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      reduced.removeEventListener("change", onReducedChange);
    };
  }, [cards.length, speed]);

  return (
    <section
      ref={stageRef}
      aria-label="Hero"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        pointerRef.current.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        if (dragRef.current.active) {
          const dx = e.clientX - dragRef.current.lastX;
          dragRef.current.lastX = e.clientX;
          phaseOffsetRef.current += dx * 0.004;
        }
      }}
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest("button, a")) return;
        dragRef.current.active = true;
        dragRef.current.lastX = e.clientX;
      }}
      onPointerUp={() => {
        dragRef.current.active = false;
      }}
      onPointerLeave={() => {
        dragRef.current.active = false;
        pointerRef.current.tx = 0;
        pointerRef.current.ty = 0;
      }}
      style={{
        fontFamily: '"Inter", ui-sans-serif, system-ui, sans-serif',
        ...style,
      }}
      className={`relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#070908] px-5 py-16 text-[#F4F1EA] select-none ${
        className ?? ""
      }`}
    >
      {/* Subtle orbital ring lines & ambient emerald glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.14)_0%,rgba(6,78,59,0.06)_38%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[74svh] w-[86vw] max-w-[1240px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-white/[0.05]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[54svh] w-[62vw] max-w-[880px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-emerald-400/[0.06]"
      />

      {/* Orbiting Cards Ring */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {cards.map((card, i) => (
          <button
            key={card.id}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            type="button"
            onClick={() => onCardClick?.(i)}
            onMouseEnter={() => {
              pointerRef.current.hover = true;
            }}
            onMouseLeave={() => {
              pointerRef.current.hover = false;
            }}
            aria-label={card.title}
            className="pointer-events-auto group absolute left-1/2 top-1/2 overflow-hidden rounded-xl border border-white/15 bg-[#111513] shadow-[0_20px_50px_rgba(0,0,0,0.65)] transition-[border-color,box-shadow] duration-300 hover:border-emerald-400/60 hover:shadow-[0_24px_60px_rgba(16,185,129,0.22)] focus-visible:outline-2 focus-visible:outline-emerald-400"
          >
            <img
              src={card.image}
              alt={card.title}
              draggable={false}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-2.5 text-left opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              {card.subtitle ? (
                <p className="truncate font-mono text-[9px] tracking-wider uppercase text-[#D4AF37]">
                  {card.subtitle}
                </p>
              ) : null}
              <p className="truncate text-[11px] font-medium text-[#F4F1EA]">
                {card.title}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Center Hero Copy Safe Backdrop & Greeting */}
      <div className="relative z-20 mx-auto flex w-full max-w-2xl flex-col items-center rounded-3xl bg-[#070908]/80 px-6 py-9 text-center shadow-[0_0_90px_40px_rgba(7,9,8,0.92)] backdrop-blur-md sm:px-12 sm:py-12">
        <p className="font-mono text-[11px] tracking-[0.26em] uppercase text-[#D4AF37]">
          {eyebrow}
        </p>

        <h1
          style={{
            fontFamily: '"Newsreader", "Cormorant Garamond", Georgia, serif',
          }}
          className="mt-4 text-4xl font-medium tracking-tight leading-[1.06] text-[#F4F1EA] sm:text-6xl"
        >
          {title}{" "}
          <span className="font-normal italic text-emerald-300">
            {italicTitle}
          </span>
        </h1>

        <p
          style={{
            fontFamily: '"Newsreader", "Cormorant Garamond", Georgia, serif',
          }}
          className="mt-4 max-w-lg text-lg italic leading-relaxed text-[#D8DDD9] sm:text-2xl"
        >
          {subtitle}
        </p>

        {body ? (
          <div className="mt-6 max-w-lg text-left text-sm leading-7 text-[#C8D0CA] sm:text-[15px]">
            {body}
          </div>
        ) : null}

        {signature ? (
          <p
            style={{
              fontFamily: '"Newsreader", "Cormorant Garamond", Georgia, serif',
            }}
            className="mt-5 text-base italic text-[#D4AF37]"
          >
            {signature}
          </p>
        ) : null}

        {ctaLabel && onCtaClick ? (
          <button
            type="button"
            onClick={onCtaClick}
            className="mt-8 inline-flex min-h-[48px] items-center justify-center rounded-full border border-emerald-400/50 bg-emerald-950/80 px-8 py-3.5 text-xs font-medium tracking-[0.22em] uppercase text-[#F4F1EA] shadow-[0_0_32px_rgba(16,185,129,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-900/85 hover:shadow-[0_0_44px_rgba(16,185,129,0.38)] focus-visible:outline-2 focus-visible:outline-emerald-400"
          >
            {ctaLabel}
          </button>
        ) : null}
      </div>
    </section>
  );
}
