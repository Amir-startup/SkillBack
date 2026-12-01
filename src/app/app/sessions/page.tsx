"use client";

import { useEffect, useState } from "react";
import { useSkillback } from "@/components/AppShell";
import { bookSession, seatsLeft } from "@/lib/store";
import { createBrowserSupabase } from "@/lib/supabase/browser";

type SessionRecord = {
  id: string;
  title: string;
  cost_credits: number;
  duration_min: number;
  max_seats: number;
  scheduled_at: string;
};

export default function SessionsPage() {
  const state = useSkillback();
  const [sessionsList, setSessionsList] = useState<SessionRecord[]>([]);
  const [busy, setBusy] = useState<string | null>(null);
  const [messages, setMessages] = useState<Record<string, string>>({});

  useEffect(() => {
    const supabase = createBrowserSupabase();
    if (!supabase) return;

    supabase
      .from("group_sessions")
      .select("id, title, cost_credits, duration_min, max_seats, scheduled_at")
      .order("scheduled_at", { ascending: true })
      .then(({ data }) => {
        if (data) setSessionsList(data);
      });
  }, []);

  function book(sessionId: string, cost: number, fallbackSeats: number) {
    setBusy(sessionId);
    try {
      bookSession(sessionId, cost, fallbackSeats);
      setMessages((m) => ({ ...m, [sessionId]: "✓ Жазылдыңыз!" }));
    } catch (err) {
      setMessages((m) => ({
        ...m,
        [sessionId]: err instanceof Error ? err.message : "Қате шықты.",
      }));
    }
    setBusy(null);
  }

  const booked = state?.bookings ?? [];

  return (
    <div className="product">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 24,
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: 28,
            fontWeight: 800,
            color: "white",
            letterSpacing: "-0.04em",
          }}
        >
          Топтық сессиялар
        </h1>
        <span className="credit">{state?.user?.credits ?? 0} кредит бар</span>
      </div>

      {/* How credits work */}
      <div
        style={{
          marginBottom: 28,
          padding: "16px 20px",
          background: "rgba(99,102,241,0.08)",
          border: "1px solid rgba(99,102,241,0.2)",
          borderRadius: 16,
          display: "flex",
          gap: 12,
          alignItems: "flex-start",
        }}
      >
        <span style={{ fontSize: 20, flexShrink: 0 }}>💡</span>
        <p style={{ margin: 0, fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>
          Топтық сессияға жазылу үшін{" "}
          <strong style={{ color: "rgba(255,255,255,0.8)" }}>1 кредит</strong>{" "}
          кетеді. Кредит табу үшін өзіңіз де сабақ өткізіңіз.
        </p>
      </div>

      {sessionsList.length === 0 ? (
        <div
          className="card"
          style={{
            textAlign: "center",
            padding: "48px 20px",
            color: "rgba(255,255,255,0.4)",
          }}
        >
          <div style={{ fontSize: 40, marginBottom: 12 }}>📅</div>
          <h3 style={{ color: "white", margin: "0 0 6px" }}>
            Жоспарланған сессиялар әзірге жоқ
          </h3>
          <p style={{ margin: 0, fontSize: 14 }}>
            Жаңа топтық сабақтар жарияланған кезде осы жерден жазыла аласыз.
          </p>
        </div>
      ) : (
        <div className="list">
          {sessionsList.map((session) => {
            const seatsTotal = session.max_seats ?? 10;
            const left = seatsLeft(session.id, seatsTotal);
            const isBooked = booked.includes(session.id);
            const msg = messages[session.id];

            return (
              <div className="card" key={session.id}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: 16,
                    flexWrap: "wrap",
                  }}
                >
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <p
                      style={{
                        margin: "0 0 6px",
                        fontSize: 12,
                        fontWeight: 700,
                        color: "rgba(255,255,255,0.35)",
                        letterSpacing: "0.05em",
                      }}
                    >
                      {session.scheduled_at
                        ? new Date(session.scheduled_at).toLocaleDateString("kk-KZ")
                        : "Жақында"}{" "}
                      · {session.duration_min ?? 60} мин
                    </p>
                    <h3
                      style={{
                        margin: "0 0 6px",
                        fontSize: 18,
                        fontWeight: 700,
                        color: "white",
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {session.title}
                    </h3>
                    <p style={{ margin: 0, fontSize: 13, color: "rgba(255,255,255,0.4)" }}>
                      <span
                        style={{
                          color: left <= 2 ? "#fca5a5" : "rgba(255,255,255,0.4)",
                        }}
                      >
                        {left} орын қалды
                      </span>
                    </p>
                  </div>

                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div className="pill pill-lime" style={{ marginBottom: 10 }}>
                      {session.cost_credits ?? 1} кредит
                    </div>

                    {msg ? (
                      <p
                        style={{
                          margin: 0,
                          fontSize: 13,
                          fontWeight: 700,
                          color: msg.startsWith("✓") ? "#86efac" : "#fca5a5",
                        }}
                      >
                        {msg}
                      </p>
                    ) : isBooked ? (
                      <span
                        style={{
                          fontSize: 13,
                          fontWeight: 700,
                          color: "#86efac",
                        }}
                      >
                        ✓ Жазылдыңыз
                      </span>
                    ) : (
                      <button
                        className="btn btn-sm"
                        style={{
                          background: "linear-gradient(135deg, #ff6200, #ff3400)",
                          color: "white",
                          opacity: busy === session.id ? 0.7 : 1,
                        }}
                        disabled={busy === session.id || left === 0}
                        onClick={() => book(session.id, session.cost_credits ?? 1, seatsTotal)}
                      >
                        {busy === session.id ? "..." : "Жазылу"}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
