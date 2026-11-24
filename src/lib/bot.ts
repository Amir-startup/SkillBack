import { createHmac, timingSafeEqual } from "crypto";

const secret = () => process.env.BOT_SECRET || "skillback-demo-secret";

export const CAPTCHA_TILES = [
  { id: "laptop", emoji: "💻", label: "Ноутбук", ok: true },
  { id: "car", emoji: "🚗", label: "Көлік", ok: false },
  { id: "book", emoji: "📚", label: "Кітап", ok: true },
  { id: "plane", emoji: "✈️", label: "Ұшақ", ok: false },
  { id: "guitar", emoji: "🎸", label: "Гитара", ok: true },
  { id: "house", emoji: "🏠", label: "Үй", ok: false },
] as const;

const CORRECT = CAPTCHA_TILES.filter((tile) => tile.ok)
  .map((tile) => tile.id)
  .sort()
  .join(",");

export function challengeMatches(selected: string[]) {
  return [...selected].sort().join(",") === CORRECT;
}

export function issueToken() {
  const exp = Date.now() + 10 * 60 * 1000;
  const nonce = Math.random().toString(36).slice(2);
  const body = `${exp}.${nonce}`;
  const sig = createHmac("sha256", secret()).update(body).digest("base64url");
  return `${body}.${sig}`;
}

export function verifyToken(token: unknown) {
  if (typeof token !== "string") return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [exp, nonce, sig] = parts;
  const expected = createHmac("sha256", secret())
    .update(`${exp}.${nonce}`)
    .digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  return Number(exp) > Date.now();
}
