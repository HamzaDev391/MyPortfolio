# Ubuntu Portfolio OS — Features
Version: 1.0

---

# Purpose

This document defines every feature included in Version 1.0.

Anything not listed here belongs in a future release.

---

# Homepage

The homepage represents the Linux home directory (`~`).

Display:

- Hamzoo
- Professional tagline
- Terminal prompt
- Blinking cursor
- Root filesystem tree

Example:

```text
~
├── about/
├── projects/
├── skills/
├── experience/
├── coursework/
├── contact/
├── README.md
└── resume.pdf
```

Every item is clickable.

---

# Navigation

Navigation is entirely click-based.

When a user clicks a directory or file:

1. Display the corresponding terminal command.
2. Play a short command animation.
3. Reveal the requested section.
4. Update the terminal prompt.

Example:

```bash
hamzoo@portfolio:~$ cd projects
```

Users never type commands.

---

# Terminal Commands

Supported visual commands:

```text
tree
ls
cd
cat
open
clear
pwd
help
```

These commands are simulated only.

---

# Portfolio Sections

## About

Command:

```bash
cat about.md
```

Contains:

- Introduction
- Professional summary
- Current focus
- Linux
- Chess

---

## Projects

Command:

```bash
cd projects
```

The most important section.

Projects:

- LiftHub
- Poultry Ledger
- Expense Tracker

Each project should display:

- Overview
- Description
- Technologies
- GitHub link
- Current Status

Screenshots are not available for Version 1.0. Do not build a screenshot/image display component for projects — omit it entirely rather than using placeholder images.

---

## Skills

Command:

```bash
cat skills.md
```

Categories:

- Languages
- Mobile
- Frontend
- Backend
- Databases
- AI
- Tools
- Currently Learning

---

## Experience

Command:

```bash
cd experience
```

Include:

- Internship (with dates)
- Volunteer work
- Community involvement (with dates)

---

## Coursework

Command:

```bash
tree coursework
```

Display:

- University Courses
- Self Learning
- Currently Learning

---

## Resume

Command:

```bash
open resume.pdf
```

Options:

- View Resume (opens `/resume.pdf`)
- Download Resume (downloads `/resume.pdf`)
- Download ATS Resume (downloads `/resume-ats.pdf`)

Both PDF files will be placed in the `public/` folder by the developer after project setup. Build the resume section assuming these two files exist at those paths — do not generate placeholder PDF content.

---

## README

Command:

```bash
cat README.md
```

Render as GitHub-style markdown.

Include:

- Introduction
- Projects
- Skills
- Current Goals
- Roadmap

---

## Contact

Command:

```bash
cat contact.md
```

Include:

- Email
- GitHub
- LinkedIn
- Chess.com

---

# Boot Sequence

Show only on first visit.

Display loading messages for approximately 3–5 seconds.

Allow skipping.

Store completion using Local Storage.

---

# Animations

Required:

- Boot sequence
- Cursor blinking
- Command typing
- Command execution
- Folder opening
- Fade transitions
- Smooth scrolling

Animations should feel subtle and responsive.

---

# Responsive Design

Support:

- Desktop
- Laptop
- Tablet
- Mobile

The Ubuntu terminal appearance should remain recognizable on every device.

---

# Accessibility

Support:

- Keyboard navigation
- Reduced motion
- Screen readers
- Semantic HTML
- Visible focus indicators

---

# Out of Scope (Version 1.0)

The following features are intentionally excluded:

- Interactive command input
- AI assistant
- Blog engine
- Search
- Multiple themes
- Live GitHub statistics
- Authentication
- Admin dashboard
- Sound effects
- Games
- Project screenshots/images

These may be added in future versions.
