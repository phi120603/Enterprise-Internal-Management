import { useDropdownContext } from "./DropdownContext";
import styles from "./Dropdown.module.css";
import clsx from "clsx";
import { createPortal } from "react-dom";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

export const DROPDOWN_ALIGN = {
  start: "start",
  end: "end",
  center: "center",
} as const;

export type DropdownAlign =
  (typeof DROPDOWN_ALIGN)[keyof typeof DROPDOWN_ALIGN];

export type DropdownContentProps = {
  children: React.ReactNode;
  className?: string;
  align?: DropdownAlign;
  portal?: boolean;
};

export function DropdownContent({
  children,
  className,
  align = DROPDOWN_ALIGN.start,
  portal = false,
}: DropdownContentProps) {
  const { open, rootRef } = useDropdownContext();
  const [coords, setCoords] = useState<{ top: number; left: number } | null>(
    null,
  );
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!portal || !open || !rootRef.current) return;

    const rect = rootRef.current.getBoundingClientRect();

    let left = rect.left;
    if (align === DROPDOWN_ALIGN.end) {
      left = rect.right;
    } else if (align === DROPDOWN_ALIGN.center) {
      left = rect.left + rect.width / 2;
    }

    setCoords({ top: rect.bottom, left });
  }, [open, portal, rootRef, align]);

  // Prevent the click-outside handler in DropdownRoot from closing the portal
  // content when the user clicks inside it (portal renders outside rootRef).
  useEffect(() => {
    if (!portal || !open || !contentRef.current) return;

    const el = contentRef.current;
    function stopPropagation(e: MouseEvent) {
      e.stopPropagation();
    }
    el.addEventListener("mousedown", stopPropagation);
    return () => el.removeEventListener("mousedown", stopPropagation);
  }, [portal, open, coords]);

  // Clamp non-portal content to stay within the viewport horizontally.
  useLayoutEffect(() => {
    if (portal || !open || !contentRef.current) return;

    const el = contentRef.current;
    el.style.removeProperty("--_clamp-offset");

    const rect = el.getBoundingClientRect();
    const margin = 8;

    if (rect.left < margin) {
      el.style.setProperty("--_clamp-offset", `${margin - rect.left}px`);
    } else if (rect.right > window.innerWidth - margin) {
      el.style.setProperty(
        "--_clamp-offset",
        `-${rect.right - (window.innerWidth - margin)}px`,
      );
    }
  }, [open, portal]);

  if (!open) return null;

  if (portal) {
    if (!coords) return null;

    const portalStyle: React.CSSProperties = {
      position: "fixed",
      top: coords.top,
      left: coords.left,
      ...(align === DROPDOWN_ALIGN.end
        ? { transform: "translateX(-100%)", transformOrigin: "top right" }
        : {}),
      ...(align === DROPDOWN_ALIGN.center
        ? { transform: "translateX(-50%)", transformOrigin: "top center" }
        : {}),
    };

    return createPortal(
      <div
        ref={contentRef}
        style={portalStyle}
        className={clsx(styles.content, styles.contentPortal, className)}
        data-align={align}
      >
        {children}
      </div>,
      document.body,
    );
  }

  return (
    <div
      ref={contentRef}
      className={clsx(styles.content, className)}
      data-align={align}
    >
      {children}
    </div>
  );
}
