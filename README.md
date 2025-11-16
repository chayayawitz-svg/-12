# Skills Survey App (Vite + React) + Vercel API (Resend)
This project contains a ready-to-deploy survey app with:
- QR landing page (`/`)
- Survey page (`/survey`) with 8 skills, radar chart, capture chart and send to server
- Serverless API (`/api/send`) for Vercel that sends an email via Resend with attached PDF (or inline image)
- Instructions below

## Quick start (local)
1. Install Node.js (LTS)
2. From this repo root run:
   - `cd client`
   - `npm install`
   - `npm run dev`
3. Open http://localhost:5173

## Deployment (Vercel)
1. Sign up / log in to https://vercel.com and connect your GitHub.
2. Create a new project and import this repository.
3. In Vercel project settings -> Environment Variables, set:
   - `RESEND_API_KEY` = your Resend API key
   - `TO_EMAIL` = haya.y@yashir.co.il
4. Deploy. The API endpoint will be available at `/api/send`.

## Notes
- Replace `RESEND_API_KEY` with your real key (from https://resend.com).
- If attachments errors occur, modify API to send image inline or adjust attachment format as per Resend SDK.
