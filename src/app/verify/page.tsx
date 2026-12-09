import type { Metadata } from "next";
import { PhasePlaceholder } from "@/components/layout/PhasePlaceholder";

export const metadata: Metadata = {
  title: "Ownership Verification",
};

export default function VerifyPage() {
  return (
    <PhasePlaceholder
      title="Ownership Verification"
      phase="Phase 5 — Agentic Verification & Recovery"
      description="Intelligent ownership challenge workflow that generates targeted questions from hidden item traits before unlocking recovery handoff."
      plannedCapabilities={[
        "AI-generated verification questions tailored to the matched item",
        "Server-side answer evaluation with confidence threshold gating",
        "Safe contact/handoff unlock only after verification succeeds",
      ]}
    />
  );
}
