# TankStarter

Freshwater aquarium planner at tankstarter.com. Pick a tank size and fish; the site checks
stocking and compatibility and returns a shopping list sized for that tank, with tagged
Amazon search links.

- `src/data/species.ts` - fish, shrimp and snail data
- `src/data/tanks.ts` - standard tank sizes and stocking ideas
- `src/lib/stocking.ts` - stocking level and compatibility rules
- `src/lib/equipment.ts` - heater, filter and substrate sizing
- `PLAN.md` - the approved plan; `mockup/` - the approved design mockup

Run `npm run dev` to develop, `npm run build` to build, and `npm run indexnow` after a
deploy to notify Bing.

Rules: no hardcoded prices, ratings or "best seller" claims; all figures are estimates
from published care guidelines.
