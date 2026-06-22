import { SiteShell, Card, SectionTitle } from "@/components/site-shell";

export default function ContactPage() {
  return (
    <SiteShell>
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionTitle
          eyebrow="Contact"
          title="Contact and partnerships"
          description="Use this page for contributor outreach, brand questions, and partnership planning while the contact stack is being finalized."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Card
            title="General contact"
            description="Email should be the first support channel for questions about guides, corrections, and content feedback."
          >
            <p className="text-sm leading-6 text-slate-600">
              Add a public inbox like hello@yourdomain.com before launch, then reply with a simple
              promise: we read every message and aim to respond within 2 business days.
            </p>
          </Card>
          <Card
            title="Partnerships"
            description="Reserve this area for resume services, recruiters, and collaboration requests once the workflow is live."
          >
            <ul className="space-y-3 text-sm leading-6 text-slate-600">
              <li>• Sponsored company guides and hiring campaigns</li>
              <li>• Resume review and career services</li>
              <li>• Content partnerships and guest contributions</li>
            </ul>
          </Card>
        </div>
      </section>
    </SiteShell>
  );
}