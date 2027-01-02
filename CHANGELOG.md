# Changelog

All notable changes to this project are listed here.
The format is based on [Keep a Changelog](https://keepachangelog.com), and the project uses [Semantic Versioning](https://semver.org) (MAJOR.MINOR.PATCH).

## [Unreleased]

### To do
- Add the real `resume.pdf` to `public/`
- Replace placeholder projects, skills, bio, and education years with real content
- Replace the placeholder email and LinkedIn link on the Contact page
- Add the live site link and a screenshot to the README

## [1.0.0] - 2027-01-02

First public release.

### Added
- Dashboard layout with a fixed sidebar on desktop and a hamburger menu on mobile
- Overview page with stat cards, featured projects, and top skills
- Projects page showing all projects with tech tags and links
- Skills page grouped by category
- About page with a bio and an education timeline
- Resume page with an in-page PDF preview (desktop) and open/download buttons
- Contact page with a validated form, spam honeypot, and success/error messages, sent through Formspree
- Custom 404 page
- SEO tags (title, description, Open Graph) and a favicon
- Project image support with lazy loading and alt text
- Data-driven content in `src/data/` (projects, skills, education)
- Automated tests with Vitest and React Testing Library
- Test report in `docs/TEST-REPORT.md`
- Vercel deployment with a rewrite rule so page refreshes work

### Fixed (found during testing, before release)
- White screen caused by a duplicate `validate` function in the Contact page
- Tech stack tags not showing on project cards (missing `return` in `.map()`)
- Featured projects section empty (missing `return` in `.map()` and a wrong prop name)
- Stat card numbers blank (misspelled `value` prop)

[Unreleased]: https://github.com/jrennn24/portfolio/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/jrennn24/portfolio/releases/tag/v1.0.0