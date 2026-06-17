import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

export default async function AccountPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user!.id)
    .maybeSingle();

  const { data: subscription } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", user!.id)
    .maybeSingle();

  return (
    <div>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: 6 }}>
          Account
        </h1>
        <p style={{ color: "var(--text-muted)" }}>
          Manage your profile and subscription
        </p>
      </div>

      {/* Profile section */}
      <div className="card" style={{ marginBottom: 24 }}>
        <h2 style={{ fontWeight: 700, marginBottom: 20 }}>Profile</h2>
        <div style={{ display: "grid", gap: 12 }}>
          <Row label="Email" value={user?.email ?? "—"} />
          <Row label="Name" value={profile?.full_name ?? "Not set"} />
          <Row label="User ID" value={user?.id ?? "—"} mono />
        </div>
      </div>

      {/* Subscription section */}
      <div className="card">
        <h2 style={{ fontWeight: 700, marginBottom: 20 }}>Subscription</h2>
        {subscription ? (
          <div style={{ display: "grid", gap: 12 }}>
            <Row label="Status" value={subscription.status} />
            <Row
              label="Current period ends"
              value={new Date(subscription.current_period_end).toLocaleDateString()}
            />
            <Row
              label="Cancel at period end"
              value={subscription.cancel_at_period_end ? "Yes" : "No"}
            />
            <div style={{ marginTop: 16 }}>
              <form action="/api/stripe/portal" method="POST">
                <button type="submit" className="btn btn-outline btn-sm">
                  Manage billing
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div>
            <p style={{ color: "var(--text-muted)", marginBottom: 16 }}>
              You are on the free plan.
            </p>
            <Link href="/pricing" className="btn btn-primary btn-sm">
              Upgrade to Pro
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 0",
        borderBottom: "1px solid var(--border)",
        gap: 16,
      }}
    >
      <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{label}</span>
      <span
        style={{
          fontFamily: mono ? "monospace" : "inherit",
          fontSize: mono ? "0.8rem" : "0.95rem",
          wordBreak: "break-all",
          textAlign: "right",
        }}
      >
        {value}
      </span>
    </div>
  );
}
