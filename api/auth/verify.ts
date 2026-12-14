import type { IncomingMessage, ServerResponse } from 'node:http';
import { sendJson, verifyToken } from './_lib';

export default function handler(req: IncomingMessage, res: ServerResponse) {
  const authHeader = req.headers.authorization;
  const token =
    typeof authHeader === 'string' && authHeader.startsWith('Bearer ')
      ? authHeader.slice(7).trim()
      : '';

  if (!token || !verifyToken(token)) {
    sendJson(res, 401, { authenticated: false });
    return;
  }

  sendJson(res, 200, { authenticated: true });
}
