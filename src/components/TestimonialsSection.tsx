import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Quote, Star } from "lucide-react";
import { cn } from "@/lib/utils";

type TestimonialCategory = "all" | "portfolio" | "crm";

interface Testimonial {
  name: string;
  initials: string;
  avatar: string;
  role: string;
  company: string;
  location: string;
  project: string;
  vertical: string;
  category: "portfolio" | "crm";
  quote: string;
}

const testimonials: Testimonial[] = [
  // Portfolio Projects
  {
    name: "Marcus Vance",
    initials: "MV",
    avatar: "/avatars/client-1.jpg",
    role: "Managing Broker",
    company: "Housiland",
    location: "Austin, TX, USA",
    project: "Housiland",
    vertical: "Real Estate SaaS",
    category: "portfolio",
    quote:
      "Anvion Labs built our map-based property discovery and listing management engine from the ground up. Agents close inquiries faster, and buyers love the instant neighborhood filtering.",
  },
  {
    name: "Rohan Deshmukh",
    initials: "RD",
    avatar: "/avatars/client-2.jpg",
    role: "Operations Director",
    company: "SaaSCRM",
    location: "Mumbai, India",
    project: "SaaSCRM",
    vertical: "All-in-One CRM",
    category: "portfolio",
    quote:
      "Replacing four disconnected spreadsheets and billing tools with one unified CRM transformed our sales velocity. Deal tracking, invoicing, and automated follow-ups now run like clockwork.",
  },
  {
    name: "Rachel Carter",
    initials: "RC",
    avatar: "/avatars/client-3.jpg",
    role: "Head of Growth",
    company: "Leads Flow",
    location: "Denver, CO, USA",
    project: "Leads Flow",
    vertical: "Voice Automation",
    category: "portfolio",
    quote:
      "Our AI voice receptionist qualifies inbound leads 24/7 and books appointments straight into our calendar. We stopped missing after-hours calls and doubled our qualified pipeline.",
  },
  {
    name: "Kevin Morales",
    initials: "KM",
    avatar: "/avatars/client-4.jpg",
    role: "Co-Founder",
    company: "QuickMeal (Chow Chow)",
    location: "Chicago, IL, USA",
    project: "QuickMeal",
    vertical: "Food Delivery",
    category: "portfolio",
    quote:
      "The ordering flow, location-based store discovery, and pickup checkout Anvion Labs engineered gave our neighborhood restaurant partners a fast, reliable storefront without marketplace bloat.",
  },
  {
    name: "Ananya Sharma",
    initials: "AS",
    avatar: "/avatars/client-5.jpg",
    role: "Product Lead",
    company: "ReijonixAI",
    location: "Bengaluru, India",
    project: "ReijonixAI",
    vertical: "AI Interview Copilot",
    category: "portfolio",
    quote:
      "From resume parsing to real-time interview coaching, the AI latency and UX polish exceeded expectations. Candidates immediately noticed how responsive and practical the copilot feels.",
  },
  {
    name: "Daniel Brooks",
    initials: "DB",
    avatar: "/avatars/client-6.jpg",
    role: "Talent Ops Director",
    company: "NxtRole",
    location: "New York, NY, USA",
    project: "NxtRole",
    vertical: "Job Aggregation",
    category: "portfolio",
    quote:
      "Aggregating thousands of job listings across sources used to break our old scrapers weekly. Anvion Labs delivered a clean, fast search architecture that scales effortlessly.",
  },
  {
    name: "Meera Kapoor",
    initials: "MK",
    avatar: "/avatars/client-7.jpg",
    role: "Founder",
    company: "Roventa",
    location: "New Delhi, India",
    project: "Roventa",
    vertical: "E-Commerce & Retail",
    category: "portfolio",
    quote:
      "Our D2C skincare storefront saw an immediate lift in mobile checkout completion. The curated catalog, variant selectors, and cart speed feel genuinely premium.",
  },

  // CRM Industry Verticals
  {
    name: "Vikram Malhotra",
    initials: "VM",
    avatar: "/avatars/client-8.jpg",
    role: "VP of Sales",
    company: "Horizon Realty Group",
    location: "Gurugram, India",
    project: "Real Estate CRM",
    vertical: "Real Estate CRM",
    category: "crm",
    quote:
      "Site-visit scheduling, broker commissions, and channel-partner lead routing used to be chaotic. Our custom Real Estate CRM keeps every tower, unit hold, and follow-up in one place.",
  },
  {
    name: "Siddharth Nair",
    initials: "SN",
    avatar: "/avatars/client-9.jpg",
    role: "Managing Partner",
    company: "FinBridge Capital DSA",
    location: "Pune, India",
    project: "Loan & DSA CRM",
    vertical: "Loan & DSA CRM",
    category: "crm",
    quote:
      "Managing KYC documents, bank-wise eligibility checks, and DSA payout tracking across 18 lenders is now completely automated. Loan login-to-sanction turnaround dropped by 40%.",
  },
  {
    name: "Travis Bennett",
    initials: "TB",
    avatar: "/avatars/client-10.jpg",
    role: "Fleet Operations Lead",
    company: "FreightLine Dispatch",
    location: "Dallas, TX, USA",
    project: "Logistics CRM",
    vertical: "Logistics CRM",
    category: "crm",
    quote:
      "Dispatchers, shipper quotes, POD uploads, and carrier follow-ups all live inside one Logistics CRM dashboard. We cut manual status calls with shippers in half within the first month.",
  },
  {
    name: "Rajesh Patel",
    initials: "RP",
    avatar: "/avatars/client-11.jpg",
    role: "Plant Director",
    company: "Apex Precision Components",
    location: "Ahmedabad, India",
    project: "Manufacturing CRM",
    vertical: "Manufacturing CRM",
    category: "crm",
    quote:
      "Tracking custom RFQ specs, sample approvals, dealer orders, and dispatch timelines used to take endless email threads. The Manufacturing CRM gave our sales and plant teams one source of truth.",
  },
  {
    name: "Emily Dawson",
    initials: "ED",
    avatar: "/avatars/client-12.jpg",
    role: "Head of Retention",
    company: "CartScale Retail",
    location: "Seattle, WA, USA",
    project: "E-Commerce CRM",
    vertical: "E-Commerce CRM",
    category: "crm",
    quote:
      "Syncing order history, COD/RTO alerts, and automated WhatsApp & email win-back flows directly into our E-Commerce CRM boosted repeat customer revenue by 28%.",
  },
];

