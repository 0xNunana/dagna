import { navItems } from "@/lib/site";
import { Wordmark } from "./Wordmark";

export function SiteHeader() {
  return (
    <header className="header">
      <div className="header-inner">
        <Wordmark href="#top" label="Dagna Holdbrook, back to top" />
        <nav aria-label="Main">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
            <li>
              <a className="nav-contact" href="#contact">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
