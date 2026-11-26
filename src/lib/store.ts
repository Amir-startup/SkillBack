import { syncBooking, syncExchange, syncMessage } from "@/lib/remote";

export type PublicUser = {
  id: string;
  email: string;
  name: string;
  initials: string;
  city: string;
  credits: number;
  teaches: string[];
  learns: string[];
  remote: boolean;
  avatar_url?: string;
};

export type Exchange = {
  id: string;
  mentorSlug: string;
  mentorName: string;
  message: string;
  offer: string;
  want: string;
  creditCost: number;
  status: "pending" | "accepted";
  createdAt: string;
};

export type ChatMessage = {
  id: string;
  mentorSlug: string;
  from: "me" | "them";
  body: string;
  createdAt: string;
};

export type SkillState = {
  user: PublicUser | null;
  exchanges: Exchange[];
  messages: ChatMessage[];
  bookings: string[];
  seats: Record<string, number>;
};

const KEY = "skillback-state-v2";

function seed(): SkillState {
  return {
    user: null,
    exchanges: [],
    messages: [],
    bookings: [],
    seats: {},
  };
}

let state: SkillState = seed();
let hydrated = false;
const listeners = new Set<() => void>();

function persist() {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(state));
  listeners.forEach((listener) => listener());
}

export function readState() {
  if (typeof window === "undefined") return seed();
  if (!hydrated) {
    hydrated = true;
    try {
      localStorage.removeItem("skillback-state-v1");
    } catch {
      // ignore
    }
    const raw = localStorage.getItem(KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as Partial<SkillState>;
        const cleanMessages = (parsed.messages ?? []).filter(
          (m) => m.id !== "seed-aliya" && !m.id.startsWith("seed-")
        );
        const cleanUser =
          parsed.user && parsed.user.email !== "timur@skillback.kz" && !parsed.user.id.startsWith("local-")
            ? parsed.user
            : null;

        state = {
          ...seed(),
          ...parsed,
          user: cleanUser,
          exchanges: parsed.exchanges ?? [],
          messages: cleanMessages,
          bookings: parsed.bookings ?? [],
          seats: parsed.seats ?? {},
        };
      } catch {
        state = seed();
      }
    } else {
      state = seed();
    }
  }
  return state;
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setRemoteUser(user: PublicUser) {
  const current = readState();
  state = { ...current, user: { ...user, remote: true } };
  persist();
}

export function logout() {
  state = { ...readState(), user: null };
  persist();
}

function touchUser(credits: number) {
  if (!state.user) return;
  state = {
    ...state,
    user: { ...state.user, credits },
  };
}

export function proposeExchange(input: Omit<Exchange, "id" | "status" | "createdAt">) {
  const current = readState();
  if (!current.user) throw new Error("Алдымен кіріңіз.");
  const exchange: Exchange = {
    ...input,
    id: crypto.randomUUID(),
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  const message: ChatMessage = {
    id: crypto.randomUUID(),
    mentorSlug: input.mentorSlug,
    from: "me",
    body: input.message,
    createdAt: exchange.createdAt,
  };
  state = {
    ...current,
    exchanges: [exchange, ...current.exchanges],
    messages: [...current.messages, message],
  };
  persist();

  syncExchange({
    mentor_slug: input.mentorSlug,
    mentor_name: input.mentorName,
    message: input.message,
    offer_skill: input.offer,
    want_skill: input.want,
    credit_cost: input.creditCost,
  }).catch(() => {});

  return exchange;
}

export function bookSession(sessionId: string, cost: number, fallbackSeats: number) {
  const current = readState();
  if (!current.user) throw new Error("Алдымен кіріңіз.");
  if (current.bookings.includes(sessionId)) throw new Error("Бұл сессияға бұрын жазылдыңыз.");
  if (current.user.credits < cost) throw new Error("Кредит жеткіліксіз. Алдымен бір сабақ өткізіңіз.");
  const left = (current.seats[sessionId] ?? fallbackSeats) - 1;
  if (left < 0) throw new Error("Бос орын қалмады.");
  state = {
    ...current,
    bookings: [...current.bookings, sessionId],
    seats: { ...current.seats, [sessionId]: left },
  };
  touchUser(current.user.credits - cost);
  persist();

  syncBooking(sessionId, cost).catch(() => {});
}

export function sendMessage(mentorSlug: string, body: string) {
  const current = readState();
  if (!current.user) throw new Error("Алдымен кіріңіз.");
  const message: ChatMessage = {
    id: crypto.randomUUID(),
    mentorSlug,
    from: "me",
    body: body.trim(),
    createdAt: new Date().toISOString(),
  };
  state = { ...current, messages: [...current.messages, message] };
  persist();

  syncMessage(mentorSlug, body.trim()).catch(() => {});

  return message;
}

export function seatsLeft(sessionId: string, fallback: number) {
  const current = readState();
  return current.seats[sessionId] ?? fallback;
}
