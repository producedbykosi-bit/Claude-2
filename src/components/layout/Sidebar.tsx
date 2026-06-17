"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: "⊞" },
  { label: "Account", href: "/account", icon: "⊙" },
];

export default function Sidebar({ user }: { user: User }) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
  }

  return (
    <aside
      style={{
        width: 240,
        minHeight: "100vh",
        borderRight: "1px solid var(--border)",
        display: "flex",
        flexDirection: "column",
        padding: "24px 16px",
        flexShrink: 0,
      }}
    >
      <Link
        href="/"
        style={{
          fontWeight: 800,
          fontSize: "1.1rem",
          color: "var(--text)",
          letterSpacing: "-0.02em",
          marginBottom: 32,
          display: "block",
          padding: "0 8px",
        }}
      >
        SaaS Kit
      </Link>

      <nav style={{ flex: 1 }}>
        <ul style={{ listStyle: "none" }}>
          {navItems.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <li key={item.href} style={{ marginBottom: 4 }}>
                <Link
                  href={item.href}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "9px 12px",
                    borderRadius: "var(--radius)",
                    fontSize: "0.95rem",
                    fontWeight: active ? 600 : 400,
                    color: active ? "var(--text)" : "var(--text-muted)",
                    background: active ? "var(--bg-card)" : "transparent",
                    transition: "all 0.1s ease",
                  }}
                >
                  <span>{item.icon}</span>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div
        style={{
          borderTop: "1px solid var(--border)",
          paddingTop: 16,
        }}
      >
        <p
          style={{
            fontSize: "0.8rem",
            color: "var(--text-muted)",
            padding: "0 12px",
            marginBottom: 8,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {user.email}
        </p>
        <button
          onClick={handleSignOut}
          className="btn btn-outline btn-sm"
          style={{ width: "100%" }}
        >
          Sign out
        </button>
      </div>
    </aside>
  );
}
