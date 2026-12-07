import { useEffect, useId, useLayoutEffect, useRef, useState, type HTMLAttributes, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { IconButton } from "../IconButton/IconButton";
import "./Menu.css";

/** Which edge of the panel lines up with the trigger (spec: `align`). */
export type MenuAlign = "right" | "left";

export interface MenuProps extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "title"> {
  /** The icon of the trigger: a Material Symbols name (e.g. "apps"), decorative. */
  icon: string;
  /** The accessible name of the trigger: starts with a verb (e.g. "Open workspace"). */
  label: string;
  /** Optional title above the grid: sentence case, no punctuation, 30 characters maximum. */
  title?: string;
  /** Which edge of the panel lines up with the trigger. Default: "right". */
  align?: MenuAlign;
  /** Opens the panel at the first render (used by the documentation examples). Default: false. */
  defaultOpen?: boolean;
  /** The tiles: 2 to 9 MenuItem, grouped by 3. */
  children: ReactNode;
}

const COLUMNS = 3;

/**
 * A panel with a grid of MenuItem tiles, opened by an IconButton.
 * Opening moves the focus to the first tile; the arrow keys move between the tiles (no loop);
 * Escape, a click outside or the activation of a tile closes the panel and the focus goes back
 * to the trigger; Tab closes it and moves on.
 */
export function Menu({ icon, label, title, align = "right", defaultOpen = false, className, children, ...rest }: MenuProps) {
  const [open, setOpen] = useState(defaultOpen);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const initialFocus = useRef(!defaultOpen);
  const panelId = useId();
  const titleId = useId();
  const classes = ["ds-menu", className].filter(Boolean).join(" ");

  const getTrigger = () => rootRef.current?.querySelector<HTMLButtonElement>(".ds-menu-trigger .ds-icon-button");
  const getTiles = () => Array.from(panelRef.current?.querySelectorAll<HTMLButtonElement>(".ds-menu-item") ?? []);

  // Opening by the user: the focus goes to the first tile.
  useEffect(() => {
    if (open && initialFocus.current) getTiles()[0]?.focus();
    initialFocus.current = true;
  }, [open]);

  // A click outside the panel and its trigger closes it.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: globalThis.MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  // Below tablet (--breakpoint-tablet, 768px) the panel slides along its trigger to stay inside the screen,
  // with a --space-8 margin on each side (the width is limited in the CSS).
  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!open || !panel) return;
    const fit = () => {
      panel.style.removeProperty("--ds-menu-shift");
      if (window.matchMedia("(min-width: 768px)").matches) return;
      const margin = parseFloat(getComputedStyle(panel).getPropertyValue("--space-8"));
      const rect = panel.getBoundingClientRect();
      const viewport = document.documentElement.clientWidth;
      let shift = 0;
      if (rect.left < margin) shift = margin - rect.left;
      else if (rect.right > viewport - margin) shift = viewport - margin - rect.right;
      if (shift !== 0) panel.style.setProperty("--ds-menu-shift", `${shift}px`);
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [open, align]);

  const closeAndReturn = () => {
    setOpen(false);
    getTrigger()?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!open) return;
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      closeAndReturn();
      return;
    }
    if (event.key === "Tab") {
      // Close and move on: the focus leaves from the trigger, so Tab goes to the next element of the page.
      setOpen(false);
      getTrigger()?.focus();
      return;
    }
    const tiles = getTiles();
    const index = tiles.indexOf(document.activeElement as HTMLButtonElement);
    if (index === -1) return;
    const column = index % COLUMNS;
    let next = -1;
    if (event.key === "ArrowRight" && column < COLUMNS - 1) next = index + 1;
    else if (event.key === "ArrowLeft" && column > 0) next = index - 1;
    else if (event.key === "ArrowDown") next = index + COLUMNS;
    else if (event.key === "ArrowUp") next = index - COLUMNS;
    else if (!event.key.startsWith("Arrow")) return;
    event.preventDefault();
    // Stops at the edges of the grid: no loop.
    if (next >= 0 && next < tiles.length) tiles[next].focus();
  };

  // The activation of an enabled tile closes the panel.
  const onPanelClick = (event: MouseEvent<HTMLDivElement>) => {
    const tile = (event.target as HTMLElement).closest<HTMLButtonElement>(".ds-menu-item");
    if (tile && tile.getAttribute("aria-disabled") !== "true") closeAndReturn();
  };

  return (
    <div ref={rootRef} className={classes} onKeyDown={onKeyDown} {...rest}>
      <span className="ds-menu-trigger">
        <IconButton
          variant="secondary"
          icon={icon}
          label={label}
          aria-expanded={open}
          aria-controls={open ? panelId : undefined}
          onClick={() => setOpen((value) => !value)}
        />
      </span>
      {open && (
        <div
          ref={panelRef}
          id={panelId}
          role="group"
          aria-labelledby={title ? titleId : undefined}
          aria-label={title ? undefined : label}
          className={`ds-menu-panel ds-menu-panel--${align}`}
          onClick={onPanelClick}
        >
          {title && (
            <p id={titleId} className="ds-menu-title">
              {title}
            </p>
          )}
          <div className="ds-menu-grid">{children}</div>
        </div>
      )}
    </div>
  );
}
