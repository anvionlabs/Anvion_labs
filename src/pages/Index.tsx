import { motion } from "motion/react";
import {
  ArrowRight,
  Bot,
  Boxes,
  BrainCircuit,
  BriefcaseBusiness,
  Building2,
  Check,
  ChevronRight,
  CircleDot,
  Cloud,
  Code2,
  Database,
  Gauge,
  Globe2,
  HeartPulse,
  Layers3,
  Mail,
  Network,
  Rocket,
  Scale,
  ShoppingCart,
  Sparkles,
  Star,
  UsersRound,
  Workflow,
  Zap,
  ExternalLink,
} from "lucide-react";
import Layout from "@/components/Layout";
import WorkflowVisual from "@/components/WorkflowVisual";
import ProductShowcase from "@/components/ProductShowcase";
import ContactForm from "@/components/ContactForm";
import WorldGlobe from "@/components/WorldGlobe";
import AudienceCarousel from "@/components/AudienceCarousel";
import WorkPreview from "@/components/WorkPreview";
import WorkCrawler from "@/components/WorkCrawler";
import TestimonialsSection from "@/components/TestimonialsSection";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const services = [
  {
    icon: Bot,
    number: "01",
    title: "AI Agents & Automation",
    copy: "Agents that qualify leads, manage workflows, support customers, and take action across your tools.",
  },
  {
    icon: Layers3,
    number: "02",
    title: "SaaS Product Development",
    copy: "Scalable SaaS products designed from first workflow to secure, production-ready platform.",
  },
  {
    icon: Code2,
    number: "03",
    title: "Custom Software Development",
    copy: "Purpose-built web applications and systems aligned to how your business actually operates.",
  },
  {
    icon: Workflow,
    number: "04",
    title: "CRM & Business Automation",
    copy: "Connected pipelines, automated follow-up, cleaner data, and less manual work between teams.",
  },
  {
    icon: BrainCircuit,
    number: "05",
    title: "AI-Powered Internal Tools",
    copy: "Secure copilots and knowledge systems that help teams find answers and execute faster.",
  },
  {
    icon: Rocket,
    number: "06",
    title: "MVP & Product Engineering",
    copy: "Validate the right idea quickly with a focused product built for real users and future scale.",
  },
];

const outcomes = [
  [
    "Capture More Leads",
    "Responsive AI systems that engage, qualify, and route opportunities around the clock.",
  ],
  [
    "Automate Repetitive Work",
    "Replace fragile handoffs and manual admin with reliable, observable workflows.",
  ],
  [
    "Launch Faster",
    "Move from concept to a focused, usable product without accumulating avoidable complexity.",
  ],
  [
    "Scale Operations",
    "Build systems that support more customers and volume without linear team growth.",
  ],
];

const principles = [
  [
    BriefcaseBusiness,
    "Business-first approach",
    "We begin with the commercial outcome, then choose the technology that earns its place.",
  ],
  [
    BrainCircuit,
    "AI-native solutions",
    "AI is designed into the workflow with the right context, guardrails, and human control.",
  ],
  [
    Gauge,
    "Production-ready engineering",
    "Maintainable architecture, reliable integrations, security, and observability from day one.",
  ],
  [
    UsersRound,
    "Long-term partnership",
    "A senior product mindset from discovery through launch, iteration, and scale.",
  ],
];

