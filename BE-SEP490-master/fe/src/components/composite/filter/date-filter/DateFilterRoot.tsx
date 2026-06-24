import {
  useState,
  useImperativeHandle,
  useRef,
  forwardRef,
  useEffect,
} from "react";
import { type DateRange } from "react-day-picker";
import { type DatePresetValue } from "../../date-picker";
import {
  type DateFilterType,
  DATE_FILTER_TYPES,
  DateFilterContext,
} from "./DateFilterContext";
import { type FilterComponentProps } from "../FilterComponentProps";
import { getFirstFocusable } from "@/utils";
import { type ComponentHandle } from "@/types";
import { useFilterItemRowContext } from "../FilterItemRowContext";

type DateFilterRootProps = FilterComponentProps<DateRange | undefined> & {
  children: React.ReactNode;
};

const DEFAULT_FILTER_TYPE: DateFilterType = DATE_FILTER_TYPES.single;

export const DateFilterRoot = forwardRef<ComponentHandle, DateFilterRootProps>(
  function DateFilterRoot({ children, value, onChange }, ref) {
    const containerRef = useRef<HTMLDivElement>(null);
    const context = useFilterItemRowContext();

    const handle: ComponentHandle = {
      focus: () => getFirstFocusable(containerRef.current)?.focus(),
      click: () => getFirstFocusable(containerRef.current)?.click(),
    };

    useImperativeHandle(ref, () => handle);

    useEffect(() => {
      context?.register(handle);
    }, [context]);

    const [type, setType] = useState<DateFilterType>(() => {
      if (
        value?.from &&
        value?.to &&
        value.from.getTime() === value.to.getTime()
      ) {
        return DATE_FILTER_TYPES.single;
      }
      if (value?.from) {
        return DATE_FILTER_TYPES.range;
      }
      return DEFAULT_FILTER_TYPE;
    });
    const [date, setDate] = useState<Date | undefined>(() =>
      value?.from && value?.to && value.from.getTime() === value.to.getTime()
        ? value.from
        : undefined,
    );
    const [range, setRange] = useState<DateRange | undefined>(() =>
      value?.from && !(value?.to && value.from.getTime() === value.to.getTime())
        ? value
        : undefined,
    );
    const [preset, setPresetState] = useState<DatePresetValue>();

    // Sync internal display state when an external value is injected (e.g. URL hydration).
    // Never calls onChange here — only updates internal picker UI.
    // Keep the selected filter type stable to avoid mode-jumping while users interact.
    useEffect(() => {
      if (!value) {
        setDate(undefined);
        setRange(undefined);
        setPresetState(undefined);
        return;
      }

      if (type === DATE_FILTER_TYPES.single) {
        setDate(value.from ?? value.to);
        setRange(undefined);
        setPresetState(undefined);
        return;
      }

      setRange(value);
      setDate(undefined);

      if (type === DATE_FILTER_TYPES.range) {
        setPresetState(undefined);
      }
    }, [type, value]);

    function emit(range: DateRange | undefined) {
      onChange?.(range);
    }

    function setPreset(
      datePreset: DatePresetValue | undefined,
      dateRange: DateRange | undefined,
    ) {
      setPresetState(datePreset);
      setRange(dateRange);
      emit(dateRange);
    }

    function handleSetDate(selectedDate: Date | undefined) {
      setDate(selectedDate);

      if (selectedDate) {
        emit({ from: selectedDate, to: selectedDate });
      } else {
        emit(undefined);
      }
    }

    function handleSetRange(dateRange: DateRange | undefined) {
      setRange(dateRange);
      emit(dateRange);
    }

    function reset() {
      setDate(undefined);
      setRange(undefined);
      setPresetState(undefined);

      emit(undefined);
    }

    return (
      <DateFilterContext.Provider
        value={{
          type,
          setType,
          date,
          setDate: handleSetDate,
          range,
          setRange: handleSetRange,
          preset,
          setPreset,
          reset,
        }}
      >
        {children}
      </DateFilterContext.Provider>
    );
  },
);
