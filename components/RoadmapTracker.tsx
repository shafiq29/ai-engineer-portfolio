"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  projects as allProjects,
  STATUS_ORDER,
  type Project,
  type ProjectStatus,
} from "@/data/projects";
import { StatusBadge } from "@/components/StatusBadge";

type Filter = "All" | ProjectStatus;

const FILTERS: Filter[] = ["All", ...STATUS_ORDER];

export function RoadmapTracker() {
  const [filter, setFilter] = useState<Filter>("All");

  const visible = useMemo(() => {
    const list =
      filter === "All"
        ? allProjects
        : allProjects.filter((p) => p.status === filter);
    return [...list].sort((a, b) => a.order - b.order);
  }, [filter]);

  return (
    <section id="roadmap" className="scroll-mt-24 py-14">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            AI Engineering Roadmap
          </h2>
          <p className="mt-2 max-w-xl text-[var(--color-muted)]">
            A live tracker of what I&apos;m shipping. Each system moves{" "}
            <span className="text-slate-300">Queued</span> →{" "}
            <span className="text-amber-300">Building</span> →{" "}
            <span className="text-emerald-300">Deployed</span>.
          </p>
        </div>

        {/* Filter tabs */}
        <div
          role="tablist"
          aria-label="Filter by status"
          className="inline-flex rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]/60 p-1"
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                filter === f
                  ? "bg-white/10 text-[var(--color-fg)]"
                  : "text-[var(--color-muted)] hover:text-[var(--color-fg)]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <ol className="mt-8 space-y-3">
        {visible.map((p, i) => (
          <RoadmapRow key={p.slug} project={p} index={i} />
        ))}
      </ol>
    </section>
  );
}

function RoadmapRow({ project, index }: { project: Project; index: number }) {
  return (
    <li>
      <div className="group relative flex flex-col gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/60 p-4 transition-colors hover:border-[var(--color-brand)]/40 sm:flex-row sm:items-center sm:gap-5">
        <div className="hidden w-8 shrink-0 font-mono text-sm text-[var(--color-muted)] sm:block">
          {String(index + 1).padStart(2, "0")}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/projects/${project.slug}`}
              className="truncate text-base font-semibold text-[var(--color-fg)] hover:text-[var(--color-brand)]"
            >
              {project.title}
            </Link>
            <span className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[11px] text-[var(--color-muted)]">
              {project.category}
            </span>
          </div>
          <p className="mt-1 line-clamp-1 text-sm text-[var(--color-muted)]">
            {project.tagline}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <StatusBadge status={project.status} />
          <div className="flex items-center gap-1.5">
            {project.githubUrl && (
              <IconLink href={project.githubUrl} label="GitHub repo">
                Repo
              </IconLink>
            )}
            {project.demoUrl && (
              <IconLink href={project.demoUrl} label="Live demo">
                Demo
              </IconLink>
            )}
            <Link
              href={`/projects/${project.slug}`}
              className="rounded-md px-2.5 py-1 text-xs font-medium text-[var(--color-brand)] transition-colors hover:bg-[var(--color-brand)]/10"
            >
              Case study →
            </Link>
          </div>
        </div>
      </div>
    </li>
  );
}

function IconLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="rounded-md border border-[var(--color-border)] px-2.5 py-1 text-xs text-[var(--color-muted)] transition-colors hover:border-[var(--color-brand)]/50 hover:text-[var(--color-fg)]"
    >
      {children}
    </a>
  );
}
