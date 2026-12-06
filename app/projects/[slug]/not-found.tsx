import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-32 text-center">
      <h1 className="text-3xl font-semibold">Case study not found</h1>
      <p className="mt-3 text-[var(--color-muted)]">
        That project doesn&apos;t exist (yet).
      </p>
      <Link
        href="/#projects"
        className="mt-6 inline-block rounded-lg bg-[var(--color-brand)] px-5 py-2.5 text-sm font-semibold text-black"
      >
        Back to case studies
      </Link>
    </div>
  );
}
