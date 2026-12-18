# The Upper Limb Clinic Website

Contemporary, clinical website for **The Upper Limb Clinic** (`www.theupperlimbclinic.co.uk`) — Consultant-led Shoulder, Elbow, Wrist & Hand care by **Mr. David Shields** at Ross Hall Hospital, Glasgow.

Built with **Astro**, **Tailwind CSS**, and **Markdown Content Collections**, configured for automatic deployment via **GitHub Pages** and effortless prompt-driven updates from the **Antigravity App**.

---

## Prompting Updates from Antigravity

Open this folder (`TULC Website`) in Antigravity and ask naturally — for example:
- *"Add a new condition page for AC Joint Arthritis under Shoulder."*
- *"Add a post-operative rehabilitation protocol for Arthroscopic Capsular Release."*
- *"Update the clinic phone number and add a new FAQ about MRI scans."*
- *"Add a new consultation fee table to the Appointments page and publish it."*

Antigravity reads `AGENTS.md`, edits the structured Markdown/TypeScript files, verifies the build (`npm run build`), commits, and pushes to `main` — which automatically deploys the live site via GitHub Actions.

---

## Local Development

```bash
npm install
npm run dev      # Start local preview at http://localhost:4321
npm run build    # Verify production build
```

---

## Connecting to GitHub & Enabling GitHub Pages

1. Create a new repository on GitHub (e.g. `the-upper-limb-clinic`).
2. Connect and push this local repository:
   ```bash
   git remote add origin https://github.com/<your-username>/the-upper-limb-clinic.git
   git push -u origin main
   ```
3. In your GitHub repository, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
4. The workflow `.github/workflows/deploy.yml` will build and publish your site automatically at:
   `https://<your-username>.github.io/the-upper-limb-clinic/`

---

## Connecting Your Custom Domain (`www.theupperlimbclinic.co.uk`)

When you are ready to switch live traffic from your old website:
1. Create a file `public/CNAME` containing a single line:
   ```
   www.theupperlimbclinic.co.uk
   ```
2. At your domain registrar (DNS settings):
   - Add a **CNAME** record: `www` → `<your-username>.github.io`
   - (Optional for apex `theupperlimbclinic.co.uk`) Add **A** records pointing to GitHub Pages IPs (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`).
3. Push `public/CNAME` to `main` and enable **Enforce HTTPS** in GitHub **Settings → Pages**.
