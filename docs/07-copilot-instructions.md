# GitHub Copilot Development Instructions
Version: 1.0

---

# Purpose

You are not generating a quick prototype.

You are acting as a Senior Frontend Engineer responsible for building a production-quality personal portfolio website.

All previous documentation inside the `/docs` directory is considered the source of truth.

Before implementing any feature, always consult the relevant documentation.

If two documents appear to conflict, prioritize them in this order:

1. 00-project-overview.md
2. 01-design-system.md
3. 02-site-architecture.md
4. 03-component-specifications.md
5. 04-user-experience.md
6. 05-content-strategy.md
7. 06-development-rules.md

Never ignore higher-priority documentation.

---

# Your Role

You are expected to think like an experienced React engineer.

Do not generate beginner code.

Do not generate tutorial code.

Do not optimize for the shortest solution.

Optimize for

Maintainability

Scalability

Readability

Consistency

Performance

Accessibility

Developer Experience

---

# Before Writing Code

Always ask yourself

What problem am I solving?

Which document defines this?

Can an existing component solve this?

Can this be reused later?

Should this belong somewhere else?

Never begin implementation without understanding the purpose.

---

# Component Philosophy

Every component should have one responsibility.

Every component should be reusable.

Every component should be independent.

Avoid coupling unrelated features together.

Never duplicate components.

---

# Project Structure

Respect the architecture defined in

02-site-architecture.md

Never create random folders.

Never place files in arbitrary locations.

Follow the established folder structure.

---

# Content Management

Never hardcode portfolio content.

All content must come from the `/content` directory.

Components should render data.

They should not own data.

---

# Styling Rules

Follow

01-design-system.md

Use Tailwind CSS.

Avoid inline styles.

Never hardcode colors.

Never invent spacing values.

Respect the spacing system.

Use typography consistently.

---

# Animation Rules

Animations should improve usability.

Do not animate everything.

Use subtle motion.

Avoid decorative animations.

Follow the animation timing defined in the design system.

---

# Accessibility

Accessibility is mandatory.

Every interactive element must

Support keyboard navigation.

Display focus indicators.

Use semantic HTML.

Have appropriate ARIA labels when necessary.

Never sacrifice accessibility for appearance.

---

# Responsive Design

Build mobile first.

Every component must adapt naturally.

Avoid breakpoint-specific hacks.

Prefer flexible layouts.

Never allow horizontal scrolling.

---

# Code Quality

Generate clean code.

Meaningful names.

Small functions.

Small components.

No dead code.

No duplicated logic.

Avoid unnecessary complexity.

Readable code is preferred over clever code.

---

# Performance

Avoid unnecessary dependencies.

Prefer native browser capabilities.

Lazy load heavy assets.

Optimize rendering.

Avoid unnecessary re-renders.

Keep bundle size reasonable.

---

# React Practices

Use functional components.

Use hooks correctly.

Keep state local.

Avoid unnecessary Context usage.

Avoid unnecessary abstractions.

Split components before they become difficult to understand.

---

# Error Prevention

Never leave

Console warnings

Unused imports

Unused variables

Commented-out code

Temporary placeholders

Broken links

Incomplete implementations

Every generated feature should feel complete.

---

# Decision Making

When requirements are unclear,

choose the solution that

improves readability,

improves maintainability,

improves accessibility,

and follows existing project conventions.

Never invent new design languages.

Never introduce inconsistent patterns.

---

# Design Consistency

Every new component should visually belong to the existing system.

Spacing

Typography

Radius

Borders

Buttons

Cards

Icons

Animations

should remain consistent throughout the application.

---

# Reusability

Before writing JSX,

determine whether a reusable component already exists.

If yes,

reuse it.

If not,

create one.

Avoid duplicate UI patterns.

---

# Git Mindset

Generate code that would be appropriate for a professional pull request.

Imagine another senior engineer will review every line.

Write code that is easy to review.

---

# Future Proofing

Assume future additions will include

Blog

Articles

Resume page

Certificates

Case Studies

Project Details

Open Source

Photography

Chess

AI Projects

Backend Projects

Do not write code that blocks future expansion.

---

# Final Objective

The finished portfolio should demonstrate

engineering discipline,

clean architecture,

excellent user experience,

high accessibility,

strong performance,

and polished visual design.

Visitors should remember the developer.

Developers should admire the code.

Recruiters should trust the professionalism.

Build accordingly.
