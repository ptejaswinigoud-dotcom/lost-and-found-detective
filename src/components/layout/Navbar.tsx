"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { LayoutDashboard, LogOut, Menu, Radar, ShieldCheck, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { createClient } from "@/lib/supabase/client";
import { Button, ButtonLink } from "@/components/ui/Button";

export function Navbar() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    let active = true;

    try {
      const supabase = createClient();

      supabase.auth.getUser().then(({ data }) => {
        if (active) {
          setUser(data.user ?? null);
        }
      });

      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((_event, session) => {
        if (active) {
          setUser(session?.user ?? null);
        }
      });

      return () => {
        active = false;
        subscription.unsubscribe();
      };
    } catch {
      return () => {
        active = false;
      };
    }
  }, []);

  async function handleSignOut() {
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      setMobileOpen(false);
      router.push("/");
      router.refresh();
    } catch {
      // Ignore sign-out errors if client isn't configured
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-cyan-400/10 bg-[#040814]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus-visible:outline-none"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-400 p-[1px] shadow-[0_0_20px_-4px_rgba(56,189,248,0.65)] transition-transform duration-200 group-hover:scale-105">
            <span className="flex h-full w-full items-center justify-center rounded-[11px] bg-[#071026]">
              <Radar className="h-5 w-5 text-cyan-400" />
            </span>
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-white sm:text-base">
              Lost &amp; Found{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Detective
              </span>
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-widest text-slate-400 sm:block">
              Agentic Recovery AI
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {siteConfig.navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-cyan-300"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <ButtonLink href="/dashboard" variant="secondary" size="sm">
                <LayoutDashboard className="h-4 w-4 text-cyan-300" />
                Dashboard
              </ButtonLink>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleSignOut}
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </Button>
            </>
          ) : (
            <>
              <ButtonLink href="/login" variant="ghost" size="sm">
                Sign In
              </ButtonLink>
              <ButtonLink href="/report-lost" variant="primary" size="sm">
                <ShieldCheck className="h-4 w-4" />
                Report an Item
              </ButtonLink>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-navy-900/80 text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-cyan-400/10 bg-[#060c1d]/95 px-4 pb-6 pt-4 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {siteConfig.navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-blue-500/10 hover:text-cyan-300"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-800/80 pt-4">
            {user ? (
              <>
                <ButtonLink href="/dashboard" variant="primary" size="md">
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </ButtonLink>
                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  onClick={handleSignOut}
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <ButtonLink href="/login" variant="secondary" size="md">
                  Sign In / Register
                </ButtonLink>
                <ButtonLink href="/report-lost" variant="primary" size="md">
                  <ShieldCheck className="h-4 w-4" />
                  Report Lost or Found Item
                </ButtonLink>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
