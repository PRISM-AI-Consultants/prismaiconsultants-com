import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { StatsBar } from "@/components/ui/stats-bar";
import { getFacts } from "@/lib/facts";
import { VideoTestimonialCarousel } from "@/components/ui/video-testimonial-carousel";
import { PortfolioCard } from "@/components/content/portfolio-card";
import { Card, CardContent } from "@/components/ui/card";
import { portfolioItems } from "@/data/portfolio";
import { MISSION, prismValues } from "@/data/values";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title:
    "PRISM AI Consultants | AI Implementation Partner",
  description:
    "PRISM AI Consultants is an AI implementation partner based in Allentown, PA. We install AI inside your business, build the systems with you, and make them run.",
  keywords: [
    "AI implementation",
    "AI implementation partner",
    "AI implementation consultant Allentown",
    "AI implementation services Pennsylvania",
    "AI consultant Allentown",
    "AI automation consultant",
    "AI agent development",
    "business AI systems",
    "Lehigh Valley AI implementation",
    "AI business partner",
  ],
  openGraph: {
    title: "PRISM AI Consultants | AI Implementation Partner",
    description:
      "We don't just talk about AI. We implement it. PRISM installs, builds, and runs production AI systems live in your business.",
    images: [
      {
        url: "https://prismaiconsultants.com/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Dr. Jeff Bullock - AI Systems Architect & Speaker",
      },
    ],
  },
};

const CALENDLY_URL =
  "https://calendly.com/prismaiconsultants/introductory-call";
const AGENT_INTAKE_URL = "https://agent-intake.prismaiconsultants.com";
const SKOOL_URL = "https://www.skool.com/prism-ai-consultants";

const statsFor = (f: Record<string, string>) => [
  { value: f.community_members, label: "Members in Our Free AI Community" },
  { value: "Days", label: "Not Months to Deploy" },
  { value: f.client_builds, label: "Client Builds" },
  { value: f.coaching_sessions, label: "Coaching Sessions Delivered" },
];

const coreIncludes = [
  "Weekly strategy sessions with Dr. Jeff",
  "Continuous builds: we ship working systems, not slide decks",
  "Unlimited team access",
  "Room to grow into Partner (from $7,500/mo, board-level) or Enterprise",
];


// Named voices on the homepage. Every person is CLEARED in the consent registry
// (check.py run 2026-11-26) and each quote is from the cleared clip linked here.
// Ryan: label as a PRISM client only, never name her firm. Will Brown: business name not granted.
const namedVoices = [
  {
    quote: "I've learned things in these three sessions that are going to change the way I do business.",
    person: "Ryan Shepherd",
    role: "PRISM client, after her third session",
    video: "https://www.youtube.com/watch?v=q-YXdG2e66w",
  },
  {
    quote: "It lets me do what I... was actually geared... geared to do. Be in the driver's seat.",
    person: "Darrell Bell",
    role: "Founder and CEO, Black Wall Street On This Day",
    video: "https://www.youtube.com/watch?v=ZaV_Vb4-CZk",
  },
  {
    quote: "I will say this experience has been mind-blowing... being in a room, being able to really touch everything and put it together.",
    person: "Dr. Will Brown",
    role: "Founder to Builder workshop",
    video: "https://www.youtube.com/watch?v=x_f85YCrc6U",
  },
];
const featuredPortfolio = portfolioItems.filter((item) => item.featured);


