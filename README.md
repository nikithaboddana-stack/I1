# Nikitha Boddana — Personal Developer Portfolio

A modern, responsive personal developer portfolio built for the **SkillMe Remote Web Development Internship — Week 1 Assignment** (*"Your First Portfolio Page with HTML & CSS"*).

Created strictly with **HTML5**, **CSS3**, and lightweight **Vanilla JavaScript** — zero frameworks, zero build steps, and zero external JavaScript dependencies.

## Features

- **Semantic HTML5 Architecture**: Uses `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, and `<footer>` landmarks with accessible navigation and a skip link.
- **Pure CSS3 Design System**: Reusable `:root` CSS custom properties for colors, gradients, typography, spacing, border radii, and smooth transitions.
- **Sticky Navigation & Mobile Drawer**: Flexbox-powered navigation bar with smooth anchor scrolling (`html { scroll-behavior: smooth; }`), active section indicators, and a responsive mobile menu.
- **Hero & Replaceable Profile Placeholder**: Editorial opening layout featuring Nikitha Boddana's introduction, key technology highlights, availability note, and an editable profile photo placeholder (`images/profile-placeholder.svg`).
- **About & Statistics**: Background details, four focus areas, and key figures (9.24 CGPA, 25+ LeetCode problems solved, and 5 featured projects).
- **Categorized Technical Skills**: Structured cards for Programming Languages, Frontend, Backend, and Other skills without fabricated proficiency percentages.
- **Interactive Project Showcase**: Five Flexbox-aligned project cards (`TileVerse Pro`, `Medical Management System`, `Farmer Water Management`, `Smart Learning Progress Tracker`, and `IR Sentinel`) rendered dynamically from JavaScript with technology tag filtering and an accessible preview modal.
- **Experience & Achievements**: Clean timeline showcasing campus ambassador roles and internship experience, followed by academic and technical highlights.
- **Contact Section & Footer**: Working GitHub, LinkedIn, and `mailto:` email links, a client-side validated message form, and clean footer navigation.
- **Fully Responsive & Accessible**: Adapts cleanly across desktop, laptop, tablet, and mobile viewports with zero horizontal overflow, visible focus rings, descriptive `alt` attributes, and `prefers-reduced-motion` support.

## SkillMe Internship — Week 2

**Task Title:** *Responsive Layout & Project Cards with JavaScript*

This update builds directly on the Week 1 portfolio in the same repository (`https://github.com/nikithaboddana-stack/I1`) without changing its visual design, palette, typography, personal information, or assets.

### What Was Upgraded in Week 2

- **Mobile-First Responsive Project Layout**: Updated `#projects-container` (`.projects-grid`) using Flexbox with mobile-first breakpoints:
  - Mobile (`< 768px`): **1 column**
  - Tablet (`>= 768px`): **2 columns**
  - Desktop (`>= 1024px`): **3 columns**
  - Wrapping filter buttons (`.filter-tabs`) and fluid spacing prevent horizontal overflow at `375px`.
- **Accessible Mobile Hamburger Navigation**:
  - Uses `document.querySelector()` and `addEventListener()`.
  - Visible only on smaller screens (`<= 900px`) and hidden on desktop (`>= 901px`).
  - Toggles the `.open` CSS class smoothly on both the hamburger button and `#mobile-nav-drawer`.
  - Updates `aria-expanded` and `aria-hidden` accurately.
  - Closes automatically when a navigation link is clicked, when pressing `Escape` (returning focus to the menu button), or when resizing above `900px`.
- **Single Source-of-Truth `projects` Array**: Every project object in `script.js` follows the structured format:
  - `id`, `title`, `description`, `tags`, `link`, `image` (plus optional `number` and `alt` fields for the existing card badge and preview modal).
- **Dynamic Project Card Rendering (`renderProjects`)**:
  - Removed all hard-coded `<article class="project-card">` markup from `index.html`, leaving an empty `<div id="projects-container" class="projects-grid" aria-live="polite"></div>`.
  - `renderProjects(projectList)` clears the container, escapes dynamic text safely, handles missing images or links gracefully, and renders every card using JavaScript template literals and `.map()`.
  - Displays a friendly empty-state message when no projects match a filter.
