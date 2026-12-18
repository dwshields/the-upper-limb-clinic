# Antigravity Instructions — The Upper Limb Clinic Website

This repository powers **www.theupperlimbclinic.co.uk** (Mr. David Shields, Consultant Trauma & Orthopaedic Surgeon, Ross Hall Hospital, Glasgow). It is built with **Astro + Tailwind CSS + Markdown Content Collections** and auto-deploys to **GitHub Pages** on every push to `main`.

## Clinical & Editorial Standards
- Always use **UK English** (e.g., *orthopaedic, stabilisation, programme, anaesthetic, physiotherapy, tumour, centre*).
- Maintain a **calm, contemporary, authoritative, evidence-based clinical tone** inspired by Glasgow Shoulder Clinic and ShoulderDoc.
- Avoid marketing hype or absolute medical guarantees; always present conservative/non-operative options alongside surgical options where appropriate.
- Keep rehabilitation protocols print-friendly and include appropriate clinical disclaimer wording.

## Where Content Lives
When the user prompts an update, edit the matching structured file:
- **Clinic details, contact info, insurers, bio, symptom pathways, FAQs:** `src/data/clinic.ts`
- **Conditions (Shoulder / Elbow / Wrist & Hand):** `src/content/conditions/*.md`
- **Surgical & non-surgical procedures:** `src/content/procedures/*.md`
- **Rehabilitation protocols:** `src/content/rehab/*.md`
- **Page layouts & visual components:** `src/pages/` and `src/layouts/BaseLayout.astro`
- **Brand colours & typography:** `src/styles/global.css`

## Technical Conventions
- Always wrap internal links in `withBase('/path')` from `src/utils/url.ts` so routes work both on GitHub Pages subpaths and on the custom domain `www.theupperlimbclinic.co.uk`.
- Keep Markdown frontmatter strictly valid against `src/content.config.ts`.
- Never commit `dist/` or `node_modules/`.

## Verification & Publish Workflow
Whenever the user asks to make an update and publish it:
1. Make the requested edits cleanly.
2. Run `npm run build` to verify zero TypeScript, schema, or Astro build errors.
3. Show the user a concise summary of what changed (or preview locally with `npm run dev` if requested).
4. Commit with a clear message (`git add -A && git commit -m "..."`) and push (`git push origin main`).
5. Pushing to `main` automatically triggers `.github/workflows/deploy.yml` and updates the live website in ~60 seconds.
