import { notFound } from "next/navigation";
import { SiteShell } from "@/components/site-shell";
import { getContentEntry, getContentSlugs, readTimeFromHtml } from "@/lib/content";

export async function generateStaticParams() {
  const slugs = await getContentSlugs("companies");
  return slugs.map((slug) => ({ slug }));
}

export default async function CompanyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const available = await getContentSlugs("companies");

  if (!available.includes(slug)) {
    notFound();
  }

  const entry = await getContentEntry("companies", slug);
  const readingTime = readTimeFromHtml(entry.html);

  return (
    <SiteShell>
      <article className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-700">Company guide</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          {entry.title}
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-600">{entry.description}</p>
        <p className="mt-4 text-sm text-slate-500">About {readingTime} min read</p>
        <div
          className="mt-10 max-w-none space-y-6 text-[17px] leading-8 text-slate-700"
          dangerouslySetInnerHTML={{ __html: entry.html }}
        />
      </article>
    </SiteShell>
  );
}