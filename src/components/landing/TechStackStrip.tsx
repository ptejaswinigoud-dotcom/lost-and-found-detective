import { Cpu, Database, Globe, Lock, Sparkles } from "lucide-react";

const stackItems = [
  { label: "Next.js App Router", detail: "TypeScript SSR", icon: Globe },
  { label: "Tailwind CSS", detail: "Responsive Design", icon: Sparkles },
  { label: "Supabase", detail: "Auth, Postgres & Storage", icon: Database },
  { label: "Gemini API", detail: "Multimodal Reasoning", icon: Cpu },
  { label: "Vercel Ready", detail: "Zero-Key Exposure", icon: Lock },
];

export function TechStackStrip() {
  return (
    <section
      aria-label="Platform technology architecture"
      className="border-b border-cyan-400/10 bg-[#050b1a]/80 py-7"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {stackItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-xl border border-slate-800/80 bg-navy-900/40 px-4 py-3"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-cyan-400">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-white sm:text-sm">
                    {item.label}
                  </p>
                  <p className="truncate font-mono text-[11px] text-slate-400">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
