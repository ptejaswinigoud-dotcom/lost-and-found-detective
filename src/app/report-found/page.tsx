import type { Metadata } from "next";
import { PhasePlaceholder } from "@/components/layout/PhasePlaceholder";

export const metadata: Metadata = {
  title: "Report Found Item",
};

export default function ReportFoundPage() {
  return (
    <PhasePlaceholder
      title="Report Found Item"
      phase="Phase 3 — Reporting & Image Storage"
      description="Log a found item safely, including hidden verification traits that remain private until ownership is proven."
      plannedCapabilities={[
        "Photo upload with secure Supabase Storage integration",
        "Private distinguishing-detail field used only for AI verification questions",
        "Instant matching trigger against active lost item reports",
      ]}
    />
  );
}
