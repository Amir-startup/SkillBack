"use client";

import Link from "next/link";
import { useState } from "react";

function Mark() {
  return (
    <span
      style={{
        width: 30,
        height: 30,
        borderRadius: 10,
        background: "linear-gradient(135deg, #ff6200, #ff3400)",
        display: "grid",
        placeItems: "center",
        flexShrink: 0,
        boxShadow: "0 0 16px rgba(255, 75, 0, 0.45)",
      }}
      aria-hidden
    >
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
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

export default function LandingNav() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ position: "sticky", top: 0, zIndex: 60, width: "100%" }}>
      {/* ─── Top Utility / Announcement Bar (Gcore / Pinterest Style) ─── */}
      <div
        style={{
          background: "rgba(7, 7, 10, 0.95)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
          padding: "6px 20px",
          fontSize: 12,
          color: "rgba(255, 255, 255, 0.55)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, maxWidth: "100%" }}>
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "#ff5500",
              boxShadow: "0 0 8px #ff5500",
              display: "inline-block",
            }}
          />
          <Link
            href="/signup"
            style={{
              color: "rgba(255, 255, 255, 0.8)",
              textDecoration: "none",
              fontWeight: 500,
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
            }}
          >
            <span>• Жаңа мүмкіндік! Skillback 2.0 — Дағдылармен лезде алмасу</span>
            <span style={{ color: "#ff8533" }}>→</span>
          </Link>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Link href="/help" style={{ color: "rgba(255, 255, 255, 0.5)", textDecoration: "none" }}>
            Көмек
          </Link>
          <Link href="/login" style={{ color: "rgba(255, 255, 255, 0.8)", textDecoration: "none", fontWeight: 600 }}>
            Кіру
          </Link>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4, color: "rgba(255, 255, 255, 0.5)" }}>
            🌐 KZ
          </span>
        </div>
      </div>

      {/* ─── Main Floating Navbar ─── */}
      <nav className="landing-nav">
        <Link href="/" className="logo" style={{ letterSpacing: "-0.03em" }}>
          <Mark />
          <span style={{ fontWeight: 800, fontSize: 19, letterSpacing: "0.02em" }}>SKILLBACK</span>
        </Link>

        {/* Desktop links with modern dropdown chevrons */}
        <div className="nav-links" style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <a
            href="#how"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              color: "rgba(255, 255, 255, 0.7)",
              textDecoration: "none",
              fontSize: 14,
              fontWeight: 500,
              transition: "color 0.2s",
            }}
          >
            Қалай жұмыс істейді <span style={{ fontSize: 10, opacity: 0.6 }}>⌵</span>
          </a>
          <a
            href="#mentors"
            style={{
              color: "rgba(255, 255, 255, 0.7)",
              textDecoration: "none",
              fontSize: 14,
              fontWeight: 500,
              transition: "color 0.2s",
            }}
          >
            Тәлімгерлер
          </a>
          <a
            href="#sessions"
            style={{
              color: "rgba(255, 255, 255, 0.7)",
              textDecoration: "none",
              fontSize: 14,
              fontWeight: 500,
              transition: "color 0.2s",
            }}
          >
            Сессиялар
          </a>
          <a
            href="#rules"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              color: "rgba(255, 255, 255, 0.7)",
              textDecoration: "none",
              fontSize: 14,
              fontWeight: 500,
              transition: "color 0.2s",
            }}
          >
            Ережелер <span style={{ fontSize: 10, opacity: 0.6 }}>⌵</span>
          </a>
        </div>

        {/* Auth actions */}
        <div className="nav-actions" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Link
            className="btn btn-dark"
            href="/login"
            style={{
              padding: "9px 18px",
              fontSize: 13,
              borderRadius: 999,
              fontWeight: 600,
            }}
          >
            Кіру
          </Link>
          <Link
            className="btn"
            href="/signup"
            style={{
              background: "linear-gradient(135deg, #ff6200, #ff3600)",
              color: "white",
              padding: "9px 20px",
              fontSize: 13,
              fontWeight: 700,
              borderRadius: 999,
              boxShadow: "0 0 20px rgba(255, 75, 0, 0.45)",
              border: "1px solid rgba(255, 120, 0, 0.4)",
              transition: "all 0.2s ease",
            }}
          >
            Тегін бастау →
          </Link>
        </div>
      </nav>
    </div>
  );
}
