# LuminaLearn — Next.js learning platform

**Where Learning Shines Bright!**  
Powered by Zenithora Elevate Partners.

This branch contains the Next.js rebuild of LuminaLearn. The existing Grade R–7 static version on the main branch is preserved while the new experience is developed and tested.

## Development

- Next.js App Router
- React 19
- TypeScript
- CSS-based responsive design and motion (no paid animation library)
- Grade R–7 learning paths: Maths, English and Science
- Mini activities with answer checking and locally saved star progress

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Current development scope

The initial learning-world experience includes grade selection, subject selection, interactive sample activities, answer feedback and a learner star counter. Secure learner PIN access, persistent cross-device progress, parent/educator dashboards, and the complete CAPS curriculum are planned next and are not yet enabled in this starter build.

Do not merge this branch into `main` until the Next.js preview has been reviewed and the existing access-key and learning records have a verified migration plan.
