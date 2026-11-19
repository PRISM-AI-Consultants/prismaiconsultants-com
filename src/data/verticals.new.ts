/**
 * New vertical pillar pages (draft, not yet merged into verticals.ts).
 *
 * Same CONTENT RULES as verticals.ts: every claim traces to a build in
 * src/data/portfolio.ts, quotes are verbatim from portfolio.ts, clients stay
 * anonymous by role and industry, no hour counts, no em dashes, prices only
 * as written in pricing.ts and faq.ts.
 *
 * SKIPPED: "real-estate". portfolio.ts has only one real estate build
 * (real-estate-deal-analysis), and the rule is at least two real builds.
 */

import type { Vertical } from "./verticals";

export const newVerticals: Vertical[] = [
  {
    slug: "law-firms",
    targetQuery: "AI consultant for law firms",
    title: "Law Firms",
    metaTitle: "AI for Law Firms: Dashboards and Intake Agents | PRISM",
    metaDescription:
      "PRISM builds working AI systems inside law firms: a live attorney performance dashboard and an immigration intake agent. Real builds, based in Allentown PA.",
    h1: "AI for law firms",
    answer:
      "Law firms get real value from AI when it is pointed at two places: the intake work that eats attorney time before a case is even open, and the firm data partners cannot see clearly today. PRISM builds both inside the firm and keeps them running. For an immigration law firm we built a consultation agent that cut initial consultation time from 90 minutes to 30 minutes, and for an 8-attorney firm we built a live performance dashboard in 2 days.",
    problems: [
      {
        heading: "What should a law firm automate with AI first?",
        body: "Start with the work that happens before an attorney adds judgment. Intake screening, document checklists, and first-pass eligibility questions follow a pattern every time, and they sit in front of your most expensive people. That is why the immigration system we built starts with a consultation agent rather than a chatbot on the website. The attorney still makes the call. The agent makes sure the attorney walks in prepared.",
      },
      {
        heading: "Can a managing partner see firm performance without waiting on a report?",
        body: "Yes, if the data already lives in your practice systems. Most firms have caseload, revenue, and attorney activity spread across tools nobody has time to reconcile. A dashboard that pulls that data through an API integration puts caseload distribution, revenue attribution, and individual performance on one screen. The managing partner stops asking for reports and starts asking better questions.",
      },
      {
        heading: "Does AI create a confidentiality problem for a law firm?",
        body: "It can, which is why it has to be designed for from the start. The workable pattern keeps client data inside systems the firm controls, keeps an attorney as the reviewer of record, and treats AI output as a draft rather than advice. PRISM does not train models on client data, and for regulated industries like law we build the compliance requirements into the architecture instead of adding them later.",
      },
    ],
    proof: [
      {
        what: "Law firm performance dashboard, 8-attorney firm",
        detail:
          "Real-time attorney performance dashboard tracking KPIs across the firm. Pulls live data via API integration and visualizes caseload distribution, revenue attribution, and individual performance metrics. Built and deployed in 2 days.",
        marketValue: "$15,000-$25,000",
        quote: "This is exactly what I wanted.",
        quoteAuthor: "Managing Partner",
      },
      {
        what: "Immigration law AI system",
        detail:
          "A consultation agent that cut initial consultation time from 90 minutes to 30 minutes. Handles intake screening, document checklist generation, and case eligibility assessment.",
        marketValue: "$15,000-$25,000",
      },
    ],
    faqs: [
      {
        q: "How fast can a law firm get a working AI system?",
        a: "The attorney performance dashboard was built and deployed in 2 days. Larger projects like full CRM integrations or multi-agent systems take 30 to 90 days because they touch more of the practice.",
      },
      {
        q: "Will AI replace attorney judgment?",
        a: "No, and it should not. The systems we build prepare the work: intake screening, checklists, eligibility questions, and performance data. The attorney still reviews, decides, and advises.",
      },
      {
        q: "What does it cost?",
        a: "Our Momentum Sprint is $4,500 for a 90-day accelerator with multiple AI systems deployed. Ongoing partnership starts at $2,500 per month (Core), with Partner from $7,500 per month and Enterprise scoped to the engagement.",
      },
      {
        q: "Do we need to switch practice management software?",
        a: "No. PRISM builds on top of the tools you already use, including Google Workspace, spreadsheets, email platforms, and API-connected systems. That reduces friction and speeds up time to value.",
      },
    ],
  },
  {
    slug: "healthcare-practices",
    targetQuery: "AI consultant for healthcare practices",
    title: "Healthcare Practices",
    metaTitle: "AI for Healthcare Practices: Research and Content | PRISM",
    metaDescription:
      "PRISM builds AI systems for healthcare practices: a clinical literature research agent and a compliant content system across 4 locations. Based in Allentown PA.",
    h1: "AI for healthcare practices",
    answer:
      "Healthcare practices get the most from AI when it handles the reading and writing that pull clinicians away from patients: keeping up with clinical literature and producing consistent patient-facing content. PRISM builds those systems inside the practice and keeps them running. We have built a clinical literature research agent for decision support and a content system serving 3 healthcare businesses across 4 locations.",
    problems: [
      {
        heading: "How can a practice keep up with clinical literature without losing clinic time?",
        body: "Give the searching and summarizing to an agent and keep the judgment with the clinician. The research agent we built searches, summarizes, and synthesizes clinical literature so practitioners can stay current on drug interactions, treatment protocols, and regulatory updates. It connects to PubMed rather than guessing from memory, which matters when the answer feeds a clinical decision. The clinician reads a structured summary and decides what applies.",
      },
      {
        heading: "How does a multi-location practice keep its content consistent?",
        body: "With one content pipeline that knows every brand and every location. When each site writes its own social posts, blog posts, and patient education materials, the voice drifts and compliance review becomes guesswork. A single AI content pipeline with multi-brand management produces consistent, compliant drafts for each location, so review happens in one place against one standard.",
      },
      {
        heading: "Is AI safe to use around patient information?",
        body: "Only when it is designed that way from the start. The workable pattern keeps sensitive information inside systems the practice controls, keeps a licensed professional as the reviewer, and uses AI for research and drafting rather than unsupervised patient communication. PRISM does not train models on client data, and for healthcare clients we build compliance requirements into the architecture instead of adding them later.",
      },
    ],
    proof: [
      {
        what: "Clinical literature research agent, healthcare practice",
        detail:
          "Searches, summarizes, and synthesizes clinical literature for decision support, so practitioners stay current on drug interactions, treatment protocols, and regulatory updates. Built with PubMed integration.",
        marketValue: "$8,000-$12,000",
      },
      {
        what: "Multi-location content system, 3 healthcare businesses and 4 locations",
        detail:
          "Generates consistent, compliant content across 3 healthcare businesses and 4 physical locations, including social media, blog posts, and patient education materials.",
        marketValue: "$2,000-$3,000",
      },
    ],
    faqs: [
      {
        q: "Does PRISM understand healthcare?",
        a: "PRISM was founded by Dr. Jeff Bullock, PharmD, and our portfolio includes builds for healthcare practices, including a clinical literature agent and a multi-location patient content system.",
      },
      {
        q: "Do we need a technical person on staff?",
        a: "No. PRISM clients range from solo practitioners to multi-location healthcare operations, and none of them needed technical expertise to start. We handle the technical work and train your team to use it.",
      },
      {
        q: "What does it cost?",
        a: "Our Momentum Sprint is $4,500 for a 90-day accelerator with multiple AI systems deployed. Ongoing partnership starts at $2,500 per month (Core), with Partner from $7,500 per month and Enterprise scoped for health systems and complex organizations.",
      },
      {
        q: "Where is PRISM based?",
        a: "Allentown, Pennsylvania. We work with practices across the Lehigh Valley and remotely.",
      },
    ],
  },
  {
    slug: "nonprofits-and-faith-based",
    targetQuery: "AI consultant for nonprofits and faith-based organizations",
    title: "Nonprofits, Faith-Based and Economic Development",
    metaTitle: "AI for Nonprofits and Faith-Based Organizations | PRISM",
    metaDescription:
      "PRISM builds AI systems for faith-based groups, K-12 advocacy and economic development: partnership playbooks, advocacy media, audits and strategic plans.",
    h1: "AI for nonprofits, faith-based organizations, and economic development",
    answer:
      "Mission-driven organizations get the most from AI when it multiplies a small team's reach: partnership outreach, campaign media, and the planning work that usually needs outside consultants. PRISM builds those systems with the team and keeps them useful. Our work here includes a partnership playbook for a faith-based organization, advocacy media for a K-12 campaign, and a strategic plan built live with an economic development CEO's leadership team.",
    problems: [
      {
        heading: "How can a small mission-driven team grow partnerships with AI?",
        body: "Turn partnership development into a repeatable system instead of a few people's memory. The playbook we built for a faith-based organization includes outreach templates, partnership tiers, engagement frameworks, and follow-up automation sequences. The team still builds the relationships. The system makes sure every prospective partner gets a clear ask and a timely follow-up.",
      },
      {
        heading: "Can AI help produce campaign media on a nonprofit budget?",
        body: "Yes, when it is used as a production tool with people directing it. For a K-12 advocacy campaign we combined original music composition, lyric generation, and video production with AI tools to deliver a professional advocacy asset at a fraction of traditional production costs. The message and the approval stayed with the campaign.",
      },
      {
        heading: "How should an economic development organization use AI?",
        body: "Start with visibility and planning. We built a website audit dashboard for a regional economic development corporation covering SEO performance, content gaps, accessibility compliance, and competitive positioning. For the same kind of organization, we built a complete strategic plan for positioning a region for a multi-billion dollar investment opportunity, live in front of the CEO's leadership team.",
      },
    ],
    proof: [
      {
        what: "Partnership development playbook, faith-based organization",
        detail:
          "Outreach templates, partnership tiers, engagement frameworks, and follow-up automation sequences for strategic partnership development.",
        marketValue: "$5,000",
        quote: "I'm just beyond impressed... the excellence that it spoke to.",
        quoteAuthor: "Organization Leader",
      },
      {
        what: "AI-produced advocacy media, K-12 advocacy program",
        detail:
          "Original music composition, lyric generation, and video production with AI tools, delivering a professional advocacy asset at a fraction of traditional production costs.",
        marketValue: "$3,000-$5,000",
      },
      {
        what: "Strategic plan built live, regional economic development",
        detail:
          "A complete strategic plan for positioning a region for a multi-billion dollar investment opportunity, built live in front of the CEO's leadership team.",
        marketValue: "$10,000-$15,000",
      },
      {
        what: "Website audit dashboard, regional economic development corporation",
        detail:
          "Analyzes SEO performance, content gaps, accessibility compliance, and competitive positioning.",
        marketValue: "$5,000-$8,000",
      },
    ],
    faqs: [
      {
        q: "Is AI consulting realistic for a nonprofit or ministry budget?",
        a: "It can be. Our Momentum Sprint is $4,500 for a 90-day accelerator with multiple AI systems deployed, and ongoing partnership starts at $2,500 per month (Core). We publish pricing so you can decide before a first call.",
      },
      {
        q: "Will AI make our communications feel less personal?",
        a: "Not if people stay in charge of the message. The systems we build draft, organize, and follow up. Your leaders still decide what is said and build the relationships.",
      },
      {
        q: "Can PRISM train our staff and volunteers?",
        a: "Yes. Workshops for team and organizational AI training are $15,000, and every partnership tier includes unlimited team access.",
      },
      {
        q: "Where is PRISM based?",
        a: "Allentown, Pennsylvania. We work with organizations across the Lehigh Valley and remotely.",
      },
    ],
  },
];
