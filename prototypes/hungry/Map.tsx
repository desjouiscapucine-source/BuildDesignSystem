// An illustrated map of Paris (simplified, fictional pins): zoom and pan, place names, plate pins and a sheet at the
// bottom for the selected restaurant. Drawn with simple shapes and the design system colors.
// Not a design system component yet (missing component "Map", B190).
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ZoomControls } from "@ds/components";
import type { Restaurant } from "./data";

const W = 340;
const H = 360;
const MIN_ZOOM = 100;
const MAX_ZOOM = 300;

interface MapProps {
  restaurants: Restaurant[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  /** The sheet over the bottom of the map (the selected restaurant), or the hint when nothing is selected. */
  children?: ReactNode;
}

const places = [
  { name: "Montmartre", x: 118, y: 28 },
  { name: "Opéra", x: 128, y: 126 },
  { name: "Canal Saint-Martin", x: 232, y: 74 },
  { name: "Marais", x: 212, y: 163 },
  { name: "Bastille", x: 238, y: 216 },
];

export function ParisMap({ restaurants, selectedId, onSelect, children }: MapProps) {
  const [zoom, setZoom] = useState(MIN_ZOOM);
  const [center, setCenter] = useState({ x: W / 2, y: H / 2 });
  const drag = useRef<{ px: number; py: number; moved: boolean } | null>(null);
  const svg = useRef<SVGSVGElement>(null);

  const w = (W * MIN_ZOOM) / zoom;
  const h = (H * MIN_ZOOM) / zoom;
  const clamp = (v: number, size: number, total: number) => Math.min(Math.max(v, size / 2), total - size / 2);
  const cx = clamp(center.x, w, W);
  const cy = clamp(center.y, h, H);

  const changeZoom = (value: number) => setZoom(Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, value)));

  const onPointerDown = (event: React.PointerEvent<SVGSVGElement>) => {
    drag.current = { px: event.clientX, py: event.clientY, moved: false };
  };
  const onPointerMove = (event: React.PointerEvent<SVGSVGElement>) => {
    const d = drag.current;
    const box = svg.current?.getBoundingClientRect();
    if (!d || !box) return;
    const dx = event.clientX - d.px;
    const dy = event.clientY - d.py;
    if (!d.moved && Math.hypot(dx, dy) < 4) return;
    d.moved = true;
    d.px = event.clientX;
    d.py = event.clientY;
    setCenter({ x: cx - (dx * w) / box.width, y: cy - (dy * h) / box.height });
  };
  const onPointerUp = () => {
    // The click that ends a drag must not select a pin.
    setTimeout(() => {
      drag.current = null;
    }, 0);
  };
  const select = (id: string) => {
    if (!drag.current?.moved) onSelect(id);
  };
  // A selected restaurant (tapped on the map, or found by the search) is kept above the sheet: in the upper part of the map.
  useEffect(() => {
    const r = restaurants.find((p) => p.id === selectedId);
    if (r) setCenter({ x: r.x, y: r.y + h * 0.22 });
  }, [selectedId]);
  const selected = restaurants.find((r) => r.id === selectedId);

  return (
    <div className="hungry-map-view">
      <svg
        ref={svg}
        className="hungry-map"
        viewBox={`${cx - w / 2} ${cy - h / 2} ${w} ${h}`}
        role="group"
        aria-label="Carte des restaurants"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        <rect className="hungry-map-land" x="0" y="0" width={W} height={H} />
        {/* parks */}
        <ellipse className="hungry-map-park" cx="60" cy="90" rx="42" ry="30" />
        <ellipse className="hungry-map-park" cx="290" cy="300" rx="40" ry="28" />
        <ellipse className="hungry-map-park" cx="80" cy="310" rx="46" ry="26" />
        {/* streets */}
        <path className="hungry-map-road" d="M0 120 L340 150" />
        <path className="hungry-map-road" d="M150 0 L190 230" />
        <path className="hungry-map-road" d="M0 40 L340 70" />
        <path className="hungry-map-road" d="M260 0 L250 360" />
        <path className="hungry-map-road" d="M60 0 L110 360" />
        {/* the river */}
        <path className="hungry-map-river" d="M0 215 C70 170 130 225 195 255 S300 305 340 270" />
        {/* place names */}
        <text className="hungry-map-river-name" x="58" y="212" textAnchor="middle">
          La Seine
        </text>
        {places.filter((p) => p.name !== selected?.district).map((p) => (
          <text key={p.name} className="hungry-map-place" x={p.x} y={p.y} textAnchor="middle">
            {p.name}
          </text>
        ))}
        {/* pins: a small plate per restaurant; the selected one smiles and shows its name */}
        {restaurants.map((r) => {
          const isSelected = r.id === selectedId;
          return (
            <g
              key={r.id}
              className={isSelected ? "hungry-pin hungry-pin--selected" : "hungry-pin"}
              transform={`translate(${r.x} ${r.y})`}
              role="button"
              tabIndex={0}
              aria-label={`${r.name}, ${r.district}`}
              aria-pressed={isSelected}
              onClick={() => select(r.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  select(r.id);
                }
              }}
            >
              <circle className="hungry-pin-rim" r={isSelected ? 20 : 15} />
              <circle className="hungry-pin-plate" r={isSelected ? 13 : 9} />
              {isSelected && (
                <g className="hungry-pin-face">
                  <ellipse cx="-4.5" cy="-3" rx="2" ry="2.8" />
                  <ellipse cx="4.5" cy="-3" rx="2" ry="2.8" />
                  <circle className="hungry-pin-light" cx="-3.9" cy="-4.2" r="0.8" />
                  <circle className="hungry-pin-light" cx="5.1" cy="-4.2" r="0.8" />
                  <path d="M-2.5 3 Q-1.2 5.6 0 3 Q1.2 5.6 2.5 3" />
                </g>
              )}
            </g>
          );
        })}
        {selected && (
          <g
            className="hungry-pin-bubble"
            transform={`translate(${selected.x} ${selected.y < 110 ? selected.y + 36 : selected.y - 34})`}
            aria-hidden="true"
          >
            <rect x={-(selected.name.length * 3.4 + 10)} y="-11" width={selected.name.length * 6.8 + 20} height="22" rx="11" />
            <text textAnchor="middle" y="4">
              {selected.name}
            </text>
          </g>
        )}
      </svg>
      <ZoomControls
        className="hungry-map-zoom"
        zoom={zoom}
        onZoomChange={changeZoom}
        onFit={() => {
          setZoom(MIN_ZOOM);
          setCenter({ x: W / 2, y: H / 2 });
        }}
      />
      {children && <div className="hungry-map-sheet">{children}</div>}
    </div>
  );
}
