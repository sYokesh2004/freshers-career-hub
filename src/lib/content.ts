import { promises as fs } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkHtml from "remark-html";

export type ContentCollection = "jobs" | "companies" | "careers";

export interface ContentEntry {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  category?: string;
  excerpt: string;
  html: string;
}

const contentRoot = path.join(process.cwd(), "content");

function collectionPath(collection: ContentCollection) {
  return path.join(contentRoot, collection);
}

export async function getContentSlugs(collection: ContentCollection) {
  const directory = collectionPath(collection);
  const files = await fs.readdir(directory);
  return files.filter((file) => file.endsWith(".md")).map((file) => file.replace(/\.md$/, ""));
}

export async function getContentEntry(
  collection: ContentCollection,
  slug: string,
): Promise<ContentEntry> {
  const fullPath = path.join(collectionPath(collection), `${slug}.md`);
  const fileContents = await fs.readFile(fullPath, "utf8");
  const { data, content } = matter(fileContents);
  const rendered = await remark().use(remarkGfm).use(remarkHtml).process(content);

  return {
    slug,
    title: String(data.title ?? slug.replace(/-/g, " ")),
    description: String(data.description ?? ""),
    publishedAt: String(data.publishedAt ?? new Date().toISOString()),
    updatedAt: data.updatedAt ? String(data.updatedAt) : undefined,
    category: data.category ? String(data.category) : undefined,
    excerpt: String(data.excerpt ?? data.description ?? ""),
    html: rendered.toString(),
  };
}

export async function getContentEntries(collection: ContentCollection) {
  const slugs = await getContentSlugs(collection);
  const entries = await Promise.all(slugs.map((slug) => getContentEntry(collection, slug)));
  return entries.sort(
    (left, right) =>
      new Date(right.publishedAt).getTime() - new Date(left.publishedAt).getTime(),
  );
}

export function readTimeFromHtml(html: string) {
  const words = html.replace(/<[^>]+>/g, " ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.ceil(words / 200));
}