"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import BotCheck from "@/components/BotCheck";
import { demoPassword, loginLocal, signupLocal, setRemoteUser } from "@/lib/store";

function Mark() {
  return (
    <span
      style={{
        width: 28,
        height: 28,
        borderRadius: 9,
        background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
        display: "grid",
        placeItems: "center",
        flexShrink: 0,
      }}
      aria-hidden
    >
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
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

export function AuthCard({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [botPassed, setBotPassed] = useState(false);
  const [hp, setHp] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setInfo("");
    if (!botPassed) {
      setError("Алдымен «Мен робот емеспін» тексеруінен өтіңіз.");
      return;
    }
    if (hp) return; // honeypot
    setBusy(true);
    const endpoint =
      mode === "signup" ? "/api/auth/signup" : "/api/auth/login";
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, hp }),
    });
    const data = await response.json();
    if (!response.ok) {
      setBusy(false);
      setError(data.error ?? "Қате шықты.");
      return;
    }
    try {
      if (data.mode === "local") {
        if (mode === "signup") signupLocal({ name, email, password });
        else loginLocal(email, password);
      } else if (data.user) {
        setRemoteUser({
          id: data.user.id,
          email: data.user.email,
          name: data.user.name ?? name,
          initials: data.user.initials ?? name.slice(0, 2).toUpperCase(),
          city: "Алматы",
          credits: 12,
          teaches: ["Excel", "Аналитика"],
          learns: ["Figma", "UI-дизайн"],
          remote: true,
        });
      }
      if (data.needsEmail) {
        setInfo(
          "Supabase поштаны растауды күтіп тұр. Демо үшін кіру бетіндегі дайын аккаунтты ашыңыз."
        );
        setBusy(false);
        return;
      }
      router.push("/app");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Қате шықты.");
      setBusy(false);
    }
  }

  function fillDemo() {
    setEmail("timur@skillback.kz");
    setPassword(demoPassword);
    setInfo(
      "Демо аккаунт толтырылды. Төмендегі тексеруден өтіп, кіріңіз."
    );
  }

  return (
    <main className="auth-screen-dark">
      <form className="auth-card-dark" onSubmit={submit} noValidate>
        {/* Logo */}
        <Link href="/" className="logo" style={{ marginBottom: 24, display: "inline-flex" }}>
          <Mark />
          skillback
        </Link>

        <h1
          style={{
            margin: "0 0 6px",
            letterSpacing: "-0.04em",
            fontSize: 30,
            fontWeight: 800,
            color: "white",
          }}
        >
          {mode === "signup" ? "Тіркелу" : "Кіру"}
        </h1>
        <p
          style={{
            margin: "0 0 24px",
            color: "rgba(255,255,255,0.4)",
            fontSize: 14,
            lineHeight: 1.5,
          }}
        >
          {mode === "signup"
            ? "Ақшасыз білім алмасу. Алдымен адам екеніңізді растаңыз."
            : "Сессия ашу үшін бот тексеруінен өтіңіз — басқа сайттардағыдай."}
        </p>

        {/* Fields */}
        {mode === "signup" && (
          <label className="field">
            Атыңыз
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Тимур Нұрлан"
              required
            />
          </label>
        )}
        <label className="field">
          Пошта
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="timur@skillback.kz"
            required
          />
        </label>
        <label className="field">
          Құпия сөз
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="кемінде 6 таңба"
            required
            minLength={6}
          />
        </label>

        {/* Honeypot */}
        <label className="hp" aria-hidden>
          Компания
          <input
            tabIndex={-1}
            autoComplete="off"
            value={hp}
            onChange={(e) => setHp(e.target.value)}
          />
        </label>

        {/* Bot check */}
        <div style={{ marginTop: 16 }}>
          <BotCheck onPass={() => setBotPassed(true)} />
        </div>

        {/* Messages */}
        {error && (
          <p
            className="note"
            style={{
              marginTop: 12,
              color: "#fca5a5",
              background: "rgba(239,68,68,0.1)",
              border: "1px solid rgba(239,68,68,0.2)",
              borderRadius: 10,
              padding: "10px 14px",
              fontSize: 13,
            }}
          >
            {error}
          </p>
        )}
        {info && (
          <p
            className="note"
            style={{
              marginTop: 12,
              color: "#86efac",
              background: "rgba(34,197,94,0.1)",
              border: "1px solid rgba(34,197,94,0.2)",
              borderRadius: 10,
              padding: "10px 14px",
              fontSize: 13,
            }}
          >
            {info}
          </p>
        )}

        {/* Submit */}
        <button
          className="btn"
          style={{
            width: "100%",
            marginTop: 16,
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            color: "white",
            padding: "14px",
            fontSize: 15,
            fontWeight: 700,
            boxShadow: botPassed ? "0 8px 24px rgba(99,102,241,0.3)" : "none",
            opacity: busy ? 0.7 : 1,
          }}
          disabled={busy}
        >
          {busy
            ? "Күте тұрыңыз..."
            : mode === "signup"
            ? "Аккаунт ашу →"
            : "Кіру →"}
        </button>

        {mode === "login" && (
          <button
            className="btn"
            style={{
              width: "100%",
              marginTop: 8,
              background: "rgba(255,255,255,0.06)",
              color: "rgba(255,255,255,0.6)",
              border: "1px solid rgba(255,255,255,0.1)",
              padding: "12px",
              fontSize: 14,
            }}
            type="button"
            onClick={fillDemo}
          >
            Демо аккаунтты толтыру
          </button>
        )}

        <p
          className="small"
          style={{ marginTop: 20, textAlign: "center", color: "rgba(255,255,255,0.3)" }}
        >
          {mode === "signup" ? (
            <>
              Аккаунтыңыз бар ма?{" "}
              <Link
                href="/login"
                style={{ color: "#818cf8", textDecoration: "none" }}
              >
                Кіру
              </Link>
            </>
          ) : (
            <>
              Жаңасыз ба?{" "}
              <Link
                href="/signup"
                style={{ color: "#818cf8", textDecoration: "none" }}
              >
                Тіркелу
              </Link>
            </>
          )}
        </p>
      </form>
    </main>
  );
}
