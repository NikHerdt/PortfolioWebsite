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