const work: {
  name: string;
  type: string;
  description: string;
  tags: string[];
  accent: string;
  link: string;
  image?: string;
}[] = [
  {
    name: "SaaSCRM",
    type: "All-in-One CRM Platform",
    description:
      "Comprehensive multi-vertical CRM platform engineered for all business models—featuring unified pipelines, sales tracking, deals, billing, and operational automation.",
    tags: ["All-in-One CRM", "Sales Pipelines", "Business Ops"],
    accent: "from-emerald-400/25 to-teal-400/10",
    link: "https://saascrm.site/demo",
    image: "/mockups/saascrm_mockup.png",
  },
  {
    name: "Roventa",
    type: "E-Commerce & Retail",
    description:
      "Direct-to-consumer e-commerce storefront for beauty and personal care, featuring curated catalogs, seamless cart flows, and conversion-optimized checkout.",
    tags: ["E-Commerce", "D2C Brand", "Retail Platform"],
    accent: "from-emerald-400/25 to-teal-400/10",
    link: "https://roventa-shop.com/",
    image: "/mockups/roventa_mockup.jpg",
  },
  {
    name: "Reet's CRM",
    type: "Corporate Gifting CRM",
    description:
      "Specialized B2B gifting CRM to manage high-volume corporate enquiries, quotation workflows, custom hampers, and multi-city delivery fulfilment.",
    tags: ["B2B CRM", "Pipeline & Orders", "Fulfilment Ops"],
    accent: "from-emerald-400/25 to-teal-400/10",
    link: "https://reet-crm.vercel.app/",
    image: "/mockups/reet_crm_mockup.jpg",
  },
  {
    name: "MasalaKing",
    type: "Restaurant & Food Tech",
    description:
      "Modern hospitality and digital ordering platform featuring interactive menus, spice heat selectors, online table booking, and quick-cart checkout.",
    tags: ["Hospitality", "Online Ordering", "Table Booking"],
    accent: "from-emerald-400/25 to-teal-400/10",
    link: "https://restaurant-black-pi-23.vercel.app/",
    image: "/mockups/masalaking_mockup.jpg",
  },
  {
    name: "Leads Flow",
    type: "Voice Automation",
    description:
      "AI receptionist and voice automation platform for lead capture, appointment booking, and CRM workflows.",
    tags: ["AI Agents", "Voice", "CRM"],
    accent: "from-emerald-400/25 to-teal-400/10",
    link: "https://www.leads-flow.co/",
  },
  {
    name: "ReijonixAI",
    type: "AI Interview Copilot",
    description:
      "AI interview preparation platform featuring resume analysis, interactive coaching, and real-time AI assistance.",
    tags: ["AI Copilot", "Coaching", "GenAI"],
    accent: "from-teal-400/20 to-emerald-400/10",
    link: "https://reijonix-ai-woad.vercel.app/",
  },
  {
    name: "Housiland",
    type: "Real Estate SaaS",
    description:
      "Real estate SaaS platform with dynamic property listings, map-based search, filtering, and management.",
    tags: ["SaaS", "Maps", "Listings"],
    accent: "from-emerald-400/20 to-green-400/5",
    link: "https://housiland.com/",
  },
  {
    name: "HireRank",
    type: "Job Intelligence",
    description:
      "Hiring and job intelligence platform focused on identifying, scoring, and organizing hiring opportunities.",
    tags: ["Intelligence", "Hiring", "Data"],
    accent: "from-teal-400/20 to-green-400/5",
    link: "https://hiring-tau-six.vercel.app/",
  },
  {
    name: "NxtRole",
    type: "Job Aggregation",
    description:
      "Job aggregation and search platform bringing thousands of listings from multiple sources into one system.",
    tags: ["Aggregation", "Search", "Platform"],
    accent: "from-emerald-400/25 to-teal-400/10",
    link: "https://nxt-role.com/",
  },
  {
    name: "Utsavly",
    type: "Vendor Marketplace",
    description:
      "Wedding vendor marketplace connecting customers with verified vendors through search, booking, and workflows.",
    tags: ["Marketplace", "Booking", "SaaS"],
    accent: "from-teal-400/20 to-emerald-400/10",
    link: "https://wedding-zeta-one-77.vercel.app/",
  },
  {
    name: "Zepaste CRM",
    type: "Fleet & Event Automation",
    description:
      "Executive fleet and event automation CRM featuring a Kanban lead pipeline, PDF quotation builder, WhatsApp & email workflows, and an AI concierge assistant.",
    tags: ["Fleet CRM", "AI Concierge", "Automation"],
    accent: "from-emerald-400/25 to-teal-400/10",
    link: "https://zepaste.vercel.app/",
    image: "/mockups/zepaste_mockup.jpg",
  },
  {
    name: "Chow Chow",
    type: "Food Delivery Marketplace",
    description:
      "Neighborhood restaurant marketplace for discovering local burgers, pizza, tacos, ramen, and sushi—built for fast delivery, location-based browsing, and quick pickup.",
    tags: ["Marketplace", "Food Delivery", "Local Stores"],
    accent: "from-orange-400/25 to-amber-400/10",
    link: "https://chow-chow-lilac.vercel.app/",
    image: "/mockups/quickmeal_mockup.jpg",
  },
];

