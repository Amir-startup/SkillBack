# Skillback — Дағды алмасу платформасы

> Ақшасыз білім алмасу. Бір сағат сабақ — бір кредит.

## Стек

| Технология | Пайдалану |
|---|---|
| **Next.js 15** (App Router) | Фронтенд + API routes |
| **Supabase** | База данных + Auth + Realtime |
| **TypeScript** | Тип қауіпсіздігі |
| **Tailwind CSS v3** | Стильдер |
| **Telegram Bot** | Верификация |

## Дизайн

Juno (Dribbble) вдохновленный тёмный SaaS дизайн:
- 🌙 Dark mode (glassmorphism карточки)
- 🎨 Gradient text (`indigo → violet → purple`)
- ✨ Subtle glow effects
- 📱 Fully responsive (мобильды bottom nav)

---

## Жылдам іске қосу

### 1. Зависимости

```bash
npm install
```

### 2. Supabase конфигурация

`.env.example` файлынан `.env.local` жасаңыз:

```bash
cp .env.example .env.local
```

`.env.local` файлын толтырыңыз:

```env
NEXT_PUBLIC_SUPABASE_URL=https://ваш_проект.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=ваш_anon_key
BOT_SECRET=кемінде_32_символды_құпия_кілт
TELEGRAM_BOT_TOKEN=BotFather_берген_токен
```

### 3. Supabase схемасын жасаңыз

Supabase Dashboard → SQL Editor → `supabase/schema.sql` файлының мазмұнын қойыңыз → Run.

### 4. Dev серверін іске қосыңыз

```bash
npm run dev
```

http://localhost:3000 — бетіне кіріңіз.

---

## Беттер

| Бет | URL | Сипаттама |
|---|---|---|
| Лендинг | `/` | Басты бет (Juno дизайны) |
| Тіркелу | `/signup` | Бот верификациясымен тіркелу |
| Кіру | `/login` | Аккаунтқа кіру |
| Дашборд | `/app` | Басты дашборд |
| Алмасулар | `/app/exchanges` | Дағды алмасуды ұсыну |
| Сессиялар | `/app/sessions` | Топтық сабақтарға жазылу |
| Хабарламалар | `/app/messages` | Чат |
| Верификация | `/verify` | Telegram верификациясы |

---

## Telegram бот верификациясы

### Принцип

1. `/verify` бетінде пайдаланушыға 6 цифрлы код беріледі (5 минутқа жарамды).
2. Пайдаланушы `@SkillbackBot`-қа `/verify 123456` командасын жібереді.
3. Бот `PATCH /api/bot-check` эндпоинтін шақырады.
4. Страница 3 секунд сайын `GET /api/bot-check?code=...` арқылы тексереді.
5. Верификация расталды — ✅.

### Telegram бот жасау

1. [@BotFather](https://t.me/BotFather)-ға `/newbot` командасын жіберіңіз.
2. Бот атауын және username-ін қойыңыз.
3. Алынған токенді `TELEGRAM_BOT_TOKEN`-ге жазыңыз.
4. Вебхук орнатыңыз:

```
https://api.telegram.org/bot{TOKEN}/setWebhook?url=https://your-domain.com/api/telegram-webhook
```

### Webhook handler (болашақта қосу)

`/src/app/api/telegram-webhook/route.ts` файлын жасаңыз:

```typescript
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  const text = body.message?.text ?? '';
  const match = text.match(/^\/verify\s+(\d{6})$/);
  if (!match) return NextResponse.json({ ok: true });
  
  const code = match[1];
  await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/bot-check`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'x-bot-secret': process.env.BOT_SECRET ?? '',
    },
    body: JSON.stringify({ code }),
  });
  
  // Send confirmation to user
  await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: body.message.chat.id,
      text: '✅ Верификация сәтті өтті! Skillback-қа оралыңыз.',
    }),
  });
  
  return NextResponse.json({ ok: true });
}
```

---

## Деректер базасы схемасы

```
profiles         — Пайдаланушы профильдері
skills           — Дағдылар (ұсынылатын / үйренілетін)
exchanges        — Алмасу сұраныстары
group_sessions   — Топтық сессиялар
session_enrollments — Сессияға жазылулар
reviews          — Пікірлер
telegram_verifications — Telegram верификациялары
messages         — Хабарламалар
```

---

## Демо аккаунт

Supabase конфигурацияланбаған жағдайда демо режим іске қосылады:

| | Мән |
|---|---|
| **Email** | `timur@skillback.kz` |
| **Құпия сөз** | `skillback` |

Деректер браузердің `localStorage`-ында сақталады.

---

## Деплой (Vercel)

```bash
# Vercel CLI
npx vercel

# немесе GitHub репозиторийін Vercel-ге қосыңыз
# Environment variables-ті Vercel Dashboard-та орнатыңыз
```

---

## Лицензия

MIT © 2025 Skillback
