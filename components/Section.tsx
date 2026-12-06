export function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 py-6">
      {eyebrow && (
        <div className="font-mono text-xs uppercase tracking-widest text-[var(--color-brand)]">
          {eyebrow}
        </div>
      )}
      <h2 className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function TechStack({ stack }: { stack: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {stack.map((t) => (
        <li
          key={t}
          className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]/60 px-3 py-1.5 font-mono text-sm text-[var(--color-fg)]"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}
