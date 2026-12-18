# TankKit — A Calm Home Aquarium, Planned Properly

Fish do not need a bigger tank. They need the right one. TankKit is a
depth-layer planner for a home freshwater aquarium: size the glass, stock it
without crowding, and keep the water sweet — with every number explained in
plain words.

**Live:** https://abhiramunni.github.io/tankkit/

Free, no signup, no backend. Everything is saved only in your browser's
local storage, so your plan is still there when you are standing in the
aquarium shop.

## The depth layers

- **Surface · Size the glass** — length × width × height sliders (plus four
  common shop presets: Nano, Starter, Family, Showpiece). Outputs, each with
  its working shown: glass volume, usable water (~90% after substrate and
  decor), filled weight for stand-checking, heater watts (~1 W per litre,
  rounded up to a standard size), filter flow (~4× turnover per hour) and
  substrate kilos for a 5 cm bed.
- **Midwater · Stock it without crowding** — 12 popular species (neon tetra,
  guppy, platy, molly, zebra danio, cherry barb, bronze corydoras,
  otocinclus, cherry shrimp, betta, angelfish, goldfish) with adult size,
  minimum tank, temperature range, schooling minimum and temperament.
  A stocking ring uses the classic ~1 cm of slim adult fish per usable litre
  guide, with bulky/messy species counted heavier. Live warnings cover
  overstocking, tanks too small for the adult fish, schooling fish kept in
  ones and twos, temperature ranges that never overlap, two male bettas,
  angelfish with neon-sized tankmates, and goldfish mixed with tropicals.
  When the mix works, TankKit names the temperature sweet spot.
- **The current · Keep the water sweet** — weekly water-change planner sized
  to your stocking level (20–50%), with litres and conditioner estimate,
  last-change logging and a next-due countdown. A water-test log (pH,
  ammonia, nitrite, nitrate) gives a plain-language reading for every entry:
  stable, watch, or act now — and exactly what to do.
- **Feeding time · Feed less than you think** — meals per day, a weekly
  fasting day, pinch-per-meal guidance scaled to your fish count, and the
  two-minute rule.
- **Substrate · Setup checklist & budget** — 11-item checklist with rough
  Indian shop prices (full setup ₹13,750 at the listed estimates), tick what
  you own and watch the still-to-buy total fall. Copy your whole tank plan
  as text, remove the sample fish, or erase everything (two-tap confirm).
- **The deep end · Guides** — the nitrogen cycle in one breath, bringing new
  fish home, lighting, signs of unhappy fish, algae, and three honest
  questions to ask before buying.

## Design

Warm editorial palette (ivory paper, espresso ink, bronze/amber/terracotta
with a deep teal-green water accent — no flat violet/green/blue theme),
Fraunces + Inter, a full-screen cinematic bubble intro with staggered title
and tap-to-skip (quick version on return visits), a three-step onboarding
coach, AI-generated aquarium photography with slow Ken Burns drift, a canvas
bubble field over the hero, scroll-reveal depth layers, and a stocking ring
that changes colour as the tank fills. Reduced-motion preferences are
respected, controls are keyboard-focusable, and every screen carries
plain-language helpers.

## Sample data

TankKit opens with a 60×30×35 cm starter tank (~57 usable litres) holding
6 neon tetras, 3 guppies and 6 cherry shrimp — 38.4 cm of fish, about 68%
stocked, with a 22–27 °C temperature sweet spot — plus two sample water
tests and a water change logged five days ago. Remove the samples any time;
nothing here is uploaded anywhere.

## Tech

One self-contained `index.html` (plus two WebP photographs), vanilla JS,
localStorage only (`tankkit-v1`). No build step, no dependencies, no
tracking.

## QA

`qa-test.js` — 50 headless jsdom assertions covering the intro, seed maths
(63 L gross / 56.7 L usable / 38.4 cm / 67.7% stocked / 25% change = 14.2 L),
heater sizing, every warning type, presets, sliders, test readings, budget
totals (₹13,750 full / ₹7,450 still to buy with samples owned), feeding,
persistence, sample removal and two-tap erase. `node --check` clean, zero
uncaught JS errors, no emoji.

## Disclaimer

TankKit is a planning aid using common beginner guidelines, not veterinary
advice. A sick fish deserves a good local aquarium shop or an aquatic vet.
Prices are rough estimates; always follow the label on your own water
conditioner.


Built as one of three helpful web apps shipped on 2026-12-18.




## Screenshots

Open the live link — the hero is the screenshot that matters.


TankKit keeps every plan on your device — no account, no tracking, no uploads.
