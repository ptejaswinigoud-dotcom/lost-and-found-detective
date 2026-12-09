import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  AlertTriangle,
  Bell,
  Clock,
  FolderSearch,
  LogOut,
  MapPin,
  PlusCircle,
  Radar,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "User Dashboard",
};

interface DbItemRow {
  id: string;
  type: "lost" | "found";
  title: string;
  category: string;
  location_name: string;
  status: string;
  event_timestamp: string;
  created_at: string;
}

interface DbNotificationRow {
  id: string;
  title: string;
  message: string;
  is_read: boolean;
  action_url: string | null;
  created_at: string;
}

function DashboardSkeleton() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <div className="glass-card h-28 animate-pulse rounded-2xl" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((slot) => (
          <div key={slot} className="glass-card h-28 animate-pulse rounded-2xl" />
        ))}
      </div>
      <div className="glass-card h-64 animate-pulse rounded-2xl" />
    </div>
  );
}

async function DashboardContent() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/dashboard");
  }

  const [profileRes, itemsRes, matchesRes, notificationsRes] = await Promise.all([
    supabase
      .from("profiles")
      .select("full_name, email, role")
      .eq("id", user.id)
      .maybeSingle(),
    supabase
      .from("items")
      .select(
        "id, type, title, category, location_name, status, event_timestamp, created_at"
      )
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(10),
    supabase.from("matches").select("id", { count: "exact", head: true }),
    supabase
      .from("notifications")
      .select("id, title, message, is_read, action_url, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const schemaErrors = [
    profileRes.error,
    itemsRes.error,
    matchesRes.error,
    notificationsRes.error,
  ].filter(Boolean);

  const items: DbItemRow[] = itemsRes.data ?? [];
  const notifications: DbNotificationRow[] = notificationsRes.data ?? [];
  const lostCount = items.filter((item) => item.type === "lost").length;
  const foundCount = items.filter((item) => item.type === "found").length;
  const matchCount = matchesRes.count ?? 0;
  const unreadAlerts = notifications.filter((n) => !n.is_read).length;

  const displayName =
    profileRes.data?.full_name?.trim() ||
    (typeof user.user_metadata?.full_name === "string" &&
      user.user_metadata.full_name.trim()) ||
    user.email ||
    "Detective User";

  const role = profileRes.data?.role ?? "user";

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <Card className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="electric" className="font-mono text-[11px]">
              <Radar className="h-3.5 w-3.5 text-cyan-300" />
              Active Session
            </Badge>
            <Badge variant="cyan" className="font-mono text-[11px] uppercase">
              Role: {role}
            </Badge>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Welcome, {displayName}
          </h1>
          <p className="text-sm text-slate-400">
            Signed in as <span className="font-mono text-slate-200">{user.email}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href="/report-lost" variant="primary" size="md">
            <PlusCircle className="h-4 w-4" />
            Report Lost Item
          </ButtonLink>
          <ButtonLink href="/report-found" variant="secondary" size="md">
            Report Found Item
          </ButtonLink>
          <form action="/auth/signout" method="post">
            <Button type="submit" variant="outline" size="md">
              <LogOut className="h-4 w-4" />
              Sign Out
            </Button>
          </form>
        </div>
      </Card>

      {/* Schema Not Initialized Notice (only shown if SQL tables don't exist yet) */}
      {schemaErrors.length > 0 && (
        <Card className="border-amber-400/30 bg-amber-500/5 p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
            <div className="space-y-1.5 text-sm">
              <p className="font-semibold text-amber-200">
                Supabase Database Tables Not Detected Yet
              </p>
              <p className="text-slate-300">
                Your authentication session is active, but the PostgreSQL tables
                haven&apos;t been created in your Supabase project yet. Run{" "}
                <code className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-xs text-cyan-300">
                  supabase/schema.sql
                </code>{" "}
                inside your Supabase Dashboard → SQL Editor to initialize{" "}
                <code className="font-mono text-xs text-slate-200">profiles</code>,{" "}
                <code className="font-mono text-xs text-slate-200">items</code>,{" "}
                <code className="font-mono text-xs text-slate-200">matches</code>, and{" "}
                <code className="font-mono text-xs text-slate-200">notifications</code>.
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Real Database Summary Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card hoverable className="space-y-2">
          <div className="flex items-center justify-between text-xs font-medium text-slate-400">
            <span>Lost Reports</span>
            <Search className="h-4 w-4 text-rose-400" />
          </div>
          <p className="font-mono text-3xl font-bold text-white">{lostCount}</p>
          <p className="text-xs text-slate-500">Tracked from `items` table</p>
        </Card>

        <Card hoverable className="space-y-2">
          <div className="flex items-center justify-between text-xs font-medium text-slate-400">
            <span>Found Submissions</span>
            <FolderSearch className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="font-mono text-3xl font-bold text-white">{foundCount}</p>
          <p className="text-xs text-slate-500">Tracked from `items` table</p>
        </Card>

        <Card hoverable className="space-y-2">
          <div className="flex items-center justify-between text-xs font-medium text-slate-400">
            <span>Candidate Matches</span>
            <Sparkles className="h-4 w-4 text-cyan-400" />
          </div>
          <p className="font-mono text-3xl font-bold text-white">{matchCount}</p>
          <p className="text-xs text-slate-500">From `matches` (Phase 4)</p>
        </Card>

        <Card hoverable className="space-y-2">
          <div className="flex items-center justify-between text-xs font-medium text-slate-400">
            <span>Unread Alerts</span>
            <Bell className="h-4 w-4 text-blue-400" />
          </div>
          <p className="font-mono text-3xl font-bold text-white">{unreadAlerts}</p>
          <p className="text-xs text-slate-500">From `notifications` table</p>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Recent Item Reports */}
        <Card className="space-y-5 lg:col-span-8">
          <div className="flex items-center justify-between border-b border-cyan-400/10 pb-4">
            <div>
              <h2 className="text-lg font-bold text-white">Your Reported Items</h2>
              <p className="text-xs text-slate-400">
                Live records fetched from Supabase PostgreSQL
              </p>
            </div>
            <Link
              href="/browse"
              className="text-xs font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
            >
              Browse All →
            </Link>
          </div>

          {items.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-700/80 bg-[#040814]/60 p-8 text-center">
              <FolderSearch className="mx-auto mb-3 h-8 w-8 text-slate-500" />
              <p className="text-sm font-semibold text-slate-200">
                No lost or found reports yet
              </p>
              <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-slate-400">
                Your dashboard is connected to Supabase. Item reporting forms and
                image uploads are scheduled next in Phase 3.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-slate-800/80 bg-[#040814]/75 p-4 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={item.type === "lost" ? "amber" : "emerald"}
                        className="font-mono text-[10px] uppercase"
                      >
                        {item.type}
                      </Badge>
                      <span className="font-mono text-xs text-slate-400">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                        {item.location_name}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-blue-400" />
                        {new Date(item.event_timestamp).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <Badge variant="electric" className="w-fit font-mono text-[11px] uppercase">
                    {item.status}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Notifications & Quick Links */}
        <div className="space-y-6 lg:col-span-4">
          <Card className="space-y-4">
            <div className="flex items-center justify-between border-b border-cyan-400/10 pb-3">
              <h2 className="text-base font-bold text-white">Recent Notifications</h2>
              <Link
                href="/notifications"
                className="text-xs font-semibold text-cyan-300 hover:text-cyan-200"
              >
                View all
              </Link>
            </div>
            {notifications.length === 0 ? (
              <p className="text-xs leading-relaxed text-slate-400">
                No notifications yet. Alerts will appear here when AI matches or
                ownership verification updates occur.
              </p>
            ) : (
              <ul className="space-y-3">
                {notifications.map((note) => (
                  <li
                    key={note.id}
                    className="rounded-xl border border-slate-800/80 bg-[#040814]/70 p-3 text-xs"
                  >
                    <p className="font-semibold text-white">{note.title}</p>
                    <p className="mt-1 text-slate-400">{note.message}</p>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <ShieldCheck className="h-4 w-4 text-cyan-400" />
              Platform Navigation
            </div>
            <div className="grid gap-2 text-sm">
              <Link
                href="/matches"
                className="rounded-xl border border-slate-800/80 bg-[#040814]/65 px-3.5 py-2.5 text-slate-300 transition-colors hover:border-cyan-400/35 hover:text-white"
              >
                AI Match Results (Phase 4)
              </Link>
              <Link
                href="/verify"
                className="rounded-xl border border-slate-800/80 bg-[#040814]/65 px-3.5 py-2.5 text-slate-300 transition-colors hover:border-cyan-400/35 hover:text-white"
              >
                Ownership Verification (Phase 5)
              </Link>
              {role === "admin" && (
                <Link
                  href="/admin"
                  className="rounded-xl border border-cyan-400/30 bg-blue-500/10 px-3.5 py-2.5 font-medium text-cyan-200 transition-colors hover:bg-blue-500/20"
                >
                  Admin Console (Phase 6)
                </Link>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#040814]">
      <Navbar />
      <main className="relative flex-1 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-detective-grid opacity-40" />
        <div className="pointer-events-none absolute inset-0 bg-electric-radial" />
        <div className="relative z-10">
          <Suspense fallback={<DashboardSkeleton />}>
            <DashboardContent />
          </Suspense>
        </div>
      </main>
      <Footer />
    </div>
  );
}
