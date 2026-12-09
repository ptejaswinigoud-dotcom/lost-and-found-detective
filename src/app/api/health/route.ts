import { NextResponse } from "next/server";
import { getGeminiServerConfig } from "@/lib/gemini/config";
import { getSupabasePublicConfig } from "@/lib/supabase/config";

export async function GET() {
  const supabase = getSupabasePublicConfig();
  const gemini = getGeminiServerConfig();

  return NextResponse.json({
    status: "ok",
    service: "the-lost-and-found-detective",
    phase: 2,
    integrations: {
      supabaseConfigured: supabase.isConfigured,
      geminiConfigured: gemini.isConfigured,
      authImplemented: supabase.isConfigured,
      aiMatchingImplemented: false,
    },
    timestamp: new Date().toISOString(),
  });
}
