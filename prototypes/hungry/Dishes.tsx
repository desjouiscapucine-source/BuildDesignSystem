// Flat illustrations of three dishes, for the carousel of the restaurant detail screen (B193).
// Colors come from CSS classes (see main.css), never from the SVG itself.
export type DishKey = "steak-frites" | "poisson" | "tatin";

function Plate() {
  return (
    <>
      <rect className="dish-bg" width="240" height="160" rx="16" />
      <circle className="dish-plate-rim" cx="120" cy="80" r="60" />
      <circle className="dish-plate-inner" cx="120" cy="80" r="47" />
    </>
  );
}

function SteakFrites() {
  return (
    <>
      <g transform="rotate(-8 108 84)">
        <path className="dish-steak" d="M82 84c0-14 12-24 28-24s30 8 30 22-12 24-30 24-28-8-28-22z" />
        <path className="dish-grill" d="M94 74l22 20M104 68l24 22M92 86l14 12" />
      </g>
      <g className="dish-fry">
        <rect x="140" y="60" width="7" height="34" rx="3" transform="rotate(14 143 77)" />
        <rect x="149" y="58" width="7" height="36" rx="3" transform="rotate(4 152 76)" />
        <rect x="158" y="62" width="7" height="32" rx="3" transform="rotate(-8 161 78)" />
        <rect x="132" y="66" width="7" height="30" rx="3" transform="rotate(24 135 81)" />
      </g>
    </>
  );
}

function Poisson() {
  return (
    <>
      <path className="dish-fish" d="M84 82c10-16 34-22 52-12 6 3 10 8 12 12-2 4-6 9-12 12-18 10-42 4-52-12z" />
      <path className="dish-fish" d="M148 82l16-14v28z" />
      <circle className="dish-eye" cx="102" cy="78" r="3.5" />
      <path className="dish-fish-line" d="M118 74c3 5 3 12 0 17M128 74c3 5 3 12 0 17" />
      <circle className="dish-lemon" cx="152" cy="106" r="11" />
      <path className="dish-lemon-line" d="M152 95v22M141 106h22" />
      <path className="dish-leaf" d="M82 108c8-4 14-2 18 4-8 4-14 2-18-4zM96 114c8-6 14-4 16 3-8 4-14 3-16-3z" />
    </>
  );
}

function Tatin() {
  return (
    <>
      <circle className="dish-tart" cx="112" cy="84" r="34" />
      <g className="dish-apple">
        <path d="M112 84l-4-26a28 28 0 0 1 24 8z" />
        <path d="M112 84l20-18a28 28 0 0 1 8 24z" />
        <path d="M112 84l28 6a28 28 0 0 1-18 24z" />
        <path d="M112 84l10 28a28 28 0 0 1-26 2z" />
        <path d="M112 84L90 108a28 28 0 0 1-12-24z" />
        <path d="M112 84L80 78a28 28 0 0 1 22-20z" />
      </g>
      <path className="dish-cream" d="M146 98c0-10 8-16 16-14 8 2 10 12 4 18-6 4-20 4-20-4z" />
    </>
  );
}

/** A dish on its plate, 240 × 160. Decorative: the caption under it names the dish. */
export function Dish({ dish }: { dish: DishKey }) {
  return (
    <svg className="dish" viewBox="0 0 240 160" aria-hidden="true">
      <Plate />
      {dish === "steak-frites" && <SteakFrites />}
      {dish === "poisson" && <Poisson />}
      {dish === "tatin" && <Tatin />}
    </svg>
  );
}
