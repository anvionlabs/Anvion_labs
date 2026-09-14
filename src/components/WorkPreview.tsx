import React from "react";
import { Check, Sparkles } from "lucide-react";

interface WorkPreviewProps {
  name: string;
  index: number;
  accent: string;
}

export default function WorkPreview({ name, index, accent }: WorkPreviewProps) {
  return (
    <div className={`relative h-60 overflow-hidden border-b border-border bg-gradient-to-br ${accent} p-4 sm:p-5`}>
      <div className="flex h-full flex-col justify-between rounded-xl border border-border/80 bg-white/95 p-3.5 sm:p-4 shadow-sm shadow-slate-200/50 backdrop-blur-sm transition-transform duration-500 group-hover:-translate-y-0.5">
        {name === "AI LeadFlow" && (
          <>
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] font-semibold text-slate-500">SYSTEM / 01</span>
                <span className="rounded bg-emerald-50 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-emerald-700">INBOUND ENRICHMENT</span>
              </div>
              <span className="flex items-center gap-1 font-mono text-[9px] font-medium text-emerald-600">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live
              </span>
            </div>

            {/* Main Body */}
            <div className="space-y-2 py-0.5">
              <div className="flex items-center justify-between rounded-lg border border-border/70 bg-slate-50/80 px-2.5 py-1.5">
                <div className="flex items-center gap-2">
                  <div className="grid h-7 w-7 place-items-center rounded-md bg-emerald-100/80 font-mono text-[11px] font-bold text-emerald-800">
                    VV
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-900 leading-none">Victor Vance</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">VP Growth • CloudScale ($12M ARR)</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-700">
                  98 Intent
                </span>
              </div>

              <div className="grid grid-cols-3 gap-1.5 text-[10px]">
                <div className="rounded border border-border/70 bg-white p-1.5 text-center">
                  <span className="text-muted-foreground block text-[9px]">Data Enrich</span>
                  <span className="font-semibold text-emerald-700 flex items-center justify-center gap-0.5 mt-0.5"><Check size={10} /> Verified</span>
                </div>
                <div className="rounded border border-border/70 bg-white p-1.5 text-center">
                  <span className="text-muted-foreground block text-[9px]">Routing</span>
                  <span className="font-semibold text-slate-800 block mt-0.5">Tier 1 AE</span>
                </div>
                <div className="rounded border border-border/70 bg-white p-1.5 text-center">
                  <span className="text-muted-foreground block text-[9px]">Latency</span>
                  <span className="font-semibold text-emerald-700 block mt-0.5">0.8s</span>
                </div>
              </div>
            </div>

            {/* Micro Footer */}
            <div className="flex items-center justify-between border-t border-slate-100 pt-1.5 text-[10px] text-muted-foreground font-mono">
              <span>STATUS: CALENDAR BOOKED</span>
              <span className="text-emerald-700 font-medium">HUBSPOT SYNCED</span>
            </div>
          </>
        )}

        {name === "EstateOS" && (
          <>
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] font-semibold text-slate-500">SYSTEM / 02</span>
                <span className="rounded bg-teal-50 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-teal-700">ESCROW WORKSPACE</span>
              </div>
              <span className="flex items-center gap-1 font-mono text-[9px] font-medium text-emerald-600">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" /> Closing
              </span>
            </div>

            {/* Main Body */}
            <div className="space-y-2 py-0.5">
              <div className="flex items-center justify-between rounded-lg border border-border/70 bg-slate-50/80 px-2.5 py-1.5">
                <div>
                  <p className="text-xs font-semibold text-slate-900 leading-none">450 West 33rd St • Penthouse B</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">Contract Value: $4,850,000</p>
                </div>
                <span className="rounded-full bg-teal-500/15 border border-teal-500/30 px-2 py-0.5 font-mono text-[10px] font-bold text-teal-700">
                  Stage 3/4
                </span>
              </div>

              <div className="space-y-1.5 rounded-lg border border-border/70 bg-white p-2">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-slate-600 font-medium">Due Diligence & Title Clear</span>
                  <span className="font-mono text-[9px] text-emerald-700 font-semibold">100% DONE</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: "85%" }} />
                </div>
              </div>
            </div>

            {/* Micro Footer */}
            <div className="flex items-center justify-between border-t border-slate-100 pt-1.5 text-[10px] text-muted-foreground font-mono">
              <span>DOCS: 4/4 SIGNED</span>
              <span className="text-emerald-700 font-medium">DOCUSIGN SECURED</span>
            </div>
          </>
        )}

        {name === "ClientHub" && (
          <>
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] font-semibold text-slate-500">SYSTEM / 03</span>
                <span className="rounded bg-emerald-50 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-emerald-700">PORTAL SPRINT</span>
              </div>
              <span className="flex items-center gap-1 font-mono text-[9px] font-medium text-emerald-600">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" /> Active
              </span>
            </div>

            {/* Main Body */}
            <div className="space-y-2 py-0.5">
              <div className="flex items-center justify-between rounded-lg border border-border/70 bg-slate-50/80 px-2.5 py-1.5">
                <div>
                  <p className="text-xs font-semibold text-slate-900 leading-none">Apex FinTech Rebrand</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">Sprint 3: Design System & Stripe Flow</p>
                </div>
                <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-700">
                  92% On Track
                </span>
              </div>

              <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                <div className="flex items-center justify-between rounded border border-border/70 bg-white px-2 py-1.5">
                  <span className="text-slate-600 text-[10px]">UI Kit v2.4</span>
                  <span className="rounded bg-emerald-100/70 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-800">Approved</span>
                </div>
                <div className="flex items-center justify-between rounded border border-border/70 bg-white px-2 py-1.5">
                  <span className="text-slate-600 text-[10px]">Invoice #104</span>
                  <span className="rounded bg-emerald-100/70 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-800">Paid $18k</span>
                </div>
              </div>
            </div>

            {/* Micro Footer */}
            <div className="flex items-center justify-between border-t border-slate-100 pt-1.5 text-[10px] text-muted-foreground font-mono">
              <span>APPROVALS: 12/12</span>
              <span className="text-emerald-700 font-medium">STRIPE CONNECTED</span>
            </div>
          </>
        )}

        {name === "SupportAI" && (
          <>
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] font-semibold text-slate-500">SYSTEM / 04</span>
                <span className="rounded bg-emerald-50 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-emerald-700">AI AGENT ENGINE</span>
              </div>
              <span className="flex items-center gap-1 font-mono text-[9px] font-medium text-emerald-600">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" /> 94% Deflection
              </span>
            </div>

            {/* Main Body */}
            <div className="space-y-1.5 py-0.5">
              <div className="rounded-lg border border-border/60 bg-slate-50/80 p-2 text-[11px]">
                <div className="flex items-center gap-1.5 text-[9px] font-mono text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-400" /> Customer • Enterprise Plan
                </div>
                <p className="mt-0.5 text-slate-800 font-medium leading-tight text-[11px]">"How do we configure custom SSO domains via SAML?"</p>
              </div>

              <div className="rounded-lg border border-emerald-500/30 bg-emerald-50/60 p-2 text-[11px]">
                <div className="flex items-center justify-between text-[9px] font-mono text-emerald-700 font-semibold">
                  <span className="flex items-center gap-1"><Sparkles size={10} /> AI Agent Response</span>
                  <span>1.4s • Resolved</span>
                </div>
                <p className="mt-0.5 text-emerald-950 leading-tight text-[10px]">
                  "SSO endpoint auto-provisioned. DNS verification record created."
                </p>
              </div>
            </div>

            {/* Micro Footer */}
            <div className="flex items-center justify-between border-t border-slate-100 pt-1.5 text-[10px] text-muted-foreground font-mono">
              <span>CSAT: 5.0 ★★★★★</span>
              <span className="text-emerald-700 font-medium">ZERO HUMAN HANDOFF</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
