# The Lost & Found Detective

An AI-powered Lost & Found platform that matches lost and found items using images, descriptions, timestamps, and locations, verifies ownership through targeted challenge questions, and facilitates safe item recovery through an agentic workflow.

## Tech Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS (Dark Navy & Electric Blue theme)
- **Database, Auth & Storage:** Supabase (wired in upcoming phases)
- **AI Engine:** Gemini API (server-side multimodal analysis & matching in upcoming phases)
- **Deployment:** Vercel

## Current Status — Phase 1

- Complete Next.js App Router project structure across all 10 planned pages
- Reusable UI primitives (`Button`, `Badge`, `Card`, `SectionHeading`) and shared layout (`Navbar`, `Footer`, `PhasePlaceholder`)
- Full Landing Page (`/`) with interactive Agentic Workflow walkthrough
- Health endpoint (`/api/health`) and `.env.example` prepared for Vercel & Supabase

> Note: Authentication, database persistence, and Gemini AI matching are **not** simulated on the frontend; route stubs cleanly indicate their upcoming implementation phase.

## Local Development

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` when configuring Supabase and Gemini keys in later phases.
