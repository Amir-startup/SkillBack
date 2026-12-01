"use client";

import { useEffect, useState } from "react";
import { useSkillback } from "@/components/AppShell";
import { sendMessage } from "@/lib/store";
import { createBrowserSupabase } from "@/lib/supabase/browser";

type Contact = {
  id: string;
  name: string;
  initials: string;
  city: string;
};

export default function MessagesPage() {
  const state = useSkillback();
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [activeMentor, setActiveMentor] = useState("");
  const [text, setText] = useState("");

  useEffect(() => {
    const supabase = createBrowserSupabase();
    if (!supabase || !state?.user?.id) return;

    supabase
      .from("profiles")
      .select("id, full_name, city")
      .neq("id", state.user.id)
      .then(({ data }) => {
        if (data && data.length > 0) {
          const mapped = data.map((p) => {
            const name = p.full_name || "Пайдаланушы";
            const parts = name.trim().split(/\s+/).filter(Boolean);
            const initials = ((parts[0]?.[0] ?? "S") + (parts[1]?.[0] ?? "")).toUpperCase();
            return {
              id: p.id,
              name,
              initials,
              city: p.city || "",
            };
          });
          setContacts(mapped);
          if (!activeMentor && mapped[0]) {
            setActiveMentor(mapped[0].id);
          }
        }
      });
  }, [state?.user?.id, activeMentor]);

  const messages = (state?.messages ?? []).filter(
    (m) => m.mentorSlug === activeMentor
  );
  const activeContact = contacts.find((m) => m.id === activeMentor);

  function send(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim() || !activeMentor) return;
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
            {contacts.length === 0 ? (
              <p style={{ margin: 0, fontSize: 13, color: "rgba(255,255,255,0.35)", padding: "12px 6px" }}>
                Әзірге байланыстар жоқ
              </p>
            ) : (
              contacts.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setActiveMentor(m.id)}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "12px 14px",
                    borderRadius: 14,
                    border: "none",
                    background:
                      activeMentor === m.id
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
                      background: "linear-gradient(135deg, #ff6200, #ff3400)",
                      color: "white",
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
                      {m.city || "Қала көрсетілмеген"}
                    </p>
                  </div>
                </button>
              ))
            )}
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
                background: "linear-gradient(135deg, #ff6200, #ff3400)",
                color: "white",
                fontWeight: 800,
                width: 40,
                height: 40,
                borderRadius: 12,
                fontSize: 13,
              }}
            >
              {activeContact?.initials ?? "💬"}
            </div>
            <div>
              <strong style={{ color: "white", fontSize: 15 }}>
                {activeContact?.name ?? "Чат"}
              </strong>
              <p style={{ margin: 0, fontSize: 12, color: "rgba(255,255,255,0.35)" }}>
                {activeContact?.city || ""}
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
                  minHeight: 200,
                }}
              >
                Хабарлама жоқ. Алмасу ұсынып, сөйлесуді бастаңыз!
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
              placeholder={contacts.length === 0 ? "Сөйлесуге тәлімгер жоқ..." : "Хабарлама жазыңыз..."}
              value={text}
              onChange={(e) => setText(e.target.value)}
              disabled={contacts.length === 0}
            />
            <button
              className="btn"
              style={{
                background: "linear-gradient(135deg, #ff6200, #ff3400)",
                color: "white",
                padding: "12px 20px",
                flexShrink: 0,
              }}
              type="submit"
              disabled={!text.trim() || contacts.length === 0}
            >
              →
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
