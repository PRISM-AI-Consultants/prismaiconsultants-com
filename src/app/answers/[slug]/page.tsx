import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { answers, getAnswer, ANSWERS_UPDATED } from "@/data/answers";

// Answer pages: one buyer question each, direct answer first (AI Overviews and
// answer engines lift the top of the page). Questions come from Search Console
// queries where PRISM already appears on page 1-2. Content rules = verticals.ts.
type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return answers.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const a = getAnswer(slug);
  if (!a) return { title: "Not Found" };
  return {
    title: a.metaTitle,
    description: a.metaDescription,
    alternates: { canonical: `/answers/${a.slug}` },
    openGraph: { title: a.metaTitle, description: a.metaDescription, url: `https://prismaiconsultants.com/answers/${a.slug}`, type: "article" },
  };
}

export default async function AnswerPage({ params }: PageProps) {
  const { slug } = await params;
  const a = getAnswer(slug);
  if (!a) notFound();
  const updated = a.updated || ANSWERS_UPDATED;
  const url = `https://prismaiconsultants.com/answers/${a.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.question,
    description: a.metaDescription,
    mainEntityOfPage: url,
    datePublished: a.published || ANSWERS_UPDATED,
    dateModified: updated,
    author: { "@id": "https://drjeffbullock.com/#person", "@type": "Person", name: "Dr. Jeff Bullock", url: "https://drjeffbullock.com" },
    publisher: { "@id": "https://prismaiconsultants.com/#organization" },
    about: a.question,
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [{ q: a.question, a: a.answer }, ...a.faqs].map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://prismaiconsultants.com" },
      { "@type": "ListItem", position: 2, name: "Answers", item: "https://prismaiconsultants.com/answers" },
      { "@type": "ListItem", position: 3, name: a.question, item: url },
    ],
  };
  const related = a.related.map((p) => answers.find((x) => `/answers/${x.slug}` === p)?.question || labelFor(p));
  const more = answers.filter((x) => x.slug !== a.slug).slice(0, 4);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <PageHeader title={a.question} description={a.answer} />

      <Section>
        <Container>
          <p className="text-sm opacity-70">
            Answered by <Link href="/about" className="underline">Dr. Jeff Bullock, PharmD</Link>, founder of PRISM AI Consultants · Updated{" "}
            <time dateTime={updated}>{new Date(updated + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</time>
          </p>
          <div className="mt-8 grid gap-8">
            {a.sections.map((s) => (
              <div key={s.heading}>
                <h2 className="text-2xl font-bold">{s.heading}</h2>
                <p className="mt-3 max-w-3xl">{s.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <h2 className="text-2xl font-bold">Related questions</h2>
          <div className="mt-6 grid gap-6">
            {a.faqs.map((f) => (
              <div key={f.q}>
                <h3 className="font-semibold">{f.q}</h3>
                <p className="mt-2 max-w-3xl">{f.a}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 grid gap-2">
            <h2 className="text-lg font-bold">Go deeper</h2>
            {a.related.map((p, i) => (
              <Link key={p} href={p} className="underline">{related[i]}</Link>
            ))}
            {more.map((x) => (
              <Link key={x.slug} href={`/answers/${x.slug}`} className="underline">{x.question}</Link>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-4">
            <Link href="/contact" className="inline-flex h-12 items-center justify-center rounded-[var(--radius-md)] bg-primary px-6 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90">Talk to us</Link>
            <Link href="/answers" className="inline-flex h-12 items-center justify-center rounded-[var(--radius-md)] border border-border px-6 text-base font-medium transition-colors hover:border-accent/40 hover:bg-muted">All answers</Link>
          </div>
        </Container>
      </Section>
    </>
  );
}

function labelFor(path: string): string {
  const map: Record<string, string> = {
    "/how-it-works": "How PRISM works",
    "/portfolio": "Everything we have built",
    "/results": "Client results",
    "/lehigh-valley-ai-consulting": "AI consulting in the Lehigh Valley",
    "/ai-readiness-scorecard": "Take the AI readiness scorecard",
    "/activation": "The Activation program",
    "/contact": "Book a call",
  };
  if (map[path]) return map[path];
  if (path.startsWith("/ai-for/")) return "AI for " + path.slice(8).replace(/-/g, " ");
  return path;
}
