# SubPixelAI — Landing Page

Marketing site for SubPixelAI: Earth-observation risk intelligence. Two products —
Property Risk Intelligence and Ground Deformation Monitoring.

Single-page, dark "ground-station console" aesthetic with a generative SAR /
interferogram backdrop. Fully static; no backend.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** — design tokens (EO colormaps, type scale) live in `tailwind.config.ts`
- **Framer Motion** — scroll reveals, count-ups, gauges
- **Recharts** — deformation time-series chart

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
```

Requires Node 18+ (built on Node 20).

## Build

```bash
npm run build    # fully static, prerendered output
npm start        # serve the production build
```

## Deploy (Vercel)

1. Push this repo to GitHub.
2. In Vercel → **Add New Project** → import the repo. Next.js is auto-detected; no config needed.
3. **Settings → Domains** → add `getsubpixel.com` and follow the DNS records into GoDaddy.

## Notes

- All metrics, scores, and chart data are **fabricated demo data**, labeled as such in the UI.
- Respects `prefers-reduced-motion`; the animated background pauses when off-screen.
- Logo is a generated SVG mark in `components/Nav.tsx` / `components/sections/Footer.tsx` —
  swap for real brand artwork when available.

## Project layout

```
app/                 # layout, global styles, page composition
components/           # Nav, UI primitives, SAR background, charts
components/sections/  # Hero, Problem, the two products, Wedge, Footer
lib/                  # EO colormaps + fabricated demo data
```
