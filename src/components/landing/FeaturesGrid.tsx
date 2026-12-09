import {
  Bell,
  EyeOff,
  MapPinned,
  ShieldAlert,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";

const features = [
  {
    title: "Multimodal Image & Text Matching",
    description:
      "Gemini vision analyzes item photos alongside free-form descriptions to catch visual details keywords alone miss.",
    icon: Sparkles,
  },
  {
    title: "Time & Location Intelligence",
    description:
      "Matches are weighted by realistic time windows and geographic proximity so irrelevant distant reports stay filtered out.",
    icon: MapPinned,
  },
  {
    title: "AI Ownership Verification",
    description:
      "Claimants answer bespoke questions generated from hidden finder notes before any private contact info is shared.",
    icon: UserCheck,
  },
  {
    title: "Privacy-Masked Public Listings",
    description:
      "Sensitive identifiers, serial numbers, and internal contents remain hidden in PostgreSQL and never appear in public cards.",
    icon: EyeOff,
  },
  {
    title: "Real-Time Recovery Alerts",
    description:
      "Automatic notifications keep owners and finders updated on new candidate matches, verification prompts, and handoffs.",
    icon: Bell,
  },
  {
    title: "Admin Moderation & Trust",
    description:
      "Dedicated admin tooling flags suspicious claims, handles disputes, and tracks verified item recovery metrics.",
    icon: ShieldAlert,
  },
];

export function FeaturesGrid() {
  return (
    <section id="features" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Core Capabilities"
          title="Built for Accuracy, Speed, and Trust"
          description="Every layer of The Lost & Found Detective is designed around real-world recovery safety and clean server-side security."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title} hoverable className="flex flex-col gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/25 bg-gradient-to-br from-blue-600/25 to-cyan-500/15 text-cyan-300">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-400">
                    {feature.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
