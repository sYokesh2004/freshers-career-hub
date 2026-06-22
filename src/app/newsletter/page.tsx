import Link from "next/link";
import { SiteShell, Card, Pill, SectionTitle } from "@/components/site-shell";

export default function NewsletterPage() {
  return (
    <SiteShell>
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionTitle
          eyebrow="Newsletter"
          title="Weekly career updates for freshers"
          description="A simple way to keep job alerts, guides, Telegram updates, and preparation notes in one place."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <Card
            title="Subscribe by email"
            description="Email capture is not wired up yet, so this page points to the launch-ready actions instead of pretending to subscribe you."
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <Link
                href="/contact"
                className="rounded-2xl bg-teal-700 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-teal-800"
              >
                Request launch updates
              </Link>
              <Link
                href="/jobs"
                className="rounded-2xl border border-black/10 bg-white/85 px-5 py-3 text-center text-sm font-semibold text-slate-700 transition hover:bg-white"
              >
                Browse jobs
              </Link>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Pill>Backend needed</Pill>
              <Pill>Provider not set</Pill>
            </div>
          </Card>
          <Card
            title="Telegram channel"
            description="Telegram can carry fast alerts now, even before the email stack is connected."
          >
            <div id="telegram" className="space-y-3 text-sm leading-6 text-slate-600">
              <p>Use Telegram for quicker alerts while the email capture flow is being built.</p>
              <ul className="space-y-2">
                <li>• Freshers jobs and work-from-home alerts</li>
                <li>• New company pages and hiring guides</li>
                <li>• Resume, interview, and roadmap updates</li>
              </ul>
            </div>
          </Card>
        </div>
      </section>
    </SiteShell>
  );
}