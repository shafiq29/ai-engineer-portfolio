import type { MDXComponents } from "mdx/types";

/**
 * Styling for MDX-rendered content in /notes. Passed to <MDXRemote />.
 * Tailwind v4 has no `prose` plugin by default, so elements are styled
 * explicitly here to keep the build dependency-light.
 */
export const mdxComponents: MDXComponents = {
  h1: (props) => (
    <h1 className="mt-10 text-2xl font-semibold tracking-tight" {...props} />
  ),
  h2: (props) => (
    <h2 className="mt-8 text-xl font-semibold tracking-tight" {...props} />
  ),
  h3: (props) => <h3 className="mt-6 text-lg font-semibold" {...props} />,
  p: (props) => (
    <p className="mt-4 leading-relaxed text-[var(--color-muted)]" {...props} />
  ),
  a: (props) => (
    <a
      className="text-[var(--color-brand)] underline underline-offset-2 hover:opacity-80"
      target={props.href?.startsWith("http") ? "_blank" : undefined}
      rel={props.href?.startsWith("http") ? "noreferrer" : undefined}
      {...props}
    />
  ),
  ul: (props) => (
    <ul className="mt-4 list-disc space-y-1.5 pl-6 text-[var(--color-muted)]" {...props} />
  ),
  ol: (props) => (
    <ol className="mt-4 list-decimal space-y-1.5 pl-6 text-[var(--color-muted)]" {...props} />
  ),
  li: (props) => <li className="leading-relaxed" {...props} />,
  blockquote: (props) => (
    <blockquote
      className="mt-5 border-l-2 border-[var(--color-brand)]/50 pl-4 italic text-[var(--color-muted)]"
      {...props}
    />
  ),
  code: (props) => (
    <code
      className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.85em] text-[var(--color-fg)]"
      {...props}
    />
  ),
  pre: (props) => (
    <pre
      className="mt-5 overflow-x-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 font-mono text-sm"
      {...props}
    />
  ),
  hr: () => <hr className="my-8 border-[var(--color-border)]" />,
  strong: (props) => <strong className="font-semibold text-[var(--color-fg)]" {...props} />,
};
