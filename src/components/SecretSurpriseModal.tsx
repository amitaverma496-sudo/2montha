import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, Check, Heart, Sparkles } from 'lucide-react';

export type SurpriseStep = 'question' | 'letter' | 'confirmed';

interface SecretSurpriseModalProps {
  open: boolean;
  answer: string;
  onAnswerChange: (value: string) => void;
  onClose: () => void;
  onReturnToStart: () => void;
}

const MIN_CHARS = 100;
const MAX_CHARS = 5000;
const WHATSAPP_NUMBER = '919369546449';

const AMBIENT_PARTICLES = [
  { id: 'p1', left: '8%', top: '14%', size: 3, delay: 0, duration: 7.5 },
  { id: 'p2', left: '19%', top: '76%', size: 4, delay: 1.2, duration: 8.2 },
  { id: 'p3', left: '31%', top: '26%', size: 2.5, delay: 0.6, duration: 6.8 },
  { id: 'p4', left: '46%', top: '12%', size: 3, delay: 2.1, duration: 9.0 },
  { id: 'p5', left: '63%', top: '82%', size: 3.5, delay: 1.6, duration: 7.8 },
  { id: 'p6', left: '74%', top: '22%', size: 3, delay: 0.9, duration: 8.5 },
  { id: 'p7', left: '86%', top: '64%', size: 4, delay: 2.4, duration: 7.2 },
  { id: 'p8', left: '91%', top: '34%', size: 2.5, delay: 1.8, duration: 8.8 },
  { id: 'p9', left: '12%', top: '48%', size: 3, delay: 2.7, duration: 9.2 },
  { id: 'p10', left: '54%', top: '88%', size: 2.5, delay: 0.4, duration: 7.9 },
];

const AMBIENT_HEARTS = [
  { id: 'h1', left: '14%', bottom: '12%', delay: 0.2, duration: 9.5, size: 14 },
  { id: 'h2', left: '28%', bottom: '8%', delay: 2.3, duration: 11.0, size: 12 },
  { id: 'h3', left: '72%', bottom: '10%', delay: 1.1, duration: 10.2, size: 15 },
  { id: 'h4', left: '85%', bottom: '16%', delay: 3.4, duration: 9.8, size: 12 },
];

const TRANSITION_HEARTS = [
  { id: 'th1', x: -90, y: -110, delay: 0, scale: 1.1 },
  { id: 'th2', x: -35, y: -145, delay: 0.06, scale: 0.9 },
  { id: 'th3', x: 20, y: -130, delay: 0.1, scale: 1.25 },
  { id: 'th4', x: 85, y: -105, delay: 0.04, scale: 0.95 },
  { id: 'th5', x: -55, y: -75, delay: 0.12, scale: 0.85 },
  { id: 'th6', x: 55, y: -80, delay: 0.14, scale: 1.05 },
];

