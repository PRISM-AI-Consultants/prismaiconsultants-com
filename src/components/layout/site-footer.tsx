"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/container";

const socialLinks = [
  {
    label: "Dr. Jeff Bullock",
    href: "https://drjeffbullock.com",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/prism-ai-consultants",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@drjeffbullock",
  },
  {
    label: "Skool",
    href: "https://www.skool.com/prism-ai-consultants",
  },
];

// One row on every PRISM property so visitors can always get to the others (2026-10-21).
const familySites = [
  { label: "Dr. Jeff Bullock", href: "https://drjeffbullock.com" },
  { label: "VersAssist", href: "https://www.versassists.com" },
  { label: "PRISM Studios", href: "https://prismstudios.app" },
  { label: "Build Universe", href: "https://builds.drjeffbullock.com" },
  { label: "Book a call", href: "https://calendly.com/prismaiconsultants/introductory-call" },
];

const linkGroups = [
  {
    title: "Services",
    links: [
      { label: "Portfolio", href: "/portfolio" },
      { label: "How It Works", href: "/how-it-works" },
      { label: "Results", href: "/results" },
      { label: "Proof Library", href: "https://proof.prismaiconsultants.com" },
    ],
  },
  {
    title: "Speaking",
    links: [
      { label: "Speaking", href: "/speaking" },
      { label: "Events", href: "/speaking#events" },
      { label: "Speaker Kit", href: "https://speaker.prismaiconsultants.com" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "About", href: "/about" },
      { label: "Refer & Partner", href: "/partners" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export function SiteFooter() {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();

  // Standalone funnel pages render their own minimal chrome.
  if (pathname?.startsWith("/activation")) return null;

  return (
    <footer className="border-t border-border bg-muted/30">
      <Container>
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="font-heading text-lg font-extrabold tracking-tight text-foreground"
            >
              PRISM AI Consultants
            </Link>
            <p className="mt-2 text-sm text-muted-foreground">
              AI implementation partner. We install it, build it, and run it with you.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-accent/40 hover:text-foreground"
                >
                  {social.label}
                  <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>

          {/* Link groups */}
          {linkGroups.map((group) => (
            <div key={group.title}>
              <h4 className="text-sm font-semibold text-foreground">
                {group.title}
              </h4>
              <ul className="mt-4 space-y-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Our sites */}
        <nav aria-label="Our sites" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-border py-6 text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">Our sites</span>
          {familySites.map((site) => (
            <a key={site.href} href={site.href} className="transition-colors hover:text-foreground">
              {site.label}
            </a>
          ))}
        </nav>

        {/* Bottom bar */}
        <div className="flex flex-col items-center gap-4 border-t border-border py-8 text-xs text-muted-foreground md:flex-row md:justify-between">
          <p>&copy; {currentYear} PRISM AI Consultants. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="tel:877-418-2507" className="transition-colors hover:text-foreground">
              877-418-2507
            </a>
            <span className="hidden md:inline">&middot;</span>
            <a
              href="mailto:info@prismaiconsultants.com"
              className="transition-colors hover:text-foreground"
            >
              info@prismaiconsultants.com
            </a>
            <span className="hidden md:inline">&middot;</span>
            <Link href="/privacy" className="transition-colors hover:text-foreground">
              Privacy
            </Link>
            <span className="hidden md:inline">&middot;</span>
            <Link href="/sms" className="transition-colors hover:text-foreground">
              SMS Terms
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
