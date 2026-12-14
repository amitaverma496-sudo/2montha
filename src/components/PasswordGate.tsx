import { useEffect, useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Eye, EyeOff, KeyRound, Lock } from 'lucide-react';
import { AnimatedShaderBackground } from '@/components/ui/animated-shader-hero';

interface PasswordGateProps {
  onUnlock: (token: string) => void;
}

export function PasswordGate({ onUnlock }: PasswordGateProps) {
  const prefersReducedMotion = useReducedMotion();
  const [statusLoading, setStatusLoading] = useState(true);
  const [configured, setConfigured] = useState(true);
  const [canClaim, setCanClaim] = useState(false);
  const [apiAvailable, setApiAvailable] = useState(true);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/auth/status', { cache: 'no-store' })
      .then(async (res) => {
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || !contentType.includes('application/json')) {
          throw new Error('Auth API unavailable');
        }
        return (await res.json()) as { configured?: boolean; canClaim?: boolean };
      })
      .then((data) => {
        if (!active) return;
        const isConfigured = Boolean(data.configured);
        setApiAvailable(true);
        setConfigured(isConfigured);
        setCanClaim(!isConfigured && Boolean(data.canClaim));
        setStatusLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setApiAvailable(false);
        setStatusLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting || statusLoading) return;

    const trimmed = password.trim();
    if (trimmed.length === 0) {
      setError('Please enter the passcode.');
      return;
    }

    setSubmitting(true);
    setError(null);

    const endpoint = configured ? '/api/auth/unlock' : '/api/auth/claim';

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: trimmed }),
      });

      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        setError(
          'Passcode verification endpoint is not reachable here. Ensure the backend server is running and SITE_PASSCODE is configured.'
        );
        setSubmitting(false);
        return;
      }

      const data = (await res.json().catch(() => ({}))) as {
        token?: string;
        error?: string;
      };

      if (res.status === 409) {
        setConfigured(false);
        setCanClaim(true);
        setError('Passcode is not set yet. Enter your chosen passcode below to set it now.');
        setSubmitting(false);
        return;
      }

      if (!res.ok || !data.token) {
        setError(data.error || 'Incorrect passcode. Please try again.');
        setSubmitting(false);
        return;
      }

      setPassword('');
      setSubmitting(false);
      onUnlock(data.token);
    } catch {
      setError('Could not verify right now. Please try again.');
      setSubmitting(false);
    }
  };

  const needsHostingEnv = !statusLoading && apiAvailable && !configured && !canClaim;

  return (
    <section
      aria-label="Private Access Gate"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#070908] px-5 py-12 text-[#F4F1EA]"
    >
      {/* Lurking 3D Emerald Mist Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <AnimatedShaderBackground />
      </div>

      {/* Soft framing vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.05)_0%,rgba(7,9,8,0.28)_55%,rgba(7,9,8,0.72)_100%)]"
      />

      <motion.div
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0.05 : 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-md rounded-3xl border border-emerald-400/20 bg-[radial-gradient(ellipse_at_center,rgba(7,9,8,0.66)_0%,rgba(7,9,8,0.42)_100%)] px-6 py-10 text-center shadow-[0_24px_70px_rgba(0,0,0,0.55)] sm:px-9 sm:py-12"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-950/65 text-emerald-300 shadow-[0_0_24px_rgba(16,185,129,0.22)]">
          {configured ? <Lock className="h-5 w-5" /> : <KeyRound className="h-5 w-5" />}
        </div>

        <p className="mt-5 font-mono text-[11px] tracking-[0.26em] uppercase text-[#D4AF37]/90">
          Private Access · Our Little Universe
        </p>

        {statusLoading ? (
          <div className="py-10">
            <p className="text-sm text-[#C8D0CA]">Preparing private entrance...</p>
          </div>
        ) : !apiAvailable || needsHostingEnv ? (
          <div className="mt-4 space-y-3">
            <h1
              style={{ fontFamily: '"Newsreader", "Cormorant Garamond", Georgia, serif' }}
              className="text-3xl font-medium tracking-tight text-[#F4F1EA]/92 sm:text-4xl"
            >
              Passcode Setup Needed
            </h1>
            <p className="mx-auto max-w-xs text-sm leading-6 text-[#C8D0CA]/85">
              Set <span className="font-mono text-emerald-300">SITE_PASSCODE</span> in your hosting environment variables (or Secrets) and redeploy so the private gate can verify access.
            </p>
          </div>
        ) : (
          <>
            <h1
              style={{ fontFamily: '"Newsreader", "Cormorant Garamond", Georgia, serif' }}
              className="mt-4 text-3xl font-medium tracking-tight text-[#F4F1EA]/92 sm:text-4xl"
            >
              {configured ? 'This Universe Is Private' : 'Set Your Private Passcode'}
            </h1>

            <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-[#C8D0CA]/85">
              {configured
                ? 'Enter the secret passcode to open our two-month anniversary memories.'
                : 'Choose the private passcode to protect this space before anyone opens it.'}
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4 text-left">
              <div>
                <label htmlFor="universe-passcode" className="sr-only">
                  Passcode
                </label>
                <div className="relative">
                  <input
                    id="universe-passcode"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError(null);
                    }}
                    autoComplete={configured ? 'current-password' : 'new-password'}
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    placeholder={configured ? 'Enter passcode...' : 'Create passcode...'}
                    className="w-full rounded-2xl border border-emerald-400/25 bg-[#070A09]/85 py-3.5 pr-12 pl-4 text-base text-[#F4F1EA] placeholder:text-[#7E8A82] transition-colors focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/25"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide passcode' : 'Show passcode'}
                    className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl text-[#9CA6A0] transition-colors hover:text-emerald-300 focus-visible:outline-2 focus-visible:outline-emerald-400"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {error ? (
                <p
                  role="alert"
                  className="rounded-xl border border-rose-400/30 bg-rose-950/35 px-3.5 py-2.5 text-center text-xs text-rose-200"
                >
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[50px] w-full items-center justify-center rounded-full border border-emerald-400/55 bg-emerald-950/75 px-6 py-3 text-xs font-medium tracking-[0.22em] uppercase text-[#F4F1EA] shadow-[0_0_26px_rgba(16,185,129,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-900/80 hover:shadow-[0_0_38px_rgba(16,185,129,0.36)] focus-visible:outline-2 focus-visible:outline-emerald-400 disabled:cursor-wait disabled:opacity-70"
              >
                {submitting
                  ? 'Verifying...'
                  : configured
                    ? 'Unlock Our Little Universe ♡'
                    : 'Set Passcode & Enter ♡'}
              </button>
            </form>
          </>
        )}
      </motion.div>
    </section>
  );
}
