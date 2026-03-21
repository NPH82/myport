# Portfolio Revamp — spec.md

## Overview

Rebuild [www.nichoey.com](https://www.nichoey.com) from a static Materialize CSS / jQuery site (circa 2018) into a modern, professional portfolio using **Next.js 14 (App Router) + TypeScript + Tailwind CSS**. The new site repositions Nicolas Hoey from "Full Stack JavaScript Developer" to **Program Scrum Master | Agile Transformation Leader | Full Stack Developer**, emphasizing enterprise-scale leadership, global collaboration, and technical depth.

---

## 1. Tech Stack

| Layer | Current | New |
|-------|---------|-----|
| Framework | Static HTML (3 pages) | Next.js 16 (App Router) |
| Language | JavaScript | TypeScript |
| Styling | Materialize CSS 0.100.2 + custom CSS | Tailwind CSS 3.4+ |
| Icons | Font Awesome 4.7 / Material Icons | Lucide React (tree-shakable, modern) |
| Fonts | Cabin Sketch (Google Fonts) | Inter or Geist Sans (clean, professional) |
| Animations | Custom CSS keyframes | Framer Motion (scroll-triggered reveals) |
| Deployment | GitHub Pages | GitHub Pages (Next.js static export, custom domain `www.nichoey.com`) |
| Contact Form | Google Apps Script POST | Web3Forms (free tier, static-site compatible — see resolved Q16) |

---

## 2. Site Map & Navigation

### Pages

| Route | Purpose |
|-------|---------|
| `/` | Landing page — hero, professional summary, career timeline, skills |
| `/github` | Curated GitHub repositories showcase |
| `/contact` | Contact form + social links |

### Navigation Bar (responsive)

- **Desktop:** Horizontal top nav with links: Home, Experience (anchor scroll to timeline), GitHub, Contact
- **Mobile:** Hamburger menu with slide-out drawer
- **Persistent elements:** Name/logo on left, nav links on right, social icons (GitHub `NPH82`, LinkedIn `nicolas-hoey-a103a0154`) in footer and/or nav

### Removed Pages

- `/portfolio` — replaced by `/github`
- `/blog` (external Netlify link) — removed entirely

---

## 3. Landing Page (`/`)

### 3.1 Hero Section

- **Name:** Nicolas Hoey
- **Title:** Program Scrum Master | Agile Transformation Leader | Full Stack Developer
- **Location:** Hopkinton, MA
- **Summary:** Condensed version of the professional summary (~2–3 sentences):
  > Results-driven Program Scrum Master and Full Stack Developer with expertise in driving engineering quality, Agile maturity, and delivery effectiveness. Leading program teams of 8 Scrum Masters and ~60 developers with 99%+ automation coverage across enterprise-scale Scrum@Scale implementations.
- **CTA buttons:** "View Experience" (scroll to timeline), "Get in Touch" (link to `/contact`), "Download Resume" (PDF from `public/resume.pdf`)
- **Social icons:** GitHub, LinkedIn *(email intentionally excluded from hero — available only via contact form to reduce spam)*

### 3.2 Career Timeline

Vertical timeline component with alternating left/right cards (desktop) or single-column (mobile). Each card contains: role title, date range, company/context, and 3–4 bullet highlights.

| Order | Role | Period | Key Highlights |
|-------|------|--------|----------------|
| 1 | **Program Scrum Master** — Dell Technologies | Jan 2024 – Present | Lead 8 SMs + ~60 devs; 99%+ automation coverage; Scrum@Scale; PowerProtect Data Manager Release Lead for Data Manager Appliance; Jira automation & hygiene; data-driven KPIs |
| 2 | **Business Continuity Scrum Master** — Dell Technologies | Sep 2022 – May 2024 | Cross-functional collaboration; enterprise continuity; overlapped with Program SM role |
| 3 | **GDP Career Pillar Lead** — Dell Technologies *(Volunteer)* | ~3 years | SVP-level career growth conversations; mentoring recent graduates; professional development facilitation |
| 4 | **Freelance Web Developer** | 2017 – Present | Led 3-person team for environmental conservation client (terrapin nesting, Cape Cod); AI-driven Fantasy Football analytics apps |
| 5 | **Union Carpenter / Carpenter Steward** | Jul 2005 – Feb 2020 | Team leadership in production environments; union liaison; on-time/on-budget delivery |

### 3.3 Enterprise Leadership & Impact Section

A dedicated section below the timeline with 3–4 impact cards highlighting enterprise contributions:

1. **Scaled Agile Leadership** — Led program team to 99%+ automation coverage; enabled Business Continuity, Core Services, and Platform teams to reach near 100% test automation
2. **Global & Cross-Functional Collaboration** — Drove virtual collaboration and Agile transformation across organizational boundaries; facilitate Solution Reviews and weekly escalation reviews
3. **Organization-Wide Initiatives** — Created Defect Guidance documentation for enterprise-wide adoption; served as PPDM proxy for integrated products; standardized Program Team Scrum Facilitator role
4. **Mentoring & Coaching** — Coach Scrum Masters across Replication & Cloud and Storage Platforms; facilitate Show and Tell sessions; led GDP Career Pillar for early-career professionals

### 3.4 Technical Skills Section

Grouped skill badges/chips organized by category (replacing the old flat chip rows):

| Category | Skills |
|----------|--------|
| **Agile & Scrum** | Scrum, Scrum@Scale, Scaled Agile Frameworks, Continuous Improvement, Agile Coaching & Mentoring |
| **Tools & Platforms** | Jira Administration & Automation, Jenkins, Ansible, Git, Ollama, Cursor, MS Co-pilot, GitHub Co-pilot |
| **Development** | HTML5, CSS, JavaScript, React, Vue.js, Node.js, Express, MongoDB, SQL, jQuery, Bootstrap, Java, Spec driven development |
| **Key Competencies** | Engineering Quality Improvement, Metrics & KPI Tracking, Defect Management, Data-Driven Decision Making, Stakeholder Management |

### 3.5 Education

- **University of Massachusetts, Amherst** — UMASS Coding Program (2017)
  - Intensive 26-week program emphasizing design and development of web applications

---

## 4. GitHub Repositories Page (`/github`)

### Purpose
Replace the old project cards (TurtleHero, Bamazon, Giftastic, Goal & Get It) with a curated showcase of GitHub repositories from `github.com/NPH82`.

### Implementation
- **Curated list** defined in a TypeScript config file (`src/data/repos.ts`) — gives full control over which repos to feature and custom descriptions
- Each repo card displays: name, description, language/tech tags, and direct link to GitHub
- Optional: "View All Repositories" link to full GitHub profile

### Featured Repos (to be finalized by Nic)
- Terrapin conservation geolocation app
- Fantasy Football AI analytics projects
- Portfolio site itself (this repo)
- Any other repos Nic wants to highlight

---

## 5. Contact Page (`/contact`)

### Form Fields
- Name, Email, Message (same as current)
- Spam protection: honeypot field (carry over from current `form-submission-handler.js` approach)

### Backend — ✅ Decided: Web3Forms (Option C)
- Original Google Apps Script endpoint is **dead** (authorization expired, returns error)
- Replacement: **Web3Forms** ([web3forms.com](https://web3forms.com)) — 250 submissions/month free tier, no branding, built-in spam protection
- Implementation: Add a Web3Forms access key as a hidden field in the HTML form; submissions are emailed directly
- Honeypot spam protection still supported (Web3Forms has built-in + we can keep our own)
- **Action required:** Nic needs to get a free Web3Forms access key at https://web3forms.com/#start (just enter your email, no signup)

### Additional Elements
- Social links: GitHub, LinkedIn *(email available through form only, not displayed as a link)*
- ✅ Downloadable resume PDF link (file served from `public/resume.pdf`)

---

## 6. Design Direction

### Theme — "Crafted" (Preview 2)
- **Warm Grain palette** with professional amber/wood tones — honors Nic's carpentry origin story without being rustic or tacky
- Dark/light mode defaults to visitor's OS preference (system), with manual toggle
- **Accessibility:** WCAG 2.1 Level AA compliance (4.5:1 contrast ratios, keyboard nav, ARIA labels, focus indicators, alt text)

### Design Identity: Melded Concepts
The design merges three wood/carpentry-inspired concepts at **medium intensity**:
- **Concept A (Warm Grain):** Full warm amber color palette — `#faf7f2` / `#1c1410` backgrounds, amber-700 (`#b45309`) accent, warm muted text tones
- **Concept B (Blueprint to Build):** Progressive career timeline — cards transition from dashed-border/crosshatched "blueprint" style (earliest roles) to solid-border "built" style (current role); grain-textured vertical connector
- **Concept C (Joinery Details):** 18px dovetail card notches on all cards, carpenter's square section headings (L-shaped decorative border), grain-textured inlay borders on nav/footer

### Color Palette
| Token | Light | Dark |
|-------|-------|------|
| Background | `#faf7f2` | `#1c1410` |
| Foreground | `#3d2e1f` | `#e8ddd0` |
| Section alt bg | `#f3ece2` | `#1a130d` |
| Card bg | `#ffffff` | `#241c14` |
| Borders | `amber-200` | `amber-900` |
| Accent | `#b45309` (amber-700) | `amber-400` / `amber-500` |
| Muted text | `#6b5a47` | `#b8a48d` |
| Social/hover | `amber-700` | `amber-400` |

### Craft Details
- **Dovetail notch:** 18px corner clip on all cards (`DovetailCard` component) with `bg-amber-500/20 dark:bg-amber-400/15`
- **Grain border:** 3px `repeating-linear-gradient` strip on nav (bottom) and footer (top), opacity 0.35
- **Grain timeline:** Vertical grain-textured connector for career timeline, 3px wide, repeating vertical gradient
- **Carpenter's square:** `w-5 h-7 border-l-2 border-t-2` L-shape next to section headings
- **Inlay strip:** Under hero name, 52w amber gradient bar
- **Progressive timeline:** `getCardStyle()` function with 4 tiers — earliest cards have dashed borders + crosshatch pattern, newest have solid borders

### Typography
- Headings: **Inter** (bold/extrabold weights)
- Body: **Inter** (regular/medium)

### Animations
- Scroll-triggered section reveals (Framer Motion `whileInView`)
- Subtle hover effects on cards and buttons
- Staggered entrance animations for card grids

### Responsiveness
- Mobile-first design with Tailwind breakpoints (`sm`, `md`, `lg`, `xl`)
- Hamburger nav on mobile, full nav on desktop

---

## 7. File Cleanup & Migration

### Files to Remove
| File | Reason |
|------|--------|
| `index.html` | Replaced by Next.js `/` route |
| `contact.html` | Replaced by Next.js `/contact` route |
| `portfolio.html` | Replaced by Next.js `/github` route |
| `pages/index.tsx` | Incomplete/broken Next.js migration attempt |
| `package-lock.json` | Stale Angular 2 beta artifact, no `package.json` exists |
| `assets/css/style.css` | Replaced by Tailwind CSS |
| `assets/javascript/index.js` | Materialize jQuery init — no longer needed |
| `assets/javascript/form-submission-handler.js` | Logic moves to Next.js API route or new component |
| `assets/images/bcustomer.png` | Old portfolio project screenshot |
| `assets/images/giphy.png` | Old portfolio project screenshot |
| `assets/images/goal&get-it.png` | Old portfolio project screenshot |
| `assets/images/turtle.png` | Old portfolio project screenshot |

### Files to Keep / Migrate
| File | Action |
|------|--------|
| `CNAME` | Keep for custom domain; move to `public/CNAME` for GitHub Pages |
| `README.md` | Rewrite with new project description and setup instructions |
| `assets/images/woodBackdrop.jpg` | Optional — archive or remove |
| `assets/images/sunrise.JPG` | Potential favicon source; replace with professional favicon |

---

## 8. New Project Structure
myport/
├── public/
│ ├── CNAME
│ ├── favicon.ico
│ ├── resume.pdf
│ └── images/
│ └── (new professional assets)
├── src/
│ ├── app/
│ │ ├── layout.tsx # Root layout (nav, footer, theme provider)
│ │ ├── page.tsx # Landing page (hero, timeline, skills)
│ │ ├── github/
│ │ │ └── page.tsx # GitHub repos showcase
│ │ └── contact/
│ │ └── page.tsx # Contact form
│ ├── components/
│ │ ├── Navbar.tsx
│ │ ├── Footer.tsx
│ │ ├── Hero.tsx
│ │ ├── CareerTimeline.tsx
│ │ ├── LeadershipCards.tsx
│ │ ├── SkillsGrid.tsx
│ │ ├── Education.tsx
│ │ ├── RepoCard.tsx
│ │ ├── ContactForm.tsx
│ │ └── ThemeToggle.tsx
│ ├── data/
│ │ ├── experience.ts # Career timeline data
│ │ ├── skills.ts # Skills by category
│ │ └── repos.ts # Curated GitHub repos
│ └── lib/
│ └── utils.ts # Shared utilities
├── .github/
│ └── workflows/
│ └── deploy.yml # GitHub Actions: build & deploy to GH Pages on push to main
├── tailwind.config.ts
├── tsconfig.json
├── next.config.ts
├── package.json
├── spec.md # This file
└── README.md

---

## 9. Implementation Order

| Phase | Task | Estimated Effort |
|-------|------|-----------------|
| 1 | Scaffold Next.js 14 + Tailwind + TypeScript project + GitHub Actions deploy workflow | Small |
| 2 | Build shared layout: `Navbar`, `Footer`, `ThemeToggle` | Medium |
| 3 | Build landing page: `Hero`, `CareerTimeline`, `LeadershipCards`, `SkillsGrid`, `Education` | Large |
| 4 | Build `/github` page with `RepoCard` components | Small |
| 5 | Build `/contact` page with form (Web3Forms backend) | Medium |
| 6 | Add Framer Motion animations | Small |
| 7 | Clean up old files, update `README.md` | Small |
| 8 | Deploy to GitHub Pages (`output: 'export'`), configure custom domain | Small |

---

## 10. Open Questions

### ✅ All Resolved

| # | Question | Decision |
|---|----------|----------|
| 1 | Domain & Hosting | GitHub Pages with custom domain `www.nichoey.com` |
| 2 | Color/Brand | Slate/navy + blue accent, WCAG 2.1 AA compliant |
| 3 | GitHub repos to feature | [OutcastRanking](https://github.com/NPH82/OutcastRanking) and [Terrapin](https://github.com/NPH82/Terrapin) |
| 4 | Contact form backend | **Web3Forms** (Google Apps Script dead — authorization expired; Web3Forms: 250/mo free, no branding, static-compatible) |
| 5 | Static export | Confirmed acceptable — `output: 'export'` in `next.config.ts` |
| 6 | Employer naming | Display **Dell Technologies** on the career timeline |
| 7 | Professional photo | Design hero without photo for now; placeholder ready for headshot upload later |
| 8 | Resume download | **Yes** — include "Download Resume" CTA button; PDF served from `public/resume.pdf` |
| 9 | Blog | Dropped entirely — no blog link or route |
| 10 | LinkedIn URL | `https://www.linkedin.com/in/nicolas-hoey-a103a0154/` (current, not customized) |
| 11 | Accessibility | **WCAG 2.1 Level AA** — contrast ratios, keyboard nav, ARIA labels, focus indicators, alt text |
| 12 | Professional Development section | Not needed — adequately covered by Leadership & Impact cards |
| 13 | Analytics | None for now |
| 14 | Dark/Light mode default | **System preference** (match visitor's OS), with manual toggle |
| 15 | Favicon | Keep `sunrise.JPG` as favicon |
| 17 | GitHub Actions CI/CD | **Yes** — auto build & deploy to GitHub Pages on push to `main` |
| 18a | GDP Career Pillar Lead | Dell Technologies *(Volunteer role)* |
| 18c | Union Carpenter | Generic — no company name |
| 19 | Email display | Contact form only — not displayed in hero/nav to reduce spam |

| 16 | Google Apps Script endpoint | **Dead** (authorization expired). Replaced with **Web3Forms** (Option C — 250/mo free, no branding, static-site compatible) |
| 18b | Freelance Web Developer label | Display as **"Freelance Web Developer"** — no company/org name |

---

### 🎯 Spec Status: LOCKED — Ready for Implementation

All 19 questions are resolved. No remaining blockers.

**Pre-implementation action item for Nic:**
- [ ] Get a free Web3Forms access key at https://web3forms.com/#start (enter your email → receive access key → share it so we can wire up the contact form)
Acess Key:  c419890b-72ef-45e9-978e-54cd7b173fc7
- [ ] Place your resume PDF at `public/resume.pdf` (or share it so we can add it during build)
 I placed the Resume.pdf in /myport.  