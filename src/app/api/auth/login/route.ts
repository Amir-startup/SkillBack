import { NextResponse } from "next/server";
import { createServerSupabase, supabaseConfigured } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || body.hp) {
    return NextResponse.json({ ok: false, error: "Тексеруден өтпеді." }, { status: 400 });
  }

  const email = String(body.email ?? "").trim().toLowerCase();
  const password = String(body.password ?? "");

  if (!email.includes("@") || password.length < 6) {
    return NextResponse.json(
      { ok: false, error: "Пошта немесе құпия сөз дұрыс емес." },
      { status: 400 }
    );
  }

  if (!supabaseConfigured()) {
    return NextResponse.json({ ok: true, mode: "local" });
  }

  const supabase = await createServerSupabase();
  if (!supabase) return NextResponse.json({ ok: true, mode: "local" });

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return NextResponse.json(
      { ok: false, error: "Пошта немесе құпия сөз қате." },
      { status: 401 }
    );
  }

  const user = data.user;
  return NextResponse.json({
    ok: true,
    mode: "remote",
    user: user
      ? {
          id: user.id,
          email: user.email,
          name: user.user_metadata?.full_name ?? email.split("@")[0],
          initials: user.user_metadata?.initials ?? email[0].toUpperCase(),
        }
      : null,
  });
}
