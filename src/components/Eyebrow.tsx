export function Eyebrow({
  children,
  dot = true,
}: {
  children: React.ReactNode;
  dot?: boolean;
}) {
  return (
    <p className="eyebrow">
      {dot ? <span className="dot" aria-hidden="true" /> : null}
      {children}
    </p>
  );
}
