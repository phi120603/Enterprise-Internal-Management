import { DayPicker, type DayPickerProps } from "react-day-picker";
import { vi } from "date-fns/locale";
import clsx from "clsx";
import "react-day-picker/style.css";
import styles from "./Calendar.module.css";
import { APP_CONFIG } from "@/data/config/app.config";

type CalendarProps = DayPickerProps & {
  className?: string;
};

export function Calendar({
  className,
  locale: _locale,
  ...props
}: CalendarProps) {
  const dayPickerLocale = APP_CONFIG.ui.date.forceVietnameseLocale ? vi : vi;

  return (
    <DayPicker
      className={clsx(styles.calendar, className)}
      weekStartsOn={APP_CONFIG.ui.date.weekStartsOn}
      locale={dayPickerLocale}
      {...props}
    />
  );
}
