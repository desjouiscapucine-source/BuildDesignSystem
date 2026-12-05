// The Hungry logo (a plate with a bite, then the word) and the plate mascot, drawn with simple shapes.
// Colors come from CSS classes (design tokens only), see main.css.
import { useId } from "react";

/** The mark of the logo: a plate with a bite taken out of it and a kawaii face. */
export function PlateMark({ className }: { className?: string }) {
  const maskId = useId();
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <mask id={maskId}>
          <rect x="-4" y="-4" width="72" height="72" fill="white" />
          <circle cx="52" cy="10" r="13" fill="black" />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <circle className="hungry-plate-rim hungry-plate-rim--flat" cx="32" cy="32" r="30" />
        <circle className="hungry-plate-inner" cx="32" cy="32" r="22" />
      </g>
      <g className="hungry-face">
        <ellipse className="hungry-face-fill" cx="25.5" cy="31" rx="3" ry="4.2" />
        <ellipse className="hungry-face-fill" cx="38.5" cy="31" rx="3" ry="4.2" />
        <circle className="hungry-face-light" cx="26.3" cy="29.2" r="1.2" />
        <circle className="hungry-face-light" cx="39.3" cy="29.2" r="1.2" />
        <path d="M29 38 Q30.5 41.5 32 38 Q33.5 41.5 35 38" />
      </g>
    </svg>
  );
}

/** The logo: the mark, then the word "Hungry". */
export function HungryLogo() {
  return (
    <span className="hungry-logo" role="img" aria-label="Hungry">
      <PlateMark className="hungry-logo-plate" />
      <span className="ds-text-heading-1 hungry-logo-word" aria-hidden="true">
        Hungry
      </span>
    </span>
  );
}

export type PlateState = "neutral" | "happy" | "sorry";

/** The plate mascot with its cutlery, in three states. */
export function Plate({ state }: { state: PlateState }) {
  return (
    <svg className="hungry-plate" viewBox="0 0 240 160" role="img" aria-label={`Hungry, l'assiette — ${state}`}>
      <g className="hungry-brand">
        <rect x="8" y="32" width="5" height="32" rx="2.5" />
        <rect x="18" y="32" width="5" height="32" rx="2.5" />
        <rect x="28" y="32" width="5" height="32" rx="2.5" />
        <rect x="8" y="58" width="25" height="8" rx="4" />
        <rect x="16.5" y="64" width="8" height="66" rx="4" />
        <rect x="212" y="32" width="14" height="72" rx="7" />
        <rect x="215" y="98" width="8" height="32" rx="4" />
      </g>
      <circle className="hungry-plate-rim" cx="120" cy="80" r="79" />
      <circle className="hungry-plate-inner" cx="120" cy="80" r="58" />
      <g className="hungry-face">
        {state === "happy" ? (
          <>
            <path d="M92 76 Q100 64 108 76" />
            <path d="M132 76 Q140 64 148 76" />
            <path className="hungry-face-fill" d="M112 96 Q120 114 128 96 Z" />
          </>
        ) : (
          <>
            <ellipse className="hungry-face-fill" cx="97" cy="78" rx="7.5" ry={state === "sorry" ? 12 : 10.5} />
            <ellipse className="hungry-face-fill" cx="143" cy="78" rx="7.5" ry={state === "sorry" ? 12 : 10.5} />
            <circle className="hungry-face-light" cx="99" cy="73" r="3" />
            <circle className="hungry-face-light" cx="145" cy="73" r="3" />
            {state === "sorry" ? (
              <>
                <circle className="hungry-face-light" cx="95" cy="83" r="1.6" />
                <circle className="hungry-face-light" cx="141" cy="83" r="1.6" />
                <path d="M113 106 Q120 100 127 106" />
              </>
            ) : (
              <path d="M111 98 Q114 106 117 98 Q120 106 123 98" />
            )}
          </>
        )}
      </g>
    </svg>
  );
}
