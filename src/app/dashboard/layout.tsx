import Link from "next/link";
import { getAccount } from "@/lib/account";
import AppNav from "@/components/AppNav";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, plan } = await getAccount();

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-6xl overflow-x-hidden">
      <aside className="hidden w-56 shrink-0 flex-col justify-between border-r border-border p-4 sm:flex">
        <div>
          <Link
            href="/dashboard"
            prefetch={false}
            className="mb-6 block font-mono text-base font-bold"
          >
            <span className="text-accent">~/</span>bountydesk
          </Link>
          <AppNav plan={plan} />
        </div>
        <div className="border-t border-border pt-3">
          <p className="truncate px-3 text-xs text-muted" title={user.email ?? ""}>
            {user.email}
          </p>
          <form action="/auth/signout" method="post">
            <button className="mt-2 w-full rounded-lg px-3 py-2 text-left text-sm text-muted hover:text-foreground">
              Sign out
            </button>
          </form>
        </div>
      </aside>

      <main className="min-w-0 max-w-full flex-1 overflow-x-hidden px-4 py-5 sm:px-8 sm:py-6">
        {/* Mobile top bar */}
        <div className="mb-3 flex items-center justify-between sm:hidden">
          <Link href="/dashboard" prefetch={false} className="font-mono font-bold">
            <span className="text-accent">~/</span>bountydesk
          </Link>
          <div className="flex items-center gap-3">
            <span
              className={`inline-block rounded-full border px-2 py-0.5 text-[10px] ${
                plan === "pro"
                  ? "border-accent/40 bg-accent/10 text-accent"
                  : "border-border text-muted"
              }`}
            >
              {plan === "pro" ? "PRO" : "FREE"}
            </span>
            <form action="/auth/signout" method="post">
              <button className="py-1 text-sm text-muted">Sign out</button>
            </form>
          </div>
        </div>
        <AppNav plan={plan} variant="mobile" />
        {children}
      </main>
    </div>
  );
}
