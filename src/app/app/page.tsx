"use client";

import Link from "next/link";
import { useSkillback } from "@/components/AppShell";
import { mentors, sessions } from "@/lib/data";
import { seatsLeft } from "@/lib/store";

function StatCard({ value, label, icon }: { value: string; label: string; icon: string }) {
  return (
    <div className="stat">
      <div style={{ fontSize: 24, marginBottom: 4 }}>{icon}</div>
      <b>{value}</b>
      <span>{label}</span>
    </div>
  );
}

export default function AppHome() {
  const state = useSkillback();
  const user = state?.user;

  if (!user) return null;

  return (
    <div className="product">
      {/* Welcome */}
      <div
        style={{
          marginBottom: 32,
          padding: "32px",
          background:
            "linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(139,92,246,0.1) 100%)",
          borderRadius: 24,
          border: "1px solid rgba(99,102,241,0.25)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <div>
            <p
              style={{
                margin: "0 0 6px",
                fontSize: 13,
                fontWeight: 700,
                color: "#818cf8",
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
            <p style={{ margin: "8px 0 0", color: "rgba(255,255,255,0.4)", fontSize: 15 }}>
              Бүгін кімнен үйренгің келеді?
            </p>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link
              href="/app/exchanges"
              className="btn"
              style={{
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                color: "white",
                padding: "12px 20px",
                fontSize: 14,
                fontWeight: 700,
                boxShadow: "0 4px 16px rgba(99,102,241,0.3)",
              }}
            >
              🔄 Алмасу ұсыну
            </Link>
            <Link
              href="/verify"
              className="btn"
              style={{
                background: "rgba(255,255,255,0.08)",
                color: "rgba(255,255,255,0.7)",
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
        <StatCard value="4.9★" label="Рейтинг" icon="⭐" />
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
          <div className="list">
            {mentors.slice(0, 3).map((mentor) => (
              <div
                key={mentor.slug}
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
                    background: mentor.tone,
                    color: "#12142b",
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
                      {mentor.name}
                    </strong>
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: "#818cf8",
                        background: "rgba(99,102,241,0.15)",
                        padding: "3px 8px",
                        borderRadius: 999,
                        flexShrink: 0,
                      }}
                    >
                      {mentor.match}% сәйкес
                    </span>
                  </div>
                  <p
                    style={{
                      margin: "4px 0 8px",
                      fontSize: 13,
                      color: "rgba(255,255,255,0.4)",
                    }}
                  >
                    Үйретеді: {mentor.teachTags.join(", ")}
                  </p>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {mentor.learnTags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <Link
                  href="/app/exchanges"
                  className="btn btn-sm"
                  style={{
                    background: "rgba(99,102,241,0.15)",
                    color: "#818cf8",
                    border: "1px solid rgba(99,102,241,0.25)",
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
            <div className="list">
              {sessions.map((s) => (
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
                        {s.dateLabel} · {s.time}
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
                    <span className="pill pill-lime">{s.cost} кр</span>
                  </div>
                </div>
              ))}
            </div>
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
                  background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  color: "white",
                  fontWeight: 800,
                }}
              >
                {user.initials}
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
                  {user.city}
                </p>
              </div>
            </div>
            <p
              className="small"
              style={{ color: "rgba(255,255,255,0.5)", marginBottom: 6 }}
            >
              <b style={{ color: "rgba(255,255,255,0.8)" }}>Үйретеді:</b>{" "}
              {user.teaches.join(", ")}
            </p>
            <p
              className="small"
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              <b style={{ color: "rgba(255,255,255,0.8)" }}>Үйренгісі:</b>{" "}
              {user.learns.join(", ")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
