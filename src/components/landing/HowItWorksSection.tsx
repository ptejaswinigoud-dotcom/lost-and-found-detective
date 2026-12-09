import { BellRing, Camera, Cpu, KeyRound } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    step: "01",
    title: "Capture Item Evidence",
    description:
      "Log a lost or found item with photos, descriptive cues, exact timestamps, and location pins. Finders can record private details hidden from public listings.",
    icon: Camera,
  },
  {
    step: "02",
    title: "Gemini Multimodal Scan",
    description:
      "Server-side Gemini pipelines compare visual attributes, semantic descriptions, time windows, and geographic radius to surface high-confidence candidates.",
    icon: Cpu,
  },
  {
    step: "03",
    title: "Agentic Ownership Check",
    description:
      "Instead of exposing contact details immediately, the Detective generates targeted questions based on private item traits to verify the true owner.",
    icon: KeyRound,
  },
  {
    step: "04",
    title: "Notify & Recover Safely",
    description:
      "Once ownership confidence passes threshold, both parties receive instant notifications and guided handoff steps to complete the recovery.",
    icon: BellRing,
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title="From Lost Report to Verified Recovery in Four Steps"
          description="Traditional lost-and-found boards rely on manual scrolling and guesswork. The Detective automates investigation while protecting ownership."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.step} hoverable className="relative flex flex-col justify-between">
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/25 bg-blue-500/15 text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-2xl font-bold text-slate-700">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
                <div className="mt-6 h-0.5 w-12 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400/40" />
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
