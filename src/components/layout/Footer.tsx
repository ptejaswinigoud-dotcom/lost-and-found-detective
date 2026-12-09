import Link from "next/link";
import { Radar } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-cyan-400/10 bg-[#030611]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand summary */}
          <div className="space-y-4 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-cyan-400 p-[1px]">
                <span className="flex h-full w-full items-center justify-center rounded-[7px] bg-[#071026]">
                  <Radar className="h-4 w-4 text-cyan-400" />
                </span>
              </span>
              <span className="text-sm font-bold text-white">
                {siteConfig.name}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              AI-powered lost &amp; found recovery combining multimodal Gemini
              analysis, spatio-temporal scoring, and ownership verification.
            </p>
            <p className="font-mono text-xs text-slate-500">
              Stack: Next.js · TypeScript · Tailwind · Supabase · Gemini API
            </p>
          </div>

          {/* Core Flows */}
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-300">
              Platform Flows
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/report-lost" className="transition-colors hover:text-cyan-300">
                  Report Lost Item
                </Link>
              </li>
              <li>
                <Link href="/report-found" className="transition-colors hover:text-cyan-300">
                  Report Found Item
                </Link>
              </li>
              <li>
                <Link href="/browse" className="transition-colors hover:text-cyan-300">
                  Browse Lost &amp; Found
                </Link>
              </li>
              <li>
                <Link href="/matches" className="transition-colors hover:text-cyan-300">
                  AI Match Results
                </Link>
              </li>
            </ul>
          </div>

          {/* Account & Safety */}
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-300">
              Verification &amp; Portal
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/login" className="transition-colors hover:text-cyan-300">
                  Login &amp; Registration
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="transition-colors hover:text-cyan-300">
                  User Dashboard
                </Link>
              </li>
              <li>
                <Link href="/verify" className="transition-colors hover:text-cyan-300">
                  Ownership Verification
                </Link>
              </li>
              <li>
                <Link href="/notifications" className="transition-colors hover:text-cyan-300">
                  Notifications
                </Link>
              </li>
            </ul>
          </div>

          {/* Operations */}
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-300">
              Architecture &amp; Admin
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/admin" className="transition-colors hover:text-cyan-300">
                  Admin Dashboard
                </Link>
              </li>
              <li>
                <Link href="/api/health" className="transition-colors hover:text-cyan-300">
                  API Health Status
                </Link>
              </li>
              <li>
                <Link href="/#workflow" className="transition-colors hover:text-cyan-300">
                  Agentic Workflow
                </Link>
              </li>
              <li>
                <Link href="/#features" className="transition-colors hover:text-cyan-300">
                  Security &amp; Privacy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800/70 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; 2026 {siteConfig.name}. Built for intelligent item recovery.
          </p>
          <p className="font-mono">
            Phase 1: Foundation &amp; Landing Experience
          </p>
        </div>
      </div>
    </footer>
  );
}
