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
  background?: ReactNode;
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
  background,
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
    let rx = 320;
    let ry = 240;

    const prevZ = new Int16Array(cards.length).fill(-1);

    const applyDimensions = (w: number, h: number) => {
      width = Math.max(1, w);
      height = Math.max(1, h);
      const isCompact = width < 640;
      rx = isCompact ? width * 0.44 : Math.min(width * 0.43, 620);
      ry = isCompact ? height * 0.38 : Math.min(height * 0.38, 340);
      const cardW = isCompact ? 84 : Math.min(140, Math.max(106, Math.round(width * 0.105)));
      const cardH = Math.round(cardW * 1.28);

      // Update layout dimensions ONLY on resize, never inside requestAnimationFrame
      for (let i = 0; i < cards.length; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        el.style.width = `${cardW}px`;
        el.style.height = `${cardH}px`;
      }
    };

    applyDimensions(width, height);

    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect) return;
      if (Math.abs(rect.width - width) < 2 && Math.abs(rect.height - height) < 36) return;
      applyDimensions(rect.width, rect.height);
    });
    ro.observe(stage);

    let raf = 0;
    let last = performance.now();
    let angle = 0;
    const count = cards.length;
    const stepRad = (Math.PI * 2) / count;

    const updateCards = (now: number) => {
      if (document.hidden) {
        raf = 0;
        return;
      }

      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;

      const p = pointerRef.current;
      const follow = 1 - Math.exp(-7 * dt);
      p.x += (p.tx - p.x) * follow;
      p.y += (p.ty - p.y) * follow;

      if (!reduced.matches && !dragRef.current.active) {
        const rate = p.hover ? speed * 0.35 : speed;
        angle += dt * rate;
      }

      const baseTheta = angle + phaseOffsetRef.current;

      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const theta = baseTheta + i * stepRad;
        const cos = Math.cos(theta);
        const sin = Math.sin(theta);

        const depth = (sin + 1) * 0.5;
        const parallaxFactor = 0.4 + depth;
        const x = cos * rx + p.x * (20 * parallaxFactor);
        const y = sin * ry + p.y * (12 * parallaxFactor);

        const scale = 0.72 + depth * 0.33;
        const opacity = 0.3 + depth * 0.64;
        const tiltDeg = cos * 10;
        const zIdx = Math.round(1 + depth * 12);

        if (prevZ[i] !== zIdx) {
          prevZ[i] = zIdx;
          el.style.zIndex = String(zIdx);
        }
        el.style.opacity = opacity.toFixed(2);
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)}) rotate(${tiltDeg.toFixed(1)}deg)`;
      }

      if (!reduced.matches) {
        raf = requestAnimationFrame(updateCards);
      }
    };

    const startLoop = () => {
      cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(updateCards);
    };

    startLoop();

    const onVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else {
        startLoop();
      }
    };

    reduced.addEventListener("change", startLoop);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      reduced.removeEventListener("change", startLoop);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [cards.length, speed]);

  return (
    <section
      ref={stageRef}
      aria-label="Hero"
      onPointerMove={(e) => {
        if (e.pointerType === "mouse") {
          const rect = e.currentTarget.getBoundingClientRect();
          pointerRef.current.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          pointerRef.current.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        }
        if (dragRef.current.active) {
          const dx = e.clientX - dragRef.current.lastX;
          dragRef.current.lastX = e.clientX;
          phaseOffsetRef.current += dx * 0.004;
        }
      }}
      onPointerDown={(e) => {
        if (e.pointerType === "touch") return;
        if ((e.target as HTMLElement).closest("button, a")) return;
        dragRef.current.active = true;
        dragRef.current.lastX = e.clientX;
      }}
      onPointerUp={() => {
        dragRef.current.active = false;
      }}
      onPointerCancel={() => {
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
      className={`relative flex min-h-[100svh] w-full touch-pan-y items-center justify-center overflow-hidden bg-[#070908] px-5 py-16 text-[#F4F1EA] select-none ${
        className ?? ""
      }`}
    >
      {/* Lurking 3D Shader Background (Header Only) */}
      {background ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          {background}
        </div>
      ) : null}

      {/* Subtle orbital ring lines & soft framing vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.04)_0%,rgba(7,9,8,0.18)_54%,rgba(7,9,8,0.58)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 z-[1] h-[74svh] w-[86vw] max-w-[1240px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-white/[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 z-[1] h-[54svh] w-[62vw] max-w-[880px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-emerald-400/[0.09]"
      />

      {/* Orbiting Cards Ring */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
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
            style={{
              willChange: "transform, opacity",
              backfaceVisibility: "hidden",
            }}
            className="pointer-events-auto group absolute left-1/2 top-1/2 overflow-hidden rounded-xl border border-white/15 bg-[#111513] shadow-md shadow-black/55 transition-[border-color] duration-200 hover:border-emerald-400/70 focus-visible:outline-2 focus-visible:outline-emerald-400"
          >
            <img
              src={card.image}
              alt={card.title}
              draggable={false}
              decoding="async"
              loading="eager"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-2.5 text-left opacity-0 transition-opacity duration-200 group-hover:opacity-100">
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

      {/* Translucent Center Hero Copy (no backdrop-blur over animated WebGL for locked 60fps) */}
      <div className="relative z-20 mx-auto flex w-full max-w-2xl flex-col items-center rounded-3xl border border-emerald-400/20 bg-[radial-gradient(ellipse_at_center,rgba(7,9,8,0.54)_0%,rgba(7,9,8,0.30)_100%)] px-6 py-9 text-center shadow-[0_18px_50px_rgba(0,0,0,0.45)] sm:px-12 sm:py-12">
        <p className="font-mono text-[11px] tracking-[0.26em] uppercase text-[#D4AF37]/92 drop-shadow-[0_1px_10px_rgba(0,0,0,0.85)]">
          {eyebrow}
        </p>

        <h1
          style={{
            fontFamily: '"Newsreader", "Cormorant Garamond", Georgia, serif',
          }}
          className="mt-4 text-4xl font-medium tracking-tight leading-[1.06] text-[#F4F1EA]/88 drop-shadow-[0_2px_16px_rgba(0,0,0,0.85)] sm:text-6xl"
        >
          {title}{" "}
          <span className="font-normal italic text-emerald-300/90">
            {italicTitle}
          </span>
        </h1>

        <p
          style={{
            fontFamily: '"Newsreader", "Cormorant Garamond", Georgia, serif',
          }}
          className="mt-4 max-w-lg text-lg italic leading-relaxed text-[#D8DDD9]/82 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] sm:text-2xl"
        >
          {subtitle}
        </p>

        {body ? (
          <div className="mt-6 max-w-lg text-left text-sm leading-7 text-[#C8D0CA]/84 drop-shadow-[0_1px_10px_rgba(0,0,0,0.85)] sm:text-[15px]">
            {body}
          </div>
        ) : null}

        {signature ? (
          <p
            style={{
              fontFamily: '"Newsreader", "Cormorant Garamond", Georgia, serif',
            }}
            className="mt-5 text-base italic text-[#D4AF37]/90 drop-shadow-[0_1px_10px_rgba(0,0,0,0.85)]"
          >
            {signature}
          </p>
        ) : null}

        {ctaLabel && onCtaClick ? (
          <button
            type="button"
            onClick={onCtaClick}
            className="mt-8 inline-flex min-h-[48px] items-center justify-center rounded-full border border-emerald-400/55 bg-emerald-950/68 px-8 py-3.5 text-xs font-medium tracking-[0.22em] uppercase text-[#F4F1EA]/95 shadow-[0_0_26px_rgba(16,185,129,0.22)] transition-transform duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-900/78 focus-visible:outline-2 focus-visible:outline-emerald-400"
          >
            {ctaLabel}
          </button>
        ) : null}
      </div>
    </section>
  );
}
