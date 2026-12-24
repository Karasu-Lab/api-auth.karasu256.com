import { waitUntil } from 'cloudflare:workers';
import { and, desc, eq, gt } from 'drizzle-orm';
import { createDb } from '../db/create-db';
import * as schema from '../db/schema';
import { withAuth } from '../lib/request-auth';
import { classifySessionClient } from '../lib/session-client';
import { SessionSourceStore } from '../lib/session-source';

export async function handleUserSessions(env: Env, request: Request): Promise<Response> {
  return withAuth(env, async (auth) => {
    const current = await auth.api.getSession({ headers: request.headers });
    if (!current) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    const db = createDb(env.DATABASE_URL);
    try {
      const rows = await db
        .select({
          id: schema.sessions.id,
          ipAddress: schema.sessions.ipAddress,
          userAgent: schema.sessions.userAgent,
          createdAt: schema.sessions.createdAt,
          source: schema.sessionDevicesSource.source,
        })
        .from(schema.sessions)
        .leftJoin(schema.sessionDevicesSource, eq(schema.sessionDevicesSource.sessionId, schema.sessions.id))
        .where(and(eq(schema.sessions.userId, current.user.id), gt(schema.sessions.expiresAt, new Date())))
        .orderBy(desc(schema.sessions.createdAt));
      return Response.json(
        rows.map((row) => ({
          id: row.id,
          current: row.id === current.session.id,
          createdAt: row.createdAt.toISOString(),
          ipAddress: row.ipAddress ?? null,
          providerId: row.source ? SessionSourceStore.parse(row.source, row.id).providerId : null,
          client: classifySessionClient(row.userAgent ?? null),
        }))
      );
    } finally {
      waitUntil(db.$client.end());
    }
  });
}
