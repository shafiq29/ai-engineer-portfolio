import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const NOTES_DIR = path.join(process.cwd(), "content", "notes");

export interface NoteMeta {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  summary: string;
  tags: string[];
}

export interface Note extends NoteMeta {
  content: string; // raw MDX body
}

function readAll(): Note[] {
  if (!fs.existsSync(NOTES_DIR)) return [];

  return fs
    .readdirSync(NOTES_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
    .map((file) => {
      const slug = file.replace(/\.mdx?$/, "");
      const raw = fs.readFileSync(path.join(NOTES_DIR, file), "utf8");
      const { data, content } = matter(raw);
      return {
        slug,
        title: (data.title as string) ?? slug,
        date: (data.date as string) ?? "",
        summary: (data.summary as string) ?? "",
        tags: (data.tags as string[]) ?? [],
        content,
      } satisfies Note;
    });
}

function byDateDesc(a: NoteMeta, b: NoteMeta) {
  return b.date.localeCompare(a.date);
}

export function getAllNotes(): Note[] {
  return readAll().sort(byDateDesc);
}

export function getRecentNotes(limit = 3): NoteMeta[] {
  return getAllNotes().slice(0, limit);
}

export function getNoteSlugs(): string[] {
  return readAll().map((n) => n.slug);
}

export function getNote(slug: string): Note | undefined {
  return readAll().find((n) => n.slug === slug);
}
