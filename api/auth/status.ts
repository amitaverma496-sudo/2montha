import type { IncomingMessage, ServerResponse } from 'node:http';
import { getConfiguredPasscode, sendJson } from './_lib';

export default function handler(_req: IncomingMessage, res: ServerResponse) {
  const configured = Boolean(getConfiguredPasscode());
  sendJson(res, 200, { configured, canClaim: false });
}
