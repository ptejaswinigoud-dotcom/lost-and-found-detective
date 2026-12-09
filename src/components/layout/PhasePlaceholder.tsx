import { ArrowLeft, Construction, Layers } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

interface PhasePlaceholderProps {
  title: string;
  phase: string;
  description: string;
  plannedCapabilities: string[];
}

export function PhasePlaceholder({
  title,
  phase,
  description,
  plannedCapabilities,
}: PhasePlaceholderProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#040814]">
      <Navbar />
      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0 bg-detective-grid opacity-45" />
        <div className="pointer-events-none absolute inset-0 bg-electric-radial" />

        <Card className="relative z-10 max-w-2xl space-y-6 p-8 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge variant="amber" className="font-mono">
              <Construction className="h-3.5 w-3.5" />
              {phase}
            </Badge>
            <Badge variant="neutral" className="font-mono">
              Backend Not Wired Yet
            </Badge>
          </div>

          <div className="space-y-3">
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {title}
            </h1>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              {description}
            </p>
          </div>

          <div className="rounded-xl border border-cyan-400/15 bg-navy-950/70 p-5">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
              <Layers className="h-4 w-4" />
              Planned Implementation Scope
            </div>
            <ul className="space-y-2 text-sm text-slate-400">
              {plannedCapabilities.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <ButtonLink href="/" variant="primary" size="md">
              <ArrowLeft className="h-4 w-4" />
              Back to Landing Page
            </ButtonLink>
            <ButtonLink href="/#workflow" variant="secondary" size="md">
              View Agentic Architecture
            </ButtonLink>
          </div>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
