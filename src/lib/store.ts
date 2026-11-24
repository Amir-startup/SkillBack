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

type StoredUser = PublicUser & { passwordHash: string };

export type SkillState = {
  user: PublicUser | null;
  users: StoredUser[];
  exchanges: Exchange[];
  messages: ChatMessage[];
  bookings: string[];
  seats: Record<string, number>;
};

const KEY = "skillback-state-v1";

function hash(value: string) {
  let h = 5381;
  for (const char of value) h = ((h << 5) + h) ^ char.charCodeAt(0);
  return (h >>> 0).toString(16);
}

export const demoPassword = "skillback";

function demoUser(): StoredUser {
  return {
    id: "local-timur",
    email: "timur@skillback.kz",
    name: "Тимур Нұрлан",
    initials: "ТН",
    city: "Алматы",
    credits: 12,
    teaches: ["Excel", "Аналитика"],
    learns: ["Figma", "UI-дизайн"],
    remote: false,
    passwordHash: hash(demoPassword),
  };
}

function seed(): SkillState {
  return {
    user: null,
    users: [demoUser()],
    exchanges: [],
    messages: [
      {
        id: "seed-aliya",
        mentorSlug: "aliya",
        from: "me",
        body: "Сәлем! Auto Layout-ты түсінгім келеді, орнына Excel-дегі жиынтық кестелерді көрсете аламын.",
        createdAt: new Date().toISOString(),
      },
    ],
    bookings: [],
    seats: {},
  };
}

function strip(user: StoredUser): PublicUser {
  const { passwordHash: _password, ...publicUser } = user;
  return publicUser;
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
    const raw = localStorage.getItem(KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as SkillState;
        if (!parsed.users?.some((user) => user.email === "timur@skillback.kz")) {
          parsed.users = [demoUser(), ...(parsed.users ?? [])];
        }
        state = { ...seed(), ...parsed, users: parsed.users };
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

function initialsFrom(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "S") + (parts[1]?.[0] ?? "")).toLocaleUpperCase("kk");
}

export function signupLocal(input: { name: string; email: string; password: string }) {
  const current = readState();
  const email = input.email.trim().toLowerCase();
  if (current.users.some((user) => user.email === email)) {
    throw new Error("Бұл пошта бұрын тіркелген. Кіріп көріңіз.");
  }
  const stored: StoredUser = {
    id: `local-${crypto.randomUUID()}`,
    email,
    name: input.name.trim(),
    initials: initialsFrom(input.name),
    city: "Алматы",
    credits: 12,
    teaches: ["Excel", "Аналитика"],
    learns: ["Figma", "UI-дизайн"],
    remote: false,
    passwordHash: hash(input.password),
  };
  state = { ...current, users: [...current.users, stored], user: strip(stored) };
  persist();
  return state.user;
}

export function loginLocal(email: string, password: string) {
  const current = readState();
  const stored = current.users.find((user) => user.email === email.trim().toLowerCase());
  if (!stored || stored.passwordHash !== hash(password)) {
    throw new Error("Пошта немесе құпия сөз қате.");
  }
  state = { ...current, user: strip(stored) };
  persist();
  return state.user;
}

export function setRemoteUser(user: PublicUser) {
  const current = readState();
  const stored: StoredUser = { ...user, remote: true, passwordHash: "" };
  const users = current.users.some((item) => item.email === user.email)
    ? current.users.map((item) => (item.email === user.email ? stored : item))
    : [...current.users, stored];
  state = { ...current, users, user: strip(stored) };
  persist();
}

export function logout() {
  state = { ...readState(), user: null };
  persist();
}

function touchUser(credits: number) {
  if (!state.user) return;
  const email = state.user.email;
  state = {
    ...state,
    user: { ...state.user, credits },
    users: state.users.map((user) => (user.email === email ? { ...user, credits } : user)),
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
  return message;
}

export function seatsLeft(sessionId: string, fallback: number) {
  const current = readState();
  return current.seats[sessionId] ?? fallback;
}