const faqs = [
  [
    "What kinds of SaaS products do you build?",
    "We build focused B2B and vertical SaaS products, internal platforms, client portals, marketplaces, workflow tools, and AI-enabled applications. The right scope depends on the user, business model, and fastest path to value.",
  ],
  [
    "Can you help us build and launch an MVP?",
    "Yes. We help clarify the core problem, define the smallest valuable release, design the experience, engineer the product, and prepare it for real users and learning.",
  ],
  [
    "What can an AI agent automate?",
    "AI agents can qualify leads, answer common questions, summarize information, draft responses, update systems, coordinate tasks, and route exceptions to people. We define clear boundaries and oversight for each workflow.",
  ],
  [
    "Can you integrate with our CRM and existing tools?",
    "Yes. We can connect CRMs, communication tools, payments, internal databases, and third-party services through supported APIs and secure integration patterns.",
  ],
  [
    "How long does a project usually take?",
    "A focused automation or prototype may take a few weeks. A substantial MVP or custom platform commonly takes several months. After discovery, we provide a realistic phased plan instead of a generic promise.",
  ],
  [
    "Do you provide support after launch?",
    "Yes. Ongoing support can cover monitoring, maintenance, product improvements, new integrations, and scaling as usage grows.",
  ],
  [
    "Do you work with early-stage startups?",
    "Yes. We work well with founders who need technical clarity, disciplined scope, and a partner who can translate business goals into a shippable product.",
  ],
  [
    "How do we get started?",
    "Share what you are building, what is slowing the business down, or what you want to automate. We will review the context and use an initial strategy call to identify the strongest next step.",
  ],
];

const tech = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Python",
  "FastAPI",
  "LangChain",
  "OpenAI",
  "Anthropic",
  "Pinecone",
  "PostgreSQL",
  "Redis",
  "Supabase",
  "MongoDB",
  "Docker",
  "AWS",
  "Vercel",
  "Stripe",
  "Twilio",
];

const SectionIntro = ({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
}) => (
  <div className="mb-12 max-w-3xl md:mb-16">
    <p className="eyebrow">
      <CircleDot size={12} />
      {eyebrow}
    </p>
    <h2 className="text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
      {title}
    </h2>
    {copy && (
      <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
        {copy}
      </p>
    )}
  </div>
);

