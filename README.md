# Kudeli Seshagiri — Portfolio

A responsive React portfolio built with Vite, React and plain CSS.

## Requirements
- Node.js 22 or newer
- npm

## Run locally (Windows PowerShell)

```powershell
cd kudeli-seshagiri-portfolio
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```powershell
npm run build
npm run preview
```

## Install on a phone

- **PWA:** Open the GitHub Pages URL in Chrome on Android and choose **Install app** (or **Add to Home screen**) from the browser menu. Once installed, the portfolio shell and assets are available offline.
- **APK:** Download the latest Android APK from the [GitHub Releases page](https://github.com/kudeliseshagiri7-del/kudeli-seshagiri-portfolio/releases/latest). You can share the APK file or its release link with others. Android may ask each person to allow installs from their browser or file manager.
- **Zoom:** Pinch to zoom in the Android app or browser; the app keeps the page responsive while zoomed.

The APK is built in GitHub Actions. A `v*` tag publishes a release; the `build:android` script creates its local web bundle.

The portfolio is a static site served from GitHub Pages, so visits do not depend on a per-user application server or database. The PWA caches its app shell for repeat visits and offline use. Actual capacity and availability remain subject to GitHub Pages' service limits.

## GitHub Pages deployment

The `main` branch automatically builds and deploys the site with GitHub Actions. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

After the first successful deployment, the site will be available at:

`https://kudeliseshagiri7-del.github.io/kudeli-seshagiri-portfolio/`

## Personalize before publishing
- Replace `public/profile.jpg` if you want to use a different portrait.
- Your uploaded resume is included as `public/resume.pdf` and the hero has a Download Resume link.
- Replace the generic project descriptions with details about each project.
- Update each project card's GitHub link to its exact repository URL when confirmed.
- Add college names, course names and study years if you want them displayed.

## Included
- Responsive mobile navigation
- Home, About, Skills, Projects, Experience, Education and Contact sections
- Email, telephone and GitHub links
- Smooth anchor navigation and subtle entrance animations
- Reduced-motion accessibility support

No fabricated project repository links, college names, dates or resume are included.
