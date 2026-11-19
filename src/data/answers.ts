/**
 * Answer pages: one buyer question per page, answer-shaped for Google AI
 * Overviews and AI answer engines.
 *
 * CONTENT RULES (same as verticals.ts):
 *  1. The direct answer is the first two sentences of `answer`.
 *  2. Every PRISM fact traces to src/data/portfolio.ts, pricing.ts or faq.ts
 *     (location and service area also appear on /lehigh-valley-ai-consulting).
 *     No invented stats, studies, percentages, client names or results.
 *  3. Vendor-neutral: name tool categories, not paid endorsements.
 *  4. No hour counts for PRISM services. No em dashes. No "PRISM platform".
 *  5. `related` paths under /ai-for/ for law-firms, healthcare-practices and
 *     nonprofits-and-faith-based only resolve once verticals.new.ts is merged
 *     into verticals.ts.
 */

export type Answer = {
  slug: string;
  question: string;
  metaTitle: string;
  metaDescription: string;
  answer: string;
  sections: { heading: string; body: string }[];
  faqs: { q: string; a: string }[];
  related: string[];
  /** ISO date the page was last reviewed; defaults to ANSWERS_UPDATED. */
  updated?: string;
  published?: string;
};

/** Last full review of these pages (shown on-page and in the sitemap). */
export const ANSWERS_UPDATED = "2026-11-19";

