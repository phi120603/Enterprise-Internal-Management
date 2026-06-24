import clsx from "clsx";
import { useEffect, useRef } from "react";

import { Calendar } from "../../ui/calendar";
import { ArrowToggleIcon } from "../../ui/icon";
import { Dropdown } from "../dropdown";
import { Button, BUTTON_VARIANTS } from "../button";

import styles from "./DatePicker.module.css";
import { formatDateVN } from "@/utils";
import { useToggle } from "@/hooks/core";
import { type ControlledProps } from "@/types";

type SingleDatePickerProps = ControlledProps<Date | undefined> & {
  placeholder?: string;
  className?: string;
  portal?: boolean;
  allowViewportExpand?: boolean;
};

export function SingleDatePicker({
  value,
  onChange,
  placeholder = "Select date",
  className,
  portal = true,
  allowViewportExpand = false,
}: SingleDatePickerProps) {
  const { value: open, setValue: setOpen } = useToggle(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  function handleSelect(date?: Date) {
    onChange?.(date);
  }

  useEffect(() => {
    if (!allowViewportExpand || !open || !wrapperRef.current) return;

    const viewport = wrapperRef.current.closest(
      "[data-dropdown-scroll-viewport]",
    ) as HTMLElement | null;

    if (!viewport) return;

    const prevMaxHeight = viewport.style.maxHeight;
    const prevOverflowY = viewport.style.overflowY;
    const prevOverflowX = viewport.style.overflowX;
    const prevPaddingRight = viewport.style.paddingRight;

    viewport.style.maxHeight = "none";
    viewport.style.overflowY = "visible";
    viewport.style.overflowX = "visible";
    viewport.style.paddingRight = "0";

    return () => {
      viewport.style.maxHeight = prevMaxHeight;
      viewport.style.overflowY = prevOverflowY;
      viewport.style.overflowX = prevOverflowX;
      viewport.style.paddingRight = prevPaddingRight;
    };
  }, [allowViewportExpand, open]);

  return (
    <div ref={wrapperRef} className={styles.wrapper}>
      <Dropdown
        open={open}
        onOpenChange={setOpen}
        className={clsx(styles.root, className)}
      >
        <Dropdown.Trigger asChild>
          {({ open }) => (
            <Button
              variant={BUTTON_VARIANTS.ghost}
              className={clsx(styles.trigger)}
            >
              {value ? (
                formatDateVN(value)
              ) : (
                <span className={styles.placeholder}>{placeholder}</span>
              )}
              <ArrowToggleIcon open={open} className={styles.arrow} />
            </Button>
          )}
        </Dropdown.Trigger>

        <Dropdown.Content className={styles.dropdown} portal={portal}>
          <Calendar mode="single" selected={value} onSelect={handleSelect} />
        </Dropdown.Content>
      </Dropdown>
    </div>
  );
}
