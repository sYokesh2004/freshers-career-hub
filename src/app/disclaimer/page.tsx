import { SiteShell, Card, SectionTitle } from "@/components/site-shell";

export default function DisclaimerPage() {
  return (
    <SiteShell>
      <section className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionTitle
          eyebrow="Legal"
          title="Disclaimer"
          description="Users should always verify final hiring details on the official company career page or recruitment notice before applying."
        />
        <div className="mt-10 grid gap-6">
          <Card
            title="Content accuracy"
            description="We try to keep the site accurate, but job dates, eligibility, salary information, and test formats can change without notice."
          />
          <Card
            title="No official affiliation"
            description="Freshers Career Hub is an independent information site and is not the official hiring portal for any company listed here."
          />
          <Card
            title="Apply carefully"
            description="Always confirm deadlines, application links, fees, and eligibility directly with the employer before submitting personal details."
          />
        </div>
      </section>
    </SiteShell>
  );
}