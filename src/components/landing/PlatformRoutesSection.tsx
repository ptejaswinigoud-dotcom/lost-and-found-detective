import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Clock3 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";

export function PlatformRoutesSection() {
  return (
    <section className="border-t border-cyan-400/10 bg-[#050b1a]/70 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="10-Page Architecture"
          title="Phased Build Roadmap"
          description="The complete Next.js route structure is scaffolded cleanly. Phase 1 delivers the design system and landing experience before backend phases begin."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Active Phase 1 Card */}
          <div className="glass-card rounded-2xl border-cyan-400/40 p-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <Badge variant="emerald" className="font-mono text-[11px]">
                <CheckCircle2 className="h-3 w-3" />
                Phase 1 — Live
              </Badge>
              <span className="font-mono text-xs text-slate-400">/</span>
            </div>
            <h3 className="text-base font-bold text-white">Landing Page</h3>
            <p className="mt-1.5 text-sm text-slate-300">
              Dark navy &amp; electric blue UI foundation, reusable components,
              and interactive workflow showcase.
            </p>
          </div>

          {/* Upcoming Planned Pages */}
          {siteConfig.plannedPages.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              className="glass-card glass-card-hover group rounded-2xl p-5"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <Badge variant="neutral" className="font-mono text-[11px]">
                  <Clock3 className="h-3 w-3 text-cyan-400" />
                  {page.phase}
                </Badge>
                <ArrowUpRight className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
              </div>
              <h3 className="text-base font-bold text-white group-hover:text-cyan-200">
                {page.title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-400">{page.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
