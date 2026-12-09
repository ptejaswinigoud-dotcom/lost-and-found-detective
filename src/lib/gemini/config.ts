/**
 * Server-only Gemini API configuration helpers.
 * Never import this file into Client Components ("use client").
 * Multimodal analysis and matching pipelines will be implemented in Phase 4.
 */
export function getGeminiServerConfig() {
  const apiKey = process.env.GEMINI_API_KEY ?? "";

  return {
    isConfigured: Boolean(apiKey),
    model: "gemini-2.5-flash",
  };
}
