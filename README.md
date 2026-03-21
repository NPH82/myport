# nichoey.com — Personal Portfolio

Portfolio website for **Nicolas Hoey** — Program Scrum Master, Agile Transformation Leader, and Full Stack Developer.

**Live:** [www.nichoey.com](https://www.nichoey.com)

## Tech Stack

- **Framework:** Next.js 16 (App Router, static export)
- **Language:** TypeScript
- **Styling:** Tailwind CSS with dark/light mode
- **Animations:** Framer Motion (scroll-triggered)
- **Icons:** Lucide React
- **Contact Form:** Web3Forms
- **Deployment:** GitHub Pages via GitHub Actions

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & Export

```bash
npm run build
```

Static output is generated in the `out/` directory.

## Project Structure

```
src/
├── app/            # Next.js App Router pages
│   ├── page.tsx        # Landing page (Hero, Timeline, Leadership, Skills, Education)
│   ├── github/         # GitHub repositories showcase
│   └── contact/        # Contact form (Web3Forms)
├── components/     # Reusable UI components
├── data/           # Static data (experience, skills, repos)
└── lib/            # Utility functions
public/
├── resume.pdf      # Downloadable resume
├── images/         # Profile photo
└── CNAME           # Custom domain config
```