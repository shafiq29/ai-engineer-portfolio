export function Footer() {
  return (
    <footer className="mx-auto mt-24 w-full max-w-6xl px-5 pb-12 sm:px-8">
      <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--color-border)] pt-8 text-sm text-[var(--color-muted)] sm:flex-row sm:items-center">
        <p>
          Built with Next.js 16 · TypeScript · Tailwind v4 — deployed on Vercel.
        </p>
        <div className="flex items-center gap-4">
          <a className="hover:text-[var(--color-fg)]" href="https://github.com/your-handle" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="hover:text-[var(--color-fg)]" href="https://www.linkedin.com/in/your-handle" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="hover:text-[var(--color-fg)]" href="mailto:you@your-domain.com">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
