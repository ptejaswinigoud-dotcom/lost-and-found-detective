import type { Metadata } from "next";
import { PhasePlaceholder } from "@/components/layout/PhasePlaceholder";

export const metadata: Metadata = {
  title: "Report Lost Item",
};

export default function ReportLostPage() {
  return (
    <PhasePlaceholder
      title="Report Lost Item"
      phase="Phase 3 — Reporting & Image Storage"
      description="Submit details, photos, location, and timestamp of a lost item so the Detective workflow can begin scanning for matches."
      plannedCapabilities={[
        "Image upload to private/public Supabase Storage buckets",
        "Structured location, timestamp, and category metadata capture",
        "Automatic Gemini vision feature extraction upon submission (Phase 4)",
      ]}
    />
  );
}
