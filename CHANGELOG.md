# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed
- Open-source release preparation: GitHub templates, CI workflow, documentation
- Indianized sample mock data (names, cities, INR currency)
- Removed table avatars for cleaner data-focused UI

### Added
- Edit customer modal with full validation
- Log activity modal for timeline updates
- Open-source footer with GitHub star link
- `src/module.ts` public exports for copy-paste integration
- `src/config/site.ts` for project metadata
- CODE_OF_CONDUCT.md, SECURITY.md, GitHub issue/PR templates

## [1.0.0] - 2026-07-06

### Added

- Dashboard with stat cards, count-up animations, and loading skeletons
- Premium customer table with search, sort, filter, pagination, and bulk actions
- Customer detail side drawer with contact info, metrics, and notes
- Activity timeline (calls, meetings, emails, notes, tasks)
- Colored customer tag badges (VIP, Lead, Customer, Prospect, Inactive)
- Quick actions dropdown (view, edit, duplicate, archive, delete)
- Add customer modal with Zod validation via React Hook Form
- Polished loading, empty, error, and no-results states
- Success notifications via Sonner toasts
- Light and dark mode with persisted theme preference
- Fully responsive layout for desktop, tablet, and mobile
- Subtle Framer Motion animations throughout
- 12 realistic mock customers with activity data
- Zustand store for state management
- MIT License and open-source documentation

[Unreleased]: https://github.com/adishtuteclab/CRM-template/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/adishtuteclab/CRM-template/releases/tag/v1.0.0
