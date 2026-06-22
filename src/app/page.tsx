import Link from "next/link";
import { HomepageSearch, type HomepageSearchItem } from "@/components/homepage-search";
import { Card, Pill, SiteShell, SectionTitle } from "@/components/site-shell";
import { getContentEntries } from "@/lib/content";
import { platformPillars, siteConfig } from "@/lib/site";

const categoryCards = [
  {
    title: "Freshers Jobs",
    description: "Entry-level roles, hiring programs, and application-ready job pages.",
    href: "/jobs",
  },
  {
    title: "Software Jobs",
    description: "Software roles, specialist programs, and entry-level engineering openings.",
    href: "/jobs",
  },
  {
    title: "Data Analyst Jobs",
    description: "Analyst openings, SQL-focused roles, and skills that hire well.",
    href: "/careers/sql-roadmap",
  },
  {
    title: "Work From Home Jobs",
    description: "Remote-friendly openings and practical filters for fresher searches.",
    href: "/jobs",
  },
  {
    title: "Resume Guides",
    description: "ATS-friendly resume advice, LinkedIn help, and profile fixes.",
    href: "/resume-guides",
  },
  {
    title: "Interview Questions",
    description: "Prep material for screening rounds, technical rounds, and interviews.",
    href: "/interview-questions",
  },
] as const;

const featuredCompanyCards = [
  {
    name: "Infosys",
    href: "/companies/infosys",
    description: "Specialist Programmer, hiring process, and fresher role context.",
    status: "Live",
  },
  {
    name: "Tata Consultancy Services",
    href: "/companies/tcs",
    description: "Ninja hiring, interview flow, and role-by-role application guidance.",
    status: "Live",
  },
  {
    name: "Wipro",
    href: "/companies",
    description: "Coming soon: hiring process, eligibility, and fresher role breakdowns.",
    status: "Coming soon",
  },
  {
    name: "Accenture",
    href: "/companies",
    description: "Coming soon: process, interview prep, and entry-level hiring updates.",
    status: "Coming soon",
  },
] as const;

