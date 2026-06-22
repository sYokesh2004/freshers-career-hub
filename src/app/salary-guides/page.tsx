import { SiteShell, Card, SectionTitle } from "@/components/site-shell";

export default function SalaryGuidesPage() {
  return (
    <SiteShell>
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionTitle
          eyebrow="Salary Guides"
          title="Salary context for freshers"
          description="Use verified salary information, role bands, and growth notes instead of generic claims."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <Card title="Software roles" description="Explain the range by company, location, and assessment track." />
          <Card title="Data analyst roles" description="Cover analyst bands, internship conversion, and skill signals." />
          <Card title="Negotiation notes" description="Teach freshers how to ask questions confidently and responsibly." />
        </div>
      </section>
    </SiteShell>
  );
}