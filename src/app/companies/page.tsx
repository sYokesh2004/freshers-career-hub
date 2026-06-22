import Link from "next/link";
import { SiteShell, Card, SectionTitle } from "@/components/site-shell";
import { getContentEntries } from "@/lib/content";

export default async function CompaniesPage() {
  const companies = await getContentEntries("companies");

  return (
    <SiteShell>
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionTitle
          eyebrow="Companies"
          title="Company hiring guides"
          description="Break down hiring process, salary context, interview questions, and latest opportunities by company."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {companies.map((company) => (
            <Card key={company.slug} title={company.title} description={company.description}>
              <Link href={`/companies/${company.slug}`} className="text-sm font-semibold text-teal-800">
                Read company guide
              </Link>
            </Card>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}