import type { IncomingMessage, ServerResponse } from 'node:http';
import {
  getConfiguredPasscode,
  readJsonBody,
  sendJson,
  signToken,
  verifyPasscode,
} from './_lib';

export default async function handler(
  req: IncomingMessage & { body?: unknown },
  res: ServerResponse
) {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }

  const expected = getConfiguredPasscode();
  if (!expected) {
    sendJson(res, 503, {
      error: 'SITE_PASSCODE is not configured in hosting environment variables yet.',
    });
    return;
  }

  let body: Record<string, unknown>;
  try {
    body = await readJsonBody(req);
  } catch {
    sendJson(res, 400, { error: 'Invalid request body.' });
    return;
  }

  const password = typeof body.password === 'string' ? body.password.trim() : '';
  if (password.length === 0 || password.length > 128) {
    sendJson(res, 400, { error: 'Please enter the passcode.' });
    return;
  }

  if (!verifyPasscode(password, expected)) {
    sendJson(res, 401, { error: 'Incorrect passcode. Please try again.' });
    return;
  }

  sendJson(res, 200, { token: signToken() });
}
