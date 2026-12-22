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
- **Interactive Project Showcase**: Five Flexbox-aligned project cards (`TileVerse Pro`, `Medical Management System`, `Farmer Water Management`, `Smart Learning Progress Tracker`, and `IR Sentinel`) with category filtering and an accessible preview modal.
- **Experience & Achievements**: Clean timeline showcasing campus ambassador roles and internship experience, followed by academic and technical highlights.
- **Contact Section & Footer**: GitHub link, clearly marked editable LinkedIn and email placeholders, client-side validated message form, and clean footer navigation.
- **Fully Responsive & Accessible**: Adapts cleanly across desktop, laptop, tablet, and mobile viewports with zero horizontal overflow, visible focus rings, descriptive `alt` attributes, and `prefers-reduced-motion` support.

## Technologies Used

- **HTML5**
- **CSS3** (Custom Properties, Flexbox, CSS Grid, Media Queries, Transitions)
- **Vanilla JavaScript** (ES6 — mobile navigation, active nav state, scroll reveal, category filter, preview modal, form validation)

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

1. Download or clone this repository.
2. Open the project folder on your computer.
3. Double-click **`index.html`** (or open it in any modern web browser such as Chrome, Edge, Firefox, or Safari).

## Personalizing Placeholders

Before publishing publicly on GitHub or LinkedIn, replace these editable placeholders in `index.html`:

- **Profile Photo**: Save your headshot inside `images/` and update the `src` on `.portrait-image` in `index.html`.
- **LinkedIn URL**: Replace the placeholder text inside `#linkedin-placeholder` and the footer LinkedIn link with your exact profile URL.
- **Email Address**: Replace `your.email@example.com` inside `#email-placeholder` with your public contact email.
- **Project GitHub Links**: Update each project card's GitHub link once individual repositories are published.

## Author

- **Nikitha Boddana** — B.Tech Information Technology Student, JNTU College of Engineering, Vizianagaram
- **GitHub**: [github.com/nikithaboddana-stack](https://github.com/nikithaboddana-stack)
