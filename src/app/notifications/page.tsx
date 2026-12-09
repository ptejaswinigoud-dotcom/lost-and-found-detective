import type { Metadata } from "next";
import { PhasePlaceholder } from "@/components/layout/PhasePlaceholder";

export const metadata: Metadata = {
  title: "Notifications",
};

export default function NotificationsPage() {
  return (
    <PhasePlaceholder
      title="Notifications Center"
      phase="Phase 5 — Agentic Verification & Recovery"
      description="Stay alerted when the Detective agent discovers a high-confidence match, issues a verification prompt, or confirms recovery."
      plannedCapabilities={[
        "Database-persisted notification feed backed by Supabase",
        "Read/unread management and actionable deep links",
        "Status notifications across matching, verification, and handoff",
      ]}
    />
  );
}
