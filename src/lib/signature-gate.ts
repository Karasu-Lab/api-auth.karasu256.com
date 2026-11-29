import { verifyRequest } from '@karasu-lab/utils/server/request-signature';

const SIGNATURE_REQUIRED_PREFIXES = ['/api/internal/', '/api/v1/internal/'];

const reject = (message: string) => Response.json({ error: message }, { status: 401 });

/**
 * Verifies requests signed by accounts.karasu256.com: a request carrying
 * signature headers must verify, and the internal API paths accept only
 * signed requests.
 *
 * @returns a 401 response when the request must be rejected, otherwise `null`.
 */
export async function rejectInvalidSignature(env: Env, request: Request): Promise<Response | null> {
  const { pathname } = new URL(request.url);
  const secret = env.INTERNAL_API_SECRET ?? '';
  const body = request.method === 'GET' || request.method === 'HEAD' ? '' : await request.clone().text();
  const result = verifyRequest({ secret, method: request.method, url: request.url, headers: request.headers, body });

  if (result.status === 'unsigned' && SIGNATURE_REQUIRED_PREFIXES.some((prefix) => pathname.startsWith(prefix))) return reject('Unauthorized');
  if (result.status === 'invalid' || (result.status === 'valid' && !secret)) return reject('Invalid signature');
  return null;
}
