# Fuzcore Landing Page

A modern, highly animated landing page for the tech startup **Fuzcore**, built with Next.js (App Router), React, TailwindCSS, Three.js (React Three Fiber), and GSAP.

## Tech Stack

- **Next.js 14+** (App Router)
- **React** (functional components)
- **TailwindCSS** (styling)
- **Three.js** via **React Three Fiber** (3D hero/demo scene)
- **GSAP** (ScrollTrigger, timeline, and scroll-based animations)

## Getting Started

This project uses **npm** (see `package-lock.json`). Use npm to install and run to avoid dependency resolution issues.

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**CEO section:** Place the CEO/founder image at `public/ceo.png` for the “Meet our founder” section to display the photo.

> If you use Yarn, you may see registry resolution errors (e.g. missing `path-exists` or platform-specific packages). Prefer `npm install` for this repo.

## Build

```bash
npm run build
npm start
```

## Deploy to Vercel (with GitHub)

1. **Push the project to GitHub**
   - Create a new repository on [GitHub](https://github.com/new) (e.g. `fuzcore` or `fuzcore-landing`).
   - In your project folder, initialize git (if not already), add the remote, and push:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Fuzcore landing page"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

2. **Import the repo in Vercel**
   - Go to [vercel.com](https://vercel.com) and sign in (use “Continue with GitHub” if you prefer).
   - Click **Add New… → Project**.
   - Import your GitHub repository (e.g. `fuzcore`).
   - Leave **Framework Preset** as **Next.js** and **Root Directory** as `.` (unless the app lives in a subfolder).
   - Click **Deploy**. Vercel will run `npm run build` and deploy the result.

3. **After deploy**
   - You’ll get a URL like `https://your-project.vercel.app`. Each push to `main` will trigger a new deployment.

## Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles, Tailwind, glass utilities
│   ├── layout.tsx       # Root layout, fonts, metadata
│   └── page.tsx         # Home page (composes all sections)
├── components/
│   ├── layout/
│   │   ├── Header.tsx       # Sticky header with glass on scroll
│   │   ├── LeftBranding.tsx # Vertical “FUZCORE” + logo
│   │   └── SectionNav.tsx  # Right-side section indicators (01–06)
│   ├── sections/
│   │   ├── Hero.tsx         # Headline, subtitle, CTAs, Three.js background
│   │   ├── Features.tsx     # 6 feature cards, scroll + hover animations
│   │   ├── ProductDemo.tsx  # Product section with 3D scene
│   │   ├── HowItWorks.tsx   # 4-step timeline, scroll-triggered line
│   │   ├── Testimonials.tsx # Carousel with GSAP
│   │   ├── PricingCTA.tsx   # CTA + gradient background
│   │   └── Footer.tsx       # Links, social, minimal layout
│   └── three/
│       └── Scene.tsx        # R3F scene: particles, shapes, central burst
└── hooks/
    └── useGsap.ts           # GSAP refs, ScrollTrigger, fade-in helpers
```

## Sections

1. **Hero** — Large headline, subtitle, “Get Started” / “Learn More”, Three.js particle + shape background, GSAP entrance.
2. **Features** — Grid of 4–6 cards (icon, title, description) with scroll-in and hover animations.
3. **Product Demo** — Interactive area with rotating 3D scene (same R3F component).
4. **How It Works** — Step-by-step timeline with scroll-triggered line and step animations.
5. **Testimonials** — Sliding testimonial cards and dot navigation (GSAP-driven).
6. **Pricing / CTA** — Main CTA, gradient background, parallax-style scroll.
7. **Footer** — Nav links, social icons, minimal design.

## Design

- Dark futuristic theme (`#0a0a0f`, `#12121a`, accent `#e11d48`)
- Glassmorphism (backdrop blur, light borders)
- Clean typography (Inter, JetBrains Mono via Next.js font)
- Smooth scrolling, ScrollTrigger, and subtle hover/entrance animations

## Animation

- GSAP ScrollTrigger for section-based and scroll-linked animations
- Hero: timeline (line, headline, subtitle, buttons)
- Features: stagger on scroll + hover lift
- How It Works: vertical line scrub + step fade-in
- Testimonials: GSAP-driven carousel
- Pricing: parallax-style gradient movement

## Three.js (React Three Fiber)

- Single `Scene` component: particle field, floating wireframe shapes, central torus knot
- Used in Hero (full-screen background) and Product Demo (in-card)
- Canvas is client-only via `dynamic(..., { ssr: false })`

## License

Private / use as needed for the Fuzcore project.
