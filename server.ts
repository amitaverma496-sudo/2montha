import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type Request, type Response } from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours
const MAX_ATTEMPTS_PER_WINDOW = 12;
const RATE_WINDOW_MS = 60_000;

const envSessionSecret = process.env.SESSION_SECRET?.trim();
const SESSION_SIGNING_KEY = envSessionSecret && envSessionSecret.length >= 16
  ? Buffer.from(envSessionSecret, 'utf8')
  : crypto.randomBytes(32);

const ENV_COMPARE_SALT = crypto.randomBytes(16);

interface ClaimedCredential {
  salt: Buffer;
  hash: Buffer;
}

let claimedCredential: ClaimedCredential | null = null;

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const attemptBuckets = new Map<string, RateLimitEntry>();

function getConfiguredEnvPasscode(): string | null {
  const raw = process.env.SITE_PASSCODE;
  if (!raw) return null;
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function getClientKey(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim().length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function checkRateLimit(clientKey: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const existing = attemptBuckets.get(clientKey);
  if (!existing || existing.resetAt <= now) {
    attemptBuckets.set(clientKey, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return { allowed: true, retryAfterSec: 0 };
  }
  if (existing.count >= MAX_ATTEMPTS_PER_WINDOW) {
    return { allowed: false, retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)) };
  }
  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

function clearRateLimit(clientKey: string): void {
  attemptBuckets.delete(clientKey);
}

function verifyPasswordConstantTime(candidate: string, expected: string, salt: Buffer): boolean {
  const candidateHash = crypto.scryptSync(candidate, salt, 64);
  const expectedHash = crypto.scryptSync(expected, salt, 64);
  return crypto.timingSafeEqual(candidateHash, expectedHash);
}

function verifyClaimedHash(candidate: string, credential: ClaimedCredential): boolean {
  const candidateHash = crypto.scryptSync(candidate, credential.salt, 64);
  if (candidateHash.length !== credential.hash.length) return false;
  return crypto.timingSafeEqual(candidateHash, credential.hash);
}

function signSessionToken(): string {
  const now = Date.now();
  const payload = Buffer.from(
    JSON.stringify({
      iat: now,
      exp: now + SESSION_TTL_MS,
      jti: crypto.randomBytes(12).toString('hex'),
    }),
    'utf8'
  ).toString('base64url');

  const sig = crypto
    .createHmac('sha256', SESSION_SIGNING_KEY)
    .update(payload)
    .digest('base64url');

  return `${payload}.${sig}`;
}

function verifySessionToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return false;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SIGNING_KEY)
    .update(payloadB64)
    .digest();

  let providedSig: Buffer;
  try {
    providedSig = Buffer.from(sigB64, 'base64url');
  } catch {
    return false;
  }

  if (providedSig.length !== expectedSig.length) return false;
  if (!crypto.timingSafeEqual(providedSig, expectedSig)) return false;

  try {
    const decoded = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as {
      exp?: unknown;
    };
    return typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/auth/status', (_req: Request, res: Response) => {
    const envPasscode = getConfiguredEnvPasscode();
    const configured = Boolean(envPasscode) || claimedCredential !== null;
    res.setHeader('Cache-Control', 'no-store');
    res.json({ configured, canClaim: !configured });
  });

  app.post('/api/auth/claim', (req: Request, res: Response) => {
    const envPasscode = getConfiguredEnvPasscode();
    if (envPasscode || claimedCredential !== null) {
      res.status(403).json({ error: 'A passcode is already configured.' });
      return;
    }

    const clientKey = getClientKey(req);
    const rate = checkRateLimit(clientKey);
    if (!rate.allowed) {
      res.status(429).json({
        error: `Too many attempts. Please wait ${rate.retryAfterSec} seconds.`,
      });
      return;
    }

    const rawPassword = typeof req.body?.password === 'string' ? req.body.password : '';
    const password = rawPassword.trim();
    if (password.length === 0 || password.length > 128) {
      res.status(400).json({ error: 'Please enter a valid passcode.' });
      return;
    }

    const salt = crypto.randomBytes(16);
    const hash = crypto.scryptSync(password, salt, 64);
    claimedCredential = { salt, hash };
    clearRateLimit(clientKey);

    res.setHeader('Cache-Control', 'no-store');
    res.json({ token: signSessionToken() });
  });

  app.post('/api/auth/unlock', (req: Request, res: Response) => {
    const envPasscode = getConfiguredEnvPasscode();
    if (!envPasscode && claimedCredential === null) {
      res.status(409).json({ error: 'Passcode has not been set yet.' });
      return;
    }

    const clientKey = getClientKey(req);
    const rate = checkRateLimit(clientKey);
    if (!rate.allowed) {
      res.status(429).json({
        error: `Too many incorrect attempts. Try again in ${rate.retryAfterSec} seconds.`,
      });
      return;
    }

    const rawPassword = typeof req.body?.password === 'string' ? req.body.password : '';
    const password = rawPassword.trim();
    if (password.length === 0 || password.length > 128) {
      res.status(400).json({ error: 'Please enter the passcode.' });
      return;
    }

    const valid = envPasscode
      ? verifyPasswordConstantTime(password, envPasscode, ENV_COMPARE_SALT)
      : claimedCredential !== null && verifyClaimedHash(password, claimedCredential);

    if (!valid) {
      res.status(401).json({ error: 'Incorrect passcode. Please try again.' });
      return;
    }

    clearRateLimit(clientKey);
    res.setHeader('Cache-Control', 'no-store');
    res.json({ token: signSessionToken() });
  });

  app.get('/api/auth/verify', (req: Request, res: Response) => {
    const authHeader = req.headers.authorization;
    const token =
      typeof authHeader === 'string' && authHeader.startsWith('Bearer ')
        ? authHeader.slice(7).trim()
        : '';

    res.setHeader('Cache-Control', 'no-store');
    if (!token || !verifySessionToken(token)) {
      res.status(401).json({ authenticated: false });
      return;
    }
    res.json({ authenticated: true });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Application build not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
