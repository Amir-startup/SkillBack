"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useSkillback } from "@/components/AppShell";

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
        boxShadow: "0 0 14px rgba(255, 75, 0, 0.45)",
      }}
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

function generateCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

type VerifyStatus = "pending" | "polling" | "verified" | "expired";

export default function VerifyPage() {
  const router = useRouter();
  const state = useSkillback();
  const [code] = useState(generateCode);
  const [status, setStatus] = useState<VerifyStatus>("pending");
  const [copied, setCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes

  // Countdown timer
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(interval);
          if (status !== "verified") setStatus("expired");
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [status]);

  // Poll every 3 seconds to check verification
  useEffect(() => {
    if (status !== "polling") return;
    const interval = setInterval(async () => {
      try {
        const res = await fetch(
          `/api/bot-check?code=${code}&userId=${state?.user?.id ?? ""}`
        );
        const data = await res.json();
        if (data.verified) {
          setStatus("verified");
          clearInterval(interval);
        }
      } catch {
        // silent
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [status, code, state]);

  function startPolling() {
    setStatus("polling");
  }

  function copyCode() {
    navigator.clipboard.writeText(`/verify ${code}`).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const timeStr = `${minutes}:${seconds.toString().padStart(2, "0")}`;

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#0d0d1a",
        display: "grid",
        placeItems: "center",
        padding: "32px 16px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Blobs */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          background:
            "radial-gradient(ellipse 600px 400px at 20% 30%, rgba(99,102,241,0.15) 0%, transparent 60%), radial-gradient(ellipse 500px 350px at 80% 70%, rgba(139,92,246,0.12) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 480 }}>
        {/* Back to app */}
        <Link
          href="/app"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 24,
            color: "rgba(255,255,255,0.4)",
            textDecoration: "none",
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          ← Артқа
        </Link>

        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 32,
          }}
        >
          <Mark />
          <span
            style={{
              color: "rgba(255,255,255,0.4)",
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            skillback / верификация
          </span>
        </div>

        {/* Card */}
        <div
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 32,
            padding: 40,
            backdropFilter: "blur(20px)",
            boxShadow: "0 32px 80px rgba(0,0,0,0.5)",
          }}
        >
          {status === "verified" ? (
            /* ─── SUCCESS ─── */
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #ff6200, #ff3400)",
                  display: "grid",
                  placeItems: "center",
                  margin: "0 auto 24px",
                  fontSize: 36,
                  boxShadow: "0 0 60px rgba(255, 75, 0, 0.5)",
                }}
              >
                ✓
              </div>
              <h1
                style={{
                  margin: "0 0 12px",
                  fontSize: 32,
                  fontWeight: 800,
                  color: "white",
                  letterSpacing: "-0.04em",
                }}
              >
                Расталды! 🎉
              </h1>
              <p style={{ color: "rgba(255,255,255,0.4)", marginBottom: 28, lineHeight: 1.6 }}>
                Аккаунтыңыз Telegram арқылы расталды. Енді платформаның барлық
                мүмкіндіктері ашылды.
              </p>
              <button
                className="btn"
                style={{
                  background: "linear-gradient(135deg, #ff6200, #ff3400)",
                  color: "white",
                  padding: "14px 32px",
                  fontSize: 16,
                  boxShadow: "0 8px 24px rgba(255, 75, 0, 0.4)",
                }}
                onClick={() => router.push("/app")}
              >
                Дашбордқа өту →
              </button>
            </div>
          ) : status === "expired" ? (
            /* ─── EXPIRED ─── */
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>⏰</div>
              <h2 style={{ color: "white", letterSpacing: "-0.03em" }}>
                Уақыт өтіп кетті
              </h2>
              <p style={{ color: "rgba(255,255,255,0.4)", marginBottom: 24 }}>
                Код 5 минутқа ғана жарамды болды.
              </p>
              <button
                className="btn"
                style={{
                  background: "linear-gradient(135deg, #ff6200, #ff3400)",
                  color: "white",
                  padding: "12px 24px",
                }}
                onClick={() => window.location.reload()}
              >
                Жаңа код алу
              </button>
            </div>
          ) : (
            /* ─── MAIN FLOW ─── */
            <>
              <h1
                style={{
                  margin: "0 0 10px",
                  fontSize: 28,
                  fontWeight: 800,
                  color: "white",
                  letterSpacing: "-0.04em",
                }}
              >
                Telegram верификация
              </h1>
              <p
                style={{
                  margin: "0 0 32px",
                  color: "rgba(255,255,255,0.4)",
                  fontSize: 15,
                  lineHeight: 1.6,
                }}
              >
                Басқа сайттардағыдай қысқа тексеру. Telegram ботына бір команда
                жіберіңіз.
              </p>

              {/* Steps */}
              {[
                {
                  n: "1",
                  text: (
                    <>
                      Telegram-да{" "}
                      <a
                        href="https://t.me/SkillbackBot"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "#ff8533", textDecoration: "none", fontWeight: 700 }}
                      >
                        @SkillbackBot
                      </a>{" "}
                      іздеңіз немесе сілтемені басыңыз
                    </>
                  ),
                },
                {
                  n: "2",
                  text: "Төмендегі команданы боттың чатына жіберіңіз",
                },
                {
                  n: "3",
                  text: "«Верификацияны тексеру» батырмасын басыңыз",
                },
              ].map((step) => (
                <div
                  key={step.n}
                  style={{
                    display: "flex",
                    gap: 14,
                    marginBottom: 20,
                    alignItems: "flex-start",
                  }}
                >
                  <div
                    className="num"
                    style={{ flexShrink: 0, marginTop: 2 }}
                  >
                    {step.n}
                  </div>
                  <p
                    style={{
                      margin: 0,
                      color: "rgba(255,255,255,0.6)",
                      fontSize: 15,
                      lineHeight: 1.5,
                    }}
                  >
                    {step.text}
                  </p>
                </div>
              ))}

              {/* Code block */}
              <div
                style={{
                  margin: "24px 0",
                  background: "rgba(255, 75, 0, 0.08)",
                  border: "1px solid rgba(255, 85, 0, 0.28)",
                  borderRadius: 16,
                  padding: "20px 24px",
                }}
              >
                <p
                  style={{
                    margin: "0 0 10px",
                    fontSize: 12,
                    fontWeight: 700,
                    color: "rgba(255,255,255,0.45)",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  Жіберетін команда
                </p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                  }}
                >
                  <code
                    style={{
                      fontSize: 24,
                      fontWeight: 800,
                      letterSpacing: "0.1em",
                      background:
                        "linear-gradient(135deg, #ffffff, #ffa366)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      fontFamily: "monospace",
                    }}
                  >
                    /verify {code}
                  </code>
                  <button
                    onClick={copyCode}
                    style={{
                      flexShrink: 0,
                      padding: "8px 14px",
                      background: copied
                        ? "rgba(34,197,94,0.15)"
                        : "rgba(255, 75, 0, 0.2)",
                      border: `1px solid ${copied ? "rgba(34,197,94,0.3)" : "rgba(255, 85, 0, 0.4)"}`,
                      borderRadius: 10,
                      color: copied ? "#86efac" : "#ffa366",
                      fontSize: 13,
                      fontWeight: 700,
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                  >
                    {copied ? "✓ Көшірілді" : "Көшіру"}
                  </button>
                </div>

                {/* Timer */}
                <p
                  style={{
                    margin: "12px 0 0",
                    fontSize: 12,
                    color:
                      timeLeft < 60
                        ? "#fca5a5"
                        : "rgba(255,255,255,0.35)",
                  }}
                >
                  ⏱ Код{" "}
                  <span
                    style={{
                      fontWeight: 700,
                      color: timeLeft < 60 ? "#fca5a5" : "#ff8533",
                    }}
                  >
                    {timeStr}
                  </span>{" "}
                  ішінде жарамды
                </p>
              </div>

              {/* CTA button */}
              {status === "pending" ? (
                <button
                  className="btn"
                  style={{
                    width: "100%",
                    background: "linear-gradient(135deg, #ff6200, #ff3600)",
                    color: "white",
                    padding: "14px",
                    fontSize: 15,
                    fontWeight: 700,
                    boxShadow: "0 0 24px rgba(255, 75, 0, 0.45)",
                    border: "1px solid rgba(255, 120, 0, 0.4)",
                  }}
                  onClick={startPolling}
                >
                  Команданы жібердім — тексеру →
                </button>
              ) : (
                /* Polling indicator */
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 12,
                    padding: "14px",
                    background: "rgba(255, 75, 0, 0.1)",
                    border: "1px solid rgba(255, 85, 0, 0.25)",
                    borderRadius: 16,
                  }}
                >
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      border: "2px solid rgba(255, 75, 0, 0.3)",
                      borderTopColor: "#ff5500",
                      borderRadius: "50%",
                      animation: "spin 0.8s linear infinite",
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ color: "#ffa366", fontSize: 14, fontWeight: 600 }}>
                    Telegram растауын күтіп тұрмыз...
                  </span>
                  <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                </div>
              )}

              {/* Alternative: open Telegram directly */}
              <div style={{ marginTop: 16, textAlign: "center" }}>
                <a
                  href={`https://t.me/SkillbackBot?start=verify_${code}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    color: "rgba(255,255,255,0.3)",
                    textDecoration: "none",
                    fontSize: 13,
                    fontWeight: 600,
                    transition: "color 0.2s",
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-2.013 9.49c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.876.73z" />
                  </svg>
                  Telegram-да ашу
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
