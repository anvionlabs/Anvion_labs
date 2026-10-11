export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  context: string;
  strategy: string;
  execution: string[];
  impact: string;
  metrics: {
    value: string;
    label: string;
    variant?: "positive" | "negative" | "neutral";
  }[];
}

export const projects: Project[] = [
  {
    slug: "saas-crm",
    title: "SaaS CRM Platform",
    category: "CRM & Business Automation",
    description:
      "Engineered an all-in-one CRM and modular business operations platform covering unified pipelines, sales tracking, deals, billing, and operational automation.",
    context:
      "Businesses across multiple verticals (clinics, agencies, freelancers, B2B SaaS) struggle with fragmented CRM tools, disconnected billing, and high administrative overhead. They needed a unified, highly adaptable CRM kit.",
    strategy:
      "Architected a modular CRM platform driven by flexible vertical ASTs. Designed unified pipelines for sales, leads, activity tracking, invoicing, and integrations.",
    execution: [
      "Engineered full CRM suite covering leads, deals, contacts, pipeline stages, and analytics",
      "Created vertical-specific modules (Clinic, Agency, Freelancer, E-commerce, Stripe billing)",
      "Implemented automated follow-ups, activity logs, and real-time conversion metrics",
      "Built interactive live demo environment with multi-currency checkout support",
    ],
    impact:
      "Consolidated multi-tool software stacks into a single operational system, accelerating client onboarding and boosting sales pipeline visibility.",
    metrics: [
      { value: "100%", label: "Pipeline Visibility", variant: "positive" },
      { value: "All-in-1", label: "CRM Types Covered", variant: "positive" },
      { value: "Live", label: "Interactive Demo", variant: "neutral" },
    ],
  },
  {
    slug: "roventa-ecommerce",
    title: "Roventa E-Commerce",
    category: "D2C & E-Commerce Engineering",
    description:
      "Architected and deployed a high-converting beauty and skincare e-commerce platform with fast catalog navigation and frictionless checkout.",
    context:
      "A fast-growing beauty and personal care brand needed a modern, mobile-first digital storefront to scale direct-to-consumer sales, showcase product rituals, and maximize basket conversion rates.",
    strategy:
      "Implemented an optimized e-commerce architecture focusing on mobile page speed, visual product storytelling, rapid add-to-bag interactions, and secure localized checkout.",
    execution: [
      "Designed elegant luxury visual identity and brand catalog hierarchy",
      "Engineered responsive product gallery, variant pickers, and sticky cart flows",
      "Integrated fast payment gateways and automated order tracking pipelines",
      "Optimized Core Web Vitals for mobile shoppers across pan-India delivery networks",
    ],
    impact:
      "Delivered a seamless shopping experience resulting in increased average order value (AOV) and sub-2s mobile page load performance.",
    metrics: [
      { value: "<1.8s", label: "Mobile Page Load", variant: "positive" },
      { value: "+38%", label: "Checkout Conversion", variant: "positive" },
      { value: "Live", label: "Storefront", variant: "neutral" },
    ],
  },
  {
    slug: "reets-gifting-crm",
    title: "Reet's Corporate Gifting CRM",
    category: "CRM & B2B Operations",
    description:
      "Engineered an end-to-end B2B corporate gifting CRM managing custom quotes, lead pipeline stages, order batching, and multi-city delivery tracking.",
    context:
      "A fast-scaling corporate gifting enterprise faced operational bottlenecks handling seasonal holiday surges, manual quotation calculations, and tracking bulk deliveries across 20+ cities.",
    strategy:
      "Developed a custom CRM featuring Kanban-style deal stages, dynamic quote generators with tier pricing, automated salesperson routing, and shipment dispatch monitors.",
    execution: [
      "Engineered full pipeline dashboard tracking enquiries, pending quotations, and production milestones",
      "Created automated quotation calculator with recipient volume tiers and custom branding add-ons",
      "Built multi-city delivery logistics tracker with real-time status updates",
      "Integrated automated email acknowledgements and 24-hour follow-up queues",
    ],
    impact:
      "Eliminated order processing delays during peak festival campaigns and improved quotation turnaround speed by 65%.",
    metrics: [
      { value: "65%", label: "Faster Turnaround", variant: "positive" },
      { value: "20+", label: "Cities Supported", variant: "neutral" },
      { value: "Live", label: "Production System", variant: "positive" },
    ],
  },
  {
    slug: "masalaking-restaurant",
    title: "MasalaKing Dining Platform",
    category: "Hospitality & Food Tech",
    description:
      "Engineered a digital hospitality experience with an interactive spice-level menu, table reservation engine, and frictionless quick-order cart flows.",
    context:
      "A premier Indian dining restaurant required a cohesive online presence to handle table reservations, showcase traditional culinary heritage, and streamline digital take-out orders.",
    strategy:
      "Crafted a rich dark-themed web platform focused on appetite appeal, responsive table booking with guest counts, and real-time kitchen preparation timers.",
    execution: [
      "Built dynamic menu categorizer with dish ingredient profiles and custom spice heat meters",
      "Engineered automated table booking system with instant guest confirmations",
      "Implemented responsive quick-cart drawer and online takeaway order pipelines",
      "Integrated virtual restaurant ambiance and dining space gallery",
    ],
    impact:
      "Boosted online table reservations by 52% and reduced order placement time for pickup customers.",
    metrics: [
      { value: "+52%", label: "Table Bookings", variant: "positive" },
      { value: "30-40m", label: "Prep Time", variant: "neutral" },
      { value: "Live", label: "Dining Portal", variant: "positive" },
    ],
  },
  {
    slug: "seo-engine",
    title: "SEO Engine",
    category: "Organic Growth",
    description:
      "Built an intent-driven content system that turned organic search into a scalable acquisition channel for a B2B SaaS platform.",
    context:
      "A B2B SaaS company in the project management space was heavily dependent on paid acquisition. Their organic traffic was stagnant, and content efforts were disconnected from business goals. They needed a systematic approach to turn content into a growth engine.",
    strategy:
      "Developed an intent-mapping framework that aligned content topics with buyer journey stages. Created topic clusters around core product capabilities, with pillar pages targeting high-value commercial keywords and supporting content targeting informational queries.",
    execution: [
      "Conducted comprehensive keyword research and intent mapping across 500+ keywords",
      "Designed content architecture with 5 pillar pages and 40+ cluster articles",
      "Implemented internal linking strategy to maximize topical authority",
      "Created content briefs with SEO requirements and conversion elements",
      "Established content refresh cadence for evergreen pieces",
    ],
    impact:
      "Within 8 months, organic traffic increased by 120%, with a 35% lift in qualified leads from organic sources. The content system now generates predictable pipeline contribution month over month.",
    metrics: [
      { value: "+120%", label: "Organic Traffic", variant: "positive" },
      { value: "+35%", label: "Qualified Leads", variant: "positive" },
      { value: "8mo", label: "Time to Results", variant: "neutral" },
    ],
  },
  {
    slug: "product-launch",
    title: "Product Launch Content",
    category: "Launch Strategy",
    description:
      "Orchestrated a multi-channel content strategy that drove awareness and conversions for a new product feature launch.",
    context:
      "A growing SaaS company was launching a major new feature that represented a strategic expansion into a new market segment. They needed content that could educate the market, generate demand, and support sales enablement simultaneously.",
    strategy:
      "Created a narrative-first approach that positioned the new feature as a category-defining solution. Developed a content pyramid starting with thought leadership, flowing down to tactical content, and supporting sales conversations at every stage.",
    execution: [
      "Developed core messaging framework and positioning narrative",
      "Created high-converting landing page with product storytelling",
      "Produced launch blog series: vision, use cases, and implementation guides",
      "Designed email nurture sequence for existing and new audiences",
      "Built sales enablement materials: battlecards, one-pagers, and case study templates",
    ],
    impact:
      "The launch exceeded targets with 40% higher conversion rates than previous launches. Content-driven awareness metrics showed 2.5x improvement in brand mentions and earned media coverage.",
    metrics: [
      { value: "+40%", label: "Conversion Rate", variant: "positive" },
      { value: "2.5x", label: "Brand Mentions", variant: "positive" },
      { value: "+85%", label: "Email Engagement", variant: "positive" },
    ],
  },
  {
    slug: "retention-education",
    title: "Retention & Education",
    category: "Customer Success",
    description:
      "Designed an educational content system that reduced churn and increased product adoption through strategic onboarding content.",
    context:
      "A B2B SaaS platform was experiencing elevated churn rates, particularly in the first 90 days. Users weren't discovering key features, and support tickets indicated knowledge gaps that better content could address.",
    strategy:
      "Built an education-first retention system that met users where they were in their product journey. Mapped content to activation milestones and created proactive touchpoints that anticipated user needs before they became frustrations.",
    execution: [
      "Analyzed churn patterns and support tickets to identify content gaps",
      "Created milestone-based email onboarding sequence (Days 1, 3, 7, 14, 30)",
      "Developed interactive product documentation with embedded video guides",
      "Built in-app help content triggered by user behavior patterns",
      "Established customer education blog with advanced use cases and workflows",
    ],
    impact:
      "90-day churn decreased by 28%, while product activation rates improved by 45%. Support ticket volume dropped by 32%, indicating users were finding answers through self-service content.",
    metrics: [
      { value: "−28%", label: "Churn Rate", variant: "positive" },
      { value: "+45%", label: "Activation Rate", variant: "positive" },
      { value: "−32%", label: "Support Tickets", variant: "positive" },
    ],
  },
];