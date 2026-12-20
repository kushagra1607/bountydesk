import Link from "next/link";

// Shared footer. Links the legal/pricing pages Paddle requires the site to
// surface, and names Paddle as the Merchant of Record (required disclosure).
export default function SiteFooter() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 text-center text-sm text-muted">
        <a
          href="https://www.producthunt.com/products/bountydesk?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-bountydesk"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block transition hover:opacity-90"
          aria-label="BountyDesk on Product Hunt"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="BountyDesk - Track every bug bounty submission in one place | Product Hunt"
            src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1169924&theme=dark&t=1781254699316"
            width={200}
            height={43}
            loading="lazy"
            decoding="async"
          />
        </a>
        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <Link href="/pricing" prefetch={false} className="hover:text-accent">
            Pricing
          </Link>
          <Link href="/security" prefetch={false} className="hover:text-accent">
            Security
          </Link>
          <Link href="/terms" prefetch={false} className="hover:text-accent">
            Terms of Service
          </Link>
          <Link href="/privacy" prefetch={false} className="hover:text-accent">
            Privacy Policy
          </Link>
          <Link href="/refund" prefetch={false} className="hover:text-accent">
            Refund Policy
          </Link>
        </nav>
        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs">
          <a
            href="https://github.com/kushagra1607/bountydesk"
            target="_blank"
            rel="noreferrer"
            className="hover:text-accent"
          >
            GitHub
          </a>
          <a
            href="https://x.com/bountydesk"
            target="_blank"
            rel="noreferrer"
            className="hover:text-accent"
          >
            X / Twitter
          </a>
          <a
            href="https://www.youtube.com/@bountydesk"
            target="_blank"
            rel="noreferrer"
            className="hover:text-accent"
          >
            YouTube
          </a>
          <a
            href="https://dev.to/bountydesk"
            target="_blank"
            rel="noreferrer"
            className="hover:text-accent"
          >
            dev.to
          </a>
        </nav>
        <p>
          © {new Date().getFullYear()} BountyDesk — track more, write less, get
          paid faster.
        </p>
        <p className="text-xs">
          Payments are processed by Paddle.com Market Ltd, our authorized
          reseller and Merchant of Record.
        </p>
      </div>
    </footer>
  );
}
