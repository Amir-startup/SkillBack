import Link from "next/link";
import { categories, mentors, sessions, steps } from "@/lib/data";
import LandingNav from "@/components/LandingNav";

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

export default function HomePage() {
  const loop = [...categories, ...categories];

  return (
    <div className="landing-body">
      {/* ─── NAV ─── */}
      <LandingNav />

      <main style={{ position: "relative", zIndex: 1 }}>
        {/* ─── HERO ─── */}
        <section className="wrap hero">
          <div>
            {/* Badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 20,
                padding: "6px 14px",
                borderRadius: 999,
                background: "rgba(99,102,241,0.12)",
                border: "1px solid rgba(99,102,241,0.25)",
                fontSize: 13,
                fontWeight: 650,
                color: "#818cf8",
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#c8f169",
                  boxShadow: "0 0 0 4px rgba(200,241,105,0.25)",
                  display: "inline-block",
                }}
              />
              Ақшасыз білім алмасу
            </div>

            <h1
              style={{
                margin: 0,
                fontSize: "clamp(48px, 6vw, 80px)",
                lineHeight: 0.95,
                letterSpacing: "-0.055em",
                fontWeight: 800,
              }}
            >
              <span className="hero-title">Біреуін үйрет</span>
              <br />
              <span style={{ color: "rgba(255,255,255,0.9)" }}>
                — басқасын үйрен
              </span>
            </h1>

            <p className="lede">
              Skillback әртүрлі нәрсені білетін адамдарды байланыстырады. Өз
              дағдыңды үйрет, уақыт кредиттерін жина да, оларды басқалардан
              сабақ алуға жұмса.
            </p>

            <div className="hero-actions">
              <Link
                className="btn"
                href="/signup"
                style={{
                  background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  color: "white",
                  padding: "14px 28px",
                  fontSize: 16,
                  boxShadow: "0 8px 32px rgba(99,102,241,0.4)",
                }}
              >
                Үйренгім келеді →
              </Link>
              <Link
                className="btn"
                href="/signup"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  color: "rgba(255,255,255,0.8)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  padding: "14px 28px",
                  fontSize: 16,
                }}
              >
                Үйрете аламын
              </Link>
            </div>

            <p className="fine">
              Бір сағат сабақ өткізсең — 1 кредит аласың. Кредитті кез келген
              тәлімгерден бір сағат сабаққа жұмсауға болады.
            </p>

            {/* Stats row */}
            <div
              style={{
                display: "flex",
                gap: 32,
                marginTop: 32,
                paddingTop: 28,
                borderTop: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {[
                { n: "1 200+", label: "тіркелген пайдаланушы" },
                { n: "4 800+", label: "сабақ өткізілді" },
                { n: "98%", label: "қанағаттану" },
              ].map((s) => (
                <div key={s.label}>
                  <div
                    style={{
                      fontSize: 24,
                      fontWeight: 800,
                      color: "white",
                      letterSpacing: "-0.04em",
                    }}
                  >
                    {s.n}
                  </div>
                  <div
                    style={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stage / floating cards */}
          <div className="stage desktop-hero">
            {/* Session toast */}
            <article className="float-card session-toast">
              <div className="pill pill-indigo">Тікелей сабақ · 19:00</div>
              <h3
                style={{
                  margin: "10px 0 4px",
                  color: "white",
                  fontSize: 16,
                  fontWeight: 700,
                }}
              >
                Figma: Auto Layout
              </h3>
              <p
                className="small muted"
                style={{ margin: 0, color: "rgba(255,255,255,0.4)" }}
              >
                Әлия Қ. · сен аласың
              </p>
            </article>

            {/* Match card */}
            <article className="float-card pair">
              <div className="pair-top">
                <span className="pill pill-lime">Жұп табылды</span>
                <span className="pill">Сәйкестік 94%</span>
              </div>
              <div className="people">
                <div className="person">
                  <div
                    className="avatar"
                    style={{ background: "rgba(99,102,241,0.3)", color: "white" }}
                  >
                    ТН
                  </div>
                  <strong style={{ color: "white" }}>Сен</strong>
                  <span
                    className="small"
                    style={{ color: "rgba(255,255,255,0.4)" }}
                  >
                    Үйретесің: Excel
                  </span>
                </div>
                <div className="swap">⇄</div>
                <div
                  className="person"
                  style={{ textAlign: "right", alignItems: "flex-end" }}
                >
                  <div
                    className="avatar"
                    style={{ background: "rgba(139,92,246,0.3)", color: "white" }}
                  >
                    ӘҚ
                  </div>
                  <strong style={{ color: "white" }}>Әлия Қ.</strong>
                  <span
                    className="small"
                    style={{ color: "rgba(255,255,255,0.4)" }}
                  >
                    Үйретеді: Figma
                  </span>
                </div>
              </div>
              <div className="spread">
                <Link className="btn btn-gradient btn-sm" href="/signup">
                  Алмасуды ұсыну
                </Link>
                <span className="pill pill-lime">+1 кредит</span>
              </div>
            </article>

            {/* Credit toast */}
            <article className="float-card credit-toast">
              <strong style={{ color: "white", fontSize: 18 }}>
                12 кредит
              </strong>
              <p
                className="small"
                style={{ margin: "6px 0 0", color: "rgba(255,255,255,0.4)" }}
              >
                1 сағат сабақ = 1 кредит
              </p>
            </article>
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
                background: "rgba(99,102,241,0.1)",
                border: "1px solid rgba(99,102,241,0.2)",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#818cf8",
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
                background: "rgba(139,92,246,0.1)",
                border: "1px solid rgba(139,92,246,0.2)",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#a78bfa",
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
                color: "#6366f1",
              },
              {
                icon: "🎯",
                title: "Жұп іздеу",
                text: "AI алгоритм сенің тізімдеріңді айнадай сәйкес адамдармен байланыстырады.",
                color: "#8b5cf6",
              },
              {
                icon: "📹",
                title: "Онлайн сабақтар",
                text: "Бейнеқоңырау, экранды бөлісу, жазба — ноутбук пен интернет жеткілікті.",
                color: "#a855f7",
              },
              {
                icon: "⭐",
                title: "Кері байланыс",
                text: "Әр сабақтан кейін екі жақ та пікір қалдырады: не жақсы болды, нені жақсартуға болады.",
                color: "#6366f1",
              },
              {
                icon: "🏆",
                title: "Рейтинг жүйесі",
                text: "Ең жақсы тәлімгерлер жоғарыда тұрады. Дұрыс жұп табу оңай.",
                color: "#8b5cf6",
              },
              {
                icon: "🛡️",
                title: "Telegram верификация",
                text: "Telegram бот арқылы жылдам аутентификация — басқа сайттардағыдай.",
                color: "#a855f7",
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
                  <span key={i} style={{ color: "#c8f169", fontSize: 18 }}>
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
                  color: "rgba(255,255,255,0.5)",
                  maxWidth: 480,
                  lineHeight: 1.6,
                }}
              >
                Кірер алдында басқа сайттардағыдай қысқа бот тексеруі бар.
                Жүйеге тіркеліп, бірден сабақ алмасуды бастаңыз.
              </p>
            </div>
            <Link
              className="btn"
              href="/signup"
              style={{
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                color: "white",
                padding: "16px 32px",
                fontSize: 16,
                fontWeight: 700,
                whiteSpace: "nowrap",
                boxShadow: "0 8px 32px rgba(99,102,241,0.4)",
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
