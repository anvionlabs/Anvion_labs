import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Activity,
  Bot,
  CalendarDays,
  PhoneCall,
  UsersRound,
  Rocket,
  LayoutDashboard,
} from "lucide-react";
import { cn } from "@/lib/utils";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const products = [
  {
    id: "receptionist",
    label: "AI Receptionist",
    title: "Every call answered. Every lead captured.",
    metric: "18 active conversations",
    icon: PhoneCall,
    chartData: [38, 56, 44, 72, 62, 88, 76],
    rows: [
      ["Morgan Lee", "Qualified"],
      ["Avery Studio", "Booked"],
      ["Northstar Co.", "Follow-up"],
    ],
  },
  {
    id: "intelligence",
    label: "Lead Intelligence",
    title: "Turn raw enquiries into sales-ready context.",
    metric: "74 intent score",
    icon: Activity,
    chartData: [45, 68, 82, 60, 91, 74, 95],
    rows: [
      ["Pricing page", "High intent"],
      ["Team size", "11–50"],
      ["Recommended", "Priority route"],
    ],
  },
  {
    id: "dashboard",
    label: "SaaS Dashboard",
    title: "One clear view of product momentum.",
    metric: "Demo workspace",
    icon: UsersRound,
    chartData: [52, 70, 65, 84, 78, 92, 88],
    rows: [
      ["Active users", "1,284 demo"],
      ["Activation", "68% demo"],
      ["Open issues", "12 demo"],
    ],
  },
  {
    id: "crm",
    label: "CRM Automation",
    title: "Move every opportunity to the right next step.",
    metric: "5 workflows online",
    icon: CalendarDays,
    chartData: [34, 48, 62, 75, 86, 70, 92],
    rows: [
      ["New lead", "Enrich"],
      ["Qualified", "Assign owner"],
      ["Proposal", "Reminder"],
    ],
  },
  {
    id: "agents",
    label: "Multi-Agent Workforce",
    title: "Specialized agents working as one system.",
    metric: "4 agents coordinated",
    icon: Bot,
    chartData: [60, 78, 68, 94, 80, 89, 96],
    rows: [
      ["Research agent", "Complete"],
      ["Qualification agent", "Working"],
      ["Scheduling agent", "Queued"],
    ],
  },
  {
    id: "mvp",
    label: "MVP Engineering",
    title: "Launch your product faster with scalable foundations.",
    metric: "2-4 week delivery",
    icon: Rocket,
    chartData: [40, 58, 72, 82, 88, 85, 98],
    rows: [
      ["Core Architecture", "Complete"],
      ["Authentication", "Deployed"],
      ["Beta Release", "Active"],
    ],
  },
  {
    id: "portal",
    label: "Client Portals",
    title: "A unified, white-label workspace for your customers.",
    metric: "24 active portals",
    icon: LayoutDashboard,
    chartData: [48, 62, 74, 85, 90, 82, 94],
    rows: [
      ["Onboarding flow", "Completed"],
      ["Document sharing", "Active"],
      ["Status updates", "Real-time"],
    ],
  },
];

