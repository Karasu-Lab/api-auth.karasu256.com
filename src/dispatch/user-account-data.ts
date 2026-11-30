import { waitUntil } from 'cloudflare:workers';
import { and, eq } from 'drizzle-orm';
import { z } from 'zod';
import { BadRequestError, NotFoundError } from '@karasu-lab/types/server';
import { createDb } from '../db/create-db';
import { accounts, firebaseUsers, users } from '../db/schema';
import type { Dispatchable, DispatchContext } from '../lib/dispatch';

const USER_IMAGE_PATH = /^\/api\/v1\/internal\/users\/([^/]+)\/image$/;
const FIREBASE_UID_PATH = /^\/api\/v1\/internal\/users\/([^/]+)\/firebase-uid$/;
const LINKED_PROVIDERS_PATH = /^\/api\/v1\/internal\/users\/([^/]+)\/linked-providers$/;
const LINKED_PROVIDER_PATH = /^\/api\/v1\/internal\/users\/([^/]+)\/linked-providers\/([^/]+)$/;

const userImageSchema = z.object({ image: z.string().max(2048).nullable() });
const firebaseUidSchema = z.object({ firebaseUid: z.string().nullable() });
const linkedProvidersSchema = z.object({ providerIds: z.array(z.string()) });

function pathParam(pathname: string, pattern: RegExp, index: number): string | null {
  const match = pattern.exec(pathname);
  return match ? decodeURIComponent(match[index]) : null;
}

async function withDb<T>(env: Env, work: (db: ReturnType<typeof createDb>) => Promise<T>): Promise<T> {
  const db = createDb(env.DATABASE_URL);
  try {
    return await work(db);
  } finally {
    waitUntil(db.$client.end());
  }
}

export class GetUserImageDispatch implements Dispatchable {
  private context: DispatchContext;
  private userId: string | null = null;

  constructor(context: DispatchContext) {
    this.context = context;
  }

  matches(): boolean {
    if (this.context.request.method !== 'GET') return false;
    this.userId = pathParam(this.context.pathname, USER_IMAGE_PATH, 1);
    return this.userId !== null;
  }

  async handle(): Promise<Response> {
    const [row] = await withDb(this.context.env, (db) =>
      db.select({ image: users.image }).from(users).where(eq(users.id, this.userId as string))
    );
    if (!row) throw new NotFoundError();
    return Response.json(userImageSchema.parse(row));
  }
}

export class SetUserImageDispatch implements Dispatchable {
  private context: DispatchContext;
  private userId: string | null = null;

  constructor(context: DispatchContext) {
    this.context = context;
  }

  matches(): boolean {
    if (this.context.request.method !== 'POST') return false;
    this.userId = pathParam(this.context.pathname, USER_IMAGE_PATH, 1);
    return this.userId !== null;
  }

  async handle(): Promise<Response> {
    const parsed = userImageSchema.safeParse(this.context.body);
    if (!parsed.success) throw new BadRequestError();
    const [row] = await withDb(this.context.env, (db) =>
      db
        .update(users)
        .set({ image: parsed.data.image, updatedAt: new Date() })
        .where(eq(users.id, this.userId as string))
        .returning({ image: users.image })
    );
    if (!row) throw new NotFoundError();
    return Response.json(userImageSchema.parse(row));
  }
}

export class GetFirebaseUidDispatch implements Dispatchable {
  private context: DispatchContext;
  private userId: string | null = null;

  constructor(context: DispatchContext) {
    this.context = context;
  }

  matches(): boolean {
    if (this.context.request.method !== 'GET') return false;
    this.userId = pathParam(this.context.pathname, FIREBASE_UID_PATH, 1);
    return this.userId !== null;
  }

  async handle(): Promise<Response> {
    const [row] = await withDb(this.context.env, (db) =>
      db
        .select({ firebaseUid: firebaseUsers.firebaseUid })
        .from(firebaseUsers)
        .where(eq(firebaseUsers.userId, this.userId as string))
    );
    return Response.json(firebaseUidSchema.parse({ firebaseUid: row?.firebaseUid ?? null }));
  }
}

export class ListLinkedProvidersDispatch implements Dispatchable {
  private context: DispatchContext;
  private userId: string | null = null;

  constructor(context: DispatchContext) {
    this.context = context;
  }

  matches(): boolean {
    if (this.context.request.method !== 'GET') return false;
    this.userId = pathParam(this.context.pathname, LINKED_PROVIDERS_PATH, 1);
    return this.userId !== null;
  }

  async handle(): Promise<Response> {
    const rows = await withDb(this.context.env, (db) =>
      db
        .select({ providerId: accounts.providerId })
        .from(accounts)
        .where(eq(accounts.userId, this.userId as string))
    );
    return Response.json(linkedProvidersSchema.parse({ providerIds: rows.map((row) => row.providerId) }));
  }
}

export class DeleteLinkedProviderDispatch implements Dispatchable {
  private context: DispatchContext;
  private userId: string | null = null;
  private providerId: string | null = null;

  constructor(context: DispatchContext) {
    this.context = context;
  }

  matches(): boolean {
    if (this.context.request.method !== 'DELETE') return false;
    this.userId = pathParam(this.context.pathname, LINKED_PROVIDER_PATH, 1);
    this.providerId = pathParam(this.context.pathname, LINKED_PROVIDER_PATH, 2);
    return this.userId !== null && this.providerId !== null;
  }

  async handle(): Promise<Response> {
    const deleted = await withDb(this.context.env, (db) =>
      db
        .delete(accounts)
        .where(and(eq(accounts.userId, this.userId as string), eq(accounts.providerId, this.providerId as string)))
        .returning({ id: accounts.id })
    );
    if (deleted.length === 0) throw new NotFoundError();
    return new Response(null, { status: 204 });
  }
}
