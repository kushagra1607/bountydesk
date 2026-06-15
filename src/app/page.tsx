import Link from "next/link";
import { PRO_PRICE_USD } from "@/lib/constants";
import SiteFooter from "@/components/SiteFooter";

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="font-mono text-lg font-bold">
            <span className="text-accent">~/</span>bountydesk
          </span>
          <div className="flex items-center gap-3">
            <Link href="/login" className="btn-ghost">
              Log in
            </Link>
            <Link href="/signup" className="btn-primary">
              Get started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <a
          href="https://www.producthunt.com/products/bountydesk?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-bountydesk"
          target="_blank"
          rel="noopener noreferrer"
          className="mb-6 inline-block transition hover:opacity-90"
          aria-label="BountyDesk on Product Hunt — Vercel Day, June 16"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="BountyDesk - Track every bug bounty submission in one place | Product Hunt"
            src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1169924&theme=dark&t=1781254699316"
            width={250}
            height={54}
          />
        </a>
        <p className="mb-4 inline-block rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
          Built by hunters, for hunters
        </p>
        <h1 className="mx-auto max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
          Stop tracking bounties in a{" "}
          <span className="text-accent">messy spreadsheet</span>.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">
          BountyDesk is the workspace for bug bounty hunters: track every
          submission, status, and payout — and generate clean reports that
          triagers actually accept.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/signup" className="btn-primary px-6 py-3 text-base">
            Start free — no card
          </Link>
          <a
            href="https://youtu.be/p2BVkvgNtVU"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost px-6 py-3 text-base"
          >
            ▶ Watch 90s demo
          </a>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted">
          <a
            href="https://github.com/kushagra1607/bountydesk"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent"
          >
            ★ Open source (AGPL-3.0)
          </a>
          <span>🔒 Row-level secured — your data is yours</span>
          <span>💳 Free forever tier — no card required</span>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto grid max-w-6xl gap-4 px-6 pb-20 sm:grid-cols-3">
        {[
          {
            t: "Submission pipeline",
            d: "Every report from Draft → Submitted → Triaged → Paid. Never lose track of a dupe or a follow-up again.",
          },
          {
            t: "Earnings dashboard",
            d: "Total payouts, monthly trend, hit-rate, top programs and your most profitable vuln classes — at a glance.",
          },
          {
            t: "Report builder",
            d: "A battle-tested template (summary, repro, impact, PoC, fix) → one-click clean Markdown ready to paste.",
          },
        ].map((f) => (
          <div key={f.t} className="card p-6">
            <h3 className="font-semibold text-accent">{f.t}</h3>
            <p className="mt-2 text-sm text-muted">{f.d}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-4xl px-6 pb-24">
        <h2 className="mb-8 text-center text-2xl font-bold">Simple pricing</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="card p-7">
            <h3 className="text-lg font-semibold">Free</h3>
            <p className="mt-1 text-3xl font-bold">
              $0<span className="text-base font-normal text-muted">/mo</span>
            </p>
            <ul className="mt-5 space-y-2 text-sm text-muted">
              <li>✓ Up to 15 submissions</li>
              <li>✓ Up to 5 programs</li>
              <li>✓ Earnings dashboard</li>
              <li>✓ Report builder (copy)</li>
            </ul>
            <Link href="/signup" className="btn-ghost mt-6 block text-center">
              Start free
            </Link>
          </div>
          <div className="card border-accent/40 p-7">
            <h3 className="text-lg font-semibold text-accent">Pro</h3>
            <p className="mt-1 text-3xl font-bold">
              ${PRO_PRICE_USD}
              <span className="text-base font-normal text-muted">/mo</span>
            </p>
            <ul className="mt-5 space-y-2 text-sm text-muted">
              <li>✓ Unlimited submissions & programs</li>
              <li>✓ Markdown report export (.md)</li>
              <li>✓ Full analytics history</li>
              <li>✓ Priority on new features</li>
            </ul>
            <Link href="/signup" className="btn-primary mt-6 block text-center">
              Go Pro
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ — handle the objections a hunter has before signing up */}
      <section className="mx-auto max-w-3xl px-6 pb-20">
        <h2 className="mb-8 text-center text-2xl font-bold">Questions hunters ask</h2>
        <div className="space-y-4">
          {[
            {
              q: "Why not just use a spreadsheet?",
              a: "Spreadsheets work until ~50 reports, then they break: no status pipeline, no per-program payout math, no report templates, and you rebuild formulas every time. BountyDesk is purpose-built for the hunt.",
            },
            {
              q: "Is my vulnerability data safe?",
              a: "Every row is protected by Postgres Row-Level Security — enforced at the database, not just the UI — so you can only ever read or write your own data. The code is open source, so you can verify exactly how it works.",
            },
            {
              q: "Is the free tier actually free?",
              a: "Yes. 15 submissions, 5 programs, the full earnings dashboard and report builder — no card, no trial clock. Upgrade to Pro ($7/mo) only when you outgrow it.",
            },
            {
              q: "Which platforms does it cover?",
              a: "HackerOne, Bugcrowd, Intigriti, YesWeHack, Synack, and any private or direct program — all in one dashboard.",
            },
            {
              q: "Can I self-host it?",
              a: "Yes — it's open source under AGPL-3.0. Run your own instance, or use the hosted version and skip the setup.",
            },
          ].map((item) => (
            <details key={item.q} className="card p-5">
              <summary className="cursor-pointer font-semibold">{item.q}</summary>
              <p className="mt-3 text-sm text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="mx-auto max-w-4xl px-6 pb-24 text-center">
        <div className="card border-accent/40 p-10">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Stop losing track of your bounties.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            Set up your first program in under a minute. Free forever tier — no
            card required.
          </p>
          <Link
            href="/signup"
            className="btn-primary mt-7 inline-block px-8 py-3 text-base"
          >
            Start free
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