const ProductShowcase = () => {
  const [activeTab, setActiveTab] = useState("receptionist");
  const currentProduct =
    products.find((p) => p.id === activeTab) || products[0];

  return (
    <div className="w-full">
      {/* Dynamic Animated Tabs Header */}
      <div className="mb-6 flex h-auto w-full justify-start gap-1 overflow-x-auto rounded-lg border border-border bg-slate-100/80 p-1.5 scrollbar-none">
        {products.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "relative min-w-max rounded-md px-4 py-2.5 text-xs font-medium transition-colors cursor-pointer select-none",
                isActive
                  ? "text-slate-950 font-semibold"
                  : "text-muted-foreground hover:text-foreground hover:bg-slate-200/50",
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="activeProductShowcaseTab"
                  className="absolute inset-0 rounded-md bg-gradient-to-r from-emerald-400 to-green-400 shadow-sm"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Showcase Card */}
      <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentProduct.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="grid lg:grid-cols-[0.85fr_1.15fr]"
          >
            {/* Left Column: Product Value Narrative */}
            <div className="flex flex-col justify-between border-b border-border p-6 lg:border-b-0 lg:border-r lg:p-10">
              <div>
                <motion.span
                  animate={{
                    y: [0, -3, 0],
                    boxShadow: [
                      "0 0 0 rgba(16, 185, 129, 0)",
                      "0 0 16px rgba(16, 185, 129, 0.35)",
                      "0 0 0 rgba(16, 185, 129, 0)",
                    ],
                  }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="mb-7 grid h-11 w-11 place-items-center rounded-lg border border-emerald-500/30 bg-emerald-50 text-emerald-700 shadow-xs"
                >
                  <currentProduct.icon size={21} />
                </motion.span>

                <p className="mb-3 font-mono text-xs uppercase tracking-wider text-emerald-700 font-semibold">
                  {currentProduct.label}
                </p>

                <h3 className="max-w-md text-2xl font-semibold leading-tight text-foreground md:text-3xl">
                  {currentProduct.title}
                </h3>

                <p className="mt-5 max-w-md text-sm leading-6 text-muted-foreground">
                  Designed to connect customer interactions, business rules, and
                  human oversight in one production-ready workflow.
                </p>
              </div>

              {/* Bottom Live Metric Status */}
              <div className="mt-10 flex items-center gap-2.5 text-xs text-muted-foreground">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                </span>
                <span className="font-medium text-slate-700 font-mono">
                  {currentProduct.metric}
                </span>
              </div>
            </div>

            {/* Right Column: Live Operations Console */}
            <div className="bg-slate-50/70 p-4 sm:p-7">
              <div className="rounded-lg border border-border bg-white p-4 sm:p-5 shadow-md shadow-slate-200/50">
                {/* Console Header */}
                <div className="mb-5 flex items-center justify-between border-b border-border pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-foreground">
                        Operations Console
                      </p>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Live demo environment
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded border border-emerald-500/30 bg-emerald-50 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-700 shadow-2xs">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    DEMO DATA
                  </span>
                </div>

                {/* Staggered Row Entries */}
                <div className="space-y-2.5">
                  {currentProduct.rows.map(([name, status], index) => (
                    <motion.div
                      key={`${currentProduct.id}-row-${index}`}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: index * 0.09,
                        duration: 0.35,
                        ease: "easeOut",
                      }}
                      whileHover={{ scale: 1.015, x: 3 }}
                      className="group grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-md border border-border/70 bg-slate-50/50 hover:bg-emerald-50/40 hover:border-emerald-500/30 px-3.5 py-3 transition-all cursor-default"
                    >
                      <span className="grid h-7 w-7 place-items-center rounded bg-slate-100 group-hover:bg-emerald-100/70 font-mono text-[10px] font-semibold text-muted-foreground group-hover:text-emerald-800 transition-colors">
                        0{index + 1}
                      </span>
                      <span className="text-xs font-semibold text-foreground sm:text-sm">
                        {name}
                      </span>
                      <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold text-emerald-700 sm:text-xs">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span>{status}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Animated Activity Chart */}
                <div className="mt-4 rounded-md border border-border/70 bg-slate-50/50 p-4">
                  <div className="mb-2.5 flex items-center justify-between text-[10px] font-mono text-muted-foreground">
                    <span className="flex items-center gap-1.5 font-semibold text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                      Live Activity Waveform
                    </span>
                    <span className="text-slate-400">Throughput Peak: 98%</span>
                  </div>

                  <div
                    className="grid grid-cols-7 items-end gap-2"
                    aria-label="Illustrative activity chart"
                  >
                    {currentProduct.chartData.map((height, index) => (
                      <div
                        key={`${currentProduct.id}-bar-${index}`}
                        className="group/bar flex flex-col items-center gap-1.5"
                      >
                        <div className="relative h-24 w-full overflow-hidden rounded-sm bg-slate-200/80 flex flex-col justify-end">
                          <motion.div
                            initial={{ height: "0%" }}
                            animate={{
                              height: [
                                `${height}%`,
                                `${Math.min(
                                  96,
                                  Math.max(
                                    25,
                                    height + (index % 2 === 0 ? 8 : -7),
                                  ),
                                )}%`,
                                `${height}%`,
                              ],
                            }}
                            transition={{
                              height: {
                                times: [0, 0.5, 1],
                                duration: 2.8,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: index * 0.2,
                              },
                            }}
                            className="relative w-full bg-gradient-to-t from-emerald-500 via-emerald-400 to-green-400 rounded-sm shadow-[0_0_8px_rgba(16,185,129,0.25)] transition-colors group-hover/bar:from-emerald-600 group-hover/bar:to-emerald-300"
                          >
                            {/* Moving light shimmer pulse */}
                            <motion.div
                              className="absolute inset-x-0 h-4 bg-gradient-to-b from-white/35 to-transparent pointer-events-none"
                              animate={{ y: ["-100%", "200%"] }}
                              transition={{
                                duration: 2.4,
                                repeat: Infinity,
                                delay: index * 0.25,
                                ease: "linear",
                              }}
                            />
                          </motion.div>
                        </div>
                        <span className="font-mono text-[9px] font-medium text-slate-400 group-hover/bar:text-emerald-700 transition-colors">
                          {DAYS[index]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ProductShowcase;
