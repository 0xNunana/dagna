const items = [
  { label: "Currently pursuing", value: "MA, Brands & Communications Management" },
  { label: "Experience across", value: "Culture, projects & customer experience" },
  { label: "Grounded in", value: "Theatre Arts & Political Science" },
] as const;

export function CredBand() {
  return (
    <section className="cred-band" aria-label="Professional background">
      <dl className="page cred-inner">
        {items.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
