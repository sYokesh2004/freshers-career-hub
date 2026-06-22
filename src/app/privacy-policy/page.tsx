import { SiteShell, Card, SectionTitle } from "@/components/site-shell";

export default function PrivacyPolicyPage() {
  return (
    <SiteShell>
      <section className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionTitle
          eyebrow="Legal"
          title="Privacy policy"
          description="This page explains what data the site may collect, why it is collected, and how visitors can contact us about privacy questions."
        />
        <div className="mt-10 grid gap-6">
          <Card
            title="Information we collect"
            description="We may collect basic analytics data, browser details, referral information, and any details you send through contact or newsletter forms."
          />
          <Card
            title="How we use data"
            description="Data is used to improve the site, understand which content helps visitors, respond to messages, and operate any future newsletter or service flows."
          />
          <Card
            title="Your rights"
            description="You can ask for access, correction, or deletion of personal information, and you can opt out of email updates at any time."
          >
            <ul className="space-y-3 text-sm leading-6 text-slate-600">
              <li>• Request a copy of the information we hold about you</li>
              <li>• Ask us to correct inaccurate personal details</li>
              <li>• Request deletion where legally and operationally possible</li>
              <li>• Unsubscribe from emails using the link in any message</li>
            </ul>
          </Card>
          <Card
            title="Contact about privacy"
            description="If you have questions about how data is handled, contact the site owner through the contact page and include 'Privacy' in the subject line."
          />
        </div>
      </section>
    </SiteShell>
  );
}