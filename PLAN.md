# TankStarter plan (approved 2026-11-13)

## What the search results showed

Single-purpose aquarium calculators are a commodity. Searches for "aquarium stocking
calculator", "heater size calculator" and "water change calculator" return AqAdvisor
(the long-standing stocking tool, launched 2010), Tankarium, Guidarium, Aquifarm and a
large number of auto-generated junk pages. Another stand-alone calculator would be one
more in that pile.

What is missing is a tool that turns the answer into a complete, correctly sized
shopping list. That is also the version that earns.

## The idea: a tank builder

Name: **TankStarter**, at tankstarter.com (purchased 2026-11-13, DNS on Cloudflare).

The visitor picks a tank size and the fish they want. The site returns one "blueprint":

1. **Stocking check**: is the tank big enough, is it overstocked, do the fish get along,
   do schooling fish have a big enough group.
2. **Equipment sized to that tank**: heater wattage, filter flow rate, light, substrate
   amount, each with a "see options on Amazon" link.
3. **Starter kit**: water conditioner, test kit, thermometer, food suited to the fish.
4. **A shareable link** to the finished blueprint, for answering forum questions.

The result page is a shopping list, so the Amazon clicks come from the tool doing its
job, not from ads placed around it.

## Why this should convert better than WattSizer

- Items are $8-$60 and people buy several at once. WattSizer sells one $700 item.
- People setting up a tank are buying now. Blackout shoppers are mostly researching.
- Supplies get re-bought (food, conditioner, filter media, test kits).
- Any Amazon purchase within 24 hours of a click counts toward the 3-sale requirement.

## Pages

- **Home**: the builder itself, usable without scrolling on a phone.
- **Tank size guides** (about 8): 5, 10, 20, 29, 40, 55, 75 gallon and nano. "10 gallon
  tank setup" with a full sized equipment list and stocking ideas.
- **Fish pages** (start with about 30 popular freshwater species): minimum tank size,
  temperature, group size, tank mates, "how many can I keep in a 10/20/29 gallon".
- **Calculators**: tank volume, heater size, water change and conditioner dose. These
  exist elsewhere, so they are supporting pages, not the main bet.
- **How we calculate**: sources and limits, as on WattSizer.

Target: about 50-60 pages at launch, each written to be different, not template swaps.

## Design direction

- Light, clean and calm: white and pale blue-green, one accent colour, real spacing.
  Not the dark slate and amber look WattSizer has.
- Phone first. The builder is three taps: tank size, fish, result.
- The result reads like a printed checklist with a tick box per item and one clear
  Amazon button per row.
- No pop-ups, no fake urgency, no star ratings.

A visual mockup comes next, for approval before any build.

## Rules carried over from WattSizer

- No hardcoded prices, ratings, review counts, "best seller" or Prime claims.
- Fish data (sizes, temperatures, tank minimums) checked against published care
  sources and cited. No claims of hands-on testing.
- Tagged Amazon search links unless a product ID is confirmed.
- Only pages with real search demand go in the sitemap.
- Canonical tags, FAQ markup, share images and IndexNow from day one.

## Build order

1. Mockup of the builder and one result page (approval point).
2. Fish and equipment data, with sources.
3. Builder and result page.
4. Tank size guides and fish pages.
5. Calculators, methodology page, SEO plumbing.
6. Domain, Vercel, Search Console, Bing, IndexNow.

## Decisions made

1. **Name and domain:** TankStarter, tankstarter.com.
2. **Freshwater only at launch.**
3. **Amazon tracking ID:** still to do. Add a second tracking ID under the existing
   Associates account so each site's sales can be told apart.

## Honest expectations

Same physics as WattSizer: a new domain with no links takes months to rank. This plan
improves the odds per visitor (cheaper items, bigger baskets, buyers not researchers)
and gives better material for forum answers. It does not remove the need for those
answers.
