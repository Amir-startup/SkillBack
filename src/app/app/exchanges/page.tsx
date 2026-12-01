"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSkillback } from "@/components/AppShell";
import { proposeExchange } from "@/lib/store";
import { createBrowserSupabase } from "@/lib/supabase/browser";

type MentorOption = {
  id: string;
  name: string;
  city: string;
};

export default function ExchangesPage() {
  const state = useSkillback();
  const [mentorsList, setMentorsList] = useState<MentorOption[]>([]);
  const [selectedMentor, setSelectedMentor] = useState("");
  const [message, setMessage] = useState("");
  const [offer, setOffer] = useState("");
  const [want, setWant] = useState("");
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const supabase = createBrowserSupabase();
    if (!supabase) return;
    const client = supabase;

    async function loadProfiles() {
      try {
        const { data: authData } = await client.auth.getUser();
        const myId = authData?.user?.id ?? state?.user?.id;

        const { data, error: queryError } = await client
          .from("profiles")
          .select("*");

        if (queryError) {
          console.error(
            "Қате / Ошибка при загрузке profiles:",
            queryError.message || queryError.code || queryError
          );
          return;
        }

        if (data) {
          // Исключаем текущего пользователя, если есть другие пользователи
          const filtered = myId && data.length > 1
            ? data.filter((p) => p.id !== myId)
            : data;

          setMentorsList(
            filtered.map((p) => {
              const name =
                p.full_name?.trim() ||
                p.username?.trim() ||
                p.email?.split("@")[0] ||
                `Пайдаланушы #${p.id.slice(0, 5)}`;
              return {
                id: p.id,
                name,
                city: p.city || "",
              };
            })
          );
        }
      } catch (err) {
        console.error("Қате / Ошибка loadProfiles:", err);
      }
    }

    loadProfiles();
  }, [state?.user?.id]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedMentor || !message.trim() || !offer.trim() || !want.trim()) {
      setError("Барлық өрісті толтырыңыз.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const mentor = mentorsList.find((m) => m.id === selectedMentor);
      proposeExchange({
        mentorSlug: selectedMentor,
        mentorName: mentor?.name ?? "Тәлімгер",
        message: message.trim(),
        offer: offer.trim(),
        want: want.trim(),
        creditCost: 1,
      });
      setSuccess("Ұсыныс жіберілді! Тәлімгер жауап бергенше күтіңіз.");
      setMessage("");
      setOffer("");
      setWant("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Қате шықты.");
    }
    setBusy(false);
  }

  const exchanges = state?.exchanges ?? [];

  return (
    <div className="product">
      <h1
        style={{
          margin: "0 0 24px",
          fontSize: 28,
          fontWeight: 800,
          color: "white",
          letterSpacing: "-0.04em",
        }}
      >
        Дағды алмасулар
      </h1>

      <div className="finder">
        {/* Form */}
        <div className="finder-form">
          <h2
            style={{
              margin: "0 0 20px",
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "white",
            }}
          >
            Жаңа алмасу ұсыну
          </h2>

          <form onSubmit={submit} style={{ display: "grid", gap: 16 }}>
            <label className="finder" style={{ display: "block" }}>
              <span
                style={{
                  display: "block",
                  marginBottom: 6,
                  fontSize: 13,
                  fontWeight: 700,
                  color: "rgba(255,255,255,0.5)",
                }}
              >
                Тәлімгер
              </span>
              <select
                value={selectedMentor}
                onChange={(e) => setSelectedMentor(e.target.value)}
                required
                style={{
                  width: "100%",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 14,
                  padding: "12px 14px",
                  color: "white",
                  outline: "none",
                }}
              >
                <option value="" style={{ background: "#1a1a2e" }}>
                  {mentorsList.length === 0
                    ? "— Басқа тіркелген пайдаланушылар жоқ —"
                    : "— Тәлімгерді таңда —"}
                </option>
                {mentorsList.map((m) => (
                  <option key={m.id} value={m.id} style={{ background: "#1a1a2e" }}>
                    {m.name} {m.city ? `(${m.city})` : ""}
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              Мен үйрете аламын
              <input
                value={offer}
                onChange={(e) => setOffer(e.target.value)}
                placeholder="мысалы: Бағдарламалау, Тілдер, Музыка"
                required
              />
            </label>

            <label className="field">
              Мен үйренгім келеді
              <input
                value={want}
                onChange={(e) => setWant(e.target.value)}
                placeholder="мысалы: Дизайн, Бизнес, Аспаздық"
                required
              />
            </label>

            <label className="field">
              Хабарлама
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Сәлем! Білім алмасуға ұсынысыңызды жазыңыз..."
                rows={4}
                required
                style={{
                  width: "100%",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 14,
                  padding: "12px 14px",
                  color: "white",
                  outline: "none",
                  resize: "vertical",
                  minHeight: 100,
                }}
              />
            </label>

            {error && (
              <p
                style={{
                  margin: 0,
                  padding: "10px 14px",
                  borderRadius: 10,
                  background: "rgba(239,68,68,0.1)",
                  border: "1px solid rgba(239,68,68,0.2)",
                  color: "#fca5a5",
                  fontSize: 13,
                }}
              >
                {error}
              </p>
            )}
            {success && (
              <p
                style={{
                  margin: 0,
                  padding: "10px 14px",
                  borderRadius: 10,
                  background: "rgba(34,197,94,0.1)",
                  border: "1px solid rgba(34,197,94,0.2)",
                  color: "#86efac",
                  fontSize: 13,
                }}
              >
                {success}
              </p>
            )}

            <button
              className="btn"
              style={{
                background: "linear-gradient(135deg, #ff6200, #ff3400)",
                color: "white",
                padding: "14px",
                fontSize: 15,
                fontWeight: 700,
                boxShadow: "0 4px 20px rgba(255, 75, 0, 0.35)",
                opacity: busy ? 0.7 : 1,
              }}
              disabled={busy || mentorsList.length === 0}
            >
              {busy ? "Жіберілуде..." : "Алмасуды ұсыну →"}
            </button>
          </form>
        </div>

        {/* My exchanges */}
        <div className="panel">
          <h2
            style={{
              margin: "0 0 20px",
              fontSize: 18,
              fontWeight: 700,
              color: "white",
              letterSpacing: "-0.02em",
            }}
          >
            Менің алмасуларым
          </h2>

          {exchanges.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "40px 20px",
                color: "rgba(255,255,255,0.3)",
              }}
            >
              <div style={{ fontSize: 48, marginBottom: 12 }}>🔄</div>
              <p style={{ margin: 0, fontSize: 14 }}>
                Әлі алмасу жоқ. Алғашқы ұсынысты жасаңыз!
              </p>
            </div>
          ) : (
            <div className="list">
              {exchanges.map((ex) => (
                <div
                  className="card"
                  key={ex.id}
                  style={{ padding: "14px 16px" }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 8,
                      marginBottom: 8,
                    }}
                  >
                    <strong style={{ color: "white", fontSize: 15 }}>
                      {ex.mentorName}
                    </strong>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        padding: "3px 8px",
                        borderRadius: 999,
                        background:
                          ex.status === "accepted"
                            ? "rgba(34,197,94,0.15)"
                            : "rgba(234,179,8,0.15)",
                        color:
                          ex.status === "accepted" ? "#86efac" : "#fde047",
                        border: `1px solid ${
                          ex.status === "accepted"
                            ? "rgba(34,197,94,0.25)"
                            : "rgba(234,179,8,0.25)"
                        }`,
                      }}
                    >
                      {ex.status === "accepted" ? "✓ Қабылданды" : "⏳ Күтілуде"}
                    </span>
                  </div>
                  <p
                    style={{
                      margin: "0 0 6px",
                      fontSize: 13,
                      color: "rgba(255,255,255,0.4)",
                    }}
                  >
                    {ex.offer} ↔ {ex.want}
                  </p>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 13,
                      color: "rgba(255,255,255,0.3)",
                      fontStyle: "italic",
                    }}
                  >
                    {ex.message.slice(0, 60)}...
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
