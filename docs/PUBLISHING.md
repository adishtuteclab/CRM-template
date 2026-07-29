# Publishing to GitHub

Follow these steps to publish this project as an open-source repository.

## 1. Update your GitHub URL

Repository URL: https://github.com/adishtuteclab/CRM-template

## 2. Add screenshots (recommended)

Capture screenshots and save to:

```
docs/screenshots/dashboard.png
docs/screenshots/customer-table.png
docs/screenshots/customer-drawer.png
```

Run `npm run dev`, capture in light mode (and optionally dark mode).

## 3. Initialize git and push

```bash
git init
git add .
git commit -m "feat: initial open-source release of Customer Management Module"
git branch -M main
git remote add origin https://github.com/adishtuteclab/CRM-template.git
git push -u origin main
```

## 4. Configure GitHub repository

On GitHub, go to **Settings**:

- **About**: add description, website, topics (`crm`, `react`, `typescript`, `saas`, `open-source`)
- **General**: enable Issues and Discussions
- **Branches**: set `main` as default
- **Actions**: CI should run automatically on push

## 5. Create first release

1. Go to **Releases** → **Create a new release**
2. Tag: `v1.0.0`
3. Title: `v1.0.0 — Initial Open Source Release`
4. Paste changelog from `CHANGELOG.md`

## 6. Optional — GitHub Pages demo

```bash
npm run build
```

Deploy `dist/` folder via GitHub Pages or Vercel/Netlify for a live demo link.

## 7. Share

- Add live demo URL to README
- Post on social (Reels, Twitter/X, LinkedIn, dev.to)
- Submit to awesome-react lists if applicable

---

**License:** MIT — free for commercial and personal use.