export default async function Home() {
  const [jobEntries, companyEntries, careerEntries] = await Promise.all([
    getContentEntries("jobs"),
    getContentEntries("companies"),
    getContentEntries("careers"),
  ]);
  const showLatestContent =
    jobEntries.length >= 8 && companyEntries.length >= 8 && careerEntries.length >= 8;

  const searchItems: HomepageSearchItem[] = [
    ...jobEntries.map((entry) => ({
      title: entry.title,
      description: entry.excerpt,
      href: `/jobs/${entry.slug}`,
      group: "Jobs",
      tag: entry.category ?? "Live",
    })),
    ...companyEntries.map((entry) => ({
      title: entry.title,
      description: entry.excerpt,
      href: `/companies/${entry.slug}`,
      group: "Companies",
      tag: entry.category ?? "Live",
    })),
    ...careerEntries.map((entry) => ({
      title: entry.title,
      description: entry.excerpt,
      href: `/careers/${entry.slug}`,
      group: "Careers",
      tag: entry.category ?? "Live",
    })),
    {
      title: "Newsletter",
      description: "Daily alerts and career updates in one place.",
      href: "/newsletter",
      group: "Alerts",
      tag: "Subscribe",
    },
  ];

  return (
    <SiteShell>
      <section className="relative overflow-hidden border-b border-black/10">
        <div className="grid-noise absolute inset-0 opacity-[0.3]" />
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:px-8 lg:py-24">
          <div className="relative z-10 flex flex-col lg:justify-start">
            <div className="flex flex-wrap gap-3">
              <Pill>Freshers first</Pill>
              <Pill>Jobs plus growth</Pill>
              <Pill>SEO driven</Pill>
            </div>
            <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight text-balance text-slate-950 sm:text-6xl lg:text-7xl">
              {siteConfig.name} for Indian freshers who want jobs, clarity, and growth.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
              A single career platform for freshers jobs in India, company hiring guides, resume
              help, interview prep, salary insights, and future-ready career resources.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/jobs"
                className="rounded-full bg-teal-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-800"
              >
                Find freshers jobs
              </Link>
              <Link
                href="/companies"
                className="rounded-full border border-slate-950/10 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-white"
              >
                Browse companies
              </Link>
              <Link
                href="/newsletter"
                className="rounded-full border border-teal-950/10 bg-teal-50 px-6 py-3 text-sm font-semibold text-teal-900 transition hover:bg-teal-100"
              >
                Subscribe to alerts
              </Link>
              <Link
                href="/newsletter#telegram"
                className="rounded-full border border-dashed border-slate-950/15 bg-white/70 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white"
              >
                Join Telegram
              </Link>
            </div>
            <div className="mt-10 max-w-2xl rounded-[1.5rem] border border-teal-950/10 bg-white/70 p-5 text-sm leading-7 text-slate-600">
              Use the live search hub on the right to jump straight into jobs, company guides,
              and career resources.
            </div>
          </div>

          <div className="relative z-10 flex flex-col gap-6">
            <HomepageSearch items={searchItems} />
            <Card
              title="Get daily email alerts"
              description="Email collection is not connected yet, so this page stays honest until a provider is wired up."
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <Link
                  href="/newsletter"
                  className="rounded-2xl bg-teal-700 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-teal-800"
                >
                  Review newsletter setup
                </Link>
                <Link
                  href="/contact"
                  className="rounded-2xl border border-black/10 bg-white/85 px-5 py-3 text-center text-sm font-semibold text-slate-700 transition hover:bg-white"
                >
                  Contact us
                </Link>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Pill>Provider needed</Pill>
                <Pill>Honest CTA only</Pill>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionTitle
          eyebrow="Quick navigation"
          title="Start where users actually need help"
          description="Jump into the path that fits your goal: finding jobs, comparing companies, or building a job-ready profile."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {categoryCards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="glass rounded-[1.75rem] p-6 transition hover:-translate-y-1 hover:bg-white/80"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-700">
                Category
              </p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-slate-950">
                {card.title}
              </h3>
              <p className="mt-3 leading-7 text-slate-600">{card.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionTitle
          eyebrow="Featured companies"
          title="Brands freshers already search for"
          description="Open the most searched companies first, then move into hiring process, eligibility, and interview prep."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featuredCompanyCards.map((company) => (
            <Link
              key={company.name}
              href={company.href}
              className="glass rounded-[1.75rem] p-6 transition hover:-translate-y-1 hover:bg-white/80"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                Company
              </p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-slate-950">
                {company.name}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{company.description}</p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">
                {company.status}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionTitle
          eyebrow="Core pillars"
          title="Three sections that can carry the entire brand"
          description="Jobs, companies, and careers are the three routes visitors use to get from browsing to applying."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {platformPillars.map((pillar) => (
            <Card key={pillar.title} title={pillar.title} description={pillar.description}>
              <Link href={pillar.href} className="text-sm font-semibold text-teal-800">
                Open pillar
              </Link>
            </Card>
          ))}
        </div>
      </section>

      {showLatestContent ? (
        <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <SectionTitle
            eyebrow="Latest content"
            title="Fresh content across all three pillars"
            description="This section appears once each category has enough depth to give visitors a useful selection instead of a thin preview."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <div className="glass rounded-[1.75rem] p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Jobs</p>
              <div className="mt-4 space-y-4">
                {jobEntries.map((entry) => (
                  <Link key={entry.slug} href={`/jobs/${entry.slug}`} className="block">
                    <span className="block text-lg font-semibold text-slate-950">{entry.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-slate-600">{entry.excerpt}</span>
                  </Link>
                ))}
              </div>
            </div>
            <div className="glass rounded-[1.75rem] p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                Companies
              </p>
              <div className="mt-4 space-y-4">
                {companyEntries.map((entry) => (
                  <Link key={entry.slug} href={`/companies/${entry.slug}`} className="block">
                    <span className="block text-lg font-semibold text-slate-950">{entry.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-slate-600">{entry.excerpt}</span>
                  </Link>
                ))}
              </div>
            </div>
            <div className="glass rounded-[1.75rem] p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                Careers
              </p>
              <div className="mt-4 space-y-4">
                {careerEntries.map((entry) => (
                  <Link key={entry.slug} href={`/careers/${entry.slug}`} className="block">
                    <span className="block text-lg font-semibold text-slate-950">{entry.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-slate-600">{entry.excerpt}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : null}


    </SiteShell>
  );
}
