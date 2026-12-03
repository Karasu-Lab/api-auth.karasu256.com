import { oauthProvider } from '@better-auth/oauth-provider';
import { betterAuth } from 'better-auth';
import { jwt } from 'better-auth/plugins/jwt';
import { getTableName, type Table } from 'drizzle-orm';
import { createHash, createHmac, randomBytes } from 'node:crypto';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as schema from '../src/db/schema';

const SECRET = 'test-better-auth-secret';
const BASE_URL = 'https://auth.test';
const REDIRECT_URI = 'https://client.test/callback';

type Row = Record<string, unknown>;

const holder = vi.hoisted(() => ({
  redis: new Map<string, string>(),
  memory: {} as Record<string, Record<string, unknown>[]>,
  info: [] as Record<string, unknown>[],
  updates: 0,
  userId: '',
}));

vi.mock('cloudflare:workers', () => ({ waitUntil: () => undefined }));

vi.mock('@upstash/redis/cloudflare', () => ({
  Redis: class {
    async ping() {
      return 'PONG';
    }
    async get(key: string) {
      return holder.redis.get(key) ?? null;
    }
    async set(key: string, value: string, options?: { xx?: boolean }) {
      if (options?.xx && !holder.redis.has(key)) return null;
      holder.redis.set(key, value);
      return 'OK';
    }
    async del(...keys: string[]) {
      keys.forEach((key) => holder.redis.delete(key));
    }
  },
}));

vi.mock('@better-auth/drizzle-adapter', async () => {
  const { memoryAdapter } = await import('better-auth/adapters/memory');
  return { drizzleAdapter: () => memoryAdapter(holder.memory) };
});

vi.mock('../src/db/create-db', () => {
  const rowsOf = (table: Table): Row[] => {
    if (getTableName(table) === getTableName(schema.oauthClients)) return holder.memory.oauthClient;
    if (getTableName(table) === getTableName(schema.oauthClientInfo)) return holder.info;
    return [];
  };
  return {
    createDb: () => ({
      select: (fields?: Record<string, unknown>) => ({
        from: (table: Table) => {
          const rows = rowsOf(table).map((row) =>
            fields ? Object.fromEntries(Object.keys(fields).map((key) => [key, row[key === 'method' ? 'tokenEndpointAuthMethod' : key] ?? null])) : row
          );
          const query = () => Object.assign(Promise.resolve(rows), { limit: async () => rows });
          return { where: query };
        },
      }),
      insert: (table: Table) => ({
        values: (values: Row) => ({
          onConflictDoUpdate: async () => {
            rowsOf(table).splice(0, Infinity, values);
          },
        }),
      }),
      update: (table: Table) => ({
        set: (values: Row) => ({
          where: async () => {
            holder.updates += 1;
            rowsOf(table).forEach((row) => Object.assign(row, values));
          },
        }),
      }),
      $client: { end: async () => undefined },
    }),
  };
});

vi.mock('../src/lib/request-auth', () => ({
  withAuth: async (_env: unknown, fn: (auth: unknown) => unknown) => fn({ api: { getSession: async () => ({ user: { id: holder.userId } }) } }),
}));

const { ListOAuthClientInfoDispatch, UpsertOAuthClientInfoDispatch } = await import('../src/dispatch/oauth-client-info');
const { normalizeClientAuthentication } = await import('../src/lib/client-authentication');
const { oauthClientRedisAdapter } = await import('../src/lib/oauth-client-adapter');

const env = {
  UPSTASH_REDIS_REST_URL: 'https://redis.example.test',
  UPSTASH_REDIS_REST_TOKEN: 'token',
  DATABASE_URL: 'postgres://unused',
  HYPERDRIVE: { connectionString: 'postgres://unused' },
} as Env;

function buildAuth() {
  return betterAuth({
    secret: SECRET,
    baseURL: BASE_URL,
    database: oauthClientRedisAdapter(env, {} as never, { provider: 'pg', schema: { oauthClient: schema.oauthClients } }),
    emailAndPassword: { enabled: true },
    plugins: [
      jwt(),
      oauthProvider({
        loginPage: `${BASE_URL}/sign-in`,
        consentPage: `${BASE_URL}/oauth/consent`,
        scopes: ['openid'],
        allowDynamicClientRegistration: true,
        allowUnauthenticatedClientRegistration: true,
      }),
    ],
  });
}

type Auth = ReturnType<typeof buildAuth>;

async function registerPublicClient(auth: Auth): Promise<string> {
  const response = await auth.handler(
    new Request(`${BASE_URL}/api/auth/oauth2/register`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        client_name: 'Switching Client',
        redirect_uris: [REDIRECT_URI],
        scope: 'openid',
        grant_types: ['authorization_code'],
        response_types: ['code'],
        token_endpoint_auth_method: 'none',
      }),
    })
  );
  expect(response.status).toBe(201);
  return ((await response.json()) as { client_id: string }).client_id;
}

async function findClient(auth: Auth, clientId: string) {
  const context = await auth.$context;
  return context.adapter.findOne<{ tokenEndpointAuthMethod: string }>({ model: 'oauthClient', where: [{ field: 'clientId', value: clientId }] });
}

