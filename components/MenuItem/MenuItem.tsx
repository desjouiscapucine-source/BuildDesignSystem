import type { ButtonHTMLAttributes, MouseEvent } from "react";
import "./MenuItem.css";

export interface MenuItemProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "disabled"> {
  /** The icon above the label: a Material Symbols name (e.g. "mail"), decorative. Required. */
  icon: string;
  /** The label: sentence case, no punctuation, 20 characters maximum. */
  children: string;
  /** The action is shown but cannot be activated (to avoid: prefer hiding the tile). */
  disabled?: boolean;
}

/**
 * One tile of the Menu: an icon above a label. Runs an action when activated.
 * The arrow keys, the focus order and Escape are handled by the Menu.
 * A disabled tile stays focusable and announced (`aria-disabled`), and does nothing.
 */
export function MenuItem({ icon, disabled = false, className, onClick, children, ...rest }: MenuItemProps) {
  const classes = ["ds-menu-item", className].filter(Boolean).join(" ");
  return (
    <button
      type="button"
      className={classes}
      aria-disabled={disabled || undefined}
      title={children}
      onClick={(event: MouseEvent<HTMLButtonElement>) => {
        // A disabled tile does nothing.
        if (disabled) return;
        onClick?.(event);
      }}
      {...rest}
    >
      <span className="ds-icon ds-menu-item-icon" aria-hidden="true">
        {icon}
      </span>
      <span className="ds-menu-item-label">{children}</span>
    </button>
  );
}
