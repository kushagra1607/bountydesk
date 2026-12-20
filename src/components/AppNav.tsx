"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/dashboard", label: "Dashboard", shortLabel: "Dashboard" },
  { href: "/dashboard/submissions", label: "Submissions", shortLabel: "Bugs" },
  { href: "/dashboard/programs", label: "Programs", shortLabel: "Programs" },
  { href: "/dashboard/reports", label: "Report Builder", shortLabel: "Reports" },
  { href: "/dashboard/billing", label: "Billing", shortLabel: "Billing" },
];

export default function AppNav({
  plan,
  variant = "sidebar",
}: {
  plan: "free" | "pro";
  variant?: "sidebar" | "mobile";
}) {
  const pathname = usePathname();

  if (variant === "mobile") {
    return (
      <nav
        aria-label="Mobile dashboard navigation"
        className="mb-4 flex gap-1.5 overflow-x-auto pb-1 sm:hidden"
      >
        {links.map((l) => {
          const active =
            l.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(l.href);
          return (
            <Link
              key={l.href}
              href={l.href}
              prefetch={false}
              className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors active:scale-95 ${
                active
                  ? "border-accent/40 bg-accent/15 text-accent"
                  : "border-border bg-surface text-muted hover:text-foreground"
              }`}
            >
              {l.shortLabel}
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <nav aria-label="Dashboard navigation" className="flex flex-col gap-1">
      {links.map((l) => {
        const active =
          l.href === "/dashboard"
            ? pathname === "/dashboard"
            : pathname.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            prefetch={false}
            className={`rounded-lg px-3 py-2 text-sm transition-colors ${
              active
                ? "bg-surface-2 text-foreground"
                : "text-muted hover:text-foreground"
            }`}
          >
            {l.label}
          </Link>
        );
      })}
      <div className="mt-3 px-3">
        <span
          className={`inline-block rounded-full border px-2 py-0.5 text-[11px] ${
            plan === "pro"
              ? "border-accent/40 bg-accent/10 text-accent"
              : "border-border text-muted"
          }`}
        >
          {plan === "pro" ? "PRO" : "FREE plan"}
        </span>
      </div>
    </nav>
  );
}
