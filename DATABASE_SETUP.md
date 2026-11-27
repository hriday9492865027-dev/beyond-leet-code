# Neon Postgres Setup (Vercel)

1. In your Vercel project dashboard, go to **Storage → Create Database → Neon (Serverless Postgres)** and link it to this project.
2. Vercel automatically injects `DATABASE_URL` (and `POSTGRES_URL`) into your environment variables.
3. Optionally set `AUTH_SECRET` in **Settings → Environment Variables**.
4. Tables (`site_devices` and `auth_users`) are created automatically on the first request, or you can run:

```sql
CREATE TABLE IF NOT EXISTS site_devices (
  device_id TEXT PRIMARY KEY,
  first_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS auth_users (
  roll_no TEXT PRIMARY KEY,
  is_direct BOOLEAN NOT NULL DEFAULT FALSE,
  last_login_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  login_count INTEGER NOT NULL DEFAULT 1
);
```
