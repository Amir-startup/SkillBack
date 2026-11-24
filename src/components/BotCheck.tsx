"use client";

import { useState, useEffect, useCallback } from "react";

type TileItem = {
  emoji: string;
  label: string;
};

const SETS: TileItem[][] = [
  [
    { emoji: "🚦", label: "Светофор" },
    { emoji: "🚌", label: "Автобус" },
    { emoji: "🚲", label: "Велосипед" },
    { emoji: "🚗", label: "Машина" },
    { emoji: "✈️", label: "Ұшақ" },
    { emoji: "🛵", label: "Мопед" },
  ],
  [
    { emoji: "🌲", label: "Ағаш" },
    { emoji: "🌺", label: "Гүл" },
    { emoji: "🍄", label: "Саңырауқұлақ" },
    { emoji: "🌊", label: "Толқын" },
    { emoji: "🏔️", label: "Тау" },
    { emoji: "☀️", label: "Күн" },
  ],
  [
    { emoji: "🐶", label: "Ит" },
    { emoji: "🐱", label: "Мысық" },
    { emoji: "🐦", label: "Құс" },
    { emoji: "🐠", label: "Балық" },
    { emoji: "🦋", label: "Көбелек" },
    { emoji: "🐘", label: "Піл" },
  ],
];

type Props = {
  onPass: () => void;
};

export default function BotCheck({ onPass }: Props) {
  const [phase, setPhase] = useState<"idle" | "challenge" | "done">("idle");
  const [prompt, setPrompt] = useState("");
  const [correct, setCorrect] = useState<number[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [tiles, setTiles] = useState<TileItem[]>([]);
  const [shake, setShake] = useState(false);

  const startChallenge = useCallback(() => {
    const set = SETS[Math.floor(Math.random() * SETS.length)];
    const idx = [0, 1, 2].map(() => Math.floor(Math.random() * set.length));
    const uniqueIdx = [...new Set(idx)];
    const target = uniqueIdx[0];
    setCorrect([target]);
    setPrompt(`«${set[target].label}» суретін таңда`);
    setTiles(set);
    setSelected([]);
    setPhase("challenge");
  }, []);

  const toggle = (i: number) => {
    if (phase !== "challenge") return;
    setSelected((prev) =>
      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]
    );
  };

  const submit = () => {
    const ok =
      selected.length === correct.length &&
      selected.every((s) => correct.includes(s));
    if (ok) {
      setPhase("done");
      setTimeout(() => onPass(), 600);
    } else {
      setShake(true);
      setTimeout(() => {
        setShake(false);
        setSelected([]);
      }, 400);
    }
  };

  return (
    <div className="bot">
      <div className="bot-bar">
        <button
          className="bot-check"
          onClick={phase === "idle" ? startChallenge : undefined}
          disabled={phase === "done"}
          type="button"
        >
          <div className={`box${phase === "done" ? " ok" : ""}`}>
            {phase === "done" && (
              <svg width="13" height="10" viewBox="0 0 13 10" fill="none">
                <path
                  d="M1 5l3.5 3.5L12 1"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>
          <span style={{ fontSize: 14 }}>
            {phase === "idle"
              ? "Мен робот емеспін"
              : phase === "challenge"
              ? "Суретті таңда"
              : "✓ Расталды"}
          </span>
        </button>
        <div className="bot-brand">
          <b>Skillback</b>
          Тексеру
        </div>
      </div>

      {phase === "challenge" && (
        <div className={`challenge${shake ? " shake" : ""}`}>
          <p
            style={{
              margin: "0 0 10px",
              fontSize: 13,
              color: "rgba(255,255,255,0.6)",
            }}
          >
            {prompt}
          </p>
          <div className="tiles">
            {tiles.map((tile, i) => (
              <button
                key={i}
                className={`tile${selected.includes(i) ? " on" : ""}`}
                onClick={() => toggle(i)}
                type="button"
              >
                {tile.emoji}
                <small>{tile.label}</small>
              </button>
            ))}
          </div>
          <button
            className="btn btn-gradient"
            style={{ width: "100%", marginTop: 4, fontSize: 14 }}
            onClick={submit}
            type="button"
          >
            Растау
          </button>
        </div>
      )}
    </div>
  );
}
