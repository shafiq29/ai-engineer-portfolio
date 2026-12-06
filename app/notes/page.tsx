import Link from "next/link";
import type { Metadata } from "next";
import { getAllNotes } from "@/lib/notes";

export const metadata: Metadata = {
  title: "Build Notes",
  description:
    "Short build-in-public engineering logs on shipping production AI systems.",
};

export default function NotesPage() {
  const notes = getAllNotes();

  return (
    <div className="py-12">
      <header className="border-b border-[var(--color-border)] pb-8">
        <div className="font-mono text-xs uppercase tracking-widest text-[var(--color-brand)]">
          build-in-public
        </div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          Engineering Notes
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-[var(--color-muted)]">
          Short logs from building production AI systems — decisions, benchmarks,
          and things that broke.
        </p>
      </header>

      {notes.length === 0 ? (
        <p className="mt-10 text-[var(--color-muted)]">
          No notes yet. Add an{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-sm">
            .mdx
          </code>{" "}
          file to{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-sm">
            content/notes
          </code>
          .
        </p>
      ) : (
        <ol className="mt-8 divide-y divide-[var(--color-border)]">
          {notes.map((n) => (
            <li key={n.slug}>
              <Link
                href={`/notes/${n.slug}`}
                className="group flex flex-col gap-2 py-6 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <time className="w-28 shrink-0 font-mono text-sm text-[var(--color-muted)]">
                  {n.date}
                </time>
                <div className="min-w-0">
                  <h2 className="text-lg font-semibold text-[var(--color-fg)] group-hover:text-[var(--color-brand)]">
                    {n.title}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--color-muted)]">
                    {n.summary}
                  </p>
                  {n.tags.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {n.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded bg-white/5 px-2 py-0.5 font-mono text-[11px] text-[var(--color-muted)]"
                        >
                          #{t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
