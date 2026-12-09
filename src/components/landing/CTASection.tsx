import { ArrowRight, Compass, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export function CTASection() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="glass-card relative overflow-hidden rounded-3xl border-cyan-400/25 px-6 py-12 text-center sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-blue-500/25 blur-[90px]" />

          <div className="relative mx-auto max-w-2xl space-y-6">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/30 bg-blue-500/15 text-cyan-300">
              <ShieldCheck className="h-6 w-6" />
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready for Phase 2: Authentication &amp; Real Database Storage
            </h2>

            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              Review the project structure and landing experience above. Once
              approved, we&apos;ll wire Supabase PostgreSQL, Auth, Storage, and
              Gemini AI matching step by step.
            </p>

            <div className="flex flex-col justify-center gap-3.5 pt-2 sm:flex-row">
              <ButtonLink href="/browse" variant="primary" size="lg">
                Preview Planned Routes
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/#workflow" variant="secondary" size="lg">
                <Compass className="h-4 w-4 text-cyan-300" />
                Inspect Agentic Workflow
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
