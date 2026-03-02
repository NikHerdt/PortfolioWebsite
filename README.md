# Portfolio Website

A single-page portfolio site with sections for hero, about, projects, and contact. Built with plain HTML, CSS, and JavaScript so you can host it anywhere without a build step.

## Run locally

Open `index.html` in a browser, or serve the folder with a local server:

```bash
# Python 3
python3 -m http.server 8000

# Node (npx)
npx serve .
```

Then visit `http://localhost:8000`.

## Customize

1. **Copy and branding**  
   Edit `index.html`: replace "Your Name", tagline, about text, project titles/descriptions, and contact links (email, LinkedIn, GitHub).

2. **Projects**  
   Add or remove project cards by copying or deleting each `<li class="project-card">` block in the Projects section. Update the `href` values for "Live site" and "Source".

3. **Skills**  
   In the About section, edit the `<ul class="skill-tags">` list items to match your skills and tools.

4. **Colors and fonts**  
   In `styles.css`, change the `:root` variables:
   - `--bg`, `--text`, `--text-muted` for background and text
   - `--accent`, `--accent-hover` for links and buttons
   - Fonts are loaded from Google Fonts in `index.html`; you can swap them there and update `--font-heading` and `--font-body` in CSS.

## Deploy

Upload the project folder to any static host (e.g. GitHub Pages, Netlify, Vercel). Point the host at this directory; no build step is required.

### GitHub Pages (after enabling)

1. **Source** In the repo: **Settings > Pages**. Under "Build and deployment", set **Source** to "Deploy from a branch". Set **Branch** to `main` (or your default branch) and **Folder** to `/ (root)`. Save.

2. **Wait** GitHub builds and publishes. In a minute or two the site will be at:
   - **Project site:** `https://<your-github-username>.github.io/PortfolioWebsite/`
   - (If this repo is your username/username.github.io repo, the URL is `https://<username>.github.io/`.)

3. **Custom domain** To use your Squarespace domain: In **Settings > Pages**, under "Custom domain", enter your domain (e.g. `yourdomain.com`) and Save. Then in Squarespace go to **Settings > Domains**, select the domain, and set DNS:
   - **A records** to GitHub's IPs: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - **CNAME** for `www` to `<your-github-username>.github.io`
   - Wait for DNS to propagate (minutes to 48 hours).