- **Category Filtering (`Array.filter()`)**:
  - Filter buttons match real project tags (`All`, `TypeScript`, `HTML`, `CSS`, `Java`, `Flutter`).
  - Clicking **All** calls `renderProjects(projects)`; clicking a technology button filters via `projects.filter(project => project.tags.includes(selectedCategory))` and calls `renderProjects(filteredProjects)`.
  - Updates `.is-active` highlighting and `aria-pressed` attributes on every click.
- **Reliable Modal Interaction via Event Delegation**:
  - Click listeners for `View Project` buttons are delegated on `#projects-container` and match projects by `data-project-id`, so preview modals work before and after filtering with no duplicate event listeners.
- **Script Loading Check**:
  - Loaded with `<script src="script.js" defer></script>` and logs `Portfolio script loaded successfully.` in the browser console.

### How to Add a New Project (No HTML Changes Needed)

Open **`script.js`** and add a new object to the `projects` array:

```js
{
  id: 'my-new-project',
  title: 'My New Project',
  description: 'A short one-line description of what the project does.',
  tags: ['HTML', 'CSS', 'JavaScript'],
  link: 'https://github.com/nikithaboddana-stack',
  image: 'images/my-new-project.jpg',
}
```

Save `script.js` and refresh `index.html` — the new card, card number, alt text, tags, and preview modal automatically appear. (If an image file is missing, a styled fallback block renders instead of a broken image.)

### Testing Checklist

- **Code & Static Verification (Completed Here)**:
  - Verified `script.js` syntax with `node --check script.js`.
  - Verified zero hard-coded `.project-card` elements remain inside `index.html`.
  - Verified `#projects-container` exists and is populated dynamically via `renderProjects()`.
  - Verified all project image files exist inside `images/`.
  - Verified build succeeded cleanly.
- **Manual Browser Checks (To Run Locally in Chrome/Edge/Firefox DevTools)**:
  - Confirm zero horizontal scrolling at `375px`, `768px`, `1024px`, and `1440px`.
  - Confirm project cards show 1 column at `375px`, 2 columns at `768px`, and 3 columns at `1024px`/`1440px`.
  - Toggle the mobile hamburger menu on and off, click a nav link, and press `Escape` to confirm it closes and updates `aria-expanded`.
  - Click every filter button (`All`, `TypeScript`, `HTML`, `CSS`, `Java`, `Flutter`) and confirm active highlight, `aria-pressed`, and matching cards.
  - Open the project preview modal both before and after switching filters.
  - Temporarily add a 6th object to `projects` in `script.js` and confirm it renders without editing `index.html`.
  - Open DevTools Console and confirm `Portfolio script loaded successfully.` appears with no errors.

## Technologies Used

- **HTML5**
- **CSS3** (Custom Properties, Flexbox, CSS Grid, Media Queries, Transitions)
- **Vanilla JavaScript** (ES6 — `projects` data array, dynamic DOM rendering with template literals & `map()`, `Array.filter()`, event delegation, mobile navigation, active nav state, scroll reveal, preview modal, form validation)

## Project Structure

```text
nikitha-portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
└── images/
    ├── profile-placeholder.svg
    ├── tileverse-pro.jpg
    ├── medical-management.jpg
    ├── farmer-water.jpg
    ├── learning-tracker.jpg
    └── ir-sentinel.jpg
```

## How to Open Locally

No installation, build tool, or server is required:

1. Download or clone this repository (`https://github.com/nikithaboddana-stack/I1`).
2. Open the project folder on your computer.
3. Double-click **`index.html`** (or open it in any modern web browser such as Chrome, Edge, Firefox, or Safari).

## Personalizing Placeholders

Before publishing publicly on GitHub or LinkedIn, replace these editable placeholders when ready:

- **Profile Photo**: Save your headshot inside `images/` and update the `src` on `.portrait-image` in `index.html`.
- **Project GitHub Links**: Update each project object's `link` property in `script.js` once individual repositories are published.

## Author

- **Nikitha Boddana** — B.Tech Information Technology Student, JNTU College of Engineering, Vizianagaram
- **GitHub**: [github.com/nikithaboddana-stack](https://github.com/nikithaboddana-stack)
- **Repository**: [github.com/nikithaboddana-stack/I1](https://github.com/nikithaboddana-stack/I1)
- **LinkedIn**: [linkedin.com/in/nikitha-boddana-41574537b](https://www.linkedin.com/in/nikitha-boddana-41574537b)
- **Email**: [nikithaboddana@gmail.com](mailto:nikithaboddana@gmail.com)
