import type { Metadata } from "next";
import { PhasePlaceholder } from "@/components/layout/PhasePlaceholder";

export const metadata: Metadata = {
  title: "Browse Lost & Found Items",
};

export default function BrowsePage() {
  return (
    <PhasePlaceholder
      title="Browse Lost & Found Items"
      phase="Phase 3 — Reporting & Image Storage"
      description="Search and filter real database-backed lost and found item reports without exposing sensitive ownership verification secrets."
      plannedCapabilities={[
        "PostgreSQL full-text and filterable query across categories, dates, and locations",
        "Safe public preview cards hiding sensitive verification traits",
        "Direct trigger to claim or link a potential match",
      ]}
    />
  );
}
