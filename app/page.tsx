import Link from "next/link";
import { Hero } from "@/components/Hero";
import { RoadmapTracker } from "@/components/RoadmapTracker";
import { StatusBadge } from "@/components/StatusBadge";
import { sortedProjects } from "@/data/projects";
import { getRecentNotes } from "@/lib/notes";

export default function HomePage() {
  const projects = sortedProjects();
  const notes = getRecentNotes(3);

  return (
    <>
      <Hero />
      <RoadmapTracker />

      {/* Project grid */}
      <section id="projects" className="scroll-mt-24 py-14">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Case studies
        </h2>
        <p className="mt-2 max-w-xl text-[var(--color-muted)]">
          Each one documents the problem, architecture, tech stack, and measured
          eval &amp; cost benchmarks.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {projects.map((p) => (
            <Link
              key={p.slug}
              href={`/projects/${p.slug}`}
              className="group flex flex-col rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/60 p-6 transition-colors hover:border-[var(--color-brand)]/40"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-[var(--color-muted)]">
                  {p.category}
                </span>
                <StatusBadge status={p.status} />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[var(--color-fg)] group-hover:text-[var(--color-brand)]">
                {p.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-muted)]">
                {p.summary}
              </p>
              <div className="mt-5 flex items-center gap-4 text-xs text-[var(--color-muted)]">
                <span className="font-mono text-[var(--color-fg)]">
                  {p.benchmarks.faithfulness.value}
                </span>
                faithfulness
                <span className="font-mono text-[var(--color-fg)]">
                  {p.benchmarks.modelRoutingSavings.value}
                </span>
                cost
                <span className="ml-auto text-[var(--color-brand)]">Read →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Recent notes */}
      {notes.length > 0 && (
        <section className="py-14">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Build logs
            </h2>
            <Link
              href="/notes"
              className="text-sm font-medium text-[var(--color-brand)] hover:underline"
            >
              All notes →
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {notes.map((n) => (
              <Link
                key={n.slug}
                href={`/notes/${n.slug}`}
                className="group rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/60 p-5 transition-colors hover:border-[var(--color-brand)]/40"
              >
                <time className="font-mono text-xs text-[var(--color-muted)]">
                  {n.date}
                </time>
                <h3 className="mt-2 font-medium text-[var(--color-fg)] group-hover:text-[var(--color-brand)]">
                  {n.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-sm text-[var(--color-muted)]">
                  {n.summary}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
