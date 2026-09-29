import { useRef, useState, useEffect } from "react";
import {
  Rocket,
  Layers3,
  Building2,
  BriefcaseBusiness,
  HeartPulse,
  Scale,
  UsersRound,
  ShoppingCart,
  Landmark,
  Truck,
  GraduationCap,
  Factory,
  Film,
  Plane,
  ShieldCheck,
  Cpu,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const audiences = [
  { icon: Rocket, label: "Startup Founders", category: "Early Stage" },
  { icon: Layers3, label: "SaaS Companies", category: "B2B Software" },
  { icon: Building2, label: "Growing Businesses", category: "Mid-Market" },
  { icon: BriefcaseBusiness, label: "Digital Agencies", category: "Services" },
  {
    icon: HeartPulse,
    label: "Healthcare & Biotech",
    category: "Life Sciences",
  },
  { icon: Scale, label: "Legal & Compliance", category: "Regulated" },
  { icon: UsersRound, label: "Professional Services", category: "Consulting" },
  { icon: ShoppingCart, label: "E-commerce & Retail", category: "Commerce" },
  { icon: Landmark, label: "Fintech & Banking", category: "Finance" },
  { icon: Truck, label: "Logistics & Supply Chain", category: "Operations" },
  { icon: GraduationCap, label: "EdTech & Education", category: "Learning" },
  { icon: Factory, label: "Manufacturing", category: "Industrial" },
  { icon: Film, label: "Media & Entertainment", category: "Content" },
  { icon: Plane, label: "Hospitality & Travel", category: "Bookings" },
  {
    icon: ShieldCheck,
    label: "Cybersecurity & IT",
    category: "Infrastructure",
  },
  { icon: Cpu, label: "AI & Hardware Labs", category: "Deep Tech" },
];

export const AudienceCarousel = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);

  const isVisibleRef = useRef(true);

  // Pause when off-screen
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Smooth continuous auto-scrolling
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let animId: number;
    let lastTime: number | null = null;
    const SPEED_PX_PER_SEC = 85;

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
      const dt = Math.min(0.05, (time - lastTime) / 1000);
      lastTime = time;

      if (!isHovered && !isDraggingRef.current && container) {
        container.scrollLeft += SPEED_PX_PER_SEC * dt;

        // Seamless wrap around when halfway through doubled content
        const maxScroll = container.scrollWidth / 2;
        if (container.scrollLeft >= maxScroll) {
          container.scrollLeft -= maxScroll;
        }
      }
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [isHovered]);

  // Drag-to-scroll interaction handlers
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
    const walk = (x - startXRef.current) * 1.5;
    container.scrollLeft = scrollLeftRef.current - walk;
  };

  const handleMouseUpOrLeave = () => {
    isDraggingRef.current = false;
  };

  const scrollByAmount = (amount: number) => {
    const container = scrollRef.current;
    if (!container) return;
    container.scrollBy({ left: amount, behavior: "smooth" });
  };

  // Duplicate items to enable infinite seamless looping
  const items = [...audiences, ...audiences];

  return (
    <div className="relative w-full">
      {/* Header controls: Eyebrow + Left/Right Manual Nudge buttons */}
      <div className="section-container mb-5 flex items-center justify-between">
        <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          Built for ambitious teams across industries
        </p>

        <div className="hidden sm:flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollByAmount(-300)}
            className="grid h-7 w-7 place-items-center rounded-full border border-border bg-white text-slate-600 transition-colors hover:border-emerald-500/40 hover:bg-emerald-50 hover:text-emerald-700 shadow-sm"
            aria-label="Scroll left"
          >
            <ChevronLeft size={15} />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount(300)}
            className="grid h-7 w-7 place-items-center rounded-full border border-border bg-white text-slate-600 transition-colors hover:border-emerald-500/40 hover:bg-emerald-50 hover:text-emerald-700 shadow-sm"
            aria-label="Scroll right"
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>

      {/* Main Horizontal Moving Track Container with gradient fade edges */}
      <div
        className="relative w-full overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          handleMouseUpOrLeave();
        }}
      >
        {/* Left & Right Gradient Fade Edges */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 md:w-28 bg-gradient-to-r from-background-alt via-background-alt/80 to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 md:w-28 bg-gradient-to-l from-background-alt via-background-alt/80 to-transparent z-10" />

        {/* Scrollable & Draggable Horizon */}
        <div
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          className="flex gap-3.5 overflow-x-auto py-2 px-4 scrollbar-none cursor-grab active:cursor-grabbing select-none"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {items.map(({ icon: Icon, label, category }, index) => (
            <div
              key={`${label}-${index}`}
              className="group flex min-w-[210px] sm:min-w-[230px] shrink-0 items-center gap-3.5 rounded-xl border border-border bg-white px-4 py-3.5 shadow-sm transition-all duration-300 hover:border-emerald-500/40 hover:bg-emerald-50/20 hover:shadow-md hover:-translate-y-0.5"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-emerald-500/20 bg-emerald-50 text-emerald-700 transition-colors group-hover:bg-emerald-100/80 group-hover:scale-105">
                <Icon size={19} />
              </span>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-semibold text-slate-800 whitespace-nowrap group-hover:text-emerald-800 transition-colors">
                  {label}
                </p>
                <p className="text-[10px] font-mono text-muted-foreground whitespace-nowrap">
                  {category}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AudienceCarousel;
