export interface NavItem {
  label: string;
  href: string;
}

export interface RoadmapPage {
  title: string;
  href: string;
  phase: string;
  description: string;
}

export const siteConfig = {
  name: "The Lost & Found Detective",
  shortName: "Detective",
  tagline: "Agentic AI Recovery & Ownership Verification",
  description:
    "An AI-powered Lost & Found platform that matches lost and found items using images, descriptions, timestamps, and locations, verifies ownership through intelligent questioning, and coordinates safe recovery.",
  navLinks: [
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Agentic Workflow", href: "/#workflow" },
    { label: "Capabilities", href: "/#features" },
    { label: "Browse Items", href: "/browse" },
  ] satisfies NavItem[],
  plannedPages: [
    {
      title: "Login & Registration",
      href: "/login",
      phase: "Phase 2 — Auth & Database",
      description: "Supabase Authentication with email/password and OAuth session management.",
    },
    {
      title: "User Dashboard",
      href: "/dashboard",
      phase: "Phase 2 — Auth & Database",
      description: "Track your active lost reports, found submissions, and ongoing claims.",
    },
    {
      title: "Report Lost Item",
      href: "/report-lost",
      phase: "Phase 3 — Item Reporting & Storage",
      description: "Upload photos, location coordinates, timestamps, and distinguishing details.",
    },
    {
      title: "Report Found Item",
      href: "/report-found",
      phase: "Phase 3 — Item Reporting & Storage",
      description: "Log found property with image analysis and secure hidden verification traits.",
    },
    {
      title: "Browse Lost & Found",
      href: "/browse",
      phase: "Phase 3 — Item Reporting & Storage",
      description: "Search and filter verified lost and found reports across locations and categories.",
    },
    {
      title: "AI Match Results",
      href: "/matches",
      phase: "Phase 4 — Gemini AI Matching",
      description: "Multimodal confidence scoring across images, descriptions, time, and proximity.",
    },
    {
      title: "Ownership Verification",
      href: "/verify",
      phase: "Phase 5 — Agentic Verification",
      description: "AI-generated challenge questions that validate true ownership before contact reveal.",
    },
    {
      title: "Notifications",
      href: "/notifications",
      phase: "Phase 5 — Agentic Verification",
      description: "Real-time alerts for new candidate matches, verification prompts, and handoffs.",
    },
    {
      title: "Admin Dashboard",
      href: "/admin",
      phase: "Phase 6 — Moderation & Analytics",
      description: "Moderation queue, fraud prevention controls, and recovery analytics.",
    },
  ] satisfies RoadmapPage[],
} as const;
