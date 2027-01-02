# Personal Portfolio Website

My personal portfolio and online resume, built to show my software engineering skills in one place. It has a dashboard-style layout, so the best stuff (featured projects and top skills) is visible right away.

**Live site:** https://jarenorig.vercel.app/

![Website Overview](public/images/overview-page.png)

## Features

- **Dashboard Overview** with stat cards, featured projects, and top skills
- **Projects page** showing every project with tech used, a live demo link, and a source code link
- **Skills page** grouped by category
- **About page** with a short bio and an education timeline
- **Resume page** with an in-page preview and a download button
- **Contact form** with validation, spam protection, and success/error messages
- **Responsive design**: sidebar on desktop, hamburger menu on phones
- **Custom 404 page** and basic SEO tags
- **Data-driven content**: add a project or skill by editing one data file, no layout code needed

## Tech Stack

| Area | Tools |
|---|---|
| Frontend | React, Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| Contact form | Formspree |
| Testing | Vitest, React Testing Library |
| Hosting | Vercel |
| Version control | Git and GitHub |

## Project Structure

```
portfolio/
├── docs/            # Test report and other project documents
├── public/          # resume.pdf, images, static files
├── src/
│   ├── components/  # Sidebar, StatCard, ProjectCard, FeaturedProjects, TopSkills
│   ├── data/        # projects.js, skills.js, education.js
│   ├── layouts/     # DashboardLayout
│   ├── pages/       # Overview, Projects, Skills, About, Resume, Contact, NotFound
│   ├── test/        # Test setup
│   ├── utils/       # validateContact.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vercel.json      # Makes page refreshes work with client-side routing
└── package.json
```

## Getting Started

You'll need [Node.js](https://nodejs.org) (LTS version) and Git.

```bash
# 1. Clone the repo
git clone https://github.com/jrennn24/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Then open the link it prints (usually `http://localhost:5173`).

### Other commands

| Command | What it does |
|---|---|
| `npm run build` | Creates the production build in `dist/` |
| `npm run preview` | Serves the production build locally (rebuild first to see changes) |
| `npm run lint` | Checks the code with ESLint |
| `npm run test` | Runs the automated tests |

## How to Update the Content

Most changes are just edits to data files:

- **Add or edit a project:** `src/data/projects.js` (set `featured: true` to show it on the Overview)
- **Add or edit a skill:** `src/data/skills.js` (level is 1 to 5, `featured: true` shows it in Top Skills)
- **Education timeline:** `src/data/education.js`
- **Bio:** `src/pages/About.jsx`
- **Resume:** replace `public/resume.pdf`
- **Screenshots:** put images in `public/images/` and set the project's `image` field

## Contact Form Setup

The form sends messages through [Formspree](https://formspree.io), so no backend is needed. To use your own:

1. Create a free Formspree form and copy its endpoint URL
2. Paste it into `FORM_ENDPOINT` at the top of `src/pages/Contact.jsx`

The endpoint is public by design, so there are no secrets or environment variables in this project.

## Testing

- **Automated:** unit and component tests with Vitest (`npm run test`)
- **Manual:** 15 test cases covering navigation, content, the contact form, responsiveness, and accessibility
- **Audits:** Lighthouse checks for performance, accessibility, best practices, and SEO

See the full results in [docs/TEST-REPORT.md](docs/TEST-REPORT.md).

## Deployment

The site is hosted on Vercel and connected to this repo:

- Merging to `main` automatically updates the live site
- Every pull request gets its own preview link
- `vercel.json` sends all routes to `index.html` so refreshing any page works

## How It Was Built

This project was my first run through the full Software Development Life Cycle:

1. **Planning:** proposal and roadmap
2. **Requirements:** Software Requirements Specification (SRS)
3. **Design:** architecture, data design, and dashboard layout
4. **Implementation:** built in small sprints using feature branches and pull requests
5. **Testing:** manual and automated tests, Lighthouse audits, and a test report
6. **Deployment:** Vercel with automatic deploys from GitHub
7. **Maintenance:** Dependabot, GitHub Issues, and versioned releases

## Ideas for v2

- Light/dark mode toggle
- Filter projects by technology
- Page-specific browser titles
- Blog section
- Custom domain

## Author

**Jaren**, Computer Science student at Manuel S. Enverga University Foundation (MSEUF)

- GitHub: [@jrennn24](https://github.com/jrennn24)
- LinkedIn: [Jaren Orig](https://www.linkedin.com/in/jaren-orig-21970a384/)