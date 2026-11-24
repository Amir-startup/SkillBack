import Link from "next/link";

export default function HelpPage() {
  return (
    <main className="page-narrow prose">
      <Link href="/" className="logo">skillback</Link>
      <h1>Көмек</h1>
      <p>Демо аккаунт: timur@skillback.kz, құпия сөз skillback. Кірер алдында суретті тексеруден өтіңіз: ноутбук, кітап және гитара.</p>
      <p>
        Supabase қосқыңыз келсе, жобада жаңа жоба ашып, supabase/schema.sql файлын SQL Editor-ға қойыңыз.
        .env.local ішіне NEXT_PUBLIC_SUPABASE_URL және NEXT_PUBLIC_SUPABASE_ANON_KEY жазыңыз.
        Пошта растауы өшірулі болса, тіркелу бірден сессия ашады.
      </p>
      <p>Кілттер жоқ кезде платформа сол браузерде жұмыс істейді: алмасу, сессия және хабарлама сол жерде сақталады.</p>
      <Link className="btn btn-dark" href="/login">Кіру</Link>
    </main>
  );
}
