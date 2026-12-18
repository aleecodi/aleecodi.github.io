# Aaron Lee — personal site

A static, multi-page personal portfolio with a sunset coding theme. It uses plain HTML, CSS, and JavaScript, so there is no build step or framework dependency.

## Pages and routes

- `index.html` — home, selected projects, approach, research/work snapshots, contact
- `projects/` — project index linking to five detailed stories: `projects/graphics/`, `projects/findr/`, `projects/mustanghours/`, `projects/discount-deal-app/`, and `projects/thelastslice/`
- `experience/` — research and work experience
- `about/` — profile, skills, and education

These directory routes work on GitHub Pages because each route has its own `index.html`. Navigation uses relative links so the site also works when hosted from a project repository subpath.

## Publish with GitHub Pages

1. Put these files in the repository you want to publish.
2. In GitHub, open **Settings → Pages**.
3. Select **Deploy from a branch**, choose `main` (or your publishing branch) and `/ (root)`, then save.
4. Wait for the Pages build. The repository will show the published URL in the Pages settings.

For a user site, name the repository `<your-github-username>.github.io`. For a project site, publish any repository with Pages enabled; relative navigation supports its repository path.

## Personalize before publishing

- Confirm the email, LinkedIn URL, and GitHub username in the HTML footers and contact links. The current resume has two different GitHub names in its displayed text and underlying link.
- Add public project/demo links where available.
- Check the project descriptions and dates against the latest resume and update as work evolves.
- The Google Fonts import is optional; the CSS includes local system fallbacks if it cannot load.

No build tools are required. Open `index.html` directly for a quick preview or use any static server to browse the directory routes locally.
