"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSkillback } from "@/components/AppShell";
import { createBrowserSupabase } from "@/lib/supabase/browser";

function StatCard({ value, label, icon }: { value: string; label: string; icon: string }) {
  return (
    <div className="stat">
      <div style={{ fontSize: 24, marginBottom: 4 }}>{icon}</div>
      <b>{value}</b>
      <span>{label}</span>
    </div>
  );
}

type ProfileItem = {
  id: string;
  full_name: string | null;
  city: string | null;
  credits: number | null;
  rating: number | null;
  initials?: string;
};

type SessionItem = {
  id: string;
  title: string;
  cost_credits: number;
  scheduled_at: string;
  duration_min: number;
  host_id: string;
};

export default function AppHome() {
  const state = useSkillback();
  const user = state?.user;
  const [mentorsList, setMentorsList] = useState<ProfileItem[]>([]);
  const [sessionsList, setSessionsList] = useState<SessionItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const supabase = createBrowserSupabase();
    if (!supabase || !user?.id) {
      setLoaded(true);
      return;
    }

    Promise.all([
      supabase
        .from("profiles")
        .select("*")
        .limit(6),
      supabase
        .from("group_sessions")
        .select("*")
        .order("scheduled_at", { ascending: true })
        .limit(5),
    ])
      .then(([pRes, sRes]) => {
        if (pRes.data) {
          const filtered = user.id && pRes.data.length > 1
            ? pRes.data.filter((p) => p.id !== user.id)
            : pRes.data;

          setMentorsList(
            filtered.map((p) => {
              const name =
                p.full_name?.trim() ||
                p.username?.trim() ||
                p.email?.split("@")[0] ||
                `Пайдаланушы #${p.id.slice(0, 5)}`;
              const parts = name.trim().split(/\s+/).filter(Boolean);
              const initials = ((parts[0]?.[0] ?? "S") + (parts[1]?.[0] ?? "")).toUpperCase();
              return { ...p, full_name: name, initials };
            })
          );
        }
        if (sRes.data) {
          setSessionsList(sRes.data);
        }
      })
      .catch((err) => console.error("AppHome load error:", err))
      .finally(() => setLoaded(true));
  }, [user?.id]);

  if (!user) return null;

  return (
    <div className="product">
      {/* Welcome */}
      <div
        style={{
          marginBottom: 32,
          padding: "32px",
          background:
            "linear-gradient(135deg, rgba(255, 75, 0, 0.14) 0%, rgba(20, 20, 28, 0.8) 100%)",
          borderRadius: 24,
          border: "1px solid rgba(255, 85, 0, 0.28)",
          boxShadow: "0 0 35px rgba(255, 75, 0, 0.1)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <div>
            <p
              style={{
                margin: "0 0 6px",
                fontSize: 13,
                fontWeight: 700,
                color: "#ff8533",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              Сәлем!
            </p>
            <h1
              style={{
                margin: 0,
                fontSize: 28,
                fontWeight: 800,
                color: "white",
                letterSpacing: "-0.04em",
              }}
            >
              {user.name} 👋
            </h1>
            <p style={{ margin: "8px 0 0", color: "rgba(255,255,255,0.45)", fontSize: 15 }}>
              Бүгін кімнен үйренгің келеді?
            </p>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link
              href="/app/exchanges"
              className="btn"
              style={{
                background: "linear-gradient(135deg, #ff6200, #ff3600)",
                color: "white",
                padding: "12px 22px",
                fontSize: 14,
                fontWeight: 700,
                boxShadow: "0 4px 20px rgba(255, 75, 0, 0.4)",
                border: "1px solid rgba(255, 120, 0, 0.4)",
              }}
            >
              🔄 Алмасу ұсыну
            </Link>
            <Link
              href="/verify"
              className="btn"
              style={{
                background: "rgba(255,255,255,0.06)",
                color: "rgba(255,255,255,0.8)",
                border: "1px solid rgba(255,255,255,0.12)",
                padding: "12px 20px",
                fontSize: 14,
              }}
            >
              🛡️ Верификация
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 12,
          marginBottom: 32,
        }}
      >
        <StatCard value={`${user.credits}`} label="Кредит" icon="💎" />
        <StatCard value={`${state?.exchanges.length ?? 0}`} label="Алмасу" icon="🔄" />
        <StatCard value="0" label="Аяқталған сабақ" icon="✅" />
        <StatCard value="—" label="Рейтинг" icon="⭐" />
      </div>

      {/* Two-col layout */}
      <div className="two" style={{ gap: 20 }}>
        {/* Left: recommended mentors */}
        <div>
          <h2
            style={{
              margin: "0 0 16px",
              fontSize: 20,
              fontWeight: 700,
              color: "white",
              letterSpacing: "-0.03em",
            }}
          >
            Сізге ұсынылады
          </h2>
          {mentorsList.length === 0 ? (
            <div
              className="card"
              style={{
                padding: "36px 20px",
                textAlign: "center",
                color: "rgba(255,255,255,0.4)",
              }}
            >
              <div style={{ fontSize: 32, marginBottom: 10 }}>👥</div>
              <strong style={{ color: "white", display: "block", marginBottom: 6, fontSize: 15 }}>
                Әзірге басқа тәлімгерлер тіркелмеген
              </strong>
              <p style={{ margin: 0, fontSize: 13, lineHeight: 1.5 }}>
                Жаңа пайдаланушылар тіркелгенде, олар автоматты түрде осы тізімде көрінеді.
              </p>
            </div>
          ) : (
            <div className="list">
              {mentorsList.map((mentor) => (
                <div
                  key={mentor.id}
                  className="card"
                  style={{
                    display: "flex",
                    gap: 14,
                    alignItems: "center",
                    padding: "16px 20px",
                  }}
                >
                  <div
                    className="avatar"
                    style={{
                      background: "linear-gradient(135deg, #ff6200, #ff3400)",
                      color: "white",
                      fontWeight: 800,
                      flexShrink: 0,
                    }}
                  >
                    {mentor.initials}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <strong style={{ color: "white", fontSize: 15 }}>
                        {mentor.full_name || "Пайдаланушы"}
                      </strong>
                    </div>
                    <p
                      style={{
                        margin: "4px 0 0",
                        fontSize: 13,
                        color: "rgba(255,255,255,0.4)",
                      }}
                    >
                      {mentor.city || "Қала көрсетілмеген"}
                    </p>
                  </div>
                  <Link
                    href="/app/exchanges"
                    className="btn btn-sm"
                    style={{
                      background: "rgba(255, 75, 0, 0.14)",
                      color: "#ffa366",
                      border: "1px solid rgba(255, 85, 0, 0.3)",
                      whiteSpace: "nowrap",
                      flexShrink: 0,
                      fontSize: 13,
                    }}
                  >
                    Ұсыну
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: upcoming sessions + my profile */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <h2
              style={{
                margin: "0 0 16px",
                fontSize: 20,
                fontWeight: 700,
                color: "white",
                letterSpacing: "-0.03em",
              }}
            >
              Жақын сессиялар
            </h2>
            {sessionsList.length === 0 ? (
              <div
                className="card"
                style={{
                  padding: "28px 18px",
                  textAlign: "center",
                  color: "rgba(255,255,255,0.4)",
                }}
              >
                <div style={{ fontSize: 28, marginBottom: 8 }}>📅</div>
                <strong style={{ color: "white", display: "block", marginBottom: 4, fontSize: 14 }}>
                  Жоспарланған сессиялар әзірге жоқ
                </strong>
                <p style={{ margin: 0, fontSize: 12 }}>
                  Топтық сабақтар жарияланған кезде осы жерде пайда болады.
                </p>
              </div>
            ) : (
              <div className="list">
                {sessionsList.map((s) => (
                  <div className="card" key={s.id} style={{ padding: "14px 18px" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        gap: 8,
                      }}
                    >
                      <div>
                        <p
                          style={{
                            margin: "0 0 4px",
                            fontSize: 12,
                            color: "rgba(255,255,255,0.35)",
                          }}
                        >
                          {s.scheduled_at ? new Date(s.scheduled_at).toLocaleDateString("kk-KZ") : "Жақында"}
                        </p>
                        <p
                          style={{
                            margin: 0,
                            fontSize: 14,
                            fontWeight: 700,
                            color: "white",
                          }}
                        >
                          {s.title}
                        </p>
                      </div>
                      <span className="pill pill-lime">{s.cost_credits} кр</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Profile snapshot */}
          <div
            className="card"
            style={{
              background:
                "linear-gradient(135deg, rgba(139,92,246,0.12), rgba(99,102,241,0.08))",
              border: "1px solid rgba(139,92,246,0.2)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 14,
              }}
            >
              <div
                className="avatar"
                style={{
                  background: "linear-gradient(135deg, #ff6200, #ff3400)",
                  color: "white",
                  fontWeight: 800,
                  overflow: "hidden",
                  display: "grid",
                  placeItems: "center",
                  boxShadow: "0 0 16px rgba(255, 75, 0, 0.4)",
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
              <div>
                <strong style={{ color: "white" }}>{user.name}</strong>
                <p
                  style={{
                    margin: 0,
                    fontSize: 13,
                    color: "rgba(255,255,255,0.4)",
                  }}
                >
                  {user.city || "Қала көрсетілмеген"}
                </p>
              </div>
            </div>
            <p
              className="small"
              style={{ color: "rgba(255,255,255,0.5)", marginBottom: 6 }}
            >
              <b style={{ color: "rgba(255,255,255,0.8)" }}>Үйретеді:</b>{" "}
              {user.teaches.length > 0 ? user.teaches.join(", ") : "—"}
            </p>
            <p
              className="small"
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              <b style={{ color: "rgba(255,255,255,0.8)" }}>Үйренгісі:</b>{" "}
              {user.learns.length > 0 ? user.learns.join(", ") : "—"}
            </p>
            <div style={{ marginTop: 16, paddingTop: 14, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
              <Link
                href="/app/profile"
                className="btn btn-sm"
                style={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 6,
                  background: "rgba(255, 75, 0, 0.14)",
                  color: "#ffa366",
                  border: "1px solid rgba(255, 85, 0, 0.3)",
                  textDecoration: "none",
                  fontSize: 13,
                  fontWeight: 700,
                  padding: "10px",
                }}
              >
                👤 Профильді ашу / өңдеу →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
