"use client";

import { useState } from "react";
import { useSkillback } from "@/components/AppShell";
import { mentors } from "@/lib/data";
import { sendMessage } from "@/lib/store";

export default function MessagesPage() {
  const state = useSkillback();
  const [activeMentor, setActiveMentor] = useState(mentors[0].slug);
  const [text, setText] = useState("");

  const messages = (state?.messages ?? []).filter(
    (m) => m.mentorSlug === activeMentor
  );
  const mentor = mentors.find((m) => m.slug === activeMentor);

  function send(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    sendMessage(activeMentor, text.trim());
    setText("");
  }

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
        Хабарламалар
      </h1>

      <div className="finder" style={{ alignItems: "stretch" }}>
        {/* Contacts */}
        <div className="finder-form" style={{ maxWidth: 300 }}>
          <h3
            style={{
              margin: "0 0 16px",
              fontSize: 11,
              fontWeight: 700,
              color: "rgba(255,255,255,0.5)",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            } as React.CSSProperties}
          >
            Сөйлесулер
          </h3>
          <div className="list">
            {mentors.map((m) => {
              const unread = (state?.messages ?? []).filter(
                (msg) => msg.mentorSlug === m.slug && msg.from === "them"
              ).length;
              return (
                <button
                  key={m.slug}
                  onClick={() => setActiveMentor(m.slug)}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "12px 14px",
                    borderRadius: 14,
                    border: "none",
                    background:
                      activeMentor === m.slug
                        ? "rgba(99,102,241,0.15)"
                        : "transparent",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "background 0.2s",
                  }}
                >
                  <div
                    className="avatar"
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 12,
                      background: m.tone,
                      color: "#12142b",
                      fontWeight: 800,
                      fontSize: 13,
                      flexShrink: 0,
                    }}
                  >
                    {m.initials}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <strong
                      style={{
                        color: "white",
                        fontSize: 14,
                        display: "block",
                      }}
                    >
                      {m.name}
                    </strong>
                    <p
                      style={{
                        margin: 0,
                        fontSize: 12,
                        color: "rgba(255,255,255,0.35)",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {m.teachTags.join(", ")}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Chat */}
        <div
          className="panel"
          style={{
            display: "flex",
            flexDirection: "column",
            minHeight: 480,
          }}
        >
          {/* Chat header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              paddingBottom: 16,
              marginBottom: 16,
              borderBottom: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div
              className="avatar"
              style={{
                background: mentor?.tone ?? "#d9e7ff",
                color: "#12142b",
                fontWeight: 800,
                width: 40,
                height: 40,
                borderRadius: 12,
                fontSize: 13,
              }}
            >
              {mentor?.initials}
            </div>
            <div>
              <strong style={{ color: "white", fontSize: 15 }}>
                {mentor?.name}
              </strong>
              <p style={{ margin: 0, fontSize: 12, color: "rgba(255,255,255,0.35)" }}>
                {mentor?.role} · {mentor?.city}
              </p>
            </div>
          </div>

          {/* Messages */}
          <div
            className="thread"
            style={{ flex: 1, overflowY: "auto", marginBottom: 12 }}
          >
            {messages.length === 0 ? (
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "rgba(255,255,255,0.2)",
                  fontSize: 14,
                  textAlign: "center",
                }}
              >
                Хабарлама жоқ. Алмасуды ұсыну үшін жіберіңіз!
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`bubble${msg.from === "me" ? " me" : ""}`}
                >
                  {msg.body}
                </div>
              ))
            )}
          </div>

          {/* Composer */}
          <form className="composer" onSubmit={send}>
            <input
              className="field"
              style={{
                flex: 1,
                marginTop: 0,
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 14,
                padding: "12px 14px",
                color: "white",
                outline: "none",
                display: "block",
              }}
              placeholder="Хабарлама жазыңыз..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <button
              className="btn"
              style={{
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                color: "white",
                padding: "12px 20px",
                flexShrink: 0,
              }}
              type="submit"
              disabled={!text.trim()}
            >
              →
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
