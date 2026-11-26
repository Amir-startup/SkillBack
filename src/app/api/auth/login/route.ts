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
    return NextResponse.json(
      { ok: false, error: "Supabase байланысы бапталмаған. .env файлын тексеріңіз." },
      { status: 500 }
    );
  }

  const supabase = await createServerSupabase();
  if (!supabase) {
    return NextResponse.json(
      { ok: false, error: "Серверлік Supabase клиентін жасау мүмкін болмады." },
      { status: 500 }
    );
  }

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return NextResponse.json(
      { ok: false, error: error.message || "Пошта немесе құпия сөз қате." },
      { status: 401 }
    );
  }

  const user = data.user;
  let profile = null;
  if (user) {
    const { data: p } = await supabase
      .from("profiles")
      .select("credits, city, full_name")
      .eq("id", user.id)
      .maybeSingle();
    profile = p;
  }

  return NextResponse.json({
    ok: true,
    user: user
      ? {
          id: user.id,
          email: user.email,
          name: profile?.full_name ?? user.user_metadata?.full_name ?? email.split("@")[0],
          initials: user.user_metadata?.initials ?? email[0].toUpperCase(),
          city: profile?.city ?? user.user_metadata?.city ?? "",
          credits: profile?.credits ?? 0,
          teaches: user.user_metadata?.teaches ?? [],
          learns: user.user_metadata?.learns ?? [],
        }
      : null,
  });
}