export function SecretSurpriseModal({
  open,
  answer,
  onAnswerChange,
  onClose,
  onReturnToStart,
}: SecretSurpriseModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const [step, setStep] = useState<SurpriseStep>('question');
  const [heartBurst, setHeartBurst] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const transitionTimerRef = useRef<number | null>(null);
  const sendLockRef = useRef(false);

  useEffect(() => {
    if (!open) {
      setStep('question');
      setHeartBurst(false);
      setValidationError(null);
      setIsSending(false);
      sendLockRef.current = false;
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
        transitionTimerRef.current = null;
      }
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && step !== 'confirmed') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
        transitionTimerRef.current = null;
      }
    };
  }, [open, step, onClose]);

  const charCount = answer.length;
  const trimmedNonEmpty = answer.trim().length > 0;
  const meetsMinimum = charCount >= MIN_CHARS && trimmedNonEmpty;
  const remainingChars = Math.max(0, MIN_CHARS - charCount);
  const progressPct = Math.min(100, Math.round((charCount / MIN_CHARS) * 100));

  const whatsappUrl = useMemo(() => {
    const formattedMessage = [
      'OUR LITTLE UNIVERSE — A SPECIAL ANSWER ❤️',
      '',
      'Question: Why do you love me?',
      '',
      'Her answer:',
      answer,
      '',
      'From: Timida',
    ].join('\n');

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(formattedMessage)}`;
  }, [answer]);

  const handleChooseYes = () => {
    if (heartBurst) return;
    if (prefersReducedMotion) {
      setStep('letter');
      return;
    }
    setHeartBurst(true);
    transitionTimerRef.current = window.setTimeout(() => {
      setHeartBurst(false);
      setStep('letter');
      transitionTimerRef.current = null;
    }, 620);
  };

  const handleIncompleteSendAttempt = () => {
    if (!trimmedNonEmpty) {
      setValidationError('Please write your answer before sending.');
    } else if (charCount < MIN_CHARS) {
      setValidationError(
        `Please write at least ${remainingChars} more character${remainingChars === 1 ? '' : 's'} to reach ${MIN_CHARS} characters.`
      );
    }
    textareaRef.current?.focus();
  };

  const handleConfirmSendClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!meetsMinimum || sendLockRef.current || isSending) {
      e.preventDefault();
      if (!meetsMinimum) {
        handleIncompleteSendAttempt();
      }
      return;
    }

    sendLockRef.current = true;
    setIsSending(true);
    setValidationError(null);

    // Let the native <a target="_blank"> open WhatsApp cleanly, then move to the confirmation view
    window.setTimeout(() => {
      setStep('confirmed');
      setIsSending(false);
    }, 260);
  };

  const handleReturnHome = () => {
    sendLockRef.current = false;
    setIsSending(false);
    setStep('question');
    onReturnToStart();
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Our Little Universe Secret Anniversary Surprise"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.05 : 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 overflow-y-auto bg-[#070908] text-[#F4F1EA]"
        >
          {/* Deep Black + Emerald Ambient Radial Gradients */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(16,185,129,0.18)_0%,rgba(6,78,59,0.12)_35%,rgba(7,9,8,0.96)_76%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_90%,rgba(212,175,55,0.06)_0%,transparent_55%)]"
          />

          {/* Floating Tiny Particles */}
          {!prefersReducedMotion ? (
            <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
              {AMBIENT_PARTICLES.map((p) => (
                <motion.span
                  key={p.id}
                  style={{
                    left: p.left,
                    top: p.top,
                    width: p.size,
                    height: p.size,
                  }}
                  animate={{
                    y: [0, -18, 0],
                    opacity: [0.18, 0.65, 0.18],
                  }}
                  transition={{
                    duration: p.duration,
                    delay: p.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="absolute rounded-full bg-emerald-300/70 shadow-[0_0_8px_rgba(16,185,129,0.5)]"
                />
              ))}

              {/* Delicate Floating Hearts */}
              {AMBIENT_HEARTS.map((h) => (
                <motion.span
                  key={h.id}
                  style={{ left: h.left, bottom: h.bottom }}
                  animate={{
                    y: [0, -110, -170],
                    opacity: [0, 0.42, 0],
                    scale: [0.85, 1.05, 0.9],
                  }}
                  transition={{
                    duration: h.duration,
                    delay: h.delay,
                    repeat: Infinity,
                    ease: 'easeOut',
                  }}
                  className="absolute text-emerald-300/60"
                >
                  <Heart style={{ width: h.size, height: h.size }} className="fill-emerald-400/20 stroke-[1.5]" />
                </motion.span>
              ))}
            </div>
          ) : null}

          {/* Top Navigation Bar inside the Surprise */}
          {step !== 'confirmed' ? (
            <div className="relative z-20 mx-auto flex w-full max-w-4xl items-center justify-between px-5 pt-5 sm:px-8 sm:pt-7">
              <button
                type="button"
                onClick={() => {
                  if (step === 'letter') {
                    setValidationError(null);
                    setStep('question');
                  } else {
                    onClose();
                  }
                }}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/12 bg-[#111513]/80 px-4 py-2 text-xs tracking-[0.16em] uppercase text-[#DCE2DD] backdrop-blur-md transition-colors hover:border-emerald-400/45 hover:text-[#F4F1EA] focus-visible:outline-2 focus-visible:outline-emerald-400"
              >
                <ArrowLeft className="h-3.5 w-3.5 text-emerald-300" />
                <span>{step === 'letter' ? 'Back' : 'Back to memory'}</span>
              </button>

              <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#D4AF37]/85">
                Our Little Universe
              </span>
            </div>
          ) : null}

          {/* Main Centered Container */}
          <div className="relative z-10 mx-auto flex min-h-[calc(100svh-72px)] w-full max-w-3xl flex-col items-center justify-center px-5 py-10 sm:px-8 sm:py-14">
            <AnimatePresence mode="wait">
              {step === 'question' ? (
                <motion.section
                  key="step-question"
                  initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -16 }}
                  transition={{ duration: prefersReducedMotion ? 0.05 : 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex w-full max-w-2xl flex-col items-center rounded-3xl border border-emerald-400/20 bg-[#0C110E]/82 px-6 py-12 text-center shadow-[0_30px_90px_rgba(0,0,0,0.75)] backdrop-blur-md sm:px-12 sm:py-16"
                >
                  <p className="font-mono text-xs tracking-[0.26em] uppercase text-[#D4AF37]">
                    Before You Go...
                  </p>

                  <h2
                    style={{ fontFamily: '"Newsreader", "Cormorant Garamond", Georgia, serif' }}
                    className="mt-5 text-3xl font-normal leading-[1.15] tracking-tight text-[#F4F1EA] sm:text-5xl"
                  >
                    Will you help me make my day? <span className="text-emerald-300">♡</span>
                  </h2>

                  <p className="mt-5 max-w-md text-sm leading-7 text-[#C8D0CA] sm:text-base">
                    I have one tiny question for you. And I promise, there&apos;s no wrong answer.
                  </p>

                  {/* Two Identical Side-by-Side YES Buttons */}
                  <div className="relative mt-10 grid w-full max-w-md grid-cols-2 gap-4 sm:gap-6">
                    {[0, 1].map((idx) => (
                      <motion.button
                        key={idx}
                        type="button"
                        onClick={handleChooseYes}
                        disabled={heartBurst}
                        whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -2 }}
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                        className="group relative inline-flex min-h-[56px] items-center justify-center rounded-full border border-emerald-400/60 bg-emerald-950/75 px-5 py-3.5 text-sm font-medium tracking-[0.22em] uppercase text-[#F4F1EA] shadow-[0_0_28px_rgba(16,185,129,0.22)] transition-all duration-300 hover:border-emerald-300 hover:bg-emerald-900/80 hover:shadow-[0_0_40px_rgba(16,185,129,0.42)] focus-visible:outline-2 focus-visible:outline-emerald-400 disabled:cursor-wait sm:text-base"
                      >
                        <span>YES ♡</span>
                      </motion.button>
                    ))}

                    {/* Floating Hearts Burst on Tap */}
                    <AnimatePresence>
                      {heartBurst && !prefersReducedMotion ? (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                        >
                          {TRANSITION_HEARTS.map((item) => (
                            <motion.span
                              key={item.id}
                              initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                              animate={{
                                opacity: [0, 1, 0],
                                x: item.x,
                                y: item.y,
                                scale: item.scale,
                              }}
                              transition={{ duration: 0.65, delay: item.delay, ease: 'easeOut' }}
                              className="absolute text-emerald-300"
                            >
                              <Heart className="h-5 w-5 fill-emerald-400/50" />
                            </motion.span>
                          ))}
                        </div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                </motion.section>
              ) : step === 'letter' ? (
                <motion.section
                  key="step-letter"
                  initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -16 }}
                  transition={{ duration: prefersReducedMotion ? 0.05 : 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full max-w-2xl rounded-3xl border border-emerald-400/20 bg-[#0C110E]/86 px-5 py-9 shadow-[0_30px_90px_rgba(0,0,0,0.75)] backdrop-blur-md sm:px-10 sm:py-12"
                >
                  <div className="text-center">
                    <p className="font-mono text-xs tracking-[0.24em] uppercase text-[#D4AF37]">
                      One Thing I&apos;ve Always Wanted to Ask...
                    </p>

                    <h2
                      style={{ fontFamily: '"Newsreader", "Cormorant Garamond", Georgia, serif' }}
                      className="mt-4 text-3xl font-normal leading-[1.14] tracking-tight text-[#F4F1EA] sm:text-5xl"
                    >
                      Why do you love me? <span className="text-emerald-300">♡</span>
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#C8D0CA] sm:text-[15px]">
                      I want to know your answer in your own words. Don&apos;t rush. Tell me everything that comes to your mind, even the tiniest little reasons.
                    </p>
                  </div>

                  {/* Answer Textarea */}
                  <div className="mt-8">
                    <label htmlFor="timida-love-answer" className="sr-only">
                      Why do you love me?
                    </label>
                    <textarea
                      id="timida-love-answer"
                      ref={textareaRef}
                      value={answer}
                      onChange={(e) => {
                        const next = e.target.value.slice(0, MAX_CHARS);
                        onAnswerChange(next);
                        if (validationError && next.length >= MIN_CHARS && next.trim().length > 0) {
                          setValidationError(null);
                        }
                      }}
                      maxLength={MAX_CHARS}
                      rows={7}
                      placeholder="Start writing here... I'm listening. ❤️"
                      className="min-h-[190px] w-full resize-y rounded-2xl border border-emerald-400/25 bg-[#080C0A] px-4 py-4 text-base leading-7 text-[#F4F1EA] placeholder:text-[#7E8A82] shadow-inner transition-colors focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/25 sm:min-h-[220px] sm:px-5 sm:py-4"
                    />

                    {/* Live Character Counter & Minimum Reached Status */}
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span
                        className={`font-mono tabular-nums tracking-wide ${
                          meetsMinimum ? 'text-emerald-300' : 'text-[#9CA6A0]'
                        }`}
                      >
                        {charCount < MIN_CHARS
                          ? `${charCount} / ${MIN_CHARS} characters`
                          : `${charCount.toLocaleString()} / ${MAX_CHARS.toLocaleString()} characters`}
                      </span>

                      {meetsMinimum ? (
                        <span className="inline-flex items-center gap-1.5 text-emerald-300">
                          <Check className="h-3.5 w-3.5" />
                          <span>Minimum reached — write as much as your heart wants. ♡</span>
                        </span>
                      ) : (
                        <span className="text-[#9CA6A0]">
                          {remainingChars} more character{remainingChars === 1 ? '' : 's'} to unlock sending
                        </span>
                      )}
                    </div>

                    {/* Subtle Progress Track */}
                    <div
                      aria-hidden="true"
                      className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10"
                    >
                      <div
                        className={`h-full transition-all duration-200 ${
                          meetsMinimum ? 'bg-emerald-400' : 'bg-emerald-500/75'
                        }`}
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>

                    <p className="mt-4 text-center font-serif text-base italic text-[#DCE2DD]">
                      Your answer means a lot to me. Write it in your own words.
                    </p>

                    {validationError ? (
                      <p
                        role="alert"
                        className="mt-3 rounded-xl border border-amber-400/30 bg-amber-950/30 px-4 py-2.5 text-center text-xs text-amber-200"
                      >
                        {validationError}
                      </p>
                    ) : null}
                  </div>

                  {/* Transparent WhatsApp Notice + Send Button */}
                  <div className="mt-7 flex flex-col items-center border-t border-white/10 pt-6 text-center">
                    <p className="max-w-md text-xs leading-relaxed text-[#9CA6A0]">
                      Your answer will be shared with Shaurya through WhatsApp when you confirm sending it.
                    </p>

                    {meetsMinimum ? (
                      <motion.a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={handleConfirmSendClick}
                        whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.015 }}
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                        className="mt-5 inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full border border-emerald-400/70 bg-emerald-950/85 px-6 py-3.5 text-xs font-medium tracking-[0.2em] uppercase text-[#F4F1EA] shadow-[0_0_34px_rgba(16,185,129,0.3)] transition-all duration-300 hover:border-emerald-300 hover:bg-emerald-900/90 hover:shadow-[0_0_46px_rgba(16,185,129,0.48)] focus-visible:outline-2 focus-visible:outline-emerald-400 sm:w-auto sm:px-9"
                      >
                        <Sparkles className="h-4 w-4 text-[#D4AF37]" />
                        <span>SEND MY ANSWER TO SHAURYA ♡</span>
                      </motion.a>
                    ) : (
                      <button
                        type="button"
                        onClick={handleIncompleteSendAttempt}
                        aria-disabled="true"
                        className="mt-5 inline-flex min-h-[54px] w-full cursor-not-allowed items-center justify-center gap-2.5 rounded-full border border-white/15 bg-[#111513] px-6 py-3.5 text-xs font-medium tracking-[0.2em] uppercase text-[#9CA6A0] transition-colors hover:border-white/25 focus-visible:outline-2 focus-visible:outline-emerald-400 sm:w-auto sm:px-9"
                      >
                        <span>SEND MY ANSWER TO SHAURYA ♡</span>
                      </button>
                    )}
                  </div>
                </motion.section>
              ) : (
                <motion.section
                  key="step-confirmed"
                  initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0.05 : 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="flex w-full max-w-2xl flex-col items-center rounded-3xl border border-emerald-400/25 bg-[radial-gradient(circle_at_50%_0%,rgba(16,185,129,0.16),rgba(12,17,14,0.94)_70%)] px-6 py-12 text-center shadow-[0_30px_90px_rgba(0,0,0,0.8)] backdrop-blur-md sm:px-12 sm:py-16"
                >
                  {/* Elegant Heart Animation */}
                  <div className="relative flex h-20 w-20 items-center justify-center">
                    {!prefersReducedMotion ? (
                      <motion.span
                        aria-hidden="true"
                        animate={{ scale: [1, 1.38, 1], opacity: [0.45, 0, 0.45] }}
                        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute inset-0 rounded-full border border-emerald-400/50"
                      />
                    ) : null}
                    <motion.div
                      animate={prefersReducedMotion ? undefined : { scale: [1, 1.08, 1] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                      className="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/45 bg-emerald-950/80 shadow-[0_0_32px_rgba(16,185,129,0.3)]"
                    >
                      <Heart className="h-7 w-7 fill-emerald-400/30 text-emerald-300" />
                    </motion.div>
                  </div>

                  <h2
                    style={{ fontFamily: '"Newsreader", "Cormorant Garamond", Georgia, serif' }}
                    className="mt-7 text-3xl font-normal leading-[1.16] tracking-tight text-[#F4F1EA] sm:text-5xl"
                  >
                    Your Words Are My Favourite Gift. ❤️
                  </h2>

                  <p className="mt-6 max-w-xl text-sm leading-7 text-[#DCE2DD] sm:text-base sm:leading-8">
                    Thank you for writing all of that. I hope you know that every little thing you say matters to me. This little universe may have 25 memories today, but there are so many more waiting to be written.
                  </p>

                  <p
                    style={{ fontFamily: '"Newsreader", "Cormorant Garamond", Georgia, serif' }}
                    className="mt-6 text-lg italic text-[#D4AF37]"
                  >
                    Until our next beautiful memory, Timida. ♡
                  </p>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 text-xs tracking-wide text-emerald-300/85 underline underline-offset-4 transition-colors hover:text-emerald-200"
                  >
                    Re-open WhatsApp message if needed
                  </a>

                  <button
                    type="button"
                    onClick={handleReturnHome}
                    className="mt-8 inline-flex min-h-[50px] items-center justify-center rounded-full border border-emerald-400/55 bg-emerald-950/80 px-8 py-3.5 text-xs font-medium tracking-[0.22em] uppercase text-[#F4F1EA] shadow-[0_0_30px_rgba(16,185,129,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-900/85 hover:shadow-[0_0_42px_rgba(16,185,129,0.42)] focus-visible:outline-2 focus-visible:outline-emerald-400"
                  >
                    BACK TO OUR LITTLE UNIVERSE
                  </button>
                </motion.section>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
