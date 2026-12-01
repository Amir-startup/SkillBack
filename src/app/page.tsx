import Link from "next/link";
import { categories, mentors, sessions, steps } from "@/lib/data";
import LandingNav from "@/components/LandingNav";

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

export default function HomePage() {
  const loop = [...categories, ...categories];

  return (
    <div className="landing-body" style={{ minHeight: "100vh", position: "relative" }}>
      {/* ─── NAV ─── */}
      <LandingNav />

      <main style={{ position: "relative", zIndex: 1 }}>
        {/* ─── HERO (Pinterest / Gcore Style: Centered High-Impact + Glowing Circuit Board) ─── */}
        <section
          style={{
            maxWidth: 1140,
            margin: "0 auto",
            padding: "54px 20px 20px",
            textAlign: "center",
            position: "relative",
          }}
        >
          {/* Subtle Angled Light Beam Streak */}
          <div
            style={{
              position: "absolute",
              top: "-80px",
              right: "-40px",
              width: "550px",
              height: "450px",
              background: "radial-gradient(ellipse at 70% 30%, rgba(255, 90, 0, 0.28) 0%, rgba(255, 60, 0, 0.1) 40%, transparent 70%)",
              filter: "blur(40px)",
              pointerEvents: "none",
              zIndex: 0,
            }}
          />

          {/* Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 24,
              padding: "6px 16px",
              borderRadius: 999,
              background: "rgba(255, 75, 0, 0.12)",
              border: "1px solid rgba(255, 85, 0, 0.3)",
              fontSize: 13,
              fontWeight: 650,
              color: "#ffa366",
              boxShadow: "0 0 20px rgba(255, 75, 0, 0.15)",
              position: "relative",
              zIndex: 1,
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "#ff5500",
                boxShadow: "0 0 10px #ff5500",
                display: "inline-block",
              }}
            />
            ✦ Жаңа платформа · 100% Тегін дағды алмасу
          </div>

          {/* Massive Headline */}
          <h1
            style={{
              margin: "0 auto",
              maxWidth: 920,
              fontSize: "clamp(44px, 5.8vw, 76px)",
              lineHeight: 1.04,
              letterSpacing: "-0.045em",
              fontWeight: 800,
              color: "white",
              position: "relative",
              zIndex: 1,
            }}
          >
            Біреуін үйрет
            <span style={{ color: "#ff6a00" }}> — </span>
            басқасын үйрен
          </h1>

          {/* Centered Lede */}
          <p
            style={{
              margin: "20px auto 0",
              maxWidth: 640,
              color: "rgba(255, 255, 255, 0.6)",
              fontSize: 17,
              lineHeight: 1.6,
              position: "relative",
              zIndex: 1,
            }}
          >
            Skillback әртүрлі нәрсені білетін адамдарды байланыстырады. Өз дағдыңды үйрет,
            уақыт кредиттерін жина да, оларды кез келген тәлімгерден сабақ алуға жұмса.
          </p>

          {/* Dual Action Buttons (Pinterest Style) */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 14,
              marginTop: 32,
              flexWrap: "wrap",
              position: "relative",
              zIndex: 1,
            }}
          >
            <Link
              className="btn"
              href="/signup"
              style={{
                background: "linear-gradient(135deg, #ff6200, #ff3600)",
                color: "white",
                padding: "14px 32px",
                fontSize: 15,
                fontWeight: 700,
                borderRadius: 999,
                boxShadow: "0 0 28px rgba(255, 75, 0, 0.45)",
                border: "1px solid rgba(255, 120, 0, 0.4)",
              }}
            >
              Бастау →
            </Link>
            <Link
              className="btn btn-dark"
              href="#how"
              style={{
                padding: "14px 28px",
                fontSize: 15,
                fontWeight: 600,
                borderRadius: 999,
              }}
            >
              Қалай жұмыс істейді?
            </Link>
          </div>

          {/* ─── PINTEREST / GCORE EDGE CIRCUIT VISUAL ─── */}
          <div className="edge-container">
            {/* Ambient orange light beam inside container */}
            <div
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                width: "60%",
                height: "100%",
                background: "linear-gradient(135deg, transparent 40%, rgba(255, 80, 0, 0.15) 60%, transparent 90%)",
                pointerEvents: "none",
              }}
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr auto 1fr",
                alignItems: "center",
                gap: 20,
                position: "relative",
                zIndex: 2,
              }}
            >
              {/* Left Skill Nodes */}
              <div style={{ display: "grid", gap: 14, justifyItems: "end" }}>
                <div className="edge-node">
                  <span style={{ fontSize: 18 }}>🎨</span>
                  <span>Figma & UI-дизайн</span>
                </div>
                <div className="edge-node">
                  <span style={{ fontSize: 18 }}>🐍</span>
                  <span>Python & Жасанды интеллект</span>
                </div>
                <div className="edge-node">
                  <span style={{ fontSize: 18 }}>📊</span>
                  <span>Excel & Аналитика</span>
                </div>
              </div>

              {/* Central Core Microchip (AI / SKILL CORE) */}
              <div style={{ position: "relative", padding: "0 10px" }}>
                <div className="edge-chip">
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 11, fontWeight: 800, color: "#ff8533", letterSpacing: "0.12em" }}>
                      SKILL
                    </div>
                    <div style={{ fontSize: 20, fontWeight: 900, color: "white", letterSpacing: "0.05em" }}>
                      CORE
                    </div>
                  </div>
                </div>

                {/* Microchip Connectors Pins */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: 6,
                    marginTop: 6,
                  }}
                >
                  {[1, 2, 3, 4, 5].map((p) => (
                    <span
                      key={p}
                      style={{
                        width: 3,
                        height: 10,
                        background: "linear-gradient(180deg, #ff6a00, transparent)",
                        borderRadius: 2,
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Right Skill Nodes */}
              <div style={{ display: "grid", gap: 14, justifyItems: "start" }}>
                <div className="edge-node">
                  <span style={{ fontSize: 18 }}>🇬🇧</span>
                  <span>Ағылшын тілі & IELTS</span>
                </div>
                <div className="edge-node">
                  <span style={{ fontSize: 18 }}>🎸</span>
                  <span>Гитара & Сольфеджио</span>
                </div>
                <div className="edge-node">
                  <span style={{ fontSize: 18 }}>🚀</span>
                  <span>Цифрлық маркетинг & SMM</span>
                </div>
              </div>
            </div>

            {/* Live Exchange Match Banner below circuit */}
            <div
              style={{
                marginTop: 28,
                padding: "14px 20px",
                borderRadius: 16,
                background: "rgba(255, 255, 255, 0.03)",
                border: "1px solid rgba(255, 255, 255, 0.06)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 12,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span className="pill pill-lime">Жұп табылды · 94%</span>
                <span style={{ fontSize: 13, color: "rgba(255, 255, 255, 0.7)" }}>
                  Әлия Қ. (Figma) ⇄ Сен (Excel)
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span className="pill pill-indigo">+1 сағаттық кредит</span>
                <Link
                  href="/signup"
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#ff8533",
                    textDecoration: "none",
                  }}
                >
                  Қосылу →
                </Link>
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 48,
              marginTop: 40,
              paddingTop: 28,
              borderTop: "1px solid rgba(255,255,255,0.08)",
              flexWrap: "wrap",
            }}
          >
            {[
              { n: "1 200+", label: "Тіркелген қолданушы" },
              { n: "4 800+", label: "Сабақ өткізілді" },
              { n: "98%", label: "Қанағаттану көрсеткіші" },
            ].map((s) => (
              <div key={s.label} style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontSize: 26,
                    fontWeight: 800,
                    color: "white",
                    letterSpacing: "-0.04em",
                  }}
                >
                  {s.n}
                </div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", marginTop: 2 }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── MARQUEE ─── */}
        <div className="marquee-wrapper" style={{ marginTop: 48 }}>
          <div className="marquee-track">
            {loop.map((item, index) => (
              <span className="chip" key={`${item}-${index}`}>
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* ─── HOW IT WORKS ─── */}
        <section className="wrap section" id="how">
          <div
            style={{
              textAlign: "center",
              maxWidth: 600,
              margin: "0 auto 48px",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                marginBottom: 16,
                padding: "5px 12px",
                borderRadius: 999,
                background: "rgba(255, 75, 0, 0.12)",
                border: "1px solid rgba(255, 85, 0, 0.28)",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#ffa366",
              }}
            >
              Процесс
            </div>
            <h2>Skillback қалай жұмыс істейді</h2>
            <p
              style={{
                marginTop: 12,
                color: "rgba(255,255,255,0.4)",
                fontSize: 17,
                lineHeight: 1.6,
              }}
            >
              Үш қадамда өз жұбыңды тауып, дағдыңды алмас.
            </p>
          </div>

          <div className="steps">
            {steps.map((step, i) => (
              <article
                key={step.n}
                className="card feature-card"
                style={{
                  animationDelay: `${i * 0.1}s`,
                }}
              >
                <div
                  className="num"
                  style={{ marginBottom: 16 }}
                >
                  {step.n}
                </div>
                <h3
                  style={{
                    margin: "0 0 10px",
                    color: "white",
                    fontSize: 20,
                    fontWeight: 700,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {step.title}
                </h3>
                <p
                  className="muted"
                  style={{ margin: 0, lineHeight: 1.6 }}
                >
                  {step.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* ─── FEATURES ─── */}
        <section className="wrap section" style={{ paddingTop: 0 }}>
          <div
            style={{
              textAlign: "center",
              maxWidth: 600,
              margin: "0 auto 48px",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                marginBottom: 16,
                padding: "5px 12px",
                borderRadius: 999,
                background: "rgba(255, 75, 0, 0.12)",
                border: "1px solid rgba(255, 85, 0, 0.28)",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#ffa366",
              }}
            >
              Мүмкіндіктер
            </div>
            <h2>Неге Skillback?</h2>
          </div>

          <div className="grid-3">
            {[
              {
                icon: "🔄",
                title: "Дағды алмасу",
                text: "Ақшасыз: бір сағат үйрет — бір кредит ал, кредитті кез келген тәлімгерге жұмса.",
                color: "#ff5500",
              },
              {
                icon: "🎯",
                title: "Жұп іздеу",
                text: "AI алгоритм сенің тізімдеріңді айнадай сәйкес адамдармен байланыстырады.",
                color: "#ff7700",
              },
              {
                icon: "📹",
                title: "Онлайн сабақтар",
                text: "Бейнеқоңырау, экранды бөлісу, жазба — ноутбук пен интернет жеткілікті.",
                color: "#ff9900",
              },
              {
                icon: "⭐",
                title: "Кері байланыс",
                text: "Әр сабақтан кейін екі жақ та пікір қалдырады: не жақсы болды, нені жақсартуға болады.",
                color: "#ff5500",
              },
              {
                icon: "🏆",
                title: "Рейтинг жүйесі",
                text: "Ең жақсы тәлімгерлер жоғарыда тұрады. Дұрыс жұп табу оңай.",
                color: "#ff7700",
              },
              {
                icon: "🛡️",
                title: "Telegram верификация",
                text: "Telegram бот арқылы жылдам аутентификация — басқа сайттардағыдай.",
                color: "#ff9900",
              },
            ].map((f) => (
              <article
                key={f.title}
                className="card feature-card"
                style={{ cursor: "default" }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: `${f.color}22`,
                    border: `1px solid ${f.color}44`,
                    display: "grid",
                    placeItems: "center",
                    fontSize: 22,
                    marginBottom: 16,
                  }}
                >
                  {f.icon}
                </div>
                <h3
                  style={{
                    margin: "0 0 8px",
                    color: "white",
                    fontSize: 17,
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {f.title}
                </h3>
                <p
                  style={{
                    margin: 0,
                    color: "rgba(255,255,255,0.4)",
                    fontSize: 14,
                    lineHeight: 1.6,
                  }}
                >
                  {f.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* ─── MENTORS ─── */}
        <section className="wrap section" id="mentors" style={{ paddingTop: 0 }}>
          <div className="section-head">
            <div>
              <h2>Алмасуға сәйкес келеді</h2>
              <p style={{ marginTop: 8, color: "rgba(255,255,255,0.4)", margin: "8px 0 0" }}>
                Тізімдерің айнадай түйіскен адамдар жоғары тұрады.
              </p>
            </div>
            <Link
              className="btn btn-dark btn-sm"
              href="/signup"
              style={{ whiteSpace: "nowrap" }}
            >
              Барлығын көру
            </Link>
          </div>

          <div className="grid-3">
            {mentors.length === 0 ? (
              <div
                className="card"
                style={{
                  gridColumn: "1 / -1",
                  textAlign: "center",
                  padding: "48px 24px",
                  color: "rgba(255,255,255,0.4)",
                }}
              >
                <div style={{ fontSize: 36, marginBottom: 12 }}>🤝</div>
                <h3 style={{ color: "white", margin: "0 0 8px" }}>
                  Тіркеліп, өз дағдыларыңызды ұсыныңыз!
                </h3>
                <p style={{ margin: "0 0 20px", fontSize: 14 }}>
                  Платформада бірінші болып тәлімгер болыңыз және басқалардан үйреніңіз.
                </p>
                <Link className="btn btn-gradient btn-sm" href="/signup">
                  Тіркелу →
                </Link>
              </div>
            ) : (
              mentors.map((mentor) => (
                <article
                  className="card mentor-card feature-card"
                  key={mentor.slug}
                  style={{ cursor: "pointer" }}
                >
                  <div className="spread">
                    <div
                      className="avatar"
                      style={{
                        background: mentor.tone,
                        color: "#12142b",
                        fontWeight: 800,
                      }}
                    >
                      {mentor.initials}
                    </div>
                    <div
                      className="match"
                      style={{ ["--p" as string]: mentor.match }}
                    >
                      <span style={{ color: "white" }}>{mentor.match}%</span>
                    </div>
                  </div>
                  <h3>{mentor.name}</h3>
                  <p
                    className="small"
                    style={{ margin: 0, color: "rgba(255,255,255,0.4)" }}
                  >
                    {mentor.rating}★ · {mentor.lessons} сабақ · {mentor.city}
                  </p>
                  <p
                    className="small"
                    style={{ color: "rgba(255,255,255,0.6)", marginTop: 12 }}
                  >
                    <b style={{ color: "rgba(255,255,255,0.8)" }}>Үйретеді</b>
                  </p>
                  <div className="tags">
                    {mentor.teachTags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p
                    className="small"
                    style={{ color: "rgba(255,255,255,0.6)", marginTop: 10 }}
                  >
                    <b style={{ color: "rgba(255,255,255,0.8)" }}>
                      Үйренгісі келеді
                    </b>
                  </p>
                  <div className="tags">
                    {mentor.learnTags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))
            )}
          </div>
        </section>

        {/* ─── SESSIONS ─── */}
        <section
          className="wrap section"
          id="sessions"
          style={{ paddingTop: 0 }}
        >
          <div className="bento">
            <div>
              <h2 style={{ marginBottom: 20 }}>Жақын топтық сессиялар</h2>
              {sessions.length === 0 ? (
                <div
                  className="card"
                  style={{
                    padding: "36px 20px",
                    textAlign: "center",
                    color: "rgba(255,255,255,0.4)",
                  }}
                >
                  <p style={{ margin: 0, fontSize: 14 }}>
                    Жаңа топтық сессиялар жарияланған кезде осы жерде көрінеді.
                  </p>
                </div>
              ) : (
                <div className="list">
                  {sessions.map((session) => (
                    <article className="card" key={session.id}>
                      <div className="spread">
                        <div>
                          <p
                            className="small muted"
                            style={{ margin: 0, color: "rgba(255,255,255,0.4)" }}
                          >
                            {session.dateLabel} · {session.time} ·{" "}
                            {session.duration} мин
                          </p>
                          <h3
                            style={{
                              margin: "6px 0",
                              color: "white",
                              fontSize: 16,
                            }}
                          >
                            {session.title}
                          </h3>
                          <p
                            className="small muted"
                            style={{ margin: 0, color: "rgba(255,255,255,0.4)" }}
                          >
                            Жүргізуші {session.host} · {session.seats} орын қалды
                          </p>
                        </div>
                        <div style={{ textAlign: "right", flexShrink: 0 }}>
                          <div className="pill pill-lime">
                            {session.cost} кредит
                          </div>
                          <div style={{ marginTop: 10 }}>
                            <Link
                              className="btn btn-gradient btn-sm"
                              href="/signup"
                            >
                              Жазылу
                            </Link>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>

            <aside className="dark-card">
              <div
                className="num"
                style={{ fontSize: 18, fontWeight: 900 }}
              >
                1:1
              </div>
              <h2
                style={{
                  fontSize: 36,
                  margin: "16px 0 12px",
                  color: "white",
                  letterSpacing: "-0.04em",
                }}
              >
                1 сағат = 1 кредит
              </h2>
              <p style={{ color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>
                Сенің бір сағаттық сабағың кредит береді. Әр кредит — басқа
                тәлімгерден бір сағат сабақ.
              </p>
              <p style={{ color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>
                Жұп айнадай сәйкес болса, кредит есептен шығарылмайды.
              </p>
            </aside>
          </div>
        </section>

        {/* ─── TESTIMONIAL + CTA ─── */}
        <section className="wrap section" style={{ paddingTop: 0 }}>
          <div className="bento" style={{ marginBottom: 20 }}>
            <article className="card">
              <div
                style={{
                  display: "flex",
                  gap: 4,
                  marginBottom: 16,
                }}
              >
                {[1, 2, 3, 4, 5].map((i) => (
                  <span key={i} style={{ color: "#ffaa00", fontSize: 18, filter: "drop-shadow(0 0 4px rgba(255,170,0,0.5))" }}>
                    ★
                  </span>
                ))}
              </div>
              <p className="quote" style={{ color: "white" }}>
                «Өз макетімізді бірден бірге жасадық, түсіндіргені өте
                түсінікті болды.»
              </p>
              <p
                className="small muted"
                style={{ marginTop: 16, color: "rgba(255,255,255,0.4)" }}
              >
                Дәнияр С. · Әлияның Auto Layout сабағы
              </p>
            </article>

            <article className="card">
              <h3
                style={{
                  margin: "0 0 16px",
                  color: "white",
                  fontSize: 20,
                  letterSpacing: "-0.03em",
                }}
              >
                Сабақ — өз уақытыңда, өз үйіңнен
              </h3>
              <div className="feature-list">
                {[
                  {
                    n: "🎥",
                    title: "Бейнеқоңырау",
                    text: "Ноутбук пен интернет жеткілікті. Экранды бөлісесіңдер.",
                  },
                  {
                    n: "💬",
                    title: "Кері байланыс",
                    text: "Не жақсы болды, нені жақсартуға болады. Атауы осыдан.",
                  },
                ].map((item) => (
                  <article key={item.title}>
                    <div
                      style={{
                        width: 42,
                        height: 42,
                        borderRadius: 12,
                        background: "rgba(99,102,241,0.15)",
                        display: "grid",
                        placeItems: "center",
                        fontSize: 20,
                        flexShrink: 0,
                      }}
                    >
                      {item.n}
                    </div>
                    <div>
                      <strong style={{ color: "white", fontSize: 15 }}>
                        {item.title}
                      </strong>
                      <p
                        className="small muted"
                        style={{ color: "rgba(255,255,255,0.4)" }}
                      >
                        {item.text}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </article>
          </div>

          {/* CTA Banner */}
          <div className="cta">
            <div>
              <h2 style={{ color: "white" }}>Алғашқы сабақты жоспарла</h2>
              <p
                style={{
                  margin: "8px 0 0",
                  color: "rgba(255,255,255,0.6)",
                  maxWidth: 480,
                  lineHeight: 1.6,
                }}
              >
                Кірер алдында қауіпсіздік үшін жылдам верификация бар.
                Жүйеге тіркеліп, бірден сабақ алмасуды бастаңыз.
              </p>
            </div>
            <Link
              className="btn"
              href="/signup"
              style={{
                background: "linear-gradient(135deg, #ff6200, #ff3600)",
                color: "white",
                padding: "16px 36px",
                fontSize: 16,
                fontWeight: 700,
                whiteSpace: "nowrap",
                borderRadius: 999,
                boxShadow: "0 0 36px rgba(255, 75, 0, 0.55)",
                border: "1px solid rgba(255, 120, 0, 0.4)",
              }}
            >
              Бастау →
            </Link>
          </div>
        </section>
      </main>

      {/* ─── FOOTER ─── */}
      <footer className="wrap footer">
        <span className="logo">
          <Mark />
          skillback
        </span>
        <nav>
          <Link href="/about">Платформа туралы</Link>
          <Link href="/rules">Қауымдастық ережелері</Link>
          <Link href="/help">Көмек</Link>
        </nav>
        <span style={{ color: "rgba(255,255,255,0.25)", fontSize: 13 }}>
          © 2025 Skillback
        </span>
      </footer>
    </div>
  );
}
