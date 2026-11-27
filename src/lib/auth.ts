// Server-side authentication utilities (Web Crypto HMAC-SHA256 for Node & Edge)

export const SESSION_COOKIE_NAME = "bl_session";

export const DIRECT_ROLL_NUMBERS = new Set([
  "25L31A05X7",
  "25L31A05X5",
  "25L31A05X6",
  "25L31A05V5",
]);

export function getCommonPasskey(): string {
  return process.env.COURSE_PASSKEY || "SHDN-5756-14201120";
}

function getAuthSecret(): string {
  return (
    process.env.AUTH_SECRET ||
    process.env.DATABASE_URL ||
    "beyond-leetcode-local-session-secret-v1"
  );
}

async function hmacSign(payloadB64: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(getAuthSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(payloadB64));
  const bytes = new Uint8Array(sig);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(b64: string): string {
  const padded = b64.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((b64.length + 3) % 4);
  const bin = atob(padded);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export interface SessionPayload {
  rollNo: string;
  isDirect: boolean;
  exp: number;
}

export async function createSessionToken(rollNo: string, isDirect: boolean): Promise<string> {
  const payload: SessionPayload = {
    rollNo,
    isDirect,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 30, // 30 days
  };
  const payloadB64 = toBase64Url(JSON.stringify(payload));
  const sig = await hmacSign(payloadB64);
  return `${payloadB64}.${sig}`;
}

export async function verifySessionToken(token: string | undefined): Promise<SessionPayload | null> {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, sig] = parts;
  const expected = await hmacSign(payloadB64);
  if (sig !== expected) return null;
  try {
    const parsed = JSON.parse(fromBase64Url(payloadB64)) as SessionPayload;
    if (!parsed.rollNo || parsed.exp < Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}
