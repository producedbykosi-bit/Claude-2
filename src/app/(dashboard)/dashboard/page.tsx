import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: subscription } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", user!.id)
    .eq("status", "active")
    .maybeSingle();

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: 6 }}>
          Dashboard
        </h1>
        <p style={{ color: "var(--text-muted)" }}>
          Welcome back, {user?.email}
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 20,
          marginBottom: 32,
        }}
      >
        <StatCard label="Plan" value={subscription ? "Pro" : "Free"} />
        <StatCard label="Status" value={subscription?.status ?? "—"} />
        <StatCard label="Member since" value={new Date(user!.created_at).toLocaleDateString()} />
      </div>

      <div className="card">
        <h2 style={{ fontWeight: 700, marginBottom: 16 }}>Getting started</h2>
        <ul style={{ listStyle: "none" }}>
          {gettingStarted.map((item) => (
            <li
              key={item.text}
              style={{
                padding: "12px 0",
                borderBottom: "1px solid var(--border)",
                display: "flex",
                alignItems: "center",
                gap: 12,
                fontSize: "0.95rem",
              }}
            >
              <span>{item.done ? "✅" : "⬜"}</span>
              <span style={{ color: item.done ? "var(--text-muted)" : "var(--text)" }}>
                {item.text}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="card">
      <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginBottom: 6 }}>
        {label}
      </p>
      <p style={{ fontSize: "1.4rem", fontWeight: 700, textTransform: "capitalize" }}>
        {value}
      </p>
    </div>
  );
}

const gettingStarted = [
  { text: "Create your account", done: true },
  { text: "Set up your profile", done: false },
  { text: "Choose a plan", done: false },
  { text: "Start building", done: false },
];
