import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { answers, ANSWERS_UPDATED } from "@/data/answers";
import { verticals } from "@/data/verticals";

export const metadata: Metadata = {
  title: "AI Questions Business Owners Ask, Answered",
  description: "Straight answers on choosing an AI consultant, what AI costs a small business, where to start, and how to get recommended by AI search. From PRISM AI Consultants.",
  alternates: { canonical: "/answers" },
};

export default function AnswersIndex() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "AI questions business owners ask, answered",
    url: "https://prismaiconsultants.com/answers",
    hasPart: answers.map((a) => ({ "@type": "Article", headline: a.question, url: `https://prismaiconsultants.com/answers/${a.slug}` })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHeader title="AI questions business owners ask, answered" description="Direct answers from the team that builds AI inside small and mid-size businesses every week. No jargon, no sales pitch up front." />
      <Section>
        <Container>
          <div className="grid gap-4 md:grid-cols-2">
            {answers.map((a) => (
              <Link key={a.slug} href={`/answers/${a.slug}`} className="block rounded-[var(--radius-md)] border border-border p-5 transition-colors hover:border-accent/40 hover:bg-muted">
                <h2 className="font-bold">{a.question}</h2>
                <p className="mt-2 text-sm opacity-80">{a.metaDescription}</p>
              </Link>
            ))}
          </div>
          <h2 className="mt-14 text-2xl font-bold">AI by industry</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {verticals.map((v) => (
              <Link key={v.slug} href={`/ai-for/${v.slug}`} className="rounded-[var(--radius-md)] border border-border px-4 py-2 hover:bg-muted">{v.title}</Link>
            ))}
          </div>
          <p className="mt-10 text-sm opacity-60">Updated <time dateTime={ANSWERS_UPDATED}>{ANSWERS_UPDATED}</time></p>
        </Container>
      </Section>
    </>
  );
}
