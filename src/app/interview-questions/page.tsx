import { SiteShell, Card, SectionTitle } from "@/components/site-shell";

const questionPacks = [
  { title: "Software Engineer questions", description: "DSA basics, projects, system thinking, and problem solving." },
  { title: "Data Analyst questions", description: "SQL, dashboards, KPI thinking, and business logic." },
  { title: "HR questions", description: "Self-introduction, strengths, weaknesses, and career intent." },
];

export default function InterviewQuestionsPage() {
  return (
    <SiteShell>
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <SectionTitle
          eyebrow="Interview Prep"
          title="Interview questions for freshers"
          description="A practical home for role-based question sets and company-specific prep notes."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {questionPacks.map((pack) => (
            <Card key={pack.title} title={pack.title} description={pack.description} />
          ))}
        </div>
      </section>
    </SiteShell>
  );
}