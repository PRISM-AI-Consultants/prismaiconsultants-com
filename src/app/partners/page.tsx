import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { ReferralForm } from "@/components/ui/referral-form";
import { getEvents } from "@/lib/events";

export const metadata: Metadata = {
  alternates: { canonical: "/partners" },
  title: "Partner With PRISM",
  description:
    "Refer a business and earn 10%, become a Certified PRISM Consultant, or come meet the PRISM team in person.",
};

// Moved here from the homepage 2026-11-26 so business owners on the homepage stay on the booking path.
// Chapters where a PRISM consultant sits. Keep names only for people with a
// signed release in the consent registry.
const bniChapters = [
  { chapter: "BNI Allentown West", when: "Wednesdays, 11 AM", who: "Dr. Jeff Bullock and Dan Garrett, Certified PRISM AI Consultant" },
  // Day/time from BNI's own chapter page (bnidvr.com), checked 2026-09-26.
  { chapter: "BNI Easton I", when: "Wednesdays, 11:30 AM", who: "Kwame Lewis, Certified PRISM AI Consultant" },
];

export default async function PartnersPage() {
  const events = await getEvents();
  return (
    <>
      <PageHeader
        title="Partner With PRISM"
        description="Refer a business, run your own AI practice with us, or come meet the team in person."
      />

      <Section className="py-8 md:py-10">
        <Container>
          <nav aria-label="On this page" className="flex flex-wrap gap-3 text-sm">
            <a href="#refer" className="rounded-full border border-border px-4 py-2 font-medium hover:border-accent/40">Refer a business</a>
            <a href="#certified" className="rounded-full border border-border px-4 py-2 font-medium hover:border-accent/40">Become a consultant</a>
            <a href="#events" className="rounded-full border border-border px-4 py-2 font-medium hover:border-accent/40">Where to see us</a>
          </nav>
        </Container>
      </Section>

      {/* Referral Partner program */}
      <Section id="refer" className="border-t border-border">
        <Container>
          <div className="grid gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-accent">
                For anyone with a network
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">
                Send us a business. Earn 10%.
              </h2>
              <p className="mt-4 max-w-xl text-lg text-muted-foreground">
                Know a business owner who needs AI done right? Refer them. When
                they become a client, you earn 10% of the first $100,000 they
                pay us, every month, for a full year. Refer as many as you like.
              </p>
              <ul className="mt-6 space-y-3 text-muted-foreground">
                {[
                  "Refer anyone. You never sign anything to send us a name.",
                  "They become a client. We do the work and close it.",
                  "You get paid. 10% of collected revenue, monthly, for 12 months. Above $100,000 the rate steps down, and one client tops out at $50,000.",
                ].map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-semibold text-accent-foreground">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <ReferralForm />
            </div>
          </div>
        </Container>
      </Section>

      {/* Consultant Program callout */}
      <Section id="certified" className="border-t border-border bg-muted/20">
        <Container>
          <div className="grid items-center gap-8 md:grid-cols-5">
            <div className="md:col-span-3">
              <p className="text-sm font-semibold uppercase tracking-wide text-accent">
                For operators and domain experts
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">
                Run your own AI practice
              </h2>
              <p className="mt-4 max-w-xl text-lg text-muted-foreground">
                Become a Certified PRISM Consultant. You bring the industry and
                the relationships. We bring the method, the team, and the brand.
                You keep the majority of what you earn.
              </p>
            </div>
            <div className="md:col-span-2 md:text-right">
              <Link
                href="/certified"
                className="inline-flex h-12 items-center justify-center rounded-[var(--radius-md)] bg-accent px-6 text-base font-medium text-accent-foreground transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Explore the program
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* Where to see us, live from the public events calendar */}
      <Section id="events" className="border-t border-border">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.6fr] lg:gap-16">
            <div className="lg:pt-2">
              <p className="text-sm font-semibold uppercase tracking-wide text-accent">
                In person
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">
                Where to see us
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                This business runs on relationships, not ads. Come find us at a
                room near you. You are welcome as our guest.
              </p>
              {/* PRISM in BNI. Dan and Kwame signed releases 2026-08-14 (consent registry). */}
              <div className="mt-8 rounded-[var(--radius-md)] border border-border p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                  PRISM in BNI
                </p>
                <ul className="mt-3 space-y-3">
                  {bniChapters.map((c) => (
                    <li key={c.chapter}>
                      <p className="font-bold text-foreground">
                        {c.chapter}
                        {c.when && <span className="font-normal text-muted-foreground"> · {c.when}</span>}
                      </p>
                      <p className="text-sm text-muted-foreground">{c.who}</p>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent/80"
                >
                  Visit as our guest <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
            <ul>
              {events.map((e, i) => (
                <li
                  key={i}
                  className={`flex flex-col gap-1 border-t border-border py-6 first:border-t-0 sm:grid sm:grid-cols-[7rem_1fr] sm:gap-x-8 sm:gap-y-0 ${
                    i === 0 ? "relative pl-4 sm:pl-6" : ""
                  }`}
                >
                  {i === 0 && (
                    <span className="absolute left-0 top-6 bottom-6 w-[3px] rounded-full bg-accent" />
                  )}
                  <div>
                    <div className="text-base font-bold leading-tight text-accent sm:text-lg">
                      {e.when}
                    </div>
                    {i === 0 && (
                      <div className="mt-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        Next up
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="text-lg font-bold tracking-tight sm:text-xl">
                        {e.title}
                      </h3>
                      <span className="rounded-full border border-accent/40 px-2 py-0.5 text-xs font-medium text-accent">
                        {e.tag}
                      </span>
                    </div>
                    {e.where && (
                      <p className="mt-1 text-sm text-muted-foreground">{e.where}</p>
                    )}
                    {e.note && (
                      <p className="mt-2 text-muted-foreground">{e.note}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>
    </>
  );
}
