# Kudeli Seshagiri | Portfolio

React, Vite, Capacitor and a local editor. The public website and the Android build show the last saved portfolio without editing controls.

## Open on Windows

1. Extract the ZIP into a writable folder. Open the folder containing package.json.
2. Double-click **Start-Portfolio.cmd**. Use Node.js 22 or 24 with npm. The first launch uses the internet to install packages.
3. Keep the terminal open. Click **Edit Portfolio** at the bottom right of the browser.
4. For a new skill, choose **Skills → Add Skill**, enter the name, category and optional icon text, then click **Save Changes**. To edit an existing skill, expand its row. Use Up, Down and Delete to manage the list.
5. Refresh the page to see your saved content. Press Ctrl+C in the terminal when finished.

You can also use VS Code PowerShell in the extracted project folder.

```powershell
npm ci
npm run dev -- --open
```

## Editing

- **Profile** controls your name, title, introduction, photo, resume PDF, badges and APK link. Choose a local JPG, PNG, WebP or PDF up to 5 MB, or paste an HTTPS link. A new PDF replaces the link. Future text edits do not rewrite the PDF.
- **About, Skills, Projects, Experience, Education and Training** include editable text and repeatable entries. Use Headings and labels to rename section headings. For projects, enter comma-separated technologies, a cover image or icon, and optional website and repository links.
- **Extra sections** adds a heading, text and optional link for certificates, awards or other details.
- **Contact** updates email, phone and social links. The first email powers the contact button. The first GitHub link also appears under Projects.
- **Navigation & footer** controls link and button labels. Swipe the list of editor tabs horizontally on narrow screens.
- Save writes all changes across tabs into **src/portfolio.json**. Uploaded files are written to **uploads/**. The development server accepts saves only from the local computer. Cancel discards the open draft after confirmation. Keep a backup or commit changes to Git before making extensive edits.

## Publish

Save locally first. To update GitHub Pages, copy the project into your existing repository, keeping your .git directory. Include the changed source, package files, public assets and any uploads. Commit and push to main. The included GitHub Actions workflow builds and deploys the website when Pages uses GitHub Actions as its source. The editor never pushes to GitHub.

For a normal static host, run the following and deploy the dist folder. For Netlify use the build command npm run build and publish directory dist.

```powershell
npm run build
npm run preview
```

Only publish files you intend to share. The original files in public/ are served even after changing links. The build bundles referenced uploads. Older uploads may remain on disk and in a public repository. Review unused files before committing. Never store secrets in portfolio content.

## Android and PWA

The public build supports installation on compatible browsers. For a new Android release, use the existing Build Android APK workflow with a new v* tag. An already installed APK keeps its bundled content until updated. To prepare a local Android build with the Android SDK and JDK configured, run the following.

```powershell
npm run build:android
npx cap sync android
npx cap open android
```
