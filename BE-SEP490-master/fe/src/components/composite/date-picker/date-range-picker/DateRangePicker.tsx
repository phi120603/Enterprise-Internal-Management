import clsx from "clsx";
import { useEffect, useRef } from "react";
import { type DateRange } from "react-day-picker";

import { Calendar } from "../../../ui/calendar";
import { ArrowToggleIcon } from "../../../ui/icon";
import { Dropdown } from "../../dropdown";
import { Button, BUTTON_VARIANTS } from "../../button";

import styles from "../DatePicker.module.css";
import { formatDateRangeVN } from "@/utils";
import { useToggle } from "@/hooks/core";
import { type ControlledProps } from "@/types";

type DateRangePickerProps = ControlledProps<DateRange | undefined> & {
  placeholder?: string;
  className?: string;
  portal?: boolean;
  allowViewportExpand?: boolean;
};

export function DateRangePicker({
  value,
  onChange,
  placeholder = "Select date range",
  className,
  portal = true,
  allowViewportExpand = false,
}: DateRangePickerProps) {
  const { value: open, setValue: setOpen } = useToggle(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  function handleSelect(range?: DateRange) {
    if (!range) return;

    if (range.from && range.to && range.from > range.to) {
      onChange?.({ from: range.to, to: range.from });
      return;
    }

    onChange?.(range);
  }

  function renderLabel() {
    if (!value?.from) {
      return <span className={styles.placeholder}>{placeholder}</span>;
    }

    if (!value.to) {
      return formatDateRangeVN(value);
    }

    return formatDateRangeVN(value);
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
              {renderLabel()}
              <ArrowToggleIcon open={open} className={styles.arrow} />
            </Button>
          )}
        </Dropdown.Trigger>

        <Dropdown.Content className={styles.dropdown} portal={portal}>
          <Calendar
            mode="range"
            selected={value}
            onSelect={handleSelect}
            numberOfMonths={2}
          />
        </Dropdown.Content>
      </Dropdown>
    </div>
  );
}
