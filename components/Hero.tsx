import Link from "next/link";
import { statusCounts, projects } from "@/data/projects";

const pillars = [
  { label: "RAG", desc: "Hybrid retrieval, reranking, citations" },
  { label: "Agents", desc: "Orchestrator-worker, MCP tools" },
  { label: "LLMOps", desc: "Routing, caching, cost controls" },
  { label: "Evals", desc: "Faithfulness gates in CI" },
];

export function Hero() {
  const counts = statusCounts();

  return (
    <section className="relative pt-16 pb-14 sm:pt-24 sm:pb-20">
      <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white/5 px-3 py-1 text-xs text-[var(--color-muted)]">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-brand)]" />
        Available for AI systems engineering work
      </div>

      <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
        I build <span className="text-gradient">production AI systems</span> that
        hold up under real traffic.
      </h1>

      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--color-muted)]">
        Production AI Systems Engineer specialising in{" "}
        <strong className="font-medium text-[var(--color-fg)]">RAG</strong>,{" "}
        <strong className="font-medium text-[var(--color-fg)]">agents</strong>,{" "}
        <strong className="font-medium text-[var(--color-fg)]">LLMOps</strong>, and{" "}
        <strong className="font-medium text-[var(--color-fg)]">evals</strong>. I ship
        systems with measured latency, faithfulness, and cost — not demos that fall over
        past the happy path.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link
          href="/#roadmap"
          className="rounded-lg bg-[var(--color-brand)] px-5 py-2.5 text-sm font-semibold text-black transition-transform hover:-translate-y-0.5"
        >
          View the roadmap
        </Link>
        <Link
          href="/#projects"
          className="rounded-lg border border-[var(--color-border)] px-5 py-2.5 text-sm font-medium text-[var(--color-fg)] transition-colors hover:border-[var(--color-brand)]/50"
        >
          Case studies
        </Link>
      </div>

      {/* Pillars */}
      <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {pillars.map((p) => (
          <div
            key={p.label}
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/60 p-4"
          >
            <div className="font-mono text-sm font-semibold text-[var(--color-brand)]">
              {p.label}
            </div>
            <div className="mt-1 text-xs leading-relaxed text-[var(--color-muted)]">
              {p.desc}
            </div>
          </div>
        ))}
      </div>

      {/* Live roadmap counts */}
      <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm text-[var(--color-muted)]">
        <div className="flex items-baseline gap-2">
          <dt className="font-mono text-xl font-semibold text-[var(--color-fg)]">
            {projects.length}
          </dt>
          <dd>systems on the roadmap</dd>
        </div>
        <div className="flex items-baseline gap-2">
          <dt className="font-mono text-xl font-semibold text-amber-300">
            {counts.Building}
          </dt>
          <dd>building</dd>
        </div>
        <div className="flex items-baseline gap-2">
          <dt className="font-mono text-xl font-semibold text-emerald-300">
            {counts.Deployed}
          </dt>
          <dd>deployed</dd>
        </div>
      </dl>
    </section>
  );
}
