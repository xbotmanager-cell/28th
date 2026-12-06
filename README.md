# Edina Reginald — Birthday Website

A modern React + TypeScript birthday experience by Luis Reginald.

## Pages
- `/` — the public birthday celebration page.
- `/upload` — photo uploader / gallery manager.

## ImgBB setup (secure)
1. Get an API key from https://api.imgbb.com/.
2. Put it in `.env`:
   `IMGBB_API=your_real_key`
3. For local development, install dependencies and run `npm run dev`. Note: Vite does not execute Vercel `/api` functions locally. To test the upload endpoint locally, use Vercel CLI (`npx vercel dev`).
4. On Vercel, open Project → Settings → Environment Variables and add `IMGBB_API` with the key, then redeploy.

The key is only read by `api/upload.ts` on the server. It is never embedded in frontend code.

## Deploy to Vercel
- Push this project to GitHub.
- Import the repository into Vercel.
- Framework preset: Vite.
- Build command: `npm run build`.
- Output directory: `dist`.
- Add the `IMGBB_API` environment variable in Vercel before deploying.

## Important gallery storage note
Uploaded images are stored by ImgBB. This starter keeps the gallery URL list in the browser's localStorage, so photos appear on the same browser/device that uploaded them. To make every visitor see one shared gallery across devices, connect a persistent database or store a gallery manifest (for example Supabase/Firebase). No database was requested, so this project does not pretend localStorage is a shared database.

## Files
- `api/upload.ts` — server-side ImgBB proxy.
- `.env` — blank local secret placeholder; never commit it.
- `.env.example` — template.
- `src/App.tsx` — both pages and interactions.
- `src/styles.css` — responsive styling and motion-friendly visuals.
