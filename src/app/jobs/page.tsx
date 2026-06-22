import Link from "next/link";
import { SiteShell, Card, SectionTitle } from "@/components/site-shell";
import { getContentEntries } from "@/lib/content";

export default async function JobsPage() {
  const jobs = await getContentEntries("jobs");

  return (
    <SiteShell>
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionTitle
          eyebrow="Jobs"
          title="Freshers jobs in India"
          description="Use this pillar for role-first pages, official hiring updates, and application-ready job guides."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {jobs.map((job) => (
            <Card key={job.slug} title={job.title} description={job.description}>
              <div className="flex flex-wrap gap-3 text-sm font-semibold">
                <Link href={`/jobs/${job.slug}`} className="text-teal-800">
                  Read job guide
                </Link>
                <span className="text-slate-400">{job.category}</span>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}