async function saveClientInfo(clientId: string, isPublic: boolean): Promise<{ client_secret?: string }> {
  const pathname = `/api/v1/oauth-client-info/${clientId}`;
  const dispatch = new UpsertOAuthClientInfoDispatch({
    env,
    request: new Request(`${BASE_URL}${pathname}`, { method: 'PUT' }),
    pathname,
    body: { name: 'Switching Client', public: isPublic },
  });
  expect(dispatch.matches()).toBe(true);
  return (await dispatch.handle()).json();
}

async function authorize(auth: Auth, clientId: string, challenge: string): Promise<string> {
  const context = await auth.$context;
  const user = await context.internalAdapter.createUser({ email: 'test@example.com', name: 'Test User', emailVerified: true });
  const session = await context.internalAdapter.createSession(user.id, false);
  const signature = createHmac('sha256', SECRET).update(session.token).digest('base64');
  const cookie = `__Secure-better-auth.session_token=${encodeURIComponent(`${session.token}.${signature}`)}`;
  const params = new URLSearchParams({
    response_type: 'code',
    client_id: clientId,
    redirect_uri: REDIRECT_URI,
    scope: 'openid',
    state: 'flow-state',
    code_challenge: challenge,
    code_challenge_method: 'S256',
  });

  let response = await auth.handler(new Request(`${BASE_URL}/api/auth/oauth2/authorize?${params}`, { headers: { cookie } }));
  for (let step = 0; step < 6; step++) {
    const location =
      response.headers.get('location') ??
      ((await response
        .clone()
        .json()
        .catch(() => null)) as { url?: string } | null)?.url;
    if (!location) break;
    const url = new URL(location, BASE_URL);
    if (url.href.startsWith(REDIRECT_URI)) return url.searchParams.get('code') as string;
    response =
      url.pathname === '/oauth/consent'
        ? await auth.handler(
            new Request(`${BASE_URL}/api/auth/oauth2/consent`, {
              method: 'POST',
              headers: { cookie, origin: BASE_URL, 'content-type': 'application/json' },
              body: JSON.stringify({ accept: true, oauth_query: url.search.slice(1) }),
            })
          )
        : await auth.handler(new Request(url, { headers: { cookie } }));
  }
  throw new Error(`authorize stopped with status ${response.status}`);
}

describe('switching the client authentication method', () => {
  beforeEach(() => {
    holder.redis.clear();
    holder.memory = Object.fromEntries(
      ['user', 'session', 'account', 'verification', 'jwks', 'oauthClient', 'oauthAccessToken', 'oauthRefreshToken', 'oauthConsent', 'oauthResource', 'oauthClientResource', 'oauthClientAssertion'].map(
        (model) => [model, [] as Row[]]
      )
    );
    holder.info = [];
    holder.updates = 0;
    holder.userId = 'owner';
  });

  it('exchanges a code with client_secret_post right after a public client becomes confidential', async () => {
    const auth = buildAuth();
    const clientId = await registerPublicClient(auth);
    const verifier = randomBytes(32).toString('base64url');
    const code = await authorize(auth, clientId, createHash('sha256').update(verifier).digest('base64url'));
    await findClient(auth, clientId);
    expect(holder.redis.has(`oauth-client-${clientId}`)).toBe(true);

    const { client_secret: clientSecret } = await saveClientInfo(clientId, false);

    const pathname = '/api/auth/oauth2/token';
    const request = new Request(`${BASE_URL}${pathname}`, {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code,
        redirect_uri: REDIRECT_URI,
        client_id: clientId,
        client_secret: clientSecret as string,
        code_verifier: verifier,
      }).toString(),
    });
    const response = await auth.handler(await normalizeClientAuthentication(env, request, pathname));

    expect(await response.json()).toMatchObject({ access_token: expect.any(String) });
    expect(await findClient(auth, clientId)).toMatchObject({ tokenEndpointAuthMethod: 'client_secret_basic' });
    expect(holder.redis.has(`oauth-client-${clientId}`)).toBe(false);
  });

  it('removes the cached client when it becomes public', async () => {
    const auth = buildAuth();
    const clientId = await registerPublicClient(auth);
    await saveClientInfo(clientId, false);
    holder.redis.set(`oauth-client-${clientId}`, JSON.stringify({ clientId, tokenEndpointAuthMethod: 'client_secret_basic' }));

    await saveClientInfo(clientId, true);

    expect(holder.redis.has(`oauth-client-${clientId}`)).toBe(false);
    expect(await findClient(auth, clientId)).toMatchObject({ tokenEndpointAuthMethod: 'none' });
  });

  it('does not update clients when listing their info', async () => {
    const auth = buildAuth();
    const clientId = await registerPublicClient(auth);
    holder.info = [{ clientId, public: false }];
    holder.memory.oauthClient[0].clientSecret = 'hashed';

    const response = await new ListOAuthClientInfoDispatch({
      env,
      request: new Request(`${BASE_URL}/api/v1/oauth-client-info`),
      pathname: '/api/v1/oauth-client-info',
      body: undefined,
    }).handle();

    expect(response.status).toBe(200);
    expect(holder.updates).toBe(0);
  });
});