export const answers: Answer[] = [
  {
    slug: "how-to-choose-an-ai-consulting-partner",
    question: "How do I choose an AI consulting partner for my business?",
    metaTitle: "How to Choose an AI Consulting Partner | PRISM",
    metaDescription:
      "Choose an AI consulting partner that builds working systems, shows real past builds, publishes pricing, and trains your team. A plain checklist for buyers.",
    answer:
      "Choose the partner who can show you working systems they built for businesses like yours, not just a strategy deck. Then check three things: whether they build or only advise, whether pricing is clear before the first call, and whether your team will be able to run what they leave behind. A good partner starts with one painful workflow, ships something real quickly, and earns the next project.",
    sections: [
      {
        heading: "Ask to see real builds, not case study slogans",
        body: "The fastest filter is proof. Ask for specific systems the consultant built, what each one does, and who uses it today. Vague answers like \"we helped a client transform operations\" tell you nothing. A credible partner can describe the dashboard, the agent, or the automation in plain terms, explain what it replaced, and tell you what kind of business it was built for. If every example is a workshop or a report, you are hiring an advisor, not a builder. That may be fine for your situation, but know which one you are buying before you sign anything.",
      },
      {
        heading: "Check whether they build or only recommend",
        body: "Many AI consultants stop at strategy. They name opportunities and hand you a document, and your team is left to find someone who can actually build it. Ask directly: who writes the prompts and code, configures the tools, and deploys the system? Who fixes it when it breaks, and how quickly? A partner who builds will talk about your data, your existing tools, and what gets deployed first. A partner who only advises will talk about frameworks, maturity models, and roadmaps. Both answers are useful information. Only one of them tells you that work will actually change.",
      },
      {
        heading: "Look for clear pricing and a small first step",
        body: "You should know roughly what an engagement costs before you commit serious time to it. Partners who publish pricing make comparison easy, and partners who insist on a long paid discovery phase before any build deserve a harder look. The best first step is small and concrete: one workflow, one system, a short timeline, and a clear picture of what you will have at the end. If that first build works, you have real evidence for the next decision instead of a promise. If it does not, you found out early and cheaply.",
      },
      {
        heading: "Make sure your team can run what gets built",
        body: "A system nobody understands becomes shelfware the day the consultant leaves. Ask how the partner trains your people, whether your whole team has access to them between sessions, and where the systems will run. Prefer partners who build on the tools you already use, such as your email, spreadsheets, CRM, and document storage, rather than asking you to switch everything at once. Ask, too, how they handle your data and whether they train models on it. The right partner leaves your team more capable, not more dependent on one outside expert.",
      },
    ],
    faqs: [
      {
        q: "Should I pick a local AI consultant or a national firm?",
        a: "Pick the one with relevant builds and a working style that fits your team. Being local can help with in-person sessions and community knowledge, but proof of real systems matters more than geography.",
      },
      {
        q: "What red flags should I watch for?",
        a: "No examples of deployed systems, pricing that only appears after a long discovery phase, promises of guaranteed results, and plans that require replacing all of your current tools.",
      },
      {
        q: "How does PRISM approach a new client?",
        a: "The first session maps current operations, identifies the highest-impact AI opportunities, and outlines what we will build first. Many clients see a working prototype or completed build within the first one to two sessions.",
      },
    ],
    related: ["/portfolio", "/how-it-works", "/contact"],
  },
  {
    slug: "ai-consulting-vs-ai-implementation",
    question: "AI consulting vs AI implementation services: what's the difference?",
    metaTitle: "AI Consulting vs AI Implementation: The Difference | PRISM",
    metaDescription:
      "AI consulting decides where AI should go in your business. AI implementation builds and deploys it. Here is how to tell them apart and which you need first.",
    answer:
      "AI consulting decides what to do with AI: which problems to solve, in what order, and with what risks. AI implementation is the work of building, connecting, and deploying the systems that actually do it. Most small businesses need both from the same team, because a plan with no builder stalls and a builder with no plan automates the wrong things.",
    sections: [
      {
        heading: "What AI consulting covers",
        body: "Consulting is the thinking layer. It looks at your operations, finds where repetitive knowledge work, research, reporting, or follow-up eats your team's time, and ranks those opportunities by impact and difficulty. It also covers the guardrails: what data AI can touch, who reviews its output, and which decisions stay with people. Good consulting is specific to your business and ends with a short list of priorities and a first move. On its own, though, consulting does not change how work gets done on Monday morning. Somebody still has to build what was decided.",
      },
      {
        heading: "What AI implementation covers",
        body: "Implementation is the building layer. It means configuring tools, writing the prompts and code, connecting AI to your CRM, email, spreadsheets, or document storage, testing on real data, and deploying something your team uses every day. It also includes the unglamorous parts that decide whether a system survives: fixing what breaks, adjusting when your process changes, documenting how it works, and training the people who rely on it. The deliverable is a working system in daily use, not a recommendation or a demo that only works once.",
      },
      {
        heading: "Why splitting them often fails",
        body: "When strategy and building come from different places, things get lost in the handoff. The strategist names ten opportunities, nobody owns the build, and a quarter later the business is back where it started with a document on a shared drive. Or a builder automates a process exactly as it exists today, when it should have been redesigned first. Keeping both under one team means the people who decided what to build are accountable for whether it works, and the people building it understand why it matters.",
      },
      {
        heading: "How PRISM handles both",
        body: "PRISM does both: we identify the right solutions and then build them. Clients get a working system deployed to their infrastructure, not a PDF with suggestions. Our portfolio includes deployed systems across law firms, healthcare practices, economic development organizations, and more. Examples include an immigration law consultation agent that handles intake screening and document checklists, a live attorney performance dashboard built and deployed in 2 days, and a full CRM and AI business system for a capital advisory firm. Each started with a strategy conversation and ended with something the client uses.",
      },
    ],
    faqs: [
      {
        q: "Can I hire only an AI implementation firm?",
        a: "Yes, if you already know exactly what you want built and why. Most small businesses benefit from at least a short strategy step first so the build targets the right workflow.",
      },
      {
        q: "Is AI consulting worth it without implementation?",
        a: "It can help a team that has its own technical staff to carry out the plan. Without someone to build, a strategy document rarely changes daily work.",
      },
      {
        q: "How long does implementation take?",
        a: "It depends on complexity. PRISM built an attorney performance dashboard in 2 days, while larger projects like full CRM integrations take 30 to 90 days.",
      },
    ],
    related: ["/how-it-works", "/portfolio", "/ai-for/law-firms"],
  },
  {
    slug: "ai-tools-for-small-service-businesses-on-a-budget",
    question: "Which AI tools give a small service business real value on a budget?",
    metaTitle: "Budget AI Tools for Small Service Businesses | PRISM",
    metaDescription:
      "The AI tools that pay off first for a small service business: a general AI assistant, meeting transcription, and automation that links tools you already use.",
    answer:
      "For most small service businesses, the best value comes from three tool categories: a general AI assistant on a paid plan, a meeting recorder that produces transcripts, and an automation tool that connects the software you already use. Those cover writing, research, follow-up, and handoffs between tools. Add specialized tools only after you know exactly which workflow is still slow.",
    sections: [
      {
        heading: "Start with one general AI assistant",
        body: "A paid plan for one of the major AI assistants handles drafting emails, summarizing documents, preparing for meetings, and analyzing spreadsheets. Pick one and get your team fluent in it before adding anything else. Most of the early value comes from people using it every day on real work, not from owning more subscriptions. Look for plans that let you organize work into projects with shared files and instructions, so the assistant knows your business, and check the privacy controls before anyone uploads client information. One well-used tool beats five tools people forget to open.",
      },
      {
        heading: "Capture your conversations",
        body: "Service businesses run on conversations: sales calls, client sessions, and team meetings. A meeting transcription tool turns those into searchable text, and an AI assistant turns that text into recaps, follow-up emails, and task lists. This is one of the least expensive high-value setups available, because it works on information you are already producing. PRISM has built this pattern for clients, including call capture for a real estate agent that feeds a deal analysis workflow, and a recording-to-content pipeline for a business coach that turns every session into client-ready content.",
      },
      {
        heading: "Connect the tools you already pay for",
        body: "Many small businesses already own a CRM, an email platform, a scheduling tool, and a form builder that do not talk to each other. An automation tool that passes data between them removes copy-and-paste work and missed handoffs, and AI steps can be added inside those automations to draft, sort, or summarize. For an event producer, PRISM connected ticketing, website, and email marketing tools so registrations flowed into follow-up automatically. Connecting what you have usually beats buying something new, and it keeps your team in software they already know.",
      },
      {
        heading: "Hold off on custom builds until the gap is clear",
        body: "Custom AI agents and dashboards are worth it when a specific, repeated workflow still costs real time after the basics are in place. Examples include intake screening, research briefs, and performance reporting. Build those once you can name the workflow, who does it, how often it happens, and what good output looks like. Buying advanced tools before that point is how small businesses end up paying for software nobody opens. When the gap is clear, a focused custom build is often the highest-value step, because it is shaped around exactly how your business works.",
      },
    ],
    faqs: [
      {
        q: "Do I need a different AI tool for every task?",
        a: "No. One general assistant, a transcription tool, and an automation tool cover most early needs. Add more only for a specific gap.",
      },
      {
        q: "Are free AI plans good enough?",
        a: "They are fine for testing. For daily business use, paid plans usually offer stronger models, more privacy controls, and features like shared projects.",
      },
      {
        q: "Can PRISM work with the tools I already use?",
        a: "Yes. PRISM builds on top of tools like Google Workspace, Zoho, spreadsheets, and email platforms, so you do not have to switch platforms.",
      },
    ],
    related: ["/ai-readiness-scorecard", "/portfolio", "/how-it-works"],
  },
  {
    slug: "how-much-does-ai-consulting-cost-small-business",
    question: "How much does AI consulting cost for a small business?",
    metaTitle: "How Much Does AI Consulting Cost? Small Business Pricing",
    metaDescription:
      "AI consulting cost depends on scope: a fixed-price sprint, a monthly partnership, or a one-time workshop. Here is what drives price and PRISM's published rates.",
    answer:
      "AI consulting for a small business is usually priced as a fixed-scope project, a monthly partnership, or a one-time workshop, and the right model depends on whether you need one system or ongoing builds. PRISM publishes its rates: a Momentum Sprint is $4,500 for a 90-day accelerator, and ongoing partnership starts at $2,500 per month (Core). Scope, integrations, and compliance needs drive the rest.",
    sections: [
      {
        heading: "The three common pricing models",
        body: "Project pricing covers a defined scope, such as one agent, one dashboard, or one integration, for a set fee. It suits a business with one clear problem. Monthly partnerships cover ongoing strategy and continuous builds, which suits businesses that want AI improving several workflows over time and want someone accountable for keeping systems current. Workshops and training sessions are priced per engagement and focus on teaching your team rather than building systems. Many businesses start with a project and move to a partnership once the first build proves itself in daily use.",
      },
      {
        heading: "What drives the price",
        body: "Scope drives cost more than company size. A single research agent or reporting dashboard is a smaller job than a full CRM and AI business system that touches lead scoring, follow-up, document generation, and pipeline management. Integration work matters too: connecting to clean, accessible data is faster than untangling scattered spreadsheets and disconnected tools. Compliance needs in regulated industries like law and healthcare add design work up front, because data handling and human review have to be built into the architecture. Ask any consultant to show you which of these factors is driving their quote.",
      },
      {
        heading: "PRISM's published pricing",
        body: "PRISM publishes its pricing so you know the cost before your first call. The Momentum Sprint is $4,500 for a 90-day accelerator with multiple AI systems built and deployed, plus a transformation roadmap. Ongoing partnership has three tiers by scope: Core from $2,500 per month, Partner from $7,500 per month, and Enterprise, which is scoped to the engagement for complex organizations. Workshops for team and organizational AI training are $15,000, and keynote speaking engagements are $20,000. You pick the tier by the scope you need, not by the size of your company.",
      },
      {
        heading: "How to judge whether it is worth it",
        body: "Compare the price to what the system replaces and to what it would cost to commission the same system separately. PRISM documents a market value range for each build in its portfolio, alongside what the client paid, so you can evaluate the return yourself. Ask any consultant you consider to do the same, and ask what you will have in hand at the end of the engagement. If they cannot describe the finished system in plain terms, the price is hard to judge at any level, whether it looks cheap or expensive.",
      },
    ],
    faqs: [
      {
        q: "Is there a cheaper way to start?",
        a: "Start by getting your team fluent in a general AI assistant on a paid plan. When a specific workflow still costs real time, that is when a consulting engagement pays off.",
      },
      {
        q: "What does the PRISM monthly partnership include?",
        a: "Every tier includes weekly strategy sessions with Dr. Jeff, continuous AI system development and deployment, a dedicated execution team, unlimited team access, and quarterly roadmap reviews.",
      },
      {
        q: "Are there hidden fees?",
        a: "PRISM publishes Core, Partner, Sprint, and add-on pricing up front. Enterprise scope is set in a brief conversation because it is unique to each organization.",
      },
    ],
    related: ["/how-it-works", "/results", "/contact"],
  },
  {
    slug: "small-business-ai-adoption-strategy",
    question: "What should a small business's AI adoption strategy look like?",
    metaTitle: "Small Business AI Adoption Strategy: A Simple Plan | PRISM",
    metaDescription:
      "A small business AI adoption strategy should start with one costly workflow, build one working system, train the team on it, and expand from what works.",
    answer:
      "A small business AI adoption strategy should start with one expensive, repeated workflow, put one working system on it, and train the people who do that work to use it. Expand only after the first system is part of daily work. Skip the hundred-item roadmap; a short list of workflows, an owner for each, and simple rules for data and review are enough.",
    sections: [
      {
        heading: "Pick the workflow, not the tool",
        body: "Start by listing the tasks your most expensive people repeat every week where the output looks similar each time. Research briefs, proposals, meeting follow-up, intake, and reporting are common candidates. Rank them by how much time they cost and how often they happen, then pick the one at the top. The first AI project should target that workflow, with a named owner who cares whether it works. Choosing a tool first and then hunting for a use usually leads to scattered experiments that never become part of daily work.",
      },
      {
        heading: "Build one working system early",
        body: "Momentum matters more than completeness. One system your team actually uses teaches you more about your data, your process, and your people than months of planning. Keep the first scope tight enough to finish quickly, and define in advance what good output looks like so you can tell whether it worked. When it does, you have proof inside your own business, which makes the next decision easier and gets skeptical team members on board. When it does not, you learn what to fix before you have spent much.",
      },
      {
        heading: "Set simple rules for data and review",
        body: "Decide early what information AI tools may access, which accounts and plans the team uses, and who reviews AI output before it reaches a customer. In regulated work, keep a human as the reviewer of record and keep sensitive data inside systems you control. These rules do not need to be long. They need to be clear enough that people use AI confidently instead of either avoiding it or using it carelessly on personal accounts. Revisit them when you add a new system or a new kind of data.",
      },
      {
        heading: "Train the whole team on real work",
        body: "Adoption fails when one enthusiast uses AI and everyone else watches. Train the people who own each workflow, on their own tasks, with the actual tools they will use. Then review what is working on a regular schedule, retire what is not, and pick the next workflow. PRISM's partnership tiers include unlimited team access and quarterly roadmap reviews for this reason: adoption is a habit that has to be maintained, not a launch event. The strategy is working when AI shows up in ordinary weekly work without anyone announcing it.",
      },
    ],
    faqs: [
      {
        q: "How many AI projects should a small business start with?",
        a: "One. Get one system into daily use, then add the next. Running several pilots at once usually spreads attention too thin.",
      },
      {
        q: "Do we need an AI policy before we start?",
        a: "You need a short set of rules on data access and human review. A long policy document is not required to begin.",
      },
      {
        q: "Who should own AI adoption internally?",
        a: "A leader who understands the workflows being changed. Technical skill helps but is not required when a partner handles the building.",
      },
    ],
    related: ["/ai-readiness-scorecard", "/how-it-works", "/activation"],
  },
  {
    slug: "what-does-an-ai-consultant-do",
    question: "What does an AI consultant actually do?",
    metaTitle: "What Does an AI Consultant Actually Do? | PRISM",
    metaDescription:
      "An AI consultant finds where AI can solve real business problems, then designs, builds and deploys the systems. Here is what the work looks like day to day.",
    answer:
      "An AI consultant identifies where artificial intelligence can solve real business problems, then designs and, if they are a builder, deploys the systems that solve them. The work runs from mapping your operations and choosing the first workflow to building agents, dashboards, and automations, training your team, and keeping those systems working as the business and the tools change. The best ones build what they recommend.",
    sections: [
      {
        heading: "Mapping the business",
        body: "The work starts with understanding how your business actually runs. That means looking at where time goes, which tasks repeat, where information gets stuck between people or tools, and which decisions are made without good data. A good consultant asks about your real week, not your org chart, and talks to the people doing the work as well as the owner. The output is a short, ranked list of opportunities where AI can make a measurable difference, along with the risks and data questions each one raises.",
      },
      {
        heading: "Designing and building systems",
        body: "Builder consultants then design and deploy the systems. Common examples include AI agents that research or screen intake, dashboards that pull live data into one view, content pipelines that turn recordings into usable material, and automations that connect CRM, email, and scheduling tools. At PRISM that has included a business valuation research agent that pulls comparable transactions and benchmarks into structured briefs, a real-time performance dashboard for an 8-attorney law firm, and a full CRM and AI business system for a capital advisory firm.",
      },
      {
        heading: "Training the team and setting guardrails",
        body: "A system only matters if people use it well. AI consultants train the team on the new workflow, set rules for what data AI can touch, and define where a human reviews output before it reaches a client. In regulated industries, they design compliance into the system from the start rather than adding it later. They also watch how people actually use the system in the first weeks, because that is where confusion, workarounds, and quiet abandonment show up. Fixing those early is often what separates a lasting system from an abandoned one.",
      },
      {
        heading: "Keeping systems running",
        body: "Businesses change, and AI tools change quickly. An ongoing AI consultant adjusts systems when processes shift, replaces tools that fall behind, and adds the next build once the last one is in daily use. That is the difference between a one-time project and a partnership: the work keeps compounding instead of slowly going stale. It also means someone is accountable when a model update changes output quality or an integration breaks. For a small business without technical staff, that ongoing ownership is often worth as much as the original build.",
      },
    ],
    faqs: [
      {
        q: "Is an AI consultant the same as a software developer?",
        a: "Not exactly. A developer builds to a specification. An AI consultant also decides what should be built, why, and in what order, and builder consultants do both.",
      },
      {
        q: "Do I need technical knowledge to work with one?",
        a: "No. Your job is to explain your problems, show up to sessions, and give feedback. The consultant handles the technical work.",
      },
      {
        q: "What kinds of systems does PRISM build?",
        a: "AI agents, performance dashboards, content systems, automation pipelines, CRM integrations, research tools, and interactive applications.",
      },
    ],
    related: ["/portfolio", "/how-it-works", "/ai-for/financial-advisors"],
  },
  {
    slug: "find-an-ai-consulting-company-that-delivers-results",
    question:
      "How do I find an AI consulting company that delivers results, not just recommendations?",
    metaTitle: "Find an AI Consulting Firm That Builds, Not Just Advises",
    metaDescription:
      "To find an AI consulting firm that delivers results, ask for deployed systems, who builds them, what ships first, and how value is tracked. A practical guide.",
    answer:
      "Look for a firm that can show deployed systems with a clear description of what each one does, and that commits to building something real early in the engagement. Ask who does the building, what ships first, and how value is documented. A firm that delivers results will answer with specifics; a firm that sells recommendations will answer with frameworks and maturity models.",
    sections: [
      {
        heading: "Ask what they deployed, not what they advised",
        body: "Ask every firm the same question: name three systems you built that clients use today. Listen for specifics about what each system does, what it connects to, and what it replaced. A firm focused on results will describe dashboards, agents, and automations in plain language, and will tell you what kind of business uses them. A firm focused on recommendations will describe assessments, roadmaps, and workshops. Both have a place, but only one changes daily work, and you should know which one you are paying for before you sign.",
      },
      {
        heading: "Ask what ships first",
        body: "Ask what you will have in hand after the first few sessions. If the answer is a report, expect more reports. Firms that build tend to commit to a working prototype or first system early, because a real build is the fastest way to learn what your business needs and where your data is messy. PRISM's first session maps operations, identifies the highest-impact opportunities, and outlines the first build, and many clients see a working prototype or completed build within the first one to two sessions.",
      },
      {
        heading: "Ask how value is tracked",
        body: "Results need a yardstick agreed on before the work starts. Ask how the firm measures what a build is worth: time saved on a specific task, a faster turnaround for clients, fewer missed follow-ups, or what the system would cost to commission separately. Ask to see how they reported value to past clients. PRISM documents a market value range for each portfolio build alongside what the client paid, so prospects can judge the return for themselves rather than taking a sales claim on faith.",
      },
      {
        heading: "Check that the team can keep it running",
        body: "Delivery does not end at launch. Ask who maintains the system, how your team gets trained, what happens when a tool or model changes, and how quickly problems get fixed. Ask whether past systems are still in use months later, because that is the real measure of results. Firms that deliver stay accountable for whether the system is still working in ordinary weekly use, not just whether it impressed people on demo day. If a firm cannot answer these questions clearly, treat that as an answer in itself.",
      },
    ],
    faqs: [
      {
        q: "Are AI assessments a waste of money?",
        a: "Not always. A short assessment is useful if it leads directly to a build. It is a poor investment when it is the only deliverable.",
      },
      {
        q: "How quickly should a good firm deliver something?",
        a: "It depends on scope, but a single system can often be built in days. PRISM built an attorney performance dashboard in 2 days.",
      },
      {
        q: "Should I expect guaranteed results?",
        a: "No honest firm can guarantee outcomes. Expect clear scope, working systems, and transparent tracking of what each build does.",
      },
    ],
    related: ["/results", "/portfolio", "/how-it-works"],
  },
  {
    slug: "budget-for-ai-tools-vs-hiring-staff",
    question: "How much should a small business budget for AI tools vs hiring staff?",
    metaTitle: "AI Tools vs Hiring Staff: How to Budget | PRISM",
    metaDescription:
      "Budget for AI by workflow, not headcount. Compare a role's cost to the tools and build needed to cover its repeatable work, and keep people on judgment work.",
    answer:
      "Budget by workflow, not by headcount: list the repeatable work a new hire would do, and price what it would take for AI tools plus a build to cover that work. AI is usually the cheaper option for structured, repeated tasks, while people remain the better investment for judgment, relationships, and work that changes every time. Most businesses end up with both.",
    sections: [
      {
        heading: "Break the role into tasks",
        body: "Before posting a job, write down what the person would actually do each week. Separate the structured, repeatable work, such as data entry, first drafts, research, scheduling, and report preparation, from the judgment work, such as client conversations, decisions, and handling exceptions. Be honest about the split, because job descriptions tend to understate the routine work. The structured share is what AI can realistically absorb. The judgment share is what still needs a person, and it is often the part of the role you most wanted to hire for.",
      },
      {
        heading: "Price the AI option honestly",
        body: "The AI option is more than subscriptions. Include the tool plans, the cost of building and connecting systems to your data, the time it takes to train your team, and ongoing upkeep as tools change. Subscriptions for a general AI assistant and an automation tool are modest compared with payroll. Custom agents or dashboards cost more up front but keep working without adding headcount. Compare that full cost to salary, benefits, recruiting, and onboarding for the role, and to how long it would take a new person to become productive.",
      },
      {
        heading: "Redesign roles around judgment",
        body: "The best result is often not a choice between AI and people, but a different hire. For a logistics client, PRISM built resume screening with a scoring rubric that ranked 45+ candidates in a single 30-minute session and produced 5-minute pre-interview prep, shifting hiring from headcount to judgment-only roles. AI handled the repeatable screening so people could focus on the decisions. The same idea applies elsewhere: let AI take the structured share of a role, and hire for the judgment, relationships, and accountability that remain.",
      },
      {
        heading: "Start small and measure",
        body: "Do not cancel a hire on a hunch. Put AI on one workflow from the role, run it for a few weeks, and see how much of that work it really covers and how much review it still needs. If it covers most of the structured work, you may need a smaller or different hire. If it does not, you have learned that cheaply before committing to either path. Either way, you will write a sharper job description, because you will know exactly which parts of the work need a person.",
      },
    ],
    faqs: [
      {
        q: "Can AI replace an administrative assistant?",
        a: "It can cover a large share of structured admin work, such as drafting, summarizing, and scheduling. Exceptions, relationships, and judgment calls still need a person.",
      },
      {
        q: "What is a reasonable first AI budget?",
        a: "Start with paid plans for a general AI assistant and an automation tool, then fund a build once you have identified a specific workflow worth automating.",
      },
      {
        q: "What does PRISM cost compared with a hire?",
        a: "PRISM's Core partnership starts at $2,500 per month and includes weekly strategy, continuous builds, a dedicated execution team, and unlimited team access.",
      },
    ],
    related: ["/how-it-works", "/results", "/ai-readiness-scorecard"],
  },
  {
    slug: "get-recommended-by-chatgpt-and-ai-search",
    question: "How do I get my business recommended by ChatGPT and AI search?",
    metaTitle: "How to Get Recommended by ChatGPT and AI Search | PRISM",
    metaDescription:
      "AI search recommends businesses it can verify. Publish pages that answer buyer questions directly, keep business details consistent, and show real proof.",
    answer:
      "AI search tools recommend businesses they can find, understand, and verify. Publish pages that answer the exact questions your buyers ask in the first two sentences, keep your name, address, phone, and services consistent everywhere you are listed, and show specific proof of work. The durable approach is being clearly and accurately described across the web, then checking regularly how AI tools describe you.",
    sections: [
      {
        heading: "Answer the buyer's question directly",
        body: "AI answer engines pull from pages that state a clear answer near the top. If a buyer asks how much a service costs or what it includes, your page should answer that in the opening sentences, not after three paragraphs of introduction. Use the question as the heading, give the direct answer first, then the detail and the caveats. One page per important question usually works better than one long page that answers everything vaguely. Write in plain language, because the same clarity that helps a busy buyer helps a system summarizing your page.",
      },
      {
        heading: "Be consistent everywhere you are listed",
        body: "AI tools cross-check what they read. Your business name, address, phone number, website, and service description should match on your site, your Google Business Profile, industry directories, chamber listings, and social profiles. Conflicting details make it harder for a system to be confident about who you are, and a business it is unsure about is a business it is less likely to recommend. Audit your listings once, fix the mismatches, and assign someone to keep them current whenever your details or services change.",
      },
      {
        heading: "Show specific, verifiable proof",
        body: "Generic claims like \"trusted by many clients\" give an AI system nothing to cite. Specific descriptions do: what you built or delivered, for what kind of client, and with what result. Keep client names private if you need to, and describe them by role and industry instead. Never inflate numbers or round them up. A claim that cannot be supported can damage trust with both people and the systems that summarize you, and once an inaccurate claim is repeated across the web it is hard to pull back.",
      },
      {
        heading: "Use structured data and keep pages current",
        body: "Structured data markup, such as organization, local business, and FAQ markup, helps search systems read your pages accurately. Keep facts up to date, especially pricing, services, location, and contact details, because stale information gets repeated by the tools that read it. Then check periodically by asking AI tools the questions your buyers ask and noting whether, and how, your business appears. Treat what you find as feedback on which questions your site does not yet answer clearly, and write those pages next.",
      },
    ],
    faqs: [
      {
        q: "Can I pay to be recommended by ChatGPT?",
        a: "Do not count on buying your way into AI answers. The approach that lasts is clear, consistent, verifiable information about your business across the web.",
      },
      {
        q: "Does traditional SEO still matter for AI search?",
        a: "Yes. Pages that are crawlable, well structured, and clearly answer questions tend to help in both traditional search and AI answers.",
      },
      {
        q: "How long does it take to show up in AI answers?",
        a: "It varies and is not guaranteed. Expect it to take time for new pages to be discovered and trusted.",
      },
    ],
    related: ["/how-it-works", "/contact", "/lehigh-valley-ai-consulting"],
  },
  {
    slug: "what-is-an-ai-readiness-assessment",
    question: "What is an AI readiness assessment and do I need one?",
    metaTitle: "What Is an AI Readiness Assessment? Do You Need One?",
    metaDescription:
      "An AI readiness assessment checks your workflows, data, tools, and team to find where AI fits first. Here is what it covers and when a short one is enough.",
    answer:
      "An AI readiness assessment is a structured look at your workflows, data, tools, and team to decide where AI will help first and what needs fixing before it can. Most small businesses need a short one, not a long one: enough to pick the first workflow and spot obvious blockers, followed quickly by an actual build that tests the conclusions on real work.",
    sections: [
      {
        heading: "What an assessment covers",
        body: "A useful assessment looks at four things. Workflows: which tasks repeat and cost the most time. Data: where your information lives, how organized it is, and whether AI can reach it. Tools: what software you already pay for and how well it connects. People: who will use AI, how comfortable they are, and who reviews the output. The result should be a ranked list of opportunities, any blockers that need fixing first, and a clear first step that someone owns. If it ends without a first step, it is not finished.",
      },
      {
        heading: "When you need one",
        body: "An assessment is most valuable when you know AI should help but cannot say where to start, when several leaders disagree on priorities, or when you work in a regulated industry and need to settle data and review rules first. It also helps when past AI experiments fizzled and you want to understand why before trying again. If you already know exactly which workflow is painful and where its data lives, you may be ready to build without a formal assessment, and the build itself will teach you the rest.",
      },
      {
        heading: "When it becomes a trap",
        body: "Assessments go wrong when they become the product. A long paid discovery that ends in a report, with no build attached, often leaves a business exactly where it started, with less budget and less patience for the next attempt. Keep the assessment short and tie it directly to a first build with a clear scope. If a consultant cannot tell you what will be built after the assessment, ask why. If the answer is another phase of discovery, consider whether you are buying progress or just more analysis.",
      },
      {
        heading: "A free place to start",
        body: "PRISM offers a free AI Readiness Scorecard on our site that asks a few quick questions and points you toward where AI can help most. It is a starting point for a conversation, not a full assessment, and it takes very little time. For a deeper look, the first PRISM session is a strategy call that maps your current operations, identifies the highest-impact AI opportunities, and outlines what we would build first. Many clients see a working prototype or completed build within the first one to two sessions.",
      },
    ],
    faqs: [
      {
        q: "How long should an AI readiness assessment take?",
        a: "For a small business, it should be short and lead straight into a first build. Long discovery phases rarely add enough to justify the delay.",
      },
      {
        q: "Does my data need to be perfect before using AI?",
        a: "No. It needs to be reachable and reasonably organized for the first workflow. Data cleanup can happen alongside the first build.",
      },
      {
        q: "Is the PRISM scorecard really free?",
        a: "Yes. The AI Readiness Scorecard on our site is a free assessment.",
      },
    ],
    related: ["/ai-readiness-scorecard", "/how-it-works", "/contact"],
  },
  {
    slug: "how-business-leaders-approach-generative-ai-adoption",
    question: "How do successful business leaders approach generative AI adoption?",
    metaTitle: "How Business Leaders Approach Generative AI Adoption",
    metaDescription:
      "Leaders who adopt generative AI well use it themselves, tie it to specific workflows, set clear review rules, and build team habits instead of one-off pilots.",
    answer:
      "Leaders who adopt generative AI well use it personally first, then point it at specific, costly workflows rather than general experimentation. They set simple rules for data and human review, train the whole team on real work, and check whether each system is still used weeks later. They treat AI as an operating habit for the business, not a one-time project.",
    sections: [
      {
        heading: "They use it themselves first",
        body: "A leader who uses AI daily makes better decisions about where it fits. Drafting, summarizing meetings, preparing for conversations, and analyzing documents give a leader a feel for what AI does well and where it fails or invents things. That firsthand experience keeps expectations realistic, which protects the team from both hype and dismissal. It also signals that AI is part of how the business works, not a side project for whoever happens to be curious. Teams take their cue from what the leader actually does, not what the leader announces.",
      },
      {
        heading: "They tie AI to workflows, not hype",
        body: "Instead of asking how to use AI in general, they ask which work costs the most and repeats the most. Research, reporting, proposals, intake, training, and follow-up are common answers. Each becomes a candidate for a specific system with an owner and a definition of good output. This keeps adoption grounded in business value rather than in whichever tool is in the news this month. It also makes progress measurable, because each workflow has a before and after that the team can see for itself.",
      },
      {
        heading: "They keep humans accountable",
        body: "Successful leaders decide where AI drafts and where people decide. In client-facing and regulated work, a person stays the reviewer of record, AI output is treated as a draft, and sensitive data stays in systems the business controls. Clear rules make the team more willing to use AI, because people know what is allowed and who is responsible if something goes wrong. Leaders who skip this step tend to get one of two outcomes: a team that avoids AI out of caution, or one that uses it carelessly.",
      },
      {
        heading: "They build habits across the whole team",
        body: "One power user is not adoption. Leaders who get lasting value train everyone who owns a workflow, on their own work, and revisit progress on a regular schedule. They retire tools nobody uses and double down on the ones that stick. One PRISM build for an advisory firm, a custom client decision-matrix app with analytics dashboards, is in active use with the firm's internal coaching group: whole-team AI adoption rather than a one-off tool. That is the pattern to aim for across the business.",
      },
    ],
    faqs: [
      {
        q: "Should leaders delegate AI adoption to IT?",
        a: "IT can handle tools and security, but leaders should choose the workflows and set expectations. Adoption is an operations decision as much as a technical one.",
      },
      {
        q: "What is the biggest mistake leaders make with generative AI?",
        a: "Running scattered pilots with no owner and no link to a costly workflow. Those rarely survive past the first quarter.",
      },
      {
        q: "How do leaders get skeptical teams on board?",
        a: "Build one system that removes a task the team dislikes, train people on it with their own work, and let the result make the case.",
      },
    ],
    related: ["/ai-for/financial-advisors", "/portfolio", "/how-it-works"],
  },
  {
    slug: "ai-for-sales-process-automation-where-to-start",
    question: "AI for sales process automation: where to start?",
    metaTitle: "AI Sales Process Automation: Where to Start | PRISM",
    metaDescription:
      "Start AI sales automation with call capture and follow-up, then lead scoring and pipeline management in your CRM. Here is a practical order for small teams.",
    answer:
      "Start where deals leak: capturing what was said on sales calls and turning it into fast, specific follow-up. Once that works, use AI inside your CRM for lead scoring, automated follow-up sequences, and pipeline visibility, and use it to train your team on objections. Do not start with automated cold outreach at volume; start with the conversations you already have.",
    sections: [
      {
        heading: "Capture every sales conversation",
        body: "Record calls with a meeting transcription tool, with the other party's consent, and have an AI assistant turn each transcript into a summary, next steps, and a draft follow-up email. This alone makes follow-up faster and more specific, because it reflects what the buyer actually said. For a real estate agent, PRISM built call capture that feeds a 5-step analysis prompt and an investment-property workflow covering comps, ARV, ROI, and financing, delivered to buyers in minutes instead of hours. The agent's own words about it: \"He made it very easy, and I'm now using his processes.\"",
      },
      {
        heading: "Automate follow-up and lead scoring in the CRM",
        body: "Next, connect AI to your CRM so leads are scored, routed, and followed up consistently. Automated follow-up sequences keep warm leads from going cold when the team gets busy, and lead scoring helps your team spend time on the prospects most likely to move. Document generation can prepare proposals and agreements from CRM data. For a capital advisory firm, PRISM built a full CRM and AI business system with AI-powered lead scoring, automated follow-up sequences, document generation, and pipeline management, giving the firm an operational backbone from CRM to close.",
      },
      {
        heading: "Train the team on objections",
        body: "AI is a strong practice partner for sales teams. It can play a buyer, raise objections, and give feedback without anyone's pride on the line, and reps can practice as often as they like. Build a shared library of the objections your team actually hears, with tested responses, and turn it into practice rounds. For a national insurance sales organization, PRISM built AI-run training games and a 62-objection handling playbook used to train 200+ agents in a single session, turning all-night curriculum prep into one-session delivery.",
      },
      {
        heading: "Keep humans on the relationship",
        body: "Automation should prepare and remind, while people sell. Keep a person reviewing anything that goes to a prospect, especially early on, and watch reply quality, not just volume. If automated messages start sounding generic, pull back and make them more specific to each conversation. Buyers can tell when they are in a sequence. Sales automation pays off when it gives your team more time for real conversations and makes every follow-up more relevant, not when it multiplies the number of messages going out under your name.",
      },
    ],
    faqs: [
      {
        q: "Do I need a new CRM to automate sales with AI?",
        a: "Usually not. PRISM builds on the tools you already use, including CRMs like Zoho, spreadsheets, and email platforms.",
      },
      {
        q: "Should AI send sales emails on its own?",
        a: "Start with AI drafting and a person approving. Move to automatic sends only for simple, low-risk sequences you have reviewed.",
      },
      {
        q: "What is the quickest win in sales automation?",
        a: "Call capture and AI-drafted follow-up. It improves speed and specificity without changing your whole process.",
      },
    ],
    related: ["/portfolio", "/ai-for/financial-advisors", "/how-it-works"],
  },
  {
    slug: "make-chatgpt-remember-company-context",
    question: "How do I make ChatGPT remember my company's context?",
    metaTitle: "How to Make ChatGPT Remember Your Company Context",
    metaDescription:
      "Give ChatGPT lasting company context with project workspaces, custom instructions, a reference document, and memory settings. Here is a simple setup.",
    answer:
      "Give the assistant a permanent home for your company context instead of retyping it. Use a project or workspace with your key documents uploaded, write custom instructions that describe your business, voice, and rules, and keep one living reference document you update as things change. Memory features help, but a curated reference file is more reliable and easier for a team to share.",
    sections: [
      {
        heading: "Use projects or workspaces",
        body: "Most major AI assistants, including ChatGPT, offer some form of project or workspace where you can group conversations, upload files, and set instructions that apply to everything inside it. Create one per major area of work, such as sales, operations, or a key client type, and upload the documents the assistant should rely on there. Keep each project focused, because a workspace stuffed with every file you own gives muddier answers than one with the right few. Check your plan's features first, since options vary by plan and change often.",
      },
      {
        heading: "Write a company reference document",
        body: "Create one document that explains your business in plain language: what you sell, who you serve, your pricing, how you talk to customers, what you never say, and common questions with approved answers. Add examples of your best emails or proposals so the assistant can match your voice. Upload it to your project and keep it current, with a date at the top so everyone knows how fresh it is. This becomes the single source the assistant draws from, and it doubles as a useful onboarding document for new people.",
      },
      {
        heading: "Set custom instructions",
        body: "Custom instructions tell the assistant how to behave every time: your role, your audience, preferred tone, formatting, and rules such as relying on the reference document or asking before assuming. Keep them short and specific. Vague instructions like \"be professional\" do little. Clear ones like \"write for small business owners, short sentences, no jargon, never quote a price that is not in the reference document\" change the output noticeably. Test them on a few real tasks, see where the output misses, and tighten the wording until it is consistently right.",
      },
      {
        heading: "Treat memory as a helper, not the system",
        body: "Built-in memory features can recall preferences across chats, but you do not fully control what gets remembered, and memory is usually tied to one person's account. That makes it handy for an individual and unreliable as a company system. For business use, rely on documents and instructions you can review, edit, and share. When a team needs the same context everywhere, a shared, maintained reference beats individual memory. Review what memory has stored from time to time and clear anything outdated or sensitive.",
      },
    ],
    faqs: [
      {
        q: "Is it safe to upload company documents to ChatGPT?",
        a: "Check your plan's data controls first. Business plans typically offer more privacy options. Avoid uploading sensitive client data unless your plan and policy allow it.",
      },
      {
        q: "Why does ChatGPT forget things between chats?",
        a: "Each chat has limited context. Projects, uploaded files, and custom instructions carry context forward more reliably than hoping it remembers.",
      },
      {
        q: "Can this work for a whole team?",
        a: "Yes, on plans that support shared workspaces. A shared reference document keeps everyone's results consistent.",
      },
    ],
    related: ["/activation", "/how-it-works", "/contact"],
  },
  {
    slug: "ai-agents-for-small-business",
    question: "What AI agents make sense for a small business?",
    metaTitle: "Which AI Agents Make Sense for a Small Business? | PRISM",
    metaDescription:
      "The AI agents that pay off for small businesses do one narrow, repeated job: research, intake screening, follow-up drafting, or meeting analysis.",
    answer:
      "The AI agents that make sense for a small business do one narrow, repeated job well: research briefs, intake screening, follow-up drafting, or turning meetings into action items. Start with a single agent on a task your team does every week, keep a person reviewing its output, and add more agents only when the first one is trusted and used.",
    sections: [
      {
        heading: "What an AI agent is",
        body: "An AI agent is software that performs a specific task with some independence, such as gathering information, applying rules, and producing a draft or decision for review. It often works across several steps and tools rather than answering a single question. For small businesses, agents act like dependable team members for the work you do not have staff for. The key is narrow scope. A focused agent with clear inputs, clear outputs, and a person checking its work is far more reliable than a general one asked to do everything.",
      },
      {
        heading: "Research agents",
        body: "Research is one of the strongest early uses, because the steps repeat and the output has a predictable shape. An agent can pull sources, compare data, and produce a structured brief that a professional then reviews. PRISM built a business valuation research agent that pulls comparable transactions, industry data, and financial benchmarks into structured research briefs, and a clinical literature agent that searches and summarizes research on drug interactions, treatment protocols, and regulatory updates for a healthcare practice. In both, the expert still makes the call.",
      },
      {
        heading: "Intake and screening agents",
        body: "Intake follows a pattern, which makes it a good fit for an agent. It can ask screening questions, generate document checklists, and flag eligibility before a person gets involved, so the first human conversation starts better informed. PRISM built an immigration law consultation agent that cut initial consultation time from 90 minutes to 30 minutes by handling intake screening, document checklists, and case eligibility assessment. For a logistics operation, a resume screening setup with a scoring rubric ranked 45+ candidates in a single 30-minute session.",
      },
      {
        heading: "Follow-up and meeting agents",
        body: "Agents that read meeting transcripts can draft recaps, follow-up emails, and task lists, and a customer service draft agent can prepare replies a person checks before sending. These save time on work that otherwise slips when the week gets busy. Keep these agents in draft mode at first, and track how often their output needs changes. Once it is consistently right, you can decide which simple, low-risk steps they handle on their own and which should always pass through a person before reaching a client.",
      },
    ],
    faqs: [
      {
        q: "Are AI agents the same as chatbots?",
        a: "No. A chatbot answers questions in a conversation. An agent completes a task, such as building a research brief or screening an intake, often across several steps and tools.",
      },
      {
        q: "Should an AI agent talk to customers directly?",
        a: "Start with agents that prepare work for people to review. Direct customer contact needs careful design, testing, and clear limits.",
      },
      {
        q: "Does PRISM build custom agents?",
        a: "Yes. PRISM builds custom agents tailored to your workflows, not generic chatbots.",
      },
    ],
    related: ["/portfolio", "/ai-for/law-firms", "/ai-for/healthcare-practices"],
  },
  {
    slug: "ai-consultant-lehigh-valley",
    question: "How do I find an AI consultant in the Lehigh Valley?",
    metaTitle: "Finding an AI Consultant in the Lehigh Valley | PRISM",
    metaDescription:
      "Find a Lehigh Valley AI consultant who builds working systems, shows real builds and publishes pricing. PRISM AI Consultants is based in Allentown, PA.",
    answer:
      "Look for a Lehigh Valley AI consultant who can show working systems built for businesses like yours, publishes pricing, and understands the local business landscape. PRISM AI Consultants is based in Allentown, founded by Dr. Jeff Bullock, PharmD, and builds production AI systems for businesses across Allentown, Bethlehem, Easton, and the Greater Lehigh Valley, as well as remotely, with published pricing.",
    sections: [
      {
        heading: "What to look for locally",
        body: "Apply the same tests you would to any consultant: real builds, clear pricing, and a plan your team can run after the engagement. Then add local factors. A consultant based in the region understands the local business landscape and is invested in the community rather than passing through. Ask local business groups, your chamber, and peers who they have actually worked with, and ask to see what was built. A short list of real systems in use at local businesses tells you more than any website headline.",
      },
      {
        heading: "About PRISM",
        body: "PRISM AI Consultants is based in Allentown, Pennsylvania. Dr. Jeff Bullock, PharmD, founded the firm, and every partnership tier includes weekly strategy sessions with Dr. Jeff, a dedicated execution team, and unlimited team access. PRISM builds AI agents, performance dashboards, content systems, automation pipelines, CRM integrations, and research tools. Our work spans legal, healthcare, pharmacy, economic development, financial services, faith-based organizations, and K-12 education. We build on the tools clients already use, such as Google Workspace, Zoho, spreadsheets, and email platforms.",
      },
      {
        heading: "What PRISM has built",
        body: "Examples from the PRISM portfolio include a real-time performance dashboard for an 8-attorney law firm, built and deployed in 2 days; a website audit dashboard for a regional economic development corporation covering SEO, content gaps, and accessibility; a strategic plan built live in front of an economic development CEO's leadership team; and a clinical literature research agent for a healthcare practice. Client names stay private, and each build is described by role and industry. The full list, with market value ranges, is on our portfolio page.",
      },
      {
        heading: "How to get started",
        body: "PRISM publishes its pricing so you can decide before the first call. The Momentum Sprint is $4,500 for a 90-day accelerator with multiple AI systems built and deployed, plus a transformation roadmap. Ongoing partnership starts at $2,500 per month (Core), with Partner from $7,500 per month and Enterprise scoped to the engagement. The first step is a 30-minute introductory conversation. It is a real strategy session: we discuss your business, identify where AI fits, and outline a first build if there is a fit.",
      },
    ],
    faqs: [
      {
        q: "Does PRISM only work with Lehigh Valley businesses?",
        a: "No. PRISM is based in Allentown and works with businesses across the Lehigh Valley and remotely.",
      },
      {
        q: "What industries does PRISM work with?",
        a: "Legal, healthcare, pharmacy, economic development, financial services, faith-based organizations, and K-12 education, among others.",
      },
    ],
    related: ["/lehigh-valley-ai-consulting", "/portfolio", "/contact"],
  },
];

export function getAnswer(slug: string): Answer | undefined {
  return answers.find((a) => a.slug === slug);
}