const filters: { id: TestimonialCategory; label: string }[] = [
  { id: "all", label: "All Feedback (12)" },
  { id: "portfolio", label: "Portfolio Projects (7)" },
  { id: "crm", label: "CRM Verticals (5)" },
];

export default function TestimonialsSection() {
  const [activeFilter, setActiveFilter] = useState<TestimonialCategory>("all");
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const isVisibleRef = useRef(true);

  const visibleTestimonials =
    activeFilter === "all"
      ? testimonials
      : testimonials.filter((item) => item.category === activeFilter);

  // Duplicate items for seamless infinite horizontal marquee
  const loopedTestimonials = [...visibleTestimonials, ...visibleTestimonials];

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollLeft = 0;
  }, [activeFilter]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isAutoScrolling) return;
    const container = scrollRef.current;
    if (!container) return;

    let animId: number;
    let lastTime: number | null = null;
    const SPEED_PX_PER_SEC = 55;

    const step = (time: number) => {
      animId = requestAnimationFrame(step);
      if (!isVisibleRef.current) {
        lastTime = null;
        return;
      }
      if (lastTime === null) {
        lastTime = time;
        return;
      }
      const delta = time - lastTime;
      lastTime = time;

      if (!isHovered && !isDraggingRef.current) {
        container.scrollLeft += (SPEED_PX_PER_SEC * delta) / 1000;
        const halfWidth = container.scrollWidth / 2;
        if (halfWidth > 0 && container.scrollLeft >= halfWidth) {
          container.scrollLeft -= halfWidth;
        }
      }
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [isAutoScrolling, isHovered, activeFilter]);

  const scrollByAmount = useCallback((amount: number) => {
    const container = scrollRef.current;
    if (!container) return;
    container.scrollBy({ left: amount, behavior: "smooth" });
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    const container = scrollRef.current;
    if (!container) return;
    isDraggingRef.current = true;
    startXRef.current = e.pageX - container.offsetLeft;
    scrollLeftRef.current = container.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    const container = scrollRef.current;
    if (!container) return;
    e.preventDefault();
    const x = e.pageX - container.offsetLeft;
    const walk = (x - startXRef.current) * 1.4;
    container.scrollLeft = scrollLeftRef.current - walk;
  };

  const handleMouseUpOrLeave = () => {
    isDraggingRef.current = false;
  };

  return (
    <section id="testimonials" className="section-pad">
      <div className="section-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow text-emerald-700">
              <Quote size={13} /> Client Testimonials
            </p>
            <h2 className="text-3xl font-semibold leading-tight text-slate-950 md:text-5xl">
              Trusted across products and{" "}
              <span className="gradient-text">industry CRMs.</span>
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              Feedback from founders and operations leaders across the USA and
              India—spanning our live portfolio platforms and vertical CRM
              deployments.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex w-fit flex-wrap items-center gap-1 rounded-xl border border-border bg-slate-50 p-1">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={cn(
                    "rounded-lg px-3.5 py-2 text-xs font-medium transition-all cursor-pointer",
                    activeFilter === filter.id
                      ? "bg-white text-emerald-700 font-semibold shadow-sm"
                      : "text-slate-600 hover:text-slate-950"
                  )}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsAutoScrolling((prev) => !prev)}
                className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-white text-slate-600 transition-colors hover:border-emerald-500/40 hover:bg-emerald-50 hover:text-emerald-700 shadow-sm cursor-pointer"
                aria-label={isAutoScrolling ? "Pause slides" : "Play slides"}
                title={isAutoScrolling ? "Pause slides" : "Play slides"}
              >
                {isAutoScrolling ? <Pause size={14} /> : <Play size={14} />}
              </button>
              <button
                type="button"
                onClick={() => scrollByAmount(-380)}
                className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-white text-slate-700 transition-colors hover:border-emerald-500/40 hover:bg-emerald-50 hover:text-emerald-700 shadow-sm cursor-pointer"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => scrollByAmount(380)}
                className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-white text-slate-700 transition-colors hover:border-emerald-500/40 hover:bg-emerald-50 hover:text-emerald-700 shadow-sm cursor-pointer"
                aria-label="Next testimonial"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="relative mt-10 w-full">
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-6 bg-gradient-to-r from-background via-background/70 to-transparent md:w-14" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-6 bg-gradient-to-l from-background via-background/70 to-transparent md:w-14" />

          <div
            ref={scrollRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUpOrLeave}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
              setIsHovered(false);
              handleMouseUpOrLeave();
            }}
            className="flex gap-5 overflow-x-auto py-2 px-1 scrollbar-none cursor-grab active:cursor-grabbing select-none"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {loopedTestimonials.map((item, idx) => (
              <article
                key={`${item.project}-${item.name}-${idx}`}
                className="flex w-[320px] shrink-0 flex-col justify-between rounded-2xl border border-border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/30 hover:shadow-md sm:w-[360px]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-emerald-500">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={13}
                          className="fill-emerald-400 text-emerald-400"
                        />
                      ))}
                    </div>
                    <span className="rounded-full border border-emerald-500/20 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                      {item.vertical}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-6 text-slate-700">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.avatar}
                      alt={item.name}
                      loading="lazy"
                      className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-white shadow-sm"
                    />
                    <div>
                      <p className="text-sm font-semibold text-slate-950">
                        {item.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item.role} &bull; {item.company}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-md border border-border bg-slate-50 px-2 py-1 text-[10px] font-medium text-slate-600">
                    {item.location}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
