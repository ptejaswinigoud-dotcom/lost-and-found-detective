"use client";

import { useState } from "react";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  FileSearch,
  LockKeyhole,
  Send,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

interface WorkflowStage {
  id: string;
  code: string;
  label: string;
  title: string;
  summary: string;
  inputs: string[];
  agentOutput: string;
  guardrail: string;
}

const stages: WorkflowStage[] = [
  {
    id: "intake",
    code: "01",
    label: "Evidence Intake",
    title: "Structured Multimodal Extraction",
    summary:
      "When a report is submitted, photos are uploaded to Supabase Storage and analyzed server-side to extract structured visual tags without altering raw user notes.",
    inputs: [
      "Item image stored in Supabase bucket",
      "Category, color, brand & wear descriptors",
      "Event timestamp + campus/city coordinates",
    ],
    agentOutput:
      'Extracted traits: { object: "Hard-shell laptop sleeve", color: "Charcoal", mark: "Corner zipper fray", zone: "Library 2F" }',
    guardrail:
      "Private verification attributes submitted by finders are encrypted/isolated from public browse endpoints.",
  },
  {
    id: "matching",
    code: "02",
    label: "Candidate Matching",
    title: "Cross-Signal Gemini Reasoning",
    summary:
      "The Detective agent pairs compatible lost and found records across visual similarity, semantic description overlap, and plausible time-location intervals.",
    inputs: [
      "Time filter: found_at >= lost_at - tolerance",
      "Geo radius filter around last-seen location",
      "Gemini multimodal side-by-side reasoning",
    ],
    agentOutput:
      "Candidate #M-204 scored 0.92: matching charcoal fabric weave, 13-inch form factor, and 220m proximity within 90 minutes.",
    guardrail:
      "All Gemini API calls execute strictly inside Next.js server routes; API keys never reach browser bundles.",
  },
  {
    id: "verification",
    code: "03",
    label: "Ownership Gate",
    title: "Dynamic Challenge-Response Questions",
    summary:
      "Before revealing contact details or handoff instructions, the agent generates 2–3 targeted questions derived from non-public clues on the found item.",
    inputs: [
      "Hidden finder notes (e.g., contents, lock screen, scratch)",
      "Claimant free-text responses",
      "Server-side semantic answer evaluation",
    ],
    agentOutput:
      'Challenge: "What sticker or card is tucked inside the front mesh pocket?" -> Claimant answered correctly (Verified).',
    guardrail:
      "Rate-limited attempts and admin escalation prevent brute-force guessing on high-value items.",
  },
  {
    id: "recovery",
    code: "04",
    label: "Guided Recovery",
    title: "Notifications & Safe Handoff",
    summary:
      "Verified matches notify both parties, transition item status to Verified -> Recovered, and log an auditable trail in PostgreSQL.",
    inputs: [
      "Verified ownership state in Supabase",
      "In-app notification triggers for owner & finder",
      "Safe public drop-off or desk pickup confirmation",
    ],
    agentOutput:
      "Match #M-204 marked VERIFIED. Handoff confirmation dispatched to owner and finder dashboards.",
    guardrail:
      "Users confirm final physical return before the case closes and public listings are archived.",
  },
];

const stageIcons = [FileSearch, Bot, LockKeyhole, Send];

export function AgenticWorkflowSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = stages[activeIndex];

  return (
    <section
      id="workflow"
      className="relative border-y border-cyan-400/10 bg-[#060d20]/65 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Agentic Architecture"
          title="Inside the Detective Decision Loop"
          description="Explore how the planned backend workflow transitions an item from raw report to verified recovery. Select any stage below to inspect the pipeline."
          icon={<Sparkles className="h-3.5 w-3.5" />}
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {/* Stage Selector List */}
          <div className="space-y-3 lg:col-span-5">
            {stages.map((stage, index) => {
              const Icon = stageIcons[index];
              const isActive = index === activeIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "w-full rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer",
                    isActive
                      ? "border-cyan-400/50 bg-gradient-to-r from-blue-600/20 to-cyan-500/10 shadow-[0_0_25px_-8px_rgba(56,189,248,0.45)]"
                      : "border-slate-800/80 bg-navy-900/50 hover:border-blue-400/30 hover:bg-navy-900/80"
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "flex h-10 w-10 items-center justify-center rounded-xl border",
                          isActive
                            ? "border-cyan-400/40 bg-cyan-400/15 text-cyan-300"
                            : "border-slate-700/80 bg-navy-950 text-slate-400"
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-widest text-cyan-400">
                          Stage {stage.code}
                        </span>
                        <h3 className="text-base font-semibold text-white">
                          {stage.label}
                        </h3>
                      </div>
                    </div>
                    <ArrowRight
                      className={cn(
                        "h-4 w-4 transition-transform",
                        isActive ? "translate-x-0.5 text-cyan-300" : "text-slate-600"
                      )}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Stage Inspector Panel */}
          <div className="glass-card flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cyan-400/10 pb-4">
                <Badge variant="electric" className="font-mono">
                  Stage {current.code} · {current.label}
                </Badge>
                <Badge variant="neutral" className="font-mono text-[11px]">
                  Interactive Preview (Phases 3–5)
                </Badge>
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-white">{current.title}</h3>
                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  {current.summary}
                </p>
              </div>

              {/* Signals / Inputs */}
              <div className="space-y-2.5">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Pipeline Signals
                </p>
                <ul className="space-y-2">
                  {current.inputs.map((input) => (
                    <li
                      key={input}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{input}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Simulated Agent Log */}
              <div className="rounded-xl border border-blue-400/20 bg-[#040814] p-4">
                <p className="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-blue-400">
                  Illustrative Agent Trace
                </p>
                <p className="font-mono text-xs leading-relaxed text-cyan-200 sm:text-sm">
                  {current.agentOutput}
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-400/20 bg-emerald-500/5 p-3.5">
              <LockKeyhole className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
              <p className="text-xs leading-relaxed text-emerald-100/90">
                <span className="font-semibold text-emerald-300">Security Guardrail: </span>
                {current.guardrail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