const Index = () => (
  <Layout>
    <section
      id="home"
      className="relative min-h-[760px] overflow-hidden border-b border-border pt-28 md:pt-36"
    >
      <div className="grid-surface absolute inset-0 opacity-70" />
      <div className="absolute inset-x-0 top-0 h-[520px] bg-gradient-radial-coral" />
      <div className="section-container relative pb-20 md:pb-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Hero Content */}
          <div className="text-left lg:col-span-7 xl:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-50 px-3.5 py-2 font-mono text-xs font-semibold text-emerald-800"
            >
              <Sparkles size={14} className="text-emerald-600" /> AI + SaaS +
              Software Engineering
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="text-4xl font-semibold leading-[1.08] text-slate-950 sm:text-5xl lg:text-6xl"
            >
              We Build AI & Software That{" "}
              <span className="gradient-text">Move You Forward.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
              className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg"
            >
              We engineer AI agents, SaaS products, and custom software built
              for real business leverage.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center justify-start"
            >
              <Button asChild size="xl" className="rounded-lg font-semibold">
                <a
                  href="https://calendly.com/anvion-lab/new-meeting"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book a Free Strategy Call <ArrowRight />
                </a>
              </Button>
              <Button
                asChild
                size="xl"
                variant="outline"
                className="rounded-lg font-semibold"
              >
                <a href="#services">
                  Explore Services <ChevronRight />
                </a>
              </Button>
            </motion.div>

            <p className="mt-5 text-xs text-muted-foreground text-left">
              Built for serious products, complex workflows, and measurable
              business progress.
            </p>
          </div>

          {/* Right Column: 3D Rotating Dotted World Globe */}
          <div className="lg:col-span-5 xl:col-span-6 flex items-center justify-center lg:justify-end">
            <WorldGlobe size={480} className="w-full max-w-[500px]" />
          </div>
        </div>

        {/* Workflow Visual Below Hero */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.65 }}
          className="mx-auto mt-16 md:mt-20 max-w-6xl"
        >
          <WorkflowVisual />
        </motion.div>
      </div>
    </section>

    <section
      className="border-b border-border bg-background-alt py-10"
      aria-labelledby="built-for-heading"
    >
      <AudienceCarousel />
    </section>

    <section id="services" className="section-pad">
      <div className="section-container">
        <SectionIntro
          eyebrow="Capabilities"
          title="Engineering for the work that matters next."
          copy="From a focused automation to a new software platform, we bring product thinking and technical depth to every build."
        />
        <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, number, title, copy }) => (
            <article
              key={title}
              className="group min-h-64 bg-white p-7 transition-all duration-300 hover:bg-slate-50 hover:shadow-md md:p-8"
            >
              <div className="flex items-start justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-lg border border-emerald-500/30 bg-emerald-50 text-emerald-700 transition-colors group-hover:bg-emerald-100">
                  <Icon size={21} />
                </span>
                <span className="font-mono text-xs font-semibold text-emerald-700">
                  {number}
                </span>
              </div>
              <h3 className="mt-8 text-xl font-semibold text-foreground">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {copy}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="section-pad border-y border-border bg-background-alt">
      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
          <div>
            <p className="eyebrow text-emerald-700">
              <Zap size={13} /> Business outcomes
            </p>
            <h2 className="text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl md:text-5xl">
              Don't Just Build Software.{" "}
              <span className="gradient-text">Build Leverage.</span>
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-muted-foreground lg:justify-self-end">
            The best technology creates capacity: more opportunities handled,
            faster execution, clearer decisions, and less operational drag.
          </p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {outcomes.map(([title, copy], index) => (
            <div
              key={title}
              className="flex flex-col rounded-2xl border border-border bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-emerald-500/30 hover:shadow-md"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 font-mono text-xs font-semibold text-emerald-700">
                0{index + 1}
              </span>
              <h3 className="mt-5 text-lg font-semibold text-foreground">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {copy}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section id="solutions" className="section-pad">
      <div className="section-container">
        <SectionIntro
          eyebrow="Interactive showcase"
          title="See what intelligent operations can feel like."
          copy="Explore representative product experiences. Every screen and number below is illustrative demo data—not a client result."
        />
        <ProductShowcase />
      </div>
    </section>

    <section className="section-pad border-y border-border bg-background-alt">
      <div className="section-container">
        <SectionIntro
          eyebrow="Why Anvion Labs"
          title="Technical depth without losing the business objective."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {principles.map(([Icon, title, copy]) => (
            <article
              key={title}
              className="flex flex-col rounded-2xl border border-border bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/30 hover:shadow-md"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Icon size={24} />
              </span>
              <h3 className="mt-6 text-lg font-semibold text-foreground">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {copy}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section id="process" className="section-pad">
      <div className="section-container">
        <SectionIntro
          eyebrow="Our process"
          title="Clarity first. Momentum throughout."
          copy="A disciplined path from business problem to dependable software, with decisions and progress visible at every stage."
        />
        <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border lg:grid-cols-4">
          {[
            [
              "01",
              "Discover",
              "Align on the problem, user, workflow, constraints, and commercial goal.",
            ],
            [
              "02",
              "Design",
              "Shape the product experience, system architecture, and focused delivery plan.",
            ],
            [
              "03",
              "Build",
              "Engineer in clear increments with regular demonstrations and feedback.",
            ],
            [
              "04",
              "Launch & Scale",
              "Release safely, monitor real use, improve, and prepare for growth.",
            ],
          ].map(([number, title, copy]) => (
            <article
              key={title}
              className="relative bg-white p-7 transition-all duration-300 hover:bg-slate-50 md:p-8"
            >
              <span className="font-mono text-xs font-semibold text-emerald-700">
                {number}
              </span>
              <h3 className="mt-12 text-xl font-semibold text-foreground">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {copy}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section
      id="work"
      className="section-pad border-y border-border bg-background-alt"
    >
      <div className="section-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionIntro
            eyebrow="Selected work"
            title="Systems built around real business friction."
            copy="A selection of live platforms and intelligent systems we've engineered to drive measurable business outcomes."
          />
          <Button
            asChild
            variant="outline"
            className="mb-10 w-fit rounded-lg font-semibold"
          >
            <a href="#contact">
              Discuss a similar project <ArrowRight />
            </a>
          </Button>
        </div>
        <WorkCrawler projects={work} />
      </div>
    </section>

    <TestimonialsSection />

    <section className="section-pad">
      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <div>
            <p className="eyebrow text-emerald-700">
              <Database size={13} /> Technology
            </p>
            <h2 className="text-3xl font-semibold leading-tight text-slate-950 md:text-5xl">
              A modern stack selected for reliability.
            </h2>
            <p className="mt-5 text-base leading-7 text-muted-foreground">
              We choose technologies around product needs, team context,
              security, and long-term maintainability—not trends alone.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4 lg:grid-cols-4">
            {tech.map((item) => (
              <div
                key={item}
                className="flex h-16 items-center gap-3 bg-white px-4 text-sm font-medium transition-colors hover:bg-slate-50"
              >
                <Check size={14} className="text-emerald-600" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    <section className="section-pad border-y border-border bg-background-alt">
      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow text-emerald-700">
              <Globe2 size={13} /> Global reach
            </p>
            <h2 className="text-3xl font-semibold leading-tight text-slate-950 md:text-5xl">
              Remote-first. Built to collaborate globally.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
              Anvion Labs is available to founders and growing businesses in the
              USA, UK, Canada, Australia, UAE, and worldwide. Clear
              communication and documented delivery keep work moving across time
              zones.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {["USA", "UK", "Canada", "Australia", "UAE", "Worldwide"].map(
                (place) => (
                  <span
                    key={place}
                    className="rounded-md border border-border bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-sm"
                  >
                    {place}
                  </span>
                ),
              )}
            </div>
            <div className="mt-8 space-y-2.5 border-t border-border/80 pt-6">
              <p className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />{" "}
                Overlap with US (EST/PST), UK (GMT), and Gulf (GST) business
                hours
              </p>
              <p className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />{" "}
                Daily asynchronous sprint updates & transparent GitHub handoffs
              </p>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-white p-6 shadow-sm md:p-8">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
                  Client Endorsements
                </p>
                <h3 className="mt-1 text-xl font-semibold text-slate-900">
                  Partner Feedback
                </h3>
              </div>
              <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-50 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />{" "}
                Verified Delivery
              </span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col justify-between rounded-xl border border-border/80 bg-slate-50/50 p-4 transition-all hover:border-emerald-500/30 hover:bg-white hover:shadow-md">
                <div>
                  <div className="flex items-center gap-1 text-emerald-500">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={13}
                        className="fill-emerald-400 text-emerald-400"
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-xs leading-5 text-slate-700 font-medium">
                    "Anvion Labs deployed an AI qualification pipeline that
                    doubled our response speed and increased demo bookings by
                    118% in under 3 weeks."
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-2.5 border-t border-slate-200/60 pt-3">
                  <div className="grid h-7 w-7 place-items-center rounded-full bg-emerald-100 font-mono text-xs font-bold text-emerald-800">
                    DM
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-900">
                      David M.
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      VP of Product • Vertex Tech (USA)
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-xl border border-border/80 bg-slate-50/50 p-4 transition-all hover:border-emerald-500/30 hover:bg-white hover:shadow-md">
                <div>
                  <div className="flex items-center gap-1 text-emerald-500">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={13}
                        className="fill-emerald-400 text-emerald-400"
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-xs leading-5 text-slate-700 font-medium">
                    "They engineered our vertical SaaS platform from initial
                    architecture to production without accumulating tech debt. A
                    true senior partner."
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-2.5 border-t border-slate-200/60 pt-3">
                  <div className="grid h-7 w-7 place-items-center rounded-full bg-emerald-100 font-mono text-xs font-bold text-emerald-800">
                    SL
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-900">
                      Sarah L.
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      Founder • Bloom Digital (UK)
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-200/80 pt-4 text-center">
              <div>
                <p className="font-mono text-lg font-bold text-emerald-700">
                  100%
                </p>
                <p className="text-[10px] font-medium text-muted-foreground">
                  Code IP Ownership
                </p>
              </div>
              <div>
                <p className="font-mono text-lg font-bold text-emerald-700">
                  &lt; 24h
                </p>
                <p className="text-[10px] font-medium text-muted-foreground">
                  Async Turnaround
                </p>
              </div>
              <div>
                <p className="font-mono text-lg font-bold text-emerald-700">
                  99.9%
                </p>
                <p className="text-[10px] font-medium text-muted-foreground">
                  System Uptime
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="faq" className="section-pad">
      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <SectionIntro
            eyebrow="FAQ"
            title="Before we build, get the important answers."
            copy="If your question is more specific, tell us about the problem and we will respond with practical next steps."
          />
          <Accordion
            type="single"
            collapsible
            className="border-t border-border"
          >
            {faqs.map(([question, answer], index) => (
              <AccordionItem key={question} value={`faq-${index}`}>
                <AccordionTrigger className="py-5 text-left text-base font-semibold text-foreground hover:no-underline">
                  {question}
                </AccordionTrigger>
                <AccordionContent className="max-w-2xl pb-5 leading-6 text-muted-foreground">
                  {answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>

    <section
      id="contact"
      className="section-pad relative overflow-hidden border-t border-border bg-background-alt"
    >
      <div className="grid-surface absolute inset-0 opacity-40" />
      <div className="section-container relative">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow text-emerald-700">
              <Cloud size={13} /> Start a project
            </p>
            <h2 className="text-4xl font-semibold leading-tight text-slate-950 md:text-5xl">
              Have a Problem Worth{" "}
              <span className="gradient-text">Automating?</span>
            </h2>
            <p className="mt-6 text-base leading-7 text-muted-foreground md:text-lg">
              Tell us what you're building, what is slowing your business down,
              or what you'd like to automate. We'll help you find the right
              technical solution.
            </p>
            <div className="mt-9 space-y-4">
              {[
                "A focused, no-pressure first conversation",
                "Practical scope and architecture guidance",
                "A clear recommendation for the next step",
              ].map((item) => (
                <p
                  key={item}
                  className="flex items-center gap-3 text-sm font-medium text-slate-800"
                >
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-50 text-emerald-700">
                    <Check size={12} />
                  </span>
                  {item}
                </p>
              ))}
            </div>
            <div className="mt-8 space-y-4 border-t border-border/70 pt-6">
              <div>
                <p className="font-mono text-xs font-semibold uppercase text-emerald-700">
                  Prefer to book directly?
                </p>
                <Button
                  asChild
                  size="lg"
                  className="mt-3 rounded-lg font-semibold shadow-md shadow-emerald-500/20"
                >
                  <a
                    href="https://calendly.com/anvion-lab/new-meeting"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Book 30-Min Strategy Call <ArrowRight />
                  </a>
                </Button>
              </div>
              <div className="rounded-xl border border-border/80 bg-white/80 p-4 shadow-sm backdrop-blur-sm">
                <p className="font-mono text-xs font-semibold uppercase text-emerald-700">
                  Direct Email
                </p>
                <a
                  href="mailto:contact@anvionlabs.com"
                  className="mt-2 inline-flex items-center gap-2.5 text-sm md:text-base font-semibold text-slate-900 transition-colors hover:text-emerald-700 group"
                >
                  <span className="grid h-8 w-8 place-items-center rounded-lg border border-emerald-500/30 bg-emerald-50 text-emerald-700 transition-colors group-hover:bg-emerald-100">
                    <Mail size={16} />
                  </span>
                  contact@anvionlabs.com
                </a>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  </Layout>
);

export default Index;
