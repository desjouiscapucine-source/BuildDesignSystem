# Hungry — Specification

> Written with the Design System Lead before building the screens, and updated after each iteration.
> Shown on the prototype's ticket in the Backlog (`/docs/#/backlog/<id>`).

Two iPhone screens in one clickable journey on a single phone (frame 375 × 812 px, the design system's mobile frame) to book a restaurant table in under 5 minutes, in French, for Camille (see the persona of the project `restaurant-booking-ios`). Warm playful style, with the design system colors. Restaurants are fictional.

## Components & content

**Brand**: the logo (a plate with a bite taken out of it and a kawaii face, then the word "Hungry" in brand brown) and the plate mascot with its cutlery (three states: neutral, happy, sorry, kawaii face) are drawn in `Mascot.tsx` with simple shapes; they are not design system components yet.

**Screen 1 — Restaurants** (title "Restaurants", subtitle "Réservez en moins de 5 minutes")
- Logo at the top (plate with a bite, then the word); it scrolls with the screen (the status bar and the home indicator of the phone stay).
- `TextInput` (search): "Rechercher un restaurant". From the first letter, a list of suggestions opens under the field: the name of the restaurant, with its cuisine and district in small; the search matches the name, the cuisine and the district. Tapping a suggestion fills the field with the name and filters the list and the map. Escape or leaving the field closes the list.
- `Select` "Quartier" and `Select` "Cuisine" (filters; "Tous…" by default).
- `Tabs` "Liste" / "Carte": the filters and the search apply to both views.
- List: one `Card` per restaurant with `Tag` (cuisine in brand tone, district, price) and a secondary `Button` "Réserver" (icon restaurant).
- Map: an illustrated map of Paris (SVG: the Seine, parks, streets, in design system colors) with one small plate pin per restaurant; touching a pin selects it (dark pin) and shows its `Card` under the map, with "Réserver". A restaurant found by the search is already selected on the map: the one chosen in the suggestions, or the only result; the map moves to show it above the sheet. Without selection: "Touchez une assiette pour voir le restaurant."
- Fictional restaurants: Chez Marcel, Trattoria Luna, Sakura Izakaya, Le Petit Zinc, Casa Mezze.
- Empty result: "Aucun restaurant ne correspond à votre recherche."

**Screen 2 — Restaurant detail** (title: the restaurant name, e.g. "Chez Marcel")
- `IconButton` back ("Revenir aux restaurants") and logo; at the top, above the title, a **photo of the dining room** (rounded, 7:5; from the Figma mockup, Chez Marcel only) — the other restaurants keep a yellow block with the logo mark in its place; `Tag`s (cuisine in brand tone, district, price).
- Rating line under the tags (star icon, score, number of reviews); description.
- Practical information, one line each with an icon: the **address**, a link (underlined, brand color, small arrow) that opens Apple Maps on that address in a new tab; the **opening hours**; the **nearest metro** with the badges of its lines (round badges in the official colors of Paris metro lines 1 and 11).
- "La carte": a section in a rounded box that opens and closes (open by default), with the menu in three groups (Entrées, Plats, Desserts: dish on the left, price on the right) and, under the dishes, a carousel of three illustrated dishes with captions and pagination dots (steak frites, poisson du jour, tarte Tatin).
- "Avis": two review boxes (first name on the left, score on the right, a sentence).
- Primary `Button` "Réserver une table" in a bar **fixed at the bottom of the screen** (white bar with a line above): the content scrolls under it, and the button opens the booking (first day, 20h00 chosen).
- Color: the rating is in a pill on the brand-subtle background with the brand text color (the pair of the brand `Tag`, 5.35:1); the rest of the screen stays neutral.
- Only Chez Marcel has a rating, a metro, a menu, a carousel and reviews: these blocks are left out for the other restaurants.
- Rating, reviews, address, opening hours, menu, prices and illustrations are invented (to be validated). The colors of the metro lines are data of the Paris metro (`data.ts`), not design system tokens (decided by the Design System Lead, 2026-12-06). Matches the Figma frame "Screen 1 — Restaurant detail".

**Screen 3 — Réservation** (title "Réservation", subtitle: restaurant name and district)
- `IconButton` back ("Revenir au restaurant", to the detail) and logo.
- "Jour" date picker (a field with the chosen day and a calendar icon; touching it opens the calendar of the device; from Tuesday 8 to Friday 11 December), all the time slots visible under "Heure", as `Button`s three per row (19h00 to 21h30, every 30 minutes; the chosen slot is a primary Button with the small logo (the bitten plate) before its time, the others secondary; 19h30 and 21h00 are full: disabled), `Select` "Personnes" (5 by default).
- `TextInput` "Prénom", "Nom" and "Téléphone" (required, error messages when empty).
- `Button` "Confirmer la réservation", in a bar fixed at the bottom of the screen (like "Réserver une table" on the detail): the form scrolls under it; the bar is gone once the booking is confirmed.
- Time slot no longer available (20h30 looks free and is taken at the confirmation, in the prototype): the sorry plate and a `Card` "Ce créneau n'est plus disponible"; choosing another time clears it.
- Confirmation: the happy plate and a `Card` "Votre table est réservée !" with the recap and a secondary `Button`.

## Missing components

Autocomplete (the suggestions under the search field are built in the prototype), map with zoom and pan (the illustrated map lives in the prototype, `Map.tsx`; it uses `ZoomControls`), date picker, number-of-people stepper, alert message, ChipGroup (filters as chips, B094): replaced for now with `Select`, `Card` and `Select`.

## Journey

One phone: screen 1 (restaurants) → "Réserver" on a restaurant (in the list, or on the map) → screen 2 (restaurant detail) → "Réserver une table" → screen 3 (booking, with the restaurant chosen) → confirmation → "Réserver un autre restaurant" → screen 1. The back arrow of screen 2 returns to screen 1, which keeps its search and filters.

## Acceptance criteria

- A user can book in under 5 minutes: choose a restaurant (search and filters), give day, time, people, name and phone, then see the confirmation.
- The unavailable time slot message appears and goes away when another time is chosen.
- The screens use design system components and tokens only (`npm run check:prototypes` passes).
- The Design System Lead validates the screens.
