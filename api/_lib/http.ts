import type { VercelRequest, VercelResponse } from '@vercel/node';
import type { DecodedIdToken } from 'firebase-admin/auth';
import { adminAuth } from './firebase';

export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

type Handler = (req: VercelRequest, res: VercelResponse, user: DecodedIdToken) => Promise<unknown>;

/**
 * Wraps a handler with: method allow-list, Firebase ID-token check,
 * `admin` custom-claim check, JSON response and error mapping.
 */
export function withAdmin(methods: string[], handler: Handler) {
  return async (req: VercelRequest, res: VercelResponse) => {
    try {
      if (!methods.includes(req.method || '')) {
        res.setHeader('Allow', methods.join(', '));
        throw new HttpError(405, 'Method not allowed');
      }
      const token = req.headers.authorization?.replace(/^Bearer\s+/i, '');
      if (!token) throw new HttpError(401, 'Missing token');

      let user: DecodedIdToken;
      try {
        user = await adminAuth.verifyIdToken(token);
      } catch {
        throw new HttpError(401, 'Invalid or expired token');
      }
      if (user.admin !== true) throw new HttpError(403, 'Not an admin');

      const result = await handler(req, res, user);
      if (!res.writableEnded) res.status(200).json(result ?? { ok: true });
    } catch (e) {
      const status = e instanceof HttpError ? e.status : 500;
      if (status === 500) console.error(e);
      res.status(status).json({ error: status === 500 ? 'Server error' : (e as Error).message });
    }
  };
}
