import { SiteShell, Card, SectionTitle } from "@/components/site-shell";

export default function ResumeGuidesPage() {
  return (
    <SiteShell>
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionTitle
          eyebrow="Resume Guides"
          title="ATS-friendly resume guidance"
          description="Teach freshers how to write project bullets, keywords, and a clean summary that passes basic screening."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <Card title="Resume format" description="Keep the layout simple, clean, and readable for ATS systems." />
          <Card title="Project bullets" description="Focus on impact, tools used, and measurable outcomes." />
          <Card title="LinkedIn optimization" description="Align headline, about section, and experience with your target roles." />
        </div>
      </section>
    </SiteShell>
  );
}