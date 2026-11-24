"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { logout, readState, subscribe, type SkillState } from "@/lib/store";
import { supabaseConfigured } from "@/lib/supabase/browser";

const links = [
  { href: "/app", label: "Шолу", icon: "🏠" },
  { href: "/app/exchanges", label: "Алмасуларым", icon: "🔄" },
  { href: "/app/sessions", label: "Сессиялар", icon: "📅" },
  { href: "/app/messages", label: "Хабарламалар", icon: "💬" },
];

function Mark() {
  return (
    <span
      style={{
        width: 26,
        height: 26,
        borderRadius: 8,
        background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
        display: "grid",
        placeItems: "center",
        flexShrink: 0,
      }}
      aria-hidden
    >
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
        <path
          d="M3 11c1.4-2.6 2.8-4.6 5-4.6S11.6 8.4 13 11"
          stroke="#C8F169"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="8" cy="4.5" r="1.3" fill="#C8F169" />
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

  useEffect(() => {
    if (state && !state.user) router.replace("/login");
  }, [state, router]);

  if (!state?.user) {
    return (
      <main
        style={{
          minHeight: "100vh",
          background: "#0d0d1a",
          display: "grid",
          placeItems: "center",
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            border: "3px solid rgba(99,102,241,0.3)",
            borderTopColor: "#6366f1",
            borderRadius: "50%",
            animation: "spin 0.8s linear infinite",
          }}
        />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </main>
    );
  }

  const user = state.user;

  return (
    <>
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
          <span className="credit">{user.credits} кредит</span>
          <div style={{ position: "relative" }}>
            <button
              className="avatar-btn"
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Профиль"
            >
              {user.initials}
            </button>
            {open && (
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  top: 48,
                  width: 220,
                  background: "rgba(13,13,26,0.95)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 16,
                  boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
                  padding: 12,
                  backdropFilter: "blur(16px)",
                  zIndex: 100,
                }}
              >
                <strong style={{ color: "white", fontSize: 15 }}>
                  {user.name}
                </strong>
                <p
                  className="small"
                  style={{ margin: "4px 0 12px", color: "rgba(255,255,255,0.4)" }}
                >
                  {user.city} ·{" "}
                  {supabaseConfigured() && user.remote ? "Supabase" : "демо"}
                </p>
                <Link
                  href="/verify"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "8px 10px",
                    borderRadius: 10,
                    color: "rgba(255,255,255,0.6)",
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
                  style={{ width: "100%" }}
                  onClick={() => {
                    logout();
                    router.push("/");
                  }}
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
    </>
  );
}
