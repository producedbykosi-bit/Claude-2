import Link from "next/link";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Get started and explore.",
    features: [
      "1 project",
      "Basic dashboard",
      "Community support",
    ],
    cta: "Get started",
    href: "/signup",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$19",
    period: "per month",
    description: "Everything you need to grow.",
    features: [
      "Unlimited projects",
      "Priority support",
      "Advanced analytics",
      "Custom domain",
      "API access",
    ],
    cta: "Start free trial",
    href: "/signup",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For teams with specific needs.",
    features: [
      "Everything in Pro",
      "SSO / SAML",
      "SLA guarantee",
      "Dedicated support",
      "Custom contracts",
    ],
    cta: "Contact us",
    href: "mailto:hello@example.com",
    highlight: false,
  },
];

export default function PricingPage() {
  return (
    <div style={{ padding: "80px 24px", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 60 }}>
        <h1 style={{ fontSize: "2.5rem", fontWeight: 800, marginBottom: 16 }}>
          Simple, transparent pricing
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: "1.1rem" }}>
          No hidden fees. Cancel anytime.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 24,
          alignItems: "stretch",
        }}
      >
        {plans.map((plan) => (
          <div
            key={plan.name}
            className="card"
            style={{
              border: plan.highlight
                ? "1px solid var(--accent)"
                : "1px solid var(--border)",
              position: "relative",
            }}
          >
            {plan.highlight && (
              <div
                style={{
                  position: "absolute",
                  top: -12,
                  left: "50%",
                  transform: "translateX(-50%)",
                  background: "var(--accent)",
                  color: "#fff",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  padding: "3px 14px",
                  borderRadius: 999,
                  whiteSpace: "nowrap",
                }}
              >
                Most Popular
              </div>
            )}

            <div style={{ marginBottom: 24 }}>
              <p style={{ color: "var(--text-muted)", fontWeight: 600, marginBottom: 8 }}>
                {plan.name}
              </p>
              <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                <span style={{ fontSize: "2.5rem", fontWeight: 800 }}>{plan.price}</span>
                {plan.period && (
                  <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                    /{plan.period}
                  </span>
                )}
              </div>
              <p style={{ color: "var(--text-muted)", marginTop: 8, fontSize: "0.9rem" }}>
                {plan.description}
              </p>
            </div>

            <ul style={{ listStyle: "none", marginBottom: 32 }}>
              {plan.features.map((f) => (
                <li
                  key={f}
                  style={{
                    padding: "8px 0",
                    borderBottom: "1px solid var(--border)",
                    fontSize: "0.95rem",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <span style={{ color: "var(--success)" }}>✓</span>
                  {f}
                </li>
              ))}
            </ul>

            <Link
              href={plan.href}
              className={`btn btn-lg ${plan.highlight ? "btn-primary" : "btn-outline"}`}
              style={{ width: "100%" }}
            >
              {plan.cta}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
