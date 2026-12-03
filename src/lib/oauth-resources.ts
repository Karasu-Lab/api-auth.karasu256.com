import { waitUntil } from 'cloudflare:workers';
import { and, eq } from 'drizzle-orm';
import { createDb } from '../db/create-db';
import * as schema from '../db/schema';

type Db = ReturnType<typeof createDb>;

export async function ensureResourceRow(db: Db, identifier: string): Promise<void> {
  const [row] = await db
    .select({ id: schema.oauthResources.id })
    .from(schema.oauthResources)
    .where(eq(schema.oauthResources.identifier, identifier))
    .limit(1);
  if (!row) {
    const now = new Date();
    await db.insert(schema.oauthResources).values({
      id: identifier,
      identifier,
      name: identifier,
      dpopBoundAccessTokensRequired: false,
      disabled: false,
      policyVersion: 1,
      createdAt: now,
      updatedAt: now,
    });
    return;
  }
  if (row.id === identifier) return;

  const staleLinks = await db
    .select({ clientId: schema.oauthClientResources.clientId })
    .from(schema.oauthClientResources)
    .where(eq(schema.oauthClientResources.resourceId, row.id));
  for (const link of staleLinks) {
    const [duplicate] = await db
      .select({ id: schema.oauthClientResources.id })
      .from(schema.oauthClientResources)
      .where(and(eq(schema.oauthClientResources.clientId, link.clientId), eq(schema.oauthClientResources.resourceId, identifier)))
      .limit(1);
    if (duplicate) {
      await db
        .delete(schema.oauthClientResources)
        .where(and(eq(schema.oauthClientResources.clientId, link.clientId), eq(schema.oauthClientResources.resourceId, row.id)));
    } else {
      await db
        .update(schema.oauthClientResources)
        .set({ resourceId: identifier })
        .where(and(eq(schema.oauthClientResources.clientId, link.clientId), eq(schema.oauthClientResources.resourceId, row.id)));
    }
  }
  await db.update(schema.oauthResources).set({ id: identifier }).where(eq(schema.oauthResources.identifier, identifier));
}

export async function ensureClientLink(db: Db, clientId: string, identifier: string): Promise<void> {
  const [link] = await db
    .select({ id: schema.oauthClientResources.id })
    .from(schema.oauthClientResources)
    .where(and(eq(schema.oauthClientResources.clientId, clientId), eq(schema.oauthClientResources.resourceId, identifier)))
    .limit(1);
  if (link) return;
  await db.insert(schema.oauthClientResources).values({
    id: crypto.randomUUID(),
    clientId,
    resourceId: identifier,
    createdAt: new Date(),
  });
}

const RESOURCE_REQUEST_PATHS = ['/api/auth/oauth2/authorize', '/api/auth/oauth2/token', '/api/auth/device/code'];

export function isTrustedResource(env: Env, resource: string): boolean {
  const domain = env.BASE_DOMAIN?.replace(/^\./, '');
  if (!domain || !URL.canParse(resource)) return false;
  const url = new URL(resource);
  if (url.protocol !== 'https:' || url.username || url.password || url.hash) return false;
  return url.hostname === domain || url.hostname.endsWith(`.${domain}`);
}

async function readParams(request: Request): Promise<URLSearchParams> {
  if (request.method === 'GET') return new URL(request.url).searchParams;
  const contentType = request.headers.get('content-type') ?? '';
  const text = await request.clone().text();
  if (!contentType.includes('application/json')) return new URLSearchParams(text);
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return new URLSearchParams();
  }
  const entries = Object.entries(body ?? {}).flatMap(([key, value]) =>
    [value].flat().flatMap((item) => (typeof item === 'string' ? [[key, item]] : []))
  );
  return new URLSearchParams(entries);
}

function basicClientId(request: Request): string | null {
  const [scheme, credentials] = (request.headers.get('authorization') ?? '').split(' ');
  if (scheme?.toLowerCase() !== 'basic' || !credentials) return null;
  try {
    return new URLSearchParams(`v=${atob(credentials).split(':')[0]}`).get('v');
  } catch {
    return null;
  }
}

/**
 * Registers resources under the base domain and links them to the requesting
 * client, so that clients never have to configure them beforehand.
 */
export async function linkTrustedResources(env: Env, request: Request, pathname: string): Promise<void> {
  if (!RESOURCE_REQUEST_PATHS.includes(pathname)) return;
  const params = await readParams(request);
  const resources = [...new Set(params.getAll('resource'))].filter((resource) => isTrustedResource(env, resource));
  const clientId = params.get('client_id') ?? basicClientId(request);
  if (resources.length === 0 || !clientId) return;

  const db = createDb(env.DATABASE_URL);
  try {
    const [client] = await db
      .select({ clientId: schema.oauthClients.clientId })
      .from(schema.oauthClients)
      .where(eq(schema.oauthClients.clientId, clientId))
      .limit(1);
    if (!client) return;
    for (const resource of resources) {
      await ensureResourceRow(db, resource);
      await ensureClientLink(db, clientId, resource);
    }
  } finally {
    waitUntil(db.$client.end());
  }
}
