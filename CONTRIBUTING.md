# Contributing to Customer Management Module

Thank you for helping improve this open-source project! This module is part of **Open SaaS Modules** — reusable frontend building blocks for SaaS products.

## Before you start

1. Search [existing issues](https://github.com/adishtuteclab/CRM-template/issues) to avoid duplicates
2. For large changes, open an issue first to discuss approach
3. Keep PRs focused — one feature or fix per pull request

## Local setup

```bash
git clone https://github.com/adishtuteclab/CRM-template.git
cd CRM-template
npm install
npm run dev
```

## Development guidelines

### Code style

- **TypeScript** with strict typing — no `any`
- Match existing patterns in surrounding files
- **Tailwind CSS** utilities only — avoid inline styles
- Subtle animations via Framer Motion
- Follow shadcn/ui-style component conventions

### What we accept

- Bug fixes
- UI polish that stays reusable
- Documentation improvements
- Accessibility improvements
- Performance improvements

### What we usually decline

- Backend/API integrations (keep those as separate examples)
- Heavy new dependencies without strong justification
- Changes that break copy-paste modularity

## Pull request checklist

- [ ] `npm run build` passes
- [ ] Tested in light and dark mode
- [ ] Tested on mobile and desktop
- [ ] Updated `CHANGELOG.md` under `[Unreleased]` for user-facing changes
- [ ] PR description includes screenshots for UI changes

## Commit messages

Use clear, descriptive messages:

```
fix: prevent infinite re-render in dashboard stats
feat: add log activity modal
docs: update installation guide
```

## Code of Conduct

Please read [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). Be respectful and constructive.

## Questions?

Open a [Discussion](https://github.com/adishtuteclab/CRM-template/discussions) or issue.

Thank you for contributing!
