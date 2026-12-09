import type { Metadata } from "next";
import { PhasePlaceholder } from "@/components/layout/PhasePlaceholder";

export const metadata: Metadata = {
  title: "Admin Dashboard",
};

export default function AdminPage() {
  return (
    <PhasePlaceholder
      title="Admin Dashboard"
      phase="Phase 6 — Moderation & Analytics"
      description="Role-protected moderation console for reviewing flagged claims, monitoring recovery rates, and managing platform trust."
      plannedCapabilities={[
        "Role-gated access enforced via Supabase RLS and server checks",
        "Dispute and suspicious claim review queue",
        "Platform recovery metrics and audit trail",
      ]}
    />
  );
}
