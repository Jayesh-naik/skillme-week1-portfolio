# Personal Portfolio — Jayesh Naik

Single-page developer portfolio built incrementally with semantic HTML, plain CSS, and vanilla JavaScript across a 4-week web development internship track.

## Week 1 — Semantic HTML & CSS
- Semantic layout (`header`, `nav`, `main`, `section`, `footer`) with smooth anchor scrolling (`#about`, `#projects`, `#contact`)
- CSS custom properties (`:root`) for color tokens and font stacks
- Flexbox layout for the top navigation bar and project cards row
- Subtle card hover lift (`translateY(-4px)`)

## Week 2 — Responsive Design & Interactivity
- Mobile-first responsive layout scaling cleanly across screen sizes with a `min-width: 768px` breakpoint
- Accessible mobile hamburger navigation menu with auto-close behavior when a section link is clicked
- Dynamic project card rendering from a JavaScript `PROJECTS` array (`Orbit`, `PoseGuard AI`, `SnapCut AI`)
- Category filter buttons (`All`, `Frontend & UI`, `Computer Vision`, `Automation & Web`) with active state styling

## Week 3 — GitHub API & Persistent Dark Mode
- **Live GitHub Repositories Section (`#github-repos`)**: Fetches public repositories from `https://api.github.com/users/Jayesh-naik/repos?per_page=100` using `fetch` and `async/await`
- **Resilient UI States**: Displays a loading message while data arrives, checks `response.ok`, and shows a readable fallback error inside a `try/catch` block if the request fails
- **Smart Sorting & Fallbacks**: Filters out forks, sorts repositories by star count and last updated date, and handles `null` descriptions gracefully (`"No description yet."`)
- **Language Filter Dropdown** *(stretch goal)*: Dynamically built from the unique primary languages across the fetched repositories
- **Persistent Dark Mode**: Theme switcher button in the header toggling a `.dark` class on `body` to override CSS custom properties, persisted across refreshes via `localStorage`

## Project Structure
```text
├── index.html       # Semantic markup and portfolio sections
├── style.css        # CSS variables, light/dark themes, and responsive layout
├── script.js        # Menu toggle, project filters, theme persistence, and GitHub API fetch
└── images/
    └── profile.png  # Profile portrait