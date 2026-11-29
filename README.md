# Miguel Reyes | Personal Portfolio

Capstone portfolio for **CIT 240: Open Source Programming**. A responsive,
framework-free personal site built with semantic HTML5, CSS3 and vanilla JavaScript,
deployed through GitHub Pages.

**Live site:** `https://<username>.github.io/` (replace after deployment)

## Features

- Semantic structure using `header`, `nav`, `main`, `section`, `article` and `footer`
- Mobile-first layout with CSS Grid, Flexbox and `@media` breakpoints (640px, 880px, 1100px)
- Responsive navigation menu with keyboard support (Escape closes it)
- Smooth scrolling and active-section highlighting
- Light and dark theme, saved in `localStorage`, toggled by button or the `T` key
- Project filter by technology (PHP, Python, JavaScript)
- Scroll-reveal animation that respects `prefers-reduced-motion`
- Accessible by default: skip link, visible focus styles, labelled controls, alt text

## Project structure

```
portfolio/
├── index.html      # Page markup and section anchors
├── style.css       # CSS variables, layout, themes, media queries
├── script.js       # Nav toggle, smooth scroll, theme, filter, reveal
├── README.md       # This file
└── assets/         # Profile photo and project screenshots
    ├── profile.svg
    ├── project1.svg
    ├── project2.svg
    ├── project3.svg
    └── project4.svg
```

## Run locally

No build step is needed.

```bash
git clone https://github.com/<username>/<repo>.git
cd <repo>
python3 -m http.server 8000
# open http://localhost:8000
```

You can also open `index.html` directly in a browser.

## Make it yours

1. In `index.html`, replace the name, bio, email, and the GitHub and LinkedIn URLs.
2. Replace each project card with your real projects (title, description, tags, source link, live demo link).
3. Swap the placeholder images in `assets/` with real screenshots. Keep the same file names, or update the `src` attributes. If you use `.jpg` or `.png`, update the extension in `index.html`.
4. Update `data-tags` on each project card so the filter keeps working.
5. Update the Open Source and Capstone section with your own contributions.

## Deploy to GitHub Pages

1. **Initialize Git** inside the portfolio folder:
   ```bash
   git init
   git add .
   git commit -m "feat: initial portfolio build"
   ```
2. **Create a public repository** on GitHub. Name it `<username>.github.io` for a user site, or `portfolio` for a project site.
3. **Push your code:**
   ```bash
   git remote add origin <repo-url>
   git branch -M main
   git push -u origin main
   ```
4. **Enable Pages:** Repository Settings, then Pages. Under *Build and deployment*, set Source to *Deploy from a branch*, choose branch `main` and folder `/ (root)`, then Save.
5. **Verify:** wait 1 to 2 minutes, then open the URL shown in the Pages settings.

Project sites (`portfolio` repo) are served at `https://<username>.github.io/portfolio/`. All paths in this site are relative, so it works at either address.

## Commit message convention

Commits follow a simple `type: summary` format, for example `feat: add project filter`, `fix: correct nav focus order`, `docs: update README`.

## License

Released under the MIT License.