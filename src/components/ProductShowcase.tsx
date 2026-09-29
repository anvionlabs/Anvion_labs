import {
  Activity,
  Bot,
  CalendarDays,
  PhoneCall,
  UsersRound,
  Rocket,
  LayoutDashboard,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const products = [
  {
    id: "receptionist",
    label: "AI Receptionist",
    title: "Every call answered. Every lead captured.",
    metric: "18 active conversations",
    icon: PhoneCall,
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
    rows: [
      ["Onboarding flow", "Completed"],
      ["Document sharing", "Active"],
      ["Status updates", "Real-time"],
    ],
  },
];

const ProductShowcase = () => (
  <Tabs defaultValue="receptionist" className="w-full">
    <TabsList className="mb-6 flex h-auto w-full justify-start gap-1 overflow-x-auto rounded-lg border border-border bg-slate-100/80 p-1.5">
      {products.map((item) => (
        <TabsTrigger
          key={item.id}
          value={item.id}
          className="min-w-max rounded-md px-4 py-2.5 text-xs font-medium text-muted-foreground transition-all data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-400 data-[state=active]:to-green-400 data-[state=active]:text-slate-950 data-[state=active]:font-semibold data-[state=active]:shadow-sm"
        >
          {item.label}
        </TabsTrigger>
      ))}
    </TabsList>
    {products.map((item) => (
      <TabsContent key={item.id} value={item.id} className="mt-0">
        <div className="grid overflow-hidden rounded-xl border border-border bg-white shadow-sm lg:grid-cols-[0.85fr_1.15fr]">
          <div className="flex flex-col justify-between border-b border-border p-6 lg:border-b-0 lg:border-r lg:p-10">
            <div>
              <span className="mb-7 grid h-11 w-11 place-items-center rounded-lg border border-emerald-500/30 bg-emerald-50 text-emerald-700">
                <item.icon size={21} />
              </span>
              <p className="mb-3 font-mono text-xs uppercase text-emerald-700">
                {item.label}
              </p>
              <h3 className="max-w-md text-2xl font-semibold leading-tight text-foreground md:text-3xl">
                {item.title}
              </h3>
              <p className="mt-5 max-w-md text-sm leading-6 text-muted-foreground">
                Designed to connect customer interactions, business rules, and
                human oversight in one production-ready workflow.
              </p>
            </div>
            <div className="mt-10 flex items-center gap-2 text-xs text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {item.metric}
            </div>
          </div>
          <div className="bg-slate-50/70 p-4 sm:p-7">
            <div className="rounded-lg border border-border bg-white p-4 shadow-md shadow-slate-200/50">
              <div className="mb-5 flex items-center justify-between border-b border-border pb-4">
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Operations Console
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Live demo environment
                  </p>
                </div>
                <span className="rounded border border-emerald-500/30 bg-emerald-50 px-2 py-1 font-mono text-[10px] font-medium text-emerald-700">
                  DEMO DATA
                </span>
              </div>
              <div className="space-y-2">
                {item.rows.map(([name, status], index) => (
                  <div
                    key={name}
                    className="grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-md border border-border/70 bg-slate-50/50 px-3 py-3"
                  >
                    <span className="grid h-7 w-7 place-items-center rounded bg-slate-100 font-mono text-[10px] text-muted-foreground">
                      0{index + 1}
                    </span>
                    <span className="text-xs font-medium text-foreground sm:text-sm">
                      {name}
                    </span>
                    <span className="text-right font-mono text-[10px] font-medium text-emerald-700 sm:text-xs">
                      {status}
                    </span>
                  </div>
                ))}
              </div>
              <div
                className="mt-4 grid grid-cols-7 items-end gap-2 rounded-md border border-border/70 bg-slate-50/50 p-4"
                aria-label="Illustrative activity chart"
              >
                {[38, 56, 44, 72, 62, 88, 76].map((height, index) => (
                  <div
                    key={index}
                    className="relative h-24 overflow-hidden rounded-sm bg-slate-200/80"
                  >
                    <div
                      className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-emerald-400 to-green-500"
                      style={{ height: `${height}%` }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </TabsContent>
    ))}
  </Tabs>
);

export default ProductShowcase;
