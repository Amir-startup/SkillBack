import { NextResponse } from "next/server";
import { createServerSupabase, supabaseConfigured } from "@/lib/supabase/server";

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "S") + (parts[1]?.[0] ?? "")).toLocaleUpperCase("kk");
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || body.hp) {
    return NextResponse.json({ ok: false, error: "Тексеруден өтпеді." }, { status: 400 });
  }
  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim().toLowerCase();
  const password = String(body.password ?? "");

  if (name.length < 2 || !email.includes("@") || password.length < 6) {
    return NextResponse.json(
      { ok: false, error: "Атыңызды, поштаңызды және кемінде 6 таңбалы құпия сөзді жазыңыз." },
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

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: name,
        initials: initials(name),
        teaches: [],
        learns: [],
      },
    },
  });

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    needsEmail: !data.session,
    user: data.user
      ? {
          id: data.user.id,
          email: data.user.email,
          name,
          initials: initials(name),
          city: "",
          credits: 0,
          teaches: [],
          learns: [],
        }
      : null,
  });
}
