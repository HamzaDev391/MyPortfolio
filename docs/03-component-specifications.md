# Component Specifications
Version: 1.0

---

# Philosophy

Components are building blocks.

Each component should solve exactly one problem.

Components should be small, reusable, predictable, and independent.

Whenever possible, components should receive data through props rather than owning it.

Components should never contain personal portfolio information.

Content belongs inside the content directory.

Components only display that content.

---

# Overall Component Tree

App

└── MainLayout
    ├── Navbar
    ├── Hero
    ├── About
    ├── Skills
    ├── Experience
    ├── Education
    ├── FeaturedProjects
    ├── BeyondCode
    ├── Contact
    └── Footer

---

# Navbar

Purpose

Provides navigation throughout the portfolio.

Responsibilities

• Display logo or name
• Display navigation links
• Theme toggle
• Resume button
• Mobile navigation menu

Behavior

• Sticky after scrolling
• Transparent at top
• Solid background while scrolling
• Active section highlighting
• Smooth scrolling
• Responsive

Must Never

Contain business logic.

---

# Hero Section

Purpose

Introduce Muhammad Hamza within five seconds.

Responsibilities

Display

• Name
• Professional title
• Tagline
• Short introduction
• Call-to-action buttons
• Profile image
• Social links

Primary CTA

View Projects

Secondary CTA

Download Resume

Optional CTA

Contact Me

Behavior

The hero should fit on one screen.

Avoid excessive text.

Visitors should instantly understand who the developer is.

---

# About Section

Purpose

Tell the story behind the developer.

Responsibilities

Explain

• Why Computer Science
• Engineering mindset
• Current focus
• Future goals

Avoid

Life story.

Long paragraphs.

Generic buzzwords.

---

# Skills Section

Purpose

Present technical capabilities.

Display

Languages

Frameworks

Databases

Tools

Operating Systems

Concepts

Behavior

Use categories.

Do NOT use percentage bars.

Do NOT use star ratings.

Do NOT use "95%" skill indicators.

Recruiters care more about organization than self-scoring.

---

# Experience Section

Purpose

Display professional experience.

Layout

Timeline

Each item contains

Company

Role

Duration

Summary

Technologies

Achievements

Behavior

Expandable only if necessary.

---

# Education Section

Purpose

Present academic background.

Display

University

Degree

Expected Graduation

Relevant Coursework

GPA

Behavior

Keep concise.

---

# Featured Projects

Purpose

Highlight strongest work.

Initially

LiftHub

Poultry Ledger

Expense Tracker

Each Project Card Displays

Title

Short description

Tech stack

Status

GitHub button

Live Demo button (if available)

Behavior

Hover animation

Smooth transitions

Clickable entire card

---

# Project Card

Reusable

Used for every project.

Properties

Title

Description

Image

Technology tags

Buttons

Status

Behavior

Equal height

Responsive

Accessible

Keyboard friendly

---

# Technology Badge

Purpose

Display technologies.

Examples

Flutter

Dart

React

SQL

Linux

Behavior

Small

Minimal

Consistent spacing

No unnecessary gradients.

---

# Experience Card

Reusable

Contains

Role

Company

Duration

Description

Technologies

Achievements

---

# Education Card

Contains

Institution

Degree

Duration

Description

---

# Section Header

Reusable

Contains

Section Title

Optional Subtitle

Optional Divider

Every section should use this component.

---

# Buttons

Types

Primary

Secondary

Ghost

Outline

Danger (future)

Behavior

Hover

Focus

Active

Disabled

Must all be defined consistently.

---

# Theme Toggle

Purpose

Switch between

Light

Dark

System

Behavior

Instant transition.

Persist preference.

Respect operating system settings.

---

# Social Links

Display

GitHub

LinkedIn

Email

Future additions should be easy.

Icons only.

Tooltips optional.

---

# Contact Section

Purpose

Allow visitors to contact the developer.

Contains

Email

LinkedIn

GitHub

Optional contact form

Future

Calendly integration

---

# Footer

Contains

Copyright

Quick Links

Social Links

Current Year

Short closing statement

Keep minimal.

---

# Beyond Code

Purpose

Show personality.

Current Items

Chess

Linux

Artificial Intelligence

Future

Photography

Books

Writing

Open Source

Avoid making this section look childish.

---

# Scroll Progress Indicator

Optional

Displays page progress.

Very subtle.

Thin line only.

---

# Command Palette (Future)

Keyboard shortcut

Ctrl + K

Allows quick navigation.

Future implementation only.

---

# Theme

Every component must automatically support

Light Mode

Dark Mode

Responsive Layout

No component should require manual styling changes when the theme changes.

---

# Component Rules

Every component should

✓ Have one responsibility.

✓ Be reusable.

✓ Accept props.

✓ Avoid hardcoded content.

✓ Be responsive.

✓ Be accessible.

✓ Follow the design system.

✓ Support both themes.

✓ Avoid duplicated code.

✓ Avoid unnecessary state.

---

# Component Naming

Correct

HeroSection

ProjectCard

ExperienceCard

SectionHeader

ThemeToggle

TechnologyBadge

SocialLinks

ContactForm

Incorrect

Card2

NewCard

MySection

SectionFinal

Component1

---

# Future Components

Timeline

BlogCard

ArticleCard

ProjectDetails

ImageGallery

ResumeViewer

SearchDialog

CommandPalette

ReadingProgress

TerminalSnippet

These should integrate naturally without restructuring the application.

---

# Final Principle

Every component should be understandable within one minute by another developer.

If another engineer opens the repository for the first time, they should immediately know:

• Why this component exists.

• What it does.

• What it should never do.

Well-designed components reduce bugs, improve maintainability, and make the entire application easier to extend.
