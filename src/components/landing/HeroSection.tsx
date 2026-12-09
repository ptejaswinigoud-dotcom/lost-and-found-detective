import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Lock,
  MapPin,
  Radar,
  ScanSearch,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-cyan-400/10 pt-14 pb-20 sm:pt-20 sm:pb-28">
      {/* Background atmospheric layers */}
      <div className="pointer-events-none absolute inset-0 bg-detective-grid opacity-55" />
      <div className="pointer-events-none absolute inset-0 bg-electric-radial" />
      <div className="pointer-events-none absolute -top-28 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-blue-600/15 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left: Copy & Primary CTAs */}
        <div className="space-y-8 lg:col-span-6">
          <div className="inline-flex items-center gap-2">
            <Badge variant="electric">
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              <span>AI-Powered Lost &amp; Found Detective</span>
            </Badge>
          </div>

          <div className="space-y-5">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Reunite Lost Items with{" "}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                Agentic AI Precision.
              </span>
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Submit a photo, description, timestamp, and location. Our Gemini-powered
              detective workflow cross-analyzes lost and found reports, verifies
              true ownership with targeted questions, and coordinates safe
              recovery.
            </p>
          </div>

          <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <ButtonLink href="/report-lost" variant="primary" size="lg">
              Report a Lost Item
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/report-found" variant="secondary" size="lg">
              <ScanSearch className="h-4 w-4 text-cyan-300" />
              Report Found Item
            </ButtonLink>
          </div>

          {/* Trust pillars */}
          <div className="grid grid-cols-1 gap-3 pt-2 text-xs text-slate-400 sm:grid-cols-3 sm:text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400" />
              <span>Image + Text Matching</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-cyan-400" />
              <span>Challenge Verification</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="h-4 w-4 shrink-0 text-cyan-400" />
              <span>Privacy-First Handoff</span>
            </div>
          </div>
        </div>

        {/* Right: Detective Case Analysis Preview Card */}
        <div className="relative lg:col-span-6">
          <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-blue-600/20 via-cyan-500/10 to-indigo-500/20 blur-2xl" />

          <div className="glass-card relative overflow-hidden rounded-3xl p-5 sm:p-6">
            {/* Subtle scanning beam */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-cyan-400/10 via-blue-500/10 to-transparent animate-scan-beam" />

            {/* Card Header */}
            <div className="relative flex flex-wrap items-center justify-between gap-2 border-b border-cyan-400/10 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75 animate-pulse-ring" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" />
                </span>
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-cyan-300">
                  Detective Match Dossier
                </span>
              </div>
              <Badge variant="neutral" className="font-mono text-[11px]">
                Illustrative UI Preview
              </Badge>
            </div>

            {/* Side-by-side comparison */}
            <div className="relative mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-blue-400/15 bg-navy-950/75 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="rounded-md bg-rose-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-rose-300">
                    Lost Report
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    #L-4092
                  </span>
                </div>
                <p className="text-sm font-semibold text-white">
                  Matte Navy Earbuds Case
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Sony-style wireless charging case with small silver scuff near
                  USB-C port.
                </p>
                <div className="mt-3 space-y-1 text-[11px] text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-blue-400" />
                    <span>North Engineering Atrium</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-blue-400" />
                    <span>Reported 2h ago</span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-cyan-400/20 bg-navy-950/75 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                    Found Report
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    #F-8174
                  </span>
                </div>
                <p className="text-sm font-semibold text-white">
                  Dark Blue Audio Case
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Turned in near ground-floor lockers. Hidden sticker trait
                  stored privately.
                </p>
                <div className="mt-3 space-y-1 text-[11px] text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                    <span>Engineering Hall — 120m away</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-cyan-400" />
                    <span>Logged 45m after loss</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Confidence Signals */}
            <div className="relative mt-4 rounded-2xl border border-cyan-400/15 bg-[#060d20]/90 p-4">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Radar className="h-4 w-4 text-cyan-400" />
                  <span className="text-xs font-semibold text-slate-200">
                    Multimodal Signal Breakdown
                  </span>
                </div>
                <span className="font-mono text-sm font-bold text-cyan-300">
                  94% Match Target
                </span>
              </div>

              <div className="space-y-2.5 text-xs">
                <div>
                  <div className="mb-1 flex justify-between text-slate-400">
                    <span>Visual Feature Overlap</span>
                    <span className="font-mono text-slate-200">96%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full w-[96%] rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
                  </div>
                </div>
                <div>
                  <div className="mb-1 flex justify-between text-slate-400">
                    <span>Description Semantics</span>
                    <span className="font-mono text-slate-200">91%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full w-[91%] rounded-full bg-gradient-to-r from-blue-600 to-blue-400" />
                  </div>
                </div>
                <div>
                  <div className="mb-1 flex justify-between text-slate-400">
                    <span>Location &amp; Time Alignment</span>
                    <span className="font-mono text-slate-200">95%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full w-[95%] rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" />
                  </div>
                </div>
              </div>
            </div>

            {/* Agentic Verification Prompt */}
            <div className="relative mt-4 flex items-start gap-3 rounded-xl border border-blue-400/20 bg-blue-500/10 p-3.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
              <div className="space-y-1 text-xs">
                <p className="font-semibold text-white">
                  Agentic Ownership Gate Ready
                </p>
                <p className="text-slate-300">
                  &ldquo;Before contact details unlock, confirm the sticker or
                  engraving inside the lid.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
