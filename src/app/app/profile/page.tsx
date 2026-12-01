"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useSkillback } from "@/components/AppShell";
import { setRemoteUser } from "@/lib/store";
import { createBrowserSupabase } from "@/lib/supabase/browser";
import { useTheme } from "@/lib/theme";

const PRESET_AVATARS = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80",
];

export default function ProfilePage() {
  const state = useSkillback();
  const user = state?.user;
  const { theme, setTheme } = useTheme();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [bio, setBio] = useState("");
  const [avatarUrl, setAvatarUrl] = useState<string>("");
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
    if (user.avatar_url) {
      setAvatarUrl(user.avatar_url);
    }

    const supabase = createBrowserSupabase();
    if (!supabase || !user.id) return;

    supabase
      .from("profiles")
      .select("full_name, city, bio, credits, rating, telegram_verified, lessons_taught, lessons_taken, avatar_url")
      .eq("id", user.id)
      .maybeSingle()
      .then(({ data }) => {
        if (data) {
          if (data.full_name) setName(data.full_name);
          if (data.city) setCity(data.city);
          if (data.bio) setBio(data.bio);
          if (data.avatar_url) setAvatarUrl(data.avatar_url);
          if (typeof data.credits === "number") setCredits(data.credits);
          if (typeof data.rating === "number") setRating(data.rating);
          if (typeof data.lessons_taught === "number") setLessonsTaught(data.lessons_taught);
          if (typeof data.lessons_taken === "number") setLessonsTaken(data.lessons_taken);
          setTelegramVerified(Boolean(data.telegram_verified));
        }
      });
  }, [user?.id]);

  // Обработка загрузки фотографии сжатием в canvas
  function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Тек сурет файлдарын жүктеуге болады (PNG, JPG, WebP).");
      return;
    }

    const reader = new FileReader();
    reader.onload = (readerEvent) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const size = 256;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Центрированная обрезка под квадрат
        const minSide = Math.min(img.width, img.height);
        const startX = (img.width - minSide) / 2;
        const startY = (img.height - minSide) / 2;
        ctx.drawImage(img, startX, startY, minSide, minSide, 0, 0, size, size);

        const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
        setAvatarUrl(dataUrl);
      };
      img.src = readerEvent.target?.result as string;
    };
    reader.readAsDataURL(file);
  }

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
            avatar_url: avatarUrl,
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
            avatar_url: avatarUrl,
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
        avatar_url: avatarUrl,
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
              "linear-gradient(135deg, rgba(255, 75, 0, 0.12) 0%, rgba(20, 20, 28, 0.8) 100%)",
            border: "1px solid rgba(255, 85, 0, 0.28)",
            borderRadius: 24,
            boxShadow: "0 0 35px rgba(255, 75, 0, 0.1)",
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
            <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
              <div style={{ position: "relative" }}>
                <div
                  style={{
                    width: 84,
                    height: 84,
                    borderRadius: 24,
                    background: "linear-gradient(135deg, #ff6200, #ff3400)",
                    display: "grid",
                    placeItems: "center",
                    fontSize: 28,
                    fontWeight: 800,
                    color: "white",
                    boxShadow: "0 8px 24px rgba(255, 75, 0, 0.4)",
                    overflow: "hidden",
                    flexShrink: 0,
                    border: "2px solid rgba(255,255,255,0.15)",
                  }}
                >
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt={name || user.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  ) : (
                    user.initials
                  )}
                </div>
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
                    color: "rgba(255,255,255,0.5)",
                    fontSize: 14,
                  }}
                >
                  {user.email} {city ? `· ${city}` : ""}
                </p>

                {/* Управление аватаркой */}
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                    accept="image/*"
                    style={{ display: "none" }}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="btn btn-sm"
                    style={{
                      background: "rgba(255, 75, 0, 0.18)",
                      border: "1px solid rgba(255, 85, 0, 0.35)",
                      color: "#ffd1b3",
                      fontSize: 12,
                      fontWeight: 600,
                      padding: "6px 12px",
                      borderRadius: 10,
                      cursor: "pointer",
                    }}
                  >
                    📷 Фото жүктеу
                  </button>

                  {avatarUrl && (
                    <button
                      type="button"
                      onClick={() => setAvatarUrl("")}
                      className="btn btn-sm"
                      style={{
                        background: "rgba(239,68,68,0.15)",
                        border: "1px solid rgba(239,68,68,0.3)",
                        color: "#fca5a5",
                        fontSize: 12,
                        fontWeight: 600,
                        padding: "6px 12px",
                        borderRadius: 10,
                        cursor: "pointer",
                      }}
                    >
                      🗑️ Өшіру
                    </button>
                  )}

                  {/* Готовые пресеты аватаров */}
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginLeft: 4 }}>
                    {PRESET_AVATARS.map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setAvatarUrl(preset)}
                        title={`Үлгі ${idx + 1}`}
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: "50%",
                          overflow: "hidden",
                          border: avatarUrl === preset ? "2px solid #ff5500" : "1px solid rgba(255,255,255,0.2)",
                          cursor: "pointer",
                          padding: 0,
                          background: "none",
                        }}
                      >
                        <img src={preset} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ display: "flex", gap: 8, marginTop: 10, alignItems: "center", flexWrap: "wrap" }}>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      padding: "4px 10px",
                      borderRadius: 999,
                      background: "rgba(255, 75, 0, 0.14)",
                      color: "#ffa366",
                      border: "1px solid rgba(255, 85, 0, 0.3)",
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
                  background: "rgba(255, 75, 0, 0.12)",
                  border: "1px solid rgba(255, 85, 0, 0.28)",
                  padding: "10px 16px",
                  borderRadius: 14,
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 18, fontWeight: 800, color: "#ff8533" }}>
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
                      background: "rgba(255, 75, 0, 0.14)",
                      border: "1px solid rgba(255, 85, 0, 0.3)",
                      color: "#ffd1b3",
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
                  background: "rgba(255, 75, 0, 0.18)",
                  color: "#ffa366",
                  border: "1px solid rgba(255, 85, 0, 0.35)",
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
                      background: "rgba(255, 110, 0, 0.14)",
                      border: "1px solid rgba(255, 110, 0, 0.3)",
                      color: "#ffe0cc",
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
                  background: "rgba(255, 110, 0, 0.18)",
                  color: "#ffb380",
                  border: "1px solid rgba(255, 110, 0, 0.35)",
                  padding: "0 18px",
                  fontWeight: 700,
                }}
              >
                + Қосу
              </button>
            </div>
          </div>

          {/* Интерфейс тақырыбы (Светлая / Темная тема) */}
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
              Интерфейс тақырыбы (Тема интерфейса)
            </h2>
            <p style={{ margin: "0 0 18px", fontSize: 13, color: "rgba(255,255,255,0.4)" }}>
              Өзіңізге ыңғайлы көріністі таңдаңыз: қараңғы немесе жарық ақ фон.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 16,
              }}
            >
              {/* Темная тема */}
              <button
                type="button"
                onClick={() => setTheme("dark")}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: 12,
                  padding: "18px 20px",
                  borderRadius: 16,
                  background: theme === "dark" ? "rgba(255, 75, 0, 0.15)" : "rgba(255,255,255,0.03)",
                  border: theme === "dark" ? "2px solid #ff5500" : "1px solid rgba(255,255,255,0.1)",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all 0.2s ease",
                  boxShadow: theme === "dark" ? "0 8px 24px rgba(255, 75, 0, 0.25)" : "none",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 24 }}>🌙</span>
                    <strong style={{ color: "white", fontSize: 15 }}>Күңгірт (Темная)</strong>
                  </div>
                  {theme === "dark" && (
                    <span
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: "50%",
                        background: "#ff5500",
                        display: "grid",
                        placeItems: "center",
                        fontSize: 12,
                        color: "white",
                        fontWeight: 700,
                      }}
                    >
                      ✓
                    </span>
                  )}
                </div>
                <div
                  style={{
                    width: "100%",
                    height: 48,
                    borderRadius: 10,
                    background: "#070709",
                    border: "1px solid rgba(255,255,255,0.1)",
                    display: "flex",
                    alignItems: "center",
                    padding: "0 12px",
                    gap: 8,
                  }}
                >
                  <div style={{ width: 14, height: 14, borderRadius: 4, background: "#ff5500" }} />
                  <div style={{ width: 60, height: 8, borderRadius: 4, background: "rgba(255,255,255,0.3)" }} />
                  <div style={{ width: 36, height: 8, borderRadius: 4, background: "rgba(255,255,255,0.15)" }} />
                </div>
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.45)" }}>
                  Түнгі уақытта көзге жайлы қараңғы дизайн.
                </span>
              </button>

              {/* Светлая тема */}
              <button
                type="button"
                onClick={() => setTheme("light")}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: 12,
                  padding: "18px 20px",
                  borderRadius: 16,
                  background: theme === "light" ? "rgba(255, 75, 0, 0.15)" : "rgba(255,255,255,0.03)",
                  border: theme === "light" ? "2px solid #ff5500" : "1px solid rgba(255,255,255,0.1)",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all 0.2s ease",
                  boxShadow: theme === "light" ? "0 8px 24px rgba(255, 75, 0, 0.25)" : "none",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 24 }}>☀️</span>
                    <strong style={{ color: "white", fontSize: 15 }}>Ашық (Светлая)</strong>
                  </div>
                  {theme === "light" && (
                    <span
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: "50%",
                        background: "#ff5500",
                        display: "grid",
                        placeItems: "center",
                        fontSize: 12,
                        color: "white",
                        fontWeight: 700,
                      }}
                    >
                      ✓
                    </span>
                  )}
                </div>
                <div
                  style={{
                    width: "100%",
                    height: 48,
                    borderRadius: 10,
                    background: "#f4f4f9",
                    border: "1px solid #dcdde8",
                    display: "flex",
                    alignItems: "center",
                    padding: "0 12px",
                    gap: 8,
                  }}
                >
                  <div style={{ width: 14, height: 14, borderRadius: 4, background: "#4f46e5" }} />
                  <div style={{ width: 60, height: 8, borderRadius: 4, background: "#94a3b8" }} />
                  <div style={{ width: 36, height: 8, borderRadius: 4, background: "#cbd5e1" }} />
                </div>
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.45)" }}>
                  Күндізгі уақытқа арналған ақ, жарық контрастты дизайн.
                </span>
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
              background: "linear-gradient(135deg, #ff6200, #ff3600)",
              color: "white",
              padding: "16px",
              fontSize: 16,
              fontWeight: 700,
              boxShadow: "0 4px 24px rgba(255, 75, 0, 0.45)",
              border: "1px solid rgba(255, 120, 0, 0.4)",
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
