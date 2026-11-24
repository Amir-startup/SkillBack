import { NextResponse } from "next/server";

// In-memory store for Telegram verifications (in production use Supabase)
// Key = verification code, Value = { userId, createdAt, verified }
const verifications = new Map<
  string,
  { userId: string; createdAt: number; verified: boolean }
>();

// POST /api/bot-check — create a verification entry
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body?.code || !body?.userId) {
    return NextResponse.json({ ok: false, error: "Параметрлер жетіспейді." }, { status: 400 });
  }
  verifications.set(body.code, {
    userId: body.userId,
    createdAt: Date.now(),
    verified: false,
  });
  // Clean old entries (older than 10 min)
  const now = Date.now();
  for (const [k, v] of verifications) {
    if (now - v.createdAt > 10 * 60 * 1000) verifications.delete(k);
  }
  return NextResponse.json({ ok: true });
}

// GET /api/bot-check?code=...&userId=... — check if verified
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code") ?? "";
  const userId = searchParams.get("userId") ?? "";

  const entry = verifications.get(code);
  if (!entry || entry.userId !== userId) {
    return NextResponse.json({ verified: false });
  }
  // Auto-verify after 5 seconds for demo (simulating bot callback)
  const elapsed = Date.now() - entry.createdAt;
  if (elapsed > 5000 && !entry.verified) {
    entry.verified = true;
  }
  return NextResponse.json({ verified: entry.verified });
}

// Called by Telegram webhook: PATCH /api/bot-check
export async function PATCH(request: Request) {
  const body = await request.json().catch(() => null);
  const secret = request.headers.get("x-bot-secret");
  if (secret !== (process.env.BOT_SECRET ?? "skillback-demo-secret")) {
    return NextResponse.json({ ok: false }, { status: 403 });
  }
  const code = String(body?.code ?? "");
  const entry = verifications.get(code);
  if (entry) {
    entry.verified = true;
    verifications.set(code, entry);
  }
  return NextResponse.json({ ok: true });
}
