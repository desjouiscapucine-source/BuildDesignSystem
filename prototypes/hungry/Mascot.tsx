// The Hungry logo (a plate with a bite, then the word) and the plate mascot, drawn with simple shapes.
// Colors come from CSS classes (design tokens only), see main.css.
import { useId } from "react";

const RIM = "M32 0C35.5889 0 39.0398 0.591 42.2607 1.68066C40.6382 3.90172 39.6797 6.63934 39.6797 9.60059C39.6799 17.0231 45.6976 23.04 53.1201 23.04C56.3643 23.04 59.3389 21.8894 61.6611 19.9756C63.1677 23.6882 64 27.7467 64 32C64 49.6731 49.6731 64 32 64C14.3269 64 0 49.6731 0 32C8.43977e-05 14.327 14.3269 0 32 0Z";
const INNER = "M32.0001 8.95996C34.6992 8.95997 37.2895 9.42551 39.6964 10.2783C40.0496 17.3859 45.9249 23.04 53.1202 23.04C53.1573 23.04 53.1944 23.0384 53.2315 23.0381C54.3958 25.7929 55.0401 28.8212 55.0401 32C55.0401 44.7246 44.7247 55.04 32.0001 55.04C19.2754 55.04 8.96002 44.7246 8.96002 32C8.96011 19.2754 19.2755 8.95996 32.0001 8.95996Z";
const WORD = "M104.16 15.3042V49.0002H95.952V35.1282H83.184V49.0002H74.976V15.3042H83.184V28.5042H95.952V15.3042H104.16ZM136.533 22.2162V49.0002H128.325V45.3522C127.493 46.5362 126.357 47.4962 124.917 48.2322C123.509 48.9362 121.941 49.2882 120.213 49.2882C118.165 49.2882 116.357 48.8402 114.789 47.9442C113.221 47.0162 112.005 45.6882 111.141 43.9602C110.277 42.2322 109.845 40.2002 109.845 37.8642V22.2162H118.005V36.7602C118.005 38.5522 118.469 39.9442 119.397 40.9362C120.325 41.9282 121.573 42.4242 123.141 42.4242C124.741 42.4242 126.005 41.9282 126.933 40.9362C127.861 39.9442 128.325 38.5522 128.325 36.7602V22.2162H136.533ZM158.749 21.9282C161.885 21.9282 164.381 22.9522 166.237 25.0002C168.125 27.0162 169.069 29.8002 169.069 33.3522V49.0002H160.909V34.4562C160.909 32.6642 160.445 31.2722 159.517 30.2802C158.589 29.2882 157.341 28.7922 155.773 28.7922C154.205 28.7922 152.957 29.2882 152.029 30.2802C151.101 31.2722 150.637 32.6642 150.637 34.4562V49.0002H142.429V22.2162H150.637V25.7682C151.469 24.5842 152.589 23.6562 153.997 22.9842C155.405 22.2802 156.989 21.9282 158.749 21.9282ZM184.949 21.8322C186.837 21.8322 188.485 22.2162 189.893 22.9842C191.333 23.7522 192.437 24.7602 193.205 26.0082V22.2162H201.413V48.9522C201.413 51.4162 200.917 53.6402 199.925 55.6242C198.965 57.6402 197.477 59.2402 195.461 60.4242C193.477 61.6082 190.997 62.2002 188.021 62.2002C184.053 62.2002 180.837 61.2562 178.373 59.3682C175.909 57.5122 174.501 54.9842 174.149 51.7842H182.261C182.517 52.8082 183.125 53.6082 184.085 54.1842C185.045 54.7922 186.229 55.0962 187.637 55.0962C189.333 55.0962 190.677 54.6002 191.669 53.6082C192.693 52.6482 193.205 51.0962 193.205 48.9522V45.1602C192.405 46.4082 191.301 47.4322 189.893 48.2322C188.485 49.0002 186.837 49.3842 184.949 49.3842C182.741 49.3842 180.741 48.8242 178.949 47.7042C177.157 46.5522 175.733 44.9362 174.677 42.8562C173.653 40.7442 173.141 38.3122 173.141 35.5602C173.141 32.8082 173.653 30.3922 174.677 28.3122C175.733 26.2322 177.157 24.6322 178.949 23.5122C180.741 22.3922 182.741 21.8322 184.949 21.8322ZM193.205 35.6082C193.205 33.5602 192.629 31.9442 191.477 30.7602C190.357 29.5762 188.981 28.9842 187.349 28.9842C185.717 28.9842 184.325 29.5762 183.173 30.7602C182.053 31.9122 181.493 33.5122 181.493 35.5602C181.493 37.6082 182.053 39.2402 183.173 40.4562C184.325 41.6402 185.717 42.2322 187.349 42.2322C188.981 42.2322 190.357 41.6402 191.477 40.4562C192.629 39.2722 193.205 37.6562 193.205 35.6082ZM215.559 26.6802C216.519 25.2082 217.719 24.0562 219.159 23.2242C220.599 22.3602 222.199 21.9282 223.959 21.9282V30.6162H221.703C219.655 30.6162 218.119 31.0642 217.095 31.9602C216.071 32.8242 215.559 34.3602 215.559 36.5682V49.0002H207.351V22.2162H215.559V26.6802ZM255.242 22.2162L238.442 61.7202H229.61L235.754 48.0882L224.858 22.2162H234.026L240.218 38.9682L246.362 22.2162H255.242Z";

/** The mark of the logo, in a 64 x 64 box: a plate with a bite taken out of it and a kawaii face. Strokes stay inside the shapes (masks). */
function MarkShapes() {
  const rimMask = useId();
  const innerMask = useId();
  return (
    <>
      <mask id={rimMask}>
        <path d={RIM} fill="white" />
      </mask>
      <mask id={innerMask}>
        <path d={INNER} fill="white" />
      </mask>
      <path className="hungry-mark-rim" d={RIM} mask={`url(#${rimMask})`} />
      <path className="hungry-mark-inner" d={INNER} mask={`url(#${innerMask})`} />
      <ellipse className="hungry-mark-eye" cx="20.48" cy="30.0802" rx="3.04" ry="4.16" />
      <circle className="hungry-mark-light" cx="21.5744" cy="28.2499" r="1.1552" />
      <ellipse className="hungry-mark-eye" cx="43.52" cy="30.0802" rx="3.04" ry="4.16" />
      <circle className="hungry-mark-light" cx="44.6144" cy="28.2499" r="1.1552" />
      <path className="hungry-mark-mouth" strokeWidth="1.5" d="M27.52 36.7202C28.416 41.2002 31.104 41.2002 32 36.7202C32.896 41.2002 35.584 41.2002 36.48 36.7202" />
    </>
  );
}

/** The mark of the logo alone (time slots, detail screen). */
export function PlateMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <MarkShapes />
    </svg>
  );
}

/** The logo: the mark, then the word "Hungry" (drawn as a shape), as designed in Figma. */
export function HungryLogo() {
  return (
    <svg className="hungry-logo" viewBox="0 0 256 64" role="img" aria-label="Hungry">
      <MarkShapes />
      <path className="hungry-logo-word" d={WORD} />
    </svg>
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
