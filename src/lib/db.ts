import { neon } from "@neondatabase/serverless";

// In-memory fallback for local builds/runs when DATABASE_URL is not configured
const memoryDevices = new Set<string>();
const memoryUsers = new Map<string, { isDirect: boolean; loginCount: number }>();
let schemaInitialized = false;

export function getDatabaseUrl(): string | undefined {
  return process.env.DATABASE_URL || process.env.POSTGRES_URL;
}

export async function ensureSchema(): Promise<boolean> {
  const url = getDatabaseUrl();
  if (!url) return false;
  if (schemaInitialized) return true;

  const sql = neon(url);
  await sql`
    CREATE TABLE IF NOT EXISTS site_devices (
      device_id TEXT PRIMARY KEY,
      first_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS auth_users (
      roll_no TEXT PRIMARY KEY,
      is_direct BOOLEAN NOT NULL DEFAULT FALSE,
      last_login_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      login_count INTEGER NOT NULL DEFAULT 1
    )
  `;
  schemaInitialized = true;
  return true;
}

export async function recordUniqueView(deviceId: string): Promise<{ count: number; counted: boolean }> {
  const url = getDatabaseUrl();
  if (!url) {
    const isNew = !memoryDevices.has(deviceId);
    memoryDevices.add(deviceId);
    return { count: memoryDevices.size, counted: isNew };
  }

  await ensureSchema();
  const sql = neon(url);
  const inserted = await sql`
    INSERT INTO site_devices (device_id)
    VALUES (${deviceId})
    ON CONFLICT (device_id) DO NOTHING
    RETURNING device_id
  `;
  const rows = await sql`SELECT COUNT(*)::int AS total FROM site_devices`;
  const total = (rows[0]?.total as number | undefined) ?? 0;
  return { count: total, counted: inserted.length > 0 };
}

export async function getUniqueViewCount(): Promise<number> {
  const url = getDatabaseUrl();
  if (!url) return memoryDevices.size;

  await ensureSchema();
  const sql = neon(url);
  const rows = await sql`SELECT COUNT(*)::int AS total FROM site_devices`;
  return (rows[0]?.total as number | undefined) ?? 0;
}

export async function recordUserLogin(rollNo: string, isDirect: boolean): Promise<void> {
  const url = getDatabaseUrl();
  if (!url) {
    const prev = memoryUsers.get(rollNo);
    memoryUsers.set(rollNo, {
      isDirect,
      loginCount: (prev?.loginCount ?? 0) + 1,
    });
    return;
  }

  await ensureSchema();
  const sql = neon(url);
  await sql`
    INSERT INTO auth_users (roll_no, is_direct, last_login_at, login_count)
    VALUES (${rollNo}, ${isDirect}, NOW(), 1)
    ON CONFLICT (roll_no)
    DO UPDATE SET
      last_login_at = NOW(),
      login_count = auth_users.login_count + 1
  `;
}
