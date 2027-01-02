# Test Report: Personal Portfolio Website v1

## Summary
- Manual test cases: 15 (TC-1 to TC-15)
- Automated tests: 7 (Vitest + React Testing Library)
- Lighthouse (mobile): Performance __ / Accessibility __ / Best Practices __ / SEO __
- Status: Ready for deployment once content is final

## Manual Test Results
| ID | Test | Result |
|---|---|---|
| TC-1 | Sidebar navigation | Pass |
| TC-2 | Overview content and stat numbers | Pass (after fixing BUG-4) |
| TC-3 | Featured flag controls Overview | Pass (after fixing BUG-3) |
| TC-4 | External links | Pass |
| TC-5 | Skills grouped by category | Pass |
| TC-6 | About and education | Pass |
| TC-7 | Resume open/download | Blocked: resume.pdf not added yet |
| TC-8 | Contact form validation | Pass |
| TC-9 | Contact form success | Pass |
| TC-10 | Contact form failure (offline) | Pass |
| TC-11 | Responsive layout | Pass |
| TC-12 | Mobile menu | Pass |
| TC-13 | 404 page | Pass |
| TC-14 | Keyboard navigation | Pass |
| TC-15 | Cross-browser / real phone | Pass |

## Bugs Found and Fixed
| ID | Problem | Cause | Fix |
|---|---|---|---|
| BUG-1 | Whole site showed a white screen | Duplicate `validate` function in Contact.jsx after moving it to a utils file | Deleted the old function |
| BUG-2 | Tech stack tags not showing on project cards | `.map()` used `{ }` without a `return` | Switched to `( )`. Caught by an automated test |
| BUG-3 | Featured projects section was empty | Same `.map()` mistake, plus wrong prop name (`projects` instead of `project`) | Fixed both |
| BUG-4 | Stat card numbers were blank | Typo: `vlaue` instead of `value` | Corrected the prop name |

## Open Issues
- Resume PDF not added yet (TC-7 blocked)
- Placeholder projects and bio still need real content
- Production page-refresh routing to be verified during deployment

## Lessons Learned
- `npm run preview` only shows the last build, so rebuild before trusting it
- Run lint, build, and test before every merge
- Automated tests catch logic bugs, and careful manual testing catches typos like misspelled props