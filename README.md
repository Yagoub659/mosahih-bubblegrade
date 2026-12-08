# BubbleGrade AI — web app (Phase 1)

Sign up / sign in, Arabic + English (RTL), create a test with its answer key, trial-sheet counter.
Scanning and grading are connected in the next phase.

## 1. Database (once)
Supabase → SQL Editor → run `bubblegrade_database_setup_v2.sql` (safe on top of v1).

## 2. Supabase settings
Authentication → URL Configuration:
- Site URL: `http://localhost:3000` (change to your Vercel address after deploying)
- Redirect URLs: add `http://localhost:3000/auth/callback` and `https://YOUR-APP.vercel.app/auth/callback`
(For quick testing you may switch off "Confirm email" under Authentication → Providers → Email.)

## 3. Run on your computer
1. Install Node.js 20 LTS from nodejs.org.
2. In this folder: `npm install`
3. Copy `.env.example` to `.env.local` and paste your Project URL and anon key (Supabase → Project Settings → API).
4. `npm run dev` and open http://localhost:3000

## 4. Deploy
Push this folder to GitHub → Vercel "Add New Project" → import it → add the same two environment variables → Deploy.