export default async function HomePage() {
  const stats = statsFor(await getFacts());
  return (
    <>
      {/* Hero */}
      <Section className="relative pt-24 pb-12 md:pt-32 md:pb-16 overflow-hidden">
        {/* Purple gradient glow behind hero */}
        <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
        <Container size="lg">
          <div className="relative flex flex-col md:flex-row md:items-center md:gap-12 lg:gap-16">
            {/* Text column */}
            <div className="flex-1 animate-fade-in-up">
              <p className="mb-5 inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-sm font-semibold text-accent">
                AI Implementation Partner for Small and Mid-Size Businesses
              </p>
              <h1 className="text-5xl font-extrabold tracking-tight md:text-7xl">
                <span className="text-foreground">We don&apos;t just talk about AI.</span>
                <br />
                <span className="gradient-text">We implement it.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
                Everyone has access to AI now. Almost no one has it actually running
                their business. That is the gap we close. PRISM implements AI inside
                your real workflows, builds the systems with you, and stays until they
                run. Deployed in days, not months.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-accent px-7 text-base font-semibold text-accent-foreground shadow-lg shadow-accent/20 transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  Book a Free Strategy Call
                </a>
              </div>
            </div>
            {/* Hero image column */}
            <div className="mt-12 md:mt-0 flex-shrink-0 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <div className="relative">
                <div className="absolute -inset-2 rounded-2xl bg-accent/20 blur-xl" />
                <Image
                  src="/images/hero/jeff-hero.jpg"
                  alt="Dr. Jeff Bullock, AI implementation partner"
                  width={460}
                  height={460}
                  className="relative rounded-2xl border-2 border-accent/30 object-cover shadow-2xl"
                  priority
                />
              </div>
              <p className="mt-4 text-center text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Dr. Jeff Bullock, Pharm.D.</span>
                <br />
                Founder, PRISM AI Consultants
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Stats Bar */}
      <Section className="py-12 md:py-16 border-y border-border bg-muted/30">
        <Container>
          <StatsBar stats={stats} />
          <p className="mt-6 text-center text-xs text-muted-foreground">
            Client builds counts systems PRISM has built for client businesses.
            Community size is our free Skool group. Session count is drawn from
            our own recorded session log.
          </p>
        </Container>
      </Section>

      {/* Is This You? */}
      <Section>
        <Container>
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
              Sound Familiar?
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                pain: "You spend hours every week on tasks a system should handle",
                fix: "We automate the busywork so you focus on revenue",
              },
              {
                pain: "Your tools don't talk to each other and data falls through the cracks",
                fix: "We connect everything into one intelligent workflow",
              },
              {
                pain: "You're making decisions on gut feel because you can't see the numbers",
                fix: "We build dashboards that show what matters in real time",
              },
              {
                pain: "Onboarding new clients takes days when it should take minutes",
                fix: "We build intake systems that do the heavy lifting automatically",
              },
              {
                pain: "You know AI could help but you don't know where to start",
                fix: "We figure that out for you and build it in the first week",
              },
              {
                pain: "You've been burned by consultants who deliver slide decks, not results",
                fix: "We deliver working software. Every engagement. No exceptions.",
              },
            ].map((item) => (
              <Card key={item.pain}>
                <CardContent>
                  <p className="text-sm font-medium text-foreground">
                    {item.pain}
                  </p>
                  <p className="mt-3 text-sm text-accent font-medium">
                    {item.fix}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* What We Build Preview */}
      <Section id="portfolio-preview">
        <Container>
          <div className="mb-12">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
              Live Systems. Not Slide Decks.
            </h2>
            <p className="mt-3 text-lg text-muted-foreground">
              Click any of these. They&apos;re running right now.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {featuredPortfolio.map((item) => (
              <PortfolioCard
                key={item.id}
                name={item.name}
                client={item.client}
                description={item.description}
                category={item.category}
                liveUrl={item.liveUrl}
                marketValue={item.marketValue}
                clientPaid={item.clientPaid}
                quote={item.quote}
                quoteAuthor={item.quoteAuthor}
              />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-accent font-medium transition-colors hover:text-accent/80"
            >
              See Everything We&apos;ve Built
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </Section>

      {/* How It Works Preview */}
      <Section className="bg-muted/30 border-y border-border">
        <Container>
          <div className="mb-10">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
              How It Works
            </h2>
            <p className="mt-3 text-lg text-muted-foreground">
              Most business owners start with an AI Partnership. Transparent pricing. No hourly billing.
            </p>
          </div>

          {/* Featured: AI Partnership (Core) */}
          <div className="relative overflow-hidden rounded-2xl border-2 border-accent bg-background p-8 shadow-xl md:p-10">
            <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl pointer-events-none" />
            <div className="relative grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-center">
              <div>
                <p className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent-foreground">
                  Our core offer
                </p>
                <h3 className="mt-4 text-2xl font-extrabold tracking-tight md:text-3xl">
                  AI Partnership: Core
                </h3>
                <p className="mt-2 text-3xl font-extrabold text-accent md:text-4xl">
                  $2,500<span className="text-lg font-semibold text-muted-foreground">/mo</span>
                </p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  Month to month. Cancel anytime.
                </p>
                <p className="mt-4 max-w-xl text-muted-foreground">
                  PRISM is your AI business partner. We sit inside your business,
                  find where AI pays off, build it with your team, and keep it running.
                </p>
              </div>
              <div>
                <ul className="space-y-3">
                  {coreIncludes.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-foreground">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-md)] bg-accent px-6 text-base font-semibold text-accent-foreground transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  Book a Free Call About the Partnership
                  <ArrowRight className="h-4 w-4" />
                </a>
                <p className="mt-2 text-center text-xs text-muted-foreground">
                  Free intro call. No pitch deck. We look at your business together.
                </p>
              </div>
            </div>
          </div>

          {/* Other paths: one quiet line so the Partnership stays the clear choice */}
          <p className="mt-8 text-center text-sm text-muted-foreground">
            Not ready for a monthly partnership?{" "}
            <Link href="/activation" className="font-medium text-foreground underline-offset-4 hover:underline">
              Start with an Activation ($1,500)
            </Link>
            . Team workshops and keynotes are on{" "}
            <Link href="/how-it-works" className="font-medium text-foreground underline-offset-4 hover:underline">
              the full pricing page
            </Link>
            .
          </p>

          <div className="mt-8 text-center">
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 text-accent font-medium transition-colors hover:text-accent/80"
            >
              See Full Pricing Details
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </Section>

      {/* Social Proof */}
      <Section>
        <Container>
          <div className="mb-12">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
              What Our Clients Say
            </h2>
            <p className="mt-3 text-lg text-muted-foreground">
              Real people, named with their permission, in their own words.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {namedVoices.map((v) => (
              <figure key={v.person} className="flex flex-col rounded-[var(--radius-md)] border border-border bg-background p-6">
                <span className="text-4xl leading-none text-accent" aria-hidden>&ldquo;</span>
                <blockquote className="-mt-4 flex-1 text-base italic text-muted-foreground">
                  {v.quote}
                </blockquote>
                <figcaption className="mt-6">
                  <p className="text-sm font-semibold text-foreground">{v.person}</p>
                  <p className="text-xs text-muted-foreground">{v.role}</p>
                  <a
                    href={v.video}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent/80"
                  >
                    Watch the video <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </Section>

      {/* Video Testimonials */}
      <Section className="border-t border-border bg-muted/20">
        <Container>
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
              Hear It Directly
            </h2>
            <p className="mt-3 text-lg text-muted-foreground">
              Real clients. Real results. Unscripted.
            </p>
          </div>
          <VideoTestimonialCarousel />
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-[var(--radius-md)] bg-accent px-6 text-base font-medium text-accent-foreground transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Get Results Like These: Book a Free Call
            </a>
            <Link
              href="/results"
              className="inline-flex items-center gap-2 text-accent font-medium transition-colors hover:text-accent/80"
            >
              See All Client Results
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </Section>

      {/* Mission + values: the name is the promise */}
      <Section className="border-t border-border">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Our mission</p>
            <p className="mt-3 text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">{MISSION}</p>
            <p className="mt-5 text-lg text-muted-foreground">
              The name is the promise. Every letter of PRISM is a standard we hold ourselves to on every engagement.
            </p>
          </div>
          <div className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
            {prismValues.map((v) => (
              <div key={v.word} className="bg-background p-6 sm:last:col-span-2 lg:last:col-span-1">
                <span className="block text-5xl font-extrabold leading-none" style={{ color: v.color }} aria-hidden>
                  {v.letter}
                </span>
                <h3 className="mt-4 text-lg font-bold text-foreground">{v.word}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.description}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            PRISM is one arrow in a bigger mission: make giving go viral, and solve poverty for everyone.{" "}
            <a href="https://drjeffbullock.com/#dreams" target="_blank" rel="noopener noreferrer" className="font-medium text-accent hover:underline">
              See the mission
            </a>
          </p>
        </Container>
      </Section>

      {/* Lead Magnet */}
      <Section className="border-t border-border bg-accent/5">
        <Container size="md">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
              Not Ready for a Call Yet?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
              Take the free AI Readiness Scorecard. Five questions. Two minutes.
              Find out where AI can save you the most time and money.
            </p>
            <div className="mt-8">
              <a
                href="/ai-readiness-scorecard"
                className="inline-flex h-12 items-center justify-center rounded-[var(--radius-md)] border-2 border-accent bg-transparent px-6 text-base font-medium text-accent transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Take the AI Readiness Scorecard
              </a>
            </div>
          </div>
        </Container>
      </Section>

      {/* Final CTA */}
      <Section className="border-t border-border bg-muted/30">
        <Container size="md">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
              Ready to Build?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
              Stop paying for slide decks and strategy documents that collect
              dust. Get real AI systems running in your business.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-[var(--radius-md)] bg-accent px-6 text-base font-medium text-accent-foreground transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Book a Strategy Call
              </a>
              <a
                href={AGENT_INTAKE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-[var(--radius-md)] border border-border bg-transparent px-6 text-base font-medium text-foreground transition-colors hover:bg-muted hover:border-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Tell Us What Agent You Need
              </a>
            </div>
            <nav aria-label="Other ways to work with us" className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-border pt-6 text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Other ways to work with us:</span>
              <Link href="/partners#refer" className="hover:text-foreground">Refer a business (earn 10%)</Link>
              <Link href="/partners#certified" className="hover:text-foreground">Become a Certified Consultant</Link>
              <Link href="/partners#events" className="hover:text-foreground">Meet us in person</Link>
            </nav>
          </div>
        </Container>
      </Section>
    </>
  );
}
