import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllSlugs, getProject } from "@/data/projects";
import { StatusBadge } from "@/components/StatusBadge";
import { Section, TechStack } from "@/components/Section";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { BenchmarkTable } from "@/components/BenchmarkTable";

type Params = { slug: string };

// Statically pre-render every case study at build time.
export function generateStaticParams(): Params[] {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.tagline,
    openGraph: { title: project.title, description: project.tagline },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <article className="py-12">
      {/* Breadcrumb + header */}
      <Link
        href="/#projects"
        className="font-mono text-sm text-[var(--color-muted)] hover:text-[var(--color-fg)]"
      >
        ← All case studies
      </Link>

      <header className="mt-6 border-b border-[var(--color-border)] pb-8">
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={project.status} />
          <span className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-xs text-[var(--color-muted)]">
            {project.category}
          </span>
          <span className="font-mono text-xs text-[var(--color-muted)]">
            Updated {project.updatedAt}
          </span>
        </div>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-[var(--color-muted)]">
          {project.tagline}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-[var(--color-border)] px-4 py-2 text-sm font-medium transition-colors hover:border-[var(--color-brand)]/50 hover:text-[var(--color-brand)]"
            >
              GitHub Repo ↗
            </a>
          )}
          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-[var(--color-brand)] px-4 py-2 text-sm font-semibold text-black transition-transform hover:-translate-y-0.5"
            >
              Live Demo ↗
            </a>
          ) : (
            <span className="rounded-lg border border-dashed border-[var(--color-border)] px-4 py-2 text-sm text-[var(--color-muted)]">
              Live demo — {project.status === "Deployed" ? "linking soon" : "in progress"}
            </span>
          )}
        </div>
      </header>

      {/* Problem & ROI */}
      <Section eyebrow="01" title="Problem &amp; Business ROI">
        <p className="max-w-2xl leading-relaxed text-[var(--color-muted)]">
          {project.problem}
        </p>
        <ul className="mt-5 space-y-2">
          {project.businessRoi.map((r) => (
            <li key={r} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-brand)]" />
              <span className="text-[var(--color-fg)]">{r}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Architecture */}
      <Section eyebrow="02" title="System Architecture">
        <ArchitectureDiagram architecture={project.architecture} />
      </Section>

      {/* Tech stack */}
      <Section eyebrow="03" title="Tech Stack">
        <TechStack stack={project.techStack} />
      </Section>

      {/* Benchmarks */}
      <Section eyebrow="04" title="Eval &amp; Cost Benchmarks">
        <BenchmarkTable benchmarks={project.benchmarks} />
        <p className="mt-4 text-xs text-[var(--color-muted)]">
          Latency, faithfulness, and model-routing savings are the headline
          metrics; projects add domain-specific metrics where relevant.
        </p>
      </Section>

      {/* Links footer */}
      <Section eyebrow="05" title="Live Demo &amp; Repo">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <LinkCard
            title="GitHub Repository"
            desc="Source, README, and reproducible benchmarks."
            href={project.githubUrl}
            cta="View repo ↗"
          />
          <LinkCard
            title="Live Demo"
            desc={
              project.demoUrl
                ? "Try the deployed system."
                : "Shipping once the system reaches Deployed."
            }
            href={project.demoUrl}
            cta={project.demoUrl ? "Open demo ↗" : "Coming soon"}
          />
        </div>
      </Section>
    </article>
  );
}

function LinkCard({
  title,
  desc,
  href,
  cta,
}: {
  title: string;
  desc: string;
  href?: string;
  cta: string;
}) {
  const body = (
    <div
      className={`flex h-full flex-col rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/60 p-5 ${
        href ? "transition-colors hover:border-[var(--color-brand)]/40" : "opacity-70"
      }`}
    >
      <div className="font-medium text-[var(--color-fg)]">{title}</div>
      <p className="mt-1 flex-1 text-sm text-[var(--color-muted)]">{desc}</p>
      <span className="mt-4 text-sm font-medium text-[var(--color-brand)]">{cta}</span>
    </div>
  );

  if (!href) return body;
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {body}
    </a>
  );
}
