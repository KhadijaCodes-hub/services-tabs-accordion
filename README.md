# services-tabs-accordion

> Responsive Services Tabs & Accordion UI Component

![Version](https://img.shields.io/badge/version-1.0.0-C8FF00?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)
![Tech](https://img.shields.io/badge/stack-HTML%20%C2%B7%20CSS%20%C2%B7%20JS-333?style=flat-square)

A fully responsive **Services section UI** that switches between a **Tabs layout** on desktop and an **Accordion layout** on mobile. Built with pure HTML, CSS, and Vanilla JavaScript — zero dependencies, no frameworks.

---

## Features

- Desktop: Vertical tabs with animated sliding indicator
- Mobile: Expand/collapse accordion with smooth height animation
- Auto layout switch via CSS media queries at 768px breakpoint
- Smooth CSS transitions on tab switch and accordion open/close
- Active state styling with accent color highlight
- Deep linking — URL hash syncs with active tab (`#web`, `#ai`, etc.)
- Full keyboard accessibility — ArrowUp / ArrowDown navigation
- ARIA attributes: `role=tab`, `aria-selected`, `aria-expanded`
- SVG icons per service — no icon library needed
- Zero external JS dependencies

---

## Services Included

- **Web Development** — React, Next.js, Node.js, APIs, E-commerce
- **Mobile App Development** — React Native, Flutter, iOS, Android
- **AI Solutions** — LLM integration, chatbots, RAG, ML pipelines
- **Python Automation** — Scrapy, Playwright, bots, data pipelines

---

## Project Structure

```
services-tabs-accordion/
├── index.html       # Markup: tabs + accordion in same HTML
├── style.css        # All styles, variables, media queries
└── script.js        # Tab switching + accordion height animation
```

---

## Getting Started

No build tools required. Clone and open directly in any browser.

```bash
git clone https://github.com/KhadijaCodes-hub/services-tabs-accordion.git
cd services-tabs-accordion
open index.html
```

---

## Responsive Behavior

| Breakpoint | Layout | Behavior |
|------------|--------|----------|
| > 768px | Tabs (vertical) | Left nav + right content panel |
| ≤ 768px | Accordion | Stacked expand/collapse sections |

---

## Deep Linking

```
index.html#web
index.html#mobile
index.html#ai
index.html#python
```

---

## Customization

All design tokens are CSS custom properties in `:root` inside `style.css`:

```css
--accent: #c8ff00;
--bg: #0a0a0f;
--surface: #111118;
--text-primary: #f0f0f8;
--radius: 14px;
--transition: 0.38s cubic-bezier(0.65, 0, 0.35, 1);
```

---

## License

MIT — free to use, modify, and distribute.

---

*Built with HTML, CSS & Vanilla JS*
