import type { Benchmark, ProjectBenchmarks } from "@/data/projects";

function deltaClass(delta?: Benchmark["delta"]) {
  if (delta === "up") return "text-emerald-300";
  if (delta === "down") return "text-sky-300";
  return "text-[var(--color-muted)]";
}

function BenchmarkCard({ b }: { b: Benchmark }) {
  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/60 p-4">
      <div className="text-xs uppercase tracking-wide text-[var(--color-muted)]">
        {b.label}
      </div>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="font-mono text-2xl font-semibold text-[var(--color-fg)]">
          {b.value}
        </span>
        {b.delta && typeof b.delta === "string" && b.delta !== "up" && b.delta !== "down" && (
          <span className={`font-mono text-sm ${deltaClass(b.delta)}`}>{b.delta}</span>
        )}
      </div>
      {b.baseline && (
        <div className={`mt-1 font-mono text-xs ${deltaClass(b.delta)}`}>
          {b.baseline}
        </div>
      )}
      {b.note && (
        <p className="mt-2 text-xs leading-relaxed text-[var(--color-muted)]">{b.note}</p>
      )}
    </div>
  );
}

export function BenchmarkTable({ benchmarks }: { benchmarks: ProjectBenchmarks }) {
  const core: Benchmark[] = [
    benchmarks.latency,
    benchmarks.faithfulness,
    benchmarks.modelRoutingSavings,
    ...(benchmarks.extra ?? []),
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {core.map((b) => (
        <BenchmarkCard key={b.label} b={b} />
      ))}
    </div>
  );
}
