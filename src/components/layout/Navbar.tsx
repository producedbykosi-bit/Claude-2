import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function Navbar() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <nav
      style={{
        borderBottom: "1px solid var(--border)",
        padding: "0 24px",
        height: 60,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        background: "var(--bg)",
        zIndex: 100,
      }}
    >
      <Link
        href="/"
        style={{
          fontWeight: 800,
          fontSize: "1.1rem",
          color: "var(--text)",
          letterSpacing: "-0.02em",
        }}
      >
        SaaS Kit
      </Link>

      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <Link
          href="/pricing"
          style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}
        >
          Pricing
        </Link>

        {user ? (
          <Link href="/dashboard" className="btn btn-primary btn-sm">
            Dashboard
          </Link>
        ) : (
          <div style={{ display: "flex", gap: 10 }}>
            <Link href="/login" className="btn btn-outline btn-sm">
              Sign in
            </Link>
            <Link href="/signup" className="btn btn-primary btn-sm">
              Get started
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
