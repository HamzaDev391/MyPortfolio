# Design System
Version: 1.0

---

# Theme

The portfolio should faithfully resemble Ubuntu GNOME Terminal while maintaining the polish of a modern web application.

It should feel authentic rather than exaggerated.

This is not a hacker-themed website.

---

# Visual Style

Keywords:

- Professional
- Minimal
- Calm
- Technical
- Modern
- Elegant

Avoid:

- Neon colors
- Glowing effects
- Matrix visuals
- Heavy gradients
- Oversized UI elements

---

# Color Palette

Background

Ubuntu Terminal Dark (`#300a24`-family dark purple-brown, or true black terminal variant — implementer's choice, must read as authentic Ubuntu terminal, not generic dark mode)

Surface

Slightly lighter terminal background

Text

Soft white

Secondary Text

Light gray

Directories

Ubuntu blue

Executables

Green

Links

Ubuntu orange

Warnings

Yellow

Errors

Red

Selection

Ubuntu terminal selection color

---

# Typography

Terminal Content

Ubuntu Mono

Fallback:

JetBrains Mono

UI Text

Ubuntu

Fallback:

Inter

All terminal content should use a monospace font.

Load fonts via Google Fonts or self-hosted — implementer's choice.

---

# Layout

- Centered terminal window
- Comfortable spacing
- Readable line lengths
- Responsive width
- Desktop-first design

The layout should never feel cramped.

---

# Navigation

Users never type commands.

Every action is performed through clicking.

Each click should:

1. Display a terminal command.
2. Animate execution.
3. Reveal the requested content.

Example:

```bash
hamzoo@portfolio:~$ cat about.md
```

---

# Terminal Components

The terminal should include:

- Ubuntu window frame
- Title bar
- Prompt
- Blinking cursor
- Command output
- ASCII directory tree

These elements should remain consistent throughout the site.

---

# Filesystem

Root directory:

```text
~
├── about/
├── projects/
├── experience/
├── skills/
├── coursework/
├── contact/
├── README.md
└── resume.pdf
```

Each item is clickable.

---

# Motion

Animation should communicate state.

Use:

- Fade
- Typing
- Cursor blinking
- Folder expansion
- Smooth scrolling

Avoid:

- Bounce
- Spin
- Elastic effects
- Infinite animations

Animations should be quick and interruptible.

---

# Boot Sequence

Display only on the first visit.

Duration:

3–5 seconds

Include:

- Ubuntu Portfolio OS
- Loading messages
- Ready prompt

Allow users to skip.

---

# Responsiveness

Maintain the terminal appearance across:

- Desktop
- Laptop
- Tablet
- Mobile

Do not replace the interface on mobile.

Adapt it instead.

---

# Accessibility

Support:

- Keyboard navigation
- Semantic HTML
- Screen readers
- Visible focus states
- Reduced motion
- AA color contrast

Accessibility is a core requirement.

---

# Design Rule

Whenever a design decision is unclear, choose the option that better preserves:

1. Simplicity
2. Readability
3. Ubuntu authenticity
4. Recruiter usability

in that order.
