import type { ProjectStatus } from "@/data/projects";

const styles: Record<ProjectStatus, { dot: string; text: string; ring: string }> = {
  Queued: {
    dot: "bg-slate-400",
    text: "text-slate-300",
    ring: "ring-slate-400/20 bg-slate-400/5",
  },
  Building: {
    dot: "bg-amber-400 animate-pulse",
    text: "text-amber-300",
    ring: "ring-amber-400/25 bg-amber-400/5",
  },
  Deployed: {
    dot: "bg-emerald-400",
    text: "text-emerald-300",
    ring: "ring-emerald-400/25 bg-emerald-400/5",
  },
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const s = styles[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ${s.ring} ${s.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {status}
    </span>
  );
}
