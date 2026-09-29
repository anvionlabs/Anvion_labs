import { motion } from "motion/react";
import {
  Bot,
  CalendarCheck,
  ContactRound,
  Database,
  MailCheck,
} from "lucide-react";

const steps = [
  { label: "Lead", detail: "New enquiry", icon: ContactRound },
  { label: "AI Qualification", detail: "Intent scored", icon: Bot },
  { label: "CRM", detail: "Record enriched", icon: Database },
  { label: "Follow-up", detail: "Sequence active", icon: MailCheck },
  { label: "Booking", detail: "Call scheduled", icon: CalendarCheck },
];

const CYCLE_DURATION = 2.4; // 2.4s total pipeline traversal (fast, smooth & energetic)

const WorkflowVisual = () => (
  <div className="workflow-shell relative overflow-hidden rounded-2xl border border-border bg-white p-4 shadow-xl shadow-slate-200/60 backdrop-blur-xl sm:p-6">
    {/* Header Status Bar */}
    <div className="mb-6 flex items-center justify-between border-b border-border pb-4">
      <div className="flex items-center gap-2">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 shadow-[0_0_12px_rgba(34,197,94,0.8)]" />
        </span>
        <span className="font-mono text-xs font-semibold text-emerald-800 tracking-wide">
          AUTOMATION / LIVE PIPELINE
        </span>
      </div>
      <div className="flex items-center gap-2">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
        <span className="rounded-full border border-emerald-500/20 bg-emerald-50/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700">
          LASER ACTIVE • RUN #AL-2048
        </span>
      </div>
    </div>

    {/* Workflow Pipeline Container */}
    <div className="relative">
      {/* Grid of Steps */}
      <div className="grid gap-3 md:grid-cols-5 relative z-10">
        {steps.map((step, index) => {
          const stepTiming = (index / steps.length) * CYCLE_DURATION;
          const gapTiming = ((index + 0.5) / steps.length) * CYCLE_DURATION;

          return (
            <div key={step.label} className="relative">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  borderColor: [
                    "rgba(226, 232, 240, 0.9)",
                    "rgba(16, 185, 129, 0.85)",
                    "rgba(226, 232, 240, 0.9)",
                  ],
                  boxShadow: [
                    "0 1px 3px 0 rgba(0, 0, 0, 0.04)",
                    "0 0 20px 0 rgba(16, 185, 129, 0.22), 0 4px 12px rgba(16, 185, 129, 0.1)",
                    "0 1px 3px 0 rgba(0, 0, 0, 0.04)",
                  ],
                  backgroundColor: [
                    "rgba(255, 255, 255, 0.98)",
                    "rgba(240, 253, 244, 0.98)",
                    "rgba(255, 255, 255, 0.98)",
                  ],
                }}
                transition={{
                  opacity: { delay: 0.2 + index * 0.08, duration: 0.4 },
                  y: { delay: 0.2 + index * 0.08, duration: 0.4 },
                  borderColor: {
                    duration: CYCLE_DURATION,
                    repeat: Infinity,
                    delay: stepTiming,
                    times: [0, 0.18, 0.38],
                    ease: "easeInOut",
                  },
                  boxShadow: {
                    duration: CYCLE_DURATION,
                    repeat: Infinity,
                    delay: stepTiming,
                    times: [0, 0.18, 0.38],
                    ease: "easeInOut",
                  },
                  backgroundColor: {
                    duration: CYCLE_DURATION,
                    repeat: Infinity,
                    delay: stepTiming,
                    times: [0, 0.18, 0.38],
                    ease: "easeInOut",
                  },
                }}
                className="relative z-10 min-h-28 rounded-xl border border-border bg-white p-3.5 shadow-sm transition-all"
              >
                <div className="mb-5 flex items-center justify-between relative z-10">
                  <motion.span
                    className="grid h-8 w-8 place-items-center rounded-lg border border-emerald-500/20 bg-emerald-50 text-emerald-700 shadow-sm"
                    animate={{
                      scale: [1, 1.15, 1],
                      borderColor: [
                        "rgba(16, 185, 129, 0.2)",
                        "rgba(16, 185, 129, 0.9)",
                        "rgba(16, 185, 129, 0.2)",
                      ],
                      boxShadow: [
                        "none",
                        "0 0 14px rgba(16, 185, 129, 0.55)",
                        "none",
                      ],
                    }}
                    transition={{
                      duration: CYCLE_DURATION,
                      repeat: Infinity,
                      delay: stepTiming,
                      times: [0, 0.18, 0.38],
                      ease: "easeInOut",
                    }}
                  >
                    <step.icon size={16} />
                  </motion.span>
                  <motion.span
                    className="font-mono text-[10px] font-semibold text-muted-foreground"
                    animate={{
                      color: ["#94a3b8", "#059669", "#94a3b8"],
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: CYCLE_DURATION,
                      repeat: Infinity,
                      delay: stepTiming,
                      times: [0, 0.18, 0.38],
                    }}
                  >
                    0{index + 1}
                  </motion.span>
                </div>

                <div className="relative z-10">
                  <p className="text-sm font-bold text-foreground">
                    {step.label}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {step.detail}
                  </p>
                </div>
              </motion.div>

              {/* Desktop Gap Connector (Strictly between cards only, never through them) */}
              {index < steps.length - 1 && (
                <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 w-3 items-center justify-center z-20 pointer-events-none">
                  {/* Subtle connecting bridge */}
                  <div className="h-[2px] w-full bg-slate-200/90" />

                  {/* Traveling laser beam across the gap */}
                  <motion.div
                    className="absolute h-[3px] rounded-full bg-gradient-to-r from-emerald-400 via-emerald-300 to-white shadow-[0_0_8px_#10b981]"
                    animate={{
                      width: ["0%", "100%", "0%"],
                      left: ["0%", "0%", "100%"],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 0.32,
                      repeat: Infinity,
                      repeatDelay: CYCLE_DURATION - 0.32,
                      delay: gapTiming,
                      ease: "easeInOut",
                    }}
                  />

                  {/* Beacon dot in the center of the gap */}
                  <motion.span
                    className="absolute h-2 w-2 rounded-full border border-emerald-400 bg-white shadow-sm"
                    animate={{
                      scale: [1, 1.45, 1],
                      backgroundColor: ["#ffffff", "#10b981", "#ffffff"],
                      borderColor: ["#34d399", "#10b981", "#34d399"],
                      boxShadow: [
                        "none",
                        "0 0 10px rgba(16, 185, 129, 0.95)",
                        "none",
                      ],
                    }}
                    transition={{
                      duration: CYCLE_DURATION,
                      repeat: Infinity,
                      delay: gapTiming,
                      times: [0, 0.12, 0.28],
                      ease: "easeInOut",
                    }}
                  />
                </div>
              )}

              {/* Mobile Vertical Connector */}
              {index < steps.length - 1 && (
                <div className="md:hidden flex justify-center py-1.5">
                  <div className="h-4 w-[2px] bg-slate-200 relative overflow-hidden rounded-full">
                    <motion.div
                      className="absolute top-0 left-0 right-0 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_#10b981]"
                      animate={{ y: [-8, 20], opacity: [0, 1, 0] }}
                      transition={{
                        duration: 0.8,
                        repeat: Infinity,
                        delay: index * 0.25,
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>

    {/* Bottom Status Telemetry Cards */}
    <div className="mt-5 grid gap-3 sm:grid-cols-3">
      {[
        ["Decision Speed", "< 180ms real-time"],
        ["Next Action", "Discovery call scheduled"],
        ["Pipeline Status", "All 5 nodes synchronized & active"],
      ].map(([label, value]) => (
        <div
          key={label}
          className="rounded-xl border border-border/80 bg-slate-50/60 px-3.5 py-2.5 transition-colors hover:border-emerald-500/30"
        >
          <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
            {label}
          </p>
          <p className="mt-1 text-xs font-semibold text-foreground">{value}</p>
        </div>
      ))}
    </div>
  </div>
);

export default WorkflowVisual;
