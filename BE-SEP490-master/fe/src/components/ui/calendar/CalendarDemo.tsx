import { useState } from "react";
import { Calendar } from "./Calendar";
import { type DateRange } from "react-day-picker";

export function CalendarDemo() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [range, setRange] = useState<DateRange | undefined>();

  return (
    <>
      <Calendar
        mode="single"
        selected={selectedDate}
        onSelect={setSelectedDate}
      />

      <Calendar mode="range" selected={range} onSelect={setRange} />
    </>
  );
}
