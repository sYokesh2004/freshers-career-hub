import Link from "next/link";
import { Card, SectionTitle, SiteShell } from "@/components/site-shell";
import {
  contentMix,
  monetizationPlan,
  platformPillars,
  roadmap,
  routeGuides,
} from "@/lib/site";

export default function AboutPage() {
  return (
    <SiteShell>
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionTitle
          eyebrow="About"
          title="Built for freshers who want a clearer path"
          description="Freshers Career Hub is a practical career site for Indian students and early professionals who want job alerts, company guidance, and simple next steps."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <Card
            title="What we cover"
            description="Freshers jobs, company hiring guides, resume help, interview questions, salary guides, and career roadmaps in one place."
          />
          <Card
            title="Why it exists"
            description="Most job sites list openings without helping users understand eligibility, process, or what to do next."
          />
          <Card
            title="How it stays useful"
            description="We focus on original explanations, simple navigation, and content that matches real fresher search intent."
          />
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionTitle
          eyebrow="Core pillars"
          title="How the site is organized"
          description="Each pillar serves a different user need: finding openings, comparing companies, or building job-ready skills."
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

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionTitle
          eyebrow="Route guides"
          title="The supporting pages should still be easy to find"
          description="Keep the learning routes visible so the site feels like a portal, not just a set of content cards."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {routeGuides.map((guide) => (
            <Card key={guide.href} title={guide.title} description={guide.description}>
              <Link href={guide.href} className="text-sm font-semibold text-teal-800">
                Open guide
              </Link>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionTitle
          eyebrow="Content strategy"
          title="A structure that can scale without losing focus"
          description="The content mix is designed to keep the site practical, authoritative, and easy to expand as new guides and pages are published."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {contentMix.map((item) => (
            <Card key={item.label} title={item.value} description={item.label} />
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionTitle
          eyebrow="Monetization"
          title="Revenue should be layered, not dependent on ads alone"
          description="The platform can start with zero revenue and move toward services, affiliate income, ads, membership, and recruiter listings."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Card title="Growth path" description="The long-term model is built to compound trust first, then revenue.">
            <ul className="space-y-3 text-sm leading-6 text-slate-600">
              {monetizationPlan.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </Card>
          <Card title="12-month roadmap" description="Use milestones to keep publishing and shipping in a disciplined way.">
            <div className="grid gap-4 sm:grid-cols-2">
              {roadmap.map((item) => (
                <div key={item.month} className="rounded-2xl border border-black/10 bg-white/75 p-4">
                  <p className="text-sm font-semibold text-teal-800">{item.month}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.goal}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>
    </SiteShell>
  );
}