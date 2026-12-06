import Link from "next/link";

const links = [
  { href: "/#roadmap", label: "Roadmap" },
  { href: "/#projects", label: "Projects" },
  { href: "/notes", label: "Notes" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] glass">
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="group flex items-center gap-2 font-mono text-sm font-semibold">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-[var(--color-brand-dim)] text-[var(--color-brand)] ring-1 ring-[var(--color-brand)]/30">
            ⌘
          </span>
          <span className="tracking-tight">ai.systems</span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-md px-3 py-1.5 text-sm text-[var(--color-muted)] transition-colors hover:bg-white/5 hover:text-[var(--color-fg)]"
            >
              {l.label}
            </Link>
          ))}
          <a
            href="https://github.com/your-handle"
            target="_blank"
            rel="noreferrer"
            className="ml-1 rounded-md border border-[var(--color-border)] px-3 py-1.5 text-sm font-medium text-[var(--color-fg)] transition-colors hover:border-[var(--color-brand)]/50 hover:text-[var(--color-brand)]"
          >
            GitHub
          </a>
        </div>
      </nav>
    </header>
  );
}
