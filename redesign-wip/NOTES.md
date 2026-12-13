# Redesign work in progress (not live)

This branch is a starting point for the redesign. `main` and the live GitHub Pages site are unchanged.

- `template.html`: the current site's source template. Build `index.html` from it by replacing `/*DATA*/` with trips2.json, `/*PHOTOS*/` with photos.json and `/*DETAIL*/` with detail.json.
- `v4.css`: a draft design layer meant to be appended after the existing CSS. It hasn't been wired into the page or tested yet. It holds:
  - a full-bleed video hero with a countdown card in frosted glass
  - a pill-shaped search finder that overlaps the hero
  - animated stat counters
  - mood tiles with photos in a sideways-scrolling row
  - a sticky filter bar with chips
  - trip cards with a photo carousel, a save heart and a date chip
  - a featured-departure card with an animated timeline and seat bar
  - a TBA grid, a photo marquee, a FAQ accordion
  - the trip detail as a bottom sheet with a sticky price bar and pickup-point links
  - reveal-on-scroll, and a reduced-motion fallback
  Motion uses transform and opacity only, with no libraries.

Research takeaways from Baymard's tour-booking studies:
- show the price and key facts (duration, start time, pickup point, age limits) on listing cards
- put the trip search at the top of the home page
- offer filters specific to family trips (age, length, budget)
- show a map or links for the pickup points
- make it obvious which dates are open
