# Ubuntu Portfolio OS
Version: 1.0

---

# Project Overview

Ubuntu Portfolio OS is a personal portfolio website inspired by the Ubuntu GNOME Terminal.

Instead of navigating through traditional webpages, visitors explore the portfolio through a simulated Linux filesystem. Every interaction is click-based but visually presented as familiar terminal commands.

The objective is to create a memorable experience that showcases both technical ability and attention to detail while remaining intuitive for non-technical visitors.

---

# Goals

The portfolio should:

- Introduce Muhammad Hamza professionally.
- Showcase projects and technical skills.
- Demonstrate frontend engineering ability.
- Feel authentic to Ubuntu users.
- Remain simple and enjoyable for recruiters.

This is a portfolio first and a terminal experience second.

Usability always takes priority over realism.

---

# Target Audience

Primary:

- Recruiters
- Hiring Managers
- Internship Interviewers

Secondary:

- Software Engineers
- Open Source Developers
- Fellow Students

---

# Core Experience

Visitors should feel like they are exploring a Linux home directory.

Navigation happens through clicking folders and files.

Each interaction briefly simulates a terminal command before revealing the requested content.

Example:

```bash
hamzoo@portfolio:~$ cd projects
hamzoo@portfolio:~/projects$ ls
```

The user never types commands.

---

# Design Principles

- Authentic Ubuntu appearance
- Clean and minimal interface
- Smooth and subtle animations
- Excellent readability
- Responsive on all devices
- Accessible by default

Avoid:

- Hacker themes
- Matrix aesthetics
- Flashy effects
- Excessive animation
- Visual clutter

---

# Application Structure

Single Page Application

Sections:

- Hero
- About
- Projects
- Skills
- Coursework
- Experience
- Resume
- README
- Contact

Each section is accessed through the simulated filesystem.

---

# Technical Stack

- React (JavaScript, not TypeScript)
- Vite
- Tailwind CSS
- Framer Motion
- React Icons

No unnecessary dependencies.

---

# Success Criteria

A successful portfolio should allow a recruiter to understand:

- Who I am
- What I build
- My technical skills
- My current work
- My featured projects
- How to contact me

within a few minutes.

If visitors leave remembering both the projects and the Ubuntu-inspired experience, the portfolio has achieved its goal.
