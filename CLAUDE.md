# Roomlift — Agent Context

## Project

Roomlift is an AI-powered home design and organizer web app. Users photograph their rooms, describe goals, and receive AI-generated design plans with shoppable product recommendations.

**GitHub repo:** https://github.com/timfong888/roomlift  
**Vercel project:** https://roomlift.vercel.app  
**Linear project:** Home design and organizer (Satchel team)

> **IMPORTANT:** All Roomlift code belongs in THIS repository (`timfong888/roomlift`), NOT in `aurora-webdraft`. If you are working on a SAT-7xx or SAT-9xx Roomlift ticket, create branches and PRs here.

## Tech Stack

- **Framework:** Next.js 16 (App Router, TypeScript, Tailwind v4)
- **Deployment:** Vercel → timfong888/roomlift
- **Repo:** https://github.com/timfong888/roomlift

## App Structure

```
src/app/
  page.tsx              — Home: grid of all 12 screens
  layout.tsx            — Root layout
  accept-done/          — Screen 10: Accept & Done (interactive React)
  screens/[slug]/       — Generic SVG mockup viewer for all other screens
public/roomlift-screens/ — 13 SVG assets (storyboard + screens 01–12)
docs/roomlift-screens/   — Source SVG files
```

## Screen Inventory

| Screen | Slug | Status |
|--------|------|--------|
| 01 Welcome/Onboarding | welcome-onboarding | SVG mockup |
| 02 Home Dashboard | home-dashboard | SVG mockup |
| 03 Room Capture | room-capture | SVG mockup |
| 04 Voice Goals | voice-goals | SVG mockup |
| 05 AI Processing | processing | SVG mockup |
| 06 Design Results | design-results | SVG mockup |
| 07 Product Recommendations | product-recommendations | SVG mockup |
| 08 Refine & Feedback | refine-feedback | SVG mockup |
| 09 Option Selection | option-selection | SVG mockup |
| 10 Accept & Done | accept-done | ✅ Interactive React |
| 11 Share / Reveal Card | share-reveal-card | SVG mockup |
| 12 Pricing / Room Packs | pricing-room-packs | SVG mockup |

## Workflow

1. Clone this repo (NOT aurora-webdraft)
2. Branch: `feature/SAT-XXX-slug`
3. Build: `npm run build` must exit 0
4. Push and open PR against `timfong888/roomlift`

## Quality Gate

1. `npm run build` — must exit 0
2. `npm run lint` — must exit 0
3. All screens accessible; no broken routes
