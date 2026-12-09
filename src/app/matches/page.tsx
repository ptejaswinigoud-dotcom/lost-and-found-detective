import type { Metadata } from "next";
import { PhasePlaceholder } from "@/components/layout/PhasePlaceholder";

export const metadata: Metadata = {
  title: "AI Match Results",
};

export default function MatchesPage() {
  return (
    <PhasePlaceholder
      title="AI Match Results"
      phase="Phase 4 — Gemini Multimodal Matching"
      description="Server-side Gemini API analysis comparing visual similarity, descriptions, timestamps, and geographic proximity."
      plannedCapabilities={[
        "Multimodal Gemini image + text comparison via server-only API routes",
        "Transparent confidence score breakdown (Visual, Semantic, Spatio-temporal)",
        "One-click launch into agentic ownership verification",
      ]}
    />
  );
}
