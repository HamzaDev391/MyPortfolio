# Site Architecture
Version: 1.0

---

# 1. Philosophy

The portfolio must be built like a production software project.

Even though it is a relatively small application, it should demonstrate the architecture and code quality expected from an experienced software engineer.

Every component should have a single responsibility.

Every file should have a clear purpose.

Every folder should communicate intent.

Scalability should always be preferred over quick solutions.

---

# 2. Technology Stack

Framework

React

Bundler

Vite

Language

JavaScript (ES6+)

Styling

Tailwind CSS

Animations

Framer Motion

Icons

Lucide React

Routing

React Router DOM

Deployment

Vercel

Version Control

Git + GitHub

Package Manager

npm

---

# 3. Core Principles

Follow these principles throughout the project.

Single Responsibility Principle

Component Composition

Reusable Components

Mobile First Development

Accessibility First

Performance First

Clean Code

Separation of Concerns

Never Repeat Yourself (DRY)

Consistency Over Cleverness

---

# 4. Project Structure

src/

│

├── assets/

│   ├── images/

│   ├── icons/

│   ├── fonts/

│   └── illustrations/

│

├── components/

│   ├── common/

│   ├── layout/

│   ├── navigation/

│   ├── cards/

│   ├── buttons/

│   ├── sections/

│   └── ui/

│

├── content/

│   ├── personal.js

│   ├── projects.js

│   ├── experience.js

│   ├── education.js

│   ├── skills.js

│   └── social.js

│

├── hooks/

│

├── pages/

│

├── layouts/

│

├── utils/

│

├── constants/

│

├── styles/

│

├── App.jsx

└── main.jsx

---

# 5. Content Driven Architecture

No personal information should be hardcoded inside components.

Instead:

Components receive data.

Content files own the information.

Changing portfolio content should never require editing UI components.

---

Correct

Projects → projects.js

Experience → experience.js

Skills → skills.js

Education → education.js

Personal Information → personal.js

---

Wrong

Writing project descriptions directly inside JSX.

---

# 6. Component Hierarchy

App

↓

Main Layout

↓

Navigation

↓

Hero

↓

About

↓

Projects

↓

Experience

↓

Education

↓

Skills

↓

Beyond Code

↓

Contact

↓

Footer

Every section should be independent.

---

# 7. Section Independence

Each major section must live in its own file.

Example

Hero.jsx

About.jsx

Projects.jsx

Experience.jsx

Skills.jsx

Contact.jsx

Footer.jsx

No section should exceed roughly 250 lines.

If it grows larger,

split it.

---

# 8. Component Categories

Common

Reusable everywhere.

Examples

SectionTitle

Badge

Button

Divider

Chip

Container

Card

----------------

Layout

Navbar

Footer

PageWrapper

SectionWrapper

Grid

----------------

UI

AnimatedText

ThemeToggle

ScrollIndicator

GradientLine

CommandPalette (future)

----------------

Cards

ProjectCard

ExperienceCard

EducationCard

SkillCard

StatCard

---

# 9. Reusability

If a UI pattern appears twice,

it should probably become a component.

Never duplicate JSX.

---

# 10. State Management

Keep state local whenever possible.

Do not introduce global state unless absolutely necessary.

This portfolio does NOT need Redux.

Use

useState

useEffect

useMemo

useRef

Only introduce Context API when justified.

---

# 11. Routing

Current Version

Single Page Application

Future Ready

React Router should already be configured.

Potential future pages

/blog

/project/:slug

/resume

/articles

/chess

---

# 12. Folder Responsibilities

assets/

Only static resources.

components/

Only reusable UI.

content/

Only structured data.

utils/

Pure helper functions.

hooks/

Custom React hooks.

constants/

Configuration values.

styles/

Global CSS.

---

# 13. Naming Convention

Components

PascalCase

HeroSection.jsx

ProjectCard.jsx

ThemeToggle.jsx

Variables

camelCase

Functions

camelCase

Constants

UPPER_SNAKE_CASE only when truly constant.

---

# 14. File Size Rules

Ideal

Below 150 lines

Acceptable

Below 250 lines

Avoid

400+ line files

If a component grows too much,

split it.

---

# 15. Styling Rules

Prefer Tailwind utility classes.

Avoid inline styles.

Avoid duplicated utility groups.

Extract repeated styles into reusable components.

---

# 16. Animation Architecture

Every animation should live inside its own component whenever practical.

Avoid mixing layout logic with animation logic.

Framer Motion should enhance—not control—the application.

---

# 17. Image Management

Profile picture

assets/images/profile/

Project screenshots

assets/images/projects/

Logos

assets/images/logos/

Icons

Lucide React

Never store random images in the root directory.

---

# 18. Performance Strategy

Lazy load heavy assets.

Compress images.

Avoid unnecessary renders.

Use React.memo only when beneficial.

Avoid premature optimization.

---

# 19. Responsive Strategy

Mobile

↓

Tablet

↓

Laptop

↓

Desktop

Never design desktop first.

---

# 20. Error Prevention

Never leave console warnings.

Never leave TODO comments in production.

Never commit dead code.

Never leave unused imports.

Never leave commented-out JSX.

---

# 21. Accessibility

Use semantic HTML.

section

main

header

nav

footer

button

article

Never use div when a semantic element exists.

Every image needs alt text.

Keyboard navigation must work.

---

# 22. SEO Readiness

Meaningful page title.

Meta description.

Open Graph tags.

Twitter card.

Structured data (future).

Readable URLs.

---

# 23. Theme Architecture

Create one centralized theme system.

Every color should come from Tailwind configuration.

Never hardcode colors throughout components.

Support both

Light Mode

Dark Mode

System Preference

Theme switching should feel instantaneous.

---

# 24. Scalability

The project should allow future additions without major restructuring.

Future additions

Blog

Project Details

Resume

Certificates

Articles

Open Source

Photography

Chess

AI Projects

Backend Projects

---

# 25. Code Quality Checklist

Before considering any feature complete:

✓ Component is reusable.

✓ Responsive.

✓ Accessible.

✓ Cleanly named.

✓ No duplicated code.

✓ No console warnings.

✓ Mobile tested.

✓ Dark mode works.

✓ Light mode works.

✓ Animation feels natural.

✓ Performance remains smooth.

---

# 26. Final Engineering Principle

The codebase should look like multiple engineers could work on it comfortably.

Folder names should explain themselves.

Components should be predictable.

Content should be centralized.

Architecture should encourage maintenance rather than discourage it.

A recruiter who opens the repository should immediately recognize disciplined engineering practices.
