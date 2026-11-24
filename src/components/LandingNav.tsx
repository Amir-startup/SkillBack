"use client";

import Link from "next/link";
import { useState } from "react";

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

export default function LandingNav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="landing-nav">
      <Link href="/" className="logo">
        <Mark />
        skillback
      </Link>

      {/* Desktop links */}
      <div className="nav-links">
        <a href="#how">Қалай жұмыс істейді</a>
        <a href="#mentors">Тәлімгерлер</a>
        <a href="#sessions">Сессиялар</a>
      </div>

      {/* Auth actions */}
      <div className="nav-actions">
        <Link className="text-link" href="/login">
          Кіру
        </Link>
        <Link
          className="btn"
          href="/signup"
          style={{
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            color: "white",
            padding: "10px 20px",
            fontSize: 14,
            fontWeight: 650,
            boxShadow: "0 4px 16px rgba(99,102,241,0.3)",
          }}
        >
          Тіркелу
        </Link>
      </div>
    </nav>
  );
}
