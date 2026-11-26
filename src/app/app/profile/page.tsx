"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSkillback } from "@/components/AppShell";
import { setRemoteUser } from "@/lib/store";
import { createBrowserSupabase } from "@/lib/supabase/browser";

export default function ProfilePage() {
  const state = useSkillback();
  const user = state?.user;

  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [bio, setBio] = useState("");
  const [teaches, setTeaches] = useState<string[]>([]);
  const [learns, setLearns] = useState<string[]>([]);
  const [newTeach, setNewTeach] = useState("");
  const [newLearn, setNewLearn] = useState("");

  const [telegramVerified, setTelegramVerified] = useState(false);
  const [credits, setCredits] = useState(0);
  const [rating, setRating] = useState<number | null>(null);
  const [lessonsTaught, setLessonsTaught] = useState(0);
  const [lessonsTaken, setLessonsTaken] = useState(0);

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  // Инициализация при загрузке пользователя
  useEffect(() => {
    if (!user) return;
    setName(user.name || "");
    setCity(user.city || "");
    setCredits(user.credits ?? 0);
    setTeaches(user.teaches || []);
    setLearns(user.learns || []);

    const supabase = createBrowserSupabase();
    if (!supabase || !user.id) return;

    supabase
      .from("profiles")
      .select("full_name, city, bio, credits, rating, telegram_verified, lessons_taught, lessons_taken")
      .eq("id", user.id)
      .maybeSingle()
      .then(({ data }) => {
        if (data) {
          if (data.full_name) setName(data.full_name);
          if (data.city) setCity(data.city);
          if (data.bio) setBio(data.bio);
          if (typeof data.credits === "number") setCredits(data.credits);
          if (typeof data.rating === "number") setRating(data.rating);
          if (typeof data.lessons_taught === "number") setLessonsTaught(data.lessons_taught);
          if (typeof data.lessons_taken === "number") setLessonsTaken(data.lessons_taken);
          setTelegramVerified(Boolean(data.telegram_verified));
        }
      });
  }, [user?.id]);

  function handleAddTeach(e: React.FormEvent) {
    e.preventDefault();
    const val = newTeach.trim();
    if (!val || teaches.includes(val)) return;
    setTeaches([...teaches, val]);
    setNewTeach("");
  }

  function handleRemoveTeach(index: number) {
    setTeaches(teaches.filter((_, i) => i !== index));
  }

  function handleAddLearn(e: React.FormEvent) {
    e.preventDefault();
    const val = newLearn.trim();
    if (!val || learns.includes(val)) return;
    setLearns([...learns, val]);
    setNewLearn("");
  }

  function handleRemoveLearn(index: number) {
    setLearns(learns.filter((_, i) => i !== index));
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    setError("");
    setSaved(false);

    try {
      const supabase = createBrowserSupabase();
      const trimmedName = name.trim() || user.name;
      const trimmedCity = city.trim();
      const parts = trimmedName.split(/\s+/).filter(Boolean);
      const initials = ((parts[0]?.[0] ?? "S") + (parts[1]?.[0] ?? "")).toUpperCase();

      if (supabase) {
        // Обновляем таблицу profiles в Supabase
        const { error: profileError } = await supabase
          .from("profiles")
          .update({
            full_name: trimmedName,
            city: trimmedCity,
            bio: bio.trim(),
          })
          .eq("id", user.id);

        if (profileError) {
          console.error("Profile update error:", profileError);
        }

        // Обновляем метаданные auth пользователя
        await supabase.auth.updateUser({
          data: {
            full_name: trimmedName,
            initials,
            city: trimmedCity,
            teaches,
            learns,
          },
        });
      }

      // Обновляем локальное состояние приложения
      setRemoteUser({
        ...user,
        name: trimmedName,
        initials,
        city: trimmedCity,
        teaches,
        learns,
      });

      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Сақтау кезінде қате шықты.");
    } finally {
      setSaving(false);
    }
  }

  if (!user) return null;

  return (
    <div className="product">
      {/* Навигация назад */}
      <div style={{ marginBottom: 20 }}>
        <Link
          href="/app"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            color: "rgba(255,255,255,0.4)",
            textDecoration: "none",
            fontSize: 14,
            fontWeight: 600,
            transition: "color 0.2s",
          }}
        >
          ← Дашбордқа қайту
        </Link>
      </div>

      <div style={{ display: "grid", gap: 24, maxWidth: 840, margin: "0 auto" }}>
        {/* Карточка заголовка профиля */}
        <div
          className="card"
          style={{
            padding: "32px",
            background:
              "linear-gradient(135deg, rgba(99,102,241,0.12) 0%, rgba(139,92,246,0.08) 100%)",
            border: "1px solid rgba(99,102,241,0.25)",
            borderRadius: 24,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 20,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 20,
                  background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  display: "grid",
                  placeItems: "center",
                  fontSize: 26,
                  fontWeight: 800,
                  color: "white",
                  boxShadow: "0 8px 24px rgba(99,102,241,0.35)",
                  flexShrink: 0,
                }}
              >
                {user.initials}
              </div>
              <div>
                <h1
                  style={{
                    margin: 0,
                    fontSize: 26,
                    fontWeight: 800,
                    color: "white",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {name || user.name}
                </h1>
                <p
                  style={{
                    margin: "4px 0 0",
                    color: "rgba(255,255,255,0.4)",
                    fontSize: 14,
                  }}
                >
                  {user.email} {city ? `· ${city}` : ""}
                </p>
                <div style={{ display: "flex", gap: 8, marginTop: 8, alignItems: "center", flexWrap: "wrap" }}>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      padding: "4px 10px",
                      borderRadius: 999,
                      background: "rgba(99,102,241,0.15)",
                      color: "#818cf8",
                      border: "1px solid rgba(99,102,241,0.25)",
                    }}
                  >
                    Supabase Auth
                  </span>
                  {telegramVerified ? (
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        padding: "4px 10px",
                        borderRadius: 999,
                        background: "rgba(34,197,94,0.15)",
                        color: "#86efac",
                        border: "1px solid rgba(34,197,94,0.25)",
                      }}
                    >
                      🛡️ Telegram расталған
                    </span>
                  ) : (
                    <Link
                      href="/verify"
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        padding: "4px 10px",
                        borderRadius: 999,
                        background: "rgba(234,179,8,0.12)",
                        color: "#fde047",
                        border: "1px solid rgba(234,179,8,0.25)",
                        textDecoration: "none",
                      }}
                    >
                      🛡️ Верификациядан өту →
                    </Link>
                  )}
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <div
                style={{
                  background: "rgba(200,241,105,0.12)",
                  border: "1px solid rgba(200,241,105,0.25)",
                  padding: "10px 16px",
                  borderRadius: 14,
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 18, fontWeight: 800, color: "var(--lime, #c8f169)" }}>
                  {credits}
                </div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", fontWeight: 600 }}>
                  Кредит бар
                </div>
              </div>
              <div
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  padding: "10px 16px",
                  borderRadius: 14,
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 18, fontWeight: 800, color: "white" }}>
                  {rating !== null ? `${rating}★` : "—"}
                </div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", fontWeight: 600 }}>
                  Рейтинг
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Форма редактирования */}
        <form onSubmit={handleSave} style={{ display: "grid", gap: 20 }}>
          {/* Основные данные */}
          <div className="card" style={{ padding: "28px" }}>
            <h2
              style={{
                margin: "0 0 18px",
                fontSize: 18,
                fontWeight: 700,
                color: "white",
                letterSpacing: "-0.02em",
              }}
            >
              Негізгі деректер
            </h2>

            <div style={{ display: "grid", gap: 16 }}>
              <label className="field" style={{ marginTop: 0 }}>
                Аты-жөніңіз
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Тимур Нұрлан"
                  required
                />
              </label>

              <label className="field" style={{ marginTop: 0 }}>
                Қалаңыз
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Алматы, Астана, Шымкент..."
                />
              </label>

              <label className="field" style={{ marginTop: 0 }}>
                Өзіңіз туралы қысқаша (Bio)
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Өз тәжірибеңіз, қызығушылықтарыңыз туралы бірнеше сөйлем жазыңыз..."
                  rows={3}
                  style={{
                    minHeight: 80,
                    resize: "vertical",
                  }}
                />
              </label>
            </div>
          </div>

          {/* Дағдылар — Үйретемін */}
          <div className="card" style={{ padding: "28px" }}>
            <h2
              style={{
                margin: "0 0 8px",
                fontSize: 18,
                fontWeight: 700,
                color: "white",
                letterSpacing: "-0.02em",
              }}
            >
              Үйрететін дағдыларым
            </h2>
            <p style={{ margin: "0 0 16px", fontSize: 13, color: "rgba(255,255,255,0.4)" }}>
              Басқаларға қандай бағыт бойынша сабақ өткізе аласыз?
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
              {teaches.length === 0 ? (
                <span style={{ fontSize: 13, color: "rgba(255,255,255,0.3)" }}>
                  Әзірге дағды қосылмаған
                </span>
              ) : (
                teaches.map((skill, i) => (
                  <span
                    key={i}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      background: "rgba(99,102,241,0.15)",
                      border: "1px solid rgba(99,102,241,0.3)",
                      color: "#c7d2fe",
                      padding: "6px 12px",
                      borderRadius: 999,
                      fontSize: 13,
                      fontWeight: 600,
                    }}
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => handleRemoveTeach(i)}
                      style={{
                        background: "none",
                        border: "none",
                        color: "rgba(255,255,255,0.5)",
                        cursor: "pointer",
                        padding: 0,
                        fontSize: 14,
                        lineHeight: 1,
                      }}
                      title="Өшіру"
                    >
                      ×
                    </button>
                  </span>
                ))
              )}
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <input
                value={newTeach}
                onChange={(e) => setNewTeach(e.target.value)}
                placeholder="Жаңа дағды (мысалы: Python, Гитара, Figma)"
                style={{
                  flex: 1,
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 14,
                  padding: "10px 14px",
                  color: "white",
                  outline: "none",
                  fontSize: 14,
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddTeach(e);
                  }
                }}
              />
              <button
                type="button"
                className="btn btn-sm"
                onClick={handleAddTeach}
                style={{
                  background: "rgba(99,102,241,0.2)",
                  color: "#818cf8",
                  border: "1px solid rgba(99,102,241,0.3)",
                  padding: "0 18px",
                  fontWeight: 700,
                }}
              >
                + Қосу
              </button>
            </div>
          </div>

          {/* Дағдылар — Үйренгім келеді */}
          <div className="card" style={{ padding: "28px" }}>
            <h2
              style={{
                margin: "0 0 8px",
                fontSize: 18,
                fontWeight: 700,
                color: "white",
                letterSpacing: "-0.02em",
              }}
            >
              Үйренгім келетін дағдылар
            </h2>
            <p style={{ margin: "0 0 16px", fontSize: 13, color: "rgba(255,255,255,0.4)" }}>
              Орнына басқа қатысушылардан нені меңгергіңіз келеді?
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
              {learns.length === 0 ? (
                <span style={{ fontSize: 13, color: "rgba(255,255,255,0.3)" }}>
                  Әзірге дағды қосылмаған
                </span>
              ) : (
                learns.map((skill, i) => (
                  <span
                    key={i}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      background: "rgba(139,92,246,0.15)",
                      border: "1px solid rgba(139,92,246,0.3)",
                      color: "#ddd6fe",
                      padding: "6px 12px",
                      borderRadius: 999,
                      fontSize: 13,
                      fontWeight: 600,
                    }}
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => handleRemoveLearn(i)}
                      style={{
                        background: "none",
                        border: "none",
                        color: "rgba(255,255,255,0.5)",
                        cursor: "pointer",
                        padding: 0,
                        fontSize: 14,
                        lineHeight: 1,
                      }}
                      title="Өшіру"
                    >
                      ×
                    </button>
                  </span>
                ))
              )}
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <input
                value={newLearn}
                onChange={(e) => setNewLearn(e.target.value)}
                placeholder="Үйренгіңіз келетін тақырып (мысалы: Ағылшын тілі, Excel)"
                style={{
                  flex: 1,
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 14,
                  padding: "10px 14px",
                  color: "white",
                  outline: "none",
                  fontSize: 14,
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddLearn(e);
                  }
                }}
              />
              <button
                type="button"
                className="btn btn-sm"
                onClick={handleAddLearn}
                style={{
                  background: "rgba(139,92,246,0.2)",
                  color: "#a78bfa",
                  border: "1px solid rgba(139,92,246,0.3)",
                  padding: "0 18px",
                  fontWeight: 700,
                }}
              >
                + Қосу
              </button>
            </div>
          </div>

          {/* Уведомления об ошибке или успехе */}
          {error && (
            <p
              style={{
                margin: 0,
                padding: "12px 16px",
                borderRadius: 12,
                background: "rgba(239,68,68,0.1)",
                border: "1px solid rgba(239,68,68,0.2)",
                color: "#fca5a5",
                fontSize: 14,
              }}
            >
              {error}
            </p>
          )}

          {saved && (
            <p
              style={{
                margin: 0,
                padding: "12px 16px",
                borderRadius: 12,
                background: "rgba(34,197,94,0.12)",
                border: "1px solid rgba(34,197,94,0.25)",
                color: "#86efac",
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              ✓ Профиль деректері Supabase-те сәтті сақталды!
            </p>
          )}

          {/* Кнопка сохранения */}
          <button
            className="btn"
            style={{
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              color: "white",
              padding: "16px",
              fontSize: 16,
              fontWeight: 700,
              boxShadow: "0 4px 20px rgba(99,102,241,0.3)",
              opacity: saving ? 0.7 : 1,
            }}
            disabled={saving}
          >
            {saving ? "Сақталуда..." : "Өзгерістерді сақтау →"}
          </button>
        </form>
      </div>
    </div>
  );
}
