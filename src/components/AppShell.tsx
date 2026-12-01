"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { logout, readState, setRemoteUser, subscribe, type SkillState } from "@/lib/store";
import { createBrowserSupabase } from "@/lib/supabase/browser";
import { useTheme } from "@/lib/theme";

const links = [
  { href: "/app", label: "Шолу", icon: "🏠" },
  { href: "/app/exchanges", label: "Алмасуларым", icon: "🔄" },
  { href: "/app/sessions", label: "Сессиялар", icon: "📅" },
  { href: "/app/messages", label: "Хабарламалар", icon: "💬" },
  { href: "/app/profile", label: "Профиль", icon: "👤" },
];

function Mark() {
  return (
    <span
      style={{
        width: 28,
        height: 28,
        borderRadius: 9,
        background: "linear-gradient(135deg, #ff6200, #ff3400)",
        display: "grid",
        placeItems: "center",
        flexShrink: 0,
        boxShadow: "0 0 14px rgba(255, 75, 0, 0.45)",
      }}
      aria-hidden
    >
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
        <path
          d="M3 11c1.4-2.6 2.8-4.6 5-4.6S11.6 8.4 13 11"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="8" cy="4.5" r="1.5" fill="#ffffff" />
      </svg>
    </span>
  );
}

export function useSkillback() {
  const [state, setState] = useState<SkillState | null>(null);
  useEffect(() => {
    setState(readState());
    return subscribe(() => setState(readState()));
  }, []);
  return state;
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const state = useSkillback();
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const supabase = createBrowserSupabase();
    if (!supabase) return;

    supabase.auth.getUser().then(async ({ data }) => {
      if (data.user) {
        const u = data.user;
        const { data: profile } = await supabase
          .from("profiles")
          .select("credits, city, full_name, avatar_url")
          .eq("id", u.id)
          .maybeSingle();

        const fullName = profile?.full_name ?? u.user_metadata?.full_name ?? u.email?.split("@")[0] ?? "Пайдаланушы";
        const userInitials = u.user_metadata?.initials ?? fullName.slice(0, 2).toUpperCase();
        const avatarUrl = profile?.avatar_url ?? u.user_metadata?.avatar_url;
        setRemoteUser({
          id: u.id,
          email: u.email ?? "",
          name: fullName,
          initials: userInitials,
          avatar_url: avatarUrl,
          city: profile?.city ?? u.user_metadata?.city ?? "",
          credits: profile?.credits ?? 0,
          teaches: u.user_metadata?.teaches ?? [],
          learns: u.user_metadata?.learns ?? [],
          remote: true,
        });
      } else {
        logout();
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT" || !session) {
        logout();
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (state && !state.user) router.replace("/login");
  }, [state, router]);

  if (!state?.user) {
    return (
      <main
        style={{
          minHeight: "100vh",
          background: "#070709",
          display: "grid",
          placeItems: "center",
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            border: "3px solid rgba(255, 75, 0, 0.25)",
            borderTopColor: "#ff5500",
            borderRadius: "50%",
            animation: "spin 0.8s linear infinite",
          }}
        />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </main>
    );
  }

  const user = state.user;

  async function handleLogout() {
    logout();
    const supabase = createBrowserSupabase();
    if (supabase) {
      await supabase.auth.signOut();
    }
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    router.push("/");
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--app-bg, #0d0d1a)", color: "var(--app-text, #f0f0ff)", width: "100%" }}>
      <header className="app-nav">
        <div className="inner">
          <Link href="/app" className="logo">
            <Mark />
            skillback
          </Link>
          <nav className="app-links">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={pathname === link.href ? "active" : ""}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <span
            className="credit"
            style={{
              background: "rgba(255, 75, 0, 0.12)",
              color: "#ffa366",
              border: "1px solid rgba(255, 85, 0, 0.3)",
              fontWeight: 700,
            }}
          >
            {user.credits} кредит
          </span>

          {/* Быстрый переключатель темы */}
          <button
            type="button"
            onClick={toggleTheme}
            title={theme === "dark" ? "Ашық тақырыпқа ауысу (Светлая тема)" : "Күңгірт тақырыпқа ауысу (Темная тема)"}
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 12,
              width: 36,
              height: 36,
              display: "grid",
              placeItems: "center",
              cursor: "pointer",
              fontSize: 16,
              color: "white",
              transition: "transform 0.15s, background 0.15s",
              flexShrink: 0,
            }}
            aria-label="Тема ауыстыру"
          >
            {theme === "dark" ? "🌙" : "☀️"}
          </button>

          <div style={{ position: "relative" }}>
            <button
              className="avatar-btn"
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Профиль"
              style={{
                overflow: "hidden",
                padding: 0,
                display: "grid",
                placeItems: "center",
                borderRadius: "50%",
              }}
            >
              {user.avatar_url ? (
                <img
                  src={user.avatar_url}
                  alt={user.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }}
                />
              ) : (
                user.initials
              )}
            </button>
            {open && (
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  top: 48,
                  width: 240,
                  background: "var(--app-card, rgba(13,13,26,0.95))",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 16,
                  boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
                  padding: 12,
                  backdropFilter: "blur(16px)",
                  zIndex: 100,
                }}
              >
                <Link
                  href="/app/profile"
                  onClick={() => setOpen(false)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    textDecoration: "none",
                    padding: "10px",
                    borderRadius: 12,
                    marginBottom: 8,
                    background: "rgba(255,255,255,0.05)",
                  }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #ff6200, #ff3400)",
                      boxShadow: "0 0 12px rgba(255, 75, 0, 0.4)",
                      display: "grid",
                      placeItems: "center",
                      color: "white",
                      fontWeight: 700,
                      fontSize: 14,
                      overflow: "hidden",
                      flexShrink: 0,
                    }}
                  >
                    {user.avatar_url ? (
                      <img
                        src={user.avatar_url}
                        alt={user.name}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    ) : (
                      user.initials
                    )}
                  </div>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <strong style={{ color: "white", fontSize: 14, display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {user.name}
                    </strong>
                    <p
                      className="small"
                      style={{ margin: "2px 0 0", color: "rgba(255,255,255,0.45)", fontSize: 12 }}
                    >
                      {user.city ? `${user.city} · Supabase` : "Supabase профиль"}
                    </p>
                  </div>
                </Link>

                <Link
                  href="/app/profile"
                  onClick={() => setOpen(false)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "8px 10px",
                    borderRadius: 10,
                    color: "white",
                    textDecoration: "none",
                    fontSize: 13,
                    fontWeight: 600,
                    background: "rgba(255, 75, 0, 0.14)",
                    border: "1px solid rgba(255, 85, 0, 0.3)",
                    marginBottom: 6,
                  }}
                >
                  👤 Менің профилім
                </Link>

                {/* Переключатель темы внутри меню */}
                <button
                  type="button"
                  onClick={() => toggleTheme()}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                    padding: "8px 10px",
                    borderRadius: 10,
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "white",
                    cursor: "pointer",
                    fontSize: 13,
                    fontWeight: 600,
                    marginBottom: 6,
                  }}
                >
                  <span>{theme === "dark" ? "🌙 Күңгірт режим" : "☀️ Ашық режим"}</span>
                  <span style={{ fontSize: 11, opacity: 0.65 }}>Ауыстыру</span>
                </button>

                <Link
                  href="/verify"
                  onClick={() => setOpen(false)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "8px 10px",
                    borderRadius: 10,
                    color: "rgba(255,255,255,0.7)",
                    textDecoration: "none",
                    fontSize: 13,
                    fontWeight: 600,
                    marginBottom: 4,
                  }}
                >
                  🛡️ Telegram верификация
                </Link>
                <button
                  className="btn btn-ghost btn-sm"
                  type="button"
                  style={{ width: "100%", marginTop: 4 }}
                  onClick={handleLogout}
                >
                  Шығу
                </button>
              </div>
            )}
          </div>
        </div>
      </header>
      <div className="app-main">{children}</div>
      <nav className="bottom-nav">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={pathname === link.href ? "active" : ""}
          >
            {link.icon}
            <span>{link.label.split(" ")[0]}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
