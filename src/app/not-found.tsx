import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="page section not-found">
      <p className="eyebrow">
        <span className="dot" aria-hidden="true" />
        404
      </p>
      <h1>
        This page has <em>moved on.</em>
      </h1>
      <p>The page you were looking for doesn’t exist, but the work does.</p>
      <Link className="button primary" href="/">
        Back to the portfolio
      </Link>
    </main>
  );
}
