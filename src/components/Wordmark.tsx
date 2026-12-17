type WordmarkProps = {
  href: string;
  /** Accessible name; the visual dot is decorative. */
  label: string;
};

export function Wordmark({ href, label }: WordmarkProps) {
  return (
    <a className="wordmark" href={href} aria-label={label}>
      Dagna <span>Holdbrook</span>
      <i aria-hidden="true" />
    </a>
  );
}
