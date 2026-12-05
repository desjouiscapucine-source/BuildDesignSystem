# Hungry — Specification

> Written with the Design System Lead before building the screens, and updated after each iteration.
> Shown on the prototype's ticket in the Backlog (`/docs/#/backlog/<id>`).

Two iPhone screens (frame 375 × 812 px, the design system's mobile frame) to book a restaurant table in under 5 minutes, in French, for Camille (see the persona of the project `restaurant-booking-ios`). Warm playful style, with the design system colors. Restaurants are fictional.

## Components & content

**Brand**: the logo (a plate with a bite taken out of it and a kawaii face, then the word "Hungry" in brand brown) and the plate mascot with its cutlery (three states: neutral, happy, sorry, kawaii face) are drawn in `Mascot.tsx` with simple shapes; they are not design system components yet.

**Screen 1 — Restaurants** (title "Restaurants", subtitle "Réservez en moins de 5 minutes")
- Logo at the top (plate with a bite, then the word).
- `TextInput` (search): "Rechercher un restaurant".
- `Select` "Quartier" and `Select` "Cuisine" (filters; "Tous…" by default).
- `Tabs` "Liste" / "Carte": the filters and the search apply to both views.
- List: one `Card` per restaurant with `Tag` (cuisine in brand tone, district, price) and a secondary `Button` "Réserver" (icon restaurant).
- Map: an illustrated map of Paris (SVG: the Seine, parks, streets, in design system colors) with one small plate pin per restaurant; touching a pin selects it (dark pin) and shows its `Card` under the map, with "Réserver". Without selection: "Touchez une assiette pour voir le restaurant."
- Fictional restaurants: Chez Marcel, Trattoria Luna, Sakura Izakaya, Le Petit Zinc, Casa Mezze.
- Empty result: "Aucun restaurant ne correspond à votre recherche."

**Screen 2 — Réservation** (title "Réservation", subtitle: restaurant name and district)
- `IconButton` back ("Revenir aux restaurants") and logo.
- `Select` "Jour" (4 days, from Tuesday 8 December), `Select` "Heure" (19h30, 20h00, 20h30, 21h00), `Select` "Personnes" (5 by default).
- `TextInput` "Nom" and "Téléphone" (required, error messages when empty).
- `Button` "Confirmer la réservation".
- Time slot no longer available (20h30 in the prototype): the sorry plate and a `Card` "Ce créneau n'est plus disponible"; choosing another time clears it.
- Confirmation: the happy plate and a `Card` "Votre table est réservée !" with the recap and a secondary `Button`.

## Missing components

Map with zoom and pan (the illustrated map lives in the prototype, `Map.tsx`; it uses `ZoomControls`), date picker, number-of-people stepper, alert message, ChipGroup (filters as chips, B094): replaced for now with `Select`, `Card` and `Select`.

## Acceptance criteria

- A user can book in under 5 minutes: choose a restaurant (search and filters), give day, time, people, name and phone, then see the confirmation.
- The unavailable time slot message appears and goes away when another time is chosen.
- The screens use design system components and tokens only (`npm run check:prototypes` passes).
- The Design System Lead validates the screens.
