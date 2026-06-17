import Link from "next/link";

export default function HomePage() {
  return (
    <div style={{ minHeight: "100vh" }}>
      {/* Hero */}
      <section
        style={{
          padding: "120px 24px 80px",
          textAlign: "center",
          maxWidth: 760,
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "inline-block",
            background: "rgba(99,102,241,0.15)",
            color: "var(--accent)",
            border: "1px solid rgba(99,102,241,0.3)",
            borderRadius: 999,
            padding: "4px 16px",
            fontSize: "0.8rem",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: 24,
          }}
        >
          Starter Kit
        </div>
        <h1
          style={{
            fontSize: "clamp(2.5rem, 6vw, 4rem)",
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: 24,
          }}
        >
          Ship your SaaS{" "}
          <span style={{ color: "var(--accent)" }}>in days, not months</span>
        </h1>
        <p
          style={{
            fontSize: "1.2rem",
            color: "var(--text-muted)",
            marginBottom: 40,
            lineHeight: 1.7,
          }}
        >
          A production-ready foundation with auth, billing, and a dashboard —
          so you can focus on the features that matter.
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/signup" className="btn btn-primary btn-lg">
            Get started free
          </Link>
          <Link href="/pricing" className="btn btn-outline btn-lg">
            View pricing
          </Link>
        </div>
      </section>

      {/* Feature grid */}
      <section
        style={{
          padding: "60px 24px",
          maxWidth: 1100,
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 20,
          }}
        >
          {features.map((f) => (
            <div key={f.title} className="card">
              <div style={{ fontSize: "1.8rem", marginBottom: 12 }}>{f.icon}</div>
              <h3 style={{ fontWeight: 700, marginBottom: 8 }}>{f.title}</h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          padding: "80px 24px",
          textAlign: "center",
          maxWidth: 600,
          margin: "0 auto",
        }}
      >
        <h2 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: 16 }}>
          Ready to build?
        </h2>
        <p style={{ color: "var(--text-muted)", marginBottom: 32 }}>
          Everything you need is already wired up. Just clone and go.
        </p>
        <Link href="/signup" className="btn btn-primary btn-lg">
          Start building today
        </Link>
      </section>
    </div>
  );
}

const features = [
  {
    icon: "🔐",
    title: "Auth out of the box",
    description:
      "Email/password and Google login powered by Supabase. Sessions handled automatically.",
  },
  {
    icon: "💳",
    title: "Stripe billing ready",
    description:
      "Checkout, customer portal, and webhook handling pre-wired. Just add your products.",
  },
  {
    icon: "🚀",
    title: "Deploy in one click",
    description:
      "Vercel-ready config with auto-deploy from GitHub. Push code, get a live URL.",
  },
  {
    icon: "🛡️",
    title: "Protected routes",
    description:
      "Middleware guards your dashboard automatically. Unauthenticated users are redirected.",
  },
  {
    icon: "🗄️",
    title: "Database included",
    description:
      "Supabase Postgres with profiles, subscriptions, and Row Level Security policies.",
  },
  {
    icon: "📱",
    title: "Clean UI",
    description:
      "A minimal dark design system you can replace or extend for any product.",
  },
];
