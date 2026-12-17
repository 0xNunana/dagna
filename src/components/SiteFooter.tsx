import { site } from "@/lib/site";
import { Wordmark } from "./Wordmark";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="page">
        <Wordmark href="#top" label="Dagna Holdbrook, back to top" />
        <p className="footer-meta">
          © 2026 {site.name} · {site.location.city}, {site.location.country}
        </p>
        <a className="footer-top" href="#top">
          Back to top
        </a>
      </div>
    </footer>
  );
}
