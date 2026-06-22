import Link from "next/link";
import { SiteShell, Card, SectionTitle } from "@/components/site-shell";
import { getContentEntries } from "@/lib/content";

export default async function CareersPage() {
  const careers = await getContentEntries("careers");

  return (
    <SiteShell>
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionTitle
          eyebrow="Careers"
          title="Career guides for freshers"
          description="Simple roadmaps for SQL, Python, resumes, interview prep, LinkedIn, and future skill paths."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {careers.map((career) => (
            <Card key={career.slug} title={career.title} description={career.description}>
              <Link href={`/careers/${career.slug}`} className="text-sm font-semibold text-teal-800">
                Read roadmap
              </Link>
            </Card>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}