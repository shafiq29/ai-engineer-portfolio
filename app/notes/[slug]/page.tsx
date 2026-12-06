import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getNote, getNoteSlugs } from "@/lib/notes";
import { mdxComponents } from "@/components/mdx";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getNoteSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) return {};
  return { title: note.title, description: note.summary };
}

export default async function NotePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) notFound();

  return (
    <article className="mx-auto max-w-2xl py-12">
      <Link
        href="/notes"
        className="font-mono text-sm text-[var(--color-muted)] hover:text-[var(--color-fg)]"
      >
        ← All notes
      </Link>

      <header className="mt-6 border-b border-[var(--color-border)] pb-6">
        <time className="font-mono text-sm text-[var(--color-muted)]">{note.date}</time>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">{note.title}</h1>
        {note.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {note.tags.map((t) => (
              <span
                key={t}
                className="rounded bg-white/5 px-2 py-0.5 font-mono text-[11px] text-[var(--color-muted)]"
              >
                #{t}
              </span>
            ))}
          </div>
        )}
      </header>

      <div className="mt-2">
        <MDXRemote source={note.content} components={mdxComponents} />
      </div>
    </article>
  );
}
