import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/AuthForm";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Create Account",
};

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#040814]">
      <Navbar />
      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-16 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0 bg-detective-grid opacity-45" />
        <div className="pointer-events-none absolute inset-0 bg-electric-radial" />
        <Suspense
          fallback={
            <div className="glass-card h-96 w-full max-w-md animate-pulse rounded-2xl" />
          }
        >
          <AuthForm mode="register" />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
