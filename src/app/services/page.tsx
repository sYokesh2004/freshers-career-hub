import { SiteShell, Card, SectionTitle } from "@/components/site-shell";

export default function ServicesPage() {
  return (
    <SiteShell>
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionTitle
          eyebrow="Services"
          title="Monetization-ready services"
          description="The site can start free, then add resume reviews, ATS resumes, and premium support later."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <Card title="Resume review" description="Quick feedback for structure, clarity, and role fit." />
          <Card title="ATS resume" description="Optimized formatting, keywords, and section sequencing." />
          <Card title="Premium package" description="Higher-touch positioning, cover letters, and job search support." />
        </div>
      </section>
    </SiteShell>
  );
}