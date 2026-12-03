import { createDb } from '../db/create-db';
import { waitUntil } from 'cloudflare:workers';
import { z } from 'zod';
import type { Dispatchable, DispatchContext } from '../lib/dispatch';
import { ensureClientLink, ensureResourceRow } from '../lib/oauth-resources';
import { withAuth } from '../lib/request-auth';

const registrationBodySchema = z.object({ resources: z.array(z.unknown()).catch([]) }).catch({ resources: [] });
const resourceSchema = z.string().min(1);
const registrationResponseSchema = z.object({ client_id: z.string().min(1) });

export class ClientRegistrationDispatch implements Dispatchable {
  private context: DispatchContext;

  constructor(context: DispatchContext) {
    this.context = context;
  }

  matches(): boolean {
    return this.context.pathname === '/api/auth/oauth2/register' && this.context.request.method === 'POST';
  }

  async handle(): Promise<Response> {
    const { env, request, body } = this.context;
    const requested = registrationBodySchema.parse(body).resources.flatMap((resource) => {
      const parsed = resourceSchema.safeParse(resource);
      return parsed.success ? [parsed.data] : [];
    });
    const targets = requested.length > 0 ? [...new Set(requested)] : [env.MCP_URL];

    const db = createDb(env.DATABASE_URL);
    try {
      for (const identifier of targets) await ensureResourceRow(db, identifier);
    } finally {
      waitUntil(db.$client.end());
    }

    const response = await withAuth(env, (auth) => auth.handler(request));
    if (!response.ok) return response;

    const registration = registrationResponseSchema.safeParse(
      await response
        .clone()
        .json()
        .catch(() => null)
    );
    if (!registration.success) return response;

    const linkDb = createDb(env.DATABASE_URL);
    try {
      for (const identifier of targets) await ensureClientLink(linkDb, registration.data.client_id, identifier);
    } finally {
      waitUntil(linkDb.$client.end());
    }
    return response;
  }
}
