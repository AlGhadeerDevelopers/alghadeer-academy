# Al Ghadeer Academy — Next.js 15 + Supabase Cloud Portal

Official Student IT & Typing Academy Portal for **Al Ghadeer Digital Services (SMC-PRIVATE) LIMITED** (SECP CUIN: `0368510` | FBR NTN: `K718254` | UNGM `#1313250`).

## Quick Deployment Guide (GitHub + Vercel + Supabase)
1. Run `supabase_schema.sql` in your Supabase SQL Editor.
2. Push this folder to a GitHub repository (`alghadeer-academy`).
3. Import into Vercel and add Environment Variables from `.env.example`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_VERIFY_BASE_URL`
4. Click **Deploy** — your Academy & `/verify/[code]` live verification routes are instantly online!
